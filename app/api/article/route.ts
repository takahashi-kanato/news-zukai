import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

/**
 * レスポンスの文字コードを検出して文字列にデコードする。
 * 優先順: Content-Type ヘッダー → <meta charset> → UTF-8
 */
async function decodeResponse(res: Response): Promise<string> {
  const buf = await res.arrayBuffer();

  // 1. Content-Type ヘッダーから charset を取得
  const ct = res.headers.get("content-type") ?? "";
  const ctMatch = ct.match(/charset=([^\s;]+)/i);
  if (ctMatch) {
    try {
      return new TextDecoder(ctMatch[1]).decode(buf);
    } catch {
      // 不明な charset は無視して次へ
    }
  }

  // 2. HTML の先頭部分から <meta charset> を探す（UTF-8 で一旦デコード）
  const preview = new TextDecoder("utf-8", { fatal: false }).decode(
    buf.slice(0, 2048),
  );
  const metaMatch =
    preview.match(/<meta[^>]+charset=["']?([^"'\s;/>]+)/i) ??
    preview.match(/charset=([^"'\s;/>]+)/i);
  if (metaMatch) {
    try {
      return new TextDecoder(metaMatch[1]).decode(buf);
    } catch {
      // 不明な charset は無視
    }
  }

  // 3. フォールバック: UTF-8
  return new TextDecoder("utf-8").decode(buf);
}

/** 本文らしいセレクタ（優先順） */
const ARTICLE_SELECTORS = [
  "article",
  "[itemprop='articleBody']",
  ".article-body",
  ".entry-content",
  ".post-content",
  ".article__body",
  ".articleBody",
  ".article-content",
  ".story-body",
  ".news-content",
  ".content-body",
  "main",
];

/** 除去するノイズ要素 */
const REMOVE_SELECTORS = [
  "script",
  "style",
  "nav",
  "header",
  "footer",
  "aside",
  "figure figcaption",
  ".ad",
  ".ads",
  ".advertisement",
  ".related",
  ".recommend",
  ".share",
  ".sns",
  ".breadcrumb",
  ".pagetop",
  "[class*='banner']",
  "[class*='popup']",
];

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "url パラメータが必要です" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,*/*",
        "Accept-Language": "ja,en;q=0.9",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `取得失敗: ${res.status} ${res.statusText}` },
        { status: 502 },
      );
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("html")) {
      return NextResponse.json({ error: "HTML以外のコンテンツです" }, { status: 422 });
    }

    const html = await decodeResponse(res);
    const $ = cheerio.load(html);

    // ノイズ除去
    REMOVE_SELECTORS.forEach((sel) => $(sel).remove());

    // ページタイトル
    const title =
      $("h1").first().text().trim() ||
      $("title").text().trim();

    // OGP 画像
    const ogImage =
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content") ||
      undefined;

    // 本文の候補を順番に試す
    let bodyText = "";
    for (const sel of ARTICLE_SELECTORS) {
      const el = $(sel).first();
      if (el.length) {
        const text = el
          .text()
          .replace(/\s{3,}/g, "\n\n")
          .trim();
        if (text.length > 200) {
          bodyText = text;
          break;
        }
      }
    }

    // どれにも当たらなければ body 全体から段落を集める
    if (!bodyText) {
      const paragraphs: string[] = [];
      $("p").each((_, el) => {
        const t = $(el).text().trim();
        if (t.length > 40) paragraphs.push(t);
      });
      bodyText = paragraphs.join("\n\n");
    }

    if (!bodyText) {
      return NextResponse.json({ error: "本文を抽出できませんでした" }, { status: 422 });
    }

    // 段落に正規化: 連続空白を圧縮し、2行以上の空行を1つにまとめる
    const cleaned = bodyText
      .replace(/[ \t]+/g, " ")          // 横方向の空白を圧縮
      .replace(/\n[ \t]+/g, "\n")       // 行頭の空白除去
      .replace(/[ \t]+\n/g, "\n")       // 行末の空白除去
      .replace(/\n{3,}/g, "\n\n")       // 3行以上の空行 → 1空行
      .trim();

    return NextResponse.json({
      title,
      body: cleaned.slice(0, 4000),
      ogImage,
    });
  } catch (err) {
    return NextResponse.json(
      { error: `エラー: ${String(err)}` },
      { status: 500 },
    );
  }
}

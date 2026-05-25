import { NextRequest, NextResponse } from "next/server";
import Parser from "rss-parser";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": UA },
  customFields: {
    item: [
      ["media:content", "mediaContent"],
      ["media:thumbnail", "mediaThumbnail"],
      ["enclosure", "enclosure"],
    ],
  },
});

function extractImageUrl(item: Record<string, unknown>): string | undefined {
  const mc = item["mediaContent"] as { $?: { url?: string } } | undefined;
  if (mc?.$?.url) return mc.$.url;

  const mt = item["mediaThumbnail"] as { $?: { url?: string } } | undefined;
  if (mt?.$?.url) return mt.$.url;

  const enc = item["enclosure"] as { url?: string; type?: string } | undefined;
  if (enc?.url && enc.type?.startsWith("image/")) return enc.url;

  return undefined;
}

type RawItem = {
  id: string;
  title: string;
  description: string;
  pubDate: string;
  link: string;
  imageUrl?: string;
};

async function fetchOneFeed(url: string, bust: boolean, limit = 100): Promise<RawItem[]> {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/rss+xml, application/xml, text/xml, */*" },
    next: bust ? { revalidate: 0 } : { revalidate: 300 },
  });

  if (!res.ok) throw new Error(`RSS取得失敗: ${res.status} ${res.statusText}`);

  // 文字コードを自動検出してデコード（Shift-JIS / EUC-JP 対応）
  const buf = await res.arrayBuffer();
  const ct = res.headers.get("content-type") ?? "";
  const ctMatch = ct.match(/charset=([^\s;]+)/i);
  let xml: string;
  if (ctMatch) {
    try { xml = new TextDecoder(ctMatch[1]).decode(buf); }
    catch { xml = new TextDecoder("utf-8").decode(buf); }
  } else {
    const preview = new TextDecoder("utf-8", { fatal: false }).decode(buf.slice(0, 256));
    const encMatch = preview.match(/encoding=["']([^"']+)/i);
    if (encMatch) {
      try { xml = new TextDecoder(encMatch[1]).decode(buf); }
      catch { xml = new TextDecoder("utf-8").decode(buf); }
    } else {
      xml = new TextDecoder("utf-8").decode(buf);
    }
  }

  const feed = await parser.parseString(xml);
  return feed.items.slice(0, limit).map((item) => ({
    id: item.guid ?? item.link ?? crypto.randomUUID(),
    title: item.title ?? "",
    description:
      item.contentSnippet ??
      item.summary ??
      (item.content ? item.content.replace(/<[^>]+>/g, "").slice(0, 1200) : ""),
    pubDate: item.pubDate ?? item.isoDate ?? new Date().toISOString(),
    link: item.link ?? "",
    imageUrl: extractImageUrl(item as unknown as Record<string, unknown>),
  }));
}

export async function GET(req: NextRequest) {
  // url パラメータは複数指定可能（?url=A&url=B&url=C）
  const urls = req.nextUrl.searchParams.getAll("url");
  if (urls.length === 0) {
    return NextResponse.json({ error: "url パラメータが必要です" }, { status: 400 });
  }

  const bust = !!req.nextUrl.searchParams.get("bust");
  const perSourceParam = req.nextUrl.searchParams.get("perSource");
  const limitPerUrl = perSourceParam ? Math.max(1, parseInt(perSourceParam, 10)) : 100;

  try {
    // 複数フィードを並列取得
    const results = await Promise.allSettled(urls.map((u) => fetchOneFeed(u, bust, limitPerUrl)));

    const allItems: RawItem[] = [];
    const errors: string[] = [];

    for (const r of results) {
      if (r.status === "fulfilled") {
        allItems.push(...r.value);
      } else {
        errors.push(String(r.reason));
      }
    }

    // URLが1本でも全失敗の場合はエラーを返す
    if (allItems.length === 0 && errors.length > 0) {
      return NextResponse.json({ error: errors[0] }, { status: 502 });
    }

    // 複数フィード結合時: link で重複排除 → pubDate 降順でソート
    const seen = new Set<string>();
    const deduped = allItems.filter((item) => {
      if (seen.has(item.link)) return false;
      seen.add(item.link);
      return true;
    });

    deduped.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    return NextResponse.json({ items: deduped, feedTitle: "" });
  } catch (err) {
    return NextResponse.json(
      { error: `パースエラー: ${String(err)}` },
      { status: 500 },
    );
  }
}

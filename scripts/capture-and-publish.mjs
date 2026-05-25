import { chromium } from "playwright";
import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { execSync } from "child_process";
import path from "path";

const OUT_DIR = path.resolve("dist-docs");
mkdirSync(OUT_DIR, { recursive: true });

console.log("ブラウザ起動中...");
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

// ① 初期状態
await page.goto("http://localhost:3000");
await page.waitForLoadState("networkidle");
await page.screenshot({ type: "png", path: path.join(OUT_DIR, "shot1.png") });

// ② サイト選択（NHK経済をクリック）→ 記事一覧が表示
const buttons = page.locator("button");
const count = await buttons.count();
for (let i = 0; i < count; i++) {
  const text = await buttons.nth(i).textContent();
  if (text?.includes("経済") && text?.includes("NHK")) {
    await buttons.nth(i).click();
    break;
  }
}
await page.waitForTimeout(600);
await page.screenshot({ type: "png", path: path.join(OUT_DIR, "shot2.png") });

// ③ 記事クリック → プレビュー表示
const articleButtons = page.locator("button").filter({ hasText: /利上げ|トヨタ|GPT|Switch|日銀/ });
const articleCount = await articleButtons.count();
if (articleCount > 0) {
  await articleButtons.first().click();
  await page.waitForTimeout(400);
}
await page.screenshot({ type: "png", path: path.join(OUT_DIR, "shot3.png") });

await browser.close();
console.log("スクリーンショット撮影完了");

// HTML ドキュメント生成
const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ニュース図解ワークスペース — 仕様・画面説明</title>
<script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
<style>
  :root {
    --bg: #0f1117;
    --surface: #1a1d27;
    --surface2: #22263a;
    --border: #2e3247;
    --text: #e2e8f0;
    --muted: #8892aa;
    --primary: #6c8cff;
    --cat-domestic: #38bdf8;
    --cat-intl: #a78bfa;
    --cat-economy: #fbbf24;
    --cat-tech: #34d399;
    --cat-it: #22d3ee;
    --cat-game: #e879f9;
    --cat-sports: #fb7185;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--bg); color: var(--text); font-family: "Hiragino Sans","BIZ UDPGothic",system-ui,sans-serif; line-height: 1.7; }
  .container { max-width: 960px; margin: 0 auto; padding: 48px 24px 80px; }
  h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
  h2 { font-size: 1.2rem; font-weight: 600; color: var(--primary); border-bottom: 1px solid var(--border); padding-bottom: 8px; margin: 48px 0 20px; }
  h3 { font-size: 1rem; font-weight: 600; margin: 24px 0 8px; }
  p { color: var(--muted); margin-bottom: 12px; }
  .subtitle { font-size: 0.9rem; color: var(--muted); margin-bottom: 40px; }
  .badge { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; margin-right: 6px; }
  .badge-domestic { background: #0ea5e920; color: var(--cat-domestic); }
  .badge-intl     { background: #7c3aed20; color: var(--cat-intl); }
  .badge-economy  { background: #d9770620; color: var(--cat-economy); }
  .badge-tech     { background: #05966920; color: var(--cat-tech); }
  .badge-it       { background: #0891b220; color: var(--cat-it); }
  .badge-game     { background: #a21caf20; color: var(--cat-game); }
  .badge-sports   { background: #e1143020; color: var(--cat-sports); }

  .screenshot { border-radius: 12px; border: 1px solid var(--border); overflow: hidden; margin: 20px 0; box-shadow: 0 8px 32px #0006; }
  .screenshot img { width: 100%; display: block; }
  .screenshot-caption { background: var(--surface); padding: 10px 16px; font-size: 0.8rem; color: var(--muted); }

  .pane-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 16px; margin: 20px 0; }
  .pane-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
  .pane-card .label { font-size: 0.7rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--primary); margin-bottom: 6px; }
  .pane-card .title { font-weight: 600; margin-bottom: 6px; }
  .pane-card ul { padding-left: 16px; color: var(--muted); font-size: 0.85rem; }
  .pane-card ul li { margin-bottom: 4px; }

  .source-list { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
  .source-chip { background: var(--surface2); border: 1px solid var(--border); border-radius: 6px; padding: 4px 12px; font-size: 0.8rem; }

  .mermaid { background: var(--surface); border-radius: 10px; padding: 24px; margin: 20px 0; overflow: auto; }

  .prompt-box { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px; font-family: "JetBrains Mono",monospace; font-size: 0.78rem; white-space: pre-wrap; color: #a5b4fc; margin: 16px 0; overflow: auto; }

  footer { text-align: center; font-size: 0.8rem; color: var(--muted); margin-top: 64px; }
</style>
</head>
<body>
<div class="container">

  <h1>ニュース図解ワークスペース</h1>
  <p class="subtitle">仕様・画面説明ドキュメント — 生成日 ${new Date().toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric"})}</p>

  <!-- ===== 概要 ===== -->
  <h2>概要</h2>
  <p>RSSフィードから国内外のニュースを取得し、Cursor エージェントへ渡す図解プロンプトを生成する <strong>4ペイン構成</strong>のワークスペースアプリです。Next.js 16 + React 19 + Tailwind v4 + shadcn/ui で構築されています。</p>

  <!-- ===== スクリーンショット1 ===== -->
  <h2>画面全体</h2>
  <div class="screenshot">
    <img src="shot1.png" alt="初期画面">
    <div class="screenshot-caption">▲ 起動直後の画面 — サイドバーにニュースサイト一覧</div>
  </div>

  <!-- ===== 4ペイン構成 ===== -->
  <h2>4ペイン構成</h2>
  <div class="pane-grid">
    <div class="pane-card">
      <div class="label">Pane 1</div>
      <div class="title">ニュースサイト一覧</div>
      <ul>
        <li>サイト × カテゴリ の組み合わせをリスト表示</li>
        <li>ドロップダウンでカテゴリフィルタ</li>
        <li>カテゴリ別アイコン色分け</li>
        <li>サイドバー折りたたみ対応</li>
      </ul>
    </div>
    <div class="pane-card">
      <div class="label">Pane 2</div>
      <div class="title">記事一覧</div>
      <ul>
        <li>選択ソースの記事を一覧表示</li>
        <li>見出し・スニペット・発行日</li>
        <li>選択中アイテムのハイライト</li>
      </ul>
    </div>
    <div class="pane-card">
      <div class="label">Pane 3</div>
      <div class="title">記事プレビュー</div>
      <ul>
        <li>サムネイル画像（RSS に含まれる場合）</li>
        <li>タイトル・出典・発行日・本文</li>
        <li>「元記事を開く」リンク</li>
      </ul>
    </div>
    <div class="pane-card">
      <div class="label">Pane 4</div>
      <div class="title">図解プロンプト生成</div>
      <ul>
        <li>図解タイプ選択（4種類）</li>
        <li>各タイプの説明・出力例を表示</li>
        <li>指示・重要ポイントのテキスト入力</li>
        <li>Cursor 向けプロンプトを自動生成</li>
        <li>「コピー」ボタン / 開閉トグル</li>
      </ul>
    </div>
  </div>

  <!-- ===== スクリーンショット2 ===== -->
  <h2>記事一覧 選択状態</h2>
  <div class="screenshot">
    <img src="shot2.png" alt="サイト選択後">
    <div class="screenshot-caption">▲ NHK 経済 を選択 — Pane2 に記事一覧が表示</div>
  </div>

  <!-- ===== スクリーンショット3 ===== -->
  <h2>記事プレビュー・プロンプト生成</h2>
  <div class="screenshot">
    <img src="shot3.png" alt="記事選択後">
    <div class="screenshot-caption">▲ 記事を選択 — Pane3 にプレビュー、Pane4 にプロンプトが自動生成</div>
  </div>

  <!-- ===== 対応ニュースソース ===== -->
  <h2>対応ニュースソース</h2>
  <h3><span class="badge badge-domestic">国内</span> <span class="badge badge-intl">国際</span></h3>
  <div class="source-list">
    <span class="source-chip">NHK — 国内</span>
    <span class="source-chip">NHK — 国際</span>
    <span class="source-chip">朝日新聞 — 国内</span>
    <span class="source-chip">朝日新聞 — 国際</span>
    <span class="source-chip">Yahoo!ニュース — 国内</span>
    <span class="source-chip">Yahoo!ニュース — 国際</span>
  </div>
  <h3><span class="badge badge-economy">経済</span></h3>
  <div class="source-list">
    <span class="source-chip">NHK — 経済</span>
    <span class="source-chip">日本経済新聞</span>
    <span class="source-chip">Yahoo!ニュース — 経済</span>
  </div>
  <h3><span class="badge badge-tech">テクノロジー</span> <span class="badge badge-it">IT</span></h3>
  <div class="source-list">
    <span class="source-chip">TechCrunch Japan</span>
    <span class="source-chip">Yahoo!ニュース — テクノロジー</span>
    <span class="source-chip">ITmedia NEWS</span>
    <span class="source-chip">GIGAZINE</span>
    <span class="source-chip">Impress Watch</span>
  </div>
  <h3><span class="badge badge-game">ゲーム</span></h3>
  <div class="source-list">
    <span class="source-chip">ファミ通.com</span>
    <span class="source-chip">4Gamer.net</span>
    <span class="source-chip">電撃オンライン</span>
  </div>
  <h3><span class="badge badge-sports">スポーツ</span></h3>
  <div class="source-list">
    <span class="source-chip">NHK — スポーツ</span>
    <span class="source-chip">Yahoo!ニュース — スポーツ</span>
  </div>

  <!-- ===== アーキテクチャ図 ===== -->
  <h2>アーキテクチャ</h2>
  <div class="mermaid">
flowchart LR
  subgraph Browser["ブラウザ"]
    P1["Pane1\nサイト一覧"]
    P2["Pane2\n記事一覧"]
    P3["Pane3\nプレビュー"]
    P4["Pane4\nプロンプト"]
  end
  subgraph Server["Next.js Server（将来）"]
    API["app/api/rss/route.ts"]
  end
  subgraph Sources["RSSフィード"]
    NHK["NHK"]
    Asahi["朝日新聞"]
    Yahoo["Yahoo!ニュース"]
    Nikkei["日経"]
    Tech["TechCrunch / IT系"]
    Game["ゲーム系"]
  end
  P1 -->|"ソース選択"| P2
  P2 -->|"記事選択"| P3
  P3 -->|"記事情報"| P4
  P4 -->|"プロンプトコピー"| P4
  Browser -->|"GET /api/rss?url=..."| API
  API --> NHK & Asahi & Yahoo & Nikkei & Tech & Game
  </div>

  <!-- ===== 図解タイプ ===== -->
  <h2>図解タイプ（Pane4）</h2>
  <div class="pane-grid">
    <div class="pane-card">
      <div class="label">flowchart</div>
      <div class="title">フローチャート</div>
      <p>出来事・手順の因果関係や流れを矢印でつなぐ</p>
    </div>
    <div class="pane-card">
      <div class="label">mindmap</div>
      <div class="title">マインドマップ</div>
      <p>中心テーマから関連情報を放射状に展開する</p>
    </div>
    <div class="pane-card">
      <div class="label">timeline</div>
      <div class="title">タイムライン</div>
      <p>時系列に沿って出来事を並べる</p>
    </div>
    <div class="pane-card">
      <div class="label">比較表</div>
      <div class="title">比較表</div>
      <p>複数の対象を項目ごとに横並びで比較する</p>
    </div>
  </div>

  <!-- ===== 生成プロンプト例 ===== -->
  <h2>生成プロンプト例</h2>
  <div class="prompt-box">以下のニュース記事を図解したHTMLファイルを生成してください。

【記事タイトル】
日銀、追加利上げを決定　政策金利0.75%に

【元記事URL】
https://www3.nhk.or.jp/news/

【図解タイプ】
フローチャート（Mermaid.js 形式で記述し、スタンドアロンHTMLに埋め込む）

【出力の要件】
- Mermaid.js CDNを使ったスタンドアロンのHTMLファイルとして出力すること
- タイトルと元記事URLをヘッダーとして表示すること
- 記事画像URLがある場合はヘッダーに画像を表示すること
- 重要なノードや矢印には適切な注釈・ラベルをつけること
- ファイル名は diagram.html とすること

完成後、surge . --domain your-news-diagram.surge.sh で公開してください</div>

  <footer>ニュース図解ワークスペース — workspace-ui-kit © 2026</footer>
</div>
<script>mermaid.initialize({ startOnLoad: true, theme: "dark" });</script>
</body>
</html>`;

writeFileSync(path.join(OUT_DIR, "index.html"), html, "utf-8");
console.log("HTML生成完了:", path.join(OUT_DIR, "index.html"));

// Surge に公開
console.log("Surgeに公開中...");
try {
  const result = execSync(`surge "${OUT_DIR}" --domain news-diagram-spec.surge.sh`, {
    encoding: "utf-8",
    timeout: 60000,
  });
  console.log(result);
} catch (e) {
  console.error("Surgeエラー:", e.message);
}

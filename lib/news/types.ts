export type NewsCategory =
  | "国内"
  | "国際"
  | "経済"
  | "テクノロジー"
  | "IT"
  | "ゲーム"
  | "スポーツ";

export type NewsSource = {
  id: string;
  siteName: string;
  category: NewsCategory;
  rssUrl: string;
  /** 複数フィードをまとめて取得する場合に使用（設定時は rssUrl を上書き） */
  rssUrls?: string[];
};

export type NewsItem = {
  id: string;
  sourceId: string;
  title: string;
  description: string;
  pubDate: string;
  link: string;
  imageUrl?: string;
};

export type DiagramType = "flowchart" | "mindmap" | "timeline" | "比較表";

export const DIAGRAM_TYPE_LABELS: Record<DiagramType, string> = {
  flowchart: "フローチャート",
  mindmap: "マインドマップ",
  timeline: "タイムライン",
  比較表: "比較表",
};

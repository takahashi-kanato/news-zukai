"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { Pane4Toggle } from "@/components/workspace/Pane4Toggle";
import { NEWS_SOURCES } from "@/lib/news/mock-data";
import { DIAGRAM_TYPE_LABELS, type DiagramType, type NewsItem } from "@/lib/news/types";

const DIAGRAM_TYPES: DiagramType[] = [
  "flowchart",
  "mindmap",
  "timeline",
  "比較表",
];

const DIAGRAM_TYPE_DESCRIPTIONS: Record<DiagramType, { desc: string; example: string }> = {
  flowchart: {
    desc: "出来事や手順の因果関係・流れを矢印でつなぐ",
    example: "政策決定 → 予算配分 → 各省庁へ通達 → 実施",
  },
  mindmap: {
    desc: "中心テーマから関連情報を放射状に展開する",
    example: "「AI規制」─ EU: AI法 ─ 日本: ガイドライン ─ 米国: 大統領令",
  },
  timeline: {
    desc: "時系列に沿って出来事を並べる",
    example: "2020年 感染拡大 → 2021年 ワクチン接種 → 2023年 5類移行",
  },
  比較表: {
    desc: "複数の対象を項目ごとに横並びで比較する",
    example: "NHK vs 朝日 vs 日経：速報性 / 詳報性 / 専門性",
  },
};

function buildPrompt(
  title: string,
  link: string,
  imageUrl: string | undefined,
  diagramType: DiagramType,
  annotation: string,
): string {
  const typeLabel = DIAGRAM_TYPE_LABELS[diagramType];
  const annotationBlock = annotation.trim()
    ? `\n【図解の指示・重要ポイント】\n${annotation.trim()}\n`
    : "";
  const imageBlock = imageUrl ? `\n【記事画像URL】\n${imageUrl}\n` : "";

  return `以下のニュース記事を図解したHTMLファイルを生成してください。

【記事タイトル】
${title}

【元記事URL】
${link}
${imageBlock}${annotationBlock}
【図解タイプ】
${typeLabel}（Mermaid.js 形式で記述し、スタンドアロンHTMLに埋め込む）

【出力の要件】
- Mermaid.js CDNを使ったスタンドアロンのHTMLファイルとして出力すること
- タイトルと元記事URLをヘッダーとして表示すること
- 記事画像URLがある場合はヘッダーに画像を表示すること
- 重要なノードや矢印には適切な注釈・ラベルをつけること
- 凡例が必要な場合は図の下部に追加すること
- ファイル名は diagram.html とすること

完成後、以下のコマンドでSurgeに公開してください：
surge . --domain your-news-diagram.surge.sh`;
}

type Props = {
  item: NewsItem | null;
  pane4Open: boolean;
  onTogglePane4: () => void;
};

export function DiagramPromptPane({
  item,
  pane4Open,
  onTogglePane4,
}: Props) {
  const [diagramType, setDiagramType] = useState<DiagramType>("flowchart");
  const [annotation, setAnnotation] = useState("");
  const [copied, setCopied] = useState(false);

  const source = item ? NEWS_SOURCES.find((s) => s.id === item.sourceId) : null;

  const prompt = item
    ? buildPrompt(item.title, item.link, item.imageUrl, diagramType, annotation)
    : null;

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!pane4Open) {
    return (
      <div className="flex shrink-0 flex-col border-l border-border">
        <div className="flex h-12 items-center justify-center px-2">
          <Pane4Toggle open={false} onToggle={onTogglePane4} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-[380px] shrink-0 flex-col overflow-hidden border-l border-border">
      {/* ヘッダー */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
        <Sparkles className="size-4 text-muted-foreground" />
        <span className="text-sm font-semibold">図解プロンプト</span>
        <div className="ml-auto">
          <Pane4Toggle open={true} onToggle={onTogglePane4} />
        </div>
      </div>

      {/* スクロール領域 */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="flex flex-col gap-5 p-4">
            {/* 図解タイプ */}
            <section className="flex flex-col gap-2">
              <SectionLabel>図解タイプ</SectionLabel>
              <Select
                value={diagramType}
                onValueChange={(v) => setDiagramType(v as DiagramType)}
              >
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DIAGRAM_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {DIAGRAM_TYPE_LABELS[t]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {/* 選択中タイプの説明 */}
              <div className="rounded-md bg-muted/40 px-3 py-2 text-xs">
                <p className="text-foreground/80">
                  {DIAGRAM_TYPE_DESCRIPTIONS[diagramType].desc}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
                  例）{DIAGRAM_TYPE_DESCRIPTIONS[diagramType].example}
                </p>
              </div>
            </section>

            <Separator />

            {/* 記事タイトルプレビュー */}
            <section className="flex flex-col gap-2">
              <SectionLabel>対象記事</SectionLabel>
              {item ? (
                <div className="overflow-hidden rounded-md border border-border bg-muted/30">
                  {item.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-24 w-full object-cover"
                    />
                  )}
                  <div className="px-3 py-2">
                    <p className="text-xs font-medium leading-snug text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {source?.siteName} · {source?.category}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Pane3 で記事を選択してください
                </p>
              )}
            </section>

            <Separator />

            {/* 指示・注釈入力 */}
            <section className="flex flex-col gap-2">
              <SectionLabel>指示・重要ポイント</SectionLabel>
              <Textarea
                value={annotation}
                onChange={(e) => setAnnotation(e.target.value)}
                placeholder={"例：矢印で時系列を示して\n例：登場人物を色分けして\n例：○○の部分を強調して"}
                className="min-h-[100px] resize-none text-xs"
              />
            </section>

            <Separator />

            {/* 生成プロンプト */}
            <section className="flex flex-col gap-2">
              <SectionLabel>生成プロンプト</SectionLabel>
              {prompt ? (
                <div className="rounded-md border border-border bg-muted/30 p-3">
                  <pre className="whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-foreground/80">
                    {prompt}
                  </pre>
                </div>
              ) : (
                <div className="rounded-md border border-dashed border-border px-3 py-5 text-center text-xs text-muted-foreground">
                  記事を選択するとプロンプトが生成されます
                </div>
              )}
            </section>
          </div>
        </ScrollArea>
      </div>

      {/* フッター：コピーボタン */}
      <div className="shrink-0 border-t border-border p-3">
        <Button
          className="w-full gap-1.5"
          disabled={!prompt}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="size-4" />
              コピーしました
            </>
          ) : (
            <>
              <Copy className="size-4" />
              プロンプトをコピー
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

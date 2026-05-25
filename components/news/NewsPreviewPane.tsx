"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FileText, Loader2, RefreshCw, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { NEWS_SOURCES } from "@/lib/news/mock-data";
import type { NewsItem } from "@/lib/news/types";

function formatDateLong(iso: string): string {
  return new Date(iso).toLocaleString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

type ArticleState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ok"; title: string; body: string; ogImage?: string }
  | { status: "error"; message: string };

type Props = {
  item: NewsItem | null;
};

export function NewsPreviewPane({ item }: Props) {
  const source = item ? NEWS_SOURCES.find((s) => s.id === item.sourceId) : null;
  const [article, setArticle] = useState<ArticleState>({ status: "idle" });

  // 記事が変わったら自動で全文取得
  useEffect(() => {
    if (!item?.link) {
      setArticle({ status: "idle" });
      return;
    }
    let cancelled = false;
    setArticle({ status: "loading" });

    fetch(`/api/article?url=${encodeURIComponent(item.link)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.error) setArticle({ status: "error", message: data.error });
        else setArticle({ status: "ok", title: data.title, body: data.body, ogImage: data.ogImage });
      })
      .catch((e) => {
        if (!cancelled) setArticle({ status: "error", message: String(e) });
      });

    return () => { cancelled = true; };
  }, [item?.link]);

  // 表示する画像: OGP > RSS enclosure
  const displayImage =
    (article.status === "ok" ? article.ogImage : undefined) ?? item?.imageUrl;

  // 表示する本文: 全文取得 > RSS description
  const bodyText =
    article.status === "ok" ? article.body : item?.description ?? "";

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden border-r border-border">
      {/* ヘッダー */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-4">
        <span className="text-sm font-semibold">プレビュー</span>
        {article.status === "loading" && (
          <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
        )}
        {article.status === "error" && (
          <Badge variant="outline" className="ml-1 border-destructive/40 text-[10px] text-destructive">
            全文取得失敗
          </Badge>
        )}
        <div className="ml-auto flex items-center gap-2">
          {source && (
            <Badge variant="outline" className="text-xs">
              {source.category}
            </Badge>
          )}
          {/* 全文再取得ボタン */}
          {item && (
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              title="全文を再取得"
              disabled={article.status === "loading"}
              onClick={() => {
                setArticle({ status: "loading" });
                fetch(`/api/article?url=${encodeURIComponent(item.link)}&bust=${Date.now()}`)
                  .then((r) => r.json())
                  .then((data) => {
                    if (data.error) setArticle({ status: "error", message: data.error });
                    else setArticle({ status: "ok", title: data.title, body: data.body, ogImage: data.ogImage });
                  })
                  .catch((e) => setArticle({ status: "error", message: String(e) }));
              }}
            >
              <RefreshCw className="size-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* コンテンツ */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          {!item ? (
            <div className="flex flex-col items-center gap-2 py-20 text-center text-muted-foreground">
              <FileText className="size-10 opacity-25" />
              <p className="text-sm">記事を選択するとここに表示されます</p>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl px-5 py-5">
              {/* 画像 */}
              {displayImage && (
                <div className="mb-4 overflow-hidden rounded-lg border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={displayImage}
                    alt={item.title}
                    className="w-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
              )}

              {/* メタ情報 */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{source?.siteName ?? "—"}</span>
                {source && (
                  <>
                    <span>·</span>
                    <Badge variant="secondary" className="text-[10px]">{source.category}</Badge>
                  </>
                )}
                <span>·</span>
                <span>{formatDateLong(item.pubDate)}</span>
              </div>

              {/* タイトル */}
              <h1 className="mb-3 text-lg font-bold leading-snug text-foreground">
                {item.title}
              </h1>

              <Separator className="mb-4" />

              {/* 本文エリア */}
              {article.status === "loading" ? (
                <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  <span>全文を取得中...</span>
                </div>
              ) : article.status === "error" ? (
                <div className="space-y-3">
                  {/* フォールバック: RSS description */}
                  {item.description && (
                    <div className="space-y-4 text-sm leading-7 text-foreground/90">
                      {item.description.split(/\n\n+/).filter(Boolean).map((p, i) => (
                        <p key={i}>{p.trim()}</p>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-muted-foreground">
                    <WifiOff className="size-3.5 shrink-0 text-destructive/60" />
                    <span>全文取得できませんでした: {article.message}</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm leading-7 text-foreground/90">
                  {bodyText
                    .split(/\n\n+/)
                    .map((para) => para.trim())
                    .filter((para) => para.length > 0)
                    .map((para, i) => (
                      <p key={i}>{para.replace(/\n/g, " ")}</p>
                    ))}
                </div>
              )}

              {/* 元記事リンク */}
              <div className="mt-5 flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => window.open(item.link, "_blank")}
                >
                  <ExternalLink className="size-3.5" />
                  元記事を開く
                </Button>
              </div>
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

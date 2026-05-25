"use client";

import { useCallback, useEffect, useState } from "react";
import { Filter, Loader2, Newspaper, RefreshCw, Search, X, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { NewsItem, NewsSource } from "@/lib/news/types";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function matchesKeyword(item: NewsItem, keywords: string[]): boolean {
  if (!keywords.length) return false;
  return keywords.some(
    (kw) =>
      item.title.toLowerCase().includes(kw.toLowerCase()) ||
      item.description.toLowerCase().includes(kw.toLowerCase()),
  );
}

type FetchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ok"; items: NewsItem[]; fetchedAt: Date }
  | { status: "error"; message: string };

export const ALL_SOURCES_ID = "__all__";
const PER_SOURCE_ALL = 10;

async function fetchRss(rssUrls: string[], bust = false, perSource?: number): Promise<NewsItem[]> {
  const params = new URLSearchParams();
  for (const u of rssUrls) params.append("url", u);
  if (bust) params.append("bust", String(Date.now()));
  if (perSource !== undefined) params.append("perSource", String(perSource));
  const res = await fetch(`/api/rss?${params}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.items as NewsItem[];
}

type Props = {
  sources: NewsSource[];
  allSourceUrls: string[];
  selectedSourceId: string | null;
  selectedItemId: string | null;
  onSelectItem: (item: NewsItem) => void;
  keywords: string[];
  keywordFilterMode: boolean;
  toggleKeywordFilterMode: () => void;
};

export function NewsListPane({
  sources,
  allSourceUrls,
  selectedSourceId,
  selectedItemId,
  onSelectItem,
  keywords,
  keywordFilterMode,
  toggleKeywordFilterMode,
}: Props) {
  const [state, setState] = useState<FetchState>({ status: "idle" });
  const [rotating, setRotating] = useState(false);
  const [query, setQuery] = useState("");

  const isAllMode = selectedSourceId === ALL_SOURCES_ID;
  const source = isAllMode ? undefined : sources.find((s) => s.id === selectedSourceId);

  const load = useCallback(
    async (bust = false) => {
      if (!isAllMode && !source) return;
      setState({ status: "loading" });
      try {
        const urls = isAllMode
          ? allSourceUrls
          : (source!.rssUrls ?? [source!.rssUrl]);
        const raw = await fetchRss(urls, bust, isAllMode ? PER_SOURCE_ALL : undefined);
        const items: NewsItem[] = raw.map((item) => ({
          ...item,
          sourceId: isAllMode ? item.sourceId ?? "" : source!.id,
        }));
        setState({ status: "ok", items, fetchedAt: new Date() });
      } catch (err) {
        setState({ status: "error", message: String(err) });
      }
    },
    [isAllMode, source, allSourceUrls],
  );

  useEffect(() => {
    setQuery("");
    if (selectedSourceId) load();
    else setState({ status: "idle" });
  }, [selectedSourceId, load]);

  const handleRefresh = async () => {
    setRotating(true);
    await load(true);
    setRotating(false);
  };

  const allItems = state.status === "ok" ? state.items : [];

  // テキスト検索フィルター
  const searchFiltered = query.trim()
    ? allItems.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      })
    : allItems;

  // キーワードフィルターモード
  const items =
    keywordFilterMode && keywords.length
      ? searchFiltered.filter((item) => matchesKeyword(item, keywords))
      : searchFiltered;

  const isKeywordActive = keywords.length > 0;

  return (
    <div className="flex w-[320px] shrink-0 flex-col overflow-hidden border-r border-border">
      {/* ヘッダー */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-4">
        {isAllMode || source ? (
          <>
            <span className="text-sm font-semibold">
              {isAllMode ? (
                "全まとめ"
              ) : (
                <>
                  {source!.siteName}
                  <span className="ml-1.5 font-normal text-muted-foreground">
                    – {source!.category}
                  </span>
                </>
              )}
            </span>
            {state.status === "ok" && (
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                {keywordFilterMode && isKeywordActive && (
                  <Filter className="size-2.5 text-amber-500" />
                )}
                {query || (keywordFilterMode && isKeywordActive)
                  ? `${items.length} / ${allItems.length}件`
                  : `${allItems.length}件`}
              </Badge>
            )}
            <div className="ml-auto flex items-center gap-1">
              {state.status === "ok" && (
                <span className="text-[10px] text-muted-foreground/60">
                  {state.fetchedAt.toLocaleTimeString("ja-JP", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                onClick={handleRefresh}
                disabled={state.status === "loading"}
                title="最新に更新"
              >
                <RefreshCw
                  className={`size-3.5 ${rotating ? "animate-spin" : ""}`}
                />
              </Button>
            </div>
          </>
        ) : (
          <span className="text-sm text-muted-foreground">記事一覧</span>
        )}
      </div>

      {/* 検索ボックス */}
      <div className="shrink-0 border-b border-border px-3 py-2">
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワードで絞り込み..."
              className="h-8 pl-8 pr-8 text-xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          {/* キーワードフィルタートグル */}
          <Button
            variant="ghost"
            size="icon"
            className={`size-8 shrink-0 ${
              isKeywordActive && keywordFilterMode
                ? "bg-amber-100 text-amber-600 hover:bg-amber-200 dark:bg-amber-950/40 dark:text-amber-400"
                : isKeywordActive
                  ? "text-muted-foreground hover:text-amber-600"
                  : "text-muted-foreground/30"
            }`}
            onClick={toggleKeywordFilterMode}
            disabled={!isKeywordActive}
            title={
              !isKeywordActive
                ? "キーワードを設定すると有効になります"
                : keywordFilterMode
                  ? "フィルターON → クリックでハイライトに切り替え"
                  : "ハイライト → クリックでフィルターに切り替え"
            }
          >
            <Filter className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* コンテンツ */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          {/* 未選択 */}
          {state.status === "idle" && (
            <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
              <Newspaper className="size-8 opacity-30" />
              <p className="text-sm">
                左のサイド一覧から
                <br />
                ニュースソースを選択してください
              </p>
            </div>
          )}

          {/* ローディング */}
          {state.status === "loading" && (
            <div className="flex flex-col items-center gap-3 py-16 text-muted-foreground">
              <Loader2 className="size-6 animate-spin" />
              <p className="text-sm">記事を取得中...</p>
            </div>
          )}

          {/* エラー */}
          {state.status === "error" && (
            <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
              <WifiOff className="size-7 text-destructive/60" />
              <p className="text-sm text-muted-foreground">取得できませんでした</p>
              <p className="text-[10px] text-muted-foreground/60">
                {state.message}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-1 h-7 text-xs"
                onClick={() => load(true)}
              >
                再試行
              </Button>
            </div>
          )}

          {/* 記事一覧 */}
          {state.status === "ok" && (
            <div className="flex flex-col divide-y divide-border">
              {items.length === 0 ? (
                <div className="py-16 text-center text-sm text-muted-foreground">
                  {query
                    ? `「${query}」に一致する記事がありません`
                    : keywordFilterMode && isKeywordActive
                      ? "フィルターに一致する記事がありません"
                      : "記事がありません"}
                </div>
              ) : (
                items.map((item: NewsItem) => {
                  const isSelected = selectedItemId === item.id;
                  const isHighlighted = isKeywordActive && matchesKeyword(item, keywords);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className={`flex flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-muted/50 ${
                        isSelected
                          ? "border-l-2 border-l-primary bg-primary/5"
                          : isHighlighted
                            ? "bg-amber-50 dark:bg-amber-950/20"
                            : ""
                      }`}
                    >
                      <p
                        className={`line-clamp-2 text-sm font-medium leading-snug ${
                          isSelected ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                      <p className="mt-0.5 text-[10px] text-muted-foreground/70">
                        {formatDate(item.pubDate)}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

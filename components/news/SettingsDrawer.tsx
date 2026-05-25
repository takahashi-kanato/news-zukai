"use client";

import { useState } from "react";
import {
  Activity,
  Cpu,
  EyeOff,
  Eye,
  Filter,
  Gamepad2,
  Globe,
  Home,
  Monitor,
  Newspaper,
  Pin,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import type { CustomNewsSource } from "@/hooks/use-personalization";
import type { NewsCategory, NewsSource } from "@/lib/news/types";

const CATEGORY_ICONS: Record<NewsCategory, React.ElementType> = {
  国内: Home,
  国際: Globe,
  経済: TrendingUp,
  テクノロジー: Cpu,
  IT: Monitor,
  ゲーム: Gamepad2,
  スポーツ: Activity,
};

const CATEGORY_ICON_COLORS: Record<NewsCategory, string> = {
  国内: "text-sky-500",
  国際: "text-violet-500",
  経済: "text-amber-500",
  テクノロジー: "text-emerald-500",
  IT: "text-cyan-500",
  ゲーム: "text-fuchsia-500",
  スポーツ: "text-rose-500",
};

const ALL_CATEGORIES: NewsCategory[] = [
  "国内",
  "国際",
  "経済",
  "テクノロジー",
  "IT",
  "ゲーム",
  "スポーツ",
];

type Props = {
  open: boolean;
  onClose: () => void;
  allSources: NewsSource[];
  pinnedIds: string[];
  hiddenIds: string[];
  customSources: CustomNewsSource[];
  togglePin: (id: string) => void;
  toggleHide: (id: string) => void;
  addCustomSource: (src: Omit<CustomNewsSource, "isCustom">) => void;
  removeCustomSource: (id: string) => void;
  keywords: string[];
  keywordFilterMode: boolean;
  addKeyword: (word: string) => void;
  removeKeyword: (word: string) => void;
  toggleKeywordFilterMode: () => void;
};

export function SettingsDrawer({
  open,
  onClose,
  allSources,
  pinnedIds,
  hiddenIds,
  customSources,
  togglePin,
  toggleHide,
  addCustomSource,
  removeCustomSource,
  keywords,
  keywordFilterMode,
  addKeyword,
  removeKeyword,
  toggleKeywordFilterMode,
}: Props) {
  const [tab, setTab] = useState<"sources" | "keywords">("sources");

  // カスタムRSSフォーム
  const [newUrl, setNewUrl] = useState("");
  const [newSiteName, setNewSiteName] = useState("");
  const [newCategory, setNewCategory] = useState<NewsCategory>("IT");

  // キーワード追加フォーム
  const [newKeyword, setNewKeyword] = useState("");

  function handleAddCustomSource() {
    const url = newUrl.trim();
    const name = newSiteName.trim();
    if (!url || !name) return;
    addCustomSource({
      id: `custom-${Date.now()}`,
      siteName: name,
      category: newCategory,
      rssUrl: url,
    });
    setNewUrl("");
    setNewSiteName("");
    setNewCategory("IT");
  }

  function handleAddKeyword() {
    if (!newKeyword.trim()) return;
    addKeyword(newKeyword);
    setNewKeyword("");
  }

  const customIds = new Set(customSources.map((s) => s.id));

  return (
    <Sheet
      open={open}
      onOpenChange={(isOpen: boolean) => {
        if (!isOpen) onClose();
      }}
    >
      <SheetContent side="right" className="flex w-[400px] flex-col gap-0 p-0 sm:max-w-[400px]">
        <SheetHeader className="border-b border-border px-4 py-3">
          <SheetTitle className="text-base">パーソナライズ設定</SheetTitle>
        </SheetHeader>

        {/* タブ切り替え */}
        <div className="flex border-b border-border">
          <button
            type="button"
            onClick={() => setTab("sources")}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              tab === "sources"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            ソース管理
          </button>
          <button
            type="button"
            onClick={() => setTab("keywords")}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              tab === "keywords"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            キーワード
            {keywords.length > 0 && (
              <span className="ml-1.5 inline-flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {keywords.length}
              </span>
            )}
          </button>
        </div>

        {/* ソース管理タブ */}
        {tab === "sources" && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="divide-y divide-border">
                {allSources.map((source) => {
                  const Icon = CATEGORY_ICONS[source.category];
                  const isPinned = pinnedIds.includes(source.id);
                  const isHidden = hiddenIds.includes(source.id);
                  const isCustom = customIds.has(source.id);

                  return (
                    <div
                      key={source.id}
                      className={`flex items-center gap-2 px-4 py-2.5 ${isHidden ? "opacity-40" : ""}`}
                    >
                      <Icon
                        className={`size-4 shrink-0 ${CATEGORY_ICON_COLORS[source.category]}`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {source.siteName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {source.category}
                          {isCustom && (
                            <span className="ml-1 rounded bg-muted px-1 py-0.5 text-[10px]">
                              カスタム
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`size-7 ${isPinned ? "text-amber-500" : "text-muted-foreground"}`}
                          onClick={() => togglePin(source.id)}
                          title={isPinned ? "ピン解除" : "ピン留め（先頭に表示）"}
                        >
                          <Pin className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-7 text-muted-foreground"
                          onClick={() => toggleHide(source.id)}
                          title={isHidden ? "表示する" : "非表示にする"}
                        >
                          {isHidden ? (
                            <Eye className="size-3.5" />
                          ) : (
                            <EyeOff className="size-3.5" />
                          )}
                        </Button>
                        {isCustom && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7 text-destructive/60 hover:text-destructive"
                            onClick={() => removeCustomSource(source.id)}
                            title="削除"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* カスタムRSS追加フォーム */}
            <div className="shrink-0 border-t border-border bg-muted/30 p-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Plus className="size-3.5" />
                カスタムRSSを追加
              </p>
              <div className="flex flex-col gap-2">
                <Input
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="RSS URL (https://...)"
                  className="h-8 text-xs"
                />
                <div className="flex gap-2">
                  <Input
                    value={newSiteName}
                    onChange={(e) => setNewSiteName(e.target.value)}
                    placeholder="サイト名"
                    className="h-8 flex-1 text-xs"
                  />
                  <Select
                    value={newCategory}
                    onValueChange={(v) => setNewCategory(v as NewsCategory)}
                  >
                    <SelectTrigger className="h-8 w-28 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ALL_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat} className="text-xs">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  size="sm"
                  className="h-8 w-full text-xs"
                  onClick={handleAddCustomSource}
                  disabled={!newUrl.trim() || !newSiteName.trim()}
                >
                  <Newspaper className="mr-1.5 size-3.5" />
                  追加
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* キーワードタブ */}
        {tab === "keywords" && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-4">
            {/* フィルターモード切替 */}
            <div className="mb-4 flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2.5">
              <div>
                <p className="text-sm font-medium">フィルターモード</p>
                <p className="text-xs text-muted-foreground">
                  {keywordFilterMode
                    ? "キーワードにマッチした記事のみ表示"
                    : "マッチした記事をハイライト表示"}
                </p>
              </div>
              <Switch
                checked={keywordFilterMode}
                onCheckedChange={toggleKeywordFilterMode}
              />
            </div>

            {/* キーワード追加 */}
            <div className="mb-3 flex gap-2">
              <Input
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddKeyword();
                }}
                placeholder="キーワードを入力して Enter"
                className="h-8 flex-1 text-xs"
              />
              <Button
                size="sm"
                className="h-8 text-xs"
                onClick={handleAddKeyword}
                disabled={!newKeyword.trim()}
              >
                <Plus className="size-3.5" />
              </Button>
            </div>

            {/* キーワード一覧 */}
            <div className="min-h-0 flex-1 overflow-y-auto">
              {keywords.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
                  <Filter className="size-7 opacity-30" />
                  <p className="text-sm">
                    キーワードを追加すると
                    <br />
                    記事をハイライト・絞り込みできます
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {keywords.map((kw) => (
                    <Badge
                      key={kw}
                      variant="secondary"
                      className="flex items-center gap-1 pl-2.5 pr-1.5 py-1 text-xs"
                    >
                      {kw}
                      <button
                        type="button"
                        onClick={() => removeKeyword(kw)}
                        className="ml-0.5 rounded-full p-0.5 hover:bg-muted-foreground/20"
                        title={`「${kw}」を削除`}
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

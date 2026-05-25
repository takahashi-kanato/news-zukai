"use client";

import { useCallback, useMemo, useState } from "react";
import { Newspaper, Settings } from "lucide-react";

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { NewsSitePane } from "@/components/news/NewsSitePane";
import { NewsListPane } from "@/components/news/NewsListPane";
import { NewsPreviewPane } from "@/components/news/NewsPreviewPane";
import { DiagramPromptPane } from "@/components/news/DiagramPromptPane";
import { SettingsDrawer } from "@/components/news/SettingsDrawer";
import { ThemeToggle } from "@/components/news/ThemeToggle";
import { usePersonalization } from "@/hooks/use-personalization";
import { ALL_SOURCES_ID } from "@/components/news/NewsListPane";
import type { NewsItem } from "@/lib/news/types";

export function NewsWorkspace() {
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const [pane4Open, setPane4Open] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const {
    sources,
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
  } = usePersonalization();

  // 非表示を除いた全ソースのURLリスト（全まとめ用）
  const allSourceUrls = useMemo(
    () =>
      allSources
        .filter((s) => !hiddenIds.includes(s.id))
        .flatMap((s) => s.rssUrls ?? [s.rssUrl]),
    [allSources, hiddenIds],
  );

  const handleSelectSource = useCallback((sourceId: string) => {
    setSelectedSourceId(sourceId);
    setSelectedItem(null);
  }, []);

  const handleSelectItem = useCallback((item: NewsItem) => {
    setSelectedItem(item);
  }, []);

  const togglePane4 = useCallback(() => setPane4Open((v) => !v), []);

  return (
    <SidebarProvider
      defaultOpen
      className="h-screen w-full overflow-hidden bg-background text-foreground"
    >
      <NewsSitePane
        sources={sources}
        selectedSourceId={selectedSourceId}
        onSelectSource={handleSelectSource}
        allSourcesId={ALL_SOURCES_ID}
      />

      <SidebarInset className="flex min-w-0 flex-col bg-background">
        {/* ヘッダー */}
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border bg-background px-3">
          <SidebarTrigger className="size-7" />
          <div className="flex items-center gap-1.5">
            <Newspaper className="size-4 text-muted-foreground" />
            <span className="text-sm font-semibold">ニュース図解</span>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setSettingsOpen(true)}
              title="パーソナライズ設定"
            >
              <Settings className="size-4" />
            </Button>
            <ThemeToggle />
          </div>
        </header>

        {/* Pane 2 / 3 / 4 */}
        <div className="flex min-h-0 flex-1">
          <NewsListPane
            sources={sources}
            allSourceUrls={allSourceUrls}
            selectedSourceId={selectedSourceId}
            selectedItemId={selectedItem?.id ?? null}
            onSelectItem={handleSelectItem}
            keywords={keywords}
            keywordFilterMode={keywordFilterMode}
            toggleKeywordFilterMode={toggleKeywordFilterMode}
          />
          <NewsPreviewPane item={selectedItem} />
          <DiagramPromptPane
            item={selectedItem}
            pane4Open={pane4Open}
            onTogglePane4={togglePane4}
          />
        </div>
      </SidebarInset>

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        allSources={allSources}
        pinnedIds={pinnedIds}
        hiddenIds={hiddenIds}
        customSources={customSources}
        togglePin={togglePin}
        toggleHide={toggleHide}
        addCustomSource={addCustomSource}
        removeCustomSource={removeCustomSource}
        keywords={keywords}
        keywordFilterMode={keywordFilterMode}
        addKeyword={addKeyword}
        removeKeyword={removeKeyword}
        toggleKeywordFilterMode={toggleKeywordFilterMode}
      />
    </SidebarProvider>
  );
}

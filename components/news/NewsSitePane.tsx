"use client";

import { useState } from "react";
import {
  Activity,
  Cpu,
  Globe,
  Home,
  Layers,
  Monitor,
  Newspaper,
  Gamepad2,
  TrendingUp,
} from "lucide-react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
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

const ALL_CATEGORIES = [
  "すべて",
  "国内",
  "国際",
  "経済",
  "テクノロジー",
  "IT",
  "ゲーム",
  "スポーツ",
] as const;

type Props = {
  sources: NewsSource[];
  selectedSourceId: string | null;
  onSelectSource: (sourceId: string) => void;
  allSourcesId: string;
};

export function NewsSitePane({ sources, selectedSourceId, onSelectSource, allSourcesId }: Props) {
  const [categoryFilter, setCategoryFilter] = useState<string>("すべて");

  const filteredSources =
    categoryFilter === "すべて"
      ? sources
      : sources.filter((s) => s.category === categoryFilter);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-3">
        <div className="flex items-center gap-2">
          <Newspaper className="size-4 shrink-0" />
          <span className="truncate text-sm font-semibold">ニュースサイト</span>
        </div>
        <div className="mt-2">
          <Select value={categoryFilter} onValueChange={(v) => v && setCategoryFilter(v)}>
            <SelectTrigger className="h-8 text-xs">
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
      </SidebarHeader>

      <SidebarContent>
        {/* 全まとめ（固定） */}
        <SidebarGroup className="py-2">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={selectedSourceId === allSourcesId}
                  onClick={() => onSelectSource(allSourcesId)}
                  className="gap-2"
                >
                  <Layers className="size-4 shrink-0 text-primary" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium">全まとめ</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {sources.length}ソース · 各10件
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <Separator />
        <ScrollArea className="flex-1">
          <SidebarGroup>
            <SidebarGroupLabel>
              {categoryFilter === "すべて" ? "全サイト" : categoryFilter}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredSources.map((source: NewsSource) => {
                  const Icon = CATEGORY_ICONS[source.category];
                  const isSelected = selectedSourceId === source.id;

                  return (
                    <SidebarMenuItem key={source.id}>
                      <SidebarMenuButton
                        isActive={isSelected}
                        onClick={() => onSelectSource(source.id)}
                        className="gap-2"
                      >
                        <Icon className={`size-4 shrink-0 ${CATEGORY_ICON_COLORS[source.category]}`} />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-sm font-medium">
                            {source.siteName}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {source.category}
                          </span>
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
}

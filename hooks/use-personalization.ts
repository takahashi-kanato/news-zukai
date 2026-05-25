"use client";

import { useEffect, useMemo, useState } from "react";
import { NEWS_SOURCES } from "@/lib/news/mock-data";
import type { NewsCategory, NewsSource } from "@/lib/news/types";

export type CustomNewsSource = NewsSource & { isCustom: true };

type StoredPersonalization = {
  pinnedIds: string[];
  hiddenIds: string[];
  customSources: CustomNewsSource[];
  keywords: string[];
  keywordFilterMode: boolean;
};

const STORAGE_KEY = "personalization";

const DEFAULT_STATE: StoredPersonalization = {
  pinnedIds: [],
  hiddenIds: [],
  customSources: [],
  keywords: [],
  keywordFilterMode: false,
};

function load(): StoredPersonalization {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

function save(data: StoredPersonalization) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function usePersonalization() {
  const [state, setState] = useState<StoredPersonalization>(DEFAULT_STATE);

  useEffect(() => {
    setState(load());
  }, []);

  function update(partial: Partial<StoredPersonalization>) {
    setState((prev) => {
      const next = { ...prev, ...partial };
      save(next);
      return next;
    });
  }

  // ソース管理
  function togglePin(id: string) {
    update({
      pinnedIds: state.pinnedIds.includes(id)
        ? state.pinnedIds.filter((x) => x !== id)
        : [...state.pinnedIds, id],
    });
  }

  function toggleHide(id: string) {
    update({
      hiddenIds: state.hiddenIds.includes(id)
        ? state.hiddenIds.filter((x) => x !== id)
        : [...state.hiddenIds, id],
    });
  }

  function addCustomSource(src: Omit<CustomNewsSource, "isCustom">) {
    const custom: CustomNewsSource = { ...src, isCustom: true };
    update({ customSources: [...state.customSources, custom] });
  }

  function removeCustomSource(id: string) {
    update({ customSources: state.customSources.filter((s) => s.id !== id) });
  }

  // キーワード管理
  function addKeyword(word: string) {
    const trimmed = word.trim();
    if (!trimmed || state.keywords.includes(trimmed)) return;
    update({ keywords: [...state.keywords, trimmed] });
  }

  function removeKeyword(word: string) {
    update({ keywords: state.keywords.filter((k) => k !== word) });
  }

  function toggleKeywordFilterMode() {
    update({ keywordFilterMode: !state.keywordFilterMode });
  }

  // ビュー用ソースリスト（useMemo で参照を安定させる）
  const allSources = useMemo<NewsSource[]>(
    () => [...NEWS_SOURCES, ...state.customSources],
    [state.customSources],
  );

  // 非表示を除外し、ピン留めを先頭に
  const sources = useMemo<NewsSource[]>(
    () => [
      ...allSources.filter(
        (s) => state.pinnedIds.includes(s.id) && !state.hiddenIds.includes(s.id),
      ),
      ...allSources.filter(
        (s) => !state.pinnedIds.includes(s.id) && !state.hiddenIds.includes(s.id),
      ),
    ],
    [allSources, state.pinnedIds, state.hiddenIds],
  );

  return {
    // ビュー用
    sources,
    allSources,
    // ソース管理
    pinnedIds: state.pinnedIds,
    hiddenIds: state.hiddenIds,
    customSources: state.customSources,
    togglePin,
    toggleHide,
    addCustomSource,
    removeCustomSource,
    // キーワード管理
    keywords: state.keywords,
    keywordFilterMode: state.keywordFilterMode,
    addKeyword,
    removeKeyword,
    toggleKeywordFilterMode,
  };
}

export type { NewsCategory };

"use client";

import { useCallback, useMemo, useState } from "react";
import { Code2 } from "lucide-react";

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SchemaPane } from "@/components/sql/SchemaPane";
import { QueryBuilderPane } from "@/components/sql/QueryBuilderPane";
import { SqlPreviewPane } from "@/components/sql/SqlPreviewPane";
import { ResultPane } from "@/components/sql/ResultPane";
import { generateSQL } from "@/lib/sql/generator";
import { EMPTY_QUERY } from "@/lib/sql/types";
import type { QueryState, SqlSchema } from "@/lib/sql/types";

type Props = {
  schema: SqlSchema;
};

export function SqlWorkspace({ schema }: Props) {
  const [query, setQuery] = useState<QueryState>(EMPTY_QUERY);
  const [pane4Open, setPane4Open] = useState(false);

  const sql = useMemo(() => generateSQL(query), [query]);

  const handleSelectTable = useCallback((tableName: string) => {
    setQuery({ ...EMPTY_QUERY, fromTable: tableName });
  }, []);

  const handleSendToMetabase = useCallback(() => {
    const url = `https://your-metabase.example.com/question/new?sql=${encodeURIComponent(sql)}`;
    alert(
      `本番環境では以下の URL で Metabase へ遷移 / API 連携できます:\n\n${url}\n\n今はプロトタイプのため実際には送信されません。`,
    );
  }, [sql]);

  const togglePane4 = useCallback(() => setPane4Open((v) => !v), []);

  return (
    <SidebarProvider
      defaultOpen
      className="h-screen w-full overflow-hidden bg-background text-foreground"
    >
      <SchemaPane
        schema={schema}
        selectedTable={query.fromTable}
        onSelectTable={handleSelectTable}
      />

      <SidebarInset className="flex min-w-0 flex-col bg-background">
        {/* ヘッダー */}
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border bg-background px-3">
          <SidebarTrigger className="size-7" />
          <div className="flex items-center gap-1.5">
            <Code2 className="size-4 text-muted-foreground" />
            <span className="text-sm font-semibold">SQL ビルダー</span>
          </div>
          <span className="mx-2 text-border">|</span>
          <span className="truncate font-mono text-xs text-muted-foreground">
            {schema.database.name}
          </span>
        </header>

        {/* Pane 2 / 3 / 4 */}
        <div className="flex min-h-0 flex-1">
          <QueryBuilderPane
            schema={schema}
            query={query}
            onChange={setQuery}
          />
          <SqlPreviewPane
            sql={sql}
            onSendToMetabase={handleSendToMetabase}
          />
          <ResultPane
            pane4Open={pane4Open}
            onTogglePane4={togglePane4}
            sql={sql}
          />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

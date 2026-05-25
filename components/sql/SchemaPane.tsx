"use client";

import { useState } from "react";
import { ChevronRight, Database, KeyRound, Table2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import type { SqlSchema } from "@/lib/sql/types";

type Props = {
  schema: SqlSchema;
  selectedTable: string | null;
  onSelectTable: (tableName: string) => void;
};

const TYPE_COLORS: Record<string, string> = {
  integer: "bg-chart-1/15 text-chart-1",
  numeric: "bg-chart-3/15 text-chart-3",
  varchar: "bg-chart-2/15 text-chart-2",
  text: "bg-chart-2/15 text-chart-2",
  timestamp: "bg-chart-4/15 text-chart-4",
  date: "bg-chart-4/15 text-chart-4",
  boolean: "bg-chart-5/15 text-chart-5",
  json: "bg-muted text-muted-foreground",
};

export function SchemaPane({ schema, selectedTable, onSelectTable }: Props) {
  const [expandedTables, setExpandedTables] = useState<Set<string>>(
    new Set(),
  );

  const toggleExpand = (tableId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedTables((prev) => {
      const next = new Set(prev);
      if (next.has(tableId)) next.delete(tableId);
      else next.add(tableId);
      return next;
    });
  };

  const handleSelectTable = (tableName: string, tableId: string) => {
    onSelectTable(tableName);
    setExpandedTables((prev) => {
      if (prev.has(tableId)) return prev;
      return new Set([...prev, tableId]);
    });
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Database className="size-4 shrink-0" />
          <span className="truncate text-sm font-semibold">
            {schema.database.name}
          </span>
        </div>
        <p className="mt-0.5 pl-6 text-xs text-muted-foreground">
          {schema.database.engine}
        </p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>テーブル一覧</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {schema.tables.map((table) => {
                const isExpanded = expandedTables.has(table.id);
                const isSelected = selectedTable === table.name;

                return (
                  <SidebarMenuItem key={table.id}>
                    <SidebarMenuButton
                      isActive={isSelected}
                      onClick={() => handleSelectTable(table.name, table.id)}
                      className="group/row gap-1"
                    >
                      <span
                        onClick={(e) => { e.stopPropagation(); toggleExpand(table.id, e); }}
                        className="flex size-4 shrink-0 items-center justify-center rounded text-muted-foreground"
                      >
                        <ChevronRight
                          className={`size-3 transition-transform duration-150 ${isExpanded ? "rotate-90" : ""}`}
                        />
                      </span>
                      <Table2 className="size-4 shrink-0" />
                      <span className="font-mono text-xs">{table.name}</span>
                      <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">
                        {table.rowCount.toLocaleString("ja-JP")}
                      </span>
                    </SidebarMenuButton>

                    {isExpanded && (
                      <SidebarMenuSub>
                        {table.columns.map((col) => {
                          const colorClass =
                            TYPE_COLORS[col.type] ?? TYPE_COLORS.json;
                          return (
                            <SidebarMenuSubItem key={col.name}>
                              <div className="flex items-center gap-1.5 px-2 py-1">
                                {col.primaryKey ? (
                                  <KeyRound className="size-2.5 shrink-0 text-primary" />
                                ) : (
                                  <span className="size-2.5 shrink-0" />
                                )}
                                <span className="min-w-0 flex-1 truncate font-mono text-xs text-sidebar-foreground">
                                  {col.name}
                                </span>
                                <Badge
                                  className={`shrink-0 px-1 py-0 font-mono text-[9px] leading-4 ${colorClass}`}
                                >
                                  {col.type}
                                </Badge>
                              </div>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

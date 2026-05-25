"use client";

import { Plus, Table2, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import type {
  Join,
  OrderByClause,
  QueryState,
  SqlSchema,
  WhereCondition,
  WhereOperator,
} from "@/lib/sql/types";

const WHERE_OPERATORS: WhereOperator[] = [
  "=",
  "!=",
  ">",
  "<",
  ">=",
  "<=",
  "LIKE",
  "NOT LIKE",
  "IN",
  "IS NULL",
  "IS NOT NULL",
];

type Props = {
  schema: SqlSchema;
  query: QueryState;
  onChange: (query: QueryState) => void;
};

export function QueryBuilderPane({ schema, query, onChange }: Props) {
  const activeTable = schema.tables.find((t) => t.name === query.fromTable);

  const primaryColumns = activeTable
    ? activeTable.columns.map((c) => `${activeTable.name}.${c.name}`)
    : [];

  const joinedColumns = query.joins.flatMap((j) => {
    const t = schema.tables.find((t) => t.name === j.table);
    return t ? t.columns.map((c) => `${t.name}.${c.name}`) : [];
  });

  const allColumns = [...primaryColumns, ...joinedColumns];

  const setFromTable = (tableName: string) => {
    const t = schema.tables.find((t) => t.name === tableName);
    onChange({
      ...query,
      fromTable: tableName,
      columns: [],
      joins: [],
      conditions: t
        ? [
            {
              id: `c-init`,
              logicalOp: "AND",
              column: `${tableName}.${t.columns[0]?.name ?? ""}`,
              operator: "=",
              value: "",
            },
          ]
        : [],
      groupBy: [],
      orderBy: [],
    });
  };

  const toggleColumn = (colRef: string) => {
    const [tableAlias, columnName] = colRef.split(".");
    const exists = query.columns.some(
      (c) => c.tableAlias === tableAlias && c.columnName === columnName,
    );
    if (exists) {
      onChange({
        ...query,
        columns: query.columns.filter(
          (c) => !(c.tableAlias === tableAlias && c.columnName === columnName),
        ),
      });
    } else {
      onChange({
        ...query,
        columns: [
          ...query.columns,
          {
            id: `${tableAlias}-${columnName}`,
            tableAlias,
            columnName,
            aggregate: null,
            alias: "",
          },
        ],
      });
    }
  };

  const addJoin = () => {
    const other = schema.tables.find((t) => t.name !== query.fromTable);
    if (!other) return;
    onChange({
      ...query,
      joins: [
        ...query.joins,
        {
          id: `j-${Date.now()}`,
          type: "INNER JOIN",
          table: other.name,
          onLeft: `${query.fromTable}.id`,
          onRight: `${other.name}.${query.fromTable}_id`,
        },
      ],
    });
  };

  const updateJoin = (id: string, patch: Partial<Join>) => {
    onChange({
      ...query,
      joins: query.joins.map((j) => (j.id === id ? { ...j, ...patch } : j)),
    });
  };

  const removeJoin = (id: string) => {
    onChange({ ...query, joins: query.joins.filter((j) => j.id !== id) });
  };

  const addCondition = () => {
    onChange({
      ...query,
      conditions: [
        ...query.conditions,
        {
          id: `c-${Date.now()}`,
          logicalOp: "AND",
          column: allColumns[0] ?? "",
          operator: "=",
          value: "",
        },
      ],
    });
  };

  const updateCondition = (id: string, patch: Partial<WhereCondition>) => {
    onChange({
      ...query,
      conditions: query.conditions.map((c) =>
        c.id === id ? { ...c, ...patch } : c,
      ),
    });
  };

  const removeCondition = (id: string) => {
    onChange({
      ...query,
      conditions: query.conditions.filter((c) => c.id !== id),
    });
  };

  const toggleGroupBy = (col: string) => {
    const exists = query.groupBy.includes(col);
    onChange({
      ...query,
      groupBy: exists
        ? query.groupBy.filter((c) => c !== col)
        : [...query.groupBy, col],
    });
  };

  const addOrderBy = () => {
    onChange({
      ...query,
      orderBy: [
        ...query.orderBy,
        {
          id: `o-${Date.now()}`,
          column: allColumns[0] ?? "",
          direction: "ASC",
        },
      ],
    });
  };

  const updateOrderBy = (id: string, patch: Partial<OrderByClause>) => {
    onChange({
      ...query,
      orderBy: query.orderBy.map((o) =>
        o.id === id ? { ...o, ...patch } : o,
      ),
    });
  };

  const removeOrderBy = (id: string) => {
    onChange({
      ...query,
      orderBy: query.orderBy.filter((o) => o.id !== id),
    });
  };

  return (
    <div className="flex w-[360px] shrink-0 flex-col border-r border-border">
      <div className="flex h-12 shrink-0 items-center border-b border-border px-4">
        <span className="text-sm font-semibold">クエリビルダー</span>
      </div>

      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-5 p-4">
          {/* FROM */}
          <section className="flex flex-col gap-2">
            <SectionLabel>FROM</SectionLabel>
            <Select value={query.fromTable ?? ""} onValueChange={(v) => v && setFromTable(v)}>
              <SelectTrigger>
                <SelectValue placeholder="テーブルを選択..." />
              </SelectTrigger>
              <SelectContent>
                {schema.tables.map((t) => (
                  <SelectItem key={t.id} value={t.name}>
                    <span className="font-mono text-xs">{t.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {t.displayName}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </section>

          {!activeTable && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
              <Table2 className="size-8 opacity-30" />
              <p className="text-sm">
                FROM テーブルを選択すると
                <br />
                クエリを組み立てられます
              </p>
            </div>
          )}

          {activeTable && (
            <>
              <Separator />

              {/* SELECT */}
              <section className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <SectionLabel>SELECT</SectionLabel>
                  {query.columns.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onChange({ ...query, columns: [] })}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      全解除（SELECT *）
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeTable.columns.map((col) => {
                    const ref = `${activeTable.name}.${col.name}`;
                    const isSelected = query.columns.some(
                      (c) =>
                        c.tableAlias === activeTable.name &&
                        c.columnName === col.name,
                    );
                    return (
                      <button
                        key={col.name}
                        type="button"
                        onClick={() => toggleColumn(ref)}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-xs transition-colors ${
                          isSelected
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        {col.name}
                      </button>
                    );
                  })}
                </div>
                {query.columns.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    未選択の場合は{" "}
                    <code className="font-mono text-foreground">SELECT *</code>{" "}
                    になります
                  </p>
                )}
              </section>

              <Separator />

              {/* JOIN */}
              <section className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <SectionLabel>JOIN</SectionLabel>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={addJoin}
                    className="h-6 gap-1 text-xs"
                  >
                    <Plus className="size-3" />
                    追加
                  </Button>
                </div>
                {query.joins.map((join) => (
                  <div
                    key={join.id}
                    className="flex flex-col gap-1.5 rounded-lg border border-border p-2.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <Select
                        value={join.type}
                        onValueChange={(v) =>
                          updateJoin(join.id, { type: v as Join["type"] })
                        }
                      >
                        <SelectTrigger className="h-7 w-[130px] text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(
                            [
                              "INNER JOIN",
                              "LEFT JOIN",
                              "RIGHT JOIN",
                            ] as const
                          ).map((t) => (
                            <SelectItem
                              key={t}
                              value={t}
                              className="font-mono text-xs"
                            >
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={join.table}
                        onValueChange={(v) =>
                          v && updateJoin(join.id, { table: v })
                        }
                      >
                        <SelectTrigger className="h-7 flex-1 font-mono text-xs">
                          <SelectValue placeholder="テーブル..." />
                        </SelectTrigger>
                        <SelectContent>
                          {schema.tables
                            .filter((t) => t.name !== query.fromTable)
                            .map((t) => (
                              <SelectItem
                                key={t.id}
                                value={t.name}
                                className="font-mono text-xs"
                              >
                                {t.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={() => removeJoin(join.id)}
                      >
                        <Trash2 className="size-3" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-7 shrink-0 font-mono text-muted-foreground">
                        ON
                      </span>
                      <Input
                        value={join.onLeft}
                        onChange={(e) =>
                          updateJoin(join.id, { onLeft: e.target.value })
                        }
                        placeholder="table.column"
                        className="h-7 flex-1 font-mono text-xs"
                      />
                      <span className="shrink-0 text-muted-foreground">=</span>
                      <Input
                        value={join.onRight}
                        onChange={(e) =>
                          updateJoin(join.id, { onRight: e.target.value })
                        }
                        placeholder="table.column"
                        className="h-7 flex-1 font-mono text-xs"
                      />
                    </div>
                  </div>
                ))}
              </section>

              <Separator />

              {/* WHERE */}
              <section className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <SectionLabel>WHERE</SectionLabel>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={addCondition}
                    className="h-6 gap-1 text-xs"
                  >
                    <Plus className="size-3" />
                    条件を追加
                  </Button>
                </div>
                {query.conditions.map((cond, idx) => (
                  <div key={cond.id} className="flex items-center gap-1">
                    {idx === 0 ? (
                      <span className="w-10 shrink-0 text-center font-mono text-xs text-muted-foreground">
                        WHERE
                      </span>
                    ) : (
                      <Select
                        value={cond.logicalOp}
                        onValueChange={(v) =>
                          v && updateCondition(cond.id, {
                            logicalOp: v as "AND" | "OR",
                          })
                        }
                      >
                        <SelectTrigger className="h-7 w-10 shrink-0 px-1 font-mono text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="AND" className="font-mono text-xs">
                            AND
                          </SelectItem>
                          <SelectItem value="OR" className="font-mono text-xs">
                            OR
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    <Select
                      value={cond.column}
                      onValueChange={(v) =>
                        v && updateCondition(cond.id, { column: v })
                      }
                    >
                      <SelectTrigger className="h-7 w-[130px] shrink-0 font-mono text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {allColumns.map((c) => (
                          <SelectItem
                            key={c}
                            value={c}
                            className="font-mono text-xs"
                          >
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select
                      value={cond.operator}
                      onValueChange={(v) =>
                        v && updateCondition(cond.id, {
                          operator: v as WhereOperator,
                        })
                      }
                    >
                      <SelectTrigger className="h-7 w-[88px] shrink-0 font-mono text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {WHERE_OPERATORS.map((op) => (
                          <SelectItem
                            key={op}
                            value={op}
                            className="font-mono text-xs"
                          >
                            {op}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {cond.operator !== "IS NULL" &&
                      cond.operator !== "IS NOT NULL" && (
                        <Input
                          value={cond.value}
                          onChange={(e) =>
                            updateCondition(cond.id, { value: e.target.value })
                          }
                          placeholder="値..."
                          className="h-7 min-w-0 flex-1 text-xs"
                        />
                      )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeCondition(cond.id)}
                    >
                      <Trash2 className="size-3" />
                    </Button>
                  </div>
                ))}
              </section>

              <Separator />

              {/* GROUP BY */}
              <section className="flex flex-col gap-2">
                <SectionLabel>GROUP BY</SectionLabel>
                <div className="flex flex-wrap gap-1.5">
                  {allColumns.map((col) => {
                    const isSelected = query.groupBy.includes(col);
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => toggleGroupBy(col)}
                        className={`inline-flex items-center rounded-md border px-2 py-1 font-mono text-xs transition-colors ${
                          isSelected
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {col}
                      </button>
                    );
                  })}
                </div>
              </section>

              <Separator />

              {/* ORDER BY */}
              <section className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <SectionLabel>ORDER BY</SectionLabel>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={addOrderBy}
                    className="h-6 gap-1 text-xs"
                  >
                    <Plus className="size-3" />
                    追加
                  </Button>
                </div>
                {query.orderBy.map((ob) => (
                  <div key={ob.id} className="flex items-center gap-1.5">
                    <Select
                      value={ob.column}
                      onValueChange={(v) =>
                        v && updateOrderBy(ob.id, { column: v })
                      }
                    >
                      <SelectTrigger className="h-7 flex-1 font-mono text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {allColumns.map((c) => (
                          <SelectItem
                            key={c}
                            value={c}
                            className="font-mono text-xs"
                          >
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select
                      value={ob.direction}
                      onValueChange={(v) =>
                        v && updateOrderBy(ob.id, {
                          direction: v as "ASC" | "DESC",
                        })
                      }
                    >
                      <SelectTrigger className="h-7 w-[80px] font-mono text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ASC" className="font-mono text-xs">
                          ASC ↑
                        </SelectItem>
                        <SelectItem value="DESC" className="font-mono text-xs">
                          DESC ↓
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeOrderBy(ob.id)}
                    >
                      <Trash2 className="size-3" />
                    </Button>
                  </div>
                ))}
              </section>

              <Separator />

              {/* LIMIT */}
              <section className="flex flex-col gap-2">
                <SectionLabel>LIMIT</SectionLabel>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={query.limit ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...query,
                        limit:
                          e.target.value === ""
                            ? null
                            : parseInt(e.target.value, 10),
                      })
                    }
                    placeholder="件数..."
                    className="h-8 w-[120px]"
                  />
                  {query.limit !== null && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-muted-foreground"
                      onClick={() => onChange({ ...query, limit: null })}
                    >
                      クリア
                    </Button>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

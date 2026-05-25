"use client";

import { useState } from "react";
import { Play, Table2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Pane4Toggle } from "@/components/workspace/Pane4Toggle";

type MockRow = Record<string, string | number | null>;
type MockResult = { columns: string[]; rows: MockRow[] };

const MOCK_DATA: Record<string, MockResult> = {
  users: {
    columns: ["id", "name", "email", "age", "country", "created_at"],
    rows: [
      {
        id: 1,
        name: "田中 太郎",
        email: "tanaka@example.com",
        age: 32,
        country: "JP",
        created_at: "2024-01-15 09:00:00",
      },
      {
        id: 2,
        name: "山田 花子",
        email: "yamada@example.com",
        age: 28,
        country: "JP",
        created_at: "2024-02-20 14:30:00",
      },
      {
        id: 3,
        name: "鈴木 一郎",
        email: "suzuki@example.com",
        age: 45,
        country: "US",
        created_at: "2024-03-10 11:15:00",
      },
    ],
  },
  orders: {
    columns: ["id", "user_id", "status", "total_amount", "created_at"],
    rows: [
      {
        id: 101,
        user_id: 1,
        status: "completed",
        total_amount: 15800,
        created_at: "2024-06-01 10:00:00",
      },
      {
        id: 102,
        user_id: 2,
        status: "pending",
        total_amount: 3200,
        created_at: "2024-06-02 15:00:00",
      },
      {
        id: 103,
        user_id: 1,
        status: "completed",
        total_amount: 8900,
        created_at: "2024-06-05 09:30:00",
      },
    ],
  },
  order_items: {
    columns: ["id", "order_id", "product_id", "quantity", "unit_price"],
    rows: [
      { id: 1, order_id: 101, product_id: 5, quantity: 2, unit_price: 3200 },
      { id: 2, order_id: 101, product_id: 12, quantity: 1, unit_price: 9400 },
      { id: 3, order_id: 102, product_id: 3, quantity: 4, unit_price: 800 },
    ],
  },
  products: {
    columns: ["id", "name", "category_id", "price", "stock_quantity"],
    rows: [
      {
        id: 1,
        name: "ワイヤレスマウス",
        category_id: 2,
        price: 3200,
        stock_quantity: 142,
      },
      {
        id: 2,
        name: "メカニカルキーボード",
        category_id: 2,
        price: 12800,
        stock_quantity: 38,
      },
      {
        id: 3,
        name: "USB-C ハブ",
        category_id: 2,
        price: 4500,
        stock_quantity: 87,
      },
    ],
  },
  categories: {
    columns: ["id", "name", "parent_id"],
    rows: [
      { id: 1, name: "電子機器", parent_id: null },
      { id: 2, name: "PC 周辺機器", parent_id: 1 },
      { id: 3, name: "ファッション", parent_id: null },
    ],
  },
};

function getMockResult(sql: string): MockResult {
  for (const [table, data] of Object.entries(MOCK_DATA)) {
    if (sql.includes(`FROM ${table}`)) {
      return data;
    }
  }
  return {
    columns: ["メッセージ"],
    rows: [{ メッセージ: "このテーブルのモックデータはありません" }],
  };
}

type Props = {
  pane4Open: boolean;
  onTogglePane4: () => void;
  sql: string;
};

export function ResultPane({ pane4Open, onTogglePane4, sql }: Props) {
  const [result, setResult] = useState<MockResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const isPlaceholder = sql.startsWith("--");

  const handleRun = async () => {
    setIsRunning(true);
    await new Promise((r) => setTimeout(r, 700));
    setResult(getMockResult(sql));
    setIsRunning(false);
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
    <div className="flex w-[380px] shrink-0 flex-col border-l border-border">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border px-3">
        <span className="text-sm font-semibold">実行結果</span>
        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            onClick={handleRun}
            disabled={isPlaceholder || isRunning}
            className="h-7 gap-1.5 text-xs"
          >
            <Play className="size-3" />
            {isRunning ? "実行中..." : "実行"}
          </Button>
          <Pane4Toggle open={true} onToggle={onTogglePane4} />
        </div>
      </div>

      <ScrollArea className="flex-1">
        {!result ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
            <Table2 className="size-8 opacity-30" />
            <p className="text-sm">
              「実行」ボタンを押すと
              <br />
              モックデータが表示されます
            </p>
          </div>
        ) : (
          <div className="p-4">
            <p className="mb-2 text-xs text-muted-foreground">
              {result.rows.length} 行（モックデータ）
            </p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {result.columns.map((col) => (
                      <th
                        key={col}
                        className="px-3 py-2 text-left font-mono font-medium text-muted-foreground"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-border last:border-0 hover:bg-muted/30"
                    >
                      {result.columns.map((col) => (
                        <td
                          key={col}
                          className="px-3 py-2 font-mono text-foreground"
                        >
                          {row[col] === null ? (
                            <span className="italic text-muted-foreground">
                              NULL
                            </span>
                          ) : (
                            String(row[col])
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

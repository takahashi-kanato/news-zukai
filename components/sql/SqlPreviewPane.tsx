"use client";

import { useCallback, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Token = {
  type: "keyword" | "string" | "number" | "comment" | "punctuation" | "plain";
  value: string;
};

const SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "LEFT",
  "RIGHT",
  "INNER",
  "OUTER",
  "ON",
  "AND",
  "OR",
  "NOT",
  "ORDER",
  "BY",
  "GROUP",
  "HAVING",
  "LIMIT",
  "OFFSET",
  "AS",
  "IS",
  "NULL",
  "LIKE",
  "IN",
  "DISTINCT",
  "COUNT",
  "SUM",
  "AVG",
  "MAX",
  "MIN",
  "ASC",
  "DESC",
]);

function tokenize(sql: string): Token[] {
  const result: Token[] = [];
  let i = 0;

  while (i < sql.length) {
    if (sql[i] === "-" && sql[i + 1] === "-") {
      const end = sql.indexOf("\n", i);
      const val = end === -1 ? sql.slice(i) : sql.slice(i, end);
      result.push({ type: "comment", value: val });
      i += val.length;
      continue;
    }

    if (sql[i] === "'") {
      let j = i + 1;
      while (j < sql.length && sql[j] !== "'") j++;
      result.push({ type: "string", value: sql.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    if (/[a-zA-Z_]/.test(sql[i])) {
      let j = i;
      while (j < sql.length && /[a-zA-Z0-9_.%]/.test(sql[j])) j++;
      const word = sql.slice(i, j);
      const upper = word.toUpperCase();
      result.push({
        type: SQL_KEYWORDS.has(upper) ? "keyword" : "plain",
        value: word,
      });
      i = j;
      continue;
    }

    if (/[0-9]/.test(sql[i])) {
      let j = i;
      while (j < sql.length && /[0-9.]/.test(sql[j])) j++;
      result.push({ type: "number", value: sql.slice(i, j) });
      i = j;
      continue;
    }

    if (/[=!<>(),*]/.test(sql[i])) {
      result.push({ type: "punctuation", value: sql[i] });
      i++;
      continue;
    }

    result.push({ type: "plain", value: sql[i] });
    i++;
  }

  return result;
}

function SqlHighlight({ sql }: { sql: string }) {
  const tokens = tokenize(sql);
  return (
    <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-all">
      {tokens.map((tok, idx) => {
        if (tok.type === "keyword") {
          return (
            <span key={idx} className="font-semibold text-primary">
              {tok.value}
            </span>
          );
        }
        if (tok.type === "string") {
          return (
            <span key={idx} className="text-chart-2">
              {tok.value}
            </span>
          );
        }
        if (tok.type === "number") {
          return (
            <span key={idx} className="text-chart-3">
              {tok.value}
            </span>
          );
        }
        if (tok.type === "comment") {
          return (
            <span key={idx} className="italic text-muted-foreground">
              {tok.value}
            </span>
          );
        }
        if (tok.type === "punctuation") {
          return (
            <span key={idx} className="text-muted-foreground">
              {tok.value}
            </span>
          );
        }
        return <span key={idx}>{tok.value}</span>;
      })}
    </pre>
  );
}

type Props = {
  sql: string;
  onSendToMetabase: () => void;
};

export function SqlPreviewPane({ sql, onSendToMetabase }: Props) {
  const [copied, setCopied] = useState(false);
  const isPlaceholder = sql.startsWith("--");

  const handleCopy = useCallback(async () => {
    if (isPlaceholder) return;
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [sql, isPlaceholder]);

  return (
    <div className="flex min-w-0 flex-1 flex-col border-r border-border">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border px-4">
        <span className="text-sm font-semibold">SQL プレビュー</span>
        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onSendToMetabase}
                  disabled={isPlaceholder}
                  className="h-7 gap-1.5 text-xs"
                >
                  <ExternalLink className="size-3" />
                  Metabase へ送信
                </Button>
              }
            />
            <TooltipContent side="bottom">
              Metabase API でクエリとして反映します
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  disabled={isPlaceholder}
                  className="h-7 gap-1.5 text-xs"
                >
                  {copied ? (
                    <Check className="size-3" />
                  ) : (
                    <Copy className="size-3" />
                  )}
                  {copied ? "コピー済み" : "コピー"}
                </Button>
              }
            />
            <TooltipContent side="bottom">
              SQL をクリップボードにコピー
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <div
            className={`rounded-lg border p-4 ${isPlaceholder ? "border-border bg-muted/20" : "border-border bg-card"}`}
          >
            <SqlHighlight sql={sql} />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

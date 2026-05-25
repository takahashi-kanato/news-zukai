import type {
  QueryState,
  SelectedColumn,
  WhereCondition,
  OrderByClause,
} from "./types";

function formatColumn(col: SelectedColumn): string {
  const ref = `${col.tableAlias}.${col.columnName}`;
  const expr = col.aggregate ? `${col.aggregate}(${ref})` : ref;
  return col.alias ? `${expr} AS ${col.alias}` : expr;
}

function needsQuotes(value: string): boolean {
  if (value === "") return false;
  if (value.startsWith("'") && value.endsWith("'")) return false;
  return isNaN(Number(value));
}

function formatCondition(cond: WhereCondition, index: number): string {
  const prefix = index === 0 ? "" : `${cond.logicalOp} `;

  if (cond.operator === "IS NULL" || cond.operator === "IS NOT NULL") {
    return `${prefix}${cond.column} ${cond.operator}`;
  }

  if (cond.operator === "IN") {
    return `${prefix}${cond.column} IN (${cond.value})`;
  }

  const val = needsQuotes(cond.value) ? `'${cond.value}'` : cond.value;
  return `${prefix}${cond.column} ${cond.operator} ${val}`;
}

function formatOrderBy(ob: OrderByClause): string {
  return `${ob.column} ${ob.direction}`;
}

export function generateSQL(query: QueryState): string {
  if (!query.fromTable) {
    return "-- FROM テーブルを選択してください";
  }

  const lines: string[] = [];

  // SELECT
  if (query.columns.length === 0) {
    lines.push("SELECT *");
  } else {
    const colExprs = query.columns.map(formatColumn);
    lines.push(`SELECT\n  ${colExprs.join(",\n  ")}`);
  }

  // FROM
  lines.push(`FROM ${query.fromTable}`);

  // JOINs
  for (const join of query.joins) {
    if (join.table && join.onLeft && join.onRight) {
      lines.push(`${join.type} ${join.table}\n  ON ${join.onLeft} = ${join.onRight}`);
    }
  }

  // WHERE
  const validConditions = query.conditions.filter(
    (c) =>
      c.column &&
      (c.operator === "IS NULL" ||
        c.operator === "IS NOT NULL" ||
        c.value !== ""),
  );
  if (validConditions.length > 0) {
    const condExprs = validConditions.map(formatCondition);
    lines.push(`WHERE ${condExprs.join("\n  ")}`);
  }

  // GROUP BY
  if (query.groupBy.length > 0) {
    lines.push(`GROUP BY ${query.groupBy.join(", ")}`);
  }

  // ORDER BY
  const validOrderBy = query.orderBy.filter((o) => o.column);
  if (validOrderBy.length > 0) {
    lines.push(`ORDER BY ${validOrderBy.map(formatOrderBy).join(", ")}`);
  }

  // LIMIT
  if (query.limit !== null && query.limit > 0) {
    lines.push(`LIMIT ${query.limit}`);
  }

  return lines.join("\n");
}

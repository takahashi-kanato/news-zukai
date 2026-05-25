export type ColumnType =
  | "integer"
  | "varchar"
  | "text"
  | "numeric"
  | "boolean"
  | "timestamp"
  | "date"
  | "json";

export type SchemaColumn = {
  name: string;
  displayName: string;
  type: ColumnType;
  primaryKey: boolean;
  nullable: boolean;
};

export type SchemaTable = {
  id: string;
  name: string;
  displayName: string;
  schema: string;
  rowCount: number;
  columns: SchemaColumn[];
};

export type SchemaDatabase = {
  id: number;
  name: string;
  engine: string;
};

export type SqlSchema = {
  database: SchemaDatabase;
  tables: SchemaTable[];
};

// --- Query Builder State ---

export type AggregateFunction = "COUNT" | "SUM" | "AVG" | "MAX" | "MIN";

export type SelectedColumn = {
  id: string;
  tableAlias: string;
  columnName: string;
  aggregate: AggregateFunction | null;
  alias: string;
};

export type JoinType = "INNER JOIN" | "LEFT JOIN" | "RIGHT JOIN";

export type Join = {
  id: string;
  type: JoinType;
  table: string;
  onLeft: string;
  onRight: string;
};

export type WhereOperator =
  | "="
  | "!="
  | ">"
  | "<"
  | ">="
  | "<="
  | "LIKE"
  | "NOT LIKE"
  | "IN"
  | "IS NULL"
  | "IS NOT NULL";

export type WhereCondition = {
  id: string;
  logicalOp: "AND" | "OR";
  column: string;
  operator: WhereOperator;
  value: string;
};

export type OrderByClause = {
  id: string;
  column: string;
  direction: "ASC" | "DESC";
};

export type QueryState = {
  fromTable: string | null;
  columns: SelectedColumn[];
  joins: Join[];
  conditions: WhereCondition[];
  groupBy: string[];
  orderBy: OrderByClause[];
  limit: number | null;
};

export const EMPTY_QUERY: QueryState = {
  fromTable: null,
  columns: [],
  joins: [],
  conditions: [],
  groupBy: [],
  orderBy: [],
  limit: null,
};

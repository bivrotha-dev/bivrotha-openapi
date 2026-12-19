/** An OpenAPI 3.1 document. */
export interface OpenApiDocument {
  openapi: string;
  info: { title: string; version: string; description?: string; [key: string]: unknown };
  servers?: { url: string; description?: string }[];
  paths: Record<string, Record<string, unknown>>;
  components?: Record<string, Record<string, unknown>>;
  [key: string]: unknown;
}

/** The management API (https://app.bivrotha.com/api/v1): no edge operations, no internal routes. */
export const management: OpenApiDocument;
/** The edge API (https://edge.bivrotha.com): the data plane, without internal operations. */
export const edge: OpenApiDocument;
/** The management API with the edge operations merged in (`GET /api/v1/openapi.json?include=edge`). */
export const merged: OpenApiDocument;
/** The contract date, YYYY-MM-DD: `info.version` of each document. */
export const version: string;

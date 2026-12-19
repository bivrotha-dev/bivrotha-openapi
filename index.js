import edge from "./edge.json" with { type: "json" };
import management from "./management.json" with { type: "json" };
import merged from "./merged.json" with { type: "json" };

export { edge, management, merged };

/** The contract date (YYYY-MM-DD): `info.version` of every document, and this package's version as YYYY.M.D. */
export const version = management.info.version;

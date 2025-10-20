// JSDoc typedefs for layer configs
/**
 * @typedef {'descriptive'|'diagnostic'|'predictive'|'prescriptive'|'cognitive'} Layer
 *
 * @typedef {Object} FilterDef
 * @property {string} [id]
 * @property {string} [label]
 *
 * @typedef {Object} KpiDef
 * @property {string} [id]
 * @property {string} [label]
 *
 * @typedef {Object} SectionDef
 * @property {string} [id]
 * @property {string} [type]
 *
 * @typedef {Object} InsightDef
 * @property {string} [id]
 * @property {string} [type]
 *
 * @typedef {Object} LayerConfig
 * @property {FilterDef[]|string[]} filters
 * @property {KpiDef[]|string[]} kpis
 * @property {SectionDef[]|string[]} sections
 * @property {InsightDef[]|string[]} insights
 */

/** @type {Layer[]} */
export const PRIORITY = ['cognitive','prescriptive','predictive','diagnostic','descriptive'];

/**
 * Deterministic deep merge by priority (left-most wins for scalar/object props).
 * Arrays are merged with de-duplication by `id` when present, else by string value, else by JSON string.
 * @param {LayerConfig[]} configs
 * @returns {LayerConfig}
 */
export function mergeByPriority(configs) {
  /** @type {LayerConfig} */
  const base = { filters: [], kpis: [], sections: [], insights: [] };

  const mergeArray = (a, b) => {
    const out = [...a];
    const seen = new Set();
    const add = (item) => {
      const key = typeof item === 'string' ? item : (item && typeof item === 'object' && 'id' in item && item.id) ? item.id : JSON.stringify(item);
      if (!seen.has(key)) {
        seen.add(key);
        out.push(item);
      }
    };
    // seed with existing
    for (const item of a) add(item);
    for (const item of b) add(item);
    return out;
  };

  const deepMerge = (t, s) => {
    const o = { ...t };
    for (const [k, v] of Object.entries(s || {})) {
      const tv = o[k];
      if (Array.isArray(tv) && Array.isArray(v)) o[k] = mergeArray(tv, v);
      else if (isPlain(tv) && isPlain(v)) o[k] = deepMerge(tv, v);
      else if (tv === undefined) o[k] = v; // prefer earlier (higher priority) value already set
      // if tv defined, keep tv (higher priority)
    }
    return o;
  };

  const isPlain = (x) => x && typeof x === 'object' && !Array.isArray(x);

  return configs.reduce((acc, cfg) => deepMerge(acc, cfg || {}), base);
}

/**
 * Resolve effective config for selected layers using global PRIORITY.
 * @param {Record<Layer, LayerConfig>} registry
 * @param {Layer[]} selected
 * @returns {LayerConfig}
 */
export function resolveConfig(registry, selected) {
  const ordered = PRIORITY.filter((l) => selected.includes(l));
  const configs = ordered.map((l) => registry[l]);
  return mergeByPriority(configs);
}

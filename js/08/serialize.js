// serialize converts a value into a JSON-safe tree that deserialize can turn
// back into the original value, including types plain JSON loses.
export function serialize(value) {
  if (value === null) return { t: 'null' };
  if (value === undefined) return { t: 'undefined' };
  if (value instanceof Date) return { t: 'date', v: value.toISOString() };
  if (value instanceof Map) return { t: 'map', v: [...value].map(([k, v]) => [serialize(k), serialize(v)]) };
  if (value instanceof Set) return { t: 'set', v: [...value].map(serialize) };
  if (Array.isArray(value)) return { t: 'array', v: value.map(serialize) };

  switch (typeof value) {
    case 'string':
    case 'number':
    case 'boolean':
      return { t: typeof value, v: value };
    case 'bigint':
      return { t: 'bigint', v: value.toString() };
    case 'object':
      return { t: 'object', v: Object.entries(value).map(([k, v]) => [k, serialize(v)]) };
    default:
      throw new TypeError(`cannot serialize a ${typeof value}`);
  }
}

export function deserialize(node) {
  switch (node.t) {
    case 'null':
      return null;
    case 'undefined':
      return undefined;
    case 'date':
      return new Date(node.v);
    case 'map':
      return new Map(node.v.map(([k, v]) => [deserialize(k), deserialize(v)]));
    case 'set':
      return new Set(node.v.map(deserialize));
    case 'array':
      return node.v.map(deserialize);
    case 'string':
    case 'number':
    case 'boolean':
      return node.v;
    case 'bigint':
      return BigInt(node.v);
    case 'object':
      return Object.fromEntries(node.v.map(([k, v]) => [k, deserialize(v)]));
    default:
      throw new TypeError(`unknown node type "${node.t}"`);
  }
}

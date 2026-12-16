export const hashString = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const noise01 = (seed: string, k: number): number => {
  let h = hashString(`${seed}|${k}`);
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
};

export const pick = <T>(arr: readonly T[], seed: string): T => arr[hashString(seed) % arr.length];
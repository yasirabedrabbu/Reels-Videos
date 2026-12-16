import type { MouthShape } from "../types";

export type MouthBlend = { from: MouthShape; to: MouthShape; mix: number };
export const CLOSED: MouthBlend = { from: "X", to: "X", mix: 0 };

// shapes = prottek 1/30 sec er jonno ekta akkhor (A-H, X)
export const blendAt = (shapes: string, t: number, fps = 30): MouthBlend => {
  const f = Math.max(0, t * fps);
  const i = Math.floor(f);
  return {
    from: (shapes[i] ?? "X") as MouthShape,
    to: (shapes[i + 1] ?? "X") as MouthShape,
    mix: f - i,
  };
};
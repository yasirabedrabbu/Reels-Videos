import type { Emotion } from "../types";

export type Line = {
  start: number;
  end: number;
  speakerIds: string[];
  spokenText: string;
  emotion: Emotion;
  sceneStart: number;
};
export type Timeline = { lines: Line[]; duration: number };

export const lineAt = (tl: Timeline, t: number): Line => {
  let cur = tl.lines[0];
  for (const l of tl.lines) {
    if (l.start <= t) cur = l;
    else break;
  }
  return cur;
};

export const speakersAt = (tl: Timeline, t: number): string[] => {
  const l = tl.lines.find((x) => t >= x.start && t < x.end);
  return l ? l.speakerIds : [];
};

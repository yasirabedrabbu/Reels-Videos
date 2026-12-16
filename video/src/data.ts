import data from "./timeline.json";

export const FPS = 60; // render ধীর হলে 30 দিন

export type Actor = {
  who: string; x: number; pose: string; hold: string | null; item: string | null;
  lean: number; walk: [number, number] | null;
};
export type PropData = { kind: string; x0: number; x1: number; back: boolean; lights: boolean };
export type ShotData = {
  id: string; start: number; end: number; scene: string; mood: string; cam: string; move: string;
  fx: string; cast: Actor[]; props: PropData[]; insert: string | null;
  text: string | null; tstyle: string | null; emo: string | null;
};

export const timeline = data;
export const shotsOf = (part: number) => (data[part - 1] as unknown as { shots: ShotData[] }).shots;
export const frames = (seconds: number) => Math.ceil(seconds * FPS);
import data from "./timeline.json";

export const FPS = 60;

export type ShotData = {
  id: string;
  start: number;
  end: number;
  move: string;
  fx: string;
  text: string | null;
  tstyle: string | null;
};

export const timeline = data;
export const shotsOf = (part: number) =>
  (data[part - 1] as unknown as { shots: ShotData[] }).shots;
export const frames = (seconds: number) => Math.ceil(seconds * FPS);
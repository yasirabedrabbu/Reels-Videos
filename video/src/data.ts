import data from "./timeline.json";

export const FPS = 60;
export const timeline = data;
export const frames = (seconds: number) => Math.ceil(seconds * FPS);

export const COLORS: Record<number, [string, string]> = {
  1: ["#4a5b73", "#1c2433"],
  2: ["#b08a5a", "#4a3520"],
  3: ["#1f2f63", "#090e24"],
  4: ["#263b70", "#0c1330"],
  5: ["#e8b04b", "#8a4f1d"],
  6: ["#f08a4b", "#6b2a3a"],
};
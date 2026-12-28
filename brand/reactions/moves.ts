import { clamp, passed } from "./springs";

// Through the air from one moment to another, in pixels.
export const leap = (at: number, from: number, to: number, high: number) => {
  const share = passed(at, from, to);
  return high * 4 * share * (1 - share);
};

// Up and gone again between two moments, softly at both ends.
export const swell = (at: number, from: number, to: number) =>
  Math.sin(Math.PI * passed(at, from, to)) ** 0.7;

// To and fro, `times` a second.
export const sway = (at: number, times: number) =>
  Math.sin(at * times * 2 * Math.PI);

// Between 0 and 1: up for long, down in an instant.
export const beat = (at: number, times: number) =>
  Math.abs(Math.sin(at * times * Math.PI)) ** 0.6;

export const within = (value: number, most = 1) => clamp(value, 0, most);

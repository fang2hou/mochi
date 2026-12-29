import { ElapsedTime, type ElapsedTimeProps } from "./elapsed-time";

export type ElapsedMinutesProps = Omit<ElapsedTimeProps, "until" | "unit">;

/** @deprecated Use `ElapsedTime` of `elapsed-time`, with `unit="minutes"`. */
export function ElapsedMinutes(props: ElapsedMinutesProps) {
  return <ElapsedTime {...props} unit="minutes" />;
}

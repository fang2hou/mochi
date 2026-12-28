"use client";

import { classes } from "./part";
import { StepTrack, type StepTrackProps, type TrackStep } from "./step-track";

export type ParcelStep = TrackStep;
export type ParcelTrackProps = StepTrackProps;

const pieces = {
  mark: "ui-parcel-track__mark",
  title: "ui-parcel-track__title",
  note: "ui-parcel-track__note",
};

// The former name of `StepTrack`. Its classes are there too, so a sheet written for them still holds.
export function ParcelTrack({ className, ...rest }: ParcelTrackProps) {
  return (
    <StepTrack
      pieces={pieces}
      {...rest}
      className={classes("ui-parcel-track", className)}
    />
  );
}

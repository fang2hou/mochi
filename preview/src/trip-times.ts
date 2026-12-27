import type { TimeRange } from "../../registry/ui/time-slots";

// Wednesday and Thursday; the third number is the hour, the fourth the minute.
export const tripDays = [new Date(2027, 0, 20), new Date(2027, 0, 21)] as const;

const at = (day: 0 | 1, hour: number, minute = 0) =>
  tripDays[day].getTime() + (hour * 60 + minute) * 60_000;
const plus = (time: number, minutes: number) => time + minutes * 60_000;

export const dayStart = (day: 0 | 1) => at(day, 8);

const rideMinutes = 146;
const transferMinutes = 20;
const trainFrom = (day: 0 | 1, hour: number, minute: number): TimeRange => {
  const start = at(day, hour, minute);
  return { start, end: plus(start, rideMinutes) };
};

export const outbound = {
  o1: trainFrom(0, 9, 3),
  o2: trainFrom(0, 9, 33),
  o3: trainFrom(0, 10, 3),
};
export const back = {
  b1: trainFrom(1, 14, 3),
  b2: trainFrom(1, 15, 33),
  b3: trainFrom(1, 17, 3),
};
export const sameEvening = {
  e1: trainFrom(0, 17, 33),
  e2: trainFrom(0, 18, 33),
  e3: trainFrom(0, 19, 33),
};
// How far each hotel is from the customer, in minutes.
export const hotelWay = { h1: 12, h2: 16, h3: 25 };

export type OutboundId = keyof typeof outbound;
export type BackId = keyof typeof back | keyof typeof sameEvening;
export type HotelId = keyof typeof hotelWay;

export interface TripChoice {
  readonly out: OutboundId;
  readonly back: BackId;
  // Missing where one comes back the same evening.
  readonly hotel?: HotelId | undefined;
}

export type TripPlace =
  | "out"
  | "toCustomer"
  | "meeting"
  | "toHotel"
  | "hotel"
  | "night"
  | "toTour"
  | "tour"
  | "toStation"
  | "back";

export interface PlacedStop extends TimeRange {
  readonly id: TripPlace;
}

const meeting = { start: at(0, 13), end: at(0, 16, 30) };
const tour = { start: at(1, 10), end: at(1, 12) };
const spareBeforeTour = 20;
const spareAtStation = 18;

export const trainBack = (id: BackId): TimeRange =>
  ({ ...back, ...sameEvening })[id];

// Everything between the choices follows from them.
export function stopsOf({
  out,
  back: backId,
  hotel,
}: TripChoice): readonly [readonly PlacedStop[], readonly PlacedStop[]] {
  const train = outbound[out];
  const home = trainBack(backId);
  const toStation = {
    start: plus(home.start, -transferMinutes - spareAtStation),
    end: plus(home.start, -spareAtStation),
  };
  const first: readonly PlacedStop[] = [
    { id: "out", ...train },
    {
      id: "toCustomer",
      start: train.end,
      end: plus(train.end, transferMinutes),
    },
    { id: "meeting", ...meeting },
  ];
  const homeward: readonly PlacedStop[] = [
    { id: "toStation", ...toStation },
    { id: "back", ...home },
  ];
  if (hotel === undefined) return [[...first, ...homeward], []];
  const way = hotelWay[hotel];
  const leaves = plus(tour.start, -spareBeforeTour - way);
  return [
    [
      ...first,
      { id: "toHotel", start: meeting.end, end: plus(meeting.end, way) },
      { id: "hotel", start: plus(meeting.end, way), end: at(0, 20) },
    ],
    [
      { id: "night", start: dayStart(1), end: leaves },
      { id: "toTour", start: leaves, end: plus(leaves, way) },
      { id: "tour", ...tour },
      ...homeward,
    ],
  ];
}

// The hotel nearest to one that is gone, by the way to the customer.
export const nearestHotel = (gone: HotelId): HotelId =>
  (Object.keys(hotelWay) as HotelId[])
    .filter((id) => id !== gone)
    .toSorted(
      (a, b) =>
        Math.abs(hotelWay[a] - hotelWay[gone]) -
        Math.abs(hotelWay[b] - hotelWay[gone]),
    )[0] ?? gone;

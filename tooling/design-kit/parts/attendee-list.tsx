import {
  AttendeeList,
  type AttendeeState,
} from "../../../registry/ui/attendee-list";
import { describePart } from "../description";

const states = [
  "free",
  "busy",
  "off",
  "night",
  "waiting",
  "accepted",
  "declined",
] as const;

export default describePart(
  {
    component: "Attendee",
    code: "<AttendeeList people={people} />",
    root: ".ui-attendee-list__person",
    variants: { state: states },
    width: 340,
    restsAfter: 900,
    sheet:
      "[data-cell] .ui-attendee-list__name { line-height: var(--leading-body); }",
    recognise: (element) => ({
      state: element.getAttribute("data-state") ?? "free",
    }),
    render: ({ state }) => (
      <AttendeeList
        people={[
          {
            id: "1",
            name: "Maya Reed",
            place: "Lisbon",
            time: "Wed 08:00",
            state: state as AttendeeState,
          },
        ]}
      />
    ),
    layers: {
      ".ui-attendee-list__person": { width: "fixed" },
      ".ui-attendee-list__name": { text: "name" },
      ".ui-attendee-list__note": { shown: "note" },
      ".ui-avatar": { exposed: true },
    },
  },
  {
    component: "AttendeeList",
    code: "<AttendeeList people={people} />",
    root: ".ui-attendee-list",
    variants: {},
    width: 340,
    restsAfter: 900,
    sheet:
      "[data-cell] .ui-attendee-list__name { line-height: var(--leading-body); }",
    render: () => (
      <AttendeeList
        people={[
          { id: "1", name: "Maya Reed", state: "accepted" },
          { id: "2", name: "Milo Ray", state: "waiting" },
          { id: "3", name: "Mona Rhee", state: "declined" },
        ]}
      />
    ),
    layers: { ".ui-attendee-list": { slot: "people" } },
  },
);

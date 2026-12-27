import { Autocomplete } from "@base-ui/react/autocomplete";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../registry/ui/breadcrumb";
import { CodeInput } from "../registry/ui/code-input";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../registry/ui/command";
import { DataTable } from "../registry/ui/data-table";
import { Pagination } from "../registry/ui/pagination";
import type { Cases } from "./case";

const nothing = () => undefined;
const places = ["Calendar", "Members", "Invoices"] as const;
const bills = places.map((name, index) => ({ id: name, name, sum: index }));
const billColumns = [
  { id: "name", header: "Name", primary: true },
  { id: "sum", header: "Sum", numeric: true },
];
const pageNumbers = [1, 2, 3, 4, 5] as const;

export const records: Cases = {
  breadcrumb: {
    mochi: ({ turn }) => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Room {turn}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    bare: ({ turn }) => (
      <nav aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#settings">Settings</a>
          </li>
          <li>
            <span aria-current="page">Room {turn}</span>
          </li>
        </ol>
      </nav>
    ),
    act: "hover",
    target: "a",
  },
  "code-input": {
    mochi: ({ turn }) => (
      <CodeInput length={6} defaultValue="48" id={`${turn}`} />
    ),
    bare: ({ turn }) => (
      <input
        id={`${turn}`}
        aria-label="Code"
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength={6}
        defaultValue="48"
      />
    ),
    act: "type",
    target: "input",
  },
  command: {
    mochi: ({ turn }) => (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandGroup heading={`Places ${turn}`}>
            {places.map((place) => (
              <CommandItem key={place}>{place}</CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    ),
    bare: ({ turn }) => (
      <Autocomplete.Root inline open items={places}>
        <Autocomplete.Input aria-label="Search" />
        <Autocomplete.List>
          <Autocomplete.Group>
            <Autocomplete.GroupLabel>Places {turn}</Autocomplete.GroupLabel>
            {places.map((place) => (
              <Autocomplete.Item key={place} value={place}>
                {place}
              </Autocomplete.Item>
            ))}
          </Autocomplete.Group>
        </Autocomplete.List>
      </Autocomplete.Root>
    ),
    act: "type",
    target: "input",
  },
  "data-table": {
    mochi: ({ turn }) => (
      <DataTable
        columns={billColumns}
        data={bills}
        selectable
        cardsBelow={0}
        sort={{ id: "sum", desc: turn % 2 === 1 }}
      />
    ),
    bare: ({ turn }) => (
      <table>
        <thead>
          <tr>
            <th>
              <button type="button">Name</button>
            </th>
            <th aria-sort={turn % 2 === 1 ? "descending" : "ascending"}>
              <button type="button">Sum</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {(turn % 2 === 1 ? bills.toReversed() : bills).map(({ id, sum }) => (
            <tr key={id}>
              <th scope="row">
                <input type="checkbox" aria-label={id} />
                {id}
              </th>
              <td>{sum}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
    act: "press",
    target: "button",
  },
  pagination: {
    mochi: ({ turn }) => (
      <Pagination
        page={(turn % 5) + 1}
        pageCount={5}
        form="full"
        onPageChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <nav aria-label="Pages">
        <button type="button">Previous</button>
        {pageNumbers.map((page) => (
          <button
            key={page}
            type="button"
            aria-current={page === (turn % 5) + 1 ? "page" : undefined}
          >
            {page}
          </button>
        ))}
        <button type="button">Next</button>
      </nav>
    ),
    act: "press",
    target: "button:nth-of-type(3)",
  },
};

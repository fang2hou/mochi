import { Autocomplete } from "@base-ui/react/autocomplete";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { NavigationMenu as BaseNavigation } from "@base-ui/react/navigation-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../registry/ui/breadcrumb";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "../registry/ui/carousel";
import { BarChart } from "../registry/ui/chart";
import { CodeInput } from "../registry/ui/code-input";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../registry/ui/command";
import { DataTable } from "../registry/ui/data-table";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "../registry/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../registry/ui/navigation-menu";
import { Pagination } from "../registry/ui/pagination";
import { Prose } from "../registry/ui/prose";
import type { Cases } from "./case";

const nothing = () => undefined;
const places = ["Calendar", "Members", "Invoices"] as const;
const bills = places.map((name, index) => ({ id: name, name, sum: index }));
const billColumns = [
  { id: "name", header: "Name", primary: true },
  { id: "sum", header: "Sum", numeric: true },
];
const sales = { sum: { label: "Sum" } } as const;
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
  chart: {
    mochi: ({ turn }) => (
      <BarChart
        data={bills.map((bill) => ({ ...bill, sum: bill.sum + turn }))}
        config={sales}
        xKey="name"
      />
    ),
    bare: ({ turn }) => (
      <svg viewBox="0 0 30 40" role="img" aria-label="Sum">
        {bills.map(({ id, sum }, index) => (
          <rect
            key={id}
            x={index * 10}
            y={0}
            width={8}
            height={sum * 8 + turn}
          />
        ))}
      </svg>
    ),
    act: "hover",
    target: "[role=slider], svg",
  },
  carousel: {
    mochi: ({ turn }) => (
      <Carousel label={`Places ${turn}`} itemWidth={160}>
        <CarouselContent>
          {places.map((place) => (
            <CarouselItem key={place}>{place}</CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControls />
      </Carousel>
    ),
    bare: ({ turn }) => (
      <section aria-label={`Places ${turn}`}>
        <div style={{ display: "flex", overflowX: "auto" }}>
          {places.map((place) => (
            <div key={place} style={{ flex: "0 0 160px" }}>
              {place}
            </div>
          ))}
        </div>
        <button type="button">Previous</button>
        <button type="button">Next</button>
      </section>
    ),
    act: "press",
    target: "button:last-of-type",
  },
  menubar: {
    mochi: ({ turn }) => (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File {turn}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Open</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
    bare: ({ turn }) => (
      <BaseMenubar>
        {[`File ${turn}`, "Edit"].map((name, index) => (
          <BaseMenu.Root key={index === 0 ? "file" : "edit"}>
            <BaseMenu.Trigger>{name}</BaseMenu.Trigger>
            <BaseMenu.Portal>
              <BaseMenu.Positioner>
                <BaseMenu.Popup>
                  <BaseMenu.Item>Open</BaseMenu.Item>
                </BaseMenu.Popup>
              </BaseMenu.Positioner>
            </BaseMenu.Portal>
          </BaseMenu.Root>
        ))}
      </BaseMenubar>
    ),
    act: "press",
  },
  "navigation-menu": {
    mochi: ({ turn }) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product {turn}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#calendar">Calendar</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    bare: ({ turn }) => (
      <BaseNavigation.Root>
        <BaseNavigation.List>
          <BaseNavigation.Item>
            <BaseNavigation.Trigger>Product {turn}</BaseNavigation.Trigger>
            <BaseNavigation.Content>
              <BaseNavigation.Link href="#calendar">
                Calendar
              </BaseNavigation.Link>
            </BaseNavigation.Content>
          </BaseNavigation.Item>
          <BaseNavigation.Item>
            <BaseNavigation.Link href="#pricing">Pricing</BaseNavigation.Link>
          </BaseNavigation.Item>
        </BaseNavigation.List>
        <BaseNavigation.Portal>
          <BaseNavigation.Positioner>
            <BaseNavigation.Popup>
              <BaseNavigation.Viewport />
            </BaseNavigation.Popup>
          </BaseNavigation.Positioner>
        </BaseNavigation.Portal>
      </BaseNavigation.Root>
    ),
    act: "press",
  },
  prose: {
    mochi: ({ turn }) => (
      <Prose>
        <h2>Notes {turn}</h2>
        <p>
          The room is <a href="#free">free</a> on Friday.
        </p>
      </Prose>
    ),
    bare: ({ turn }) => (
      <div>
        <h2>Notes {turn}</h2>
        <p>
          The room is <a href="#free">free</a> on Friday.
        </p>
      </div>
    ),
    act: "hover",
    target: "a",
  },
};

import { type ComponentType, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../registry/ui/accordion";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from "../registry/ui/alert-dialog";
import { Calendar } from "../registry/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "../registry/ui/carousel";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "../registry/ui/combobox";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPage,
} from "../registry/ui/command";
import { Composer } from "../registry/ui/composer";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "../registry/ui/context-menu";
import { DataTable } from "../registry/ui/data-table";
import { DatePicker } from "../registry/ui/date-picker";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../registry/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "../registry/ui/drawer";
import { Input } from "../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../registry/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../registry/ui/select";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../registry/ui/tabs";
import { TimePicker } from "../registry/ui/time-picker";
import { ToastProvider, useToast } from "../registry/ui/toast";
import { tell } from "./told";

const rooms = ["Garden", "Harbour", "Library"] as const;

function Palette() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <CommandDialog open={isOpen} onOpenChange={setIsOpen} hotkey="k">
        <Command>
          <CommandInput />
          <CommandList>
            <CommandItem onSelect={() => tell("ran Reply")}>Reply</CommandItem>
            <CommandItem onSelect={() => tell("ran Archive")}>
              Archive
            </CommandItem>
            <CommandItem page="themes">Change theme</CommandItem>
            <CommandPage name="themes">
              <CommandItem onSelect={() => tell("ran Forest")}>
                Forest
              </CommandItem>
            </CommandPage>
            <CommandEmpty />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

function Toasts() {
  const { add } = useToast();
  return (
    <button
      onClick={() =>
        add({
          title: "Moved to the archive",
          timeout: 0,
          actionProps: { children: "Undo", onClick: () => tell("undone") },
        })
      }
    >
      Archive
    </button>
  );
}

const people = [
  { id: "a", name: "Mika", days: 12 },
  { id: "b", name: "Jonas", days: 3 },
  { id: "c", name: "Aiko", days: 7 },
];

// Each opens with a button called "Open".
export const overlays = {
  dialog: () => (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Plan</DialogTitle>
        <DialogBody>
          <Input aria-label="Name" />
          <DialogClose>Done</DialogClose>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  "alert-dialog": () => (
    <AlertDialog>
      <AlertDialogTrigger>Open</AlertDialogTrigger>
      <AlertDialogContent>
        <DialogTitle>Plan</DialogTitle>
        <DialogClose>Keep</DialogClose>
      </AlertDialogContent>
    </AlertDialog>
  ),
  drawer: () => (
    <Drawer>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Plan</DrawerTitle>
        <DrawerBody>
          <Input aria-label="Name" />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  ),
  popover: () => (
    <Popover>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Plan</PopoverTitle>
        <Input aria-label="Name" />
      </PopoverContent>
    </Popover>
  ),
  menu: () => (
    <Menu>
      <MenuTrigger>Open</MenuTrigger>
      <MenuContent>
        <MenuItem onClick={() => tell("ran Rename")}>Rename</MenuItem>
        <MenuItem disabled>Move</MenuItem>
        <MenuSub>
          <MenuSubTrigger>Share</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem onClick={() => tell("ran Copy link")}>Copy link</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuItem onClick={() => tell("ran Archive")}>Archive</MenuItem>
      </MenuContent>
    </Menu>
  ),
  select: () => (
    <Select onValueChange={(value) => tell(`chose ${String(value)}`)}>
      <SelectTrigger aria-label="Open">
        <SelectValue placeholder="Room" />
      </SelectTrigger>
      <SelectContent>
        {rooms.map((room) => (
          <SelectItem key={room} value={room}>
            {room}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  "combobox-trigger": () => (
    <Combobox
      items={rooms}
      onValueChange={(value) => tell(`chose ${String(value)}`)}
    >
      <ComboboxTrigger aria-label="Open">
        <ComboboxValue placeholder="Room" />
      </ComboboxTrigger>
      <ComboboxContent search="Search rooms">
        {(room: string) => (
          <ComboboxItem key={room} value={room}>
            {room}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  ),
  "date-picker": () => (
    <DatePicker
      label="Open"
      defaultValue="2026-12-07"
      onValueChange={(day) => tell(`chose ${day}`)}
    />
  ),
  "time-picker": () => (
    <TimePicker
      label="Open"
      defaultValue="09:00"
      onValueChange={(time) => tell(`chose ${time}`)}
    />
  ),
  command: Palette,
} satisfies Readonly<Record<string, ComponentType>>;

const others = {
  "context-menu": () => (
    <ContextMenu>
      <ContextMenuTrigger render={<button />}>Invoice</ContextMenuTrigger>
      <ContextMenuContent>
        <MenuItem onClick={() => tell("ran Download")}>Download</MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  combobox: () => (
    <Combobox
      items={rooms}
      onValueChange={(value) => tell(`chose ${String(value)}`)}
    >
      <ComboboxInput aria-label="Room" />
      <ComboboxContent empty="No such room">
        {(room: string) => (
          <ComboboxItem key={room} value={room}>
            {room}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  ),
  tabs: () => (
    <Tabs defaultValue="open" onValueChange={(value) => tell(value)}>
      <TabsList label="Invoices">
        <TabsTab value="open">Unpaid</TabsTab>
        <TabsTab value="paid">Paid</TabsTab>
        <TabsTab value="late">Late</TabsTab>
      </TabsList>
      <TabsPanel value="open">Two unpaid</TabsPanel>
      <TabsPanel value="paid">Nine paid</TabsPanel>
      <TabsPanel value="late">None late</TabsPanel>
    </Tabs>
  ),
  accordion: () => (
    <Accordion>
      <AccordionItem value="ship">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionPanel>
          Within two days <a href="#more">More</a>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="back">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionPanel>Within a month</AccordionPanel>
      </AccordionItem>
    </Accordion>
  ),
  "data-table": () => (
    <DataTable
      columns={[
        { id: "name", header: "Name" },
        { id: "days", header: "Days", numeric: true },
      ]}
      data={people}
      searchable
      selectable
      pageSize={2}
      cardsBelow={0}
      onSelectedChange={(ids) => tell(`selected ${ids.join()}`)}
    />
  ),
  carousel: () => (
    <Carousel label="Rooms" onIndexChange={(at) => tell(`moved to ${at}`)}>
      <CarouselContent>
        {rooms.map((room) => (
          <CarouselItem key={room}>{room}</CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  ),
  calendar: () => (
    <Calendar
      defaultValue="2026-12-30"
      max="2027-01-20"
      onValueChange={(day) => tell(`chose ${day}`)}
    />
  ),
  toast: () => (
    <ToastProvider>
      <Toasts />
    </ToastProvider>
  ),
  composer: () => <Composer onSend={(words) => tell(`sent ${words}`)} />,
} satisfies Readonly<Record<string, ComponentType>>;

export const heldParts = { ...overlays, ...others };

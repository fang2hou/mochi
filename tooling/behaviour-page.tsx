import { type ComponentType, StrictMode } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { Calendar } from "../registry/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "../registry/ui/carousel";
import { ChipRemove } from "../registry/ui/chip-remove";
import { CodeBlock } from "../registry/ui/code-block";
import { Dialog, DialogContent, DialogTitle } from "../registry/ui/dialog";
import { FeedbackButton, useFeedback } from "../registry/ui/feedback";
import { InlineEdit } from "../registry/ui/inline-edit";
import { Input } from "../registry/ui/input";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "../registry/ui/list";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../registry/ui/menu";
import { PageContents } from "../registry/ui/page-contents";
import { Pagination } from "../registry/ui/pagination";
import { ScrollArea } from "../registry/ui/scroll-area";
import { SearchField } from "../registry/ui/search-field";
import { SecretField } from "../registry/ui/secret-field";
import { SidebarSearch } from "../registry/ui/sidebar";
import { UiTextProvider } from "../registry/ui/ui-text";
import "../registry/ui/tokens.css";
import "../registry/ui/base.css";

// What the parts have told the page, in its order.
const told: string[] = [];
const tell = (what: string) => {
  told.push(what);
};

// A ref with a clean-up of its own, as React lets a project write one.
const followed = (name: string) => () => {
  tell(`${name} came`);
  return () => tell(`${name} went`);
};
const follows = {
  area: followed("area"),
  edit: followed("edit"),
  day: followed("day"),
  dialog: followed("dialog"),
};

function Saving() {
  const { state, run } = useFeedback({ onError: () => tell("failed") });
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(() => Promise.reject(new Error("No connection")))}
    >
      Save
    </FeedbackButton>
  );
}

const line = "a line of code that is much wider than its box ".repeat(4);

export const cases = {
  words: () => (
    <>
      <Pagination page={2} pageCount={9} onPageChange={() => undefined} />
      <Calendar value="2026-12-07" onChange={() => undefined} />
      <SearchField />
    </>
  ),
  japanese: () => (
    <UiTextProvider language="ja">
      <Pagination page={2} pageCount={9} onPageChange={() => undefined} />
      <Calendar value="2026-12-07" onChange={() => undefined} />
    </UiTextProvider>
  ),
  days: () => (
    <UiTextProvider language="en">
      <Calendar value="" onChange={() => undefined} />
    </UiTextProvider>
  ),
  edit: () => (
    <InlineEdit
      label="Title"
      initial="First"
      onSave={(value) => tell(`saved ${value}`)}
      onCancel={() => tell("cancelled")}
    />
  ),
  menu: () => (
    <List>
      <ListItem>
        <ListRow render={<button />}>
          <ListText title="Lunch order" />
        </ListRow>
        <ListRowActions>
          <Menu>
            <MenuTrigger>More</MenuTrigger>
            <MenuContent>
              <MenuItem>Archive</MenuItem>
            </MenuContent>
          </Menu>
        </ListRowActions>
      </ListItem>
    </List>
  ),
  fields: () => (
    <>
      <Input aria-label="Mail" />
      <SearchField label="Search" ref={(field) => field?.focus()} />
      <SecretField aria-label="Key" ref={(field) => field?.focus()} />
      <SidebarSearch label="Pages" ref={(field) => field?.focus()} />
    </>
  ),
  saving: Saving,
  wide: () => (
    <div style={{ width: 300 }}>
      <CodeBlock fileName="wide" code={line} />
      <CodeBlock fileName="narrow" code="a line" />
      <ScrollArea horizontal>
        <div style={{ width: 900 }}>
          <button>Inside</button>
        </div>
      </ScrollArea>
    </div>
  ),
  // One name twice, and only the first is where one reads. In these fonts its bold form is a fraction wider than Safari
  // makes a box as wide as its words.
  contents: () => (
    <div lang="zh" style={{ fontFamily: "Arial, PingFang SC" }}>
      <PageContents
        breakpoint={0}
        items={[
          { id: "first", label: "Schema 校验" },
          { id: "second", label: "Schema 校验" },
        ]}
      />
      <h2 id="first">Schema 校验</h2>
      <h2 id="second" style={{ marginTop: 2000 }}>
        Schema 校验
      </h2>
    </div>
  ),
  refs: () => (
    <>
      <ScrollArea viewportRef={follows.area}>Words</ScrollArea>
      <InlineEdit label="Title" initial="First" ref={follows.edit} />
      <Calendar value="" onChange={() => undefined} dayRef={follows.day} />
      <Dialog open modal={false}>
        <DialogContent ref={follows.dialog}>
          <DialogTitle>Plan</DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  ),
  presses: () => (
    <>
      <Carousel
        label="Rooms"
        onIndexChange={(at) => tell(`moved to ${at}`)}
        ref={() => tell("rooms came")}
      >
        <CarouselContent onKeyDown={() => tell("key")}>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
        <CarouselNext onClick={() => tell("next")} />
      </Carousel>
      <ChipRemove onRemove={() => tell("removed")} onClick={() => tell("x")} />
    </>
  ),
} satisfies Readonly<Record<string, ComponentType>>;

export type CaseName = keyof typeof cases;

declare global {
  interface Window {
    behaviour: {
      readonly told: readonly string[];
      readonly show: (name: CaseName, served?: string) => void;
      readonly leave: () => void;
    };
  }
}

if (typeof document !== "undefined") {
  const place = document.getElementById("root")!;
  let root: Root | undefined;
  window.behaviour = {
    told,
    show: (name, served) => {
      const Case = cases[name];
      if (served === undefined) {
        root = createRoot(place);
        root.render(<Case />);
        return;
      }
      place.innerHTML = served;
      root = hydrateRoot(
        place,
        <StrictMode>
          <Case />
        </StrictMode>,
        { onRecoverableError: (error) => tell(String(error)) },
      );
    },
    leave: () => root?.unmount(),
  };
}

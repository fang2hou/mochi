import { House, PanelsTopLeft, SwatchBook } from "lucide-react";
import {
  type RefObject,
  useDeferredValue,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { revealRow } from "../../registry/ui/reveal-row";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Sidebar,
  SidebarContent,
  SidebarEmpty,
  SidebarGroup,
  SidebarItem,
  SidebarSearch,
  useSidebar,
} from "../../registry/ui/sidebar";
import { Tooltip, TooltipProvider } from "../../registry/ui/tooltip";
import {
  type Demo,
  demos,
  demosIn,
  findDemos,
  groupNames,
  isScreen,
  screenTopics,
  zoneNames,
  zones,
} from "./demos";
import { groupSigns } from "./group-signs";
import { sideGroupOf, type SideGroupName, type SiteSide } from "./groups";
import { textsIn, useLanguage, useTexts } from "./language";
import { loadsAhead } from "./loading";
import { useOpenGroups } from "./open-groups";
import { sideOf } from "./pages";
import { usePurposes } from "./purposes";
import { useRoute } from "./route";
import { screenTexts } from "./screen-texts";
import { SideGroup } from "./side-group";
import { frameTexts } from "./texts";

const overviews = { components: "", screens: "screens" } as const;

// The page each side was left at and how far its list was scrolled, for as long as the site is open.
const seen: Record<SiteSide, string> = { ...overviews };
const scrolled = new Map<SiteSide, number>();

const viewOf = (list: RefObject<HTMLElement | null>) =>
  list.current?.closest(".ui-scroll-area__viewport");

// A side comes back as it was left. What is found in a search begins at the top, and the list goes on from its place.
function useScrollPlace(
  list: RefObject<HTMLElement | null>,
  side: SiteSide,
  word: string,
) {
  const isSearching = word !== "";
  useLayoutEffect(() => {
    const view = viewOf(list);
    if (!view || isSearching) return undefined;
    const place = scrolled.get(side);
    if (place !== undefined) view.scrollTop = place;
    const row = view.querySelector<HTMLElement>("[aria-current=page]");
    if (row !== null && place !== undefined) revealRow(row, false);
    const keep = () => scrolled.set(side, view.scrollTop);
    view.addEventListener("scroll", keep, { passive: true });
    return () => view.removeEventListener("scroll", keep);
  }, [list, side, isSearching]);
  useLayoutEffect(() => {
    if (isSearching) viewOf(list)?.scrollTo({ top: 0 });
  }, [list, word, isSearching]);
}

interface SideListProps {
  readonly side: SiteSide;
  readonly route: string;
}

function Groups({
  side,
  current,
  names: shown,
}: {
  readonly side: SiteSide;
  readonly current: Demo | undefined;
  readonly names: readonly SideGroupName[];
}) {
  const language = useLanguage();
  const names = useTexts(groupNames);
  const { own } = usePurposes();
  const { open, toggle } = useOpenGroups(side, current && sideGroupOf(current));
  return shown.map((group) => (
    <SideGroup
      key={group}
      heading={names[group]}
      icon={groupSigns[group]}
      current={current?.name}
      open={open.includes(group)}
      onToggle={() => toggle(group)}
      rows={demosIn(group).map((demo) => ({
        name: demo.name,
        link: (
          <Tooltip
            key={demo.name}
            label={own?.[demo.name]?.use}
            side="right"
            disabled={own === undefined}
          >
            <SidebarItem
              className="pv-side-group__row"
              href={`#/${demo.name}`}
              current={demo === current}
              trailing={<code>{demo.name}</code>}
              {...loadsAhead(demo.code)}
            >
              {textsIn(demo.title, language)}
            </SidebarItem>
          </Tooltip>
        ),
      }))}
    />
  ));
}

function ComponentList({ route }: { readonly route: string }) {
  const t = useTexts(frameTexts);
  const zoneTitles = useTexts(zoneNames);
  const current = demos.find((demo) => demo.name === route);
  return (
    <>
      <SidebarGroup>
        <SidebarItem
          href="#/"
          icon={House}
          current={current === undefined && route !== "tokens"}
        >
          {t.overview}
        </SidebarItem>
        <SidebarItem
          href="#/tokens"
          icon={SwatchBook}
          current={route === "tokens"}
        >
          {t.tokens}
        </SidebarItem>
      </SidebarGroup>
      {zones.map((zone) => (
        <SidebarGroup key={zone.name} heading={zoneTitles[zone.name]}>
          <Groups side="components" current={current} names={zone.groups} />
        </SidebarGroup>
      ))}
    </>
  );
}

function ScreenList({ route }: { readonly route: string }) {
  const t = useTexts(screenTexts);
  const current = demos.find((demo) => demo.name === route);
  return (
    <>
      <SidebarGroup>
        <SidebarItem
          href="#/screens"
          icon={PanelsTopLeft}
          current={current === undefined}
        >
          {t.allScreens}
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup>
        <Groups side="screens" current={current} names={screenTopics} />
      </SidebarGroup>
    </>
  );
}

interface FoundProps {
  readonly word: string;
  readonly groups: readonly Found[];
  readonly route: string;
}

function FoundList({ word, groups, route }: FoundProps) {
  const t = useTexts(frameTexts);
  const sides = useTexts(screenTexts);
  const language = useLanguage();
  const { own } = usePurposes();
  if (groups.length === 0)
    return <SidebarEmpty>{t.nothingFound(word)}</SidebarEmpty>;
  return groups.map(({ side, rows }) => (
    <SidebarGroup key={side} heading={sides[side]}>
      {rows.map((demo) => (
        <SidebarItem
          key={demo.name}
          className="pv-side-found"
          href={`#/${demo.name}`}
          current={demo.name === route}
          trailing={<code>{demo.name}</code>}
          description={own?.[demo.name]?.use}
          {...loadsAhead(demo.code)}
        >
          {textsIn(demo.title, language)}
        </SidebarItem>
      ))}
    </SidebarGroup>
  ));
}

interface Found {
  readonly side: SiteSide;
  readonly rows: readonly Demo[];
}

// The side of the best one goes first.
function useFound(word: string): readonly Found[] {
  const language = useLanguage();
  const { own, english } = usePurposes();
  const found = word === "" ? [] : findDemos(word, language, [own, english]);
  const [best] = found;
  const components = {
    side: "components",
    rows: found.filter((demo) => !isScreen(demo)),
  } as const;
  const screens = { side: "screens", rows: found.filter(isScreen) } as const;
  return (
    best !== undefined && isScreen(best)
      ? [screens, components]
      : [components, screens]
  ).filter(({ rows }) => rows.length > 0);
}

function SideList({
  side,
  route,
  word,
  found,
}: SideListProps & {
  readonly word: string;
  readonly found: readonly Found[];
}) {
  const list = useRef<HTMLDivElement>(null);
  useScrollPlace(list, side, word);
  return (
    <SidebarContent ref={list} className="pv-side-list">
      {word !== "" ? (
        <FoundList word={word} groups={found} route={route} />
      ) : (
        <TooltipProvider>
          {side === "screens" ? (
            <ScreenList route={route} />
          ) : (
            <ComponentList route={route} />
          )}
        </TooltipProvider>
      )}
    </SidebarContent>
  );
}

export function Navigation() {
  const route = useRoute();
  const [page = ""] = route.split("/");
  const t = useTexts(frameTexts);
  const names = useTexts(screenTexts);
  const [typed, setTyped] = useState("");
  const word = typed.trim();
  const found = useFound(word);
  const { narrow, setOpen } = useSidebar();
  const side = sideOf(route);
  // The switch answers at once, and the other list, which is not built before, follows.
  const before = useDeferredValue(page);
  const shown = sideOf(before) === side ? page : before;
  useLayoutEffect(() => {
    seen[side] = route;
  }, [side, route]);

  return (
    <Sidebar className="pv-nav">
      <SidebarSearch
        focusKey="/"
        label={t.search}
        value={typed}
        onValueChange={setTyped}
        onKeyDown={(event) => {
          const first = found[0]?.rows[0];
          if (
            event.key !== "Enter" ||
            event.nativeEvent.isComposing ||
            first === undefined
          )
            return;
          location.hash = `#/${first.name}`;
          setOpen(false);
        }}
      />
      <div className="pv-side-switch">
        <SegmentedControl
          label={names.sides}
          size={narrow ? "large" : "regular"}
          fill
          options={[
            { value: "components", label: names.components },
            { value: "screens", label: names.screens },
          ]}
          value={side}
          onValueChange={(next) => {
            location.hash = `#/${seen[next]}`;
          }}
        />
      </div>
      <ContentTransition
        value={sideOf(shown)}
        animateHeight={false}
        className="pv-side-lists"
      >
        <div className="pv-side-lists__side">
          <SideList
            side={sideOf(shown)}
            route={shown}
            word={word}
            found={found}
          />
        </div>
      </ContentTransition>
    </Sidebar>
  );
}

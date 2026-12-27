import {
  House,
  Monitor,
  Moon,
  SwatchBook,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { Badge } from "../../registry/ui/badge";
import { IconButton } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { Icon } from "../../registry/ui/icon";
import { useLazyModule } from "../../registry/ui/lazy-module";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { pressClass } from "../../registry/ui/press";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarInset,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
  useSidebar,
} from "../../registry/ui/sidebar";
import {
  componentCount,
  demos,
  findDemos,
  groupNames,
  groups,
  type Demo,
} from "./demos";
import { headTexts } from "./head-texts";
import { textsIn, useLanguage, useTexts } from "./language";
import { LanguageSwitch } from "./language-switch";
import { loadsAhead, loadWhenIdle, nothingToLoad } from "./loading";
import { Mark, Wordmark } from "./mark";
import { OpeningPage } from "./opening-page";
import { RepositoryButton, StarButton } from "./repository-link";
import { FrameSkeleton, PageSkeleton } from "./page-skeletons";
import { chatCode, codeFor, pageName, pageOf, propsCode } from "./pages";
import { PartPage } from "./part-page";
import { useRoute, useShownRoute } from "./route";
import { SideGroup } from "./side-group";
import { setSide, sides, useSide } from "./side";
import { setSpeed, useSpeed } from "./speed";
import { frameTexts } from "./texts";
import { TokensPage } from "./tokens-page";

function Navigation() {
  const [route] = useRoute().split("/");
  const current = demos.find((demo) => demo.name === route);
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const names = useTexts(groupNames);
  const [word, setWord] = useState("");
  const shown = findDemos(word, language);
  const searching = word.trim() !== "";
  const { setOpen } = useSidebar();

  const linkTo = (demo: Demo, className?: string) => (
    <SidebarItem
      key={demo.name}
      className={className}
      href={`#/${demo.name}`}
      current={demo === current}
      trailing={<code>{demo.name}</code>}
      {...loadsAhead(demo.code)}
    >
      {textsIn(demo.title, language)}
    </SidebarItem>
  );

  return (
    <Sidebar className="pv-nav" label={t.navigation}>
      <SidebarSearch
        focusKey="/"
        label={t.search}
        value={word}
        onValueChange={setWord}
        onKeyDown={(event) => {
          const [first] = shown;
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
      <SidebarContent className="pv-side-list">
        {searching ? (
          <SidebarGroup>
            {shown.map((demo) => linkTo(demo))}
            {shown.length === 0 ? (
              <SidebarEmpty>{t.nothingFound(word.trim())}</SidebarEmpty>
            ) : null}
          </SidebarGroup>
        ) : (
          <>
            <SidebarGroup>
              <SidebarItem
                href="#/"
                icon={House}
                current={
                  current === undefined &&
                  route !== "tokens" &&
                  route !== "chat"
                }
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
              <SidebarItem
                href="#/chat"
                icon={AgentIcon}
                trailing={<Badge>{t.example}</Badge>}
                current={route === "chat"}
                {...loadsAhead(chatCode)}
              >
                {t.chat}
              </SidebarItem>
            </SidebarGroup>
            {groups.map((group) => (
              <SideGroup
                key={group}
                group={group}
                heading={names[group]}
                current={current?.name}
                rows={demos
                  .filter((demo) => demo.group === group)
                  .map((demo) => ({
                    name: demo.name,
                    link: linkTo(demo, "pv-side-group__row"),
                  }))}
              />
            ))}
          </>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

const speeds = [
  { value: "1", label: "1x" },
  { value: "0.25", label: "0.25x" },
] as const;

const sideIcons = { system: Monitor, light: Sun, dark: Moon } as const;

interface SideControlProps {
  readonly touch?: boolean;
}

function SideControl({ touch = false }: SideControlProps) {
  const t = useTexts(frameTexts);
  const names = { system: t.followSystem, light: t.light, dark: t.dark };
  return (
    <SegmentedControl
      label={t.side}
      size={touch ? "large" : "compact"}
      fill={touch}
      iconOnly={!touch}
      options={sides.map((side) => ({
        value: side,
        label: names[side],
        icon: sideIcons[side],
      }))}
      value={useSide()}
      onValueChange={setSide}
    />
  );
}

function Settings() {
  const t = useTexts(frameTexts);
  const speed = useSpeed();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <IconButton
            className="pv-head__settings"
            label={t.settings}
            tone="plain"
            tooltipAlign="end"
          >
            <Icon icon={SlidersHorizontal} size={20} />
          </IconButton>
        }
      />
      <PopoverContent padded align="end" className="pv-settings">
        <div className="pv-settings__row">
          <span className="ui-label">{t.language}</span>
          <LanguageSwitch label={t.language} touch />
        </div>
        <div className="pv-settings__row">
          <span className="ui-label">{t.side}</span>
          <SideControl touch />
        </div>
        <div className="pv-settings__row">
          <span className="ui-label">{t.speed}</span>
          <SegmentedControl
            label={t.speed}
            size="large"
            fill
            options={speeds}
            value={speed}
            onValueChange={setSpeed}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

interface HeadProps {
  // The button of the sidebar.
  readonly navigation?: ReactNode;
}

function Head({ navigation }: HeadProps) {
  const t = useTexts(frameTexts);
  const speed = useSpeed();
  return (
    <header className="pv-head ui-chrome">
      <div className="pv-head__start">
        {navigation === undefined ? null : (
          <div className="pv-head__navigation">{navigation}</div>
        )}
        <div className="pv-head__brand">
          <a className={`pv-brand ${pressClass}`} href="#/">
            <Mark size={28} />
            <Wordmark />
          </a>
          <StarButton />
        </div>
      </div>
      <div className="pv-head__end">
        <div className="pv-head__tools">
          <LanguageSwitch label={t.language} />
          <div className="pv-head__speed" title={t.speed}>
            <SegmentedControl
              label={t.speed}
              size="compact"
              options={speeds}
              value={speed}
              onValueChange={setSpeed}
            />
          </div>
          <SideControl />
        </div>
        <Settings />
        <RepositoryButton />
      </div>
    </header>
  );
}

export function App() {
  const route = useShownRoute(codeFor);
  const language = useLanguage();
  // Another page is asked for the moment it is pressed, and it is shown once it is built.
  const asked = useRoute(pageName);
  const leaves = asked !== pageName(route);
  const next = pageOf(asked);
  const page = pageOf(route);
  const chats = page.kind === "chat";
  const leavesFrame = leaves && chats !== (next.kind === "chat");
  const leavesSheet = leaves && !leavesFrame && page.kind !== next.kind;
  const ChatPage = useLazyModule(chats ? chatCode : nothingToLoad);
  const Samples = useLazyModule(
    page.kind === "part" ? page.demo.code : nothingToLoad,
  );
  useEffect(() => loadWhenIdle([propsCode, chatCode]), []);
  useEffect(() => {
    const { title, description } = textsIn(headTexts, language);
    document.title = title;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", description(componentCount));
  }, [language]);
  return (
    <SidebarProvider collapsible resizable storageKey="preview-sidebar">
      <div className="pv-frame">
        <Head navigation={<SidebarTrigger />} />
        <ContentTransition
          value={chats}
          loading={leavesFrame || ChatPage === undefined}
          skeleton={
            <FrameSkeleton
              page={leavesFrame ? next : page}
              navigation={<Navigation />}
            />
          }
          className="pv-frame__body"
          data-leaving={leavesFrame || undefined}
        >
          <div className="pv-below">
            {ChatPage ? (
              <ChatPage key={language} />
            ) : (
              <>
                <Navigation />
                <SidebarInset className="pv-sheet">
                  <ContentTransition
                    value={page.kind}
                    loading={leavesSheet}
                    skeleton={<PageSkeleton page={next} />}
                    className="pv-pages pv-fill"
                    data-leaving={leavesSheet || undefined}
                  >
                    {page.kind === "part" ? (
                      <PartPage
                        demo={page.demo}
                        Samples={Samples ?? undefined}
                        view={page.view}
                        asked={asked}
                        leaves={leaves}
                      />
                    ) : page.kind === "tokens" ? (
                      <TokensPage />
                    ) : (
                      <OpeningPage />
                    )}
                  </ContentTransition>
                </SidebarInset>
              </>
            )}
          </div>
        </ContentTransition>
      </div>
    </SidebarProvider>
  );
}

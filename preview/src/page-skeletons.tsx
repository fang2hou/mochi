import type { ReactNode } from "react";
import { Sidebar } from "../../registry/ui/sidebar";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Skeleton } from "../../registry/ui/skeleton";
import { textsIn, useLanguage, useTexts } from "./language";
import type { Page, PartView } from "./pages";
import { screenTexts } from "./screen-texts";
import type { Demo } from "./demos";
import { frameTexts } from "./texts";
import "./example.css";
import "./opening-page.css";
import "./themes-section.css";
import "./live-screen.css";
import "./page-skeletons.css";
import "./screen-page.css";

function SamplesShape() {
  return (
    <div className="pv-page">
      {[132, 176, 112].map((width, section) => (
        <div key={width} className="pv-section">
          <div className="pv-section__head">
            <Skeleton width={width} height={14} line="var(--leading-title)" />
            {section === 0 && (
              <Skeleton width="min(100%, 380px)" line="var(--leading-note)" />
            )}
          </div>
          <div className="pv-section__body">
            {[0, 1].map((row) => (
              <div key={row} className="pv-row">
                <div className="pv-row__label">
                  <Skeleton width={64} line="var(--leading-note)" />
                </div>
                <div className="pv-row__items">
                  {[104, 128, 88].map((button) => (
                    <Skeleton
                      key={button}
                      width={button}
                      height={36}
                      radius="button"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExamplesShape() {
  return (
    <div className="pv-page">
      <div className="pv-examples">
        <div className="pv-examples__contents">
          <div className="pv-examples-skeleton__label">
            <Skeleton width={72} line="var(--leading-note)" />
          </div>
          <div className="pv-examples-skeleton__places">
            {[56, 72, 48, 80, 64].map((width) => (
              <Skeleton key={width} width={width} line="var(--leading-note)" />
            ))}
          </div>
        </div>
        <div className="pv-examples__list">
          {[132, 176, 112].map((width) => (
            <div key={width} className="pv-example">
              <Skeleton width={width} height={14} line="var(--leading-title)" />
              <div className="pv-example__frame ui-lined">
                <div className="pv-example__stage">
                  <Skeleton width={128} height={36} radius="button" />
                </div>
                <div className="pv-example__code">
                  <div className="pv-example__bar">
                    <Skeleton width={96} line="var(--leading-note)" />
                  </div>
                  <div className="pv-examples-skeleton__lines">
                    {["48%", "36%", "56%", "64%", "40%", "28%"].map((line) => (
                      <Skeleton
                        key={line}
                        width={line}
                        line="var(--leading-note)"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const propsColumns = ["26%", "auto", "22%"] as const;

function PropsShape() {
  return (
    <div className="pv-page">
      {[7, 4].map((rows) => (
        <div key={rows} className="pv-part">
          <div className="pv-part__head">
            <Skeleton width={148} height={14} line="var(--leading-title)" />
          </div>
          <div className="pv-props-skeleton">
            <SkeletonShape shape="table" count={rows} columns={propsColumns} />
          </div>
          <div className="pv-props-skeleton pv-props-skeleton--narrow">
            {Array.from({ length: rows }, (_, row) => (
              <SkeletonShape key={row} shape="text" count={3} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

interface PartShapeProps {
  readonly demo: Demo;
  readonly view: PartView;
}

function ViewShape({ demo, view }: PartShapeProps) {
  if (view === "props") return <PropsShape />;
  return demo.inFrames ? <ExamplesShape /> : <SamplesShape />;
}

export const ViewSkeleton = (props: PartShapeProps) => (
  <SkeletonGroup>
    <ViewShape {...props} />
  </SkeletonGroup>
);

function PartShape({ demo, view }: PartShapeProps) {
  const language = useLanguage();
  return (
    <div className="pv-page-skeleton__scrolls">
      <div className="pv-top">
        <div className="pv-top__text">
          <h1 className="pv-top__title">{textsIn(demo.title, language)}</h1>
          <code className="pv-top__name">{demo.name}</code>
        </div>
        <div className="pv-top__tools">
          <Skeleton width={128} height={36} radius="button" />
          <Skeleton width={128} height={36} radius="button" />
        </div>
      </div>
      <ViewShape demo={demo} view={view} />
    </div>
  );
}

// A screen of an app: a bar with its name and, below, its content.
export function LiveShape() {
  return (
    <div className="pv-live pv-live-skeleton">
      <Skeleton width={160} height={16} line="var(--leading-page)" />
      <SkeletonShape shape="table" count={5} />
    </div>
  );
}

export function ScreenShape() {
  return (
    <div className="pv-page">
      <div className="pv-screen__stage">
        <div className="pv-screen__frame ui-lined">
          <LiveShape />
        </div>
      </div>
      <div className="pv-screen__about">
        <Skeleton width="min(100%, 420px)" line="var(--leading-page)" />
      </div>
    </div>
  );
}

function WholeScreenShape({ demo }: { readonly demo: Demo }) {
  const language = useLanguage();
  return (
    <div className="pv-page-skeleton__scrolls pv-screen-page">
      <div className="pv-top">
        <div className="pv-top__text">
          <h1 className="pv-top__title">{textsIn(demo.title, language)}</h1>
          <code className="pv-top__name">{demo.name}</code>
        </div>
        <div className="pv-top__tools">
          <Skeleton width={128} height={36} radius="button" />
          <Skeleton width={148} height={36} radius="button" />
        </div>
      </div>
      <ScreenShape />
    </div>
  );
}

export function TilesShape() {
  return (
    <div className="pv-tiles">
      {[0, 1, 2, 3].map((tile) => (
        <div key={tile} className="pv-tiles-skeleton__tile">
          <Skeleton height={260} radius="button" />
          <Skeleton width="48%" line="var(--leading-page)" />
        </div>
      ))}
    </div>
  );
}

function ScreensShape() {
  const t = useTexts(screenTexts);
  return (
    <div className="pv-page-skeleton__scrolls">
      <div className="pv-screens">
        <div className="pv-screens__head">
          <h1>{t.allScreens}</h1>
          <p>{t.allScreensText}</p>
        </div>
        <TilesShape />
      </div>
    </div>
  );
}

function TokensShape() {
  const t = useTexts(frameTexts);
  return (
    <div className="pv-page-skeleton__scrolls">
      <div className="pv-top">
        <h1 className="pv-top__title">{t.tokens}</h1>
      </div>
      <div className="pv-page">
        <div className="pv-section">
          <Skeleton width={72} height={14} line="var(--leading-title)" />
          <div className="pv-tokens-skeleton__room">
            <div className="pv-themes pv-tokens-skeleton__themes">
              {[0, 1, 2, 3, 4, 5].map((theme) => (
                <div key={theme} className="pv-tokens-skeleton__theme">
                  <div className="pv-tokens-skeleton__piece">
                    <Skeleton width="52%" height={14} line={40} />
                    <Skeleton height={60} radius="button" />
                    <SkeletonShape shape="text" count={3} />
                    <Skeleton height={36} radius="button" />
                  </div>
                  <Skeleton height={64} radius="button" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OpeningShape() {
  return (
    <>
      <div className="pv-opening-skeleton__banner">
        <Skeleton width={240} height={56} radius="button" />
        <Skeleton
          width="min(100%, 464px)"
          height={16}
          line="var(--leading-page)"
        />
        <Skeleton width="min(100%, 464px)" height={52} radius="button" />
        <Skeleton width="min(100%, 464px)" height={70} radius="button" />
      </div>
      <div className="pv-opening">
        <Skeleton
          width="min(100%, 340px)"
          height={14}
          line="var(--leading-title)"
        />
        <div className="pv-opening-skeleton__lines">
          <SkeletonShape shape="text" count={2} />
        </div>
      </div>
    </>
  );
}

function PageShape({ page }: { readonly page: Page }) {
  if (page.kind === "part")
    return <PartShape demo={page.demo} view={page.view} />;
  if (page.kind === "screen") return <WholeScreenShape demo={page.demo} />;
  if (page.kind === "screens") return <ScreensShape />;
  return page.kind === "tokens" ? <TokensShape /> : <OpeningShape />;
}

interface PageSkeletonProps {
  readonly page: Page;
}

export const PageSkeleton = ({ page }: PageSkeletonProps) => (
  <SkeletonGroup className="pv-main pv-page-skeleton">
    <PageShape page={page} />
  </SkeletonGroup>
);

export function TileSkeleton() {
  return (
    <div className="pv-tile-skeleton">
      <SkeletonShape shape="text" />
      <Skeleton width={132} height={36} radius="button" />
    </div>
  );
}

export function SceneSkeleton() {
  return (
    <div className="pv-scene-skeleton">
      <Skeleton width="44%" height={36} radius="button" />
    </div>
  );
}

const asked = "min(52%, 320px)";

function ChatShape() {
  return (
    <div className="pv-talk">
      <div className="pv-talk__head">
        <Skeleton width={180} height={14} line="var(--leading-heading)" />
      </div>
      <div className="pv-chat-skeleton__thread">
        {[4, 3].map((lines) => (
          <div key={lines} className="pv-chat-skeleton__turn">
            <Skeleton
              className="pv-chat-skeleton__asked"
              width={asked}
              height={40}
              radius="button"
            />
            <SkeletonShape shape="text" count={lines} />
          </div>
        ))}
      </div>
      <div className="pv-chat-skeleton__foot">
        <Skeleton height={92} radius="button" />
      </div>
    </div>
  );
}

interface FrameSkeletonProps extends PageSkeletonProps {
  // Of every page but the chat, which has a list of its own.
  readonly navigation: ReactNode;
}

export function FrameSkeleton({ page, navigation }: FrameSkeletonProps) {
  const isChat = page.kind === "chat";
  return (
    <SkeletonGroup className="pv-below">
      {isChat ? (
        <Sidebar>
          <div className="pv-chat-skeleton__list">
            <Skeleton height={36} radius="button" />
            {[72, 58, 80, 64, 76, 54, 68].map((width) => (
              <Skeleton
                key={width}
                width={`${width}%`}
                height={12}
                line="var(--leading-page)"
              />
            ))}
          </div>
        </Sidebar>
      ) : (
        navigation
      )}
      <div className="pv-sheet pv-page-skeleton">
        {isChat ? <ChatShape /> : <PageShape page={page} />}
      </div>
    </SkeletonGroup>
  );
}

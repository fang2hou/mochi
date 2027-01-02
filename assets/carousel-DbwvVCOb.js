var e={texts:{basic:`基本用法`,sizes:`尺寸`,sizesNote:`itemWidth 設定項目的最小寬度以依空間並排顯示，peek 則決定下一項露出的寬度。`,count:`顯示計數`,countNote:`項目過多不適合顯示圓點時，可用 CarouselCount 以數字呈現目前位置。`,controlled:`外部控制`,controlledNote:`透過 index 與 onIndexChange 可與縮圖或分頁同步切換。`,single:`單項滿版`,singleNote:`設定 peek={0} 時，單一項目會占滿整個容器寬度。`,few:`項目全部容納時`,fewNote:`當所有項目皆可完整顯示而不需捲動時，切換按鈕與圓點會自動隱藏。`,label:`會議室`,rooms:[`玉山`,`樟樹`,`松林`,`日光`,`海風`,`山茶`],floors:[`2 樓`,`2 樓`,`3 樓`,`3 樓`,`5 樓`,`6 樓`],steps:[`建立工作區`,`邀請團隊成員`,`規劃第一週行程`],stepTexts:[`輸入團隊成員都熟悉的名稱。`,`傳送邀請連結，或以電子郵件加入同事。`,`將既有的例行會議排入行事曆。`],stepsLabel:`開始使用`,quotes:[`現在整理週報只要十分鐘。`,`誰在值班大家都看得很清楚。`,`不用再把檔案來回傳送了。`],people:[`林雅筑`,`陳冠宇`,`張家豪`],teams:[`營運總監`,`客服組長`,`設計師`],quotesLabel:`客戶回饋`,thumbs:`縮圖`,gallery:`亞麻襯衫`,views:[`正面`,`領口`,`袖口`,`下擺`]},code:{basic:`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Carousel label="會議室" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>玉山</strong>
            <p style={{ margin: "56px 0 0" }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>樟樹</strong>
            <p style={{ margin: "56px 0 0" }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>松林</strong>
            <p style={{ margin: "56px 0 0" }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>日光</strong>
            <p style={{ margin: "56px 0 0" }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>海風</strong>
            <p style={{ margin: "56px 0 0" }}>5 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>山茶</strong>
            <p style={{ margin: "56px 0 0" }}>6 樓</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"item-width":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function ItemWidth() {
  return (
    <Carousel label="會議室" itemWidth={120} gap={8} peek={48}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>玉山</strong>
            <p style={{ margin: 0 }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>樟樹</strong>
            <p style={{ margin: 0 }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>松林</strong>
            <p style={{ margin: 0 }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>日光</strong>
            <p style={{ margin: 0 }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>海風</strong>
            <p style={{ margin: 0 }}>5 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>山茶</strong>
            <p style={{ margin: 0 }}>6 樓</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"one-at-a-time":`import { Avatar } from "./ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function OneAtATime() {
  return (
    <Carousel label="客戶回饋" peek={0} style={{ width: 440 }}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              現在整理週報只要十分鐘。
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="林雅筑" face="sakura" />
              營運總監
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              誰在值班大家都看得很清楚。
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="陳冠宇" face="matcha" />
              客服組長
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              不用再把檔案來回傳送了。
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="張家豪" face="mandarin" />
              設計師
            </div>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"with-count":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselCount,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function WithCount() {
  return (
    <Carousel label="會議室" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>玉山</strong>
            <p style={{ margin: "56px 0 0" }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>樟樹</strong>
            <p style={{ margin: "56px 0 0" }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>松林</strong>
            <p style={{ margin: "56px 0 0" }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>日光</strong>
            <p style={{ margin: "56px 0 0" }}>3 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>海風</strong>
            <p style={{ margin: "56px 0 0" }}>5 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>山茶</strong>
            <p style={{ margin: "56px 0 0" }}>6 樓</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls style={{ justifyContent: "flex-end" }}>
        <CarouselCount style={{ marginInlineEnd: "auto" }} />
        <CarouselPrevious />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  );
}`,controlled:`import { useState } from "react";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import { Surface } from "./ui/surface";

export function Controlled() {
  const [step, setStep] = useState(0);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 440 }}>
      <div style={{ display: "flex", gap: "var(--group-gap)" }}>
        <Button
          size="small"
          tone={step === 0 ? "secondary" : "ghost"}
          aria-pressed={step === 0}
          onClick={() => setStep(0)}
        >
          1
        </Button>
        <Button
          size="small"
          tone={step === 1 ? "secondary" : "ghost"}
          aria-pressed={step === 1}
          onClick={() => setStep(1)}
        >
          2
        </Button>
        <Button
          size="small"
          tone={step === 2 ? "secondary" : "ghost"}
          aria-pressed={step === 2}
          onClick={() => setStep(2)}
        >
          3
        </Button>
      </div>
      <Carousel label="開始使用" peek={0} index={step} onIndexChange={setStep}>
        <CarouselContent>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                建立工作區
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                輸入團隊成員都熟悉的名稱。
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                邀請團隊成員
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                傳送邀請連結，或以電子郵件加入同事。
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                規劃第一週行程
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                將既有的例行會議排入行事曆。
              </p>
            </Surface>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}`,"all-fit":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function AllFit() {
  return (
    <Carousel label="會議室" itemWidth={140}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>玉山</strong>
            <p style={{ margin: 0 }}>2 樓</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>樟樹</strong>
            <p style={{ margin: 0 }}>2 樓</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,gallery:`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "./ui/carousel";

function Shirt({ part }: { readonly part: string }) {
  return (
    <svg viewBox={part} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill="#a9b9a0"
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

export function Gallery() {
  const whole = "0 0 200 160";
  const collar = "70 20 60 48";
  const cuff = "30 52 50 40";
  const hem = "70 100 60 48";
  const picture = {
    display: "grid",
    aspectRatio: "5 / 4",
    borderRadius: "var(--surface-radius-control)",
    overflow: "hidden",
  };
  return (
    <Carousel label="亞麻襯衫" peek={0} style={{ width: 340 }}>
      <CarouselContent>
        <CarouselItem>
          <div role="img" aria-label="正面" style={picture}>
            <Shirt part={whole} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="領口" style={picture}>
            <Shirt part={collar} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="袖口" style={picture}>
            <Shirt part={cuff} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="下擺" style={picture}>
            <Shirt part={hem} />
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselThumbs>
        <Shirt part={whole} />
        <Shirt part={collar} />
        <Shirt part={cuff} />
        <Shirt part={hem} />
      </CarouselThumbs>
    </Carousel>
  );
}`}};export{e as default};
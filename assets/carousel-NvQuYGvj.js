var e={texts:{basic:`기본`,sizes:`크기`,sizesNote:`itemWidth는 항목의 최소 너비를 지정해 공간에 맞춰 나란히 배치하며, peek은 다음 항목이 보이는 너비를 조절합니다.`,count:`숫자 표시`,countNote:`항목이 많아 점으로 표시하기 어려울 때는 CarouselCount로 현재 위치를 숫자로 나타냅니다.`,controlled:`외부 제어`,controlledNote:`index와 onIndexChange를 사용해 썸네일이나 탭과 연동합니다.`,single:`한 번에 하나씩`,singleNote:`peek={0}으로 설정하면 항목 하나가 전체 너비를 채웁니다.`,few:`한 화면에 모두 들어갈 때`,fewNote:`더 이상 스크롤할 내용이 없으면 이동 버튼과 점이 자동으로 사라집니다.`,label:`회의실`,rooms:[`한강`,`남산`,`소나무`,`마루`,`가온`,`하늘`],floors:[`2층`,`2층`,`3층`,`3층`,`5층`,`6층`],steps:[`워크스페이스 만들기`,`팀원 초대`,`첫 주 일정 계획`],stepTexts:[`팀원들이 바로 알아볼 수 있는 이름을 지정하세요.`,`초대 링크를 보내거나 이메일로 동료를 추가하세요.`,`예정된 회의를 캘린더에 먼저 등록하세요.`],stepsLabel:`시작하기`,quotes:[`주간 보고서 작성이 이제 10분이면 끝납니다.`,`누가 담당인지 누구나 한눈에 확인할 수 있어요.`,`파일을 주고받느라 시간을 쓰지 않게 됐습니다.`],people:[`김서연`,`이준호`,`박지민`],teams:[`운영 총괄`,`고객지원 리드`,`디자이너`],quotesLabel:`고객 후기`,thumbs:`썸네일`,gallery:`리넨 셔츠`,views:[`정면`,`칼라`,`소매`,`밑단`]},code:{basic:`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Carousel label="회의실" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>한강</strong>
            <p style={{ margin: "56px 0 0" }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>남산</strong>
            <p style={{ margin: "56px 0 0" }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>소나무</strong>
            <p style={{ margin: "56px 0 0" }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>마루</strong>
            <p style={{ margin: "56px 0 0" }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>가온</strong>
            <p style={{ margin: "56px 0 0" }}>5층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>하늘</strong>
            <p style={{ margin: "56px 0 0" }}>6층</p>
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
    <Carousel label="회의실" itemWidth={120} gap={8} peek={48}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>한강</strong>
            <p style={{ margin: 0 }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>남산</strong>
            <p style={{ margin: 0 }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>소나무</strong>
            <p style={{ margin: 0 }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>마루</strong>
            <p style={{ margin: 0 }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>가온</strong>
            <p style={{ margin: 0 }}>5층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>하늘</strong>
            <p style={{ margin: 0 }}>6층</p>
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
    <Carousel label="고객 후기" peek={0} style={{ width: 440 }}>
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
              주간 보고서 작성이 이제 10분이면 끝납니다.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="김서연" face="sakura" />
              운영 총괄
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
              누가 담당인지 누구나 한눈에 확인할 수 있어요.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="이준호" face="matcha" />
              고객지원 리드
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
              파일을 주고받느라 시간을 쓰지 않게 됐습니다.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="박지민" face="mandarin" />
              디자이너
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
    <Carousel label="회의실" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>한강</strong>
            <p style={{ margin: "56px 0 0" }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>남산</strong>
            <p style={{ margin: "56px 0 0" }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>소나무</strong>
            <p style={{ margin: "56px 0 0" }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>마루</strong>
            <p style={{ margin: "56px 0 0" }}>3층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>가온</strong>
            <p style={{ margin: "56px 0 0" }}>5층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>하늘</strong>
            <p style={{ margin: "56px 0 0" }}>6층</p>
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
      <Carousel label="시작하기" peek={0} index={step} onIndexChange={setStep}>
        <CarouselContent>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                워크스페이스 만들기
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                팀원들이 바로 알아볼 수 있는 이름을 지정하세요.
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                팀원 초대
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                초대 링크를 보내거나 이메일로 동료를 추가하세요.
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                첫 주 일정 계획
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                예정된 회의를 캘린더에 먼저 등록하세요.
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
    <Carousel label="회의실" itemWidth={140}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>한강</strong>
            <p style={{ margin: 0 }}>2층</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>남산</strong>
            <p style={{ margin: 0 }}>2층</p>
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
    <Carousel label="리넨 셔츠" peek={0} style={{ width: 340 }}>
      <CarouselContent>
        <CarouselItem>
          <div role="img" aria-label="정면" style={picture}>
            <Shirt part={whole} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="칼라" style={picture}>
            <Shirt part={collar} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="소매" style={picture}>
            <Shirt part={cuff} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="밑단" style={picture}>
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
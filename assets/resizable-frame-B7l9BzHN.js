var e={texts:{basic:`너비`,basicNote:`가장자리의 핸들을 드래그하여 너비를 조절하고, 더블 클릭하면 처음 너비로 돌아갑니다.`,both:`너비와 높이`,height:`높이`,limits:`최소 및 최대 크기`,limitsNote:`크기 범위는 minSize 및 maxSize 속성으로 제한하고, 드래그할 때 걸리는 크기는 snaps 속성으로 지정합니다.`,controlled:`크기 제어`,disabled:`비활성 상태`,advice:`사용 가이드`,doText:`다양한 너비에 맞춰 컴포넌트가 어떻게 반응하는지 직접 확인하게 할 때 사용합니다.`,dontText:`앱 화면의 영역을 나누는 용도로는 쓰지 않으며, 그러한 레이아웃에는 크기 조절 패널을 사용합니다.`,letterTitle:`팀 점심 식사 일정 변경`,letterText:`목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로 옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운 분은 수요일까지 지훈 님께 알려 주시기 바랍니다.`,device:`기기 크기`,phone:`휴대폰`,tablet:`태블릿`,projects:`프로젝트`},code:{basic:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>팀 점심 식사 일정 변경</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
        옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
        분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
      </p>
    </ResizableFrame>
  );
}`,both:`import { ResizableFrame } from "./ui/resizable-frame";

export function Both() {
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>팀 점심 식사 일정 변경</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
        옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
        분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
      </p>
    </ResizableFrame>
  );
}`,height:`import { ResizableFrame } from "./ui/resizable-frame";
import { ScrollArea } from "./ui/scroll-area";

export function Height() {
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>팀 점심 식사 일정 변경</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
            옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
            분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
            옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
            분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
          </p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}`,limits:`import { ResizableFrame } from "./ui/resizable-frame";

export function Limits() {
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>팀 점심 식사 일정 변경</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
        옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
        분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
      </p>
    </ResizableFrame>
  );
}`,controlled:`import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Controlled() {
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="기기 크기"
        options={[
          { value: "390", label: "휴대폰", icon: Smartphone },
          { value: "640", label: "태블릿", icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>팀 점심 식사 일정 변경</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로
          옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운
          분은 수요일까지 지훈 님께 알려 주시기 바랍니다.
        </p>
      </ResizableFrame>
    </div>
  );
}`,disabled:`import { ResizableFrame } from "./ui/resizable-frame";

export function Disabled() {
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>팀 점심 식사 일정 변경</strong>
    </ResizableFrame>
  );
}`}};export{e as default};
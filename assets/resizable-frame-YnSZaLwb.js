var e={texts:{basic:`寬度`,basicNote:`拖曳邊緣的控點即可改變寬度，連點兩下可恢復初始寬度。`,both:`寬度與高度`,height:`高度`,limits:`最小與最大尺寸`,limitsNote:`可透過 minSize 與 maxSize 限制尺寸範圍，並以 snaps 設定拖曳時的吸附尺寸。`,controlled:`受控尺寸`,disabled:`停用狀態`,advice:`設計準則`,doText:`用來讓讀者親自檢視元件在不同寬度下的自適應表現。`,dontText:`請勿用它來切分應用程式的版面區域，這類需求應使用可調大小面板。`,letterTitle:`團隊聚餐改期通知`,letterText:`原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。`,device:`裝置尺寸`,phone:`手機`,tablet:`平板`,projects:`專案`},code:{basic:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>團隊聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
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
      <strong>團隊聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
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
          <strong>團隊聚餐改期通知</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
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
      <strong>團隊聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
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
        label="裝置尺寸"
        options={[
          { value: "390", label: "手機", icon: Smartphone },
          { value: "640", label: "平板", icon: Tablet },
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
        <strong>團隊聚餐改期通知</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。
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
      <strong>團隊聚餐改期通知</strong>
    </ResizableFrame>
  );
}`}};export{e as default};
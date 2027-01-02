var e={texts:{read:`平均評分`,readNote:`星級會以半顆星為單位四捨五入，傳入count時會在旁邊顯示精確平均分。`,single:`單則評價`,give:`給予評分`,howWas:`這件襯衫穿起來如何？`,sizes:`尺寸`,none:`尚無評分`,disabled:`停用`,shirt:`亞麻襯衫`},code:{average:`import { Rating } from "./ui/rating";

export function Average() {
  return <Rating value={4.3} count={128} />;
}`,"one-review":`import { Rating } from "./ui/rating";

export function OneReview() {
  return <Rating value={4} />;
}`,give:`import { useState } from "react";
import { Rating } from "./ui/rating";

export function Give() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>這件襯衫穿起來如何？</strong>
      <Rating
        label="這件襯衫穿起來如何？"
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}`,sizes:`import { Rating } from "./ui/rating";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </div>
  );
}`,"no-ratings":`import { Rating } from "./ui/rating";

export function NoRatings() {
  return <Rating value={null} count={0} />;
}`,disabled:`import { Rating } from "./ui/rating";

export function Disabled() {
  return (
    <Rating
      disabled
      label="亞麻襯衫"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`}};export{e as default};
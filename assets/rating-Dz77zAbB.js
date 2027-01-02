var e={texts:{read:`평균 평점`,readNote:`별은 0.5 단위로 반올림되며 count를 함께 전달하면 정확한 평균이 옆에 표시됩니다.`,single:`개별 리뷰`,give:`평점 남기기`,howWas:`이 셔츠는 어떠셨습니까?`,sizes:`크기`,none:`평점 없음`,disabled:`비활성화`,shirt:`리넨 셔츠`},code:{average:`import { Rating } from "./ui/rating";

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
      <strong>이 셔츠는 어떠셨습니까?</strong>
      <Rating
        label="이 셔츠는 어떠셨습니까?"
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
      label="리넨 셔츠"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`}};export{e as default};
var e={texts:{basic:`기본`,optionalField:`선택 입력 항목`,disabled:`비활성화`,oneLine:`오류 메시지 전환`,oneLineNote:`도움말 자리에 오류 메시지가 자연스럽게 겹쳐 나타나므로 아래쪽 레이아웃 밀림이 없습니다.`,space:`워크스페이스 이름`,sales:`영업본부`,taken:`이미 사용 중인 워크스페이스 이름입니다`,everyone:`워크스페이스 멤버 전원에게 표시됩니다`,optional:`선택`,display:`표시 이름`,example:`예: 서연`,clear:`오류 지우기`,raise:`오류 표시`,validation:`유효성 검사`,validationNote:`포커스가 필드를 벗어날 때 입력값을 검사합니다.`,postalDigits:5,postalExample:`04524`,postalWrong:`5자리 우편번호를 정확히 입력해 주세요`,postal:`우편번호`,postalHelp:`도로명 주소 기준 5자리 숫자입니다`,plan:`요금제`,standard:`스탠다드`,planHelp:`요금제 변경은 관리자에게 문의해 주세요`,scene:`멤버 초대 폼`,invite:`멤버 초대`,email:`이메일 주소`,emailWrong:`올바른 이메일 주소를 입력해 주세요`,emailHelp:`이 주소로 초대 링크를 보내드립니다`,role:`권한`,owner:`관리자`,editor:`편집자`,viewer:`뷰어`,valid:`유효 기간`,days:`일`,message:`초대 메시지`,addWord:`함께 전할 말을 적어 보세요`,notices:`알림 설정`,joined:`초대에 수락하면 알림 받기`,copyMe:`내 이메일로도 사본 받기`,send:`초대장 보내기`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>워크스페이스 이름</FieldLabel>
      <Input defaultValue="영업본부" />
      <FieldMessage>워크스페이스 멤버 전원에게 표시됩니다</FieldMessage>
    </Field>
  );
}`,optional:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="선택">표시 이름</FieldLabel>
      <Input placeholder="예: 서연" />
      <FieldMessage />
    </Field>
  );
}`,"error-in-place":`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { TextMorph } from "./ui/text-morph";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>워크스페이스 이름</FieldLabel>
        <Input defaultValue="영업본부" />
        <FieldMessage
          error={wrong ? "이미 사용 중인 워크스페이스 이름입니다" : undefined}
        >
          워크스페이스 멤버 전원에게 표시됩니다
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "오류 지우기" : "오류 표시"}
          variants={["오류 지우기", "오류 표시"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,validation:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\\d+$/u.test(digits) && digits.length === 5
          ? null
          : "5자리 우편번호를 정확히 입력해 주세요";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>우편번호</FieldLabel>
      <Input inputMode="numeric" placeholder="04524" />
      <FieldMessage>도로명 주소 기준 5자리 숫자입니다</FieldMessage>
    </Field>
  );
}`,disabled:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>요금제</FieldLabel>
      <Input defaultValue="스탠다드" />
      <FieldMessage>요금제 변경은 관리자에게 문의해 주세요</FieldMessage>
    </Field>
  );
}`,invitation:`import { useState } from "react";
import { Button } from "./ui/button";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
        <FieldsetLegend>멤버 초대</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>이메일 주소</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage
            error={failed ? "올바른 이메일 주소를 입력해 주세요" : undefined}
          >
            이 주소로 초대 링크를 보내드립니다
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>권한</FieldLabel>
            <Select
              label="권한"
              value={role}
              options={[
                { value: "owner", label: "관리자" },
                { value: "editor", label: "편집자" },
                { value: "viewer", label: "뷰어" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>유효 기간</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="일" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="선택">초대 메시지</FieldLabel>
          <Textarea minRows={2} placeholder="함께 전할 말을 적어 보세요" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="알림 설정">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            초대에 수락하면 알림 받기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            내 이메일로도 사본 받기
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        초대장 보내기
      </Button>
    </form>
  );
}`}};export{e as default};
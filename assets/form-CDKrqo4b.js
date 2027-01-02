var e={texts:{basic:`기본`,basicNote:`모든 입력란이 올바르면 전체 값과 함께 onFormSubmit이 호출됩니다.`,name:`이름`,nameNeeded:`이름을 입력해 주세요`,mail:`이메일`,mailWrong:`유효한 이메일 주소를 입력해 주세요`,mailHelp:`이 주소로 답장을 보내드립니다`,send:`보내기`,server:`서버 오류 표시`,serverNote:`입력란 이름별로 errors를 반환하면 각 입력란 아래에 표시되고 첫 번째 입력란으로 포커스가 이동합니다.`,space:`워크스페이스 이름`,spaceValue:`영업팀`,spaceHelp:`모든 멤버에게 표시됩니다`,taken:`이미 사용 중인 이름입니다`,create:`만들기`,failure:`제출에 실패했을 때`,failureNote:`failure를 반환하거나 프로미스가 거부되면 버튼 아래에 이유가 표시되고 입력한 내용은 유지됩니다.`,comment:`댓글`,commentValue:`3페이지 일정은 이대로 진행해도 좋겠습니다.`,offline:`연결이 끊겼습니다. 작성한 댓글은 그대로 있습니다.`,post:`등록`,row:`나란히 배치`,rowNote:`FormRow는 짧은 입력란을 나란히 배치하고 공간이 부족하면 세로로 쌓습니다.`,day:`날짜`,time:`시간`,people:`참석 인원`,peopleUnit:`명`,book:`예약`,reset:`초기화`,resetNote:`type="reset" 버튼은 모든 입력란을 처음 값으로 되돌리고 오류를 지웁니다.`,language:`언어`,summary:`주간 요약 메일`,keep:`파일 보관 기간`,days:`일`,resetIt:`초기화`,save:`저장`,schema:`스키마 연동`,schemaNote:`어떤 스키마 라이브러리든 검증 오류를 errorsOf에 넘겨 그 결과를 반환하면 됩니다.`,from:`시작일`,to:`종료일`,order:`시작일 이후 날짜를 선택해 주세요`,visit:`방문자 등록`,visitor:`방문자 이름`,visitorValue:`박서준`,host:`담당자`,hostNeeded:`담당자를 선택해 주세요`,hostHint:`동료 선택`,hostA:`이수진`,hostB:`정민수`,hostC:`최유진`,place:`만날 장소`,placeA:`안내 데스크`,placeB:`회의실`,placeC:`정문 로비`,optional:`선택`,note:`안내 데스크 메모`,noteHint:`차량 방문 예정`,register:`등록`,advice:`사용 팁`,adviceDo1:`제출 버튼을 활성화해 두고 눌렀을 때 빠진 입력란을 알려 줍니다.`,adviceDont1:`모두 채울 때까지 버튼을 비활성화하면 무엇이 빠졌는지 알 수 없습니다.`,adviceDo2:`오류 원인은 해당 입력란 바로 아래에 표시합니다.`,adviceDont2:`입력란과 떨어진 곳에 오류를 한 줄로 모아 두지 않습니다.`,adviceError:`이름 또는 이메일이 올바르지 않습니다`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Basic() {
  return (
    <Form
      onFormSubmit={async (values) => {
        await answer(900);
        console.info(values);
      }}
      style={{ width: 320 }}
    >
      <Field
        name="name"
        validate={(name) => (name === "" ? "이름을 입력해 주세요" : null)}
      >
        <FieldLabel>이름</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail))
            ? null
            : "유효한 이메일 주소를 입력해 주세요"
        }
      >
        <FieldLabel>이메일</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>이 주소로 답장을 보내드립니다</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>보내기</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"server-errors":`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ServerErrors() {
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === "영업팀"
          ? { errors: { space: "이미 사용 중인 이름입니다" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>워크스페이스 이름</FieldLabel>
        <Input defaultValue="영업팀" />
        <FieldMessage>모든 멤버에게 표시됩니다</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>만들기</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"sending-fails":`import { useState } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Textarea } from "./ui/textarea";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SendingFails() {
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline
          ? undefined
          : { failure: "연결이 끊겼습니다. 작성한 댓글은 그대로 있습니다." };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>댓글</FieldLabel>
        <Textarea
          minRows={2}
          defaultValue="3페이지 일정은 이대로 진행해도 좋겠습니다."
        />
      </Field>
      <FormActions>
        <FormSubmit>등록</FormSubmit>
      </FormActions>
    </Form>
  );
}`,reset:`import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { FormControlLabel } from "./ui/form-control-label";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Reset() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>언어</FieldLabel>
        <Select
          label="언어"
          defaultValue="en"
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" },
            { value: "ko", label: "한국어" },
            { value: "zh", label: "简体中文" },
            { value: "zh-Hant", label: "繁體中文" },
          ]}
        />
      </Field>
      <Field name="keep">
        <FieldLabel>파일 보관 기간</FieldLabel>
        <NumberField
          label="파일 보관 기간"
          defaultValue={30}
          min={1}
          max={365}
          unit="일"
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        주간 요약 메일
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          초기화
        </Button>
        <FormSubmit>저장</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"side-by-side":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { NumberField } from "./ui/number-field";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SideBySide() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>날짜</FieldLabel>
          <DatePicker label="날짜" defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>시간</FieldLabel>
          <TimePicker label="시간" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>참석 인원</FieldLabel>
          <NumberField label="참석 인원" defaultValue={6} min={1} unit="명" />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>예약</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"with-schema":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "./ui/form";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

export function WithSchema() {
  return (
    <Form
      onFormSubmit={async (values) => {
        const found =
          absence("시작일 이후 날짜를 선택해 주세요")["~standard"].validate(
            values,
          );
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>시작일</FieldLabel>
          <DatePicker label="시작일" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>종료일</FieldLabel>
          <DatePicker label="종료일" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>보내기</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"visitor-registration":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function VisitorRegistration() {
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? "이름을 입력해 주세요" : null)}
        >
          <FieldLabel>방문자 이름</FieldLabel>
          <Input defaultValue="박서준" />
          <FieldMessage />
        </Field>
        <Field
          name="host"
          validate={(host) => (host ? null : "담당자를 선택해 주세요")}
        >
          <FieldLabel>담당자</FieldLabel>
          <Select
            label="담당자"
            placeholder="동료 선택"
            options={[
              { value: "a", label: "이수진" },
              { value: "b", label: "정민수" },
              { value: "c", label: "최유진" },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>날짜</FieldLabel>
          <DatePicker label="날짜" defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>시간</FieldLabel>
          <TimePicker label="시간" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>만날 장소</FieldLabel>
        <SegmentedControl
          label="만날 장소"
          defaultValue="reception"
          options={[
            { value: "reception", label: "안내 데스크" },
            { value: "room", label: "회의실" },
            { value: "entrance", label: "정문 로비" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="선택">안내 데스크 메모</FieldLabel>
        <Textarea minRows={2} placeholder="차량 방문 예정" />
      </Field>
      <FormActions>
        <FormSubmit>등록</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};
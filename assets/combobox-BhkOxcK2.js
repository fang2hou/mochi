var e={texts:{adding:`새 항목 추가`,addingNote:`쉼표나 줄바꿈으로 구분된 여러 이메일 주소를 한 번에 붙여넣을 수 있습니다.`,inviteTo:`프로젝트에 초대`,nameOrMail:`이름 또는 이메일 주소`,cities:[`강릉`,`경주`,`광주`,`대구`,`대전`,`부산`,`서울`,`성남`,`수원`,`순천`,`울산`,`인천`,`전주`,`제주`,`창원`,`춘천`],typing:`입력하면서 필터링`,typingNote:`한글을 조합하는 도중에 누르는 Enter는 항목 선택이 아니라 글자 확정으로 처리됩니다.`,chosen:`기본값 지정`,disabled:`비활성화`,city:`도시`,enterCity:`도시를 선택하세요`,inside:`팝업 내부 검색`,insideNote:`셀렉트 형태의 트리거 버튼을 쓰고, 열린 팝업 안에 검색 입력창을 배치합니다.`,owner:`담당자`,chooseOwner:`담당자 선택`,byName:`이름으로 검색`,none:`일치하는 결과가 없습니다`,invite:`멤버 초대`,scene:`다중 선택 칩`,sceneNote:`Backspace로 마지막 칩을 지우거나 좌우 방향키로 칩 사이를 이동할 수 있습니다.`,guests:`참석자`,addGuest:`참석자 추가`,sendTo:e=>`${e}명에게 초대장을 보냅니다`,sato:`김서연`,suzuki:`박지훈`,takahashi:`이수빈`,tanaka:`정우진`,ito:`최유진`,watanabe:`한동현`,sales:`영업팀`,dev:`개발팀`,design:`디자인팀`,hr:`인사팀`},code:{basic:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
        "강릉",
        "경주",
        "광주",
        "대구",
        "대전",
        "부산",
        "서울",
        "성남",
        "수원",
        "순천",
        "울산",
        "인천",
        "전주",
        "제주",
        "창원",
        "춘천",
      ]}
    >
      <ComboboxInput
        placeholder="도시를 선택하세요"
        aria-label="도시"
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,chosen:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
        "강릉",
        "경주",
        "광주",
        "대구",
        "대전",
        "부산",
        "서울",
        "성남",
        "수원",
        "순천",
        "울산",
        "인천",
        "전주",
        "제주",
        "창원",
        "춘천",
      ]}
      defaultValue="대전"
    >
      <ComboboxInput aria-label="도시" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,disabled:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
        "강릉",
        "경주",
        "광주",
        "대구",
        "대전",
        "부산",
        "서울",
        "성남",
        "수원",
        "순천",
        "울산",
        "인천",
        "전주",
        "제주",
        "창원",
        "춘천",
      ]}
      defaultValue="순천"
      disabled
    >
      <ComboboxInput aria-label="도시" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,owner:`import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "./ui/combobox";
import { Icon } from "./ui/icon";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Owner() {
  const people: readonly Person[] = [
    { value: "sato", label: "김서연", team: "영업팀" },
    { value: "suzuki", label: "박지훈", team: "개발팀" },
    { value: "takahashi", label: "이수빈", team: "디자인팀" },
    { value: "tanaka", label: "정우진", team: "개발팀" },
    { value: "ito", label: "최유진", team: "인사팀" },
    { value: "watanabe", label: "한동현", team: "영업팀" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="담당자" style={{ width: 260 }}>
        <ComboboxValue placeholder="담당자 선택" />
      </ComboboxTrigger>
      <ComboboxContent
        search="이름으로 검색"
        empty="일치하는 결과가 없습니다"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            멤버 초대
          </Button>
        }
      >
        {(person: Person) => (
          <ComboboxItem
            key={person.value}
            value={person}
            description={person.team}
          >
            {person.label}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,guests:`import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Guests() {
  const people: readonly Person[] = [
    { value: "sato", label: "김서연", team: "영업팀" },
    { value: "suzuki", label: "박지훈", team: "개발팀" },
    { value: "takahashi", label: "이수빈", team: "디자인팀" },
    { value: "tanaka", label: "정우진", team: "개발팀" },
    { value: "ito", label: "최유진", team: "인사팀" },
    { value: "watanabe", label: "한동현", team: "영업팀" },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person> aria-label="참석자" placeholder="참석자 추가">
          {(chosen) =>
            chosen.map((person) => (
              <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
            ))
          }
        </ComboboxChips>
        <ComboboxContent>
          {(person: Person) => (
            <ComboboxItem
              key={person.value}
              value={person}
              description={person.team}
            >
              {person.label}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        {\`\${guests.length}명에게 초대장을 보냅니다\`}
      </p>
    </div>
  );
}`,invite:`import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
import { Field, FieldLabel } from "./ui/field";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Invite() {
  const people: readonly Person[] = [
    { value: "sato", label: "김서연", team: "영업팀" },
    { value: "suzuki", label: "박지훈", team: "개발팀" },
    { value: "takahashi", label: "이수빈", team: "디자인팀" },
    { value: "tanaka", label: "정우진", team: "개발팀" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "김서연", team: "영업팀" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>프로젝트에 초대</FieldLabel>
      <Combobox
        multiple
        items={people}
        value={invited}
        onValueChange={setInvited}
        create={(typed) =>
          /^\\S+@\\S+\\.\\S+$/.test(typed)
            ? { value: typed, label: typed }
            : undefined
        }
      >
        <ComboboxChips<Person> placeholder="이름 또는 이메일 주소">
          {(chosen) =>
            chosen.map((person) => (
              <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
            ))
          }
        </ComboboxChips>
        <ComboboxContent>
          {(person: Person) => (
            <ComboboxItem
              key={person.value}
              value={person}
              description={person.team}
            >
              {person.label}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}`}};export{e as default};
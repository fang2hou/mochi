var e={texts:{adding:`新增項目`,addingNote:`可一次貼上多個電子郵件地址，並以逗號或換行分隔。`,inviteTo:`邀請加入專案`,nameOrMail:`姓名或電子郵件地址`,cities:[`基隆`,`臺北`,`新北`,`桃園`,`新竹`,`苗栗`,`臺中`,`彰化`,`南投`,`嘉義`,`臺南`,`高雄`,`屏東`,`宜蘭`,`花蓮`,`臺東`],typing:`輸入即時篩選`,typingNote:`中文輸入法組字時按 Enter 只會確認選字，不會直接選取項目。`,chosen:`預設值`,disabled:`停用`,city:`城市`,enterCity:`選擇城市`,inside:`彈出層內搜尋`,insideNote:`外觀與下拉選單按鈕相同，展開後可在彈出層內搜尋選項。`,owner:`負責人`,chooseOwner:`選擇負責人`,byName:`依姓名搜尋`,none:`找不到符合的結果`,invite:`邀請成員`,scene:`多選標籤`,sceneNote:`按 Backspace 可移除最後一個標籤，或用左右方向鍵在標籤之間移動。`,guests:`出席者`,addGuest:`新增出席者`,sendTo:e=>`將寄出邀請給 ${e} 位成員`,sato:`陳冠宇`,suzuki:`許雅筑`,takahashi:`黃詩涵`,tanaka:`吳承翰`,ito:`林佳穎`,watanabe:`張哲維`,sales:`業務部`,dev:`工程部`,design:`設計部`,hr:`人資部`},code:{basic:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
        "基隆",
        "臺北",
        "新北",
        "桃園",
        "新竹",
        "苗栗",
        "臺中",
        "彰化",
        "南投",
        "嘉義",
        "臺南",
        "高雄",
        "屏東",
        "宜蘭",
        "花蓮",
        "臺東",
      ]}
    >
      <ComboboxInput
        placeholder="選擇城市"
        aria-label="城市"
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
        "基隆",
        "臺北",
        "新北",
        "桃園",
        "新竹",
        "苗栗",
        "臺中",
        "彰化",
        "南投",
        "嘉義",
        "臺南",
        "高雄",
        "屏東",
        "宜蘭",
        "花蓮",
        "臺東",
      ]}
      defaultValue="新竹"
    >
      <ComboboxInput aria-label="城市" style={{ width: 260 }} />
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
        "基隆",
        "臺北",
        "新北",
        "桃園",
        "新竹",
        "苗栗",
        "臺中",
        "彰化",
        "南投",
        "嘉義",
        "臺南",
        "高雄",
        "屏東",
        "宜蘭",
        "花蓮",
        "臺東",
      ]}
      defaultValue="嘉義"
      disabled
    >
      <ComboboxInput aria-label="城市" style={{ width: 260 }} />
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
    { value: "sato", label: "陳冠宇", team: "業務部" },
    { value: "suzuki", label: "許雅筑", team: "工程部" },
    { value: "takahashi", label: "黃詩涵", team: "設計部" },
    { value: "tanaka", label: "吳承翰", team: "工程部" },
    { value: "ito", label: "林佳穎", team: "人資部" },
    { value: "watanabe", label: "張哲維", team: "業務部" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="負責人" style={{ width: 260 }}>
        <ComboboxValue placeholder="選擇負責人" />
      </ComboboxTrigger>
      <ComboboxContent
        search="依姓名搜尋"
        empty="找不到符合的結果"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            邀請成員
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
    { value: "sato", label: "陳冠宇", team: "業務部" },
    { value: "suzuki", label: "許雅筑", team: "工程部" },
    { value: "takahashi", label: "黃詩涵", team: "設計部" },
    { value: "tanaka", label: "吳承翰", team: "工程部" },
    { value: "ito", label: "林佳穎", team: "人資部" },
    { value: "watanabe", label: "張哲維", team: "業務部" },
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
        <ComboboxChips<Person> aria-label="出席者" placeholder="新增出席者">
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
        {\`將寄出邀請給 \${guests.length} 位成員\`}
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
    { value: "sato", label: "陳冠宇", team: "業務部" },
    { value: "suzuki", label: "許雅筑", team: "工程部" },
    { value: "takahashi", label: "黃詩涵", team: "設計部" },
    { value: "tanaka", label: "吳承翰", team: "工程部" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "陳冠宇", team: "業務部" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>邀請加入專案</FieldLabel>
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
        <ComboboxChips<Person> placeholder="姓名或電子郵件地址">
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
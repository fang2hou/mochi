import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "../../registry/ui/combobox";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンボボックス", zh: "可搜索选择框", en: "Combobox" },
  group: "choices",
};

export const texts = defineTexts({
  ja: {
    adding: "新しい項目の追加",
    addingNote:
      "カンマや改行で区切られた複数のメールアドレスを一度に貼り付けられます。",
    inviteTo: "プロジェクトに招待",
    nameOrMail: "名前またはメールアドレス",
    cities: [
      "札幌市",
      "仙台市",
      "さいたま市",
      "千葉市",
      "横浜市",
      "川崎市",
      "新潟市",
      "静岡市",
      "名古屋市",
      "京都市",
      "大阪市",
      "神戸市",
      "岡山市",
      "広島市",
      "福岡市",
      "熊本市",
    ],
    typing: "入力して絞り込む",
    typingNote: "変換確定の Enter では選択されません。",
    chosen: "選択済み",
    disabled: "無効",
    city: "市",
    enterCity: "市を入力",
    inside: "ポップアップ内で検索",
    insideNote: "閉じている間はセレクトと同じ見た目です。",
    owner: "担当者",
    chooseOwner: "担当者を選択",
    byName: "名前で検索",
    none: "該当するメンバーはいません",
    invite: "メンバーを招待",
    scene: "複数選択",
    sceneNote:
      "Backspace で直前のチップを削除し、左右キーでチップ間を移動できます。",
    guests: "参加者",
    addGuest: "参加者を追加",
    sendTo: (count: number) => `${count}名に案内を送ります`,
    sato: "佐藤 美咲",
    suzuki: "鈴木 健一",
    takahashi: "高橋 由美",
    tanaka: "田中 翔太",
    ito: "伊藤 さくら",
    watanabe: "渡辺 直樹",
    sales: "営業部",
    dev: "開発部",
    design: "デザイン部",
    hr: "人事部",
  },
  zh: {
    adding: "添加新条目",
    addingNote: "可一次粘贴多个邮箱地址，用逗号或换行分隔。",
    inviteTo: "邀请加入项目",
    nameOrMail: "姓名或邮箱地址",
    cities: [
      "北京市",
      "上海市",
      "天津市",
      "重庆市",
      "杭州市",
      "南京市",
      "苏州市",
      "成都市",
      "武汉市",
      "西安市",
      "广州市",
      "深圳市",
      "厦门市",
      "青岛市",
      "长沙市",
      "昆明市",
    ],
    typing: "输入筛选",
    typingNote: "输入法打字期间按 Enter 只确认文字，不会误选选项。",
    chosen: "已选中",
    disabled: "禁用",
    city: "城市",
    enterCity: "输入城市",
    inside: "下拉框内搜索",
    insideNote: "收起时外观和选择器一样，展开后在面板顶部搜索。",
    owner: "负责人",
    chooseOwner: "选择负责人",
    byName: "按姓名搜索",
    none: "没有匹配的成员",
    invite: "邀请成员",
    scene: "多选参会人",
    sceneNote: "按 Backspace 删除最后一个标签，按左右方向键在标签间切换。",
    guests: "参会人",
    addGuest: "添加参会人",
    sendTo: (count: number) => `将向 ${count} 人发送通知`,
    sato: "林晓雯",
    suzuki: "陈宇",
    takahashi: "赵一帆",
    tanaka: "王思远",
    ito: "周可欣",
    watanabe: "吴磊",
    sales: "销售部",
    dev: "研发部",
    design: "设计部",
    hr: "人事部",
  },
  en: {
    adding: "Add new entries",
    addingNote:
      "Paste several addresses at once, separated by commas or line breaks.",
    inviteTo: "Invite to the project",
    nameOrMail: "Name or email address",
    cities: [
      "Atlanta",
      "Austin",
      "Boston",
      "Chicago",
      "Dallas",
      "Denver",
      "Miami",
      "Minneapolis",
      "New York",
      "Philadelphia",
      "Phoenix",
      "Portland",
      "San Diego",
      "San Francisco",
      "Seattle",
      "Toronto",
    ],
    typing: "Filter as you type",
    typingNote:
      "Pressing Enter during IME composition confirms the typed characters instead of selecting an option.",
    chosen: "Default value",
    disabled: "Disabled",
    city: "City",
    enterCity: "Select a city",
    inside: "Search inside popup",
    insideNote:
      "Uses a select-style trigger button with the search input inside the popup.",
    owner: "Owner",
    chooseOwner: "Select owner",
    byName: "Search by name",
    none: "No matches found",
    invite: "Invite member",
    scene: "Multi-select chips",
    sceneNote:
      "Press Backspace to remove the last chip, or use the arrow keys to move between chips.",
    guests: "Attendees",
    addGuest: "Add attendee",
    sendTo: (count: number) => `${count} people will be invited`,
    sato: "Maya Reed",
    suzuki: "Owen Clarke",
    takahashi: "Ines Duarte",
    tanaka: "Theo Lang",
    ito: "Ruth Okoye",
    watanabe: "Sam Weber",
    sales: "Sales",
    dev: "Engineering",
    design: "Design",
    hr: "People",
  },
});

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

function Basic() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities}>
      <ComboboxInput
        placeholder={t.enterCity}
        aria-label={t.city}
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
}

function Chosen() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities} defaultValue={t.cities[4]}>
      <ComboboxInput aria-label={t.city} style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities} defaultValue={t.cities[9]} disabled>
      <ComboboxInput aria-label={t.city} style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function Owner() {
  const t = useTexts(texts);
  const people: readonly Person[] = [
    { value: "sato", label: t.sato, team: t.sales },
    { value: "suzuki", label: t.suzuki, team: t.dev },
    { value: "takahashi", label: t.takahashi, team: t.design },
    { value: "tanaka", label: t.tanaka, team: t.dev },
    { value: "ito", label: t.ito, team: t.hr },
    { value: "watanabe", label: t.watanabe, team: t.sales },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label={t.owner} style={{ width: 260 }}>
        <ComboboxValue placeholder={t.chooseOwner} />
      </ComboboxTrigger>
      <ComboboxContent
        search={t.byName}
        empty={t.none}
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            {t.invite}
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
}

function Guests() {
  const t = useTexts(texts);
  const people: readonly Person[] = [
    { value: "sato", label: t.sato, team: t.sales },
    { value: "suzuki", label: t.suzuki, team: t.dev },
    { value: "takahashi", label: t.takahashi, team: t.design },
    { value: "tanaka", label: t.tanaka, team: t.dev },
    { value: "ito", label: t.ito, team: t.hr },
    { value: "watanabe", label: t.watanabe, team: t.sales },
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
        <ComboboxChips<Person> aria-label={t.guests} placeholder={t.addGuest}>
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
        {t.sendTo(guests.length)}
      </p>
    </div>
  );
}

function Invite() {
  const t = useTexts(texts);
  const people: readonly Person[] = [
    { value: "sato", label: t.sato, team: t.sales },
    { value: "suzuki", label: t.suzuki, team: t.dev },
    { value: "takahashi", label: t.takahashi, team: t.design },
    { value: "tanaka", label: t.tanaka, team: t.dev },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: t.sato, team: t.sales },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>{t.inviteTo}</FieldLabel>
      <Combobox
        multiple
        items={people}
        value={invited}
        onValueChange={setInvited}
        create={(typed) =>
          /^\S+@\S+\.\S+$/.test(typed)
            ? { value: typed, label: typed }
            : undefined
        }
      >
        <ComboboxChips<Person> placeholder={t.nameOrMail}>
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
}

export default function ComboboxDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.typing} note={t.typingNote} of={Basic} />
      <Example title={t.chosen} of={Chosen} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.inside} note={t.insideNote} of={Owner} />
      <Example title={t.scene} note={t.sceneNote} of={Guests} />
      <Example title={t.adding} note={t.addingNote} of={Invite} />
    </Examples>
  );
}

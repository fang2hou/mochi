import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./plus-UoZREiTK.js";import{Al as n,Au as r,Id as i,Ji as a,Sn as o,Ul as s,b as c,qi as l,xn as u,y as d}from"./index-6fS1s7VO.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./combobox-X3S4axQt.js";var b=e(i(),1),x=r(),S={title:{ja:`コンボボックス`,zh:`可搜索选择框`,en:`Combobox`},group:`choices`},C=a({ja:{adding:`新しい項目の追加`,addingNote:`カンマや改行で区切られた複数のメールアドレスを一度に貼り付けられます。`,inviteTo:`プロジェクトに招待`,nameOrMail:`名前またはメールアドレス`,cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力して絞り込む`,typingNote:`変換確定の Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`ポップアップ内で検索`,insideNote:`閉じている間はセレクトと同じ見た目です。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`複数選択`,sceneNote:`Backspace で直前のチップを削除し、左右キーでチップ間を移動できます。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン部`,hr:`人事部`},zh:{adding:`添加新条目`,addingNote:`可一次粘贴多个邮箱地址，用逗号或换行分隔。`,inviteTo:`邀请加入项目`,nameOrMail:`姓名或邮箱地址`,cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`输入筛选`,typingNote:`输入法打字期间按 Enter 只确认文字，不会误选选项。`,chosen:`已选中`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`下拉框内搜索`,insideNote:`收起时外观和选择器一样，展开后在面板顶部搜索。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有匹配的成员`,invite:`邀请成员`,scene:`多选参会人`,sceneNote:`按 Backspace 删除最后一个标签，按左右方向键在标签间切换。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林晓雯`,suzuki:`陈宇`,takahashi:`赵一帆`,tanaka:`王思远`,ito:`周可欣`,watanabe:`吴磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{adding:`Add new entries`,addingNote:`Paste several addresses at once, separated by commas or line breaks.`,inviteTo:`Invite to the project`,nameOrMail:`Name or email address`,cities:[`Atlanta`,`Austin`,`Boston`,`Chicago`,`Dallas`,`Denver`,`Miami`,`Minneapolis`,`New York`,`Philadelphia`,`Phoenix`,`Portland`,`San Diego`,`San Francisco`,`Seattle`,`Toronto`],typing:`Filter as you type`,typingNote:`Pressing Enter during IME composition confirms the typed characters instead of selecting an option.`,chosen:`Default value`,disabled:`Disabled`,city:`City`,enterCity:`Select a city`,inside:`Search inside popup`,insideNote:`Uses a select-style trigger button with the search input inside the popup.`,owner:`Owner`,chooseOwner:`Select owner`,byName:`Search by name`,none:`No matches found`,invite:`Invite member`,scene:`Multi-select chips`,sceneNote:`Press Backspace to remove the last chip, or use the arrow keys to move between chips.`,guests:`Attendees`,addGuest:`Add attendee`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}},`combobox.texts`);function w(){let e=l(C);return(0,x.jsxs)(y,{items:e.cities,children:[(0,x.jsx)(f,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,x.jsx)(m,{children:e=>(0,x.jsx)(g,{value:e,children:e},e)})]})}function T(){let e=l(C);return(0,x.jsxs)(y,{items:e.cities,defaultValue:e.cities[4],children:[(0,x.jsx)(f,{"aria-label":e.city,style:{width:260}}),(0,x.jsx)(m,{children:e=>(0,x.jsx)(g,{value:e,children:e},e)})]})}function E(){let e=l(C);return(0,x.jsxs)(y,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,x.jsx)(f,{"aria-label":e.city,style:{width:260}}),(0,x.jsx)(m,{children:e=>(0,x.jsx)(g,{value:e,children:e},e)})]})}function D(){let e=l(C),r=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}];return(0,x.jsxs)(y,{items:r,defaultValue:r[2],children:[(0,x.jsx)(v,{"aria-label":e.owner,style:{width:260},children:(0,x.jsx)(p,{placeholder:e.chooseOwner})}),(0,x.jsx)(m,{search:e.byName,empty:e.none,footer:(0,x.jsx)(s,{tone:`plain`,size:`small`,leading:(0,x.jsx)(n,{icon:t}),style:{width:`100%`},children:e.invite}),children:e=>(0,x.jsx)(g,{value:e,description:e.team,children:e.label},e.value)})]})}function O(){let e=l(C),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,b.useState)(t.slice(0,2));return(0,x.jsxs)(`div`,{style:{width:440},children:[(0,x.jsxs)(y,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,x.jsx)(_,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,x.jsx)(h,{children:e.label},e.value))}),(0,x.jsx)(m,{children:e=>(0,x.jsx)(g,{value:e,description:e.team,children:e.label},e.value)})]}),(0,x.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:e.sendTo(n.length)})]})}function k(){let e=l(C),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev}],[n,r]=(0,b.useState)([{value:`sato`,label:e.sato,team:e.sales},{value:`studio@example.com`,label:`studio@example.com`}]);return(0,x.jsxs)(u,{style:{width:440},children:[(0,x.jsx)(o,{children:e.inviteTo}),(0,x.jsxs)(y,{multiple:!0,items:t,value:n,onValueChange:r,create:e=>/^\S+@\S+\.\S+$/.test(e)?{value:e,label:e}:void 0,children:[(0,x.jsx)(_,{placeholder:e.nameOrMail,children:e=>e.map(e=>(0,x.jsx)(h,{children:e.label},e.value))}),(0,x.jsx)(m,{children:e=>(0,x.jsx)(g,{value:e,description:e.team,children:e.label},e.value)})]})]})}function A(){let e=l(C);return(0,x.jsxs)(c,{children:[(0,x.jsx)(d,{id:`basic`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="市を入力"
        aria-label="市"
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
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="输入城市"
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
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="Select a city"
        aria-label="City"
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
}`,key:`combobox.code.basic`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:w}),(0,x.jsx)(d,{id:`chosen`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="横浜市"
    >
      <ComboboxInput aria-label="市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="杭州市"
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
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="Dallas"
    >
      <ComboboxInput aria-label="City" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,key:`combobox.code.chosen`},needs:{parts:[],packages:[]},title:e.chosen,of:T}),(0,x.jsx)(d,{id:`disabled`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="京都市"
      disabled
    >
      <ComboboxInput aria-label="市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="西安市"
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
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="Philadelphia"
      disabled
    >
      <ComboboxInput aria-label="City" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,key:`combobox.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:E}),(0,x.jsx)(d,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "suzuki", label: "鈴木 健一", team: "開発部" },
    { value: "takahashi", label: "高橋 由美", team: "デザイン部" },
    { value: "tanaka", label: "田中 翔太", team: "開発部" },
    { value: "ito", label: "伊藤 さくら", team: "人事部" },
    { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="担当者" style={{ width: 260 }}>
        <ComboboxValue placeholder="担当者を選択" />
      </ComboboxTrigger>
      <ComboboxContent
        search="名前で検索"
        empty="該当するメンバーはいません"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            メンバーを招待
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
}`,zh:`import { Plus } from "lucide-react";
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
    { value: "sato", label: "林晓雯", team: "销售部" },
    { value: "suzuki", label: "陈宇", team: "研发部" },
    { value: "takahashi", label: "赵一帆", team: "设计部" },
    { value: "tanaka", label: "王思远", team: "研发部" },
    { value: "ito", label: "周可欣", team: "人事部" },
    { value: "watanabe", label: "吴磊", team: "销售部" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="负责人" style={{ width: 260 }}>
        <ComboboxValue placeholder="选择负责人" />
      </ComboboxTrigger>
      <ComboboxContent
        search="按姓名搜索"
        empty="没有匹配的成员"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            邀请成员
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
}`,en:`import { Plus } from "lucide-react";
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
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
    { value: "takahashi", label: "Ines Duarte", team: "Design" },
    { value: "tanaka", label: "Theo Lang", team: "Engineering" },
    { value: "ito", label: "Ruth Okoye", team: "People" },
    { value: "watanabe", label: "Sam Weber", team: "Sales" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="Owner" style={{ width: 260 }}>
        <ComboboxValue placeholder="Select owner" />
      </ComboboxTrigger>
      <ComboboxContent
        search="Search by name"
        empty="No matches found"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            Invite member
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
}`,key:`combobox.code.owner`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:D}),(0,x.jsx)(d,{id:`guests`,code:{ja:`import { useState } from "react";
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
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "suzuki", label: "鈴木 健一", team: "開発部" },
    { value: "takahashi", label: "高橋 由美", team: "デザイン部" },
    { value: "tanaka", label: "田中 翔太", team: "開発部" },
    { value: "ito", label: "伊藤 さくら", team: "人事部" },
    { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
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
        <ComboboxChips<Person> aria-label="参加者" placeholder="参加者を追加">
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
        {\`\${guests.length}名に案内を送ります\`}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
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
    { value: "sato", label: "林晓雯", team: "销售部" },
    { value: "suzuki", label: "陈宇", team: "研发部" },
    { value: "takahashi", label: "赵一帆", team: "设计部" },
    { value: "tanaka", label: "王思远", team: "研发部" },
    { value: "ito", label: "周可欣", team: "人事部" },
    { value: "watanabe", label: "吴磊", team: "销售部" },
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
        <ComboboxChips<Person> aria-label="参会人" placeholder="添加参会人">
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
        {\`将向 \${guests.length} 人发送通知\`}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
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
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
    { value: "takahashi", label: "Ines Duarte", team: "Design" },
    { value: "tanaka", label: "Theo Lang", team: "Engineering" },
    { value: "ito", label: "Ruth Okoye", team: "People" },
    { value: "watanabe", label: "Sam Weber", team: "Sales" },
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
        <ComboboxChips<Person>
          aria-label="Attendees"
          placeholder="Add attendee"
        >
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
        {\`\${guests.length} people will be invited\`}
      </p>
    </div>
  );
}`,key:`combobox.code.guests`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:O}),(0,x.jsx)(d,{id:`invite`,code:{ja:`import { useState } from "react";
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
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "suzuki", label: "鈴木 健一", team: "開発部" },
    { value: "takahashi", label: "高橋 由美", team: "デザイン部" },
    { value: "tanaka", label: "田中 翔太", team: "開発部" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>プロジェクトに招待</FieldLabel>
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
        <ComboboxChips<Person> placeholder="名前またはメールアドレス">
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
}`,zh:`import { useState } from "react";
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
    { value: "sato", label: "林晓雯", team: "销售部" },
    { value: "suzuki", label: "陈宇", team: "研发部" },
    { value: "takahashi", label: "赵一帆", team: "设计部" },
    { value: "tanaka", label: "王思远", team: "研发部" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "林晓雯", team: "销售部" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>邀请加入项目</FieldLabel>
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
        <ComboboxChips<Person> placeholder="姓名或邮箱地址">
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
}`,en:`import { useState } from "react";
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
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
    { value: "takahashi", label: "Ines Duarte", team: "Design" },
    { value: "tanaka", label: "Theo Lang", team: "Engineering" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>Invite to the project</FieldLabel>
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
        <ComboboxChips<Person> placeholder="Name or email address">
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
}`,key:`combobox.code.invite`},needs:{parts:[`field`],packages:[]},title:e.adding,note:e.addingNote,of:k})]})}export{A as default,S as meta,C as texts};
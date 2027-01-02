import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,R as i,b as a,qi as o,y as s}from"./index-BQNLF7kw.js";var c=e(n(),1),l=t(),u={title:{ja:`スライダー`,zh:`滑块`,en:`Slider`},group:`choices`},d=r({ja:{basic:`基本`,withValue:`ラベルと現在値`,percent:`パーセント表示`,disabled:`無効`,volume:`音量`,share:`割合`,light:`明るさ`,range:`範囲選択`,hours:`受付時間`,from:`開始`,to:`終了`,scene:`文字サイズの調整`,textSize:`文字の大きさ`,text:`読みやすい大きさに調整できます。`},zh:{basic:`基本用法`,withValue:`带标签与数值`,percent:`百分比`,disabled:`禁用`,volume:`音量`,share:`比例`,light:`亮度`,range:`区间选择`,hours:`开放时段`,from:`开始`,to:`结束`,scene:`阅读字号`,textSize:`字号`,text:`拖动滑块，调到看着舒服的字号大小。`},en:{basic:`Basic`,withValue:`With label and value`,percent:`Percentage`,disabled:`Disabled`,volume:`Volume`,share:`Share`,light:`Brightness`,range:`Range`,hours:`Business hours`,from:`From`,to:`To`,scene:`Reading size`,textSize:`Text size`,text:`Choose a text size that’s comfortable to read.`}},`slider.texts`);function f(){let e=o(d);return(0,l.jsx)(i,{"aria-label":e.volume,defaultValue:60,style:{width:360}})}function p(){let e=o(d);return(0,l.jsx)(i,{label:e.volume,showValue:!0,defaultValue:40,style:{width:360}})}function m(){let e=o(d);return(0,l.jsx)(i,{label:e.share,showValue:!0,defaultValue:.25,min:0,max:1,step:.05,format:{style:`percent`},style:{width:360}})}function h(){let e=o(d),[t,n]=(0,c.useState)([9,18]);return(0,l.jsx)(i,{label:e.hours,showValue:(e,[t,n])=>`${t}:00 – ${n}:00`,thumbLabels:[e.from,e.to],min:0,max:24,minStepsBetweenValues:1,value:t,onValueChange:n,style:{width:360}})}function g(){let e=o(d);return(0,l.jsx)(i,{label:e.light,showValue:!0,defaultValue:70,disabled:!0,style:{width:360}})}function _(){let e=o(d),[t,n]=(0,c.useState)(18);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,l.jsx)(i,{label:e.textSize,showValue:(e,[t])=>`${t}px`,min:12,max:28,value:t,onValueChange:n}),(0,l.jsx)(`p`,{style:{height:80,margin:0,lineHeight:1.5,fontSize:t},children:e.text})]})}function v(){let e=o(d);return(0,l.jsxs)(a,{children:[(0,l.jsx)(s,{id:`basic`,code:{ja:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="音量" defaultValue={60} style={{ width: 360 }} />;
}`,zh:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="音量" defaultValue={60} style={{ width: 360 }} />;
}`,en:`import { Slider } from "./ui/slider";

export function Basic() {
  return (
    <Slider aria-label="Volume" defaultValue={60} style={{ width: 360 }} />
  );
}`,key:`slider.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:f}),(0,l.jsx)(s,{id:`with-value`,code:{ja:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="音量" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="音量" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,en:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="Volume" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,key:`slider.code.with-value`},needs:{parts:[],packages:[]},title:e.withValue,of:p}),(0,l.jsx)(s,{id:`percent`,code:{ja:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="割合"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="比例"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,en:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="Share"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,key:`slider.code.percent`},needs:{parts:[],packages:[]},title:e.percent,of:m}),(0,l.jsx)(s,{id:`range`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="受付時間"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["開始", "終了"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="开放时段"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["开始", "结束"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="Business hours"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["From", "To"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,key:`slider.code.range`},needs:{parts:[],packages:[]},title:e.range,of:h}),(0,l.jsx)(s,{id:`disabled`,code:{ja:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="明るさ"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="亮度"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,en:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="Brightness"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,key:`slider.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:g}),(0,l.jsx)(s,{id:`reading-size`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="文字の大きさ"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        読みやすい大きさに調整できます。
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="字号"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        拖动滑块，调到看着舒服的字号大小。
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="Text size"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        Choose a text size that’s comfortable to read.
      </p>
    </div>
  );
}`,key:`slider.code.reading-size`},needs:{parts:[],packages:[]},title:e.scene,of:_})]})}export{v as default,u as meta,d as texts};
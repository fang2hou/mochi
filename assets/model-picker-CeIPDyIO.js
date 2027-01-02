import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ji as t,Wd as n,Yi as r,b as i,lu as a,x as o}from"./index-CdAl2mnB.js";import{t as s}from"./model-picker-DYZGjxIM.js";var c=e(n(),1),l=a(),u={title:{ja:`モデルピッカー`,zh:`模型选择器`,en:`Model picker`},group:`conversation`},d=r({ja:{basic:`モデルのみ`,effort:`モデルと考える深さ`,effortNote:`選択を変えても幅が変わらないため、隣のボタンがずれません。`,disabled:`無効`,standard:`標準`,standardNote:`ふだんの仕事に向いています`,fast:`高速`,fastNote:`短い質問にすぐ答えます`,deep:`高精度`,deepNote:`複雑な課題も丁寧に分析します`,short:`短め`,shortNote:`すぐに答え始めます`,medium:`ふつう`,mediumNote:`状況に合わせてバランスよく考えます`,long:`長め`,longNote:`時間をかけて多角的に確認します`},zh:{basic:`只选模型`,effort:`模型与推理强度`,effortNote:`切换选项时按钮宽度固定不变，旁边的图标不会跟着跳动。`,disabled:`禁用`,standard:`标准`,standardNote:`适合日常工作`,fast:`快速`,fastNote:`简短的问题马上回答`,deep:`深思`,deepNote:`适合复杂问题，推理更深入`,short:`较短`,shortNote:`很快开始回答`,medium:`适中`,mediumNote:`兼顾响应速度与回答质量`,long:`较长`,longNote:`深入推理，仔细核对细节`},en:{basic:`Model only`,effort:`Model and reasoning effort`,effortNote:`The trigger keeps a fixed width across selections so neighboring buttons don’t shift.`,disabled:`Disabled`,standard:`Standard`,standardNote:`For everyday work`,fast:`Fast`,fastNote:`Quick answers to short questions`,deep:`Thorough`,deepNote:`Takes extra time on complex tasks`,short:`Low`,shortNote:`Answers right away`,medium:`Medium`,mediumNote:`Reasons as long as needed`,long:`High`,longNote:`Double-checks its work on hard problems`}},`model-picker.texts`);function f(){let e=t(d),[n,r]=(0,c.useState)(`standard`);return(0,l.jsx)(s,{models:[{value:`standard`,label:e.standard,note:e.standardNote},{value:`fast`,label:e.fast,note:e.fastNote},{value:`deep`,label:e.deep,note:e.deepNote}],model:n,onModelChange:r})}function p(){let e=t(d),[n,r]=(0,c.useState)(`standard`),[i,a]=(0,c.useState)(`medium`);return(0,l.jsx)(s,{models:[{value:`standard`,label:e.standard,note:e.standardNote},{value:`fast`,label:e.fast,note:e.fastNote},{value:`deep`,label:e.deep,note:e.deepNote}],model:n,onModelChange:r,efforts:[{value:`short`,label:e.short,note:e.shortNote},{value:`medium`,label:e.medium,note:e.mediumNote},{value:`long`,label:e.long,note:e.longNote}],effort:i,onEffortChange:a})}function m(){let e=t(d);return(0,l.jsx)(s,{disabled:!0,models:[{value:`standard`,label:e.standard}],model:`standard`,onModelChange:()=>void 0,efforts:[{value:`medium`,label:e.medium}],effort:`medium`})}function h(){let e=t(d);return(0,l.jsxs)(o,{children:[(0,l.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "標準",
          note: "ふだんの仕事に向いています",
        },
        { value: "fast", label: "高速", note: "短い質問にすぐ答えます" },
        {
          value: "deep",
          label: "高精度",
          note: "複雑な課題も丁寧に分析します",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "标准", note: "适合日常工作" },
        { value: "fast", label: "快速", note: "简短的问题马上回答" },
        { value: "deep", label: "深思", note: "适合复杂问题，推理更深入" },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "Standard", note: "For everyday work" },
        {
          value: "fast",
          label: "Fast",
          note: "Quick answers to short questions",
        },
        {
          value: "deep",
          label: "Thorough",
          note: "Takes extra time on complex tasks",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,key:`model-picker.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:f}),(0,l.jsx)(i,{id:`with-effort`,code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "標準",
          note: "ふだんの仕事に向いています",
        },
        { value: "fast", label: "高速", note: "短い質問にすぐ答えます" },
        {
          value: "deep",
          label: "高精度",
          note: "複雑な課題も丁寧に分析します",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "短め", note: "すぐに答え始めます" },
        {
          value: "medium",
          label: "ふつう",
          note: "状況に合わせてバランスよく考えます",
        },
        {
          value: "long",
          label: "長め",
          note: "時間をかけて多角的に確認します",
        },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "标准", note: "适合日常工作" },
        { value: "fast", label: "快速", note: "简短的问题马上回答" },
        { value: "deep", label: "深思", note: "适合复杂问题，推理更深入" },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "较短", note: "很快开始回答" },
        { value: "medium", label: "适中", note: "兼顾响应速度与回答质量" },
        { value: "long", label: "较长", note: "深入推理，仔细核对细节" },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "Standard", note: "For everyday work" },
        {
          value: "fast",
          label: "Fast",
          note: "Quick answers to short questions",
        },
        {
          value: "deep",
          label: "Thorough",
          note: "Takes extra time on complex tasks",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "Low", note: "Answers right away" },
        { value: "medium", label: "Medium", note: "Reasons as long as needed" },
        {
          value: "long",
          label: "High",
          note: "Double-checks its work on hard problems",
        },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,key:`model-picker.code.with-effort`},needs:{parts:[],packages:[]},title:e.effort,note:e.effortNote,of:p}),(0,l.jsx)(i,{id:`disabled`,code:{ja:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "標準" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "ふつう" }]}
      effort="medium"
    />
  );
}`,zh:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "标准" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "适中" }]}
      effort="medium"
    />
  );
}`,en:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "Standard" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "Medium" }]}
      effort="medium"
    />
  );
}`,key:`model-picker.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:m})]})}export{h as default,u as meta,d as texts};
import { defineTexts } from "./define-texts";

interface HeadTexts {
  readonly title: string;
  readonly description: (components: number) => string;
}

export const headTexts = defineTexts<HeadTexts>({
  ja: {
    title: "mochi - もちもちの UI コンポーネント集",
    description: (components) =>
      `Base UI と素の CSS で動く React 19 コンポーネント集。AI チャットなど${components}種を shadcn CLI でソースごと取り込めます。`,
  },
  zh: {
    title: "mochi - 软软糯糯的 UI 组件库",
    description: (components) =>
      `基于 Base UI 与纯 CSS 的 React 19 组件库，共 ${components} 个组件，涵盖表单、对话与 Agent 操作。可通过 shadcn CLI 将源码引入项目，自由修改。`,
  },
  en: {
    title: "mochi - Soft, squishy UI components",
    description: () =>
      "Over 100 React 19 components on Base UI and plain CSS, from forms to AI chat. Copy the source into your project with the shadcn CLI—no Tailwind needed.",
  },
});

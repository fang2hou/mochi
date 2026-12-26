import type { Texts } from "./language";

interface HeadTexts {
  readonly title: string;
  readonly description: string;
}

export const headTexts: Texts<HeadTexts> = {
  ja: {
    title: "mochi - もちもちの UI コンポーネント集",
    description:
      "Base UI と素の CSS でつくった、もっちり心地いい React 19 のコンポーネント集です。shadcn CLI でソースコードごとプロジェクトに入るので、自由に手を加えられます。",
  },
  zh: {
    title: "mochi - 软软糯糯的 UI 组件库",
    description:
      "手感软糯的 React 19 组件库，基于 Base UI 和纯 CSS。通过 shadcn CLI 把源码装进你的项目，想怎么改都可以。",
  },
  en: {
    title: "mochi - Soft, squishy UI components",
    description:
      "React 19 components with a soft touch, built on Base UI and plain CSS. Install the source files into your project with the shadcn CLI and customize them freely.",
  },
};

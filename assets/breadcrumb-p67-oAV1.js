import{Al as e,Au as t,Ji as n,b as r,qi as i,xd as a,y as o,yd as s}from"./index-IO3qBKBs.js";import{a as c,i as l,n as u,r as d,t as f}from"./breadcrumb-DDsj6oVN.js";var p=t(),m={title:{ja:`パンくずリスト`,zh:`面包屑`,en:`Breadcrumb`},group:`navigation`},h=n({ja:{basic:`基本`,long:`階層が多い場合`,longNote:`収まらない中間階層はメニューに折りたたまれ、開くと一覧できます。`,narrow:`長いページ名`,narrowNote:`現在のページ名は最後に省略され、ホバーで全文を表示します。`,withIcon:`アイコン付き`,asLink:`ルーターとの連携`,asLinkNote:`ルーターのリンクコンポーネントを render に渡します。`,home:`ホーム`,documents:`書類`,sales:`営業部`,year:`2026年度`,customers:`取引先`,fair:`秋の展示会`,quote:`ブース設営見積書`,longQuote:`ブース設営見積書 第2版 照明および床工事一式を含む`,settings:`設定`,members:`メンバー`},zh:{basic:`基本用法`,long:`长路径`,longNote:`超出宽度的中间层级会折叠进菜单，点击可查看完整层级。`,narrow:`超长页面标题`,narrowNote:`末尾的当前页名称最后才会截断，悬停时显示完整内容。`,withIcon:`带图标`,asLink:`配合路由使用`,asLinkNote:`通过 render 传入路由的链接组件。`,home:`首页`,documents:`文档`,sales:`销售部`,year:`2026 年`,customers:`客户`,fair:`秋季展会`,quote:`展台搭建报价单`,longQuote:`展台搭建报价单（第二版，含灯光与地台施工）`,settings:`设置`,members:`成员`},en:{basic:`Basic`,long:`Long path`,longNote:`Levels that do not fit collapse in the middle into a menu listing the hidden items.`,narrow:`Long page title`,narrowNote:`The current page truncates last and reveals its full name on hover.`,withIcon:`With icons`,asLink:`With a router`,asLinkNote:`Pass your router’s link component to render.`,home:`Home`,documents:`Documents`,sales:`Sales`,year:`2026`,customers:`Customers`,fair:`Autumn trade fair`,quote:`Stand quote`,longQuote:`Stand quote, revision 2 with lighting rig and raised flooring`,settings:`Settings`,members:`Members`}},`breadcrumb.texts`);function g(){let e=i(h);return(0,p.jsx)(f,{children:(0,p.jsxs)(l,{children:[(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.home})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.settings})}),(0,p.jsx)(u,{children:(0,p.jsx)(c,{children:e.members})})]})})}function _(){let e=i(h);return(0,p.jsx)(f,{style:{width:400},children:(0,p.jsxs)(l,{children:[(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.home})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.documents})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.sales})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.year})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.customers})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.fair})}),(0,p.jsx)(u,{children:(0,p.jsx)(c,{children:e.quote})})]})})}function v(){let e=i(h);return(0,p.jsx)(f,{style:{width:300},children:(0,p.jsxs)(l,{children:[(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.home})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.sales})}),(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,children:e.fair})}),(0,p.jsx)(u,{children:(0,p.jsx)(c,{children:e.longQuote})})]})})}function y(){let t=i(h);return(0,p.jsx)(f,{children:(0,p.jsxs)(l,{children:[(0,p.jsx)(u,{children:(0,p.jsx)(d,{href:`#/breadcrumb`,"aria-label":t.home,children:(0,p.jsx)(e,{icon:s})})}),(0,p.jsx)(u,{children:(0,p.jsxs)(d,{href:`#/breadcrumb`,children:[(0,p.jsx)(e,{icon:a}),t.documents]})}),(0,p.jsx)(u,{children:(0,p.jsx)(c,{children:t.quote})})]})})}function b(){let e=i(h);return(0,p.jsx)(f,{children:(0,p.jsxs)(l,{children:[(0,p.jsx)(u,{children:(0,p.jsx)(d,{render:(0,p.jsx)(`a`,{href:`#/breadcrumb/with-router`}),children:e.settings})}),(0,p.jsx)(u,{children:(0,p.jsx)(c,{children:e.members})})]})})}function x(){let e=i(h);return(0,p.jsxs)(r,{children:[(0,p.jsx)(o,{id:`basic`,code:{ja:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function Basic() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">ホーム</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">設定</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>メンバー</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,zh:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function Basic() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">首页</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">设置</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>成员</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,en:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function Basic() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Settings</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Members</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,key:`breadcrumb.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:g}),(0,p.jsx)(o,{id:`long-path`,code:{ja:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongPath() {
  return (
    <Breadcrumb style={{ width: 400 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">ホーム</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">書類</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">営業部</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">2026年度</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">取引先</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">秋の展示会</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>ブース設営見積書</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,zh:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongPath() {
  return (
    <Breadcrumb style={{ width: 400 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">首页</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">文档</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">销售部</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">2026 年</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">客户</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">秋季展会</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>展台搭建报价单</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,en:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongPath() {
  return (
    <Breadcrumb style={{ width: 400 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Documents</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Sales</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">2026</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Customers</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Autumn trade fair</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Stand quote</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,key:`breadcrumb.code.long-path`},needs:{parts:[],packages:[]},title:e.long,note:e.longNote,of:_}),(0,p.jsx)(o,{id:`long-name`,code:{ja:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongName() {
  return (
    <Breadcrumb style={{ width: 300 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">ホーム</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">営業部</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">秋の展示会</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>
            ブース設営見積書 第2版 照明および床工事一式を含む
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,zh:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongName() {
  return (
    <Breadcrumb style={{ width: 300 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">首页</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">销售部</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">秋季展会</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>
            展台搭建报价单（第二版，含灯光与地台施工）
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,en:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongName() {
  return (
    <Breadcrumb style={{ width: 300 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Sales</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">Autumn trade fair</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>
            Stand quote, revision 2 with lighting rig and raised flooring
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,key:`breadcrumb.code.long-name`},needs:{parts:[],packages:[]},title:e.narrow,note:e.narrowNote,of:v}),(0,p.jsx)(o,{id:`with-icons`,code:{ja:`import { FileText, House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Icon } from "./ui/icon";

export function WithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb" aria-label="ホーム">
            <Icon icon={House} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">
            <Icon icon={FileText} />
            書類
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>ブース設営見積書</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,zh:`import { FileText, House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Icon } from "./ui/icon";

export function WithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb" aria-label="首页">
            <Icon icon={House} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">
            <Icon icon={FileText} />
            文档
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>展台搭建报价单</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,en:`import { FileText, House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Icon } from "./ui/icon";

export function WithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb" aria-label="Home">
            <Icon icon={House} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">
            <Icon icon={FileText} />
            Documents
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Stand quote</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,key:`breadcrumb.code.with-icons`},needs:{parts:[],packages:[]},title:e.withIcon,of:y}),(0,p.jsx)(o,{id:`with-router`,code:{ja:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function WithRouter() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#/breadcrumb/with-router" />}>
            設定
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>メンバー</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,zh:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function WithRouter() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#/breadcrumb/with-router" />}>
            设置
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>成员</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,en:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function WithRouter() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#/breadcrumb/with-router" />}>
            Settings
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Members</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,key:`breadcrumb.code.with-router`},needs:{parts:[],packages:[]},title:e.asLink,note:e.asLinkNote,of:b})]})}export{x as default,m as meta,h as texts};
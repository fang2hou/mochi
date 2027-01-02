import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,r as n,t as r}from"./payment-method-DPsjdi-A.js";import{Al as i,Au as a,Br as o,Gi as s,Id as c,Ji as l,Kn as u,Kr as d,Nl as f,Tn as p,Ui as m,Ul as h,Ur as g,Wl as _,Yu as v,b as y,bn as b,kn as x,ko as S,ku as C,l as w,lo as ee,nd as T,o as E,or as D,qi as O,ro as k,sr as A,wn as j,xo as te,y as M,yo as ne}from"./index-BQNLF7kw.js";import{t as re}from"./empty-state-DPhz8rnC.js";import{i as N,t as ie}from"./form-Bxmh-KAA.js";import{t as ae}from"./money-format-DAfI7ncx.js";import{t as oe}from"./number-field-B160E2fh.js";import{t as P}from"./order-summary-CwYs8CHj.js";import{i as se,n as ce,r as le}from"./page-BhxztUSu.js";import{i as ue,t as de}from"./page-header-D_16hzhx.js";import{r as F,t as fe}from"./payment-card-fields-CHV29TQL.js";import{l as I,r as L}from"./payment-number-DEvj-m7R.js";import{t as pe}from"./price-BlBC-Cbv.js";import{t as R}from"./step-track-CdCpUKkj.js";import{i as z,n as me}from"./toast-gM-oG1Sg.js";var B=e(c(),1),V=a(),he={title:{ja:`購入手続き`,zh:`结算`,en:`Checkout`},group:`screens`,topic:`shop`},H=l({ja:{exampleCheckout:`カートから注文完了まで`,exampleStates:`空、変更あり、決済不可`,title:`購入手続き`,steps:`購入手続きのステップ`,basket:`カート`,delivery:`配送`,payment:`お支払い`,declined:`決済不可`,shirt:`オックスシャツ`,beanie:`リブニット帽`,socks:`コットン靴下`,shirtNote:`セージ、サイズ M`,beanieNote:`ワンサイズ`,socksNote:`サイズ M`,quantity:e=>`${e}の数量`,remove:e=>`${e}を削除`,removed:e=>`${e}を削除しました`,undo:`元に戻す`,soldOut:`売り切れ`,items:e=>`${e}点`,free:`無料`,next:`次へ進む`,pay:e=>`${e}を支払う`,emptyBasket:`カートは空です`,shop:`商品を見る`,deliverTo:`お届け先`,home:`自宅`,homeAddress:`〒153-0042 東京都目黒区青葉台2丁目14番8号 コート青葉502`,office:`オフィス`,officeAddress:`〒150-0002 東京都渋谷区渋谷3丁目21番10号 南平台ビル3F`,pickup:`店舗で受け取る`,pickupAddress:`渋谷店（神南1丁目12番4号）`,pickupReady:`1月2日(土)より受け取り可能`,arrives:`お届け予定日`,standardDay:`1月6日(水)`,expressDay:`1月2日(土)`,saved:`下4桁 4242 のカード`,savedNote:`有効期限 2029年8月`,otherCard:`別のカード`,bank:`銀行振込`,bankNote:`ご入金確認後に発送します`,numberError:`カード番号を確認してください`,nameError:`カード名義を入力してください`,expiryError:`有効期限を確認してください`,codeError:`セキュリティコードを入力してください`,declinedTitle:`カードで決済できませんでした`,declinedText:`請求は発生していません。別のカードをお試しいただくか、銀行振込をご利用ください。`,thanks:`ご注文ありがとうございます`,ordered:`注文`,packed:`梱包`,arrived:`受け取り`,order:`ご注文`,sentTo:`お届け先`,paidWith:`お支払い方法`,track:`ご注文の状況`,again:`買い物を続ける`,state:`状態`,stateEmpty:`空`,stateChanged:`変更あり`,stateDeclined:`決済不可`,currency:`JPY`,prices:[6800,3200,1200],before:3800,express:500},zh:{exampleCheckout:`从购物车到订单确认`,exampleStates:`为空、有变动与已拒绝`,title:`结算`,steps:`结算步骤`,basket:`购物车`,delivery:`配送`,payment:`支付`,declined:`已拒绝`,shirt:`牛津纺衬衫`,beanie:`罗纹针织帽`,socks:`日常短袜`,shirtNote:`灰绿，尺码 M`,beanieNote:`均码`,socksNote:`尺码 M`,quantity:e=>`${e} 的数量`,remove:e=>`移除 ${e}`,removed:e=>`已移除 ${e}`,undo:`撤销`,soldOut:`已售罄`,items:e=>`${e} 件商品`,free:`免费`,next:`继续`,pay:e=>`支付 ${e}`,emptyBasket:`购物车是空的`,shop:`浏览服饰`,deliverTo:`收货地址`,home:`住宅`,homeAddress:`上海市徐汇区清溪路 48 号 502 室，200031`,office:`公司`,officeAddress:`上海市静安区南阳路 210 号 3 层，200040`,pickup:`到店自提`,pickupAddress:`静安门店（奉贤路 12 号）`,pickupReady:`1 月 2 日（周六）可取`,arrives:`预计送达`,standardDay:`1 月 6 日（周三）`,expressDay:`1 月 2 日（周六）`,saved:`尾号 4242 的银行卡`,savedNote:`有效期至 2029 年 8 月`,otherCard:`使用其他银行卡`,bank:`银行转账`,bankNote:`到账后发货`,numberError:`请检查卡号`,nameError:`请输入持卡人姓名`,expiryError:`请检查有效期`,codeError:`请输入安全码`,declinedTitle:`银行卡支付未通过`,declinedText:`本次未扣款。请尝试其他银行卡，或改用银行转账。`,thanks:`感谢下单`,ordered:`已下单`,packed:`备货`,arrived:`收货`,order:`订单`,sentTo:`收货地点`,paidWith:`支付方式`,track:`订单进度`,again:`继续选购`,state:`状态`,stateEmpty:`为空`,stateChanged:`有变动`,stateDeclined:`已拒绝`,currency:`CNY`,prices:[329,139,59],before:169,express:20},en:{exampleCheckout:`Cart to confirmation`,exampleStates:`Empty, changed, and declined`,title:`Checkout`,steps:`Checkout steps`,basket:`Cart`,delivery:`Delivery`,payment:`Payment`,declined:`Declined`,shirt:`Oxford shirt`,beanie:`Ribbed beanie`,socks:`Everyday socks`,shirtNote:`Sage, size M`,beanieNote:`One size`,socksNote:`Size M`,quantity:e=>`Quantity of ${e}`,remove:e=>`Remove ${e}`,removed:e=>`${e} removed`,undo:`Undo`,soldOut:`Sold out`,items:e=>e===1?`${e} item`:`${e} items`,free:`Free`,next:`Continue`,pay:e=>`Pay ${e}`,emptyBasket:`Your cart is empty`,shop:`Browse clothing`,deliverTo:`Deliver to`,home:`Home`,homeAddress:`48 Alder Street, Apt 5, Portland, OR 97205`,office:`Office`,officeAddress:`210 Mill Road, Floor 3, Portland, OR 97214`,pickup:`Pick up in store`,pickupAddress:`12 Harbor Lane`,pickupReady:`Ready Sat, Jan 2`,arrives:`Arrives`,standardDay:`Wed, Jan 6`,expressDay:`Sat, Jan 2`,saved:`Card ending in 4242`,savedNote:`Expires Aug 2029`,otherCard:`Another card`,bank:`Bank transfer`,bankNote:`Ships once payment clears`,numberError:`Check the card number`,nameError:`Enter the name on the card`,expiryError:`Check the expiration date`,codeError:`Enter the security code`,declinedTitle:`Your card was declined`,declinedText:`You haven’t been charged. Try another card or pay by bank transfer.`,thanks:`Thank you for your order`,ordered:`Ordered`,packed:`Packed`,arrived:`Arrives`,order:`Order`,sentTo:`Sent to`,paidWith:`Paid with`,track:`Order progress`,again:`Keep shopping`,state:`State`,stateEmpty:`Empty`,stateChanged:`Changed`,stateDeclined:`Declined`,currency:`USD`,prices:[58,28,12],before:34,express:9}},`checkout.texts`),ge={shirt:[`#a9b9a0`,`M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z`,`M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22`],beanie:[`#d1a24a`,`M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z`,`M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64`],socks:[`#7f8f78`,`M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z`,`M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20`]};function U({shape:e}){let[t,n,r]=ge[e];return(0,V.jsxs)(`svg`,{viewBox:`0 0 200 200`,"aria-hidden":!0,style:{background:`light-dark(#f0ebe1, #5a554c)`},strokeLinejoin:`round`,strokeLinecap:`round`,children:[(0,V.jsx)(`path`,{fill:t,d:n}),(0,V.jsx)(`path`,{fill:`none`,stroke:`#0000003d`,strokeWidth:`3`,d:r})]})}function W(){let e=O(H);return[{shape:`shirt`,name:e.shirt,note:e.shirtNote,price:e.prices[0],count:1},{shape:`beanie`,name:e.beanie,note:e.beanieNote,price:e.prices[1],count:1},{shape:`socks`,name:e.socks,note:e.socksNote,price:e.prices[2],count:2}]}function G(){let e=O(H),t=k();return n=>ae(n,{currency:e.currency,locale:t,short:!0})}var K=e=>e.reduce((e,{price:t,count:n,soldOut:r})=>r?e:e+t*n,0),_e=e=>e.reduce((e,{count:t,soldOut:n})=>n?e:e+t,0),q={display:`flex`,flexDirection:`column`,gap:`var(--space-8)`},J={display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-6)`};function Y({goods:e,onCount:t,onRemove:n}){let r=O(H),[a,s]=(0,B.useState)();return(0,V.jsxs)(o,{children:[(0,V.jsx)(g,{children:(0,V.jsx)(d,{render:(0,V.jsx)(`h2`,{}),children:r.basket})}),(0,V.jsx)(E,{style:{gap:`var(--space-10)`},children:e.map(e=>(0,V.jsx)(w,{leaving:a===e.shape,children:(0,V.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-8)`},children:[(0,V.jsx)(`span`,{style:{display:`grid`,flex:`none`,alignSelf:`center`,width:80,height:80,overflow:`hidden`,borderRadius:`var(--surface-radius-inside)`,cornerShape:`squircle`,opacity:e.soldOut?.5:1},children:(0,V.jsx)(U,{shape:e.shape})}),(0,V.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,V.jsxs)(`div`,{style:{...J,alignItems:`flex-start`},children:[(0,V.jsxs)(`div`,{style:{minWidth:0,overflowWrap:`anywhere`},children:[(0,V.jsx)(`strong`,{children:e.name}),(0,V.jsx)(`div`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`},children:e.note})]}),(0,V.jsx)(_,{label:r.remove(e.name),tone:`ghost`,size:`small`,tooltipAlign:`end`,onClick:()=>{s(e.shape),window.setTimeout(()=>{s(void 0),n(e)},240)},children:(0,V.jsx)(i,{icon:v})})]}),(0,V.jsx)(`div`,{style:{...J,marginTop:`var(--space-3)`},children:e.soldOut?(0,V.jsx)(C,{children:r.soldOut}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(oe,{size:`small`,label:r.quantity(e.name),style:{flex:`none`,width:104},min:1,max:9,value:e.count,onValueChange:n=>t(e.shape,n??1)}),(0,V.jsx)(pe,{style:{justifyContent:`flex-end`},amount:e.price*e.count,before:e.before===void 0?void 0:e.before*e.count,currency:r.currency})]})})]})]})},e.shape))})]})}function X(){let e=O(H);return(0,V.jsx)(o,{children:(0,V.jsx)(re,{icon:T,title:e.emptyBasket,actions:(0,V.jsx)(h,{tone:`primary`,nativeButton:!1,render:(0,V.jsx)(`a`,{href:`#/product-listing/goods-with-filters`}),children:e.shop})})})}function ve({place:e,onPlace:t,speed:n,onSpeed:r}){let i=O(H),a=G();return(0,V.jsxs)(o,{children:[(0,V.jsxs)(j,{children:[(0,V.jsx)(p,{children:i.deliverTo}),(0,V.jsxs)(A,{"aria-label":i.deliverTo,value:e,onValueChange:t,children:[(0,V.jsx)(x,{card:!0,control:(0,V.jsx)(D,{value:`home`}),description:i.homeAddress,children:i.home}),(0,V.jsx)(x,{card:!0,control:(0,V.jsx)(D,{value:`office`}),description:i.officeAddress,children:i.office}),(0,V.jsx)(x,{card:!0,control:(0,V.jsx)(D,{value:`pickup`}),description:(0,V.jsxs)(V.Fragment,{children:[i.pickupAddress,(0,V.jsx)(`br`,{}),i.pickupReady]}),children:i.pickup})]})]}),(0,V.jsx)(ne,{open:e!==`pickup`,children:(0,V.jsx)(te,{children:(0,V.jsxs)(j,{children:[(0,V.jsx)(p,{children:i.arrives}),(0,V.jsxs)(A,{"aria-label":i.arrives,value:n,onValueChange:r,children:[(0,V.jsx)(x,{card:!0,control:(0,V.jsx)(D,{value:`standard`}),description:i.free,children:i.standardDay}),(0,V.jsx)(x,{card:!0,control:(0,V.jsx)(D,{value:`express`}),description:a(i.express),children:i.expressDay})]})]})})})]})}function Z({method:e,onMethod:a,isRefused:s,isDeclined:c,card:l,onCard:u,isChecked:f}){let p=O(H),h=(0,B.useRef)(null);(0,B.useEffect)(()=>{c&&h.current?.scrollIntoView({block:`center`,behavior:`smooth`})},[c]);let _=f?{...I(l.number)&&{number:p.numberError},...l.name.trim()===``&&{name:p.nameError},...L(l.expiry,new Date)&&{expiry:p.expiryError},...l.code.length<3&&{code:p.codeError}}:{};return(0,V.jsxs)(o,{children:[(0,V.jsx)(g,{children:(0,V.jsx)(d,{render:(0,V.jsx)(`h2`,{}),children:p.payment})}),c&&(0,V.jsx)(m,{ref:h,tone:`danger`,title:p.declinedTitle,children:p.declinedText}),(0,V.jsxs)(t,{value:e,byLocale:!1,onValueChange:e=>a(e),children:[(0,V.jsx)(r,{value:`saved`,kind:`saved`,name:p.saved,note:s?p.declined:p.savedNote}),(0,V.jsx)(r,{value:`card`,kind:`card`,name:p.otherCard,children:(0,V.jsx)(fe,{value:l,onValueChange:u,errors:_})}),(0,V.jsx)(r,{value:`bank`,name:p.bank,note:p.bankNote,mark:(0,V.jsx)(i,{icon:n})})]})]})}function ye({goods:e,delivery:t,children:n}){let r=O(H),i=G();return(0,V.jsxs)(o,{children:[(0,V.jsx)(P,{items:[],parts:[[r.items(_e(e)),i(K(e))],[r.delivery,t===0?r.free:i(t)]],total:i(K(e)+t)}),n]})}function be({goods:e,delivery:t,day:n,place:r,method:i}){let a=O(H),c=G();return(0,V.jsxs)(o,{children:[(0,V.jsxs)(`div`,{style:{...q,gap:`var(--space-4)`,alignItems:`center`,paddingBlock:`var(--space-6)`,textAlign:`center`},children:[(0,V.jsx)(s,{tone:`success`,size:24}),(0,V.jsx)(`h2`,{style:{margin:0,color:`var(--color-text-strong)`,fontSize:`var(--text-page)`,lineHeight:`var(--leading-page)`},children:a.thanks})]}),(0,V.jsx)(R,{label:a.track,current:`ordered`,steps:[{id:`ordered`,label:a.ordered},{id:`packed`,label:a.packed},{id:`arrived`,label:a.arrived,note:n}]}),(0,V.jsx)(u,{items:[[a.order,(0,V.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-2)`},children:[`MK-20418`,(0,V.jsx)(b,{text:`MK-20418`})]},`order`)],[a.sentTo,r],[a.paidWith,i]]}),(0,V.jsx)(P,{items:e.map(e=>({id:e.shape,name:e.count===1?e.name:`${e.name} × ${e.count}`,note:e.note,picture:(0,V.jsx)(U,{shape:e.shape}),amount:c(e.price*e.count)})),parts:[[a.delivery,t===0?a.free:c(t)]],total:c(K(e)+t)}),(0,V.jsx)(h,{tone:`primary`,nativeButton:!1,style:{alignSelf:`center`},render:(0,V.jsx)(`a`,{href:`#/product-listing/goods-with-filters`}),children:a.again})]})}var xe={display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`var(--space-8)`},Se={flex:`1.6 1 340px`,minWidth:0},Ce={position:`sticky`,top:`var(--sticky-top, 0px)`,flex:`1 1 240px`,minWidth:0},Q=[`basket`,`delivery`,`payment`,`done`];function $(){let e=O(H),t=z(),n=G(),r=(0,B.useRef)(null),[i,a]=(0,B.useState)(W()),[o,s]=(0,B.useState)(`basket`),[c,l]=(0,B.useState)(`basket`),[u,d]=(0,B.useState)(`home`),[p,m]=(0,B.useState)(`standard`),[h,g]=(0,B.useState)(`saved`),[_,v]=(0,B.useState)(F),[y,b]=(0,B.useState)(!1),[x,S]=(0,B.useState)(!1),[C,w]=(0,B.useState)(!1),T=u!==`pickup`&&p===`express`?e.express:0,E=K(i)+T,D=e=>{s(e),Q.indexOf(e)>Q.indexOf(c)&&l(e),r.current?.scrollTo({top:0})},k=n=>{let r=i.indexOf(n);a(e=>e.filter(({shape:e})=>e!==n.shape));let o=t.add({description:e.removed(n.name),actionProps:{children:e.undo,onClick:()=>{t.close(o),a(e=>e.toSpliced(r,0,n))}}})},A=async()=>{await new Promise(e=>{window.setTimeout(e,1100)});let e=h!==`saved`;if(b(t=>t||!e),S(!e),!e)return!1;window.setTimeout(()=>D(`done`),900)},j=I(_.number)!==void 0||_.name.trim()===``||L(_.expiry,new Date)!==void 0||_.code.length<3;return(0,V.jsxs)(ce,{children:[(0,V.jsx)(de,{children:(0,V.jsx)(ue,{title:o===`done`?e.order:e.title})}),(0,V.jsx)(le,{children:(0,V.jsx)(ee,{viewportRef:r,children:(0,V.jsxs)(se,{children:[i.length>0&&o!==`done`&&(0,V.jsx)(R,{label:e.steps,current:o,reached:c,onCurrentChange:e=>D(e),steps:[{id:`basket`,label:e.basket},{id:`delivery`,label:e.delivery},{id:`payment`,label:e.payment,failed:x}]}),i.length===0?(0,V.jsx)(X,{}):o===`done`?(0,V.jsx)(be,{goods:i,delivery:T,day:u===`pickup`||p===`express`?e.expressDay:e.standardDay,place:u===`home`?e.home:u===`office`?e.office:e.pickup,method:h===`saved`?e.saved:h===`card`?e.otherCard:e.bank}):(0,V.jsx)(ie,{onFormSubmit:()=>o===`payment`?h===`card`&&j?(w(!0),!1):(S(!1),A()):(D(o===`basket`?`delivery`:`payment`),!1),children:(0,V.jsxs)(`div`,{style:xe,children:[(0,V.jsxs)(f,{value:o,style:Se,children:[o===`basket`&&(0,V.jsx)(Y,{goods:i,onCount:(e,t)=>a(n=>n.map(n=>n.shape===e?{...n,count:t}:n)),onRemove:k}),o===`delivery`&&(0,V.jsx)(ve,{place:u,onPlace:d,speed:p,onSpeed:m}),o===`payment`&&(0,V.jsx)(Z,{method:h,onMethod:e=>{g(e),S(!1)},isRefused:y,isDeclined:x,card:_,onCard:v,isChecked:C})]}),(0,V.jsx)(`div`,{style:Ce,children:(0,V.jsx)(ye,{goods:i,delivery:T,children:(0,V.jsx)(N,{children:o===`payment`?e.pay(n(E)):e.next})})})]})})]})})})]})}function we(){return(0,V.jsx)(`div`,{style:{width:`100%`,height:760},children:(0,V.jsx)(me,{children:(0,V.jsx)($,{})})})}function Te(){let e=O(H),[t,n,r]=W(),[i,a]=(0,B.useState)([{...t,soldOut:!0},{...n,before:e.before},r]);return i.length===0?(0,V.jsx)(X,{}):(0,V.jsx)(Y,{goods:i,onCount:(e,t)=>a(n=>n.map(n=>n.shape===e?{...n,count:t}:n)),onRemove:({shape:e})=>a(t=>t.filter(t=>t.shape!==e))})}function Ee(){let[e,t]=(0,B.useState)(`saved`),[n,r]=(0,B.useState)(F);return(0,V.jsx)(Z,{method:e,onMethod:t,isRefused:!0,isDeclined:e===`saved`,card:n,onCard:r,isChecked:!1})}function De(){let e=O(H),[t,n]=(0,B.useState)(`changed`);return(0,V.jsxs)(`div`,{style:{...q,alignItems:`center`,width:`100%`},children:[(0,V.jsx)(S,{label:e.state,options:[{value:`empty`,label:e.stateEmpty},{value:`changed`,label:e.stateChanged},{value:`declined`,label:e.stateDeclined}],value:t,onValueChange:n}),(0,V.jsxs)(f,{value:t,style:{width:440,maxWidth:`100%`,minHeight:420},children:[t===`empty`&&(0,V.jsx)(X,{}),t===`changed`&&(0,V.jsx)(Te,{}),t===`declined`&&(0,V.jsx)(Ee,{})]})]})}function Oe(){let e=O(H);return(0,V.jsxs)(y,{children:[(0,V.jsx)(M,{id:`basket-to-confirmation`,code:{ja:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { EmptyState } from "./ui/empty-state";
import { Form, FormSubmit } from "./ui/form";
import { Fieldset, FieldsetLegend } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { Radio, RadioGroup } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { StateSign } from "./ui/state-sign";
import { StepTrack } from "./ui/step-track";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "オックスシャツ",
      note: "セージ、サイズ M",
      price: 6800!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "リブニット帽",
      note: "ワンサイズ",
      price: 3200!,
      count: 1,
    },
    {
      shape: "socks",
      name: "コットン靴下",
      note: "サイズ M",
      price: 1200!,
      count: 2,
    },
  ];
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "JPY", locale, short: true });
}

const sumOf = (goods: readonly Goods[]) =>
  goods.reduce(
    (sum, { price, count, soldOut }) => (soldOut ? sum : sum + price * count),
    0,
  );

const countOf = (goods: readonly Goods[]) =>
  goods.reduce((sum, { count, soldOut }) => (soldOut ? sum : sum + count), 0);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>カート</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`\${each.name}を削除\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>売り切れ</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`\${each.name}の数量\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="JPY"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="カートは空です"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            商品を見る
          </Button>
        }
      />
    </Card>
  );
}

type Place = "home" | "office" | "pickup";

type Speed = "standard" | "express";

interface DeliveryProps {
  readonly place: Place;
  readonly onPlace: (place: Place) => void;
  readonly speed: Speed;
  readonly onSpeed: (speed: Speed) => void;
}

function Delivery({ place, onPlace, speed, onSpeed }: DeliveryProps) {
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>お届け先</FieldsetLegend>
        <RadioGroup aria-label="お届け先" value={place} onValueChange={onPlace}>
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description="〒153-0042 東京都目黒区青葉台2丁目14番8号 コート青葉502"
          >
            自宅
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description="〒150-0002 東京都渋谷区渋谷3丁目21番10号 南平台ビル3F"
          >
            オフィス
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                渋谷店（神南1丁目12番4号）
                <br />
                1月2日(土)より受け取り可能
              </>
            }
          >
            店舗で受け取る
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>お届け予定日</FieldsetLegend>
            <RadioGroup
              aria-label="お届け予定日"
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description="無料"
              >
                1月6日(水)
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(500)}
              >
                1月2日(土)
              </FormControlLabel>
            </RadioGroup>
          </Fieldset>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && {
          number: "カード番号を確認してください",
        }),
        ...(card.name.trim() === "" && {
          name: "カード名義を入力してください",
        }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "有効期限を確認してください",
        }),
        ...(card.code.length < 3 && {
          code: "セキュリティコードを入力してください",
        }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>お支払い</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="カードで決済できませんでした">
          請求は発生していません。別のカードをお試しいただくか、銀行振込をご利用ください。
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="下4桁 4242 のカード"
          note={isRefused ? "決済不可" : "有効期限 2029年8月"}
        />
        <PaymentMethod value="card" kind="card" name="別のカード">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="銀行振込"
          note="ご入金確認後に発送します"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

interface SumProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly children: ReactNode;
}

function Sum({ goods, delivery, children }: SumProps) {
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [\`\${countOf(goods)}点\`, money(sumOf(goods))],
          ["配送", delivery === 0 ? "無料" : money(delivery)],
        ]}
        total={money(sumOf(goods) + delivery)}
      />
      {children}
    </Card>
  );
}

interface ConfirmationProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly day: string;
  readonly place: string;
  readonly method: string;
}

function Confirmation({
  goods,
  delivery,
  day,
  place,
  method,
}: ConfirmationProps) {
  const money = useMoney();
  return (
    <Card>
      <div
        style={{
          ...column,
          gap: "var(--space-4)",
          alignItems: "center",
          paddingBlock: "var(--space-6)",
          textAlign: "center",
        }}
      >
        <StateSign tone="success" size={24} />
        <h2
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
          }}
        >
          ご注文ありがとうございます
        </h2>
      </div>
      <StepTrack
        label="ご注文の状況"
        current="ordered"
        steps={[
          { id: "ordered", label: "注文" },
          { id: "packed", label: "梱包" },
          { id: "arrived", label: "受け取り", note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            "ご注文",
            <span
              key="order"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              MK-20418
              <CopyButton text="MK-20418" />
            </span>,
          ],
          ["お届け先", place],
          ["お支払い方法", method],
        ]}
      />
      <OrderSummary
        items={goods.map((each) => ({
          id: each.shape,
          name: each.count === 1 ? each.name : \`\${each.name} × \${each.count}\`,
          note: each.note,
          picture: <Garment shape={each.shape} />,
          amount: money(each.price * each.count),
        }))}
        parts={[["配送", delivery === 0 ? "無料" : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        買い物を続ける
      </Button>
    </Card>
  );
}

const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "var(--space-8)",
} as const;

const asked = { flex: "1.6 1 340px", minWidth: 0 } as const;

const summed = {
  position: "sticky",
  top: "var(--sticky-top, 0px)",
  flex: "1 1 240px",
  minWidth: 0,
} as const;

const order = ["basket", "delivery", "payment", "done"] as const;

type Step = (typeof order)[number];

function CheckoutScreen() {
  const toast = useToast();
  const money = useMoney();
  const viewport = useRef<HTMLDivElement>(null);
  const [goods, setGoods] = useState(useGoods());
  const [step, setStep] = useState<Step>("basket");
  const [reached, setReached] = useState<Step>("basket");
  const [place, setPlace] = useState<Place>("home");
  const [speed, setSpeed] = useState<Speed>("standard");
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  const [isRefused, setRefused] = useState(false);
  const [isDeclined, setDeclined] = useState(false);
  const [isChecked, setChecked] = useState(false);

  const delivery = place !== "pickup" && speed === "express" ? 500 : 0;
  const total = sumOf(goods) + delivery;
  const go = (next: Step) => {
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
    viewport.current?.scrollTo({ top: 0 });
  };
  const remove = (gone: Goods) => {
    const place = goods.indexOf(gone);
    setGoods((now) => now.filter(({ shape }) => shape !== gone.shape));
    const id = toast.add({
      description: \`\${gone.name}を削除しました\`,
      actionProps: {
        children: "元に戻す",
        onClick: () => {
          toast.close(id);
          setGoods((now) => now.toSpliced(place, 0, gone));
        },
      },
    });
  };
  // Stands for your server. It refuses the saved card and takes every other way to pay.
  const pay = async () => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1100);
    });
    const isPaid = method !== "saved";
    setRefused((now) => now || !isPaid);
    setDeclined(!isPaid);
    if (!isPaid) return false;
    window.setTimeout(() => go("done"), 900);
    return undefined;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const goOn = () => {
    if (step !== "payment") {
      go(step === "basket" ? "delivery" : "payment");
      return false;
    }
    if (method === "card" && isCardWrong) {
      setChecked(true);
      return false;
    }
    setDeclined(false);
    return pay();
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? "ご注文" : "購入手続き"} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label="購入手続きのステップ"
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: "カート" },
                  { id: "delivery", label: "配送" },
                  { id: "payment", label: "お支払い", failed: isDeclined },
                ]}
              />
            )}
            {goods.length === 0 ? (
              <EmptyBasket />
            ) : step === "done" ? (
              <Confirmation
                goods={goods}
                delivery={delivery}
                day={
                  place === "pickup" || speed === "express"
                    ? "1月2日(土)"
                    : "1月6日(水)"
                }
                place={
                  place === "home"
                    ? "自宅"
                    : place === "office"
                      ? "オフィス"
                      : "店舗で受け取る"
                }
                method={
                  method === "saved"
                    ? "下4桁 4242 のカード"
                    : method === "card"
                      ? "別のカード"
                      : "銀行振込"
                }
              />
            ) : (
              <Form onFormSubmit={goOn}>
                <div style={sideBySide}>
                  <ContentTransition value={step} style={asked}>
                    {step === "basket" && (
                      <Basket
                        goods={goods}
                        onCount={(shape, count) =>
                          setGoods((now) =>
                            now.map((each) =>
                              each.shape === shape ? { ...each, count } : each,
                            ),
                          )
                        }
                        onRemove={remove}
                      />
                    )}
                    {step === "delivery" && (
                      <Delivery
                        place={place}
                        onPlace={setPlace}
                        speed={speed}
                        onSpeed={setSpeed}
                      />
                    )}
                    {step === "payment" && (
                      <Payment
                        method={method}
                        onMethod={(next) => {
                          setMethod(next);
                          setDeclined(false);
                        }}
                        isRefused={isRefused}
                        isDeclined={isDeclined}
                        card={card}
                        onCard={setCard}
                        isChecked={isChecked}
                      />
                    )}
                  </ContentTransition>
                  <div style={summed}>
                    <Sum goods={goods} delivery={delivery}>
                      <FormSubmit>
                        {step === "payment"
                          ? \`\${money(total)}を支払う\`
                          : "次へ進む"}
                      </FormSubmit>
                    </Sum>
                  </div>
                </div>
              </Form>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

export function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}`,zh:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { EmptyState } from "./ui/empty-state";
import { Form, FormSubmit } from "./ui/form";
import { Fieldset, FieldsetLegend } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { Radio, RadioGroup } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { StateSign } from "./ui/state-sign";
import { StepTrack } from "./ui/step-track";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "牛津纺衬衫",
      note: "灰绿，尺码 M",
      price: 329!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "罗纹针织帽",
      note: "均码",
      price: 139!,
      count: 1,
    },
    {
      shape: "socks",
      name: "日常短袜",
      note: "尺码 M",
      price: 59!,
      count: 2,
    },
  ];
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "CNY", locale, short: true });
}

const sumOf = (goods: readonly Goods[]) =>
  goods.reduce(
    (sum, { price, count, soldOut }) => (soldOut ? sum : sum + price * count),
    0,
  );

const countOf = (goods: readonly Goods[]) =>
  goods.reduce((sum, { count, soldOut }) => (soldOut ? sum : sum + count), 0);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>购物车</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`移除 \${each.name}\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>已售罄</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`\${each.name} 的数量\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="CNY"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="购物车是空的"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            浏览服饰
          </Button>
        }
      />
    </Card>
  );
}

type Place = "home" | "office" | "pickup";

type Speed = "standard" | "express";

interface DeliveryProps {
  readonly place: Place;
  readonly onPlace: (place: Place) => void;
  readonly speed: Speed;
  readonly onSpeed: (speed: Speed) => void;
}

function Delivery({ place, onPlace, speed, onSpeed }: DeliveryProps) {
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>收货地址</FieldsetLegend>
        <RadioGroup aria-label="收货地址" value={place} onValueChange={onPlace}>
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description="上海市徐汇区清溪路 48 号 502 室，200031"
          >
            住宅
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description="上海市静安区南阳路 210 号 3 层，200040"
          >
            公司
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                静安门店（奉贤路 12 号）
                <br />1 月 2 日（周六）可取
              </>
            }
          >
            到店自提
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>预计送达</FieldsetLegend>
            <RadioGroup
              aria-label="预计送达"
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description="免费"
              >
                1 月 6 日（周三）
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(20)}
              >
                1 月 2 日（周六）
              </FormControlLabel>
            </RadioGroup>
          </Fieldset>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: "请检查卡号" }),
        ...(card.name.trim() === "" && { name: "请输入持卡人姓名" }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "请检查有效期",
        }),
        ...(card.code.length < 3 && { code: "请输入安全码" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>支付</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="银行卡支付未通过">
          本次未扣款。请尝试其他银行卡，或改用银行转账。
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="尾号 4242 的银行卡"
          note={isRefused ? "已拒绝" : "有效期至 2029 年 8 月"}
        />
        <PaymentMethod value="card" kind="card" name="使用其他银行卡">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="银行转账"
          note="到账后发货"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

interface SumProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly children: ReactNode;
}

function Sum({ goods, delivery, children }: SumProps) {
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [\`\${countOf(goods)} 件商品\`, money(sumOf(goods))],
          ["配送", delivery === 0 ? "免费" : money(delivery)],
        ]}
        total={money(sumOf(goods) + delivery)}
      />
      {children}
    </Card>
  );
}

interface ConfirmationProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly day: string;
  readonly place: string;
  readonly method: string;
}

function Confirmation({
  goods,
  delivery,
  day,
  place,
  method,
}: ConfirmationProps) {
  const money = useMoney();
  return (
    <Card>
      <div
        style={{
          ...column,
          gap: "var(--space-4)",
          alignItems: "center",
          paddingBlock: "var(--space-6)",
          textAlign: "center",
        }}
      >
        <StateSign tone="success" size={24} />
        <h2
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
          }}
        >
          感谢下单
        </h2>
      </div>
      <StepTrack
        label="订单进度"
        current="ordered"
        steps={[
          { id: "ordered", label: "已下单" },
          { id: "packed", label: "备货" },
          { id: "arrived", label: "收货", note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            "订单",
            <span
              key="order"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              MK-20418
              <CopyButton text="MK-20418" />
            </span>,
          ],
          ["收货地点", place],
          ["支付方式", method],
        ]}
      />
      <OrderSummary
        items={goods.map((each) => ({
          id: each.shape,
          name: each.count === 1 ? each.name : \`\${each.name} × \${each.count}\`,
          note: each.note,
          picture: <Garment shape={each.shape} />,
          amount: money(each.price * each.count),
        }))}
        parts={[["配送", delivery === 0 ? "免费" : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        继续选购
      </Button>
    </Card>
  );
}

const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "var(--space-8)",
} as const;

const asked = { flex: "1.6 1 340px", minWidth: 0 } as const;

const summed = {
  position: "sticky",
  top: "var(--sticky-top, 0px)",
  flex: "1 1 240px",
  minWidth: 0,
} as const;

const order = ["basket", "delivery", "payment", "done"] as const;

type Step = (typeof order)[number];

function CheckoutScreen() {
  const toast = useToast();
  const money = useMoney();
  const viewport = useRef<HTMLDivElement>(null);
  const [goods, setGoods] = useState(useGoods());
  const [step, setStep] = useState<Step>("basket");
  const [reached, setReached] = useState<Step>("basket");
  const [place, setPlace] = useState<Place>("home");
  const [speed, setSpeed] = useState<Speed>("standard");
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  const [isRefused, setRefused] = useState(false);
  const [isDeclined, setDeclined] = useState(false);
  const [isChecked, setChecked] = useState(false);

  const delivery = place !== "pickup" && speed === "express" ? 20 : 0;
  const total = sumOf(goods) + delivery;
  const go = (next: Step) => {
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
    viewport.current?.scrollTo({ top: 0 });
  };
  const remove = (gone: Goods) => {
    const place = goods.indexOf(gone);
    setGoods((now) => now.filter(({ shape }) => shape !== gone.shape));
    const id = toast.add({
      description: \`已移除 \${gone.name}\`,
      actionProps: {
        children: "撤销",
        onClick: () => {
          toast.close(id);
          setGoods((now) => now.toSpliced(place, 0, gone));
        },
      },
    });
  };
  // Stands for your server. It refuses the saved card and takes every other way to pay.
  const pay = async () => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1100);
    });
    const isPaid = method !== "saved";
    setRefused((now) => now || !isPaid);
    setDeclined(!isPaid);
    if (!isPaid) return false;
    window.setTimeout(() => go("done"), 900);
    return undefined;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const goOn = () => {
    if (step !== "payment") {
      go(step === "basket" ? "delivery" : "payment");
      return false;
    }
    if (method === "card" && isCardWrong) {
      setChecked(true);
      return false;
    }
    setDeclined(false);
    return pay();
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? "订单" : "结算"} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label="结算步骤"
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: "购物车" },
                  { id: "delivery", label: "配送" },
                  { id: "payment", label: "支付", failed: isDeclined },
                ]}
              />
            )}
            {goods.length === 0 ? (
              <EmptyBasket />
            ) : step === "done" ? (
              <Confirmation
                goods={goods}
                delivery={delivery}
                day={
                  place === "pickup" || speed === "express"
                    ? "1 月 2 日（周六）"
                    : "1 月 6 日（周三）"
                }
                place={
                  place === "home"
                    ? "住宅"
                    : place === "office"
                      ? "公司"
                      : "到店自提"
                }
                method={
                  method === "saved"
                    ? "尾号 4242 的银行卡"
                    : method === "card"
                      ? "使用其他银行卡"
                      : "银行转账"
                }
              />
            ) : (
              <Form onFormSubmit={goOn}>
                <div style={sideBySide}>
                  <ContentTransition value={step} style={asked}>
                    {step === "basket" && (
                      <Basket
                        goods={goods}
                        onCount={(shape, count) =>
                          setGoods((now) =>
                            now.map((each) =>
                              each.shape === shape ? { ...each, count } : each,
                            ),
                          )
                        }
                        onRemove={remove}
                      />
                    )}
                    {step === "delivery" && (
                      <Delivery
                        place={place}
                        onPlace={setPlace}
                        speed={speed}
                        onSpeed={setSpeed}
                      />
                    )}
                    {step === "payment" && (
                      <Payment
                        method={method}
                        onMethod={(next) => {
                          setMethod(next);
                          setDeclined(false);
                        }}
                        isRefused={isRefused}
                        isDeclined={isDeclined}
                        card={card}
                        onCard={setCard}
                        isChecked={isChecked}
                      />
                    )}
                  </ContentTransition>
                  <div style={summed}>
                    <Sum goods={goods} delivery={delivery}>
                      <FormSubmit>
                        {step === "payment" ? \`支付 \${money(total)}\` : "继续"}
                      </FormSubmit>
                    </Sum>
                  </div>
                </div>
              </Form>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

export function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}`,en:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { EmptyState } from "./ui/empty-state";
import { Form, FormSubmit } from "./ui/form";
import { Fieldset, FieldsetLegend } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { Radio, RadioGroup } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { StateSign } from "./ui/state-sign";
import { StepTrack } from "./ui/step-track";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "Oxford shirt",
      note: "Sage, size M",
      price: 58!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "Ribbed beanie",
      note: "One size",
      price: 28!,
      count: 1,
    },
    {
      shape: "socks",
      name: "Everyday socks",
      note: "Size M",
      price: 12!,
      count: 2,
    },
  ];
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "USD", locale, short: true });
}

const sumOf = (goods: readonly Goods[]) =>
  goods.reduce(
    (sum, { price, count, soldOut }) => (soldOut ? sum : sum + price * count),
    0,
  );

const countOf = (goods: readonly Goods[]) =>
  goods.reduce((sum, { count, soldOut }) => (soldOut ? sum : sum + count), 0);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Cart</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`Remove \${each.name}\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>Sold out</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`Quantity of \${each.name}\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="USD"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            Browse clothing
          </Button>
        }
      />
    </Card>
  );
}

type Place = "home" | "office" | "pickup";

type Speed = "standard" | "express";

interface DeliveryProps {
  readonly place: Place;
  readonly onPlace: (place: Place) => void;
  readonly speed: Speed;
  readonly onSpeed: (speed: Speed) => void;
}

function Delivery({ place, onPlace, speed, onSpeed }: DeliveryProps) {
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>Deliver to</FieldsetLegend>
        <RadioGroup
          aria-label="Deliver to"
          value={place}
          onValueChange={onPlace}
        >
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description="48 Alder Street, Apt 5, Portland, OR 97205"
          >
            Home
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description="210 Mill Road, Floor 3, Portland, OR 97214"
          >
            Office
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                12 Harbor Lane
                <br />
                Ready Sat, Jan 2
              </>
            }
          >
            Pick up in store
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>Arrives</FieldsetLegend>
            <RadioGroup
              aria-label="Arrives"
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description="Free"
              >
                Wed, Jan 6
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(9)}
              >
                Sat, Jan 2
              </FormControlLabel>
            </RadioGroup>
          </Fieldset>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: "Check the card number" }),
        ...(card.name.trim() === "" && { name: "Enter the name on the card" }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "Check the expiration date",
        }),
        ...(card.code.length < 3 && { code: "Enter the security code" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Payment</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="Your card was declined">
          You haven’t been charged. Try another card or pay by bank transfer.
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="Card ending in 4242"
          note={isRefused ? "Declined" : "Expires Aug 2029"}
        />
        <PaymentMethod value="card" kind="card" name="Another card">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="Bank transfer"
          note="Ships once payment clears"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

interface SumProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly children: ReactNode;
}

function Sum({ goods, delivery, children }: SumProps) {
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [
            countOf(goods) === 1
              ? \`\${countOf(goods)} item\`
              : \`\${countOf(goods)} items\`,
            money(sumOf(goods)),
          ],
          ["Delivery", delivery === 0 ? "Free" : money(delivery)],
        ]}
        total={money(sumOf(goods) + delivery)}
      />
      {children}
    </Card>
  );
}

interface ConfirmationProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly day: string;
  readonly place: string;
  readonly method: string;
}

function Confirmation({
  goods,
  delivery,
  day,
  place,
  method,
}: ConfirmationProps) {
  const money = useMoney();
  return (
    <Card>
      <div
        style={{
          ...column,
          gap: "var(--space-4)",
          alignItems: "center",
          paddingBlock: "var(--space-6)",
          textAlign: "center",
        }}
      >
        <StateSign tone="success" size={24} />
        <h2
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
          }}
        >
          Thank you for your order
        </h2>
      </div>
      <StepTrack
        label="Order progress"
        current="ordered"
        steps={[
          { id: "ordered", label: "Ordered" },
          { id: "packed", label: "Packed" },
          { id: "arrived", label: "Arrives", note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            "Order",
            <span
              key="order"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              MK-20418
              <CopyButton text="MK-20418" />
            </span>,
          ],
          ["Sent to", place],
          ["Paid with", method],
        ]}
      />
      <OrderSummary
        items={goods.map((each) => ({
          id: each.shape,
          name: each.count === 1 ? each.name : \`\${each.name} × \${each.count}\`,
          note: each.note,
          picture: <Garment shape={each.shape} />,
          amount: money(each.price * each.count),
        }))}
        parts={[["Delivery", delivery === 0 ? "Free" : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        Keep shopping
      </Button>
    </Card>
  );
}

const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "var(--space-8)",
} as const;

const asked = { flex: "1.6 1 340px", minWidth: 0 } as const;

const summed = {
  position: "sticky",
  top: "var(--sticky-top, 0px)",
  flex: "1 1 240px",
  minWidth: 0,
} as const;

const order = ["basket", "delivery", "payment", "done"] as const;

type Step = (typeof order)[number];

function CheckoutScreen() {
  const toast = useToast();
  const money = useMoney();
  const viewport = useRef<HTMLDivElement>(null);
  const [goods, setGoods] = useState(useGoods());
  const [step, setStep] = useState<Step>("basket");
  const [reached, setReached] = useState<Step>("basket");
  const [place, setPlace] = useState<Place>("home");
  const [speed, setSpeed] = useState<Speed>("standard");
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  const [isRefused, setRefused] = useState(false);
  const [isDeclined, setDeclined] = useState(false);
  const [isChecked, setChecked] = useState(false);

  const delivery = place !== "pickup" && speed === "express" ? 9 : 0;
  const total = sumOf(goods) + delivery;
  const go = (next: Step) => {
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
    viewport.current?.scrollTo({ top: 0 });
  };
  const remove = (gone: Goods) => {
    const place = goods.indexOf(gone);
    setGoods((now) => now.filter(({ shape }) => shape !== gone.shape));
    const id = toast.add({
      description: \`\${gone.name} removed\`,
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          setGoods((now) => now.toSpliced(place, 0, gone));
        },
      },
    });
  };
  // Stands for your server. It refuses the saved card and takes every other way to pay.
  const pay = async () => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1100);
    });
    const isPaid = method !== "saved";
    setRefused((now) => now || !isPaid);
    setDeclined(!isPaid);
    if (!isPaid) return false;
    window.setTimeout(() => go("done"), 900);
    return undefined;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const goOn = () => {
    if (step !== "payment") {
      go(step === "basket" ? "delivery" : "payment");
      return false;
    }
    if (method === "card" && isCardWrong) {
      setChecked(true);
      return false;
    }
    setDeclined(false);
    return pay();
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? "Order" : "Checkout"} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label="Checkout steps"
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: "Cart" },
                  { id: "delivery", label: "Delivery" },
                  { id: "payment", label: "Payment", failed: isDeclined },
                ]}
              />
            )}
            {goods.length === 0 ? (
              <EmptyBasket />
            ) : step === "done" ? (
              <Confirmation
                goods={goods}
                delivery={delivery}
                day={
                  place === "pickup" || speed === "express"
                    ? "Sat, Jan 2"
                    : "Wed, Jan 6"
                }
                place={
                  place === "home"
                    ? "Home"
                    : place === "office"
                      ? "Office"
                      : "Pick up in store"
                }
                method={
                  method === "saved"
                    ? "Card ending in 4242"
                    : method === "card"
                      ? "Another card"
                      : "Bank transfer"
                }
              />
            ) : (
              <Form onFormSubmit={goOn}>
                <div style={sideBySide}>
                  <ContentTransition value={step} style={asked}>
                    {step === "basket" && (
                      <Basket
                        goods={goods}
                        onCount={(shape, count) =>
                          setGoods((now) =>
                            now.map((each) =>
                              each.shape === shape ? { ...each, count } : each,
                            ),
                          )
                        }
                        onRemove={remove}
                      />
                    )}
                    {step === "delivery" && (
                      <Delivery
                        place={place}
                        onPlace={setPlace}
                        speed={speed}
                        onSpeed={setSpeed}
                      />
                    )}
                    {step === "payment" && (
                      <Payment
                        method={method}
                        onMethod={(next) => {
                          setMethod(next);
                          setDeclined(false);
                        }}
                        isRefused={isRefused}
                        isDeclined={isDeclined}
                        card={card}
                        onCard={setCard}
                        isChecked={isChecked}
                      />
                    )}
                  </ContentTransition>
                  <div style={summed}>
                    <Sum goods={goods} delivery={delivery}>
                      <FormSubmit>
                        {step === "payment"
                          ? \`Pay \${money(total)}\`
                          : "Continue"}
                      </FormSubmit>
                    </Sum>
                  </div>
                </div>
              </Form>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

export function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}`,key:`checkout.code.basket-to-confirmation`},needs:{parts:`badge.button.card.collapsible.content-transition.copy-button.empty-state.form.field.form-control-label.icon.list.metadata.money-format.notice.number-field.order-summary.page.page-header.payment-card-fields.payment-method.payment-number.price.radio-group.scroll-area.state-sign.step-track.toast.ui-text`.split(`.`),packages:[]},title:e.exampleCheckout,flush:!0,of:we}),(0,V.jsx)(M,{id:`checkout-states`,code:{ja:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { SegmentedControl } from "./ui/segmented-control";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "オックスシャツ",
      note: "セージ、サイズ M",
      price: 6800!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "リブニット帽",
      note: "ワンサイズ",
      price: 3200!,
      count: 1,
    },
    {
      shape: "socks",
      name: "コットン靴下",
      note: "サイズ M",
      price: 1200!,
      count: 2,
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>カート</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`\${each.name}を削除\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>売り切れ</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`\${each.name}の数量\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="JPY"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="カートは空です"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            商品を見る
          </Button>
        }
      />
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && {
          number: "カード番号を確認してください",
        }),
        ...(card.name.trim() === "" && {
          name: "カード名義を入力してください",
        }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "有効期限を確認してください",
        }),
        ...(card.code.length < 3 && {
          code: "セキュリティコードを入力してください",
        }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>お支払い</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="カードで決済できませんでした">
          請求は発生していません。別のカードをお試しいただくか、銀行振込をご利用ください。
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="下4桁 4242 のカード"
          note={isRefused ? "決済不可" : "有効期限 2029年8月"}
        />
        <PaymentMethod value="card" kind="card" name="別のカード">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="銀行振込"
          note="ご入金確認後に発送します"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

function ChangedBasket() {
  const [first, second, third] = useGoods();
  const [goods, setGoods] = useState<readonly Goods[]>([
    { ...first!, soldOut: true },
    { ...second!, before: 3800 },
    third!,
  ]);
  if (goods.length === 0) return <EmptyBasket />;
  return (
    <Basket
      goods={goods}
      onCount={(shape, count) =>
        setGoods((now) =>
          now.map((each) => (each.shape === shape ? { ...each, count } : each)),
        )
      }
      onRemove={({ shape }) =>
        setGoods((now) => now.filter((each) => each.shape !== shape))
      }
    />
  );
}

function DeclinedPayment() {
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  return (
    <Payment
      method={method}
      onMethod={setMethod}
      isRefused
      isDeclined={method === "saved"}
      card={card}
      onCard={setCard}
      isChecked={false}
    />
  );
}

export function CheckoutStates() {
  const [state, setState] = useState("changed");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="状態"
        options={[
          { value: "empty", label: "空" },
          { value: "changed", label: "変更あり" },
          { value: "declined", label: "決済不可" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition
        value={state}
        style={{ width: 440, maxWidth: "100%", minHeight: 420 }}
      >
        {state === "empty" && <EmptyBasket />}
        {state === "changed" && <ChangedBasket />}
        {state === "declined" && <DeclinedPayment />}
      </ContentTransition>
    </div>
  );
}`,zh:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { SegmentedControl } from "./ui/segmented-control";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "牛津纺衬衫",
      note: "灰绿，尺码 M",
      price: 329!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "罗纹针织帽",
      note: "均码",
      price: 139!,
      count: 1,
    },
    {
      shape: "socks",
      name: "日常短袜",
      note: "尺码 M",
      price: 59!,
      count: 2,
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>购物车</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`移除 \${each.name}\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>已售罄</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`\${each.name} 的数量\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="CNY"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="购物车是空的"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            浏览服饰
          </Button>
        }
      />
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: "请检查卡号" }),
        ...(card.name.trim() === "" && { name: "请输入持卡人姓名" }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "请检查有效期",
        }),
        ...(card.code.length < 3 && { code: "请输入安全码" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>支付</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="银行卡支付未通过">
          本次未扣款。请尝试其他银行卡，或改用银行转账。
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="尾号 4242 的银行卡"
          note={isRefused ? "已拒绝" : "有效期至 2029 年 8 月"}
        />
        <PaymentMethod value="card" kind="card" name="使用其他银行卡">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="银行转账"
          note="到账后发货"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

function ChangedBasket() {
  const [first, second, third] = useGoods();
  const [goods, setGoods] = useState<readonly Goods[]>([
    { ...first!, soldOut: true },
    { ...second!, before: 169 },
    third!,
  ]);
  if (goods.length === 0) return <EmptyBasket />;
  return (
    <Basket
      goods={goods}
      onCount={(shape, count) =>
        setGoods((now) =>
          now.map((each) => (each.shape === shape ? { ...each, count } : each)),
        )
      }
      onRemove={({ shape }) =>
        setGoods((now) => now.filter((each) => each.shape !== shape))
      }
    />
  );
}

function DeclinedPayment() {
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  return (
    <Payment
      method={method}
      onMethod={setMethod}
      isRefused
      isDeclined={method === "saved"}
      card={card}
      onCard={setCard}
      isChecked={false}
    />
  );
}

export function CheckoutStates() {
  const [state, setState] = useState("changed");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="状态"
        options={[
          { value: "empty", label: "为空" },
          { value: "changed", label: "有变动" },
          { value: "declined", label: "已拒绝" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition
        value={state}
        style={{ width: 440, maxWidth: "100%", minHeight: 420 }}
      >
        {state === "empty" && <EmptyBasket />}
        {state === "changed" && <ChangedBasket />}
        {state === "declined" && <DeclinedPayment />}
      </ContentTransition>
    </div>
  );
}`,en:`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { SegmentedControl } from "./ui/segmented-control";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "Oxford shirt",
      note: "Sage, size M",
      price: 58!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "Ribbed beanie",
      note: "One size",
      price: 28!,
      count: 1,
    },
    {
      shape: "socks",
      name: "Everyday socks",
      note: "Size M",
      price: 12!,
      count: 2,
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Cart</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={\`Remove \${each.name}\`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>Sold out</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`Quantity of \${each.name}\`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="USD"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            Browse clothing
          </Button>
        }
      />
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: "Check the card number" }),
        ...(card.name.trim() === "" && { name: "Enter the name on the card" }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "Check the expiration date",
        }),
        ...(card.code.length < 3 && { code: "Enter the security code" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Payment</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="Your card was declined">
          You haven’t been charged. Try another card or pay by bank transfer.
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="Card ending in 4242"
          note={isRefused ? "Declined" : "Expires Aug 2029"}
        />
        <PaymentMethod value="card" kind="card" name="Another card">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="Bank transfer"
          note="Ships once payment clears"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

function ChangedBasket() {
  const [first, second, third] = useGoods();
  const [goods, setGoods] = useState<readonly Goods[]>([
    { ...first!, soldOut: true },
    { ...second!, before: 34 },
    third!,
  ]);
  if (goods.length === 0) return <EmptyBasket />;
  return (
    <Basket
      goods={goods}
      onCount={(shape, count) =>
        setGoods((now) =>
          now.map((each) => (each.shape === shape ? { ...each, count } : each)),
        )
      }
      onRemove={({ shape }) =>
        setGoods((now) => now.filter((each) => each.shape !== shape))
      }
    />
  );
}

function DeclinedPayment() {
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  return (
    <Payment
      method={method}
      onMethod={setMethod}
      isRefused
      isDeclined={method === "saved"}
      card={card}
      onCard={setCard}
      isChecked={false}
    />
  );
}

export function CheckoutStates() {
  const [state, setState] = useState("changed");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="State"
        options={[
          { value: "empty", label: "Empty" },
          { value: "changed", label: "Changed" },
          { value: "declined", label: "Declined" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition
        value={state}
        style={{ width: 440, maxWidth: "100%", minHeight: 420 }}
      >
        {state === "empty" && <EmptyBasket />}
        {state === "changed" && <ChangedBasket />}
        {state === "declined" && <DeclinedPayment />}
      </ContentTransition>
    </div>
  );
}`,key:`checkout.code.checkout-states`},needs:{parts:[`badge`,`button`,`card`,`content-transition`,`empty-state`,`icon`,`list`,`notice`,`number-field`,`payment-card-fields`,`payment-method`,`payment-number`,`price`,`segmented-control`],packages:[]},title:e.exampleStates,ground:`desk`,of:De})]})}export{Oe as default,he as meta,H as texts};
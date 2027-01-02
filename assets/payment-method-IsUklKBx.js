import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$t as t,Cn as n,Cr as r,D as i,Dr as a,E as o,Ji as s,Ld as c,Mu as l,Sn as u,Vr as ee,Wl as d,Wr as f,Yi as p,an as m,ao as h,b as g,ed as _,io as te,jl as v,ju as y,od as ne,qr as b,v as x,wn as S,x as C,xr as w,y as T,ya as re}from"./index-glnm_Mig.js";import{t as ie}from"./payment-card-m0dhlGem.js";import{t as ae}from"./id-card-BX6O4BRU.js";import{t as oe}from"./smartphone-DnUYu-hD.js";import{t as se}from"./ticket-check-99jjAHQA.js";import{n as ce,r as le}from"./payment-card-fields-eu4beCPn.js";import{t as ue}from"./scan-code-BBAq7QyH.js";import{t as de}from"./payment-icons-DB8O1fox.js";import{a as fe,c as E,d as pe,i as me,l as D,n as he,o as O,r as k,s as ge,t as A,u as _e}from"./payment-marks-C5sg-xTx.js";import{a as j,c as M,d as N,f as P,g as F,h as I,i as L,l as R,m as z,n as B,o as V,p as H,r as U,s as ve,t as ye,u as W}from"./payment-marks-japan-B8-gk6-V.js";import{t as G}from"./payment-mark-DaBfRdQ5.js";import{i as be,n as K,r as xe,t as q}from"./payment-method-jLxZLhDh.js";import{i as Se,n as Ce,r as we,t as Te}from"./point-marks-DM17stHl.js";var J=e(c(),1),Y=y(),Ee={ja:{code:`支払い用QRコード`,left:`残り`,over:`コードの期限が切れました`,renew:`新しいコードを取得`},zh:{code:`付款二维码`,left:`剩余时间`,over:`二维码已过期`,renew:`刷新二维码`},"zh-Hant":{code:`付款 QR Code`,left:`剩餘時間`,over:`付款碼已過期`,renew:`取得新付款碼`},ko:{code:`결제용 QR 코드`,left:`남은 시간`,over:`만료된 코드입니다`,renew:`코드 다시 받기`},fr:{code:`QR code de paiement`,left:`Expire dans`,over:`Ce code a expiré`,renew:`Nouveau code`},en:{code:`QR code for payment`,left:`Expires in`,over:`This code has expired`,renew:`Get a new code`}};function X({value:e,since:n,until:r,onRenew:i,label:o,leftLabel:s,overLabel:c,renewLabel:u,className:ee,children:f,...p}){let g=h(Ee,{code:o,left:s,over:c,renew:u}),_=te(),y=t(1e3),b=Math.max(0,r-y),x=b<=0,{region:S,announce:C}=a(),w=(0,J.useRef)(x);return(0,J.useEffect)(()=>{x&&!w.current&&C(g.over),w.current=x},[x,C,g.over]),(0,Y.jsxs)(`div`,{...p,className:l(`ui-payment-code`,ee),"data-over":x||void 0,children:[(0,Y.jsxs)(`div`,{className:`ui-payment-code__plate ui-lined`,children:[(0,Y.jsx)(ue,{format:`qr`,value:e,label:g.code,className:`ui-payment-code__drawing`}),(0,Y.jsx)(`span`,{className:`ui-payment-code__renew`,inert:!x,children:i!==void 0&&(0,Y.jsx)(d,{tone:`primary`,size:`small`,leading:(0,Y.jsx)(v,{icon:ne,size:14}),onClick:i,children:g.renew})})]}),(0,Y.jsxs)(`div`,{className:`ui-payment-code__side`,children:[f,(0,Y.jsx)(`p`,{className:`ui-payment-code__time`,role:`timer`,children:x?g.over:(0,Y.jsxs)(Y.Fragment,{children:[g.left,` `,(0,Y.jsx)(`strong`,{className:`ui-tabular`,children:m(b,_)})]})}),(0,Y.jsx)(`span`,{className:`ui-payment-code__track`,"aria-hidden":!0,children:(0,Y.jsx)(`span`,{style:{translate:`${(b/Math.max(1,r-n)-1)*100}% 0`}})})]}),S]})}var De={compact:{width:48,shapes:[{paint:`#5433eb`,d:`M6 15c0-4.97 4.03-9 9-9h18c4.97 0 9 4.03 9 9v18c0 4.97-4.03 9-9 9H15c-4.97 0-9-4.03-9-9z`},{paint:`#fff`,d:`M12.57 23.42c-1.2-.26-1.74-.36-1.74-.83q0-.65 1.1-.65.94 0 1.44.83.05.06.12.03l1.36-.69q.08-.04.04-.13c-.56-.97-1.6-1.5-2.97-1.5-1.8 0-2.92.88-2.92 2.29 0 1.5 1.36 1.87 2.57 2.13 1.2.27 1.74.37 1.74.83q0 .7-1.17.69-1.1 0-1.59-.98-.04-.07-.13-.04l-1.35.67q-.08.04-.04.13c.54 1.08 1.64 1.69 3.11 1.69 1.87 0 3-.87 3-2.33 0-1.45-1.36-1.87-2.57-2.13zm7.27-2.95c-.77 0-1.45.27-1.93.76q-.08.03-.09-.03v-3.1q0-.1-.1-.1h-1.69q-.09 0-.1.1v9.62q.01.09.1.1h1.7q.09-.01.1-.1V23.5c0-.82.62-1.44 1.46-1.44s1.45.6 1.45 1.44v4.22q.01.09.1.1h1.7q.09-.01.1-.1V23.5c0-1.78-1.17-3.03-2.8-3.03m6.24-.27c-.93 0-1.79.28-2.4.69q-.08.04-.04.12l.75 1.28q.05.07.13.04.71-.44 1.56-.43c1.48 0 2.57 1.04 2.57 2.43 0 1.17-.87 2.04-1.98 2.04-.9 0-1.52-.52-1.52-1.26 0-.42.18-.77.65-1.02q.07-.04.03-.13l-.7-1.2q-.04-.05-.12-.04c-.94.35-1.6 1.2-1.6 2.33 0 1.72 1.36 3 3.26 3 2.22 0 3.82-1.54 3.82-3.75 0-2.37-1.86-4.1-4.41-4.1m9.38.26c-.86 0-1.63.31-2.19.87q-.06.04-.08-.03v-.67q0-.1-.1-.1h-1.65q-.09 0-.1.1v9.6q.01.1.1.1h1.7q.09 0 .1-.1v-3.15q.02-.07.08-.03c.55.52 1.3.82 2.14.82 1.99 0 3.54-1.61 3.54-3.7 0-2.1-1.55-3.71-3.54-3.71m-.32 5.78c-1.14 0-2-.9-2-2.09 0-1.2.86-2.1 2-2.1 1.13 0 1.99.9 1.99 2.1s-.85 2.1-2 2.1z`}],mono:[{d:`M6 15c0-4.97 4.03-9 9-9h18c4.97 0 9 4.03 9 9v18c0 4.97-4.03 9-9 9H15c-4.97 0-9-4.03-9-9zm6.57 8.42c-1.2-.26-1.74-.36-1.74-.83q0-.65 1.1-.65.94 0 1.44.83.05.06.12.03l1.36-.69q.08-.04.04-.13c-.56-.97-1.6-1.5-2.97-1.5-1.8 0-2.92.88-2.92 2.29 0 1.5 1.36 1.87 2.57 2.13 1.2.27 1.74.37 1.74.83q0 .7-1.17.69-1.1 0-1.59-.98-.04-.07-.13-.04l-1.35.67q-.08.04-.04.13c.54 1.08 1.64 1.69 3.11 1.69 1.87 0 3-.87 3-2.33 0-1.45-1.36-1.87-2.57-2.13zm7.27-2.95c-.77 0-1.45.27-1.93.76q-.08.03-.09-.03v-3.1q0-.1-.1-.1h-1.69q-.09 0-.1.1v9.62q.01.09.1.1h1.7q.09-.01.1-.1V23.5c0-.82.62-1.44 1.46-1.44s1.45.6 1.45 1.44v4.22q.01.09.1.1h1.7q.09-.01.1-.1V23.5c0-1.78-1.17-3.03-2.8-3.03m6.24-.27c-.93 0-1.79.28-2.4.69q-.08.04-.04.12l.75 1.28q.05.07.13.04.71-.44 1.56-.43c1.48 0 2.57 1.04 2.57 2.43 0 1.17-.87 2.04-1.98 2.04-.9 0-1.52-.52-1.52-1.26 0-.42.18-.77.65-1.02q.07-.04.03-.13l-.7-1.2q-.04-.05-.12-.04c-.94.35-1.6 1.2-1.6 2.33 0 1.72 1.36 3 3.26 3 2.22 0 3.82-1.54 3.82-3.75 0-2.37-1.86-4.1-4.41-4.1m9.38.26c-.86 0-1.63.31-2.19.87q-.06.04-.08-.03v-.67q0-.1-.1-.1h-1.65q-.09 0-.1.1v9.6q.01.1.1.1h1.7q.09 0 .1-.1v-3.15q.02-.07.08-.03c.55.52 1.3.82 2.14.82 1.99 0 3.54-1.61 3.54-3.7 0-2.1-1.55-3.71-3.54-3.71m-.32 5.78c-1.14 0-2-.9-2-2.09 0-1.2.86-2.1 2-2.1 1.13 0 1.99.9 1.99 2.1s-.85 2.1-2 2.1`}]},full:{width:56.5,shapes:[{paint:`#5a31f4`,d:`M51.35 7.5c1.6 0 2.9 1.35 2.9 3v27c0 1.65-1.3 3-2.9 3H4.9c-1.6 0-2.9-1.35-2.9-3v-27c0-1.65 1.3-3 2.9-3z`},{paint:`#fff`,d:`M14.86 23.13c-1.4-.3-2.03-.43-2.03-.97q0-.77 1.27-.77 1.1 0 1.68.97.06.08.15.04l1.57-.8q.05-.02.06-.07l-.01-.09c-.66-1.14-1.86-1.76-3.45-1.76-2.1 0-3.4 1.03-3.4 2.69 0 1.75 1.59 2.2 3 2.5 1.4.3 2.02.42 2.02.97q0 .8-1.37.8-1.26-.02-1.84-1.14-.06-.1-.15-.05l-1.57.78q-.09.06-.05.15c.63 1.27 1.9 1.98 3.61 1.98 2.18 0 3.5-1.02 3.5-2.72s-1.6-2.2-3-2.5zm8.44-3.45c-.9 0-1.68.31-2.25.88q-.03.03-.06.02-.03-.02-.04-.06V16.9q0-.05-.03-.08t-.08-.03h-1.97q-.05 0-.08.03-.03.04-.03.08v11.27q0 .05.03.08t.08.03h1.97q.05 0 .08-.03t.03-.08v-4.94c0-.96.73-1.69 1.7-1.69.98 0 1.7.72 1.7 1.69v4.94q0 .05.02.08.04.03.08.03h1.97q.05 0 .08-.03t.04-.08v-4.94c0-2.08-1.35-3.54-3.24-3.54zm7.24-.33c-1.07 0-2.08.33-2.8.81q-.07.06-.03.15l.87 1.5q.02.03.06.05l.09-.01c.54-.33 1.17-.5 1.8-.5 1.73 0 3 1.22 3 2.84 0 1.38-1.02 2.4-2.3 2.4-1.05 0-1.77-.62-1.77-1.48 0-.5.2-.9.75-1.2q.05 0 .06-.06t-.02-.09l-.81-1.4q-.05-.08-.14-.05c-1.1.41-1.87 1.4-1.87 2.73 0 2 1.59 3.5 3.8 3.5 2.58 0 4.43-1.8 4.43-4.39 0-2.77-2.15-4.8-5.12-4.8m10.89.3c-1 0-1.89.38-2.54 1.03-.03.04-.1.01-.1-.04v-.78q0-.05-.02-.08-.04-.03-.08-.03h-1.92q-.05 0-.08.03-.04.03-.03.08V31.1q0 .05.03.08t.08.03h1.97q.04 0 .08-.03.03-.03.03-.08v-3.69c0-.05.06-.07.1-.04.67.63 1.56.97 2.48.96 2.31 0 4.11-1.89 4.11-4.34s-1.8-4.34-4.11-4.34m-.37 6.79c-1.32 0-2.32-1.06-2.32-2.46s1-2.45 2.32-2.45 2.3 1.04 2.3 2.45-.97 2.46-2.3 2.46z`}],mono:[{d:`M51.35 7.5c1.6 0 2.9 1.35 2.9 3v27c0 1.65-1.3 3-2.9 3H4.9c-1.6 0-2.9-1.35-2.9-3v-27c0-1.65 1.3-3 2.9-3zm-36.5 15.63c-1.4-.3-2.01-.43-2.01-.97q0-.77 1.26-.77 1.1 0 1.68.97.06.08.15.04l1.57-.8q.05-.02.06-.07l-.01-.09c-.66-1.14-1.86-1.76-3.45-1.76-2.1 0-3.4 1.03-3.4 2.69 0 1.75 1.59 2.2 3 2.5 1.4.3 2.02.42 2.02.97q0 .8-1.37.8-1.26-.02-1.84-1.14-.06-.1-.15-.05l-1.57.78q-.09.06-.05.15c.63 1.27 1.9 1.98 3.61 1.98 2.18 0 3.5-1.02 3.5-2.72s-1.6-2.2-3-2.5zm8.45-3.45c-.9 0-1.68.31-2.25.88q-.03.03-.06.02-.03-.02-.04-.06V16.9q0-.05-.03-.08t-.08-.03h-1.97q-.05 0-.08.03-.03.04-.03.08v11.27q0 .05.03.08t.08.03h1.97q.05 0 .08-.03t.03-.08v-4.94c0-.96.73-1.69 1.7-1.69.98 0 1.7.72 1.7 1.69v4.94q0 .05.02.08.04.03.08.03h1.97q.05 0 .08-.03t.04-.08v-4.94c0-2.08-1.35-3.54-3.24-3.54m7.24-.33c-1.07 0-2.08.33-2.8.81q-.07.06-.03.15l.87 1.5q.02.03.06.05l.09-.01c.54-.33 1.17-.5 1.8-.5 1.73 0 3 1.22 3 2.84 0 1.38-1.02 2.4-2.3 2.4-1.05 0-1.77-.62-1.77-1.48 0-.5.2-.9.75-1.2q.05 0 .06-.06t-.02-.09l-.81-1.4q-.05-.08-.14-.05c-1.1.41-1.87 1.4-1.87 2.73 0 2 1.59 3.5 3.8 3.5 2.58 0 4.43-1.8 4.43-4.39 0-2.77-2.15-4.8-5.12-4.8m10.89.3c-1 0-1.89.38-2.54 1.03-.03.04-.1.01-.1-.04v-.78q0-.05-.02-.08-.04-.03-.08-.03h-1.92q-.05 0-.08.03-.04.03-.03.08V31.1q0 .05.03.08t.08.03h1.97q.04 0 .08-.03.03-.03.03-.08v-3.69c0-.05.06-.07.1-.04.67.63 1.56.97 2.48.96 2.31 0 4.11-1.89 4.11-4.34s-1.8-4.34-4.11-4.34m-.37 6.79c-1.32 0-2.32-1.06-2.32-2.46s1-2.45 2.32-2.45 2.3 1.04 2.3 2.45-.97 2.46-2.3 2.46`}]}},Oe=e=>(0,Y.jsx)(G,{...e,of:De}),ke={compact:{width:48,shapes:[{paint:`#008cff`,d:`M38.24 7.73 27.9 9.83c.6 1.42 1.05 3.07 1.05 5.55 0 4.5-3.15 11.1-5.77 15.3l-2.78-22.2L9 9.6l5.25 31.13H27.3c5.78-7.5 12.75-18.23 12.75-26.4 0-2.55-.6-4.58-1.8-6.6`}]},full:{width:130,shapes:[{paint:`#008cff`,d:`M15.36 13.74c.44.98.77 2.18.77 3.93 0 3.16-2.24 7.85-4.1 10.85l-1.96-15.76-8.07.76 3.7 22.15h9.23c4.09-5.35 9.05-12.93 9.05-18.76 0-1.8-.38-3.28-1.25-4.7zm29.57 4.8c0-3.6-2.62-6.22-7.26-6.22-8.45 0-12.54 7.31-12.54 14.24 0 5.3 2.5 9.55 9.6 9.55 2.78 0 5.62-.6 7.47-1.48l.98-6.65c-2.62 1.36-4.63 1.85-6.7 1.85-1.97 0-3.39-1.03-3.39-3.65 4.31-.06 11.84-1.8 11.84-7.64m-11.68 3.44c.22-2.57 2.13-4.37 3.66-4.37.87 0 1.58.5 1.58 1.53 0 2.18-3.76 2.84-5.24 2.84m29.62-9.66c-3 0-5.12 1.15-6.76 2.24L56 12.71h-6.87l-3.6 22.96h7.9L56 19.57c.7-.37 1.7-.81 2.73-.81.76 0 1.42.22 1.42 1.25 0 .44-.11 1.2-.17 1.59l-2.23 14.07h7.85L68 20.29c.16-.82.27-2.02.27-2.9 0-3.05-1.42-5.07-5.4-5.07m36.11 0c-2.89 0-5.07.88-7.3 2.51-.83-1.47-2.46-2.5-4.97-2.62-2.84 0-4.96 1.15-6.55 2.3l-.21-1.91h-6.77l-3.6 22.96h7.91L80 19.46c.7-.37 1.7-.8 2.73-.8.76 0 1.42.26 1.42 1.4 0 .28-.06.77-.11 1.15l-2.24 14.4h7.85l2.51-16.09c.71-.38 1.7-.81 2.68-.81.76 0 1.41.27 1.41 1.41 0 .28-.05.77-.1 1.15l-2.24 14.4h7.85l2.4-15.33c.17-.82.28-2.02.28-2.89 0-3.05-1.42-5.13-5.46-5.13m20.18 0c-8.83 0-12.65 6.77-12.65 14.02 0 5.51 2.18 9.87 8.89 9.87 9.05 0 12.82-7.41 12.82-14.56 0-5.4-2.4-9.33-9.06-9.33m-2.67 17.73c-1.36 0-1.96-1.3-1.96-3.44 0-2.78.65-8.29 3.76-8.29 1.42 0 1.86 1.31 1.86 3.17 0 2.83-.71 8.62-3.66 8.56`}]}},Ae=e=>(0,Y.jsx)(G,{...e,of:ke}),je={compact:{width:48,shapes:[{paint:`#fff`,d:`M24.77 18.29q-1.43 0-2.19.53c-.5.33-.71.7-.71 1.23 0 .42.14.64.68.95.58.32 1.52.6 3 .93 1.92.41 3.4 1.05 4.34 1.91.97.88 1.46 2.08 1.46 3.47 0 1.74-.75 3.33-2 4.43q-1.9 1.66-5 1.94l-.36 1.72c-.05.15-.16.34-.27.43-.12.1-.32.16-.48.17h-3.26c-.21-.02-.48-.14-.6-.29s-.17-.43-.14-.65l.44-1.88c-2-.65-3.6-1.75-4.64-3.23-.09-.16-.15-.4-.12-.55s.16-.37.29-.49l2.27-1.77c.17-.1.41-.17.59-.15s.38.17.5.32c1.15 1.62 2.86 2.52 5 2.52q1.45 0 2.32-.6c.57-.38.86-.82.86-1.43 0-.47-.1-.7-.54-.97-.47-.3-1.23-.54-2.49-.8q-3.34-.7-4.87-2.03c-1.04-.9-1.53-2.12-1.53-3.52 0-1.61.71-3.1 1.9-4.16 1.18-1.04 2.76-1.67 4.65-1.87l.38-1.78c.04-.16.15-.35.26-.44s.33-.16.49-.17h3.2c.22.02.48.14.6.28s.18.43.15.65l-.42 1.97q2.42.83 3.77 2.6c.1.16.17.4.14.56s-.14.37-.27.5l-2.08 1.7c-.15.1-.4.18-.57.16s-.38-.15-.51-.28c-1-1.26-2.52-1.91-4.24-1.91`,isUnder:!0},{paint:`#00e013`,d:`M18.55 6.02h10.9c3.62 0 5.4 0 7.37.62 2.13.77 3.8 2.45 4.58 4.58.61 1.94.61 3.74.61 7.36v10.88c0 3.6 0 5.41-.61 7.36-.77 2.13-2.45 3.8-4.58 4.58-1.94.62-3.75.62-7.36.62h-10.9c-3.61 0-5.42 0-7.36-.62-2.13-.77-3.81-2.45-4.58-4.58-.6-1.94-.6-3.73-.6-7.36v-10.9c0-3.6 0-5.41.61-7.36.77-2.13 2.45-3.8 4.58-4.58 1.93-.6 3.74-.6 7.35-.6zm2.97 14.03c0-1.25 1.24-2.11 3.25-2.11 1.8 0 3.46.73 4.51 2.04.15.18.41.21.6.06l2.07-1.7c.17-.14.2-.39.07-.57-.85-1.14-2.22-2.06-3.9-2.58l.5-2.28c.05-.26-.15-.5-.41-.5H25c-.2 0-.37.14-.41.33l-.43 2.03c-3.9.3-6.5 2.63-6.5 5.71 0 2.66 1.74 4.28 6.13 5.2 2.55.55 3.3 1.03 3.3 2.12 0 1.4-1.51 2.38-3.52 2.38-2.22 0-4.07-1-5.28-2.67-.14-.2-.4-.24-.6-.1l-2.27 1.78c-.17.13-.21.38-.09.56.99 1.43 2.67 2.6 4.77 3.19l-.52 2.2c-.06.26.13.51.4.51h3.26c.2 0 .36-.13.4-.33l.42-1.97c4.23-.26 6.94-2.71 6.94-6.04 0-2.66-1.74-4.23-5.53-5.04-2.98-.65-3.95-1.2-3.95-2.22`}]},full:{width:178,sign:{scale:.8611,x:-3.1812,y:3.3176},shapes:[{paint:`light-dark(#000, #d3d3d3)`,d:`M49.3 29.43c1.65 0 2.87-.94 3.4-2.52.07-.19.27-.3.46-.23l2.1.71c.2.07.3.28.23.47-.98 2.59-3.13 4.2-6.19 4.2-4.19 0-7.23-3.31-7.23-8.04s3.04-8.05 7.23-8.05c3.06 0 5.2 1.61 6.19 4.2.07.2-.03.4-.22.47l-2.11.71c-.2.07-.4-.04-.46-.23-.53-1.57-1.75-2.52-3.4-2.52-2.48 0-4.23 2.14-4.23 5.42s1.75 5.41 4.23 5.41m14.3-2.93-2.36.49c-1.05.21-1.83.55-1.83 1.52 0 .84.62 1.32 1.57 1.32 1.34 0 2.61-.71 2.61-2.05zm-6.99 2.15c0-2.23 1.73-3.19 3.98-3.62l3-.6v-.18c0-1.04-.53-1.68-1.86-1.68-1.07 0-1.68.44-2 1.3-.05.17-.23.27-.4.23l-1.97-.4c-.21-.05-.34-.28-.26-.49.66-1.72 2.3-3.03 4.74-3.03 2.82 0 4.52 1.31 4.52 3.96v4.8q-.02.74.62.75c.19 0 .34.16.34.36v1.46c0 .18-.14.34-.32.35-1.71.17-2.7-.22-3.12-1.11-.73.8-1.9 1.27-3.4 1.27-2.2 0-3.87-1.34-3.87-3.37m13.19-.37c.15-.13.38-.12.51.04.76.91 1.98 1.5 3.16 1.5 1.07 0 2.02-.38 2.02-1.3s-.9-1.03-2.72-1.4-3.88-.83-3.88-3.28c0-2.14 1.88-3.66 4.57-3.66 1.86 0 3.53.73 4.46 1.8.12.14.12.35-.02.49l-1.24 1.24c-.15.14-.39.14-.52-.01-.7-.82-1.7-1.27-2.8-1.27-1.01 0-1.68.44-1.68 1.14 0 .78.8.93 2.22 1.22 1.97.41 4.38.85 4.38 3.45 0 2.35-2.17 3.83-4.83 3.83-1.96 0-3.97-.71-5.07-2.03-.12-.15-.1-.36.04-.49zm10.27-12.07h2.11c.2 0 .36.16.36.35v5.03c.64-.75 1.68-1.41 3.14-1.41 2.4 0 3.84 1.64 3.84 4.1v7.19c0 .2-.16.36-.35.36h-2.12c-.2 0-.35-.16-.35-.36V25.1c0-1.34-.55-2.31-1.92-2.31-1.12 0-2.24.81-2.24 2.38v6.3c0 .2-.16.36-.36.36h-2.1c-.2 0-.37-.16-.37-.36v-14.9c0-.2.16-.36.36-.36m19.71 9.58h4.67l-2.35-6.27zm4.16-9.35 5.61 14.9c.09.24-.08.49-.33.49h-2.26q-.25-.02-.34-.24l-1.2-3.22h-6.6l-1.2 3.22q-.09.23-.33.24h-2.2c-.25 0-.43-.25-.34-.49l5.6-14.9q.11-.22.34-.23h2.91q.24.01.34.23m9.74 10.01c0 2.03 1.15 3.17 2.69 3.17 1.8 0 2.77-1.43 2.77-3.5s-.97-3.5-2.77-3.5c-1.54 0-2.69 1.12-2.69 3.18zm.07 4.2v4.71c0 .2-.16.36-.36.36h-2.11c-.2 0-.36-.16-.36-.36v-14.6c0-.2.16-.37.36-.37h2.1c.2 0 .37.16.37.36v.84c.7-.84 1.78-1.41 3.24-1.41 3.17 0 5 2.7 5 5.94s-1.83 5.95-5 5.95c-1.46 0-2.55-.58-3.24-1.43m12.5-4.2c0 2.03 1.15 3.17 2.68 3.17 1.8 0 2.77-1.43 2.77-3.5s-.96-3.5-2.77-3.5c-1.53 0-2.69 1.12-2.69 3.18zm.06 4.2v4.71c0 .2-.16.36-.36.36h-2.11c-.2 0-.36-.16-.36-.36v-14.6c0-.2.16-.37.36-.37h2.11c.2 0 .36.16.36.36v.84c.7-.84 1.78-1.41 3.24-1.41 3.18 0 5 2.7 5 5.94s-1.82 5.95-5 5.95c-1.46 0-2.55-.58-3.24-1.43m21.09-7.28c1.94 0 2.95-.84 2.95-2.3 0-1.48-1.01-2.3-2.95-2.3h-3.17v4.6zm-3.52 8.46h-2.28c-.2 0-.36-.16-.36-.36v-14.9c0-.2.16-.36.36-.36h5.96c3.54 0 5.75 1.66 5.75 4.86 0 3.16-2.21 4.86-5.75 4.86h-3.33v5.54c0 .2-.16.36-.35.36m16.95-5.33-2.35.49c-1.05.21-1.84.55-1.84 1.52 0 .84.62 1.32 1.58 1.32 1.34 0 2.61-.71 2.61-2.05zm-6.98 2.15c0-2.23 1.73-3.19 3.98-3.62l3-.6v-.18c0-1.04-.53-1.68-1.86-1.68-1.07 0-1.68.44-2 1.3-.06.17-.23.27-.4.23l-1.97-.4c-.22-.05-.34-.28-.26-.49.66-1.72 2.3-3.03 4.74-3.03 2.82 0 4.52 1.31 4.52 3.96v4.8c0 .5.17.73.62.75.19.01.34.16.34.36v1.46c0 .18-.14.34-.32.35-1.71.17-2.7-.22-3.12-1.11-.73.8-1.9 1.27-3.4 1.27-2.2 0-3.87-1.34-3.87-3.37m13.43 7.17c-.38 0-.6-.01-.8-.03-.19-.02-.33-.17-.33-.36v-1.61c0-.21.18-.38.39-.36l.48.02c.84 0 1.26-.23 1.61-1.1l.4-.99-3.95-10.51c-.09-.24.09-.49.34-.49h2.17c.16 0 .3.1.34.25l2.62 7.52 2.55-7.52c.04-.15.18-.25.33-.25h2.11c.25 0 .43.25.34.49l-4.43 11.8c-.7 1.89-1.72 3.14-4.17 3.14`}]}},Me=e=>(0,Y.jsx)(G,{...e,of:je}),Ne={compact:{width:48,shapes:[{paint:`light-dark(#0b051d, #ffa8cd)`,d:`M6 21.49c0-7.3 0-10.95 2.27-13.22S14.19 6 21.49 6h5.02c7.3 0 10.95 0 13.22 2.27S42 14.19 42 21.49v5.02c0 7.3 0 10.95-2.27 13.22S33.81 42 26.51 42H21.5c-7.3 0-10.95 0-13.22-2.27S6 33.81 6 26.51z`},{paint:`light-dark(#f9f8f5, #0b051d)`,d:`M32.58 12.5H27.6c0 4.1-2.51 7.79-6.33 10.42l-1.5 1.05V12.5h-5.19v23h5.19V24.1l8.58 11.4h6.33l-8.25-10.9c3.75-2.74 6.2-6.97 6.16-12.1`}],mono:[{d:`M6 21.49c0-7.3 0-10.95 2.27-13.22S14.19 6 21.49 6h5.02c7.3 0 10.95 0 13.22 2.27S42 14.19 42 21.49v5.02c0 7.3 0 10.95-2.27 13.22S33.81 42 26.51 42H21.5c-7.3 0-10.95 0-13.22-2.27S6 33.81 6 26.51zm26.58-8.99H27.6c0 4.1-2.51 7.79-6.33 10.42l-1.5 1.05V12.5h-5.19v23h5.19V24.1l8.58 11.4h6.33l-8.25-10.9c3.75-2.74 6.2-6.97 6.16-12.1`}]},full:{width:107,shapes:[{paint:`light-dark(#0b051d, #f9f8f5)`,d:`M95.5 30.9c-1.14 0-2.24-.46-3.04-1.28s-1.24-1.92-1.22-3.06c0-2.39 1.86-4.34 4.26-4.34s4.26 1.95 4.26 4.34-1.86 4.35-4.26 4.35m-1.2 4.6c2.04 0 4.65-.77 6.1-3.78l.13.06c-.63 1.65-.63 2.63-.63 2.88v.39h5.15V18.07H99.9v.38c0 .25 0 1.23.63 2.88l-.13.08c-1.08-2.39-3.49-3.89-6.1-3.8-4.9 0-8.36 3.87-8.36 8.95 0 5.09 3.46 8.94 8.36 8.94M77 17.61c-2.33 0-4.16.81-5.65 3.8l-.13-.08c.63-1.65.63-2.63.63-2.88v-.38H66.7v16.98H72V26.1c0-2.35 1.37-3.82 3.6-3.82q3.31-.01 3.3 3.79v8.98h5.3v-10.8c0-3.86-3.03-6.64-7.19-6.64m-17.95 3.8-.14-.08c.62-1.65.62-2.63.62-2.88v-.38H54.4v16.98h5.28l.04-8.19c0-2.37 1.27-3.8 3.35-3.8.57 0 1.02.06 1.54.2v-5.2c-2.33-.48-4.4.4-5.56 3.35m-16.82 9.5c-1.15-.01-2.24-.47-3.04-1.3-.8-.8-1.24-1.91-1.22-3.05 0-2.39 1.87-4.34 4.27-4.34 2.38 0 4.26 1.95 4.26 4.34s-1.86 4.35-4.26 4.35zm-1.17 4.59c2.04 0 4.66-.77 6.1-3.78l.14.06c-.64 1.65-.64 2.63-.64 2.88v.39h5.15V18.07h-5.15v.38c0 .25 0 1.23.64 2.88l-.14.08c-1.08-2.39-3.49-3.89-6.1-3.8-4.89 0-8.36 3.87-8.36 8.95 0 5.09 3.46 8.94 8.36 8.94m-15.72-.45h5.29V10.5h-5.29zM21.45 10.5h-5.4c0 4.39-2.7 8.3-6.82 11.11L7.6 22.74V10.5H2v24.55h5.6V22.89l9.28 12.16h6.82L14.8 23.4c4.21-2.93 6.7-7.76 6.65-12.9`}]}},Pe=e=>(0,Y.jsx)(G,{...e,of:Ne}),Fe={compact:{width:48,shapes:[{paint:`light-dark(#101820, #cad5e0)`,d:`M7.88 26.94v4.82H5.9v-1.15c-.45.78-1.4 1.37-2.46 1.37-1.48 0-2.44-.82-2.44-2.15 0-1.69 1.72-2.3 3.91-2.57.58-.08.9-.27.9-.66 0-.57-.47-.85-1.32-.85-.89 0-1.88.48-2.49 1.03l-.7-1.46c.76-.6 2.17-1.18 3.39-1.18 1.8 0 3.2.8 3.2 2.8M5.75 28.4c-1.7.18-2.64.46-2.64 1.3 0 .45.28.72.84.72 1.05 0 1.81-.9 1.8-2.02m23.01-4.27c.28 0 .63.03.95.17l-.39 1.96c-.24-.18-.62-.27-.9-.27-.72 0-1.74.5-1.74 2.2v3.56h-2.12v-7.4h1.98v1.24c.45-.98 1.14-1.46 2.22-1.46m13.25 2.5v5.12H39.9v-4.45c0-.98-.59-1.39-1.15-1.39-.7 0-1.4.64-1.4 2.03v3.81h-2.12v-4.44c0-1-.56-1.4-1.17-1.4-.66 0-1.38.66-1.38 2.03v3.81h-2.12v-7.4h2.04v1.11c.37-.7 1.14-1.33 2.26-1.33 1.03 0 1.88.47 2.29 1.3.44-.63 1.28-1.3 2.4-1.3 1.35 0 2.47.84 2.47 2.5m-23.75-5.98c1.2 0 1.87.43 1.87.43l-.66 1.5s-.4-.25-.94-.25c-.49 0-1.05.28-1.05 1.26v.75h1.93V26h-1.93v5.77h-2.11V26h-3.22v5.77h-2.12V26H8.81v-1.63h1.22v-.55c0-2.4 1.54-3.16 2.9-3.16.84 0 1.48.2 1.87.43l-.66 1.5c-.3-.18-.67-.25-.95-.25-.48 0-1.04.28-1.04 1.26v.75h3.22v-.54c0-2.4 1.54-3.16 2.89-3.15m2.4 3.7h2.12v7.4h-2.11z`},{paint:`light-dark(#4a4af4, #4e51fa)`,d:`M33.01 14.02C40.3 14.02 46 19.67 46 27.51q0 2.23-.5 4.19l-.02.06h-2q.58-1.88.58-4.25c0-7.04-5.11-11.55-11.05-11.55-4.88 0-8.98 3.33-10.18 7.14h-2.08c1.44-5.11 6.54-9.08 12.26-9.08`}]},full:{width:79,sign:{scale:1.6707,x:.3293,y:-15.4251},shapes:[]}},Z=e=>(0,Y.jsx)(G,{...e,of:Fe}),Ie={title:{ja:`支払い方法`,zh:`支付方式`,en:`Payment method`},group:`shopping`},Q=p({ja:{checkout:`決済画面`,checkoutNote:`選択した支払い方法がその場で開き、地域でよく使われる方法が先に並びます。`,basic:`基本`,marks:`カードと各国共通のマーク`,marksNote:`payment-marksから読み込み、シンボルを行のmarkに渡します。指定しない行にはブランドなしのアイコンが表示されます。`,code:`QRコード`,codeNote:`untilに有効期限を指定します。再発行が押されるとonRenewが呼ばれます。`,expiredCode:`期限切れのQRコード`,orderNote:`指定した順番をそのまま使うにはbyLocale={false}を渡します。`,disabled:`無効状態`,total:`合計`,sum:`¥4,800`,pay:`¥4,800を支払う`,savedName:`Visa 下4桁 4242`,savedNote:`2029年8月まで`,addCard:`新しいカードを追加`,scan:`スマートフォンで読み取る`,scanNote:`アプリを開き、このコードを読み取って支払います。`,openApp:`端末側で支払いを確定します。`,bankNote:`注文後に振込先をお送りします。3日以内にお振り込みください。`,phone:`電話番号`,phoneSample:`090-1234-5678`,phoneNote:`店頭での支払いに使う受付番号をSMSでお送りします。`,bankTime:`入金確認まで1〜2営業日`,cashTime:`3日以内にお支払い`,ownName:`きなこペイ`,ownNote:`残高 ¥6,250`,unavailable:`この注文では利用できません`,advice:`選択肢を絞って見せる`,adviceDo:`よく使われる支払い方法を先に出し、残りは折りたたんでおきます。`,adviceDont:`すべての支払い方法を最初から一度に並べないようにします。`,ownMark:`独自のマーク`,ownMarkNote:`標準のマークの代わりに、任意のアイコンや画像をmarkに渡せます。`,markForms:`シンボルのみと文字付き`,markTones:`ブランドカラーと単色`,listTones:`リストでのマークの色`,listTonesNote:`標準ではホバー時と選択中のみ色が付きます。markToneでブランドカラーまたは単色に固定できます。`,inJapan:`日本`,inJapanNote:`残りが5つを超えると、「その他の支払い方法」にまとめられます。`,inChina:`中国`,inUnitedStates:`アメリカ`,lastUsed:`前回の支払い方法を先頭に出す`,lastUsedNote:`前回使った支払い方法のvalueをlastUsedに渡します。`,marksInJapan:`日本のマーク`,marksInChina:`中国のマーク`,marksInUnitedStates:`アメリカのマーク`,pointMarks:`日本のポイントサービス`,withoutBrand:`ブランドなしのアイコン`,withoutBrandNote:`payment-iconsから読み込みます。`,store:`コンビニ決済`,transfer:`銀行振込`,onDelivery:`代金引換`,phoneBill:`キャリア決済`,giftCard:`ギフトカード`,memberCard:`会員カード`,redeemCode:`引き換えコード`,title:`支払い方法`},zh:{checkout:`收银台`,checkoutNote:`选中的方式会在原地展开，当前地区常用的支付方式排在前面。`,basic:`基础用法`,marks:`银行卡与国际标识`,marksNote:`从 payment-marks 引入标识并通过 mark 传给列表项，没有标识时会显示通用图标。`,code:`付款二维码`,codeNote:`until 指定过期时刻，用户点击刷新时触发 onRenew。`,expiredCode:`过期二维码`,orderNote:`设为 byLocale={false} 可保留传入时的排列顺序。`,disabled:`禁用状态`,total:`合计`,sum:`¥128.00`,pay:`支付 ¥128.00`,savedName:`尾号 4242 的 Visa 卡`,savedNote:`有效期至 08/29`,addCard:`添加新银行卡`,scan:`手机扫码支付`,scanNote:`打开对应客户端扫描二维码完成付款。`,openApp:`请在设备上确认这笔付款。`,bankNote:`提交订单后将发送收款账户信息，请在 3 天内完成转账。`,phone:`手机号`,phoneSample:`138 0013 8000`,phoneNote:`付款码将通过短信发送，到店向店员出示即可。`,bankTime:`1 至 2 个工作日到账`,cashTime:`请在 3 天内付款`,ownName:`青禾钱包`,ownNote:`余额 ¥260.00`,unavailable:`当前订单不可用`,advice:`收起不常用的方式`,adviceDo:`常用支付方式排在前面，其余收纳到更多选项中。`,adviceDont:`不要把所有支付方式一次全部铺开。`,ownMark:`自定义标识`,ownMarkNote:`mark 可传入任意图标或图片来替换默认标识。`,markForms:`图形与完整标识`,markTones:`品牌色与单色`,listTones:`列表中的标识颜色`,listTonesNote:`标识默认在悬停或选中时显示品牌色，传入 markTone 可固定为品牌色或单色。`,inJapan:`日本`,inJapanNote:`其余方式超过 5 种时，会收纳到“更多支付方式”中。`,inChina:`中国`,inUnitedStates:`美国`,lastUsed:`上次使用置顶`,lastUsedNote:`将上次所用支付方式的 value 传给 lastUsed。`,marksInJapan:`日本支付标识`,marksInChina:`中国支付标识`,marksInUnitedStates:`美国支付标识`,pointMarks:`日本积分标识`,withoutBrand:`通用图标`,withoutBrandNote:`可从 payment-icons 引入。`,store:`便利店`,transfer:`银行转账`,onDelivery:`货到付款`,phoneBill:`话费代扣`,giftCard:`礼品卡`,memberCard:`会员卡`,redeemCode:`兑换码`,title:`支付方式`},en:{checkout:`Checkout`,checkoutNote:`The selected method opens in place, with common options for the locale listed first.`,basic:`Basic`,marks:`Card and international marks`,marksNote:`Import marks from payment-marks and pass the symbol to a row with mark. Without one, the row shows a plain icon.`,code:`QR code`,codeNote:`until sets when the code expires, and onRenew runs when the user asks for a fresh one.`,expiredCode:`Expired QR code`,orderNote:`Pass byLocale={false} to keep your own order.`,disabled:`Disabled`,total:`Total`,sum:`£48.00`,pay:`Pay £48.00`,savedName:`Visa ending 4242`,savedNote:`Expires 08/29`,addCard:`Add a new card`,scan:`Scan with your phone`,scanNote:`Open the app and scan this code to pay.`,openApp:`Confirm the payment on your device.`,bankNote:`We’ll send the bank details once you place the order. Please pay within 3 days.`,phone:`Mobile number`,phoneSample:`07700 900458`,phoneNote:`We’ll text you a payment code to show at the counter.`,bankTime:`Takes 1 to 2 business days`,cashTime:`Pay within 3 days`,ownName:`Kinako Pay`,ownNote:`Balance £62.50`,unavailable:`Not available for this order`,advice:`Keep the list short`,adviceDo:`Put familiar methods first and tuck the rest away.`,adviceDont:`Don’t list every method upfront.`,ownMark:`Custom mark`,ownMarkNote:`mark accepts any icon or image in place of the default mark.`,markForms:`Symbol or full mark`,markTones:`Brand colors or single color`,listTones:`Mark colors in a list`,listTonesNote:`By default, marks show their brand colors on hover and when selected. Pass markTone to keep them always in color or in a single color.`,inJapan:`Japan`,inJapanNote:`When more than five methods remain, they are grouped under “More ways to pay”.`,inChina:`China`,inUnitedStates:`United States`,lastUsed:`Last used first`,lastUsedNote:`Pass the last-used method’s value to lastUsed.`,marksInJapan:`Marks in Japan`,marksInChina:`Marks in China`,marksInUnitedStates:`Marks in the United States`,pointMarks:`Point programs in Japan`,withoutBrand:`Plain icons`,withoutBrandNote:`Import them from payment-icons.`,store:`Convenience store`,transfer:`Bank transfer`,onDelivery:`Cash on delivery`,phoneBill:`Phone bill`,giftCard:`Gift card`,memberCard:`Membership card`,redeemCode:`Redeem code`,title:`Payment method`}},`payment-method.texts`),$=3e5;function Le(){let e=s(Q),[t,i]=(0,J.useState)(`saved`),[a,o]=(0,J.useState)(le),[c,l]=(0,J.useState)(Date.now),{state:d,run:p}=r(),m=()=>new Promise(e=>setTimeout(e,1200)),h=(0,Y.jsxs)(X,{value:`https://example.com/pay/8f3k2m`,since:c,until:c+$,onRenew:()=>l(Date.now()),children:[(0,Y.jsx)(`strong`,{children:e.scan}),(0,Y.jsx)(`span`,{children:e.scanNote})]});return(0,Y.jsxs)(ee,{style:{width:520},children:[(0,Y.jsx)(f,{children:(0,Y.jsx)(b,{children:e.title})}),(0,Y.jsxs)(K,{value:t,onValueChange:i,children:[(0,Y.jsx)(q,{value:`saved`,kind:`saved`,mark:(0,Y.jsx)(ie,{size:`mini`,network:`visa`,last4:`4242`}),name:e.savedName,note:e.savedNote}),(0,Y.jsx)(q,{value:`card`,kind:`card`,name:e.addCard,children:(0,Y.jsx)(ce,{value:a,onValueChange:o})}),(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{}),children:e.openApp}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{}),children:e.openApp}),(0,Y.jsx)(q,{value:`paypal`,kind:`paypal`,mark:(0,Y.jsx)(D,{}),children:e.openApp}),(0,Y.jsx)(q,{value:`paypay`,kind:`paypay`,mark:(0,Y.jsx)(W,{}),children:h}),(0,Y.jsx)(q,{value:`alipay`,kind:`alipay`,mark:(0,Y.jsx)(z,{}),children:h}),(0,Y.jsx)(q,{value:`wechat-pay`,kind:`wechat-pay`,mark:(0,Y.jsx)(F,{}),children:h}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`,note:e.bankTime,children:e.bankNote}),(0,Y.jsx)(q,{value:`cash`,kind:`cash`,note:e.cashTime,children:(0,Y.jsxs)(u,{children:[(0,Y.jsx)(n,{children:e.phone}),(0,Y.jsx)(re,{type:`tel`,autoComplete:`tel`,placeholder:e.phoneSample,style:{width:220}}),(0,Y.jsx)(S,{children:e.phoneNote})]})})]}),(0,Y.jsxs)(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`space-between`},children:[(0,Y.jsx)(`span`,{children:e.total}),(0,Y.jsx)(`strong`,{style:{fontSize:`var(--text-title)`},children:e.sum})]}),(0,Y.jsx)(w,{tone:`primary`,feedback:d,onClick:()=>void p(m),children:e.pay})]})}function Re(){let e=s(Q),[t,n]=(0,J.useState)(`card`);return(0,Y.jsxs)(K,{value:t,onValueChange:n,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`,note:e.bankTime}),(0,Y.jsx)(q,{value:`cash`,kind:`cash`,note:e.cashTime})]})}function ze(){return(0,Y.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-10) var(--space-12)`,maxWidth:520},children:[(0,Y.jsx)(pe,{form:`full`,"aria-label":`Visa`}),(0,Y.jsx)(E,{form:`full`,"aria-label":`Mastercard`}),(0,Y.jsx)(ge,{form:`full`,"aria-label":`JCB`}),(0,Y.jsx)(_e,{form:`full`,"aria-label":`UnionPay`}),(0,Y.jsx)(he,{form:`full`,"aria-label":`American Express`}),(0,Y.jsx)(me,{form:`full`,"aria-label":`Diners Club`}),(0,Y.jsx)(fe,{form:`full`,"aria-label":`Discover`}),(0,Y.jsx)(k,{form:`full`,"aria-label":`Apple Pay`}),(0,Y.jsx)(O,{form:`full`,"aria-label":`Google Pay`}),(0,Y.jsx)(D,{form:`full`,"aria-label":`PayPal`}),(0,Y.jsx)(A,{form:`full`,"aria-label":`Amazon Pay`})]})}function Be(){return(0,Y.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-10) var(--space-12)`,maxWidth:520},children:[(0,Y.jsx)(W,{form:`full`,"aria-label":`PayPay`}),(0,Y.jsx)(P,{form:`full`,"aria-label":`Rakuten Pay`}),(0,Y.jsx)(U,{form:`full`,"aria-label":`d Barai`}),(0,Y.jsx)(B,{form:`full`,"aria-label":`au PAY`}),(0,Y.jsx)(M,{form:`full`,"aria-label":`Merpay`}),(0,Y.jsx)(V,{form:`full`,"aria-label":`FamiPay`}),(0,Y.jsx)(ve,{form:`full`,"aria-label":`iD`}),(0,Y.jsx)(N,{form:`full`,"aria-label":`QUICPay`}),(0,Y.jsx)(j,{form:`full`,"aria-label":`Rakuten Edy`}),(0,Y.jsx)(R,{form:`full`,"aria-label":`nanaco`}),(0,Y.jsx)(L,{form:`full`,"aria-label":`docomo`}),(0,Y.jsx)(ye,{form:`full`,"aria-label":`au`}),(0,Y.jsx)(H,{form:`full`,"aria-label":`SoftBank`})]})}function Ve(){return(0,Y.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-10) var(--space-12)`,maxWidth:520},children:[(0,Y.jsx)(z,{form:`full`,"aria-label":`Alipay`}),(0,Y.jsx)(F,{form:`full`,"aria-label":`WeChat Pay`}),(0,Y.jsx)(I,{form:`full`,"aria-label":`e-CNY`})]})}function He(){return(0,Y.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-10) var(--space-12)`,maxWidth:520},children:[(0,Y.jsx)(Oe,{form:`full`,"aria-label":`Shop Pay`}),(0,Y.jsx)(Ae,{form:`full`,"aria-label":`Venmo`}),(0,Y.jsx)(Me,{form:`full`,"aria-label":`Cash App Pay`}),(0,Y.jsx)(Pe,{form:`full`,"aria-label":`Klarna`}),(0,Y.jsx)(Z,{form:`full`,"aria-label":`Affirm`})]})}function Ue(){return(0,Y.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-10) var(--space-12)`,maxWidth:520},children:[(0,Y.jsx)(Ce,{form:`full`,"aria-label":`Ponta`}),(0,Y.jsx)(Te,{form:`full`,"aria-label":`d POINT`}),(0,Y.jsx)(we,{form:`full`,"aria-label":`Rakuten Point`}),(0,Y.jsx)(Se,{form:`full`,"aria-label":`V Point`})]})}function We(){let e=s(Q);return(0,Y.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr auto 1fr`,alignItems:`center`,gap:`var(--space-8) var(--space-5)`,width:380},children:[(0,Y.jsx)(v,{icon:_,size:20}),e.store,(0,Y.jsx)(v,{icon:xe,size:20}),e.transfer,(0,Y.jsx)(v,{icon:be,size:20}),e.onDelivery,(0,Y.jsx)(v,{icon:oe,size:20}),e.phoneBill,(0,Y.jsx)(v,{icon:de,size:20}),e.giftCard,(0,Y.jsx)(v,{icon:ae,size:20}),e.memberCard,(0,Y.jsx)(v,{icon:se,size:20}),e.redeemCode]})}function Ge(){return(0,Y.jsxs)(C,{by:`form`,children:[(0,Y.jsx)(W,{form:`compact`,"aria-label":`PayPay`}),(0,Y.jsx)(W,{form:`full`,"aria-label":`PayPay`})]})}function Ke(){return(0,Y.jsxs)(C,{by:`tone`,children:[(0,Y.jsx)(E,{tone:`color`,"aria-label":`Mastercard`}),(0,Y.jsx)(E,{tone:`mono`,"aria-label":`Mastercard`})]})}function qe(){let[e,t]=(0,J.useState)(`apple-pay`);return(0,Y.jsxs)(C,{by:`markTone`,wide:!0,children:[(0,Y.jsxs)(K,{markTone:`auto`,value:e,onValueChange:t,children:[(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`paypal`,kind:`paypal`,mark:(0,Y.jsx)(D,{})})]}),(0,Y.jsxs)(K,{markTone:`color`,value:e,onValueChange:t,children:[(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`paypal`,kind:`paypal`,mark:(0,Y.jsx)(D,{})})]}),(0,Y.jsxs)(K,{markTone:`mono`,value:e,onValueChange:t,children:[(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`paypal`,kind:`paypal`,mark:(0,Y.jsx)(D,{})})]})]})}function Je(){let e=s(Q),[t,n]=(0,J.useState)(`kinako`);return(0,Y.jsxs)(K,{value:t,onValueChange:n,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`kinako`,mark:(0,Y.jsxs)(`svg`,{viewBox:`0 0 52 32`,"aria-hidden":!0,children:[(0,Y.jsx)(`rect`,{width:`52`,height:`32`,rx:`9`,fill:`var(--color-ink)`}),(0,Y.jsx)(`path`,{d:`M17 9v14M17 17l8-8M20 14l6 9M31 23V9h4a4.5 4.5 0 0 1 0 9h-4`,fill:`none`,stroke:`var(--color-on-ink)`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),name:e.ownName,note:e.ownNote})]})}function Ye(){let e=s(Q),[t,n]=(0,J.useState)(Date.now);return(0,Y.jsxs)(X,{value:`https://example.com/pay/8f3k2m`,since:t,until:t+$,onRenew:()=>n(Date.now()),style:{width:420},children:[(0,Y.jsx)(`strong`,{children:e.scan}),(0,Y.jsx)(`span`,{children:e.scanNote})]})}function Xe(){let e=s(Q),[t,n]=(0,J.useState)(()=>Date.now()-$);return(0,Y.jsxs)(X,{value:`https://example.com/pay/8f3k2m`,since:t,until:t+$,onRenew:()=>n(Date.now()),style:{width:420},children:[(0,Y.jsx)(`strong`,{children:e.scan}),(0,Y.jsx)(`span`,{children:e.scanNote})]})}function Ze(){let[e,t]=(0,J.useState)(`card`);return(0,Y.jsxs)(K,{locale:`ja`,value:e,onValueChange:t,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`paypay`,kind:`paypay`,mark:(0,Y.jsx)(W,{})}),(0,Y.jsx)(q,{value:`amazon-pay`,kind:`amazon-pay`,mark:(0,Y.jsx)(A,{})}),(0,Y.jsx)(q,{value:`rakuten-pay`,kind:`rakuten-pay`,mark:(0,Y.jsx)(P,{})}),(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`d-barai`,kind:`d-barai`,mark:(0,Y.jsx)(U,{})}),(0,Y.jsx)(q,{value:`au-pay`,kind:`au-pay`,mark:(0,Y.jsx)(B,{})}),(0,Y.jsx)(q,{value:`merpay`,kind:`merpay`,mark:(0,Y.jsx)(M,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`famipay`,kind:`famipay`,mark:(0,Y.jsx)(V,{})}),(0,Y.jsx)(q,{value:`id`,kind:`id`,mark:(0,Y.jsx)(ve,{})}),(0,Y.jsx)(q,{value:`quicpay`,kind:`quicpay`,mark:(0,Y.jsx)(N,{})}),(0,Y.jsx)(q,{value:`rakuten-edy`,kind:`rakuten-edy`,mark:(0,Y.jsx)(j,{})}),(0,Y.jsx)(q,{value:`nanaco`,kind:`nanaco`,mark:(0,Y.jsx)(R,{})}),(0,Y.jsx)(q,{value:`docomo`,kind:`docomo`,mark:(0,Y.jsx)(L,{})}),(0,Y.jsx)(q,{value:`au`,kind:`au`,mark:(0,Y.jsx)(ye,{})}),(0,Y.jsx)(q,{value:`softbank`,kind:`softbank`,mark:(0,Y.jsx)(H,{})}),(0,Y.jsx)(q,{value:`cash`,kind:`cash`}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`}),(0,Y.jsx)(q,{value:`cash-on-delivery`,kind:`cash-on-delivery`})]})}function Qe(){let[e,t]=(0,J.useState)(`wechat-pay`);return(0,Y.jsxs)(K,{locale:`zh-CN`,value:e,onValueChange:t,style:{width:420},children:[(0,Y.jsx)(q,{value:`wechat-pay`,kind:`wechat-pay`,mark:(0,Y.jsx)(F,{})}),(0,Y.jsx)(q,{value:`alipay`,kind:`alipay`,mark:(0,Y.jsx)(z,{})}),(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`e-cny`,kind:`e-cny`,mark:(0,Y.jsx)(I,{})}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`})]})}function $e(){let[e,t]=(0,J.useState)(`card`);return(0,Y.jsxs)(K,{locale:`en-US`,value:e,onValueChange:t,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`paypal`,kind:`paypal`,mark:(0,Y.jsx)(D,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`shop-pay`,kind:`shop-pay`,mark:(0,Y.jsx)(Oe,{})}),(0,Y.jsx)(q,{value:`venmo`,kind:`venmo`,mark:(0,Y.jsx)(Ae,{})}),(0,Y.jsx)(q,{value:`cash-app-pay`,kind:`cash-app-pay`,mark:(0,Y.jsx)(Me,{})}),(0,Y.jsx)(q,{value:`amazon-pay`,kind:`amazon-pay`,mark:(0,Y.jsx)(A,{})}),(0,Y.jsx)(q,{value:`klarna`,kind:`klarna`,mark:(0,Y.jsx)(Pe,{})}),(0,Y.jsx)(q,{value:`affirm`,kind:`affirm`,mark:(0,Y.jsx)(Z,{})}),(0,Y.jsx)(q,{value:`gift-card`,kind:`gift-card`}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`})]})}function et(){let[e,t]=(0,J.useState)(`merpay`);return(0,Y.jsxs)(K,{locale:`ja`,lastUsed:`merpay`,value:e,onValueChange:t,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`paypay`,kind:`paypay`,mark:(0,Y.jsx)(W,{})}),(0,Y.jsx)(q,{value:`rakuten-pay`,kind:`rakuten-pay`,mark:(0,Y.jsx)(P,{})}),(0,Y.jsx)(q,{value:`merpay`,kind:`merpay`,mark:(0,Y.jsx)(M,{})})]})}function tt(){let e=s(Q),[t,n]=(0,J.useState)(`card`);return(0,Y.jsxs)(K,{value:t,onValueChange:n,style:{width:420},children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{}),note:e.unavailable,disabled:!0})]})}function nt(){let e=s(Q),[t,n]=(0,J.useState)(`card`),[r,a]=(0,J.useState)(`card`);return(0,Y.jsxs)(g,{showsMarks:!0,children:[(0,Y.jsx)(T,{id:`checkout`,code:{ja:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { PaymentCard } from "./ui/payment-card";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";
import { PaymentCode } from "./ui/payment-code";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { AlipayMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PayPayMark } from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

const holdsMs = 5 * 60 * 1000;

export function Checkout() {
  const [method, setMethod] = useState("saved");
  const [card, setCard] = useState(emptyCard);
  const [since, setSince] = useState(Date.now);
  const { state, run } = useFeedback();
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  const code = (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
    >
      <strong>スマートフォンで読み取る</strong>
      <span>アプリを開き、このコードを読み取って支払います。</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>支払い方法</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="Visa 下4桁 4242"
          note="2029年8月まで"
        />
        <PaymentMethod value="card" kind="card" name="新しいカードを追加">
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          端末側で支払いを確定します。
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          端末側で支払いを確定します。
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          端末側で支払いを確定します。
        </PaymentMethod>
        <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod
          value="wechat-pay"
          kind="wechat-pay"
          mark={<WeChatPayMark />}
        >
          {code}
        </PaymentMethod>
        <PaymentMethod value="bank" kind="bank" note="入金確認まで1〜2営業日">
          注文後に振込先をお送りします。3日以内にお振り込みください。
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="3日以内にお支払い">
          <Field>
            <FieldLabel>電話番号</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="090-1234-5678"
              style={{ width: 220 }}
            />
            <FieldMessage>
              店頭での支払いに使う受付番号をSMSでお送りします。
            </FieldMessage>
          </Field>
        </PaymentMethod>
      </PaymentMethodList>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <span>合計</span>
        <strong style={{ fontSize: "var(--text-title)" }}>¥4,800</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        ¥4,800を支払う
      </FeedbackButton>
    </Card>
  );
}`,zh:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { PaymentCard } from "./ui/payment-card";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";
import { PaymentCode } from "./ui/payment-code";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { AlipayMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PayPayMark } from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

const holdsMs = 5 * 60 * 1000;

export function Checkout() {
  const [method, setMethod] = useState("saved");
  const [card, setCard] = useState(emptyCard);
  const [since, setSince] = useState(Date.now);
  const { state, run } = useFeedback();
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  const code = (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
    >
      <strong>手机扫码支付</strong>
      <span>打开对应客户端扫描二维码完成付款。</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>支付方式</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="尾号 4242 的 Visa 卡"
          note="有效期至 08/29"
        />
        <PaymentMethod value="card" kind="card" name="添加新银行卡">
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          请在设备上确认这笔付款。
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          请在设备上确认这笔付款。
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          请在设备上确认这笔付款。
        </PaymentMethod>
        <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod
          value="wechat-pay"
          kind="wechat-pay"
          mark={<WeChatPayMark />}
        >
          {code}
        </PaymentMethod>
        <PaymentMethod value="bank" kind="bank" note="1 至 2 个工作日到账">
          提交订单后将发送收款账户信息，请在 3 天内完成转账。
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="请在 3 天内付款">
          <Field>
            <FieldLabel>手机号</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="138 0013 8000"
              style={{ width: 220 }}
            />
            <FieldMessage>
              付款码将通过短信发送，到店向店员出示即可。
            </FieldMessage>
          </Field>
        </PaymentMethod>
      </PaymentMethodList>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <span>合计</span>
        <strong style={{ fontSize: "var(--text-title)" }}>¥128.00</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        支付 ¥128.00
      </FeedbackButton>
    </Card>
  );
}`,en:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { PaymentCard } from "./ui/payment-card";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";
import { PaymentCode } from "./ui/payment-code";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { AlipayMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PayPayMark } from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

const holdsMs = 5 * 60 * 1000;

export function Checkout() {
  const [method, setMethod] = useState("saved");
  const [card, setCard] = useState(emptyCard);
  const [since, setSince] = useState(Date.now);
  const { state, run } = useFeedback();
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  const code = (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
    >
      <strong>Scan with your phone</strong>
      <span>Open the app and scan this code to pay.</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>Payment method</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="Visa ending 4242"
          note="Expires 08/29"
        />
        <PaymentMethod value="card" kind="card" name="Add a new card">
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          Confirm the payment on your device.
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          Confirm the payment on your device.
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          Confirm the payment on your device.
        </PaymentMethod>
        <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod
          value="wechat-pay"
          kind="wechat-pay"
          mark={<WeChatPayMark />}
        >
          {code}
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          kind="bank"
          note="Takes 1 to 2 business days"
        >
          We’ll send the bank details once you place the order. Please pay
          within 3 days.
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="Pay within 3 days">
          <Field>
            <FieldLabel>Mobile number</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="07700 900458"
              style={{ width: 220 }}
            />
            <FieldMessage>
              We’ll text you a payment code to show at the counter.
            </FieldMessage>
          </Field>
        </PaymentMethod>
      </PaymentMethodList>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <span>Total</span>
        <strong style={{ fontSize: "var(--text-title)" }}>£48.00</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        Pay £48.00
      </FeedbackButton>
    </Card>
  );
}`,key:`payment-method.code.checkout`},needs:{parts:[`card`,`feedback`,`field`,`input`,`payment-card`,`payment-card-fields`,`payment-code`,`payment-marks`,`payment-marks-china`,`payment-marks-japan`],packages:[]},title:e.checkout,note:e.checkoutNote,ground:`desk`,of:Le}),(0,Y.jsx)(T,{id:`basic`,code:{ja:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Basic() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="bank" kind="bank" note="入金確認まで1〜2営業日" />
      <PaymentMethod value="cash" kind="cash" note="3日以内にお支払い" />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Basic() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="bank" kind="bank" note="1 至 2 个工作日到账" />
      <PaymentMethod value="cash" kind="cash" note="请在 3 天内付款" />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Basic() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="bank"
        kind="bank"
        note="Takes 1 to 2 business days"
      />
      <PaymentMethod value="cash" kind="cash" note="Pay within 3 days" />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:Re}),(0,Y.jsx)(T,{id:`in-japan`,code:{ja:`import { useState } from "react";
import { AmazonPayMark, ApplePayMark, GooglePayMark } from "./ui/payment-marks";
import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InJapan() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="ja"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="d-barai" kind="d-barai" mark={<DBaraiMark />} />
      <PaymentMethod value="au-pay" kind="au-pay" mark={<AuPayMark />} />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="famipay" kind="famipay" mark={<FamiPayMark />} />
      <PaymentMethod value="id" kind="id" mark={<IdMark />} />
      <PaymentMethod value="quicpay" kind="quicpay" mark={<QuicPayMark />} />
      <PaymentMethod
        value="rakuten-edy"
        kind="rakuten-edy"
        mark={<EdyMark />}
      />
      <PaymentMethod value="nanaco" kind="nanaco" mark={<NanacoMark />} />
      <PaymentMethod value="docomo" kind="docomo" mark={<DocomoMark />} />
      <PaymentMethod value="au" kind="au" mark={<AuMark />} />
      <PaymentMethod value="softbank" kind="softbank" mark={<SoftBankMark />} />
      <PaymentMethod value="cash" kind="cash" />
      <PaymentMethod value="bank" kind="bank" />
      <PaymentMethod value="cash-on-delivery" kind="cash-on-delivery" />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import { AmazonPayMark, ApplePayMark, GooglePayMark } from "./ui/payment-marks";
import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InJapan() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="ja"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="d-barai" kind="d-barai" mark={<DBaraiMark />} />
      <PaymentMethod value="au-pay" kind="au-pay" mark={<AuPayMark />} />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="famipay" kind="famipay" mark={<FamiPayMark />} />
      <PaymentMethod value="id" kind="id" mark={<IdMark />} />
      <PaymentMethod value="quicpay" kind="quicpay" mark={<QuicPayMark />} />
      <PaymentMethod
        value="rakuten-edy"
        kind="rakuten-edy"
        mark={<EdyMark />}
      />
      <PaymentMethod value="nanaco" kind="nanaco" mark={<NanacoMark />} />
      <PaymentMethod value="docomo" kind="docomo" mark={<DocomoMark />} />
      <PaymentMethod value="au" kind="au" mark={<AuMark />} />
      <PaymentMethod value="softbank" kind="softbank" mark={<SoftBankMark />} />
      <PaymentMethod value="cash" kind="cash" />
      <PaymentMethod value="bank" kind="bank" />
      <PaymentMethod value="cash-on-delivery" kind="cash-on-delivery" />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import { AmazonPayMark, ApplePayMark, GooglePayMark } from "./ui/payment-marks";
import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InJapan() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="ja"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="d-barai" kind="d-barai" mark={<DBaraiMark />} />
      <PaymentMethod value="au-pay" kind="au-pay" mark={<AuPayMark />} />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="famipay" kind="famipay" mark={<FamiPayMark />} />
      <PaymentMethod value="id" kind="id" mark={<IdMark />} />
      <PaymentMethod value="quicpay" kind="quicpay" mark={<QuicPayMark />} />
      <PaymentMethod
        value="rakuten-edy"
        kind="rakuten-edy"
        mark={<EdyMark />}
      />
      <PaymentMethod value="nanaco" kind="nanaco" mark={<NanacoMark />} />
      <PaymentMethod value="docomo" kind="docomo" mark={<DocomoMark />} />
      <PaymentMethod value="au" kind="au" mark={<AuMark />} />
      <PaymentMethod value="softbank" kind="softbank" mark={<SoftBankMark />} />
      <PaymentMethod value="cash" kind="cash" />
      <PaymentMethod value="bank" kind="bank" />
      <PaymentMethod value="cash-on-delivery" kind="cash-on-delivery" />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.in-japan`},needs:{parts:[`payment-marks`,`payment-marks-japan`],packages:[]},title:e.inJapan,note:e.inJapanNote,of:Ze}),(0,Y.jsx)(T,{id:`in-china`,code:{ja:`import { useState } from "react";
import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InChina() {
  const [method, setMethod] = useState("wechat-pay");
  return (
    <PaymentMethodList
      locale="zh-CN"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod
        value="wechat-pay"
        kind="wechat-pay"
        mark={<WeChatPayMark />}
      />
      <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="e-cny" kind="e-cny" mark={<ECnyMark />} />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InChina() {
  const [method, setMethod] = useState("wechat-pay");
  return (
    <PaymentMethodList
      locale="zh-CN"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod
        value="wechat-pay"
        kind="wechat-pay"
        mark={<WeChatPayMark />}
      />
      <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="e-cny" kind="e-cny" mark={<ECnyMark />} />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InChina() {
  const [method, setMethod] = useState("wechat-pay");
  return (
    <PaymentMethodList
      locale="zh-CN"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod
        value="wechat-pay"
        kind="wechat-pay"
        mark={<WeChatPayMark />}
      />
      <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="e-cny" kind="e-cny" mark={<ECnyMark />} />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.in-china`},needs:{parts:[`payment-marks-china`],packages:[]},title:e.inChina,note:e.orderNote,of:Qe}),(0,Y.jsx)(T,{id:`in-united-states`,code:{ja:`import { useState } from "react";
import {
  AmazonPayMark,
  ApplePayMark,
  GooglePayMark,
  PayPalMark,
} from "./ui/payment-marks";
import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InUnitedStates() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="en-US"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="shop-pay" kind="shop-pay" mark={<ShopPayMark />} />
      <PaymentMethod value="venmo" kind="venmo" mark={<VenmoMark />} />
      <PaymentMethod
        value="cash-app-pay"
        kind="cash-app-pay"
        mark={<CashAppPayMark />}
      />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod value="klarna" kind="klarna" mark={<KlarnaMark />} />
      <PaymentMethod value="affirm" kind="affirm" mark={<AffirmMark />} />
      <PaymentMethod value="gift-card" kind="gift-card" />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import {
  AmazonPayMark,
  ApplePayMark,
  GooglePayMark,
  PayPalMark,
} from "./ui/payment-marks";
import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InUnitedStates() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="en-US"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="shop-pay" kind="shop-pay" mark={<ShopPayMark />} />
      <PaymentMethod value="venmo" kind="venmo" mark={<VenmoMark />} />
      <PaymentMethod
        value="cash-app-pay"
        kind="cash-app-pay"
        mark={<CashAppPayMark />}
      />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod value="klarna" kind="klarna" mark={<KlarnaMark />} />
      <PaymentMethod value="affirm" kind="affirm" mark={<AffirmMark />} />
      <PaymentMethod value="gift-card" kind="gift-card" />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import {
  AmazonPayMark,
  ApplePayMark,
  GooglePayMark,
  PayPalMark,
} from "./ui/payment-marks";
import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InUnitedStates() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="en-US"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="shop-pay" kind="shop-pay" mark={<ShopPayMark />} />
      <PaymentMethod value="venmo" kind="venmo" mark={<VenmoMark />} />
      <PaymentMethod
        value="cash-app-pay"
        kind="cash-app-pay"
        mark={<CashAppPayMark />}
      />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod value="klarna" kind="klarna" mark={<KlarnaMark />} />
      <PaymentMethod value="affirm" kind="affirm" mark={<AffirmMark />} />
      <PaymentMethod value="gift-card" kind="gift-card" />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.in-united-states`},needs:{parts:[`payment-marks`,`payment-marks-us`],packages:[]},title:e.inUnitedStates,of:$e}),(0,Y.jsx)(T,{id:`last-used`,code:{ja:`import { useState } from "react";
import {
  MerpayMark,
  PayPayMark,
  RakutenPayMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function LastUsed() {
  const [method, setMethod] = useState("merpay");
  return (
    <PaymentMethodList
      locale="ja"
      lastUsed="merpay"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import {
  MerpayMark,
  PayPayMark,
  RakutenPayMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function LastUsed() {
  const [method, setMethod] = useState("merpay");
  return (
    <PaymentMethodList
      locale="ja"
      lastUsed="merpay"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import {
  MerpayMark,
  PayPayMark,
  RakutenPayMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function LastUsed() {
  const [method, setMethod] = useState("merpay");
  return (
    <PaymentMethodList
      locale="ja"
      lastUsed="merpay"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.last-used`},needs:{parts:[`payment-marks-japan`],packages:[]},title:e.lastUsed,note:e.lastUsedNote,of:et}),(0,Y.jsx)(T,{id:`brand-marks`,code:{ja:`import {
  AmazonPayMark,
  AmexMark,
  ApplePayMark,
  DinersMark,
  DiscoverMark,
  GooglePayMark,
  JcbMark,
  MastercardMark,
  PayPalMark,
  UnionPayMark,
  VisaMark,
} from "./ui/payment-marks";

export function BrandMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <VisaMark form="full" aria-label="Visa" />
      <MastercardMark form="full" aria-label="Mastercard" />
      <JcbMark form="full" aria-label="JCB" />
      <UnionPayMark form="full" aria-label="UnionPay" />
      <AmexMark form="full" aria-label="American Express" />
      <DinersMark form="full" aria-label="Diners Club" />
      <DiscoverMark form="full" aria-label="Discover" />
      <ApplePayMark form="full" aria-label="Apple Pay" />
      <GooglePayMark form="full" aria-label="Google Pay" />
      <PayPalMark form="full" aria-label="PayPal" />
      <AmazonPayMark form="full" aria-label="Amazon Pay" />
    </div>
  );
}`,zh:`import {
  AmazonPayMark,
  AmexMark,
  ApplePayMark,
  DinersMark,
  DiscoverMark,
  GooglePayMark,
  JcbMark,
  MastercardMark,
  PayPalMark,
  UnionPayMark,
  VisaMark,
} from "./ui/payment-marks";

export function BrandMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <VisaMark form="full" aria-label="Visa" />
      <MastercardMark form="full" aria-label="Mastercard" />
      <JcbMark form="full" aria-label="JCB" />
      <UnionPayMark form="full" aria-label="UnionPay" />
      <AmexMark form="full" aria-label="American Express" />
      <DinersMark form="full" aria-label="Diners Club" />
      <DiscoverMark form="full" aria-label="Discover" />
      <ApplePayMark form="full" aria-label="Apple Pay" />
      <GooglePayMark form="full" aria-label="Google Pay" />
      <PayPalMark form="full" aria-label="PayPal" />
      <AmazonPayMark form="full" aria-label="Amazon Pay" />
    </div>
  );
}`,en:`import {
  AmazonPayMark,
  AmexMark,
  ApplePayMark,
  DinersMark,
  DiscoverMark,
  GooglePayMark,
  JcbMark,
  MastercardMark,
  PayPalMark,
  UnionPayMark,
  VisaMark,
} from "./ui/payment-marks";

export function BrandMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <VisaMark form="full" aria-label="Visa" />
      <MastercardMark form="full" aria-label="Mastercard" />
      <JcbMark form="full" aria-label="JCB" />
      <UnionPayMark form="full" aria-label="UnionPay" />
      <AmexMark form="full" aria-label="American Express" />
      <DinersMark form="full" aria-label="Diners Club" />
      <DiscoverMark form="full" aria-label="Discover" />
      <ApplePayMark form="full" aria-label="Apple Pay" />
      <GooglePayMark form="full" aria-label="Google Pay" />
      <PayPalMark form="full" aria-label="PayPal" />
      <AmazonPayMark form="full" aria-label="Amazon Pay" />
    </div>
  );
}`,key:`payment-method.code.brand-marks`},needs:{parts:[`payment-marks`],packages:[]},title:e.marks,note:e.marksNote,of:ze}),(0,Y.jsx)(T,{id:`marks-in-japan`,code:{ja:`import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";

export function MarksInJapan() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PayPayMark form="full" aria-label="PayPay" />
      <RakutenPayMark form="full" aria-label="Rakuten Pay" />
      <DBaraiMark form="full" aria-label="d Barai" />
      <AuPayMark form="full" aria-label="au PAY" />
      <MerpayMark form="full" aria-label="Merpay" />
      <FamiPayMark form="full" aria-label="FamiPay" />
      <IdMark form="full" aria-label="iD" />
      <QuicPayMark form="full" aria-label="QUICPay" />
      <EdyMark form="full" aria-label="Rakuten Edy" />
      <NanacoMark form="full" aria-label="nanaco" />
      <DocomoMark form="full" aria-label="docomo" />
      <AuMark form="full" aria-label="au" />
      <SoftBankMark form="full" aria-label="SoftBank" />
    </div>
  );
}`,zh:`import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";

export function MarksInJapan() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PayPayMark form="full" aria-label="PayPay" />
      <RakutenPayMark form="full" aria-label="Rakuten Pay" />
      <DBaraiMark form="full" aria-label="d Barai" />
      <AuPayMark form="full" aria-label="au PAY" />
      <MerpayMark form="full" aria-label="Merpay" />
      <FamiPayMark form="full" aria-label="FamiPay" />
      <IdMark form="full" aria-label="iD" />
      <QuicPayMark form="full" aria-label="QUICPay" />
      <EdyMark form="full" aria-label="Rakuten Edy" />
      <NanacoMark form="full" aria-label="nanaco" />
      <DocomoMark form="full" aria-label="docomo" />
      <AuMark form="full" aria-label="au" />
      <SoftBankMark form="full" aria-label="SoftBank" />
    </div>
  );
}`,en:`import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";

export function MarksInJapan() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PayPayMark form="full" aria-label="PayPay" />
      <RakutenPayMark form="full" aria-label="Rakuten Pay" />
      <DBaraiMark form="full" aria-label="d Barai" />
      <AuPayMark form="full" aria-label="au PAY" />
      <MerpayMark form="full" aria-label="Merpay" />
      <FamiPayMark form="full" aria-label="FamiPay" />
      <IdMark form="full" aria-label="iD" />
      <QuicPayMark form="full" aria-label="QUICPay" />
      <EdyMark form="full" aria-label="Rakuten Edy" />
      <NanacoMark form="full" aria-label="nanaco" />
      <DocomoMark form="full" aria-label="docomo" />
      <AuMark form="full" aria-label="au" />
      <SoftBankMark form="full" aria-label="SoftBank" />
    </div>
  );
}`,key:`payment-method.code.marks-in-japan`},needs:{parts:[`payment-marks-japan`],packages:[]},title:e.marksInJapan,of:Be}),(0,Y.jsx)(T,{id:`marks-in-china`,code:{ja:`import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";

export function MarksInChina() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <AlipayMark form="full" aria-label="Alipay" />
      <WeChatPayMark form="full" aria-label="WeChat Pay" />
      <ECnyMark form="full" aria-label="e-CNY" />
    </div>
  );
}`,zh:`import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";

export function MarksInChina() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <AlipayMark form="full" aria-label="Alipay" />
      <WeChatPayMark form="full" aria-label="WeChat Pay" />
      <ECnyMark form="full" aria-label="e-CNY" />
    </div>
  );
}`,en:`import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";

export function MarksInChina() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <AlipayMark form="full" aria-label="Alipay" />
      <WeChatPayMark form="full" aria-label="WeChat Pay" />
      <ECnyMark form="full" aria-label="e-CNY" />
    </div>
  );
}`,key:`payment-method.code.marks-in-china`},needs:{parts:[`payment-marks-china`],packages:[]},title:e.marksInChina,of:Ve}),(0,Y.jsx)(T,{id:`marks-in-united-states`,code:{ja:`import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";

export function MarksInUnitedStates() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <ShopPayMark form="full" aria-label="Shop Pay" />
      <VenmoMark form="full" aria-label="Venmo" />
      <CashAppPayMark form="full" aria-label="Cash App Pay" />
      <KlarnaMark form="full" aria-label="Klarna" />
      <AffirmMark form="full" aria-label="Affirm" />
    </div>
  );
}`,zh:`import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";

export function MarksInUnitedStates() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <ShopPayMark form="full" aria-label="Shop Pay" />
      <VenmoMark form="full" aria-label="Venmo" />
      <CashAppPayMark form="full" aria-label="Cash App Pay" />
      <KlarnaMark form="full" aria-label="Klarna" />
      <AffirmMark form="full" aria-label="Affirm" />
    </div>
  );
}`,en:`import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";

export function MarksInUnitedStates() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <ShopPayMark form="full" aria-label="Shop Pay" />
      <VenmoMark form="full" aria-label="Venmo" />
      <CashAppPayMark form="full" aria-label="Cash App Pay" />
      <KlarnaMark form="full" aria-label="Klarna" />
      <AffirmMark form="full" aria-label="Affirm" />
    </div>
  );
}`,key:`payment-method.code.marks-in-united-states`},needs:{parts:[`payment-marks-us`],packages:[]},title:e.marksInUnitedStates,of:He}),(0,Y.jsx)(T,{id:`point-marks`,code:{ja:`import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";

export function PointMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PontaMark form="full" aria-label="Ponta" />
      <DPointMark form="full" aria-label="d POINT" />
      <RakutenPointMark form="full" aria-label="Rakuten Point" />
      <VPointMark form="full" aria-label="V Point" />
    </div>
  );
}`,zh:`import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";

export function PointMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PontaMark form="full" aria-label="Ponta" />
      <DPointMark form="full" aria-label="d POINT" />
      <RakutenPointMark form="full" aria-label="Rakuten Point" />
      <VPointMark form="full" aria-label="V Point" />
    </div>
  );
}`,en:`import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";

export function PointMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PontaMark form="full" aria-label="Ponta" />
      <DPointMark form="full" aria-label="d POINT" />
      <RakutenPointMark form="full" aria-label="Rakuten Point" />
      <VPointMark form="full" aria-label="V Point" />
    </div>
  );
}`,key:`payment-method.code.point-marks`},needs:{parts:[`point-marks`],packages:[]},title:e.pointMarks,of:Ue}),(0,Y.jsx)(T,{id:`without-brand`,code:{ja:`import { Icon } from "./ui/icon";
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  MemberCardIcon,
  PhoneBillIcon,
  RedeemCodeIcon,
} from "./ui/payment-icons";

export function WithoutBrand() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto 1fr",
        alignItems: "center",
        gap: "var(--space-8) var(--space-5)",
        width: 380,
      }}
    >
      <Icon icon={ConvenienceStoreIcon} size={20} />
      コンビニ決済
      <Icon icon={BankTransferIcon} size={20} />
      銀行振込
      <Icon icon={CashOnDeliveryIcon} size={20} />
      代金引換
      <Icon icon={PhoneBillIcon} size={20} />
      キャリア決済
      <Icon icon={GiftCardIcon} size={20} />
      ギフトカード
      <Icon icon={MemberCardIcon} size={20} />
      会員カード
      <Icon icon={RedeemCodeIcon} size={20} />
      引き換えコード
    </div>
  );
}`,zh:`import { Icon } from "./ui/icon";
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  MemberCardIcon,
  PhoneBillIcon,
  RedeemCodeIcon,
} from "./ui/payment-icons";

export function WithoutBrand() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto 1fr",
        alignItems: "center",
        gap: "var(--space-8) var(--space-5)",
        width: 380,
      }}
    >
      <Icon icon={ConvenienceStoreIcon} size={20} />
      便利店
      <Icon icon={BankTransferIcon} size={20} />
      银行转账
      <Icon icon={CashOnDeliveryIcon} size={20} />
      货到付款
      <Icon icon={PhoneBillIcon} size={20} />
      话费代扣
      <Icon icon={GiftCardIcon} size={20} />
      礼品卡
      <Icon icon={MemberCardIcon} size={20} />
      会员卡
      <Icon icon={RedeemCodeIcon} size={20} />
      兑换码
    </div>
  );
}`,en:`import { Icon } from "./ui/icon";
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  MemberCardIcon,
  PhoneBillIcon,
  RedeemCodeIcon,
} from "./ui/payment-icons";

export function WithoutBrand() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto 1fr",
        alignItems: "center",
        gap: "var(--space-8) var(--space-5)",
        width: 380,
      }}
    >
      <Icon icon={ConvenienceStoreIcon} size={20} />
      Convenience store
      <Icon icon={BankTransferIcon} size={20} />
      Bank transfer
      <Icon icon={CashOnDeliveryIcon} size={20} />
      Cash on delivery
      <Icon icon={PhoneBillIcon} size={20} />
      Phone bill
      <Icon icon={GiftCardIcon} size={20} />
      Gift card
      <Icon icon={MemberCardIcon} size={20} />
      Membership card
      <Icon icon={RedeemCodeIcon} size={20} />
      Redeem code
    </div>
  );
}`,key:`payment-method.code.without-brand`},needs:{parts:[],packages:[]},title:e.withoutBrand,note:e.withoutBrandNote,of:We}),(0,Y.jsx)(T,{id:`mark-forms`,code:{ja:`import { PayPayMark } from "./ui/payment-marks-japan";

export function MarkForms() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PayPayMark form="compact" aria-label="PayPay" />
      <PayPayMark form="full" aria-label="PayPay" />
    </div>
  );
}`,zh:`import { PayPayMark } from "./ui/payment-marks-japan";

export function MarkForms() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PayPayMark form="compact" aria-label="PayPay" />
      <PayPayMark form="full" aria-label="PayPay" />
    </div>
  );
}`,en:`import { PayPayMark } from "./ui/payment-marks-japan";

export function MarkForms() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PayPayMark form="compact" aria-label="PayPay" />
      <PayPayMark form="full" aria-label="PayPay" />
    </div>
  );
}`,key:`payment-method.code.mark-forms`},needs:{parts:[`payment-marks-japan`],packages:[]},title:e.markForms,of:Ge}),(0,Y.jsx)(T,{id:`mark-tones`,code:{ja:`import { MastercardMark } from "./ui/payment-marks";

export function MarkTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MastercardMark tone="color" aria-label="Mastercard" />
      <MastercardMark tone="mono" aria-label="Mastercard" />
    </div>
  );
}`,zh:`import { MastercardMark } from "./ui/payment-marks";

export function MarkTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MastercardMark tone="color" aria-label="Mastercard" />
      <MastercardMark tone="mono" aria-label="Mastercard" />
    </div>
  );
}`,en:`import { MastercardMark } from "./ui/payment-marks";

export function MarkTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MastercardMark tone="color" aria-label="Mastercard" />
      <MastercardMark tone="mono" aria-label="Mastercard" />
    </div>
  );
}`,key:`payment-method.code.mark-tones`},needs:{parts:[`payment-marks`],packages:[]},title:e.markTones,of:Ke}),(0,Y.jsx)(T,{id:`list-tones`,code:{ja:`import { useState } from "react";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function ListTones() {
  const [method, setMethod] = useState("apple-pay");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentMethodList
        markTone="auto"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="color"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="mono"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
    </div>
  );
}`,zh:`import { useState } from "react";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function ListTones() {
  const [method, setMethod] = useState("apple-pay");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentMethodList
        markTone="auto"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="color"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="mono"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
    </div>
  );
}`,en:`import { useState } from "react";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function ListTones() {
  const [method, setMethod] = useState("apple-pay");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentMethodList
        markTone="auto"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="color"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="mono"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
    </div>
  );
}`,key:`payment-method.code.list-tones`},needs:{parts:[`payment-marks`],packages:[]},title:e.listTones,note:e.listTonesNote,of:qe}),(0,Y.jsx)(T,{id:`own-mark`,code:{ja:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function OwnMark() {
  const [method, setMethod] = useState("kinako");
  const mark = (
    <svg viewBox="0 0 52 32" aria-hidden>
      <rect width="52" height="32" rx="9" fill="var(--color-ink)" />
      <path
        d="M17 9v14M17 17l8-8M20 14l6 9M31 23V9h4a4.5 4.5 0 0 1 0 9h-4"
        fill="none"
        stroke="var(--color-on-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="kinako"
        mark={mark}
        name="きなこペイ"
        note="残高 ¥6,250"
      />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function OwnMark() {
  const [method, setMethod] = useState("kinako");
  const mark = (
    <svg viewBox="0 0 52 32" aria-hidden>
      <rect width="52" height="32" rx="9" fill="var(--color-ink)" />
      <path
        d="M17 9v14M17 17l8-8M20 14l6 9M31 23V9h4a4.5 4.5 0 0 1 0 9h-4"
        fill="none"
        stroke="var(--color-on-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="kinako"
        mark={mark}
        name="青禾钱包"
        note="余额 ¥260.00"
      />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function OwnMark() {
  const [method, setMethod] = useState("kinako");
  const mark = (
    <svg viewBox="0 0 52 32" aria-hidden>
      <rect width="52" height="32" rx="9" fill="var(--color-ink)" />
      <path
        d="M17 9v14M17 17l8-8M20 14l6 9M31 23V9h4a4.5 4.5 0 0 1 0 9h-4"
        fill="none"
        stroke="var(--color-on-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="kinako"
        mark={mark}
        name="Kinako Pay"
        note="Balance £62.50"
      />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.own-mark`},needs:{parts:[],packages:[]},title:e.ownMark,note:e.ownMarkNote,of:Je}),(0,Y.jsx)(T,{id:`qr-code`,code:{ja:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function QrCode() {
  const [since, setSince] = useState(Date.now);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>スマートフォンで読み取る</strong>
      <span>アプリを開き、このコードを読み取って支払います。</span>
    </PaymentCode>
  );
}`,zh:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function QrCode() {
  const [since, setSince] = useState(Date.now);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>手机扫码支付</strong>
      <span>打开对应客户端扫描二维码完成付款。</span>
    </PaymentCode>
  );
}`,en:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function QrCode() {
  const [since, setSince] = useState(Date.now);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>Scan with your phone</strong>
      <span>Open the app and scan this code to pay.</span>
    </PaymentCode>
  );
}`,key:`payment-method.code.qr-code`},needs:{parts:[`payment-code`],packages:[]},title:e.code,note:e.codeNote,of:Ye}),(0,Y.jsx)(T,{id:`expired-code`,code:{ja:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function ExpiredCode() {
  const [since, setSince] = useState(() => Date.now() - holdsMs);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>スマートフォンで読み取る</strong>
      <span>アプリを開き、このコードを読み取って支払います。</span>
    </PaymentCode>
  );
}`,zh:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function ExpiredCode() {
  const [since, setSince] = useState(() => Date.now() - holdsMs);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>手机扫码支付</strong>
      <span>打开对应客户端扫描二维码完成付款。</span>
    </PaymentCode>
  );
}`,en:`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function ExpiredCode() {
  const [since, setSince] = useState(() => Date.now() - holdsMs);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>Scan with your phone</strong>
      <span>Open the app and scan this code to pay.</span>
    </PaymentCode>
  );
}`,key:`payment-method.code.expired-code`},needs:{parts:[`payment-code`],packages:[]},title:e.expiredCode,of:Xe}),(0,Y.jsx)(T,{id:`disabled`,code:{ja:`import { useState } from "react";
import { GooglePayMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Disabled() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
        note="この注文では利用できません"
        disabled
      />
    </PaymentMethodList>
  );
}`,zh:`import { useState } from "react";
import { GooglePayMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Disabled() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
        note="当前订单不可用"
        disabled
      />
    </PaymentMethodList>
  );
}`,en:`import { useState } from "react";
import { GooglePayMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Disabled() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
        note="Not available for this order"
        disabled
      />
    </PaymentMethodList>
  );
}`,key:`payment-method.code.disabled`},needs:{parts:[`payment-marks`],packages:[]},title:e.disabled,of:tt}),(0,Y.jsxs)(x,{title:e.advice,children:[(0,Y.jsx)(o,{note:e.adviceDo,children:(0,Y.jsxs)(K,{value:t,onValueChange:n,shown:3,children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`}),(0,Y.jsx)(q,{value:`cash`,kind:`cash`})]})}),(0,Y.jsx)(i,{note:e.adviceDont,children:(0,Y.jsxs)(K,{value:r,onValueChange:a,shown:9,children:[(0,Y.jsx)(q,{value:`card`,kind:`card`}),(0,Y.jsx)(q,{value:`apple-pay`,kind:`apple-pay`,mark:(0,Y.jsx)(k,{})}),(0,Y.jsx)(q,{value:`google-pay`,kind:`google-pay`,mark:(0,Y.jsx)(O,{})}),(0,Y.jsx)(q,{value:`paypay`,kind:`paypay`,mark:(0,Y.jsx)(W,{})}),(0,Y.jsx)(q,{value:`alipay`,kind:`alipay`,mark:(0,Y.jsx)(z,{})}),(0,Y.jsx)(q,{value:`wechat-pay`,kind:`wechat-pay`,mark:(0,Y.jsx)(F,{})}),(0,Y.jsx)(q,{value:`bank`,kind:`bank`}),(0,Y.jsx)(q,{value:`cash`,kind:`cash`})]})})]})]})}export{nt as default,Ie as meta,Q as texts};
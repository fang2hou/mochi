import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./rotate-ccw-clock-BJ9TNPm_.js";import{t as n}from"./messages-square-DVC12_q_.js";import{t as r}from"./undo-2-BnD3P-_c.js";import{$a as i,Al as a,Au as o,Cs as s,Ds as c,En as ee,Ja as te,Ji as l,Ka as ne,Ld as u,Nl as re,Os as ie,Qa as ae,Ts as oe,Ul as d,Uu as se,Wl as ce,Ya as le,b as f,fn as p,la as ue,lo as de,mn as m,qi as fe,qt as pe,va as me,y as h,zr as he}from"./index-IO3qBKBs.js";import{n as ge,t as _e}from"./chat-thread-Chr55Sxz.js";import{n as ve}from"./page-F8NEBxkq.js";import{i as ye,n as be,t as xe}from"./page-header-BmW8s_qY.js";import{t as Se}from"./prose-BjyTNVRJ.js";import{n as Ce,t as we}from"./change-in-text-uCDQ55dU.js";import{a as Te,l as Ee,r as De,t as Oe}from"./proposed-change-Cs1GB-mW.js";import{n as ke,r as Ae,t as je}from"./resizable-D0geCCNN.js";import{t as Me}from"./round-selection-BhitPqiJ.js";import{t as Ne}from"./version-list-D95JTrWv.js";var g=e(u(),1),_=o(),v={title:{ja:`エージェントと文書を編集`,zh:`协作改稿`,en:`Writing with an agent`},group:`screens`,topic:`app`},y=l({ja:{example:`お知らせを短く、親しみやすく直す`,file:`受付時間のお知らせ`,gap:``,byWords:!1,count:e=>`全文 ${e}文字`,words:{title:`カスタマーサポート受付時間の変更に関するご案内`,greeting:`平素より格別のご高配を賜り、厚く御礼申し上げます。`,why:`お問い合わせの増加に対応するため、このたび`,nameFirst:`カスタマーサポートセンター`,whyEnd:`の体制を見直しました。`,hoursHeading:`変更の内容`,fromBefore:`2月3日（水）`,from:`より`,fromAfter:`、受付時間を1時間延長し、土曜日もお電話を承ります。`,saturday:`受付を行っておりません`,asksHeading:`お客様へのお願い`,busy:`変更直後の3日間は、お電話がつながりにくくなることが予想されます。`,urgent:`お急ぎの場合は、`,nameSecond:`カスタマーサポートセンター`,urgentEnd:`のチャットをご利用ください。`,contract:`ご契約内容の変更をご希望の場合は、1月29日（金）までにお申し出ください。`,detour:`なお、体制の見直しに至った経緯の詳細につきましては、紙幅の都合により、本書面でのご説明を割愛させていただきます。`,sorry:`年末にお電話をお待たせしてしまったこと、担当一同たいへん申し訳なく思っております。`,reply:``,closing:`今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。`},table:`受付時間`,day:`曜日`,until:`2月2日まで`,since:`2月3日から`,weekdays:`月〜金`,weekdaysUntil:`9:00〜18:00`,weekdaysSince:`9:00〜19:00`,saturdays:`土`,saturdaysSince:`10:00〜17:00`,sundays:`日・祝`,closed:`お休み`,changes:{title:{label:`タイトル`,after:`サポートの受付時間が長くなります`,reason:`何が変わるのかが、件名だけで伝わります。`,again:`土曜日もお電話いただけます`},greeting:{label:`冒頭のあいさつ`,after:`いつもご利用いただき、ありがとうございます。`,reason:`定型のあいさつを、普段の言葉にしました。`,again:`いつもありがとうございます。`},name:{label:`窓口の呼び方（2か所）`,after:`サポート窓口`,reason:`お客様向けページの呼び方にそろえます。`},from:{label:`「より」を「から」に`,after:`から`,reason:`話し言葉に近い言い方です。`},saturday:{label:`表：土曜日の欄`,after:`お休み`,reason:`すぐ下の「日・祝」と同じ書き方にします。`},detour:{label:`経緯を省く段落`,after:``,reason:`「書かない」と断るだけの段落なので、なくても困りません。`},sorry:{label:`年末のお詫び`,after:`年末はお電話をお待たせして、申し訳ありませんでした。`,reason:`短くするなら、この形です。`,again:`年末はお待たせしました。申し訳ありません。`},reply:{label:`問い合わせ先の段落`,after:`ご不明な点は、このメールにそのままご返信ください。1営業日以内にお答えします。`,reason:`読み終えたあと、どこに聞けばよいかがわかります。`,again:`ご不明な点は、このメールにご返信ください。`}},shorter:{busy:`変更後の3日間は、お電話がつながりにくいかもしれません。`,contract:`ご契約の変更は、1月29日（金）までにご連絡ください。`,closing:`これからもよろしくお願いいたします。`},wish:`もっと短く、親しみやすくしてください`,steps:[`お知らせを最後まで読みました`,`過去のお知らせ2件で言い回しを確かめました`,`直し方を8か所にまとめました`],running:`お知らせを読んでいます`,ran:`直し方をまとめました`,answer:`8か所の直し方を提案しました。堅い言い回しをほどき、なくても困らない段落を1つ外しています。`,chat:`エージェント`,askAgent:`エージェントに頼む`,close:`閉じる`,placeholder:`直したいことを入力`,onlyHere:`本文で直したい箇所を選ぶと、そこだけを書き直します。`,short:`短く`,soft:`やわらかく`,how:`どう直しますか？`,passage:`選んだ箇所の書き直し`,asked:(e,t)=>`「${e}」を${t}`,rewritten:`書き直しました。本文で確かめてください。`,rewrittenReason:`選んだ箇所だけを直しました。`,asItIs:`ここはもう十分に短く、これ以上削ると意味が変わるため、そのままにしました。`,open:e=>`提案 ${e}件`,apart:e=>`手入力の${e}文は変えずに残しました。`,leaveAll:`すべて元のまま`,done:(e,t)=>t===0?`${e}か所を反映しました。`:`${e}か所を反映し、${t}か所は元のままです。`,unchanged:`文面は元のままです。`,back:`変更前の文面に戻す`,wentBack:`変更前の文面に戻しました。`,versions:`履歴`,original:`変更前の文面`,revised:`短く、親しみやすく`,returned:`変更前に戻した文面`,looking:`以前の版を表示しています`,toLatest:`最新に戻る`,bringBack:`この版に戻す`},zh:{example:`把通知改得更短、更亲切`,file:`受理时间调整通知`,gap:``,byWords:!1,count:e=>`全文 ${e} 字`,words:{title:`关于调整客户服务受理时间的通知`,greeting:`承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。`,why:`为应对咨询量的增长，我们近期调整了`,nameFirst:`客户服务支持中心`,whyEnd:`的安排。`,hoursHeading:`调整内容`,fromBefore:``,from:`兹定于`,fromAfter:` 2 月 3 日（周三）起，受理时间延长一小时，周六也可拨打电话咨询。`,saturday:`暂不提供受理服务`,asksHeading:`温馨提示`,busy:`调整后的前三天，预计电话线路将较为繁忙。`,urgent:`如有急事，请通过在线聊天联系`,nameSecond:`客户服务支持中心`,urgentEnd:`。`,contract:`如需变更合同内容，请于 1 月 29 日（周五）前提出申请。`,detour:`另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。`,sorry:`年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。`,reply:``,closing:`今后仍望各位客户一如既往地给予支持与厚爱。`},table:`受理时间`,day:`日期`,until:`2 月 2 日前`,since:`2 月 3 日起`,weekdays:`周一至周五`,weekdaysUntil:`9:00–18:00`,weekdaysSince:`9:00–19:00`,saturdays:`周六`,saturdaysSince:`10:00–17:00`,sundays:`周日及节假日`,closed:`休息`,changes:{title:{label:`标题`,after:`客服时间延长了`,reason:`只看标题就知道变了什么。`,again:`周六也能打电话找客服了`},greeting:{label:`开头的问候`,after:`感谢您一直以来的支持。`,reason:`把套话换成了平时说的话。`,again:`感谢您的支持。`},name:{label:`客服的叫法（2 处）`,after:`客服团队`,reason:`和官网上的叫法保持一致。`},from:{label:`“兹定于”改为“从”`,after:`从`,reason:`更接近口语。`},saturday:{label:`表格：周六一栏`,after:`休息`,reason:`和下一行“周日及节假日”的写法统一。`},detour:{label:`说明缘由的段落`,after:``,reason:`这一段只说了“不作说明”，删掉也不影响理解。`},sorry:{label:`年底的致歉`,after:`年底让您在电话里久等了，非常抱歉。`,reason:`如果要缩短，可以这样写。`,again:`年底让您久等了，抱歉。`},reply:{label:`联系方式`,after:`如有疑问，直接回复这封邮件即可，我们会在一个工作日内答复。`,reason:`读完之后，知道该去哪里问。`,again:`如有疑问，直接回复这封邮件即可。`}},shorter:{busy:`调整后的前三天，电话可能不太容易接通。`,contract:`如需变更合同，请在 1 月 29 日（周五）前联系我们。`,closing:`今后也请多多关照。`},wish:`改得短一些，语气亲切一点`,steps:[`通读了整篇通知`,`参考了过去两份通知的语气`,`整理出 8 处修改建议`],running:`正在阅读通知`,ran:`已读完并整理好建议`,answer:`我提了 8 处修改建议：把生硬的说法改得自然，并去掉一段可有可无的内容。`,chat:`Agent`,askAgent:`让 Agent 修改`,close:`关闭`,placeholder:`想怎么改？`,onlyHere:`在正文里选中要改的地方，我就只改那一处。`,short:`更短`,soft:`更亲切`,how:`希望怎么改？`,passage:`所选内容的改写`,asked:(e,t)=>`把“${e}”改得${t}`,rewritten:`改好了，请在正文里确认。`,rewrittenReason:`只改了您选中的地方。`,asItIs:`这一处已经很短了，再删意思就会变，所以保留原样。`,open:e=>`${e} 条建议`,apart:e=>`您亲手写的 ${e} 句没有改动。`,leaveAll:`全部保留原文`,done:(e,t)=>t===0?`已采纳 ${e} 处修改。`:`已采纳 ${e} 处修改，${t} 处保留原文。`,unchanged:`正文保持原样。`,back:`恢复修改前的版本`,wentBack:`已恢复修改前的版本。`,versions:`历史版本`,original:`修改前`,revised:`更短、更亲切`,returned:`恢复到修改前`,looking:`正在查看之前的版本`,toLatest:`回到最新版本`,bringBack:`恢复这一版`},en:{example:`Make a notice shorter and friendlier`,file:`Support hours notice`,gap:` `,byWords:!0,count:e=>`${e} words`,words:{title:`Notice Regarding Changes to Customer Support Hours`,greeting:`We would like to take this opportunity to express our sincere gratitude for your continued patronage.`,why:`Following a rise in inquiries, we have reorganized `,nameFirst:`the Customer Support Center`,whyEnd:`.`,hoursHeading:`What is changing`,fromBefore:``,from:`Commencing`,fromAfter:` Wednesday, February 3, phone lines stay open one hour longer, and on Saturdays too.`,saturday:`Not in operation`,asksHeading:`Before you call`,busy:`It is anticipated that wait times may be longer than usual during the first three days.`,urgent:`If it’s urgent, you can reach `,nameSecond:`the Customer Support Center`,urgentEnd:` by chat.`,contract:`Should you wish to amend your contract, kindly submit your request by Friday, January 29.`,detour:`For reasons of space, a detailed account of the circumstances leading to this reorganization has been omitted from the present notice.`,sorry:`We kept many of you waiting on the phone in December, and everyone on the team feels terrible about it.`,reply:``,closing:`We remain at your disposal and look forward to continuing to serve you.`},table:`Phone hours`,day:`Day`,until:`Until Feb 2`,since:`From Feb 3`,weekdays:`Mon–Fri`,weekdaysUntil:`9 AM–6 PM`,weekdaysSince:`9 AM–7 PM`,saturdays:`Saturday`,saturdaysSince:`10 AM–5 PM`,sundays:`Sunday`,closed:`Closed`,changes:{title:{label:`Title`,after:`We’re now open longer`,reason:`The subject line alone now says what changes.`,again:`You can now call us on Saturdays`},greeting:{label:`Opening line`,after:`Thank you for being with us.`,reason:`Says the same thing in everyday words.`,again:`Thanks for being a customer.`},name:{label:`Name of the team (2 places)`,after:`our support team`,reason:`Matches the name on the help pages.`},from:{label:`“Commencing” to “From”`,after:`From`,reason:`Closer to how people talk.`},saturday:{label:`Table: Saturday`,after:`Closed`,reason:`Same wording as the Sunday row below.`},detour:{label:`Paragraph on the background`,after:``,reason:`It only says that something is left out, so nobody will miss it.`},sorry:{label:`Apology for December`,after:`We’re sorry for the long waits in December.`,reason:`If you want it shorter, this keeps the apology.`,again:`Sorry about the long waits in December.`},reply:{label:`Where to ask`,after:`Any questions? Just reply to this email and we’ll answer within one business day.`,reason:`Tells readers what to do next.`,again:`Any questions? Just reply to this email.`}},shorter:{busy:`Expect longer waits in the first three days.`,contract:`To change your contract, write to us by Friday, January 29.`,closing:`We look forward to hearing from you.`},wish:`Make it shorter and friendlier`,steps:[`Read the whole notice`,`Checked the tone of two earlier notices`,`Put together 8 changes`],running:`Reading the notice`,ran:`Changes are ready`,answer:`I suggest 8 changes: plainer wording throughout, and one paragraph gone that nobody will miss.`,chat:`Agent`,askAgent:`Ask the agent`,close:`Close`,placeholder:`What should change?`,onlyHere:`Select a passage in the text and I’ll rewrite just that.`,short:`Shorter`,soft:`Friendlier`,how:`What should change?`,passage:`Passage you selected`,asked:(e,t)=>`“${e}” – ${t}`,rewritten:`Done. Have a look at it in the text.`,rewrittenReason:`Only the passage you selected has changed.`,asItIs:`This is already short. Cutting more would change what it says, so I left it.`,open:e=>e===1?`1 suggestion`:`${e} suggestions`,apart:e=>e===1?`The sentence you wrote yourself is untouched.`:`The ${e} sentences you wrote yourself are untouched.`,leaveAll:`Keep all as is`,done:(e,t)=>t===0?`${e} ${e===1?`change`:`changes`} made.`:`${e} ${e===1?`change`:`changes`} made, ${t} left as it was.`,unchanged:`The text is as it was.`,back:`Go back to the version before`,wentBack:`The notice is back to how it was before.`,versions:`Versions`,original:`Before the changes`,revised:`Shorter and friendlier`,returned:`Back to before`,looking:`You are looking at an earlier version`,toLatest:`Back to latest`,bringBack:`Restore this version`}},`writing-with-agent.texts`),Pe=[{id:`title`,pieces:[`title`],unit:`heading`},{id:`greeting`,pieces:[`greeting`],unit:`sentence`},{id:`name`,pieces:[`nameFirst`,`nameSecond`],unit:`word`},{id:`from`,pieces:[`from`],unit:`word`},{id:`saturday`,pieces:[`saturday`],unit:`value`},{id:`detour`,pieces:[`detour`],unit:`paragraph`},{id:`sorry`,pieces:[`sorry`],unit:`sentence`},{id:`reply`,pieces:[`reply`],unit:`paragraph`}],b={whiteSpace:`nowrap`},x=[`title`,`greeting`,`nameFirst`,`from`,`saturday`,`busy`,`contract`,`detour`,`sorry`,`reply`,`closing`],S=e=>new Promise(t=>setTimeout(t,e)),C=({state:e})=>e===`open`,w=({pieces:e})=>x.indexOf(e[0]??`closing`);function Fe({id:e,text:t}){let[n]=(0,g.useState)(t),r=(0,g.useRef)(null);return(0,g.useLayoutEffect)(()=>{r.current!==null&&r.current.textContent!==t&&(r.current.textContent=t)},[t]),(0,_.jsx)(`span`,{ref:r,"data-piece":e,children:n})}function T({as:e,locked:t,onWrite:n,children:r}){let[i,a]=(0,g.useState)(0),o=(0,g.useRef)([]),s=e=>[...e.querySelectorAll(`[data-piece]`)].map(({dataset:e})=>e.piece??``);return(0,_.jsx)(e,{contentEditable:t?void 0:`plaintext-only`,suppressContentEditableWarning:!0,spellCheck:!1,style:{outline:`none`,whiteSpace:`pre-wrap`},onFocus:({currentTarget:e})=>{o.current=s(e)},onInput:({currentTarget:e})=>{let t=s(e);n(Object.fromEntries(o.current.map(t=>[t,e.querySelector(`[data-piece="${t}"]`)?.textContent??``]))),t.length<o.current.length&&a(i+1)},children:r},i)}function Ie(){let e=fe(y),o=ue(720),[l,u]=(0,g.useState)({words:e.words,changes:[]}),[f,h]=(0,g.useState)([]),[v,x]=(0,g.useState)([]),[Ie,Le]=(0,g.useState)([`sorry`]),[E,D]=(0,g.useState)(),[Re,O]=(0,g.useState)(),[ze,k]=(0,g.useState)([]),[Be,Ve]=(0,g.useState)(e.wish),[A,He]=(0,g.useState)(),[j,Ue]=(0,g.useState)([]),[M,N]=(0,g.useState)(),[We,P]=(0,g.useState)(!1),[F,I]=(0,g.useState)(),[L,Ge]=(0,g.useState)(``),R=(0,g.useRef)(null),Ke=(0,g.useRef)(null),z=(0,g.useRef)(l);(0,g.useEffect)(()=>{z.current=l},[l]),Me(R,{held:F!==void 0}),(0,g.useEffect)(()=>{if(v.length===0)return;let e=window.setTimeout(()=>x([]),1e3);return()=>window.clearTimeout(e)},[v]);let B=j.find(({id:e})=>e===M&&e!==j[0]?.id),{words:V,changes:qe}=B?.work??l,Je=l.changes.filter(C).toSorted((e,t)=>w(e)-w(t)),H=Je.filter(({working:e})=>!e),Ye=A!==void 0&&A<e.steps.length,U=e=>k(t=>[...t,e]),W=(e,t,n)=>Ue(r=>[{id:crypto.randomUUID(),name:e,at:Date.now(),byAgent:t,work:{words:n.words,changes:[]}},...r]),Xe=e=>{u(t=>({...t,words:{...t.words,...e}})),Le(t=>[...new Set([...t,...Object.entries(e).flatMap(([e,t])=>t===z.current.words[e]?[]:e)])])},Ze=async()=>{U({id:`run`,kind:`run`}),j.length===0&&W(e.original,!1,z.current);for(let[t]of e.steps.entries())He(t),await S(1100);for(let{id:t,pieces:n,unit:r}of Pe){let i=z.current.words[n[0]??`closing`],a=e.changes[t];u(e=>({...e,changes:[...e.changes.filter(e=>e.id!==t),{id:t,pieces:n,unit:r,before:i,label:a.label,after:a.after,reason:a.reason,again:`again`in a?a.again:void 0,own:n.some(e=>Ie.includes(e)),state:`open`}]})),await S(110)}He(e.steps.length),U({id:`answer`,kind:`answer`})},G=()=>{We||Ke.current?.focus({preventScroll:!0})},K=(t,n,r)=>{let i=z.current,a=i.changes.map(e=>t.includes(e.id)?{...e,after:r??e.after,state:n}:e),o={words:{...i.words,...Object.fromEntries(a.filter(({id:e,state:n})=>t.includes(e)&&n===`taken`).flatMap(({pieces:e,after:t})=>e.map(e=>[e,t])))},changes:a};h([...f,i]),u(o),x(t),t.length>1&&G();let s=H.findIndex(({id:e})=>e===E),c=[...H.slice(s+1),...H.slice(0,s+1)].filter(({id:e})=>!t.includes(e));if(D(E===void 0||t.length>1?void 0:c[0]?.id),c.every(({own:e})=>e&&t.length>1)){k(e=>[...e.filter(({kind:e})=>e!==`done`),{id:crypto.randomUUID(),kind:`done`}]);let t=j[0]?.work.words;Object.values(o.words).join()!==Object.values(t??{}).join()&&W(e.revised,!0,o)}},Qe=e=>{let t=l.changes.find(t=>t.id===e);t!==void 0&&(h([...f,l]),u({words:{...l.words,...Object.fromEntries(t.pieces.map(e=>[e,t.before]))},changes:l.changes.map(t=>t.id===e?{...t,state:`open`}:t)}),k(e=>e.filter(({kind:e})=>e!==`done`)),D(e),G())},$e=()=>{let e=f.at(-1);if(e===void 0)return;let t=e.changes.find(({id:e,state:t})=>t===`open`&&l.changes.some(t=>t.id===e&&!C(t)));h(f.slice(0,-1)),u(e),k(e=>e.filter(({kind:e})=>e!==`done`)),D(t?.id)},q=t=>{t!==void 0&&(h([...f,l]),u(t.work),D(void 0),N(void 0),G(),W(e.returned,!1,t.work),k(t=>[...t.filter(({kind:e})=>e!==`done`),{id:crypto.randomUUID(),kind:`agent`,text:e.wentBack}]))},et=async e=>{let{id:t,again:n}=e,r=e=>u(n=>({...n,changes:n.changes.map(n=>n.id===t?{...n,...e}:n)}));D(void 0),r({working:!0}),await S(1500),r({working:!1,after:n??e.after,again:void 0}),D(t)},J=async t=>{let n=F;I(void 0),Ge(``);let r=[...R.current?.querySelectorAll(`[data-piece]`)??[]].find(e=>n?.intersectsNode(e))?.dataset.piece;if(r===void 0)return;let i=z.current.words[r];U({id:crypto.randomUUID(),kind:`user`,text:e.asked(i.trim(),t)});let a=`passage-${r}`,o={id:a,pieces:[r],unit:`sentence`,label:e.passage,before:i,after:i,reason:e.rewrittenReason,own:!1,state:`open`,working:!0};u(e=>({...e,changes:[...e.changes.filter(e=>e.id!==a),o]})),await S(1600);let s=e.shorter[r],c=s!==void 0&&s!==i;u(e=>({...e,changes:c?e.changes.map(e=>e.id===a?{...e,after:s,working:!1}:e):e.changes.filter(e=>e.id!==a)})),c&&D(a),U({id:crypto.randomUUID(),kind:`agent`,text:c?e.rewritten:e.asItIs})},tt=()=>{let e=document.getSelection(),t=e!==null&&e.rangeCount>0?e.getRangeAt(0):void 0,n=t!==void 0&&!t.collapsed&&B===void 0&&R.current?.contains(t.commonAncestorContainer)===!0&&t.toString().trim()!==``;I(n?t.cloneRange():void 0)},nt=e=>{N(void 0),P(!1),D(e)},rt=e=>{let t=H.findIndex(({id:e})=>e===E),n=H[((t===-1&&e===-1?0:t)+e+H.length)%H.length];n!==void 0&&D(n.id)},it=t=>{Ve(``),U({id:crypto.randomUUID(),kind:`user`,text:t}),A===void 0?Ze():U({id:crypto.randomUUID(),kind:`agent`,text:e.onlyHere})},Y=e=>{let t=qe.find(t=>t.pieces.includes(e)&&(C(t)||v.includes(t.id)));return t===void 0?(0,_.jsx)(Fe,{id:e,text:V[e]},e):(0,_.jsx)(Te,{id:t.id,before:t.before,after:t.after,unit:t.unit,reason:t.reason,own:t.own,state:t.state,working:t.working??!1,editable:t.unit!==`value`,onTake:e=>K([t.id],`taken`,e),onLeave:()=>K([t.id],`left`),...t.again!==void 0&&{onAskAgain:()=>void et(t)}},e)},at=e=>V[e]!==``||qe.some(t=>t.pieces.includes(e)&&C(t)),X={locked:B!==void 0,onWrite:Xe},ot=Object.values(V).join(` `),st=e.byWords?ot.split(/\s+/).filter(Boolean).length:ot.replaceAll(/\s/g,``).length,Z=l.changes.filter(({state:e})=>e===`taken`).length,ct=l.changes.filter(({state:e})=>e===`left`).length,Q=Je.filter(({own:e})=>e).length,lt=(0,_.jsx)(_e,{label:e.chat,style:{height:`100%`},streaming:Ye,footer:(0,_.jsx)(ee,{value:Be,onValueChange:Ve,placeholder:e.placeholder,maxRows:4,working:Ye,onSend:it}),children:ze.map(t=>(0,_.jsx)(ge,{message:t.id,startsTurn:t.kind===`user`,children:t.kind===`run`?(0,_.jsx)(pe,{runningLabel:e.running,doneLabel:e.ran,steps:e.steps.slice(0,(A??0)+1).map((e,t)=>({id:e,text:e,state:t===A?`running`:`done`}))}):t.kind===`answer`?(0,_.jsxs)(p,{from:`agent`,children:[(0,_.jsx)(m,{children:e.answer}),(0,_.jsx)(Oe,{"aria-label":e.wish,changes:l.changes.toSorted((e,t)=>w(e)-w(t)).map(({id:e,label:t,before:n,after:r,state:i,own:a})=>({id:e,label:t,state:i,own:a,kind:n===``?`new`:r===``?`gone`:`both`})),current:E,lit:Re,onPlace:nt,onPoint:O,onUndo:Qe})]}):t.kind===`done`?(0,_.jsxs)(p,{from:`agent`,children:[(0,_.jsxs)(m,{children:[Z===0?e.unchanged:e.done(Z,ct),Q>0&&e.gap,Q>0&&e.apart(Q)]}),Z>0&&(0,_.jsx)(`div`,{children:(0,_.jsx)(d,{tone:`secondary`,size:`small`,leading:(0,_.jsx)(a,{icon:r}),onClick:()=>q(j.at(-1)),children:e.back})})]}):t.kind===`user`||t.kind===`agent`?(0,_.jsx)(p,{from:t.kind,children:(0,_.jsx)(m,{children:t.text})}):null},t.id))}),ut=B===void 0?H.length>0?`open`:`calm`:`old`,dt={old:(0,_.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--group-gap)`,height:40},children:[(0,_.jsx)(`span`,{style:{flex:1,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:e.looking}),(0,_.jsx)(d,{tone:`quiet`,onClick:()=>N(void 0),children:e.toLatest}),(0,_.jsx)(d,{tone:`primary`,onClick:()=>q(B),children:e.bringBack})]}),open:(0,_.jsx)(De,{form:`bar`,showsKeys:!0,title:e.open(H.length),places:H,current:E,onCurrentChange:D,leaveAllLabel:e.leaveAll,onLeaveAll:()=>K(H.map(({id:e})=>e),`left`),onTakeAll:H.every(({own:e})=>e)?void 0:()=>K(H.filter(({own:e})=>!e).map(({id:e})=>e),`taken`),style:{minHeight:40}}),calm:(0,_.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,height:40,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:[(0,_.jsx)(he,{text:e.count(st)}),o&&(0,_.jsx)(d,{tone:`secondary`,leading:(0,_.jsx)(a,{icon:se}),onClick:()=>P(!0),children:e.askAgent})]})}[ut],$=(0,_.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`100%`},children:[(0,_.jsx)(de,{style:{flex:1,minHeight:0},children:(0,_.jsx)(`div`,{style:{maxWidth:560,margin:`0 auto`,padding:o?`var(--space-10) var(--space-8) var(--space-16) 40px`:`var(--space-16) 48px 64px`},children:(0,_.jsx)(Ce,{ref:Ke,showsKeys:!0,current:E,onCurrentChange:D,lit:Re,onPoint:O,children:(0,_.jsxs)(Se,{ref:R,onPointerUp:tt,onKeyUp:({shiftKey:e})=>e&&tt(),children:[(0,_.jsx)(T,{as:`h1`,...X,children:Y(`title`)}),(0,_.jsxs)(T,{as:`p`,...X,children:[Y(`greeting`),e.gap,Y(`why`),Y(`nameFirst`),Y(`whyEnd`)]}),(0,_.jsx)(T,{as:`h2`,...X,children:Y(`hoursHeading`)}),(0,_.jsxs)(T,{as:`p`,...X,children:[Y(`fromBefore`),Y(`from`),Y(`fromAfter`)]}),(0,_.jsxs)(`table`,{"aria-label":e.table,style:o?{fontSize:`var(--text-note)`}:void 0,children:[(0,_.jsx)(`thead`,{children:(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`col`,children:e.day}),(0,_.jsx)(`th`,{scope:`col`,children:e.until}),(0,_.jsx)(`th`,{scope:`col`,children:e.since})]})}),(0,_.jsxs)(`tbody`,{children:[(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`row`,style:b,children:e.weekdays}),(0,_.jsx)(`td`,{style:b,children:e.weekdaysUntil}),(0,_.jsx)(`td`,{style:b,children:e.weekdaysSince})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`row`,style:b,children:e.saturdays}),(0,_.jsx)(`td`,{children:Y(`saturday`)}),(0,_.jsx)(`td`,{style:b,children:e.saturdaysSince})]}),(0,_.jsx)(we,{of:`saturday`,colSpan:3}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`row`,style:b,children:e.sundays}),(0,_.jsx)(`td`,{children:e.closed}),(0,_.jsx)(`td`,{children:e.closed})]})]})]}),(0,_.jsx)(T,{as:`h2`,...X,children:Y(`asksHeading`)}),(0,_.jsxs)(`ul`,{children:[(0,_.jsx)(T,{as:`li`,...X,children:Y(`busy`)}),(0,_.jsxs)(T,{as:`li`,...X,children:[Y(`urgent`),Y(`nameSecond`),Y(`urgentEnd`)]}),(0,_.jsx)(T,{as:`li`,...X,children:Y(`contract`)})]}),at(`detour`)&&(0,_.jsx)(T,{as:`p`,...X,children:Y(`detour`)}),(0,_.jsx)(T,{as:`p`,...X,children:Y(`sorry`)}),at(`reply`)&&(0,_.jsx)(T,{as:`p`,...X,children:Y(`reply`)}),(0,_.jsx)(T,{as:`p`,...X,children:Y(`closing`)})]})})})}),(0,_.jsx)(`div`,{style:{padding:`var(--space-5) var(--space-8)`,borderBlockStart:`1px solid var(--color-border)`},children:(0,_.jsx)(re,{value:ut,children:dt})})]});return(0,_.jsxs)(`div`,{style:{height:o?680:760},onKeyDown:Ee({onNext:()=>rt(1),onPrevious:()=>rt(-1),onTake:()=>{E!==void 0&&K([E],`taken`)},onLeave:()=>{E!==void 0&&K([E],`left`)},onUndo:$e}),children:[(0,_.jsxs)(ve,{style:{background:`var(--color-surface)`},children:[(0,_.jsxs)(xe,{children:[(0,_.jsx)(ye,{title:e.file}),(0,_.jsxs)(be,{children:[j.length>1&&(0,_.jsxs)(s,{children:[(0,_.jsx)(ie,{render:o?(0,_.jsx)(ce,{label:e.versions,children:(0,_.jsx)(a,{icon:t})}):(0,_.jsx)(d,{tone:`quiet`,leading:(0,_.jsx)(a,{icon:t}),children:e.versions})}),(0,_.jsxs)(oe,{padded:!0,align:`end`,children:[(0,_.jsx)(c,{children:e.versions}),(0,_.jsx)(Ne,{versions:j,...M!==void 0&&{shown:M},onShow:N,onReturn:e=>q(j.find(t=>t.id===e))})]})]}),o&&(0,_.jsx)(ce,{label:e.chat,tooltipAlign:`end`,onClick:()=>P(!0),children:(0,_.jsx)(a,{icon:n})})]})]}),o?(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`div`,{style:{flex:1,minHeight:0},children:$}),(0,_.jsx)(ne,{side:`bottom`,open:We,onOpenChange:P,children:(0,_.jsxs)(le,{style:{height:`min(620px, 88dvh)`},children:[(0,_.jsxs)(ae,{children:[(0,_.jsx)(i,{children:e.chat}),(0,_.jsx)(te,{label:e.close})]}),(0,_.jsx)(`div`,{style:{flex:1,minHeight:0},children:lt})]})})]}):(0,_.jsxs)(Ae,{style:{flex:1,minHeight:0},children:[(0,_.jsx)(ke,{minSize:440,style:{height:`100%`},children:$}),(0,_.jsx)(je,{}),(0,_.jsx)(ke,{defaultSize:340,minSize:280,maxSize:440,style:{height:`100%`},children:lt})]})]}),(0,_.jsx)(s,{open:F!==void 0,onOpenChange:e=>{e||I(void 0)},children:(0,_.jsx)(oe,{anchor:()=>F===void 0?null:{getBoundingClientRect:()=>F.getBoundingClientRect(),getClientRects:()=>F.getClientRects(),contextElement:R.current??void 0},"aria-label":e.passage,side:`top`,sideOffset:8,children:(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--control-gap)`},children:[(0,_.jsx)(d,{tone:`plain`,size:`small`,leading:(0,_.jsx)(a,{icon:se}),onClick:()=>void J(e.short),children:e.short}),(0,_.jsx)(d,{tone:`plain`,size:`small`,onClick:()=>void J(e.soft),children:e.soft}),(0,_.jsx)(me,{size:`small`,"aria-label":e.how,placeholder:e.how,value:L,onValueChange:Ge,onEnter:()=>{L.trim()!==``&&J(L.trim())},style:{width:200}})]})})})]})}function Le(){let e=fe(y);return(0,_.jsx)(f,{children:(0,_.jsx)(h,{id:`writing`,code:{ja:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Message, MessageContent } from "./ui/message";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Prose } from "./ui/prose";
import { changeKeys, ChangeSlot, ProposedChanges } from "./ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { useRoundSelection } from "./ui/round-selection";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { useNarrow } from "./ui/use-narrow";
import { VersionList } from "./ui/version-list";

type PieceId =
  | "title"
  | "greeting"
  | "why"
  | "nameFirst"
  | "whyEnd"
  | "hoursHeading"
  | "fromBefore"
  | "from"
  | "fromAfter"
  | "saturday"
  | "asksHeading"
  | "busy"
  | "urgent"
  | "nameSecond"
  | "urgentEnd"
  | "contract"
  | "detour"
  | "sorry"
  | "reply"
  | "closing";

type Words = Readonly<Record<PieceId, string>>;

interface Change {
  readonly id: string;
  readonly pieces: readonly PieceId[];
  readonly unit: ChangeUnit;
  readonly label: string;
  readonly before: string;
  readonly after: string;
  readonly reason: string;
  readonly again?: string | undefined;
  readonly own: boolean;
  readonly state: "open" | "taken" | "left";
  readonly working?: boolean;
}

interface Work {
  readonly words: Words;
  readonly changes: readonly Change[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user"; readonly text: string }
  | { readonly kind: "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" | "done" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly work: Work;
}

const plan = [
  { id: "title", pieces: ["title"], unit: "heading" },
  { id: "greeting", pieces: ["greeting"], unit: "sentence" },
  { id: "name", pieces: ["nameFirst", "nameSecond"], unit: "word" },
  { id: "from", pieces: ["from"], unit: "word" },
  { id: "saturday", pieces: ["saturday"], unit: "value" },
  { id: "detour", pieces: ["detour"], unit: "paragraph" },
  { id: "sorry", pieces: ["sorry"], unit: "sentence" },
  { id: "reply", pieces: ["reply"], unit: "paragraph" },
] as const;

const whole: CSSProperties = { whiteSpace: "nowrap" };

const order: readonly PieceId[] = [
  "title",
  "greeting",
  "nameFirst",
  "from",
  "saturday",
  "busy",
  "contract",
  "detour",
  "sorry",
  "reply",
  "closing",
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const placeOf = ({ pieces }: Change) => order.indexOf(pieces[0] ?? "closing");

interface PieceProps {
  readonly id: PieceId;
  readonly text: string;
}

function Piece({ id, text }: PieceProps) {
  const [first] = useState(text);
  const element = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (element.current !== null && element.current.textContent !== text)
      element.current.textContent = text;
  }, [text]);
  return (
    <span ref={element} data-piece={id}>
      {first}
    </span>
  );
}

interface PassageProps {
  readonly as: "h1" | "h2" | "p" | "li";
  readonly locked: boolean;
  readonly onWrite: (words: Partial<Words>) => void;
  readonly children: ReactNode;
}

function Passage({ as: Tag, locked, onWrite, children }: PassageProps) {
  const [edition, setEdition] = useState(0);
  const ids = useRef<readonly string[]>([]);
  const idsIn = (element: HTMLElement) =>
    [...element.querySelectorAll<HTMLElement>("[data-piece]")].map(
      ({ dataset }) => dataset["piece"] ?? "",
    );
  return (
    <Tag
      key={edition}
      contentEditable={locked ? undefined : "plaintext-only"}
      suppressContentEditableWarning
      spellCheck={false}
      style={{ outline: "none", whiteSpace: "pre-wrap" }}
      onFocus={({ currentTarget }) => {
        ids.current = idsIn(currentTarget);
      }}
      onInput={({ currentTarget }: FormEvent<HTMLElement>) => {
        const left = idsIn(currentTarget);
        onWrite(
          Object.fromEntries(
            ids.current.map((id) => [
              id,
              currentTarget.querySelector(\`[data-piece="\${id}"]\`)
                ?.textContent ?? "",
            ]),
          ),
        );
        if (left.length < ids.current.length) setEdition(edition + 1);
      }}
    >
      {children}
    </Tag>
  );
}

export function Writing() {
  const isPhone = useNarrow(720);
  const [work, setWork] = useState<Work>({
    words: {
      title: "カスタマーサポート受付時間の変更に関するご案内",
      greeting: "平素より格別のご高配を賜り、厚く御礼申し上げます。",
      why: "お問い合わせの増加に対応するため、このたび",
      nameFirst: "カスタマーサポートセンター",
      whyEnd: "の体制を見直しました。",
      hoursHeading: "変更の内容",
      fromBefore: "2月3日（水）",
      from: "より",
      fromAfter: "、受付時間を1時間延長し、土曜日もお電話を承ります。",
      saturday: "受付を行っておりません",
      asksHeading: "お客様へのお願い",
      busy: "変更直後の3日間は、お電話がつながりにくくなることが予想されます。",
      urgent: "お急ぎの場合は、",
      nameSecond: "カスタマーサポートセンター",
      urgentEnd: "のチャットをご利用ください。",
      contract:
        "ご契約内容の変更をご希望の場合は、1月29日（金）までにお申し出ください。",
      detour:
        "なお、体制の見直しに至った経緯の詳細につきましては、紙幅の都合により、本書面でのご説明を割愛させていただきます。",
      sorry:
        "年末にお電話をお待たせしてしまったこと、担当一同たいへん申し訳なく思っております。",
      reply: "",
      closing: "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
    },
    changes: [],
  });
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(["sorry"]);
  const [current, setCurrent] = useState<string>();
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>([]);
  const [wish, setWish] = useState("もっと短く、親しみやすくしてください");
  const [step, setStep] = useState<number>();
  const [versions, setVersions] = useState<readonly Version[]>([]);
  const [shown, setShown] = useState<string>();
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [marked, setMarked] = useState<Range>();
  const [how, setHow] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const now = useRef(work);
  useEffect(() => {
    now.current = work;
  }, [work]);
  useRoundSelection(paper, { held: marked !== undefined });
  useEffect(() => {
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => setSettled([]), 1000);
    return () => window.clearTimeout(timer);
  }, [settled]);

  const old = versions.find(({ id }) => id === shown && id !== versions[0]?.id);
  const { words, changes } = old?.work ?? work;
  const open = work.changes
    .filter(isOpen)
    .toSorted((one, other) => placeOf(one) - placeOf(other));
  const ready = open.filter(({ working }) => !working);
  const isRunning = step !== undefined && step < 3;

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const keep = (name: string, byAgent: boolean, next: Work) =>
    setVersions((all) => [
      {
        id: crypto.randomUUID(),
        name,
        at: Date.now(),
        byAgent,
        work: { words: next.words, changes: [] },
      },
      ...all,
    ]);

  const write = (next: Partial<Words>) => {
    setWork((before) => ({ ...before, words: { ...before.words, ...next } }));
    setWritten((all) => [
      ...new Set([
        ...all,
        ...Object.entries(next).flatMap(([id, text]) =>
          text === now.current.words[id as PieceId] ? [] : id,
        ),
      ]),
    ]);
  };

  // What an app asks its server for.
  const run = async () => {
    say({ id: "run", kind: "run" });
    if (versions.length === 0) keep("変更前の文面", false, now.current);
    for (const [index] of [
      "お知らせを最後まで読みました",
      "過去のお知らせ2件で言い回しを確かめました",
      "直し方を8か所にまとめました",
    ].entries()) {
      setStep(index);
      await wait(1100);
    }
    for (const { id, pieces, unit } of plan) {
      const before = now.current.words[pieces[0] ?? "closing"];
      const planned = {
        title: {
          label: "タイトル",
          after: "サポートの受付時間が長くなります",
          reason: "何が変わるのかが、件名だけで伝わります。",
          again: "土曜日もお電話いただけます",
        },
        greeting: {
          label: "冒頭のあいさつ",
          after: "いつもご利用いただき、ありがとうございます。",
          reason: "定型のあいさつを、普段の言葉にしました。",
          again: "いつもありがとうございます。",
        },
        name: {
          label: "窓口の呼び方（2か所）",
          after: "サポート窓口",
          reason: "お客様向けページの呼び方にそろえます。",
        },
        from: {
          label: "「より」を「から」に",
          after: "から",
          reason: "話し言葉に近い言い方です。",
        },
        saturday: {
          label: "表：土曜日の欄",
          after: "お休み",
          reason: "すぐ下の「日・祝」と同じ書き方にします。",
        },
        detour: {
          label: "経緯を省く段落",
          after: "",
          reason: "「書かない」と断るだけの段落なので、なくても困りません。",
        },
        sorry: {
          label: "年末のお詫び",
          after: "年末はお電話をお待たせして、申し訳ありませんでした。",
          reason: "短くするなら、この形です。",
          again: "年末はお待たせしました。申し訳ありません。",
        },
        reply: {
          label: "問い合わせ先の段落",
          after:
            "ご不明な点は、このメールにそのままご返信ください。1営業日以内にお答えします。",
          reason: "読み終えたあと、どこに聞けばよいかがわかります。",
          again: "ご不明な点は、このメールにご返信ください。",
        },
      }[id];
      setWork((work) => ({
        ...work,
        changes: [
          ...work.changes.filter((each) => each.id !== id),
          {
            id,
            pieces,
            unit,
            before,
            label: planned.label,
            after: planned.after,
            reason: planned.reason,
            again: "again" in planned ? planned.again : undefined,
            own: pieces.some((piece) => written.includes(piece)),
            state: "open",
          },
        ],
      }));
      await wait(110);
    }
    setStep(3);
    say({ id: "answer", kind: "answer" });
  };

  // The button that was pressed is gone with what it did, and the keys go on from the text.
  const goToText = () => {
    if (!chatIsOpen) text.current?.focus({ preventScroll: true });
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: string,
  ) => {
    const before = now.current;
    const decided = before.changes.map((change) =>
      ids.includes(change.id)
        ? { ...change, after: edited ?? change.after, state }
        : change,
    );
    const next: Work = {
      words: {
        ...before.words,
        ...Object.fromEntries(
          decided
            .filter(({ id, state }) => ids.includes(id) && state === "taken")
            .flatMap(({ pieces, after }) =>
              pieces.map((piece) => [piece, after]),
            ),
        ),
      },
      changes: decided,
    };
    setPast([...past, before]);
    setWork(next);
    setSettled(ids);
    if (ids.length > 1) goToText();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    setCurrent(
      current === undefined || ids.length > 1 ? undefined : left[0]?.id,
    );
    const isDone = left.every(({ own }) => own && ids.length > 1);
    if (isDone) {
      setEntries((all) => [
        ...all.filter(({ kind }) => kind !== "done"),
        { id: crypto.randomUUID(), kind: "done" },
      ]);
      const last = versions[0]?.work.words;
      if (Object.values(next.words).join() !== Object.values(last ?? {}).join())
        keep("短く、親しみやすく", true, next);
    }
  };

  const reopen = (id: string) => {
    const change = work.changes.find((each) => each.id === id);
    if (change === undefined) return;
    setPast([...past, work]);
    setWork({
      words: {
        ...work.words,
        ...Object.fromEntries(
          change.pieces.map((piece) => [piece, change.before]),
        ),
      },
      changes: work.changes.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    });
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(id);
    goToText();
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined) return;
    const back = before.changes.find(
      ({ id, state }) =>
        state === "open" &&
        work.changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setWork(before);
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(back?.id);
  };
  const returnTo = (version: Version | undefined) => {
    if (version === undefined) return;
    setPast([...past, work]);
    setWork(version.work);
    setCurrent(undefined);
    setShown(undefined);
    goToText();
    keep("変更前に戻した文面", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "変更前の文面に戻しました。",
      },
    ]);
  };

  const askAgain = async (change: Change) => {
    const { id, again } = change;
    const put = (next: Partial<Change>) =>
      setWork((work) => ({
        ...work,
        changes: work.changes.map((each) =>
          each.id === id ? { ...each, ...next } : each,
        ),
      }));
    setCurrent(undefined);
    put({ working: true });
    await wait(1500);
    put({ working: false, after: again ?? change.after, again: undefined });
    setCurrent(id);
  };

  const askFor = async (wanted: string) => {
    const range = marked;
    setMarked(undefined);
    setHow("");
    const piece = [
      ...(paper.current?.querySelectorAll<HTMLElement>("[data-piece]") ?? []),
    ].find((each) => range?.intersectsNode(each))?.dataset["piece"] as
      PieceId | undefined;
    if (piece === undefined) return;
    const before = now.current.words[piece];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`「\${before.trim()}」を\${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "選んだ箇所の書き直し",
      before,
      after: before,
      reason: "選んだ箇所だけを直しました。",
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = {
      busy: "変更後の3日間は、お電話がつながりにくいかもしれません。",
      contract: "ご契約の変更は、1月29日（金）までにご連絡ください。",
      closing: "これからもよろしくお願いいたします。",
    };
    const after = shorter[piece];
    const isNew = after !== undefined && after !== before;
    setWork((work) => ({
      ...work,
      changes: isNew
        ? work.changes.map((each) =>
            each.id === id ? { ...each, after, working: false } : each,
          )
        : work.changes.filter((each) => each.id !== id),
    }));
    if (isNew) setCurrent(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: isNew
        ? "書き直しました。本文で確かめてください。"
        : "ここはもう十分に短く、これ以上削ると意味が変わるため、そのままにしました。",
    });
  };

  const noteSelection = () => {
    const selection = document.getSelection();
    const range =
      selection !== null && selection.rangeCount > 0
        ? selection.getRangeAt(0)
        : undefined;
    const isIn =
      range !== undefined &&
      !range.collapsed &&
      old === undefined &&
      paper.current?.contains(range.commonAncestorContainer) === true &&
      range.toString().trim() !== "";
    setMarked(isIn ? range.cloneRange() : undefined);
  };

  const goTo = (id: string) => {
    setShown(undefined);
    setChatIsOpen(false);
    setCurrent(id);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    const next = ready[(from + by + ready.length) % ready.length];
    if (next !== undefined) setCurrent(next.id);
  };
  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (step === undefined) void run();
    else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "本文で直したい箇所を選ぶと、そこだけを書き直します。",
      });
  };

  const piece = (id: PieceId) => {
    const change = changes.find(
      (each) =>
        each.pieces.includes(id) && (isOpen(each) || settled.includes(each.id)),
    );
    if (change === undefined)
      return <Piece key={id} id={id} text={words[id]} />;
    return (
      <ProposedChange
        key={id}
        id={change.id}
        before={change.before}
        after={change.after}
        unit={change.unit}
        reason={change.reason}
        own={change.own}
        state={change.state}
        working={change.working ?? false}
        editable={change.unit !== "value"}
        onTake={(edited) => settle([change.id], "taken", edited)}
        onLeave={() => settle([change.id], "left")}
        {...(change.again !== undefined && {
          onAskAgain: () => void askAgain(change),
        })}
      />
    );
  };
  const isThere = (id: PieceId) =>
    words[id] !== "" ||
    changes.some((each) => each.pieces.includes(id) && isOpen(each));
  const passage = { locked: old !== undefined, onWrite: write } as const;

  const letters = Object.values(words).join(" ");
  const count = false
    ? letters.split(/\\s+/).filter(Boolean).length
    : letters.replaceAll(/\\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label="エージェント"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="直したいことを入力"
          maxRows={4}
          working={isRunning}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <AgentSteps
              runningLabel="お知らせを読んでいます"
              doneLabel="直し方をまとめました"
              steps={[
                "お知らせを最後まで読みました",
                "過去のお知らせ2件で言い回しを確かめました",
                "直し方を8か所にまとめました",
              ]
                .slice(0, (step ?? 0) + 1)
                .map((text, index) => ({
                  id: text,
                  text,
                  state: index === step ? "running" : "done",
                }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                8か所の直し方を提案しました。堅い言い回しをほどき、なくても困らない段落を1つ外しています。
              </MessageContent>
              <ChangeList
                aria-label="もっと短く、親しみやすくしてください"
                changes={work.changes
                  .toSorted((one, other) => placeOf(one) - placeOf(other))
                  .map(({ id, label, before, after, state, own }) => ({
                    id,
                    label,
                    state,
                    own,
                    kind:
                      before === "" ? "new" : after === "" ? "gone" : "both",
                  }))}
                current={current}
                lit={lit}
                onPlace={goTo}
                onPoint={setLit}
                onUndo={reopen}
              />
            </Message>
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken === 0
                  ? "文面は元のままです。"
                  : left === 0
                    ? \`\${taken}か所を反映しました。\`
                    : \`\${taken}か所を反映し、\${left}か所は元のままです。\`}
                {untouched > 0 && ""}
                {untouched > 0 &&
                  \`手入力の\${untouched}文は変えずに残しました。\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    変更前の文面に戻す
                  </Button>
                </div>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const mode = old !== undefined ? "old" : ready.length > 0 ? "open" : "calm";
  const foot = {
    old: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--group-gap)",
          height: 40,
        }}
      >
        <span
          style={{
            flex: 1,
            color: "var(--color-text-2)",
            fontSize: "var(--text-note)",
          }}
        >
          以前の版を表示しています
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          最新に戻る
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          この版に戻す
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`提案 \${ready.length}件\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="すべて元のまま"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={
          ready.every(({ own }) => own)
            ? undefined
            : () =>
                settle(
                  ready.filter(({ own }) => !own).map(({ id }) => id),
                  "taken",
                )
        }
        style={{ minHeight: 40 }}
      />
    ),
    calm: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 40,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        <TextMorph text={\`全文 \${count}文字\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            エージェントに頼む
          </Button>
        )}
      </div>
    ),
  }[mode];

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ScrollArea style={{ flex: 1, minHeight: 0 }}>
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: isPhone
              ? "var(--space-10) var(--space-8) var(--space-16) 40px"
              : "var(--space-16) 48px 64px",
          }}
        >
          <ProposedChanges
            ref={text}
            showsKeys
            current={current}
            onCurrentChange={setCurrent}
            lit={lit}
            onPoint={setLit}
          >
            <Prose
              ref={paper}
              onPointerUp={noteSelection}
              onKeyUp={({ shiftKey }) => shiftKey && noteSelection()}
            >
              <Passage as="h1" {...passage}>
                {piece("title")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("greeting")}

                {piece("why")}
                {piece("nameFirst")}
                {piece("whyEnd")}
              </Passage>
              <Passage as="h2" {...passage}>
                {piece("hoursHeading")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("fromBefore")}
                {piece("from")}
                {piece("fromAfter")}
              </Passage>
              <table
                aria-label="受付時間"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">曜日</th>
                    <th scope="col">2月2日まで</th>
                    <th scope="col">2月3日から</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      月〜金
                    </th>
                    <td style={whole}>9:00〜18:00</td>
                    <td style={whole}>9:00〜19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      土
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00〜17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      日・祝
                    </th>
                    <td>お休み</td>
                    <td>お休み</td>
                  </tr>
                </tbody>
              </table>
              <Passage as="h2" {...passage}>
                {piece("asksHeading")}
              </Passage>
              <ul>
                <Passage as="li" {...passage}>
                  {piece("busy")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("urgent")}
                  {piece("nameSecond")}
                  {piece("urgentEnd")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("contract")}
                </Passage>
              </ul>
              {isThere("detour") && (
                <Passage as="p" {...passage}>
                  {piece("detour")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("sorry")}
              </Passage>
              {isThere("reply") && (
                <Passage as="p" {...passage}>
                  {piece("reply")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("closing")}
              </Passage>
            </Prose>
          </ProposedChanges>
        </div>
      </ScrollArea>
      <div
        style={{
          padding: "var(--space-5) var(--space-8)",
          borderBlockStart: "1px solid var(--color-border)",
        }}
      >
        <ContentTransition value={mode}>{foot}</ContentTransition>
      </div>
    </div>
  );

  return (
    <div
      style={{ height: isPhone ? 680 : 760 }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => {
          if (current !== undefined) settle([current], "taken");
        },
        onLeave: () => {
          if (current !== undefined) settle([current], "left");
        },
        onUndo: undo,
      })}
    >
      <Page style={{ background: "var(--color-surface)" }}>
        <PageHeader>
          <PageTitle title="受付時間のお知らせ" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="履歴">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        履歴
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>履歴</PopoverTitle>
                  <VersionList
                    versions={versions}
                    {...(shown !== undefined && { shown })}
                    onShow={setShown}
                    onReturn={(id) =>
                      returnTo(versions.find((each) => each.id === id))
                    }
                  />
                </PopoverContent>
              </Popover>
            )}
            {isPhone && (
              <IconButton
                label="エージェント"
                tooltipAlign="end"
                onClick={() => setChatIsOpen(true)}
              >
                <Icon icon={MessagesSquare} />
              </IconButton>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "min(620px, 88dvh)" }}>
                <DrawerHeader>
                  <DrawerTitle>エージェント</DrawerTitle>
                  <DrawerClose label="閉じる" />
                </DrawerHeader>
                <div style={{ flex: 1, minHeight: 0 }}>{chat}</div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel minSize={440} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={340}
              minSize={280}
              maxSize={440}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
      <Popover
        open={marked !== undefined}
        onOpenChange={(isOpen) => {
          if (!isOpen) setMarked(undefined);
        }}
      >
        <PopoverContent
          anchor={() =>
            marked === undefined
              ? null
              : {
                  getBoundingClientRect: () => marked.getBoundingClientRect(),
                  getClientRects: () => marked.getClientRects(),
                  contextElement: paper.current ?? undefined,
                }
          }
          aria-label="選んだ箇所の書き直し"
          side="top"
          sideOffset={8}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "var(--control-gap)",
            }}
          >
            <Button
              tone="plain"
              size="small"
              leading={<Icon icon={AgentIcon} />}
              onClick={() => void askFor("短く")}
            >
              短く
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("やわらかく")}
            >
              やわらかく
            </Button>
            <Input
              size="small"
              aria-label="どう直しますか？"
              placeholder="どう直しますか？"
              value={how}
              onValueChange={setHow}
              onEnter={() => {
                if (how.trim() !== "") void askFor(how.trim());
              }}
              style={{ width: 200 }}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,zh:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Message, MessageContent } from "./ui/message";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Prose } from "./ui/prose";
import { changeKeys, ChangeSlot, ProposedChanges } from "./ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { useRoundSelection } from "./ui/round-selection";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { useNarrow } from "./ui/use-narrow";
import { VersionList } from "./ui/version-list";

type PieceId =
  | "title"
  | "greeting"
  | "why"
  | "nameFirst"
  | "whyEnd"
  | "hoursHeading"
  | "fromBefore"
  | "from"
  | "fromAfter"
  | "saturday"
  | "asksHeading"
  | "busy"
  | "urgent"
  | "nameSecond"
  | "urgentEnd"
  | "contract"
  | "detour"
  | "sorry"
  | "reply"
  | "closing";

type Words = Readonly<Record<PieceId, string>>;

interface Change {
  readonly id: string;
  readonly pieces: readonly PieceId[];
  readonly unit: ChangeUnit;
  readonly label: string;
  readonly before: string;
  readonly after: string;
  readonly reason: string;
  readonly again?: string | undefined;
  readonly own: boolean;
  readonly state: "open" | "taken" | "left";
  readonly working?: boolean;
}

interface Work {
  readonly words: Words;
  readonly changes: readonly Change[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user"; readonly text: string }
  | { readonly kind: "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" | "done" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly work: Work;
}

const plan = [
  { id: "title", pieces: ["title"], unit: "heading" },
  { id: "greeting", pieces: ["greeting"], unit: "sentence" },
  { id: "name", pieces: ["nameFirst", "nameSecond"], unit: "word" },
  { id: "from", pieces: ["from"], unit: "word" },
  { id: "saturday", pieces: ["saturday"], unit: "value" },
  { id: "detour", pieces: ["detour"], unit: "paragraph" },
  { id: "sorry", pieces: ["sorry"], unit: "sentence" },
  { id: "reply", pieces: ["reply"], unit: "paragraph" },
] as const;

const whole: CSSProperties = { whiteSpace: "nowrap" };

const order: readonly PieceId[] = [
  "title",
  "greeting",
  "nameFirst",
  "from",
  "saturday",
  "busy",
  "contract",
  "detour",
  "sorry",
  "reply",
  "closing",
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const placeOf = ({ pieces }: Change) => order.indexOf(pieces[0] ?? "closing");

interface PieceProps {
  readonly id: PieceId;
  readonly text: string;
}

function Piece({ id, text }: PieceProps) {
  const [first] = useState(text);
  const element = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (element.current !== null && element.current.textContent !== text)
      element.current.textContent = text;
  }, [text]);
  return (
    <span ref={element} data-piece={id}>
      {first}
    </span>
  );
}

interface PassageProps {
  readonly as: "h1" | "h2" | "p" | "li";
  readonly locked: boolean;
  readonly onWrite: (words: Partial<Words>) => void;
  readonly children: ReactNode;
}

function Passage({ as: Tag, locked, onWrite, children }: PassageProps) {
  const [edition, setEdition] = useState(0);
  const ids = useRef<readonly string[]>([]);
  const idsIn = (element: HTMLElement) =>
    [...element.querySelectorAll<HTMLElement>("[data-piece]")].map(
      ({ dataset }) => dataset["piece"] ?? "",
    );
  return (
    <Tag
      key={edition}
      contentEditable={locked ? undefined : "plaintext-only"}
      suppressContentEditableWarning
      spellCheck={false}
      style={{ outline: "none", whiteSpace: "pre-wrap" }}
      onFocus={({ currentTarget }) => {
        ids.current = idsIn(currentTarget);
      }}
      onInput={({ currentTarget }: FormEvent<HTMLElement>) => {
        const left = idsIn(currentTarget);
        onWrite(
          Object.fromEntries(
            ids.current.map((id) => [
              id,
              currentTarget.querySelector(\`[data-piece="\${id}"]\`)
                ?.textContent ?? "",
            ]),
          ),
        );
        if (left.length < ids.current.length) setEdition(edition + 1);
      }}
    >
      {children}
    </Tag>
  );
}

export function Writing() {
  const isPhone = useNarrow(720);
  const [work, setWork] = useState<Work>({
    words: {
      title: "关于调整客户服务受理时间的通知",
      greeting: "承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。",
      why: "为应对咨询量的增长，我们近期调整了",
      nameFirst: "客户服务支持中心",
      whyEnd: "的安排。",
      hoursHeading: "调整内容",
      fromBefore: "",
      from: "兹定于",
      fromAfter:
        " 2 月 3 日（周三）起，受理时间延长一小时，周六也可拨打电话咨询。",
      saturday: "暂不提供受理服务",
      asksHeading: "温馨提示",
      busy: "调整后的前三天，预计电话线路将较为繁忙。",
      urgent: "如有急事，请通过在线聊天联系",
      nameSecond: "客户服务支持中心",
      urgentEnd: "。",
      contract: "如需变更合同内容，请于 1 月 29 日（周五）前提出申请。",
      detour:
        "另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。",
      sorry: "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
      reply: "",
      closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
    },
    changes: [],
  });
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(["sorry"]);
  const [current, setCurrent] = useState<string>();
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>([]);
  const [wish, setWish] = useState("改得短一些，语气亲切一点");
  const [step, setStep] = useState<number>();
  const [versions, setVersions] = useState<readonly Version[]>([]);
  const [shown, setShown] = useState<string>();
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [marked, setMarked] = useState<Range>();
  const [how, setHow] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const now = useRef(work);
  useEffect(() => {
    now.current = work;
  }, [work]);
  useRoundSelection(paper, { held: marked !== undefined });
  useEffect(() => {
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => setSettled([]), 1000);
    return () => window.clearTimeout(timer);
  }, [settled]);

  const old = versions.find(({ id }) => id === shown && id !== versions[0]?.id);
  const { words, changes } = old?.work ?? work;
  const open = work.changes
    .filter(isOpen)
    .toSorted((one, other) => placeOf(one) - placeOf(other));
  const ready = open.filter(({ working }) => !working);
  const isRunning = step !== undefined && step < 3;

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const keep = (name: string, byAgent: boolean, next: Work) =>
    setVersions((all) => [
      {
        id: crypto.randomUUID(),
        name,
        at: Date.now(),
        byAgent,
        work: { words: next.words, changes: [] },
      },
      ...all,
    ]);

  const write = (next: Partial<Words>) => {
    setWork((before) => ({ ...before, words: { ...before.words, ...next } }));
    setWritten((all) => [
      ...new Set([
        ...all,
        ...Object.entries(next).flatMap(([id, text]) =>
          text === now.current.words[id as PieceId] ? [] : id,
        ),
      ]),
    ]);
  };

  // What an app asks its server for.
  const run = async () => {
    say({ id: "run", kind: "run" });
    if (versions.length === 0) keep("修改前", false, now.current);
    for (const [index] of [
      "通读了整篇通知",
      "参考了过去两份通知的语气",
      "整理出 8 处修改建议",
    ].entries()) {
      setStep(index);
      await wait(1100);
    }
    for (const { id, pieces, unit } of plan) {
      const before = now.current.words[pieces[0] ?? "closing"];
      const planned = {
        title: {
          label: "标题",
          after: "客服时间延长了",
          reason: "只看标题就知道变了什么。",
          again: "周六也能打电话找客服了",
        },
        greeting: {
          label: "开头的问候",
          after: "感谢您一直以来的支持。",
          reason: "把套话换成了平时说的话。",
          again: "感谢您的支持。",
        },
        name: {
          label: "客服的叫法（2 处）",
          after: "客服团队",
          reason: "和官网上的叫法保持一致。",
        },
        from: {
          label: "“兹定于”改为“从”",
          after: "从",
          reason: "更接近口语。",
        },
        saturday: {
          label: "表格：周六一栏",
          after: "休息",
          reason: "和下一行“周日及节假日”的写法统一。",
        },
        detour: {
          label: "说明缘由的段落",
          after: "",
          reason: "这一段只说了“不作说明”，删掉也不影响理解。",
        },
        sorry: {
          label: "年底的致歉",
          after: "年底让您在电话里久等了，非常抱歉。",
          reason: "如果要缩短，可以这样写。",
          again: "年底让您久等了，抱歉。",
        },
        reply: {
          label: "联系方式",
          after: "如有疑问，直接回复这封邮件即可，我们会在一个工作日内答复。",
          reason: "读完之后，知道该去哪里问。",
          again: "如有疑问，直接回复这封邮件即可。",
        },
      }[id];
      setWork((work) => ({
        ...work,
        changes: [
          ...work.changes.filter((each) => each.id !== id),
          {
            id,
            pieces,
            unit,
            before,
            label: planned.label,
            after: planned.after,
            reason: planned.reason,
            again: "again" in planned ? planned.again : undefined,
            own: pieces.some((piece) => written.includes(piece)),
            state: "open",
          },
        ],
      }));
      await wait(110);
    }
    setStep(3);
    say({ id: "answer", kind: "answer" });
  };

  // The button that was pressed is gone with what it did, and the keys go on from the text.
  const goToText = () => {
    if (!chatIsOpen) text.current?.focus({ preventScroll: true });
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: string,
  ) => {
    const before = now.current;
    const decided = before.changes.map((change) =>
      ids.includes(change.id)
        ? { ...change, after: edited ?? change.after, state }
        : change,
    );
    const next: Work = {
      words: {
        ...before.words,
        ...Object.fromEntries(
          decided
            .filter(({ id, state }) => ids.includes(id) && state === "taken")
            .flatMap(({ pieces, after }) =>
              pieces.map((piece) => [piece, after]),
            ),
        ),
      },
      changes: decided,
    };
    setPast([...past, before]);
    setWork(next);
    setSettled(ids);
    if (ids.length > 1) goToText();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    setCurrent(
      current === undefined || ids.length > 1 ? undefined : left[0]?.id,
    );
    const isDone = left.every(({ own }) => own && ids.length > 1);
    if (isDone) {
      setEntries((all) => [
        ...all.filter(({ kind }) => kind !== "done"),
        { id: crypto.randomUUID(), kind: "done" },
      ]);
      const last = versions[0]?.work.words;
      if (Object.values(next.words).join() !== Object.values(last ?? {}).join())
        keep("更短、更亲切", true, next);
    }
  };

  const reopen = (id: string) => {
    const change = work.changes.find((each) => each.id === id);
    if (change === undefined) return;
    setPast([...past, work]);
    setWork({
      words: {
        ...work.words,
        ...Object.fromEntries(
          change.pieces.map((piece) => [piece, change.before]),
        ),
      },
      changes: work.changes.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    });
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(id);
    goToText();
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined) return;
    const back = before.changes.find(
      ({ id, state }) =>
        state === "open" &&
        work.changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setWork(before);
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(back?.id);
  };
  const returnTo = (version: Version | undefined) => {
    if (version === undefined) return;
    setPast([...past, work]);
    setWork(version.work);
    setCurrent(undefined);
    setShown(undefined);
    goToText();
    keep("恢复到修改前", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      { id: crypto.randomUUID(), kind: "agent", text: "已恢复修改前的版本。" },
    ]);
  };

  const askAgain = async (change: Change) => {
    const { id, again } = change;
    const put = (next: Partial<Change>) =>
      setWork((work) => ({
        ...work,
        changes: work.changes.map((each) =>
          each.id === id ? { ...each, ...next } : each,
        ),
      }));
    setCurrent(undefined);
    put({ working: true });
    await wait(1500);
    put({ working: false, after: again ?? change.after, again: undefined });
    setCurrent(id);
  };

  const askFor = async (wanted: string) => {
    const range = marked;
    setMarked(undefined);
    setHow("");
    const piece = [
      ...(paper.current?.querySelectorAll<HTMLElement>("[data-piece]") ?? []),
    ].find((each) => range?.intersectsNode(each))?.dataset["piece"] as
      PieceId | undefined;
    if (piece === undefined) return;
    const before = now.current.words[piece];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`把“\${before.trim()}”改得\${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "所选内容的改写",
      before,
      after: before,
      reason: "只改了您选中的地方。",
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = {
      busy: "调整后的前三天，电话可能不太容易接通。",
      contract: "如需变更合同，请在 1 月 29 日（周五）前联系我们。",
      closing: "今后也请多多关照。",
    };
    const after = shorter[piece];
    const isNew = after !== undefined && after !== before;
    setWork((work) => ({
      ...work,
      changes: isNew
        ? work.changes.map((each) =>
            each.id === id ? { ...each, after, working: false } : each,
          )
        : work.changes.filter((each) => each.id !== id),
    }));
    if (isNew) setCurrent(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: isNew
        ? "改好了，请在正文里确认。"
        : "这一处已经很短了，再删意思就会变，所以保留原样。",
    });
  };

  const noteSelection = () => {
    const selection = document.getSelection();
    const range =
      selection !== null && selection.rangeCount > 0
        ? selection.getRangeAt(0)
        : undefined;
    const isIn =
      range !== undefined &&
      !range.collapsed &&
      old === undefined &&
      paper.current?.contains(range.commonAncestorContainer) === true &&
      range.toString().trim() !== "";
    setMarked(isIn ? range.cloneRange() : undefined);
  };

  const goTo = (id: string) => {
    setShown(undefined);
    setChatIsOpen(false);
    setCurrent(id);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    const next = ready[(from + by + ready.length) % ready.length];
    if (next !== undefined) setCurrent(next.id);
  };
  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (step === undefined) void run();
    else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "在正文里选中要改的地方，我就只改那一处。",
      });
  };

  const piece = (id: PieceId) => {
    const change = changes.find(
      (each) =>
        each.pieces.includes(id) && (isOpen(each) || settled.includes(each.id)),
    );
    if (change === undefined)
      return <Piece key={id} id={id} text={words[id]} />;
    return (
      <ProposedChange
        key={id}
        id={change.id}
        before={change.before}
        after={change.after}
        unit={change.unit}
        reason={change.reason}
        own={change.own}
        state={change.state}
        working={change.working ?? false}
        editable={change.unit !== "value"}
        onTake={(edited) => settle([change.id], "taken", edited)}
        onLeave={() => settle([change.id], "left")}
        {...(change.again !== undefined && {
          onAskAgain: () => void askAgain(change),
        })}
      />
    );
  };
  const isThere = (id: PieceId) =>
    words[id] !== "" ||
    changes.some((each) => each.pieces.includes(id) && isOpen(each));
  const passage = { locked: old !== undefined, onWrite: write } as const;

  const letters = Object.values(words).join(" ");
  const count = false
    ? letters.split(/\\s+/).filter(Boolean).length
    : letters.replaceAll(/\\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label="Agent"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="想怎么改？"
          maxRows={4}
          working={isRunning}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <AgentSteps
              runningLabel="正在阅读通知"
              doneLabel="已读完并整理好建议"
              steps={[
                "通读了整篇通知",
                "参考了过去两份通知的语气",
                "整理出 8 处修改建议",
              ]
                .slice(0, (step ?? 0) + 1)
                .map((text, index) => ({
                  id: text,
                  text,
                  state: index === step ? "running" : "done",
                }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                我提了 8
                处修改建议：把生硬的说法改得自然，并去掉一段可有可无的内容。
              </MessageContent>
              <ChangeList
                aria-label="改得短一些，语气亲切一点"
                changes={work.changes
                  .toSorted((one, other) => placeOf(one) - placeOf(other))
                  .map(({ id, label, before, after, state, own }) => ({
                    id,
                    label,
                    state,
                    own,
                    kind:
                      before === "" ? "new" : after === "" ? "gone" : "both",
                  }))}
                current={current}
                lit={lit}
                onPlace={goTo}
                onPoint={setLit}
                onUndo={reopen}
              />
            </Message>
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken === 0
                  ? "正文保持原样。"
                  : left === 0
                    ? \`已采纳 \${taken} 处修改。\`
                    : \`已采纳 \${taken} 处修改，\${left} 处保留原文。\`}
                {untouched > 0 && ""}
                {untouched > 0 && \`您亲手写的 \${untouched} 句没有改动。\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    恢复修改前的版本
                  </Button>
                </div>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const mode = old !== undefined ? "old" : ready.length > 0 ? "open" : "calm";
  const foot = {
    old: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--group-gap)",
          height: 40,
        }}
      >
        <span
          style={{
            flex: 1,
            color: "var(--color-text-2)",
            fontSize: "var(--text-note)",
          }}
        >
          正在查看之前的版本
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          回到最新版本
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          恢复这一版
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`\${ready.length} 条建议\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="全部保留原文"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={
          ready.every(({ own }) => own)
            ? undefined
            : () =>
                settle(
                  ready.filter(({ own }) => !own).map(({ id }) => id),
                  "taken",
                )
        }
        style={{ minHeight: 40 }}
      />
    ),
    calm: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 40,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        <TextMorph text={\`全文 \${count} 字\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            让 Agent 修改
          </Button>
        )}
      </div>
    ),
  }[mode];

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ScrollArea style={{ flex: 1, minHeight: 0 }}>
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: isPhone
              ? "var(--space-10) var(--space-8) var(--space-16) 40px"
              : "var(--space-16) 48px 64px",
          }}
        >
          <ProposedChanges
            ref={text}
            showsKeys
            current={current}
            onCurrentChange={setCurrent}
            lit={lit}
            onPoint={setLit}
          >
            <Prose
              ref={paper}
              onPointerUp={noteSelection}
              onKeyUp={({ shiftKey }) => shiftKey && noteSelection()}
            >
              <Passage as="h1" {...passage}>
                {piece("title")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("greeting")}

                {piece("why")}
                {piece("nameFirst")}
                {piece("whyEnd")}
              </Passage>
              <Passage as="h2" {...passage}>
                {piece("hoursHeading")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("fromBefore")}
                {piece("from")}
                {piece("fromAfter")}
              </Passage>
              <table
                aria-label="受理时间"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">日期</th>
                    <th scope="col">2 月 2 日前</th>
                    <th scope="col">2 月 3 日起</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      周一至周五
                    </th>
                    <td style={whole}>9:00–18:00</td>
                    <td style={whole}>9:00–19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      周六
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00–17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      周日及节假日
                    </th>
                    <td>休息</td>
                    <td>休息</td>
                  </tr>
                </tbody>
              </table>
              <Passage as="h2" {...passage}>
                {piece("asksHeading")}
              </Passage>
              <ul>
                <Passage as="li" {...passage}>
                  {piece("busy")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("urgent")}
                  {piece("nameSecond")}
                  {piece("urgentEnd")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("contract")}
                </Passage>
              </ul>
              {isThere("detour") && (
                <Passage as="p" {...passage}>
                  {piece("detour")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("sorry")}
              </Passage>
              {isThere("reply") && (
                <Passage as="p" {...passage}>
                  {piece("reply")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("closing")}
              </Passage>
            </Prose>
          </ProposedChanges>
        </div>
      </ScrollArea>
      <div
        style={{
          padding: "var(--space-5) var(--space-8)",
          borderBlockStart: "1px solid var(--color-border)",
        }}
      >
        <ContentTransition value={mode}>{foot}</ContentTransition>
      </div>
    </div>
  );

  return (
    <div
      style={{ height: isPhone ? 680 : 760 }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => {
          if (current !== undefined) settle([current], "taken");
        },
        onLeave: () => {
          if (current !== undefined) settle([current], "left");
        },
        onUndo: undo,
      })}
    >
      <Page style={{ background: "var(--color-surface)" }}>
        <PageHeader>
          <PageTitle title="受理时间调整通知" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="历史版本">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        历史版本
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>历史版本</PopoverTitle>
                  <VersionList
                    versions={versions}
                    {...(shown !== undefined && { shown })}
                    onShow={setShown}
                    onReturn={(id) =>
                      returnTo(versions.find((each) => each.id === id))
                    }
                  />
                </PopoverContent>
              </Popover>
            )}
            {isPhone && (
              <IconButton
                label="Agent"
                tooltipAlign="end"
                onClick={() => setChatIsOpen(true)}
              >
                <Icon icon={MessagesSquare} />
              </IconButton>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "min(620px, 88dvh)" }}>
                <DrawerHeader>
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="关闭" />
                </DrawerHeader>
                <div style={{ flex: 1, minHeight: 0 }}>{chat}</div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel minSize={440} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={340}
              minSize={280}
              maxSize={440}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
      <Popover
        open={marked !== undefined}
        onOpenChange={(isOpen) => {
          if (!isOpen) setMarked(undefined);
        }}
      >
        <PopoverContent
          anchor={() =>
            marked === undefined
              ? null
              : {
                  getBoundingClientRect: () => marked.getBoundingClientRect(),
                  getClientRects: () => marked.getClientRects(),
                  contextElement: paper.current ?? undefined,
                }
          }
          aria-label="所选内容的改写"
          side="top"
          sideOffset={8}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "var(--control-gap)",
            }}
          >
            <Button
              tone="plain"
              size="small"
              leading={<Icon icon={AgentIcon} />}
              onClick={() => void askFor("更短")}
            >
              更短
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("更亲切")}
            >
              更亲切
            </Button>
            <Input
              size="small"
              aria-label="希望怎么改？"
              placeholder="希望怎么改？"
              value={how}
              onValueChange={setHow}
              onEnter={() => {
                if (how.trim() !== "") void askFor(how.trim());
              }}
              style={{ width: 200 }}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,en:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Message, MessageContent } from "./ui/message";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Prose } from "./ui/prose";
import { changeKeys, ChangeSlot, ProposedChanges } from "./ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { useRoundSelection } from "./ui/round-selection";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { useNarrow } from "./ui/use-narrow";
import { VersionList } from "./ui/version-list";

type PieceId =
  | "title"
  | "greeting"
  | "why"
  | "nameFirst"
  | "whyEnd"
  | "hoursHeading"
  | "fromBefore"
  | "from"
  | "fromAfter"
  | "saturday"
  | "asksHeading"
  | "busy"
  | "urgent"
  | "nameSecond"
  | "urgentEnd"
  | "contract"
  | "detour"
  | "sorry"
  | "reply"
  | "closing";

type Words = Readonly<Record<PieceId, string>>;

interface Change {
  readonly id: string;
  readonly pieces: readonly PieceId[];
  readonly unit: ChangeUnit;
  readonly label: string;
  readonly before: string;
  readonly after: string;
  readonly reason: string;
  readonly again?: string | undefined;
  readonly own: boolean;
  readonly state: "open" | "taken" | "left";
  readonly working?: boolean;
}

interface Work {
  readonly words: Words;
  readonly changes: readonly Change[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user"; readonly text: string }
  | { readonly kind: "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" | "done" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly work: Work;
}

const plan = [
  { id: "title", pieces: ["title"], unit: "heading" },
  { id: "greeting", pieces: ["greeting"], unit: "sentence" },
  { id: "name", pieces: ["nameFirst", "nameSecond"], unit: "word" },
  { id: "from", pieces: ["from"], unit: "word" },
  { id: "saturday", pieces: ["saturday"], unit: "value" },
  { id: "detour", pieces: ["detour"], unit: "paragraph" },
  { id: "sorry", pieces: ["sorry"], unit: "sentence" },
  { id: "reply", pieces: ["reply"], unit: "paragraph" },
] as const;

const whole: CSSProperties = { whiteSpace: "nowrap" };

const order: readonly PieceId[] = [
  "title",
  "greeting",
  "nameFirst",
  "from",
  "saturday",
  "busy",
  "contract",
  "detour",
  "sorry",
  "reply",
  "closing",
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const placeOf = ({ pieces }: Change) => order.indexOf(pieces[0] ?? "closing");

interface PieceProps {
  readonly id: PieceId;
  readonly text: string;
}

function Piece({ id, text }: PieceProps) {
  const [first] = useState(text);
  const element = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (element.current !== null && element.current.textContent !== text)
      element.current.textContent = text;
  }, [text]);
  return (
    <span ref={element} data-piece={id}>
      {first}
    </span>
  );
}

interface PassageProps {
  readonly as: "h1" | "h2" | "p" | "li";
  readonly locked: boolean;
  readonly onWrite: (words: Partial<Words>) => void;
  readonly children: ReactNode;
}

function Passage({ as: Tag, locked, onWrite, children }: PassageProps) {
  const [edition, setEdition] = useState(0);
  const ids = useRef<readonly string[]>([]);
  const idsIn = (element: HTMLElement) =>
    [...element.querySelectorAll<HTMLElement>("[data-piece]")].map(
      ({ dataset }) => dataset["piece"] ?? "",
    );
  return (
    <Tag
      key={edition}
      contentEditable={locked ? undefined : "plaintext-only"}
      suppressContentEditableWarning
      spellCheck={false}
      style={{ outline: "none", whiteSpace: "pre-wrap" }}
      onFocus={({ currentTarget }) => {
        ids.current = idsIn(currentTarget);
      }}
      onInput={({ currentTarget }: FormEvent<HTMLElement>) => {
        const left = idsIn(currentTarget);
        onWrite(
          Object.fromEntries(
            ids.current.map((id) => [
              id,
              currentTarget.querySelector(\`[data-piece="\${id}"]\`)
                ?.textContent ?? "",
            ]),
          ),
        );
        if (left.length < ids.current.length) setEdition(edition + 1);
      }}
    >
      {children}
    </Tag>
  );
}

export function Writing() {
  const isPhone = useNarrow(720);
  const [work, setWork] = useState<Work>({
    words: {
      title: "Notice Regarding Changes to Customer Support Hours",
      greeting:
        "We would like to take this opportunity to express our sincere gratitude for your continued patronage.",
      why: "Following a rise in inquiries, we have reorganized ",
      nameFirst: "the Customer Support Center",
      whyEnd: ".",
      hoursHeading: "What is changing",
      fromBefore: "",
      from: "Commencing",
      fromAfter:
        " Wednesday, February 3, phone lines stay open one hour longer, and on Saturdays too.",
      saturday: "Not in operation",
      asksHeading: "Before you call",
      busy: "It is anticipated that wait times may be longer than usual during the first three days.",
      urgent: "If it’s urgent, you can reach ",
      nameSecond: "the Customer Support Center",
      urgentEnd: " by chat.",
      contract:
        "Should you wish to amend your contract, kindly submit your request by Friday, January 29.",
      detour:
        "For reasons of space, a detailed account of the circumstances leading to this reorganization has been omitted from the present notice.",
      sorry:
        "We kept many of you waiting on the phone in December, and everyone on the team feels terrible about it.",
      reply: "",
      closing:
        "We remain at your disposal and look forward to continuing to serve you.",
    },
    changes: [],
  });
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(["sorry"]);
  const [current, setCurrent] = useState<string>();
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>([]);
  const [wish, setWish] = useState("Make it shorter and friendlier");
  const [step, setStep] = useState<number>();
  const [versions, setVersions] = useState<readonly Version[]>([]);
  const [shown, setShown] = useState<string>();
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [marked, setMarked] = useState<Range>();
  const [how, setHow] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const now = useRef(work);
  useEffect(() => {
    now.current = work;
  }, [work]);
  useRoundSelection(paper, { held: marked !== undefined });
  useEffect(() => {
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => setSettled([]), 1000);
    return () => window.clearTimeout(timer);
  }, [settled]);

  const old = versions.find(({ id }) => id === shown && id !== versions[0]?.id);
  const { words, changes } = old?.work ?? work;
  const open = work.changes
    .filter(isOpen)
    .toSorted((one, other) => placeOf(one) - placeOf(other));
  const ready = open.filter(({ working }) => !working);
  const isRunning = step !== undefined && step < 3;

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const keep = (name: string, byAgent: boolean, next: Work) =>
    setVersions((all) => [
      {
        id: crypto.randomUUID(),
        name,
        at: Date.now(),
        byAgent,
        work: { words: next.words, changes: [] },
      },
      ...all,
    ]);

  const write = (next: Partial<Words>) => {
    setWork((before) => ({ ...before, words: { ...before.words, ...next } }));
    setWritten((all) => [
      ...new Set([
        ...all,
        ...Object.entries(next).flatMap(([id, text]) =>
          text === now.current.words[id as PieceId] ? [] : id,
        ),
      ]),
    ]);
  };

  // What an app asks its server for.
  const run = async () => {
    say({ id: "run", kind: "run" });
    if (versions.length === 0) keep("Before the changes", false, now.current);
    for (const [index] of [
      "Read the whole notice",
      "Checked the tone of two earlier notices",
      "Put together 8 changes",
    ].entries()) {
      setStep(index);
      await wait(1100);
    }
    for (const { id, pieces, unit } of plan) {
      const before = now.current.words[pieces[0] ?? "closing"];
      const planned = {
        title: {
          label: "Title",
          after: "We’re now open longer",
          reason: "The subject line alone now says what changes.",
          again: "You can now call us on Saturdays",
        },
        greeting: {
          label: "Opening line",
          after: "Thank you for being with us.",
          reason: "Says the same thing in everyday words.",
          again: "Thanks for being a customer.",
        },
        name: {
          label: "Name of the team (2 places)",
          after: "our support team",
          reason: "Matches the name on the help pages.",
        },
        from: {
          label: "“Commencing” to “From”",
          after: "From",
          reason: "Closer to how people talk.",
        },
        saturday: {
          label: "Table: Saturday",
          after: "Closed",
          reason: "Same wording as the Sunday row below.",
        },
        detour: {
          label: "Paragraph on the background",
          after: "",
          reason:
            "It only says that something is left out, so nobody will miss it.",
        },
        sorry: {
          label: "Apology for December",
          after: "We’re sorry for the long waits in December.",
          reason: "If you want it shorter, this keeps the apology.",
          again: "Sorry about the long waits in December.",
        },
        reply: {
          label: "Where to ask",
          after:
            "Any questions? Just reply to this email and we’ll answer within one business day.",
          reason: "Tells readers what to do next.",
          again: "Any questions? Just reply to this email.",
        },
      }[id];
      setWork((work) => ({
        ...work,
        changes: [
          ...work.changes.filter((each) => each.id !== id),
          {
            id,
            pieces,
            unit,
            before,
            label: planned.label,
            after: planned.after,
            reason: planned.reason,
            again: "again" in planned ? planned.again : undefined,
            own: pieces.some((piece) => written.includes(piece)),
            state: "open",
          },
        ],
      }));
      await wait(110);
    }
    setStep(3);
    say({ id: "answer", kind: "answer" });
  };

  // The button that was pressed is gone with what it did, and the keys go on from the text.
  const goToText = () => {
    if (!chatIsOpen) text.current?.focus({ preventScroll: true });
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: string,
  ) => {
    const before = now.current;
    const decided = before.changes.map((change) =>
      ids.includes(change.id)
        ? { ...change, after: edited ?? change.after, state }
        : change,
    );
    const next: Work = {
      words: {
        ...before.words,
        ...Object.fromEntries(
          decided
            .filter(({ id, state }) => ids.includes(id) && state === "taken")
            .flatMap(({ pieces, after }) =>
              pieces.map((piece) => [piece, after]),
            ),
        ),
      },
      changes: decided,
    };
    setPast([...past, before]);
    setWork(next);
    setSettled(ids);
    if (ids.length > 1) goToText();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    setCurrent(
      current === undefined || ids.length > 1 ? undefined : left[0]?.id,
    );
    const isDone = left.every(({ own }) => own && ids.length > 1);
    if (isDone) {
      setEntries((all) => [
        ...all.filter(({ kind }) => kind !== "done"),
        { id: crypto.randomUUID(), kind: "done" },
      ]);
      const last = versions[0]?.work.words;
      if (Object.values(next.words).join() !== Object.values(last ?? {}).join())
        keep("Shorter and friendlier", true, next);
    }
  };

  const reopen = (id: string) => {
    const change = work.changes.find((each) => each.id === id);
    if (change === undefined) return;
    setPast([...past, work]);
    setWork({
      words: {
        ...work.words,
        ...Object.fromEntries(
          change.pieces.map((piece) => [piece, change.before]),
        ),
      },
      changes: work.changes.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    });
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(id);
    goToText();
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined) return;
    const back = before.changes.find(
      ({ id, state }) =>
        state === "open" &&
        work.changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setWork(before);
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(back?.id);
  };
  const returnTo = (version: Version | undefined) => {
    if (version === undefined) return;
    setPast([...past, work]);
    setWork(version.work);
    setCurrent(undefined);
    setShown(undefined);
    goToText();
    keep("Back to before", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "The notice is back to how it was before.",
      },
    ]);
  };

  const askAgain = async (change: Change) => {
    const { id, again } = change;
    const put = (next: Partial<Change>) =>
      setWork((work) => ({
        ...work,
        changes: work.changes.map((each) =>
          each.id === id ? { ...each, ...next } : each,
        ),
      }));
    setCurrent(undefined);
    put({ working: true });
    await wait(1500);
    put({ working: false, after: again ?? change.after, again: undefined });
    setCurrent(id);
  };

  const askFor = async (wanted: string) => {
    const range = marked;
    setMarked(undefined);
    setHow("");
    const piece = [
      ...(paper.current?.querySelectorAll<HTMLElement>("[data-piece]") ?? []),
    ].find((each) => range?.intersectsNode(each))?.dataset["piece"] as
      PieceId | undefined;
    if (piece === undefined) return;
    const before = now.current.words[piece];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`“\${before.trim()}” – \${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "Passage you selected",
      before,
      after: before,
      reason: "Only the passage you selected has changed.",
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = {
      busy: "Expect longer waits in the first three days.",
      contract: "To change your contract, write to us by Friday, January 29.",
      closing: "We look forward to hearing from you.",
    };
    const after = shorter[piece];
    const isNew = after !== undefined && after !== before;
    setWork((work) => ({
      ...work,
      changes: isNew
        ? work.changes.map((each) =>
            each.id === id ? { ...each, after, working: false } : each,
          )
        : work.changes.filter((each) => each.id !== id),
    }));
    if (isNew) setCurrent(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: isNew
        ? "Done. Have a look at it in the text."
        : "This is already short. Cutting more would change what it says, so I left it.",
    });
  };

  const noteSelection = () => {
    const selection = document.getSelection();
    const range =
      selection !== null && selection.rangeCount > 0
        ? selection.getRangeAt(0)
        : undefined;
    const isIn =
      range !== undefined &&
      !range.collapsed &&
      old === undefined &&
      paper.current?.contains(range.commonAncestorContainer) === true &&
      range.toString().trim() !== "";
    setMarked(isIn ? range.cloneRange() : undefined);
  };

  const goTo = (id: string) => {
    setShown(undefined);
    setChatIsOpen(false);
    setCurrent(id);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    const next = ready[(from + by + ready.length) % ready.length];
    if (next !== undefined) setCurrent(next.id);
  };
  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (step === undefined) void run();
    else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "Select a passage in the text and I’ll rewrite just that.",
      });
  };

  const piece = (id: PieceId) => {
    const change = changes.find(
      (each) =>
        each.pieces.includes(id) && (isOpen(each) || settled.includes(each.id)),
    );
    if (change === undefined)
      return <Piece key={id} id={id} text={words[id]} />;
    return (
      <ProposedChange
        key={id}
        id={change.id}
        before={change.before}
        after={change.after}
        unit={change.unit}
        reason={change.reason}
        own={change.own}
        state={change.state}
        working={change.working ?? false}
        editable={change.unit !== "value"}
        onTake={(edited) => settle([change.id], "taken", edited)}
        onLeave={() => settle([change.id], "left")}
        {...(change.again !== undefined && {
          onAskAgain: () => void askAgain(change),
        })}
      />
    );
  };
  const isThere = (id: PieceId) =>
    words[id] !== "" ||
    changes.some((each) => each.pieces.includes(id) && isOpen(each));
  const passage = { locked: old !== undefined, onWrite: write } as const;

  const letters = Object.values(words).join(" ");
  const count = true
    ? letters.split(/\\s+/).filter(Boolean).length
    : letters.replaceAll(/\\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label="Agent"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="What should change?"
          maxRows={4}
          working={isRunning}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <AgentSteps
              runningLabel="Reading the notice"
              doneLabel="Changes are ready"
              steps={[
                "Read the whole notice",
                "Checked the tone of two earlier notices",
                "Put together 8 changes",
              ]
                .slice(0, (step ?? 0) + 1)
                .map((text, index) => ({
                  id: text,
                  text,
                  state: index === step ? "running" : "done",
                }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                I suggest 8 changes: plainer wording throughout, and one
                paragraph gone that nobody will miss.
              </MessageContent>
              <ChangeList
                aria-label="Make it shorter and friendlier"
                changes={work.changes
                  .toSorted((one, other) => placeOf(one) - placeOf(other))
                  .map(({ id, label, before, after, state, own }) => ({
                    id,
                    label,
                    state,
                    own,
                    kind:
                      before === "" ? "new" : after === "" ? "gone" : "both",
                  }))}
                current={current}
                lit={lit}
                onPlace={goTo}
                onPoint={setLit}
                onUndo={reopen}
              />
            </Message>
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken === 0
                  ? "The text is as it was."
                  : left === 0
                    ? \`\${taken} \${taken === 1 ? "change" : "changes"} made.\`
                    : \`\${taken} \${taken === 1 ? "change" : "changes"} made, \${left} left as it was.\`}
                {untouched > 0 && " "}
                {untouched > 0 && untouched === 1
                  ? "The sentence you wrote yourself is untouched."
                  : \`The \${untouched} sentences you wrote yourself are untouched.\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    Go back to the version before
                  </Button>
                </div>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const mode = old !== undefined ? "old" : ready.length > 0 ? "open" : "calm";
  const foot = {
    old: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--group-gap)",
          height: 40,
        }}
      >
        <span
          style={{
            flex: 1,
            color: "var(--color-text-2)",
            fontSize: "var(--text-note)",
          }}
        >
          You are looking at an earlier version
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          Back to latest
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          Restore this version
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : \`\${ready.length} suggestions\`
        }
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="Keep all as is"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={
          ready.every(({ own }) => own)
            ? undefined
            : () =>
                settle(
                  ready.filter(({ own }) => !own).map(({ id }) => id),
                  "taken",
                )
        }
        style={{ minHeight: 40 }}
      />
    ),
    calm: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 40,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        <TextMorph text={\`\${count} words\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            Ask the agent
          </Button>
        )}
      </div>
    ),
  }[mode];

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ScrollArea style={{ flex: 1, minHeight: 0 }}>
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: isPhone
              ? "var(--space-10) var(--space-8) var(--space-16) 40px"
              : "var(--space-16) 48px 64px",
          }}
        >
          <ProposedChanges
            ref={text}
            showsKeys
            current={current}
            onCurrentChange={setCurrent}
            lit={lit}
            onPoint={setLit}
          >
            <Prose
              ref={paper}
              onPointerUp={noteSelection}
              onKeyUp={({ shiftKey }) => shiftKey && noteSelection()}
            >
              <Passage as="h1" {...passage}>
                {piece("title")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("greeting")} {piece("why")}
                {piece("nameFirst")}
                {piece("whyEnd")}
              </Passage>
              <Passage as="h2" {...passage}>
                {piece("hoursHeading")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("fromBefore")}
                {piece("from")}
                {piece("fromAfter")}
              </Passage>
              <table
                aria-label="Phone hours"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Until Feb 2</th>
                    <th scope="col">From Feb 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      Mon–Fri
                    </th>
                    <td style={whole}>9 AM–6 PM</td>
                    <td style={whole}>9 AM–7 PM</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      Saturday
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10 AM–5 PM</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      Sunday
                    </th>
                    <td>Closed</td>
                    <td>Closed</td>
                  </tr>
                </tbody>
              </table>
              <Passage as="h2" {...passage}>
                {piece("asksHeading")}
              </Passage>
              <ul>
                <Passage as="li" {...passage}>
                  {piece("busy")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("urgent")}
                  {piece("nameSecond")}
                  {piece("urgentEnd")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("contract")}
                </Passage>
              </ul>
              {isThere("detour") && (
                <Passage as="p" {...passage}>
                  {piece("detour")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("sorry")}
              </Passage>
              {isThere("reply") && (
                <Passage as="p" {...passage}>
                  {piece("reply")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("closing")}
              </Passage>
            </Prose>
          </ProposedChanges>
        </div>
      </ScrollArea>
      <div
        style={{
          padding: "var(--space-5) var(--space-8)",
          borderBlockStart: "1px solid var(--color-border)",
        }}
      >
        <ContentTransition value={mode}>{foot}</ContentTransition>
      </div>
    </div>
  );

  return (
    <div
      style={{ height: isPhone ? 680 : 760 }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => {
          if (current !== undefined) settle([current], "taken");
        },
        onLeave: () => {
          if (current !== undefined) settle([current], "left");
        },
        onUndo: undo,
      })}
    >
      <Page style={{ background: "var(--color-surface)" }}>
        <PageHeader>
          <PageTitle title="Support hours notice" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="Versions">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        Versions
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>Versions</PopoverTitle>
                  <VersionList
                    versions={versions}
                    {...(shown !== undefined && { shown })}
                    onShow={setShown}
                    onReturn={(id) =>
                      returnTo(versions.find((each) => each.id === id))
                    }
                  />
                </PopoverContent>
              </Popover>
            )}
            {isPhone && (
              <IconButton
                label="Agent"
                tooltipAlign="end"
                onClick={() => setChatIsOpen(true)}
              >
                <Icon icon={MessagesSquare} />
              </IconButton>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "min(620px, 88dvh)" }}>
                <DrawerHeader>
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="Close" />
                </DrawerHeader>
                <div style={{ flex: 1, minHeight: 0 }}>{chat}</div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel minSize={440} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={340}
              minSize={280}
              maxSize={440}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
      <Popover
        open={marked !== undefined}
        onOpenChange={(isOpen) => {
          if (!isOpen) setMarked(undefined);
        }}
      >
        <PopoverContent
          anchor={() =>
            marked === undefined
              ? null
              : {
                  getBoundingClientRect: () => marked.getBoundingClientRect(),
                  getClientRects: () => marked.getClientRects(),
                  contextElement: paper.current ?? undefined,
                }
          }
          aria-label="Passage you selected"
          side="top"
          sideOffset={8}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "var(--control-gap)",
            }}
          >
            <Button
              tone="plain"
              size="small"
              leading={<Icon icon={AgentIcon} />}
              onClick={() => void askFor("Shorter")}
            >
              Shorter
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("Friendlier")}
            >
              Friendlier
            </Button>
            <Input
              size="small"
              aria-label="What should change?"
              placeholder="What should change?"
              value={how}
              onValueChange={setHow}
              onEnter={() => {
                if (how.trim() !== "") void askFor(how.trim());
              }}
              style={{ width: 200 }}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,key:`writing-with-agent.code.writing`},needs:{parts:[`agent-icons`,`agent-steps`,`button`,`chat-thread`,`composer`,`content-transition`,`drawer`,`icon`,`input`,`message`,`page`,`page-header`,`popover`,`prose`,`change-in-text`,`proposed-change`,`resizable`,`round-selection`,`scroll-area`,`text-morph`,`use-narrow`,`version-list`],packages:[]},title:e.example,flush:!0,of:Ie})})}export{Le as default,v as meta,y as texts};
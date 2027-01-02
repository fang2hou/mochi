import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./rotate-ccw-clock-Bx9SGR1G.js";import{t as n}from"./messages-square-M8Cy1naM.js";import{t as r}from"./undo-2-CWazNhBc.js";import{Br as i,En as a,Is as o,Kd as s,Ps as c,Rs as ee,Vl as l,Xi as u,Yi as te,ao as ne,b as d,ba as re,bo as ie,eu as f,fn as p,ia as ae,ka as oe,lo as se,mn as m,oo as ce,qt as le,ro as ue,tu as de,uo as fe,uu as h,x as g,zs as pe}from"./index-BuHgqjt0.js";import{n as me,t as he}from"./action-bar--8qk5ssB.js";import{n as ge,r as _e,t as ve}from"./change-in-text-mkl1wnYm.js";import{n as ye,t as be}from"./chat-thread-Dqx7I-P9.js";import{n as xe}from"./page-B6sxAtDI.js";import{i as Se,n as Ce,t as we}from"./page-header-BS1OEyGH.js";import{t as Te}from"./prose-CKsdVFyC.js";import{f as Ee,o as De,t as Oe}from"./proposed-change-DF89T9F6.js";import{n as ke,r as Ae,t as je}from"./resizable-Cdxe9Tat.js";import{t as Me}from"./round-selection-DWu0Tvlq.js";import{t as Ne}from"./version-list-C-dvAT2z.js";var _=e(s(),1),v=h(),y={title:{ja:`エージェントと文書を編集`,zh:`协作改稿`,en:`Writing with an agent`},group:`screens`,topic:`assisted`},b=u({ja:{example:`お知らせを短く、親しみやすく直す`,exampleReviewing:`提案をひとつずつ確認する`,file:`受付時間のお知らせ`,gap:``,byWords:!1,count:e=>`全文 ${e}文字`,words:{title:`カスタマーサポート受付時間の変更に関するご案内`,greeting:`平素より格別のご高配を賜り、厚く御礼申し上げます。`,why:`お問い合わせの増加に対応するため、このたび`,nameFirst:`カスタマーサポートセンター`,whyEnd:`の体制を見直しました。`,hoursHeading:`変更の内容`,fromBefore:`2月3日（水）`,from:`より`,fromAfter:`、受付時間を1時間延長し、土曜日もお電話を承ります。`,saturday:`受付を行っておりません`,asksHeading:`お客様へのお願い`,busy:`変更直後の3日間は、お電話がつながりにくくなることが予想されます。`,urgent:`お急ぎの場合は、`,nameSecond:`カスタマーサポートセンター`,urgentEnd:`のチャットをご利用ください。`,contract:`ご契約内容の変更をご希望の場合は、1月29日（金）までにお申し出ください。`,detour:`なお、体制の見直しに至った経緯の詳細につきましては、紙幅の都合により、本書面でのご説明を割愛させていただきます。`,sorry:`年末にお電話をお待たせしてしまったこと、担当一同たいへん申し訳なく思っております。`,reply:``,closing:`今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。`},table:`受付時間`,day:`曜日`,until:`2月2日まで`,since:`2月3日から`,weekdays:`月〜金`,weekdaysUntil:`9:00〜18:00`,weekdaysSince:`9:00〜19:00`,saturdays:`土`,saturdaysSince:`10:00〜17:00`,sundays:`日・祝`,closed:`お休み`,changes:{title:{label:`タイトル`,after:`サポートの受付時間が長くなります`,reason:`何が変わるのかが、件名だけで伝わります。`,again:`土曜日もお電話いただけます`},greeting:{label:`冒頭のあいさつ`,after:`いつもご利用いただき、ありがとうございます。`,reason:`定型のあいさつを、普段の言葉にしました。`,again:`いつもありがとうございます。`},name:{label:`窓口の呼び方（2か所）`,after:`サポート窓口`,reason:`お客様向けページの呼び方にそろえます。`},from:{label:`「より」を「から」に`,after:`から`,reason:`話し言葉に近い言い方です。`},saturday:{label:`表：土曜日の欄`,after:`お休み`,reason:`すぐ下の「日・祝」と同じ書き方にします。`},detour:{label:`経緯を省く段落`,after:``,reason:`「書かない」と断るだけの段落なので、なくても困りません。`},sorry:{label:`年末のお詫び`,after:`年末はお電話をお待たせして、申し訳ありませんでした。`,reason:`短くするなら、この形です。`,again:`年末はお待たせしました。申し訳ありません。`},reply:{label:`問い合わせ先の段落`,after:`ご不明な点は、このメールにそのままご返信ください。1営業日以内にお答えします。`,reason:`読み終えたあと、どこに聞けばよいかがわかります。`,again:`ご不明な点は、このメールにご返信ください。`}},shorter:{busy:`変更後の3日間は、お電話がつながりにくいかもしれません。`,contract:`ご契約の変更は、1月29日（金）までにご連絡ください。`,closing:`これからもよろしくお願いいたします。`},wish:`もっと短く、親しみやすくしてください`,steps:[`お知らせを最後まで読みました`,`過去のお知らせ2件で言い回しを確かめました`,`直し方を8か所にまとめました`],running:`お知らせを読んでいます`,ran:`直し方をまとめました`,answer:`8か所の直し方を提案しました。堅い言い回しをほどき、なくても困らない段落を1つ外しています。`,chat:`エージェント`,askAgent:`エージェントに頼む`,close:`閉じる`,placeholder:`直したいことを入力`,onlyHere:`本文で直したい箇所を選ぶと、そこだけを書き直します。`,short:`短く`,soft:`やわらかく`,how:`どう直しますか？`,passage:`選んだ箇所の書き直し`,asked:(e,t)=>`「${e}」を${t}`,rewritten:`書き直しました。本文で確かめてください。`,rewrittenReason:`選んだ箇所だけを直しました。`,asItIs:`ここはもう十分に短く、これ以上削ると意味が変わるため、そのままにしました。`,open:e=>`提案 ${e}件`,apart:e=>`手入力の${e}文は変えずに残しました。`,leaveAll:`すべて元のまま`,done:(e,t)=>t===0?`${e}か所を反映しました。`:`${e}か所を反映し、${t}か所は元のままです。`,unchanged:`文面は元のままです。`,back:`変更前の文面に戻す`,wentBack:`変更前の文面に戻しました。`,versions:`履歴`,original:`変更前の文面`,revised:`短く、親しみやすく`,returned:`変更前に戻した文面`,looking:`以前の版を表示しています`,toLatest:`最新に戻る`,bringBack:`この版に戻す`},zh:{example:`把通知改得更短、更亲切`,exampleReviewing:`逐条查看修改建议`,file:`受理时间调整通知`,gap:``,byWords:!1,count:e=>`全文 ${e} 字`,words:{title:`关于调整客户服务受理时间的通知`,greeting:`承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。`,why:`为应对咨询量的增长，我们近期调整了`,nameFirst:`客户服务支持中心`,whyEnd:`的安排。`,hoursHeading:`调整内容`,fromBefore:``,from:`兹定于`,fromAfter:` 2 月 3 日（周三）起，受理时间延长一小时，周六也可拨打电话咨询。`,saturday:`暂不提供受理服务`,asksHeading:`温馨提示`,busy:`调整后的前三天，预计电话线路将较为繁忙。`,urgent:`如有急事，请通过在线聊天联系`,nameSecond:`客户服务支持中心`,urgentEnd:`。`,contract:`如需变更合同内容，请于 1 月 29 日（周五）前提出申请。`,detour:`另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。`,sorry:`年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。`,reply:``,closing:`今后仍望各位客户一如既往地给予支持与厚爱。`},table:`受理时间`,day:`日期`,until:`2 月 2 日前`,since:`2 月 3 日起`,weekdays:`周一至周五`,weekdaysUntil:`9:00–18:00`,weekdaysSince:`9:00–19:00`,saturdays:`周六`,saturdaysSince:`10:00–17:00`,sundays:`周日及节假日`,closed:`休息`,changes:{title:{label:`标题`,after:`客服时间延长了`,reason:`只看标题就知道变了什么。`,again:`周六也能打电话找客服了`},greeting:{label:`开头的问候`,after:`感谢您一直以来的支持。`,reason:`把套话换成了平时说的话。`,again:`感谢您的支持。`},name:{label:`客服的叫法（2 处）`,after:`客服团队`,reason:`和官网上的叫法保持一致。`},from:{label:`“兹定于”改为“从”`,after:`从`,reason:`更接近口语。`},saturday:{label:`表格：周六一栏`,after:`休息`,reason:`和下一行“周日及节假日”的写法统一。`},detour:{label:`说明缘由的段落`,after:``,reason:`这一段只说了“不作说明”，删掉也不影响理解。`},sorry:{label:`年底的致歉`,after:`年底让您在电话里久等了，非常抱歉。`,reason:`如果要缩短，可以这样写。`,again:`年底让您久等了，抱歉。`},reply:{label:`联系方式`,after:`如有疑问，直接回复这封邮件即可，我们会在一个工作日内答复。`,reason:`读完之后，知道该去哪里问。`,again:`如有疑问，直接回复这封邮件即可。`}},shorter:{busy:`调整后的前三天，电话可能不太容易接通。`,contract:`如需变更合同，请在 1 月 29 日（周五）前联系我们。`,closing:`今后也请多多关照。`},wish:`改得短一些，语气亲切一点`,steps:[`通读了整篇通知`,`参考了过去两份通知的语气`,`整理出 8 处修改建议`],running:`正在阅读通知`,ran:`已读完并整理好建议`,answer:`我提了 8 处修改建议：把生硬的说法改得自然，并去掉一段可有可无的内容。`,chat:`Agent`,askAgent:`让 Agent 修改`,close:`关闭`,placeholder:`想怎么改？`,onlyHere:`在正文里选中要改的地方，我就只改那一处。`,short:`更短`,soft:`更亲切`,how:`希望怎么改？`,passage:`所选内容的改写`,asked:(e,t)=>`把“${e}”改得${t}`,rewritten:`改好了，请在正文里确认。`,rewrittenReason:`只改了您选中的地方。`,asItIs:`这一处已经很短了，再删意思就会变，所以保留原样。`,open:e=>`${e} 条建议`,apart:e=>`您亲手写的 ${e} 句没有改动。`,leaveAll:`全部保留原文`,done:(e,t)=>t===0?`已采纳 ${e} 处修改。`:`已采纳 ${e} 处修改，${t} 处保留原文。`,unchanged:`正文保持原样。`,back:`恢复修改前的版本`,wentBack:`已恢复修改前的版本。`,versions:`历史版本`,original:`修改前`,revised:`更短、更亲切`,returned:`恢复到修改前`,looking:`正在查看之前的版本`,toLatest:`回到最新版本`,bringBack:`恢复这一版`},en:{example:`Make a notice shorter and friendlier`,exampleReviewing:`Going through the changes`,file:`Support hours notice`,gap:` `,byWords:!0,count:e=>`${e} words`,words:{title:`Notice Regarding Changes to Customer Support Hours`,greeting:`We would like to take this opportunity to express our sincere gratitude for your continued patronage.`,why:`Following a rise in inquiries, we have reorganized `,nameFirst:`the Customer Support Center`,whyEnd:`.`,hoursHeading:`What is changing`,fromBefore:``,from:`Commencing`,fromAfter:` Wednesday, February 3, phone lines stay open one hour longer, and on Saturdays too.`,saturday:`Not in operation`,asksHeading:`Before you call`,busy:`It is anticipated that wait times may be longer than usual during the first three days.`,urgent:`If it’s urgent, you can reach `,nameSecond:`the Customer Support Center`,urgentEnd:` by chat.`,contract:`Should you wish to amend your contract, kindly submit your request by Friday, January 29.`,detour:`For reasons of space, a detailed account of the circumstances leading to this reorganization has been omitted from the present notice.`,sorry:`We kept many of you waiting on the phone in December, and everyone on the team feels terrible about it.`,reply:``,closing:`We remain at your disposal and look forward to continuing to serve you.`},table:`Phone hours`,day:`Day`,until:`Until Feb 2`,since:`From Feb 3`,weekdays:`Mon–Fri`,weekdaysUntil:`9 AM–6 PM`,weekdaysSince:`9 AM–7 PM`,saturdays:`Saturday`,saturdaysSince:`10 AM–5 PM`,sundays:`Sunday`,closed:`Closed`,changes:{title:{label:`Title`,after:`We’re now open longer`,reason:`The subject line alone now says what changes.`,again:`You can now call us on Saturdays`},greeting:{label:`Opening line`,after:`Thank you for being with us.`,reason:`Says the same thing in everyday words.`,again:`Thanks for being a customer.`},name:{label:`Name of the team (2 places)`,after:`our support team`,reason:`Matches the name on the help pages.`},from:{label:`“Commencing” to “From”`,after:`From`,reason:`Closer to how people talk.`},saturday:{label:`Table: Saturday`,after:`Closed`,reason:`Same wording as the Sunday row below.`},detour:{label:`Paragraph on the background`,after:``,reason:`It only says that something is left out, so nobody will miss it.`},sorry:{label:`Apology for December`,after:`We’re sorry for the long waits in December.`,reason:`If you want it shorter, this keeps the apology.`,again:`Sorry about the long waits in December.`},reply:{label:`Where to ask`,after:`Any questions? Just reply to this email and we’ll answer within one business day.`,reason:`Tells readers what to do next.`,again:`Any questions? Just reply to this email.`}},shorter:{busy:`Expect longer waits in the first three days.`,contract:`To change your contract, write to us by Friday, January 29.`,closing:`We look forward to hearing from you.`},wish:`Make it shorter and friendlier`,steps:[`Read the whole notice`,`Checked the tone of two earlier notices`,`Put together 8 changes`],running:`Reading the notice`,ran:`Changes are ready`,answer:`I suggest 8 changes: plainer wording throughout, and one paragraph gone that nobody will miss.`,chat:`Agent`,askAgent:`Ask the agent`,close:`Close`,placeholder:`What should change?`,onlyHere:`Select a passage in the text and I’ll rewrite just that.`,short:`Shorter`,soft:`Friendlier`,how:`What should change?`,passage:`Passage you selected`,asked:(e,t)=>`“${e}” – ${t}`,rewritten:`Done. Have a look at it in the text.`,rewrittenReason:`Only the passage you selected has changed.`,asItIs:`This is already short. Cutting more would change what it says, so I left it.`,open:e=>e===1?`1 suggestion`:`${e} suggestions`,apart:e=>e===1?`The sentence you wrote yourself is untouched.`:`The ${e} sentences you wrote yourself are untouched.`,leaveAll:`Keep all as is`,done:(e,t)=>t===0?`${e} ${e===1?`change`:`changes`} made.`:`${e} ${e===1?`change`:`changes`} made, ${t} left as it was.`,unchanged:`The text is as it was.`,back:`Go back to the version before`,wentBack:`The notice is back to how it was before.`,versions:`Versions`,original:`Before the changes`,revised:`Shorter and friendlier`,returned:`Back to before`,looking:`You are looking at an earlier version`,toLatest:`Back to latest`,bringBack:`Restore this version`}},`writing-with-agent.texts`),Pe=[{id:`title`,pieces:[`title`],unit:`heading`},{id:`greeting`,pieces:[`greeting`],unit:`sentence`},{id:`name`,pieces:[`nameFirst`,`nameSecond`],unit:`word`},{id:`from`,pieces:[`from`],unit:`word`},{id:`saturday`,pieces:[`saturday`],unit:`value`},{id:`detour`,pieces:[`detour`],unit:`paragraph`},{id:`sorry`,pieces:[`sorry`],unit:`sentence`},{id:`reply`,pieces:[`reply`],unit:`paragraph`}],x={whiteSpace:`nowrap`},S=[`title`,`greeting`,`nameFirst`,`from`,`saturday`,`busy`,`contract`,`detour`,`sorry`,`reply`,`closing`],C=e=>new Promise(t=>setTimeout(t,e)),w=({state:e})=>e===`open`,T=({pieces:e})=>S.indexOf(e[0]??`closing`);function Fe({id:e,text:t}){let[n]=(0,_.useState)(t),r=(0,_.useRef)(null);return(0,_.useLayoutEffect)(()=>{r.current!==null&&r.current.textContent!==t&&(r.current.textContent=t)},[t]),(0,v.jsx)(`span`,{ref:r,"data-piece":e,children:n})}function E({as:e,locked:t,onWrite:n,children:r}){let[i,a]=(0,_.useState)(0),o=(0,_.useRef)([]),s=e=>[...e.querySelectorAll(`[data-piece]`)].map(({dataset:e})=>e.piece??``);return(0,v.jsx)(e,{contentEditable:t?void 0:`plaintext-only`,suppressContentEditableWarning:!0,spellCheck:!1,style:{outline:`none`,whiteSpace:`pre-wrap`},onFocus:({currentTarget:e})=>{o.current=s(e)},onInput:({currentTarget:e})=>{let t=s(e);n(Object.fromEntries(o.current.map(t=>[t,e.querySelector(`[data-piece="${t}"]`)?.textContent??``]))),t.length<o.current.length&&a(i+1)},children:r},i)}var Ie=[`sorry`];function D({reviewed:e=!1}){let s=te(b),u=re(720),d=({id:e,pieces:t,unit:n},r,i)=>{let a=s.changes[e];return{id:e,pieces:t,unit:n,before:r[t[0]],label:a.label,after:a.after,reason:a.reason,again:`again`in a?a.again:void 0,own:t.some(e=>i.includes(e)),state:`open`}},[h,g]=(0,_.useState)(()=>({words:s.words,changes:e?Pe.map(e=>d(e,s.words,Ie)):[]})),[y,S]=(0,_.useState)([]),[D,O]=(0,_.useState)([]),[Le,Re]=(0,_.useState)(Ie),[k,A]=(0,_.useState)(e?`greeting`:void 0),[ze,Be]=(0,_.useState)(),[Ve,j]=(0,_.useState)(e?[{id:`wish`,kind:`user`,text:s.wish},{id:`run`,kind:`run`},{id:`answer`,kind:`answer`}]:[]),[He,Ue]=(0,_.useState)(e?``:s.wish),[M,We]=(0,_.useState)(e?s.steps.length:void 0),[N,Ge]=(0,_.useState)(()=>e?[{id:`original`,name:s.original,at:Date.now(),byAgent:!1,work:{words:s.words,changes:[]}}]:[]),[P,F]=(0,_.useState)(),[Ke,I]=(0,_.useState)(!1),[L,R]=(0,_.useState)(),[z,qe]=(0,_.useState)(``),B=(0,_.useRef)(null),Je=(0,_.useRef)(null),V=(0,_.useRef)(h);(0,_.useEffect)(()=>{V.current=h},[h]),Me(B,{held:L!==void 0}),(0,_.useEffect)(()=>{if(D.length===0)return;let e=window.setTimeout(()=>O([]),1e3);return()=>window.clearTimeout(e)},[D]);let H=N.find(({id:e})=>e===P&&e!==N[0]?.id),{words:U,changes:Ye}=H?.work??h,W=h.changes.filter(w).toSorted((e,t)=>T(e)-T(t)),G=W.filter(({working:e})=>!e),Xe=M!==void 0&&M<s.steps.length,K=e=>j(t=>[...t,e]),q=(e,t,n)=>Ge(r=>[{id:crypto.randomUUID(),name:e,at:Date.now(),byAgent:t,work:{words:n.words,changes:[]}},...r]),Ze=e=>{g(t=>({...t,words:{...t.words,...e}})),Re(t=>[...new Set([...t,...Object.entries(e).flatMap(([e,t])=>t===V.current.words[e]?[]:e)])])},Qe=async()=>{K({id:`run`,kind:`run`}),N.length===0&&q(s.original,!1,V.current);for(let[e]of s.steps.entries())We(e),await C(1100);for(let e of Pe){let t=d(e,V.current.words,Le);g(e=>({...e,changes:[...e.changes.filter(({id:e})=>e!==t.id),t]})),await C(110)}We(s.steps.length),K({id:`answer`,kind:`answer`})},J=()=>{Ke||Je.current?.focus({preventScroll:!0})},Y=(e,t,n)=>{let r=V.current,i=r.changes.map(r=>e.includes(r.id)?{...r,after:n??r.after,state:t}:r),a={words:{...r.words,...Object.fromEntries(i.filter(({id:t,state:n})=>e.includes(t)&&n===`taken`).flatMap(({pieces:e,after:t})=>e.map(e=>[e,t])))},changes:i};S([...y,r]),g(a),O(e),e.length>1&&J();let o=G.findIndex(({id:e})=>e===k),c=[...G.slice(o+1),...G.slice(0,o+1)].filter(({id:t})=>!e.includes(t));if(A(k===void 0||e.length>1?void 0:c[0]?.id),c.every(({own:t})=>t&&e.length>1)){j(e=>[...e.filter(({kind:e})=>e!==`done`),{id:crypto.randomUUID(),kind:`done`}]);let e=N[0]?.work.words;Object.values(a.words).join()!==Object.values(e??{}).join()&&q(s.revised,!0,a)}},$e=e=>{let t=h.changes.find(t=>t.id===e);t!==void 0&&(S([...y,h]),g({words:{...h.words,...Object.fromEntries(t.pieces.map(e=>[e,t.before]))},changes:h.changes.map(t=>t.id===e?{...t,state:`open`}:t)}),j(e=>e.filter(({kind:e})=>e!==`done`)),A(e),J())},et=()=>{let e=y.at(-1);if(e===void 0)return;let t=e.changes.find(({id:e,state:t})=>t===`open`&&h.changes.some(t=>t.id===e&&!w(t)));S(y.slice(0,-1)),g(e),j(e=>e.filter(({kind:e})=>e!==`done`)),A(t?.id)},tt=e=>{e!==void 0&&(S([...y,h]),g(e.work),A(void 0),F(void 0),J(),q(s.returned,!1,e.work),j(e=>[...e.filter(({kind:e})=>e!==`done`),{id:crypto.randomUUID(),kind:`agent`,text:s.wentBack}]))},nt=async e=>{let{id:t,again:n}=e,r=e=>g(n=>({...n,changes:n.changes.map(n=>n.id===t?{...n,...e}:n)}));A(void 0),r({working:!0}),await C(1500),r({working:!1,after:n??e.after,again:void 0}),A(t)},rt=async e=>{let t=L;R(void 0),qe(``);let n=[...B.current?.querySelectorAll(`[data-piece]`)??[]].find(e=>t?.intersectsNode(e))?.dataset.piece;if(n===void 0)return;let r=V.current.words[n];K({id:crypto.randomUUID(),kind:`user`,text:s.asked(r.trim(),e)});let i=`passage-${n}`,a={id:i,pieces:[n],unit:`sentence`,label:s.passage,before:r,after:r,reason:s.rewrittenReason,own:!1,state:`open`,working:!0};g(e=>({...e,changes:[...e.changes.filter(e=>e.id!==i),a]})),await C(1600);let o=s.shorter[n],c=o!==void 0&&o!==r;g(e=>({...e,changes:c?e.changes.map(e=>e.id===i?{...e,after:o,working:!1}:e):e.changes.filter(e=>e.id!==i)})),c&&A(i),K({id:crypto.randomUUID(),kind:`agent`,text:c?s.rewritten:s.asItIs})},it=()=>{let e=document.getSelection(),t=e!==null&&e.rangeCount>0?e.getRangeAt(0):void 0,n=t!==void 0&&!t.collapsed&&H===void 0&&B.current?.contains(t.commonAncestorContainer)===!0&&t.toString().trim()!==``;R(n?t.cloneRange():void 0)},at=e=>{F(void 0),I(!1),A(e)},ot=e=>{let t=G.findIndex(({id:e})=>e===k),n=G[((t===-1&&e===-1?0:t)+e+G.length)%G.length];n!==void 0&&A(n.id)},st=e=>{Ue(``),K({id:crypto.randomUUID(),kind:`user`,text:e}),M===void 0?Qe():K({id:crypto.randomUUID(),kind:`agent`,text:s.onlyHere})},X=e=>{let t=Ye.find(t=>t.pieces.includes(e)&&(w(t)||D.includes(t.id)));return t===void 0?(0,v.jsx)(Fe,{id:e,text:U[e]},e):(0,v.jsx)(De,{id:t.id,before:t.before,after:t.after,unit:t.unit,reason:t.reason,own:t.own,state:t.state,working:t.working??!1,editable:t.unit!==`value`,onTake:e=>Y([t.id],`taken`,e),onLeave:()=>Y([t.id],`left`),...t.again!==void 0&&{onAskAgain:()=>void nt(t)}},e)},ct=e=>U[e]!==``||Ye.some(t=>t.pieces.includes(e)&&w(t)),Z={locked:H!==void 0,onWrite:Ze},lt=Object.values(U).join(` `),ut=s.byWords?lt.split(/\s+/).filter(Boolean).length:lt.replaceAll(/\s/g,``).length,Q=h.changes.filter(({state:e})=>e===`taken`).length,dt=h.changes.filter(({state:e})=>e===`left`).length,$=W.filter(({own:e})=>e).length,ft=(0,v.jsx)(be,{label:s.chat,style:{height:`100%`},streaming:Xe,footer:(0,v.jsx)(a,{value:He,onValueChange:Ue,placeholder:s.placeholder,maxRows:4,working:Xe,onSend:st}),children:Ve.map(e=>(0,v.jsx)(ye,{message:e.id,startsTurn:e.kind===`user`,children:e.kind===`run`?(0,v.jsx)(le,{runningLabel:s.running,doneLabel:s.ran,steps:s.steps.slice(0,(M??0)+1).map((e,t)=>({id:e,text:e,state:t===M?`running`:`done`}))}):e.kind===`answer`?(0,v.jsxs)(p,{from:`agent`,children:[(0,v.jsx)(m,{children:s.answer}),(0,v.jsx)(Oe,{"aria-label":s.wish,changes:h.changes.toSorted((e,t)=>T(e)-T(t)).map(({id:e,label:t,before:n,after:r,state:i,own:a})=>({id:e,label:t,state:i,own:a,kind:n===``?`new`:r===``?`gone`:`both`})),current:k,lit:ze,onPlace:at,onPoint:Be,onUndo:$e})]}):e.kind===`done`?(0,v.jsxs)(p,{from:`agent`,children:[(0,v.jsxs)(m,{children:[Q===0?s.unchanged:s.done(Q,dt),$>0&&s.gap,$>0&&s.apart($)]}),Q>0&&(0,v.jsx)(`div`,{children:(0,v.jsx)(f,{tone:`secondary`,size:`small`,leading:(0,v.jsx)(l,{icon:r}),onClick:()=>tt(N.at(-1)),children:s.back})})]}):e.kind===`user`||e.kind===`agent`?(0,v.jsx)(p,{from:e.kind,children:(0,v.jsx)(m,{children:e.text})}):null},e.id))}),pt=(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(_e,{showsKeys:!0,title:s.open(G.length),places:H===void 0?G:[],working:H===void 0&&W.length>G.length,done:Q===0?s.unchanged:s.done(Q,dt),current:k,onCurrentChange:A,leaveAllLabel:s.leaveAll,onLeaveAll:()=>Y(G.map(({id:e})=>e),`left`),onTakeAll:G.every(({own:e})=>e)?void 0:()=>Y(G.filter(({own:e})=>!e).map(({id:e})=>e),`taken`),style:{maxWidth:464}}),(0,v.jsxs)(he,{framed:!0,open:H!==void 0,children:[(0,v.jsx)(me,{children:s.looking}),(0,v.jsx)(f,{tone:`quiet`,size:`small`,onClick:()=>F(void 0),children:s.toLatest}),(0,v.jsx)(f,{tone:`primary`,size:`small`,onClick:()=>tt(H),children:s.bringBack})]}),(0,v.jsx)(he,{open:u&&M===void 0,style:{justifySelf:`end`},children:(0,v.jsx)(f,{tone:`surface`,leading:(0,v.jsx)(l,{icon:ae}),onClick:()=>I(!0),children:s.askAgent})})]}),mt=(0,v.jsx)(ie,{foot:pt,style:{height:`100%`},children:(0,v.jsx)(`div`,{style:{maxWidth:560,margin:`0 auto`,padding:u?`var(--space-10) var(--space-8) var(--space-16) 40px`:`var(--space-16) 48px`},children:(0,v.jsx)(ge,{ref:Je,showsKeys:!0,current:k,onCurrentChange:A,lit:ze,onPoint:Be,children:(0,v.jsxs)(Te,{ref:B,onPointerUp:it,onKeyUp:({shiftKey:e})=>e&&it(),children:[(0,v.jsx)(E,{as:`h1`,...Z,children:X(`title`)}),(0,v.jsxs)(E,{as:`p`,...Z,children:[X(`greeting`),s.gap,X(`why`),X(`nameFirst`),X(`whyEnd`)]}),(0,v.jsx)(E,{as:`h2`,...Z,children:X(`hoursHeading`)}),(0,v.jsxs)(E,{as:`p`,...Z,children:[X(`fromBefore`),X(`from`),X(`fromAfter`)]}),(0,v.jsxs)(`table`,{"aria-label":s.table,style:u?{fontSize:`var(--text-note)`}:void 0,children:[(0,v.jsx)(`thead`,{children:(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{scope:`col`,children:s.day}),(0,v.jsx)(`th`,{scope:`col`,children:s.until}),(0,v.jsx)(`th`,{scope:`col`,children:s.since})]})}),(0,v.jsxs)(`tbody`,{children:[(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{scope:`row`,style:x,children:s.weekdays}),(0,v.jsx)(`td`,{style:x,children:s.weekdaysUntil}),(0,v.jsx)(`td`,{style:x,children:s.weekdaysSince})]}),(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{scope:`row`,style:x,children:s.saturdays}),(0,v.jsx)(`td`,{children:X(`saturday`)}),(0,v.jsx)(`td`,{style:x,children:s.saturdaysSince})]}),(0,v.jsx)(ve,{of:`saturday`,colSpan:3}),(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{scope:`row`,style:x,children:s.sundays}),(0,v.jsx)(`td`,{children:s.closed}),(0,v.jsx)(`td`,{children:s.closed})]})]})]}),(0,v.jsx)(E,{as:`h2`,...Z,children:X(`asksHeading`)}),(0,v.jsxs)(`ul`,{children:[(0,v.jsx)(E,{as:`li`,...Z,children:X(`busy`)}),(0,v.jsxs)(E,{as:`li`,...Z,children:[X(`urgent`),X(`nameSecond`),X(`urgentEnd`)]}),(0,v.jsx)(E,{as:`li`,...Z,children:X(`contract`)})]}),ct(`detour`)&&(0,v.jsx)(E,{as:`p`,...Z,children:X(`detour`)}),(0,v.jsx)(E,{as:`p`,...Z,children:X(`sorry`)}),ct(`reply`)&&(0,v.jsx)(E,{as:`p`,...Z,children:X(`reply`)}),(0,v.jsx)(E,{as:`p`,...Z,children:X(`closing`)})]})})})});return(0,v.jsxs)(`div`,{style:{height:`100dvh`},onKeyDown:Ee({onNext:()=>ot(1),onPrevious:()=>ot(-1),onTake:()=>{k!==void 0&&Y([k],`taken`)},onLeave:()=>{k!==void 0&&Y([k],`left`)},onUndo:et}),children:[(0,v.jsxs)(xe,{style:{"--surface-color":`var(--color-surface)`},children:[(0,v.jsxs)(we,{children:[(0,v.jsx)(Se,{title:s.file}),(0,v.jsxs)(Ce,{style:{alignItems:`center`},children:[!u&&(0,v.jsx)(i,{text:s.count(ut),style:{marginInlineEnd:`var(--space-4)`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`}}),N.length>1&&(0,v.jsxs)(c,{children:[(0,v.jsx)(pe,{render:u?(0,v.jsx)(de,{label:s.versions,children:(0,v.jsx)(l,{icon:t})}):(0,v.jsx)(f,{tone:`quiet`,leading:(0,v.jsx)(l,{icon:t}),children:s.versions})}),(0,v.jsxs)(o,{padded:!0,align:`end`,children:[(0,v.jsx)(ee,{children:s.versions}),(0,v.jsx)(Ne,{versions:N,...P!==void 0&&{shown:P},onShow:F,onReturn:e=>tt(N.find(t=>t.id===e))})]})]}),u&&(0,v.jsx)(de,{label:s.chat,tooltipAlign:`end`,onClick:()=>I(!0),children:(0,v.jsx)(l,{icon:n})})]})]}),u?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`div`,{style:{flex:1,minHeight:0},children:mt}),(0,v.jsx)(ue,{side:`bottom`,open:Ke,onOpenChange:I,children:(0,v.jsxs)(ce,{style:{height:`min(620px, 88dvh)`},children:[(0,v.jsxs)(se,{children:[(0,v.jsx)(fe,{children:s.chat}),(0,v.jsx)(ne,{label:s.close})]}),(0,v.jsx)(`div`,{style:{flex:1,minHeight:0},children:ft})]})})]}):(0,v.jsxs)(Ae,{style:{flex:1,minHeight:0},children:[(0,v.jsx)(ke,{minSize:440,style:{height:`100%`},children:mt}),(0,v.jsx)(je,{}),(0,v.jsx)(ke,{defaultSize:340,minSize:280,maxSize:440,style:{height:`100%`},children:ft})]})]}),(0,v.jsx)(c,{open:L!==void 0,onOpenChange:e=>{e||R(void 0)},children:(0,v.jsx)(o,{anchor:()=>L===void 0?null:{getBoundingClientRect:()=>L.getBoundingClientRect(),getClientRects:()=>L.getClientRects(),contextElement:B.current??void 0},"aria-label":s.passage,side:`top`,sideOffset:8,children:(0,v.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--control-gap)`},children:[(0,v.jsx)(f,{tone:`plain`,size:`small`,leading:(0,v.jsx)(l,{icon:ae}),onClick:()=>void rt(s.short),children:s.short}),(0,v.jsx)(f,{tone:`plain`,size:`small`,onClick:()=>void rt(s.soft),children:s.soft}),(0,v.jsx)(oe,{size:`small`,"aria-label":s.how,placeholder:s.how,value:z,onValueChange:qe,onEnter:()=>{z.trim()!==``&&rt(z.trim())},style:{width:200}})]})})})]})}function O(){return(0,v.jsx)(D,{reviewed:!0})}function Le(){let e=te(b);return(0,v.jsxs)(g,{children:[(0,v.jsx)(d,{id:`writing`,code:{ja:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

export function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
              closing:
                "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
            },
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "もっと短く、親しみやすくしてください",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed ? "" : "もっと短く、親しみやすくしてください",
  );
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "変更前の文面",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "カスタマーサポート受付時間の変更に関するご案内",
                greeting: "平素より格別のご高配を賜り、厚く御礼申し上げます。",
                why: "お問い合わせの増加に対応するため、このたび",
                nameFirst: "カスタマーサポートセンター",
                whyEnd: "の体制を見直しました。",
                hoursHeading: "変更の内容",
                fromBefore: "2月3日（水）",
                from: "より",
                fromAfter:
                  "、受付時間を1時間延長し、土曜日もお電話を承ります。",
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
                closing:
                  "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
              },
              changes: [],
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.replaceAll(/\\s/g, "").length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`提案 \${ready.length}件\`}
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "文面は元のままです。"
            : left === 0
              ? \`\${taken}か所を反映しました。\`
              : \`\${taken}か所を反映し、\${left}か所は元のままです。\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>以前の版を表示しています</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          最新に戻る
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          この版に戻す
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          エージェントに頼む
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="受付時間のお知らせ" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`全文 \${count}文字\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

export function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
      from: { label: "“兹定于”改为“从”", after: "从", reason: "更接近口语。" },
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
              sorry:
                "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
              reply: "",
              closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
            },
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          { id: "wish", kind: "user", text: "改得短一些，语气亲切一点" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "改得短一些，语气亲切一点");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "修改前",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "关于调整客户服务受理时间的通知",
                greeting:
                  "承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。",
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
                contract:
                  "如需变更合同内容，请于 1 月 29 日（周五）前提出申请。",
                detour:
                  "另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。",
                sorry:
                  "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
                reply: "",
                closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
              },
              changes: [],
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.replaceAll(/\\s/g, "").length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`\${ready.length} 条建议\`}
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "正文保持原样。"
            : left === 0
              ? \`已采纳 \${taken} 处修改。\`
              : \`已采纳 \${taken} 处修改，\${left} 处保留原文。\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>正在查看之前的版本</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          回到最新版本
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          恢复这一版
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          让 Agent 修改
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="受理时间调整通知" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`全文 \${count} 字\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

export function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          { id: "wish", kind: "user", text: "Make it shorter and friendlier" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed ? "" : "Make it shorter and friendlier",
  );
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "Before the changes",
            at: Date.now(),
            byAgent: false,
            work: {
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
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.split(/\\s+/).filter(Boolean).length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : \`\${ready.length} suggestions\`
        }
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "The text is as it was."
            : left === 0
              ? \`\${taken} \${taken === 1 ? "change" : "changes"} made.\`
              : \`\${taken} \${taken === 1 ? "change" : "changes"} made, \${left} left as it was.\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>You are looking at an earlier version</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          Back to latest
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          Restore this version
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          Ask the agent
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="Support hours notice" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`\${count} words\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
}`,key:`writing-with-agent.code.writing`},needs:{parts:[`action-bar`,`agent-icons`,`agent-steps`,`button`,`change-bar`,`chat-thread`,`composer`,`drawer`,`icon`,`input`,`message`,`page`,`page-header`,`popover`,`prose`,`change-in-text`,`proposed-change`,`resizable`,`round-selection`,`scroll-area`,`text-morph`,`use-narrow`,`version-list`],packages:[]},title:e.example,flush:!0,of:D}),(0,v.jsx)(d,{id:`reviewing`,code:{ja:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
              closing:
                "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
            },
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "もっと短く、親しみやすくしてください",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed ? "" : "もっと短く、親しみやすくしてください",
  );
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "変更前の文面",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "カスタマーサポート受付時間の変更に関するご案内",
                greeting: "平素より格別のご高配を賜り、厚く御礼申し上げます。",
                why: "お問い合わせの増加に対応するため、このたび",
                nameFirst: "カスタマーサポートセンター",
                whyEnd: "の体制を見直しました。",
                hoursHeading: "変更の内容",
                fromBefore: "2月3日（水）",
                from: "より",
                fromAfter:
                  "、受付時間を1時間延長し、土曜日もお電話を承ります。",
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
                closing:
                  "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
              },
              changes: [],
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.replaceAll(/\\s/g, "").length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`提案 \${ready.length}件\`}
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "文面は元のままです。"
            : left === 0
              ? \`\${taken}か所を反映しました。\`
              : \`\${taken}か所を反映し、\${left}か所は元のままです。\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>以前の版を表示しています</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          最新に戻る
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          この版に戻す
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          エージェントに頼む
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="受付時間のお知らせ" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`全文 \${count}文字\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
}

export function Reviewing() {
  return <Writing reviewed />;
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
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
      from: { label: "“兹定于”改为“从”", after: "从", reason: "更接近口语。" },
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
              sorry:
                "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
              reply: "",
              closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
            },
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          { id: "wish", kind: "user", text: "改得短一些，语气亲切一点" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "改得短一些，语气亲切一点");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "修改前",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "关于调整客户服务受理时间的通知",
                greeting:
                  "承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。",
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
                contract:
                  "如需变更合同内容，请于 1 月 29 日（周五）前提出申请。",
                detour:
                  "另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。",
                sorry:
                  "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
                reply: "",
                closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
              },
              changes: [],
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.replaceAll(/\\s/g, "").length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`\${ready.length} 条建议\`}
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "正文保持原样。"
            : left === 0
              ? \`已采纳 \${taken} 处修改。\`
              : \`已采纳 \${taken} 处修改，\${left} 处保留原文。\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>正在查看之前的版本</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          回到最新版本
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          恢复这一版
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          让 Agent 修改
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="受理时间调整通知" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`全文 \${count} 字\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
}

export function Reviewing() {
  return <Writing reviewed />;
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
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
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

const ownAtFirst = ["sorry"];

function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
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
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
            ownAtFirst,
          ),
        )
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          { id: "wish", kind: "user", text: "Make it shorter and friendlier" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed ? "" : "Make it shorter and friendlier",
  );
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "Before the changes",
            at: Date.now(),
            byAgent: false,
            work: {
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
            },
          },
        ]
      : [],
  );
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
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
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
  const count = letters.split(/\\s+/).filter(Boolean).length;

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

  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : \`\${ready.length} suggestions\`
        }
        places={old === undefined ? ready : []}
        working={old === undefined && open.length > ready.length}
        done={
          taken === 0
            ? "The text is as it was."
            : left === 0
              ? \`\${taken} \${taken === 1 ? "change" : "changes"} made.\`
              : \`\${taken} \${taken === 1 ? "change" : "changes"} made, \${left} left as it was.\`
        }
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
        style={{ maxWidth: 464 }}
      />
      <ActionBar framed open={old !== undefined}>
        <ActionBarText>You are looking at an earlier version</ActionBarText>
        <Button tone="quiet" size="small" onClick={() => setShown(undefined)}>
          Back to latest
        </Button>
        <Button tone="primary" size="small" onClick={() => returnTo(old)}>
          Restore this version
        </Button>
      </ActionBar>
      <ActionBar
        open={isPhone && step === undefined}
        style={{ justifySelf: "end" }}
      >
        <Button
          tone="surface"
          leading={<Icon icon={AgentIcon} />}
          onClick={() => setChatIsOpen(true)}
        >
          Ask the agent
        </Button>
      </ActionBar>
    </>
  );

  const desk = (
    <ScrollArea foot={foot} style={{ height: "100%" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: isPhone
            ? "var(--space-10) var(--space-8) var(--space-16) 40px"
            : "var(--space-16) 48px",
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
  );

  return (
    <div
      style={{ height: "100dvh" }}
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
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title="Support hours notice" />
          <PageHeaderActions style={{ alignItems: "center" }}>
            {!isPhone && (
              <TextMorph
                text={\`\${count} words\`}
                style={{
                  marginInlineEnd: "var(--space-4)",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                }}
              />
            )}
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
}

export function Reviewing() {
  return <Writing reviewed />;
}`,key:`writing-with-agent.code.reviewing`},needs:{parts:[`action-bar`,`agent-icons`,`agent-steps`,`button`,`change-bar`,`chat-thread`,`composer`,`drawer`,`icon`,`input`,`message`,`page`,`page-header`,`popover`,`prose`,`change-in-text`,`proposed-change`,`resizable`,`round-selection`,`scroll-area`,`text-morph`,`use-narrow`,`version-list`],packages:[]},title:e.exampleReviewing,flush:!0,of:O})]})}export{Le as default,y as meta,b as texts};
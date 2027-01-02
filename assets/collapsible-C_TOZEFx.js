import{Co as e,Ji as t,So as n,Yi as r,bo as i,ju as a,n as o,t as s}from"./index-glnm_Mig.js";var c=a(),l=r({ja:{first:`先日はありがとう
ございました。`,more:`続きを読む`,rest:`お菓子はその日に
なくなりました。`,last:`またお会いできる日を楽しみに。`},zh:{first:`谢谢您上次
远道而来。`,more:`展开全文`,rest:`点心当天下午
就被抢光了。`,last:`盼着下次再见。`},en:{first:`Thank you for
coming by.`,more:`Read on`,rest:`The cookies
are all gone.`,last:`We hope to see you soon.`}},`scenes/collapsible.texts`);function u(){let r=t(l),a=o(1500);return(0,c.jsx)(s,{name:`collapsible`,beat:a,ground:`desk`,children:(0,c.jsxs)(`div`,{className:`pv-thanks`,children:[(0,c.jsx)(`p`,{children:r.first}),(0,c.jsxs)(i,{open:a===1,children:[(0,c.jsx)(e,{children:r.more}),(0,c.jsx)(n,{children:(0,c.jsx)(`p`,{children:r.rest})})]}),(0,c.jsx)(`p`,{children:r.last})]})})}export{u as default,l as texts};
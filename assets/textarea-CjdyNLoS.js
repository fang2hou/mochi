import{Au as e,Gn as t,Ji as n,n as r,qi as i,t as a}from"./index-CiOPeR9O.js";import{t as o}from"./typed-text-DYAG-Epb.js";var s=e(),c=n({ja:{note:`おつかれさま！
お菓子あります`,more:`
ご自由にどうぞ`},zh:{note:`大家辛苦了！
茶水间有蛋糕`,more:`
别客气！`},en:{note:`Thank you all!
There is cake.`,more:`
Enjoy!`}},`scenes/textarea.texts`);function l(){let e=i(c),n=r(260,1400),l=n===2?e.note+e.more:e.note;return(0,s.jsx)(a,{name:`textarea`,beat:n,children:(0,s.jsx)(`div`,{className:`pv-note`,children:(0,s.jsx)(t,{minRows:2,value:l,readOnly:!0,cover:(0,s.jsx)(o,{text:l})})})})}export{l as default,c as texts};
import{Ji as e,Kn as t,Yi as n,ju as r,n as i,t as a}from"./index-glnm_Mig.js";import{t as o}from"./typed-text-DwRMed4i.js";var s=r(),c=n({ja:{note:`おつかれさま！
お菓子あります`,more:`
ご自由にどうぞ`},zh:{note:`大家辛苦了！
茶水间有蛋糕`,more:`
别客气！`},en:{note:`Thank you all!
There is cake.`,more:`
Enjoy!`}},`scenes/textarea.texts`);function l(){let n=e(c),r=i(260,1400),l=r===2?n.note+n.more:n.note;return(0,s.jsx)(a,{name:`textarea`,beat:r,children:(0,s.jsx)(`div`,{className:`pv-note`,children:(0,s.jsx)(t,{minRows:2,value:l,readOnly:!0,cover:(0,s.jsx)(o,{text:l})})})})}export{l as default,c as texts};
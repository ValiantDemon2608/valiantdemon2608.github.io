var u={exports:{}},o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l;function d(){if(l)return o;l=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function n(x,e,s){var i=null;if(s!==void 0&&(i=""+s),e.key!==void 0&&(i=""+e.key),"key"in e){s={};for(var a in e)a!=="key"&&(s[a]=e[a])}else s=e;return e=s.ref,{$$typeof:t,type:x,key:i,ref:e!==void 0?e:null,props:s}}return o.Fragment=r,o.jsx=n,o.jsxs=n,o}var m;function R(){return m||(m=1,u.exports=d()),u.exports}var f=R();const p="/".replace(/\/$/,""),v=(t,r="")=>p+(t?"/en":"")+"/"+(r?r+"/":""),T=t=>(r,n)=>t?n:r,j="ValiantDemon2608",E="https://github.com/"+j,c={email:"",telegram:"https://t.me/ValiantDemon2608",resume:""},b=Object.entries({GitHub:E,Telegram:c.telegram,Email:c.email,PDF:c.resume}).filter(([,t])=>t).map(([t,r])=>({name:t,value:t==="Telegram"?"@"+r.split("/").pop():r,href:t==="Email"?"mailto:"+r:t==="PDF"?p+"/"+r:r})),k=t=>Object.entries(t?{"":"Home",about:"About",projects:"Projects",contact:"Contact"}:{"":"Главная",about:"Обо мне",projects:"Проекты",contact:"Связаться"}),_=["Изучаю информационную безопасность, пишу код и создаю собственные продукты.","I study information security, write code and build my own products."];export{j as a,p as b,b as c,E as g,_ as i,f as j,k as n,T as t,v as u};


/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Dt as e,M as t,N as n,_ as r}from"./src-BVjLLwVO.js";import{Pt as i,S as a,U as o,b as s,dt as c,f as l,ft as u,h as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{u as f}from"./runtime-dom.esm-bundler-BxybgQiV.js";import{t as p}from"./settings-DWXQ64R7.js";import{t as m}from"./page-header-CR3mtnOl.js";import{l as h,t as g}from"./index-B_a5QUzm.js";var _=a({__name:`menuswitch`,setup(a){let _=p(),v=h(),y=g();function b(){y.switchTo(v.actived-1>=0?v.actived-1:v.allMenus.length-1)}function x(){y.switchTo(v.actived+1<v.allMenus.length?v.actived+1:0)}return(a,p)=>{let h=m,g=e,v=t,y=n,S=r;return o(),d(`div`,null,[s(h,{title:`导航切换`,description:`可切换并激活指定的导航`}),s(S,{"main-class":`space-y-2`},{default:c(()=>[u(l(`p`,null,` 该特性只有在导航模式为 side 和 head 时生效。 `,512),[[f,![`side`,`head`].includes(i(_).settings.menu.mode)]]),s(y,null,{default:c(()=>[s(v,{variant:`outline`,disabled:![`side`,`head`].includes(i(_).settings.menu.mode),onClick:b},{default:c(()=>[s(g,{name:`i-mdi:arrow-left`})]),_:1},8,[`disabled`]),s(v,{variant:`outline`,disabled:![`side`,`head`].includes(i(_).settings.menu.mode),onClick:x},{default:c(()=>[s(g,{name:`i-mdi:arrow-right`})]),_:1},8,[`disabled`])]),_:1})]),_:1})])}}});export{_ as default};
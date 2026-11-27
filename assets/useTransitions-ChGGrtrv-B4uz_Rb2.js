
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{B as e,Tt as t,V as n,ct as r,d as i,yt as a}from"./runtime-core.esm-bundler-n_q3MlBT.js";function o(e){return typeof e==`function`?e():a(e)?e.value:e}function s({config:a,dataset:s}){let c=i(()=>o(a)??{}),l=i(()=>o(s)),u=t(!!c.value.enable),d=null,f=null;function p(){d!==null&&(clearTimeout(d),d=null)}function m(){p();let e=c.value,t=!!e.enable,n=Number(e.activationDelayMs)||0;!t||n<=0?u.value=t:(u.value=!1,d=setTimeout(()=>{u.value=!!c.value.enable,d=null},n))}function h(e){f?.(),f=null,e&&(f=r(l,m,{deep:!0}))}return r(()=>c.value.pauseOnDatasetChange,h,{immediate:!0}),r(()=>c.value.enable,e=>{p(),u.value=!!e}),r(()=>c.value.activationDelayMs,()=>{d!==null&&m()}),e(()=>{c.value.pauseOnLoad&&m()}),n(()=>{p(),f?.()}),{transitionEnabled:u,pause:m}}export{s as t};
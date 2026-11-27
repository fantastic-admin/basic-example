
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{L as e,P as t,Tt as n,ct as r}from"./runtime-core.esm-bundler-n_q3MlBT.js";function i(i,a){let o=n(!1),s=null;function c(){s&&(s=(s.disconnect(),null))}async function l(){c(),await t();let e=i.value;e&&(s=new ResizeObserver(e=>{let t=e[0].contentRect.width;o.value=t<a.value}),s.observe(e))}return r([i,a],()=>{l()},{immediate:!0}),e(c),{isResponsive:o,start:l,stop:c}}export{i as t};
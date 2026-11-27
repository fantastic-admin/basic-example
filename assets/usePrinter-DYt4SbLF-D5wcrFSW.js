
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pdf-_vFvkFri-Chvez-Iq.js","./dom-to-png-BciywWcQ-pJ2mqO7n.js","./lib-BaWaqwnJ-DvBLXr5U.js","./runtime-core.esm-bundler-n_q3MlBT.js","./chartExportOperations-Da4bx9-g-Dg9obpwa.js","./preload-helper-DclECHGd.js","./img-DmLkuOK6-foHPN3kr.js","./rolldown-runtime-BWaJ3C7D.js","./rolldown-runtime-DK3Fl9T5-DK3Fl9T5.js"])))=>i.map(i=>d[i]);
import{n as e}from"./chartExportOperations-Da4bx9-g-Dg9obpwa.js";import{t}from"./preload-helper-DclECHGd.js";function n({elementId:n,fileName:r,canPrint:i=!0,options:a}){let o=e(),s=e();async function c(e,t,n){i&&!e.busy.value&&e.run(async()=>{await new Promise(e=>setTimeout(e,100));try{await n()}catch(e){console.error(t,e)}})}function l(){return c(o,`Error generating PDF:`,async()=>{let{default:e}=await t(async()=>{let{default:e}=await import(`./pdf-_vFvkFri-Chvez-Iq.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);await e({domElement:document.getElementById(n),fileName:r,orientation:a.orientation,scale:a.scale,aspectRatio:a.aspectRatio??null})})}function u(){return c(s,`Error generating image:`,async()=>{let{default:e}=await t(()=>import(`./img-DmLkuOK6-foHPN3kr.js`).then(e=>e.t).then(e=>e.n),__vite__mapDeps([6,7,8,1,2,3,4]),import.meta.url);await e({domElement:document.getElementById(n),fileName:r,format:`png`,scale:a?.scale})})}return{generatePdf:l,generateImage:u,isPrinting:o.busy,isImaging:s.busy}}export{n as t};
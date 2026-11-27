
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Tt as e,d as t}from"./runtime-core.esm-bundler-n_q3MlBT.js";function n(){let n=e(0),r=t(()=>n.value>0);function i(){n.value+=1}function a(){n.value=Math.max(0,n.value-1)}async function o(e){i();try{return await e()}finally{a()}}return{busy:r,start:i,finish:a,run:o}}var r=new WeakMap;function i(e,t){let n=r.get(e),i=(n?n.then(t,t):t()).finally(()=>{r.get(e)===i&&r.delete(e)});return r.set(e,i),i}export{n,i as t};
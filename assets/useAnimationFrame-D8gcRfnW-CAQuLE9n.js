
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{L as e}from"./runtime-core.esm-bundler-n_q3MlBT.js";function t(){let t=null,n=0,r=!1;function i(){n+=1,t!==null&&cancelAnimationFrame(t),t=null}function a(e){if(i(),r)return;let a=n;t=requestAnimationFrame(i=>{r||a!==n||(t=null,e(i))})}return e(()=>{r=!0,i()}),{request:a,cancel:i,isDisposed:()=>r}}export{t};
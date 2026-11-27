
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{n as e}from"./img-DmLkuOK6-foHPN3kr.js";function t(t,n){return e({domElement:t,base64:!0,img:!0,scale:n})}function n(e,n){return async function({scale:r=2}={}){if(!e.value)return;let{width:i,height:a}=e.value.getBoundingClientRect(),o=i/a,{imageUri:s,base64:c}=await t(e.value,r);return{imageUri:s,base64:c,title:n(),width:i,height:a,aspectRatio:o}}}export{t as n,n as t};
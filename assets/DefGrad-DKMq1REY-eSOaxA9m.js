
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{K as e,N as t,U as n,h as r,i}from"./runtime-core.esm-bundler-n_q3MlBT.js";var a=[`id`],o=[`offset`,`stop-color`,`stop-opacity`],s=[`id`],c=[`offset`,`stop-color`,`stop-opacity`],l=Object.assign({inheritAttrs:!1},{__name:`DefGrad`,props:{id:{type:String,required:!0},t:{type:String,required:!0,validator:e=>[`linear`,`radial`].includes(e)},stops:{type:Array,required:!0,validator:e=>e.every(e=>Array.isArray(e)&&e.length===3&&[`number`,`string`,`number`].includes(typeof e[0])&&typeof e[1]==`string`&&typeof e[2]==`number`)}},setup(l){return(u,d)=>l.t===`linear`?(n(),r(`linearGradient`,t({key:0},u.$attrs,{id:l.id}),[(n(!0),r(i,null,e(l.stops,([e,t,i],a)=>(n(),r(`stop`,{key:a,offset:e,"stop-color":t,"stop-opacity":i},null,8,o))),128))],16,a)):(n(),r(`radialGradient`,t({key:1},u.$attrs,{id:l.id}),[(n(!0),r(i,null,e(l.stops,([e,t,i],a)=>(n(),r(`stop`,{key:a,offset:e,"stop-color":t,"stop-opacity":i},null,8,c))),128))],16,s))}});export{l as t};
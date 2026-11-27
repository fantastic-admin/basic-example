
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{M as e,Pt as t,S as n,U as r,b as i,ct as a,d as o,dt as s,h as c,in as l,nt as u,q as d,tt as f}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{A as p,Ot as m,j as h}from"./src-BVjLLwVO.js";import{t as g}from"./Label-BL2Hr_yH.js";var _=h({name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]}),v=n({name:`BuiltInCheckbox`,__name:`index`,props:e({id:{},disabled:{type:Boolean},class:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{type:[Boolean,String,null]},modelModifiers:{}}),emits:e([`change`],[`update:modelValue`]),setup(e,{emit:n}){let h=e,_=n,v=u(e,`modelValue`),y=f(),b=o(()=>h.id||y);return a(v,e=>{_(`change`,e)}),(n,a)=>(r(),c(`div`,{class:l(t(m)(`flex-center-start gap-2`,h.class))},[i(t(p),{id:b.value,modelValue:v.value,"onUpdate:modelValue":a[0]||(a[0]=e=>v.value=e),disabled:e.disabled,class:l(h.itemClass)},null,8,[`id`,`modelValue`,`disabled`,`class`]),i(t(g),{for:b.value,class:l(t(m)(`text-sm cursor-pointer empty:hidden`,h.disabled&&`cursor-not-allowed opacity-60`,h.labelClass))},{default:s(()=>[d(n.$slots,`default`)]),_:3},8,[`for`,`class`])],2))}});export{_ as n,v as t};
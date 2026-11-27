
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e}from"./src-BVjLLwVO.js";import{K as t,Pt as n,S as r,U as i,X as a,b as o,dt as s,h as c,i as l,p as u,y as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as f}from"./kbd-twTmzStK.js";import{t as p}from"./KbdGroup-CdQVTGjw.js";import{t as m}from"./page-header-CR3mtnOl.js";var h={class:`flex flex-col gap-2`},g=r({__name:`_basic`,setup(e){return(e,t)=>(i(),c(`div`,h,[o(f,null,{default:s(()=>[...t[0]||(t[0]=[d(`Ctrl`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[1]||(t[1]=[d(`Alt`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[2]||(t[2]=[d(`Shift`,-1)])]),_:1})]))}}),_=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaKbd from '../index.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FaKbd>Ctrl</FaKbd>
    <FaKbd>Alt</FaKbd>
    <FaKbd>Shift</FaKbd>
  </div>
</template>
`,v={class:`flex flex-col gap-2`},y=[{title:`基础`,component:g,componentRaw:_},{title:`组合`,component:r({__name:`_group-basic`,setup(e){return(e,t)=>(i(),c(`div`,v,[o(p,null,{default:s(()=>[o(f,null,{default:s(()=>[...t[0]||(t[0]=[d(`⌘`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[1]||(t[1]=[d(`⇧`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[2]||(t[2]=[d(`K`,-1)])]),_:1})]),_:1}),o(p,null,{default:s(()=>[o(f,null,{default:s(()=>[...t[3]||(t[3]=[d(`Ctrl`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[4]||(t[4]=[d(`Alt`,-1)])]),_:1}),o(f,null,{default:s(()=>[...t[5]||(t[5]=[d(`Delete`,-1)])]),_:1})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaKbd from '../index.vue'
import FaKbdGroup from '../KbdGroup.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FaKbdGroup>
      <FaKbd>⌘</FaKbd>
      <FaKbd>⇧</FaKbd>
      <FaKbd>K</FaKbd>
    </FaKbdGroup>
    <FaKbdGroup>
      <FaKbd>Ctrl</FaKbd>
      <FaKbd>Alt</FaKbd>
      <FaKbd>Delete</FaKbd>
    </FaKbdGroup>
  </div>
</template>
`}],b=r({__name:`kbd`,setup(r){return(r,d)=>{let f=m,p=e;return i(),c(`div`,null,[o(f,{title:`键盘`,description:`FaKbd / FaKbdGroup`}),(i(!0),c(l,null,t(n(y),e=>(i(),u(p,{key:e.title,code:e.componentRaw,title:e.title},{default:s(()=>[(i(),u(a(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{b as default};
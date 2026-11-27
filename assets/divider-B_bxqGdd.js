
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e}from"./src-BVjLLwVO.js";import{K as t,Pt as n,S as r,U as i,X as a,b as o,dt as s,f as c,h as l,i as u,p as d,y as f}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as p}from"./page-header-CR3mtnOl.js";import{_ as m}from"./index-B_a5QUzm.js";var h=[{title:`基础`,component:r({__name:`_basic`,setup(e){return(e,t)=>(i(),l(`div`,null,[t[1]||(t[1]=c(`div`,{class:`text-sm text-muted-foreground`},` 上方内容 `,-1)),o(m),t[2]||(t[2]=c(`div`,{class:`text-sm text-muted-foreground`},` 下方内容 `,-1)),o(m,null,{default:s(()=>[...t[0]||(t[0]=[f(` 分割文字 `,-1)])]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaDivider from '../index.vue'
<\/script>

<template>
  <div>
    <div class="text-sm text-muted-foreground">
      上方内容
    </div>
    <FaDivider />
    <div class="text-sm text-muted-foreground">
      下方内容
    </div>
    <FaDivider>
      分割文字
    </FaDivider>
  </div>
</template>
`},{title:`位置`,component:r({__name:`_position`,setup(e){return(e,t)=>(i(),l(`div`,null,[o(m,null,{default:s(()=>[...t[0]||(t[0]=[f(` center `,-1)])]),_:1}),o(m,{position:`start`},{default:s(()=>[...t[1]||(t[1]=[f(` start `,-1)])]),_:1}),o(m,{position:`end`},{default:s(()=>[...t[2]||(t[2]=[f(` end `,-1)])]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaDivider from '../index.vue'
<\/script>

<template>
  <div>
    <FaDivider>
      center
    </FaDivider>
    <FaDivider position="start">
      start
    </FaDivider>
    <FaDivider position="end">
      end
    </FaDivider>
  </div>
</template>
`}],g=r({__name:`divider`,setup(r){return(r,c)=>{let f=p,m=e;return i(),l(`div`,null,[o(f,{title:`分割线`,description:`FaDivider`}),(i(!0),l(u,null,t(n(h),e=>(i(),d(m,{key:e.title,code:e.componentRaw,title:e.title},{default:s(()=>[(i(),d(a(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{g as default};
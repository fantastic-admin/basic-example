
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e}from"./src-BVjLLwVO.js";import{K as t,Pt as n,S as r,Tt as i,U as a,X as o,b as s,dt as c,f as l,h as u,i as d,p as f,sn as p}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as m}from"./slider-DMirlCHn.js";import{t as h}from"./fixed-bar-CpF2QC-z.js";import{t as g}from"./page-header-CR3mtnOl.js";var _=[{title:`固定在页面顶部`,component:r({__name:`_top`,setup(e){let t=i([50]);return(e,n)=>(a(),f(h,{position:`top`},{default:c(()=>[s(m,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},null,8,[`modelValue`]),l(`div`,{style:p(`height: ${t.value[0]}px;`)},null,4)]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../../slider/index.vue'
import FaFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <FaFixedBar position="top">
    <FaSlider v-model="height" />
    <div :style="\`height: \${height[0]}px;\`" />
  </FaFixedBar>
</template>
`},{title:`固定在页面底部`,component:r({__name:`_bottom`,setup(e){let t=i([50]);return(e,n)=>(a(),f(h,{position:`bottom`},{default:c(()=>[l(`div`,{style:p(`height: ${t.value[0]}px;`)},null,4),s(m,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},null,8,[`modelValue`])]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../../slider/index.vue'
import FaFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <FaFixedBar position="bottom">
    <div :style="\`height: \${height[0]}px;\`" />
    <FaSlider v-model="height" />
  </FaFixedBar>
</template>
`}],v=r({__name:`fixed_bar`,setup(r){return(r,i)=>{let p=g,m=e;return a(),u(`div`,null,[s(p,{title:`固定栏`},{description:c(()=>[...i[0]||(i[0]=[l(`div`,{class:`space-y-2`},[l(`p`,null,`FaFixedBar`),l(`p`,null,`固定在页面顶部或底部，可用于展示页面信息、操作按钮等`)],-1)])]),_:1}),(a(!0),u(d,null,t(n(_),e=>(a(),f(m,{key:e.title,code:e.componentRaw,title:e.title},{default:c(()=>[(a(),f(o(e.component)))]),_:2},1032,[`code`,`title`]))),128)),i[1]||(i[1]=l(`div`,{class:`m-4 pt-20 border rounded-lg bg-background flex h-vh justify-center`},` 尝试滚动页面，查看固定效果 `,-1))])}}});export{v as default};
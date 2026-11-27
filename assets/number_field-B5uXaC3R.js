
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e}from"./src-BVjLLwVO.js";import{K as t,Pt as n,S as r,Tt as i,U as a,X as o,b as s,dt as c,h as l,i as u,p as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as f}from"./number-field-BwlYCw4b.js";import{t as p}from"./page-header-CR3mtnOl.js";var m=[{title:`基础`,component:r({__name:`_basic`,setup(e){let t=i(0);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <FaNumberField v-model="value" />
</template>
`},{title:`最大值/最小值`,component:r({__name:`_min-max`,setup(e){let t=i(5);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),min:0,max:10},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(5)
<\/script>

<template>
  <FaNumberField v-model="value" :min="0" :max="10" />
</template>
`},{title:`步长`,component:r({__name:`_step`,setup(e){let t=i(0);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),step:.1},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <FaNumberField v-model="value" :step="0.1" />
</template>
`},{title:`禁用`,component:r({__name:`_disabled`,setup(e){let t=i(50);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),disabled:``},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(50)
<\/script>

<template>
  <FaNumberField v-model="value" disabled />
</template>
`}],h=r({__name:`number_field`,setup(r){return(r,i)=>{let f=p,h=e;return a(),l(`div`,null,[s(f,{title:`数字输入框`,description:`FaNumberField`}),(a(!0),l(u,null,t(n(m),e=>(a(),d(h,{key:e.title,code:e.componentRaw,title:e.title},{default:c(()=>[(a(),d(o(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{h as default};
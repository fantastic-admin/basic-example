
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e}from"./src-BVjLLwVO.js";import{K as t,Pt as n,S as r,Tt as i,U as a,X as o,b as s,dt as c,h as l,i as u,p as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as f}from"./slider-DMirlCHn.js";import{t as p}from"./page-header-CR3mtnOl.js";var m={class:`space-y-6`},h=r({__name:`_alignment`,setup(e){let t=i([30]),n=i([30]);return(e,r)=>(a(),l(`div`,m,[s(f,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e),"thumb-alignment":`contain`},null,8,[`modelValue`]),s(f,{modelValue:n.value,"onUpdate:modelValue":r[1]||(r[1]=e=>n.value=e),"thumb-alignment":`overflow`},null,8,[`modelValue`])]))}}),g=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const containValue = ref<number[]>([30])
const overflowValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="containValue" thumb-alignment="contain" />
    <FaSlider v-model="overflowValue" thumb-alignment="overflow" />
  </div>
</template>
`,_=r({__name:`_basic`,setup(e){let t=i([30]);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},null,8,[`modelValue`]))}}),v=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <FaSlider v-model="value" />
</template>
`,y={class:`space-y-6`},b=r({__name:`_inverted`,setup(e){let t=i([30]),n=i([30]);return(e,r)=>(a(),l(`div`,y,[s(f,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e)},null,8,[`modelValue`]),s(f,{modelValue:n.value,"onUpdate:modelValue":r[1]||(r[1]=e=>n.value=e),inverted:``},null,8,[`modelValue`])]))}}),x=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const normalValue = ref<number[]>([30])
const invertedValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="normalValue" />
    <FaSlider v-model="invertedValue" inverted />
  </div>
</template>
`,S=r({__name:`_range`,setup(e){let t=i([40]);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),min:20,max:80},null,8,[`modelValue`]))}}),C=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([40])
<\/script>

<template>
  <FaSlider v-model="value" :min="20" :max="80" />
</template>
`,w=r({__name:`_step`,setup(e){let t=i([50]);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),step:10},null,8,[`modelValue`]))}}),T=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([50])
<\/script>

<template>
  <FaSlider v-model="value" :step="10" />
</template>
`,E={class:`space-y-6`},D=[{title:`基础`,component:_,componentRaw:v},{title:`垂直`,component:r({__name:`_vertical`,setup(e){let t=i([30]);return(e,n)=>(a(),d(f,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),orientation:`vertical`,class:`data-[orientation=vertical]:h-100`},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <FaSlider v-model="value" orientation="vertical" class="data-[orientation=vertical]:h-100" />
</template>
`},{title:`反转`,component:b,componentRaw:x},{title:`最大值/最小值`,component:S,componentRaw:C},{title:`步长`,component:w,componentRaw:T},{title:`对齐方式`,component:h,componentRaw:g},{title:`提示`,component:r({__name:`_tooltip`,setup(e){let t=i([30]),n=i([70]);return(e,r)=>(a(),l(`div`,E,[s(f,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e)},null,8,[`modelValue`]),s(f,{modelValue:n.value,"onUpdate:modelValue":r[1]||(r[1]=e=>n.value=e),tooltip:!1},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const withTooltipValue = ref<number[]>([30])
const withoutTooltipValue = ref<number[]>([70])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="withTooltipValue" />
    <FaSlider v-model="withoutTooltipValue" :tooltip="false" />
  </div>
</template>
`}],O=r({__name:`slider`,setup(r){return(r,i)=>{let f=p,m=e;return a(),l(`div`,null,[s(f,{title:`滑块`,description:`FaSlider`}),(a(!0),l(u,null,t(n(D),e=>(a(),d(m,{key:e.title,code:e.componentRaw,title:e.title},{default:c(()=>[(a(),d(o(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{O as default};
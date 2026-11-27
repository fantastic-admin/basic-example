
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e,g as t}from"./src-BVjLLwVO.js";import{K as n,Pt as r,S as i,Tt as a,U as o,X as s,b as c,dt as l,h as u,i as d,p as f}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{t as p}from"./page-header-CR3mtnOl.js";var m=i({__name:`_basic`,setup(e){let n=a(`1`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(o(),f(t,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]))}}),h=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <FaSelect v-model="select" :options="options" />
</template>
`,g={class:`space-y-2`},_=i({__name:`_disabled`,setup(e){let n=a(`1`),r=a(`1`),i=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`,disabled:!0},{label:`Option 3`,value:`3`}];return(e,a)=>(o(),u(`div`,g,[c(t,{modelValue:n.value,"onUpdate:modelValue":a[0]||(a[0]=e=>n.value=e),options:i,disabled:``},null,8,[`modelValue`]),c(t,{modelValue:r.value,"onUpdate:modelValue":a[1]||(a[1]=e=>r.value=e),options:i},null,8,[`modelValue`])]))}}),v=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const disabledSelect = ref('1')
const optionDisabledSelect = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2', disabled: true },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FaSelect v-model="disabledSelect" :options="options" disabled />
    <FaSelect v-model="optionDisabledSelect" :options="options" />
  </div>
</template>
`,y=i({__name:`_group`,setup(e){let n=a(`1`),r=[{label:`Group 1`,options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`}]},{label:`Group 2`,options:[{label:`Option 3`,value:`3`},{label:`Option 4`,value:`4`}]}];return(e,i)=>(o(),f(t,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]))}}),b=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref('1')

const options = [
  {
    label: 'Group 1',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
  {
    label: 'Group 2',
    options: [
      { label: 'Option 3', value: '3' },
      { label: 'Option 4', value: '4' },
    ],
  },
]
<\/script>

<template>
  <FaSelect v-model="select" :options="options" />
</template>
`,x=i({__name:`_multiple`,setup(e){let n=a([]),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(o(),f(t,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r,multiple:``},null,8,[`modelValue`]))}}),S=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref<unknown[]>([])

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <FaSelect
    v-model="select"
    :options="options"
    multiple
  />
</template>
`,C={class:`space-y-2`},w=[{title:`基础`,component:m,componentRaw:h},{title:`组`,component:y,componentRaw:b},{title:`多选`,component:x,componentRaw:S},{title:`定位模式`,component:i({__name:`_position`,setup(e){let n=a(`2`),r=a(`2`),i=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,a)=>(o(),u(`div`,C,[c(t,{modelValue:n.value,"onUpdate:modelValue":a[0]||(a[0]=e=>n.value=e),options:i,position:`popper`},null,8,[`modelValue`]),c(t,{modelValue:r.value,"onUpdate:modelValue":a[1]||(a[1]=e=>r.value=e),options:i,position:`item-aligned`},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const popperValue = ref('2')
const itemAlignedValue = ref('2')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FaSelect
      v-model="popperValue"
      :options="options"
      position="popper"
    />
    <FaSelect
      v-model="itemAlignedValue"
      :options="options"
      position="item-aligned"
    />
  </div>
</template>
`},{title:`禁用`,component:_,componentRaw:v}],T=i({__name:`select`,setup(t){return(t,i)=>{let a=p,m=e;return o(),u(`div`,null,[c(a,{title:`选择器`,description:`FaSelect`}),(o(!0),u(d,null,n(r(w),e=>(o(),f(m,{key:e.title,code:e.componentRaw,title:e.title},{default:l(()=>[(o(),f(s(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{T as default};
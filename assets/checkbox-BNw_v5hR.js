
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{A as e,Ft as t,Ot as n,_ as r}from"./src-BVjLLwVO.js";import{K as i,M as a,Ot as o,Pt as s,S as c,U as l,X as u,b as d,cn as f,ct as p,d as m,dt as h,f as g,h as _,i as v,in as y,m as b,nt as x,p as S,q as C,rt as w,tt as T,y as E}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{d as D,f as O}from"./runtime-dom.esm-bundler-BxybgQiV.js";import{t as k}from"./Label-BL2Hr_yH.js";import{t as A}from"./checkbox-BOYa-Fqj.js";import{t as j}from"./page-header-CR3mtnOl.js";var M=[`dir`],N=[`tabindex`,`role`,`aria-checked`,`aria-disabled`,`onClick`,`onKeydown`],P={class:`gap-1 grid min-w-0`},ee={class:`truncate`},F={key:0,class:`text-xs text-muted-foreground leading-5 font-normal`},I=c({name:`BuiltInCheckboxGroup`,__name:`CheckboxGroup`,props:a({options:{},disabled:{type:Boolean},min:{},max:{},dir:{},class:{type:[Boolean,null,String,Object,Array]},optionClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:a([`change`],[`update:modelValue`]),setup(r,{emit:a}){let o=r,c=a,u=w(),S=x(r,`modelValue`),E=t({observe:!0}),A=m(()=>o.dir??(E.value===`rtl`?`rtl`:`ltr`)),j=T(),I=m(()=>S.value.length);p(S,e=>{c(`change`,e)});function L(e,t){return e.id||`${j}-${t}`}function R(e,t){return e.id?e.id:typeof e.value==`string`||typeof e.value==`number`?e.value:t}function z(e){if(o.disabled||e.disabled)return!0;let t=V(e);return!!(t&&o.min!==void 0&&I.value<=o.min||!t&&o.max!==void 0&&I.value>=o.max)}function B(e){return S.value.findIndex(t=>Object.is(t,e.value))}function V(e){return B(e)>-1}function H(e,t){let n=[...S.value],r=n.findIndex(t=>Object.is(t,e.value));t?r===-1&&n.push(e.value):r>-1&&n.splice(r,1),S.value=n}function U(e,t){z(e)||H(e,t===!0)}function W(e){u.option&&!z(e)&&H(e,!V(e))}function G(e){u.option&&!z(e)&&H(e,!V(e))}return(t,r)=>(l(),_(`div`,{role:`group`,dir:A.value,class:y(s(n)(`grid gap-3`,o.class))},[(l(!0),_(v,null,i(o.options,(r,i)=>(l(),_(`div`,{key:R(r,i),tabindex:u.option&&!z(r)?0:void 0,role:u.option?`checkbox`:void 0,"aria-checked":u.option?`${V(r)}`:void 0,"aria-disabled":u.option?`${z(r)}`:void 0,class:y(s(n)(`flex gap-2`,r.description?`items-start`:`items-center`,u.option&&`outline-none focus-visible:ring-ring/50 focus-visible:ring-3 rounded-xl`,o.optionClass)),onClick:e=>W(r),onKeydown:[D(O(e=>G(r),[`prevent`]),[`enter`]),D(O(e=>G(r),[`prevent`]),[`space`])]},[d(s(e),{id:L(r,i),"model-value":V(r),disabled:z(r),class:y(s(n)(o.itemClass,u.option&&`hidden`)),"onUpdate:modelValue":e=>U(r,e)},null,8,[`id`,`model-value`,`disabled`,`class`,`onUpdate:modelValue`]),d(s(k),{for:u.option?void 0:L(r,i),class:y(s(n)(`min-w-0 flex-1 cursor-pointer gap-0`,r.description?`items-start`:`items-center`,z(r)&&`cursor-not-allowed opacity-60`,o.labelClass))},{default:h(()=>[C(t.$slots,`option`,{id:L(r,i),option:r,checked:V(r),disabled:z(r)},()=>[g(`div`,P,[g(`span`,ee,f(r.label),1),r.description?(l(),_(`span`,F,f(r.description),1)):b(``,!0)])])]),_:2},1032,[`for`,`class`])],42,N))),128))],10,M))}}),L=c({__name:`_basic`,setup(e){let t=o(!1);return(e,n)=>(l(),S(A,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},{default:h(()=>[...n[1]||(n[1]=[E(` 同意协议 `,-1)])]),_:1},8,[`modelValue`]))}}),R=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(false)
<\/script>

<template>
  <FaCheckbox v-model="checked">
    同意协议
  </FaCheckbox>
</template>
`,z=c({__name:`_custom-style`,setup(e){let t=o(!0);return(e,n)=>(l(),S(A,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e),class:`px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3`,"item-class":`size-5 rounded-md border-primary`,"label-class":`text-primary font-medium w-full`},{default:h(()=>[...n[1]||(n[1]=[E(` 开启精细化配置 `,-1)])]),_:1},8,[`modelValue`]))}}),B=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <FaCheckbox
    v-model="checked"
    class="px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3"
    item-class="size-5 rounded-md border-primary"
    label-class="text-primary font-medium w-full"
  >
    开启精细化配置
  </FaCheckbox>
</template>
`,V={class:`flex flex-col gap-3`},H=c({__name:`_disabled`,setup(e){let t=o(!1),n=o(!0);return(e,r)=>(l(),_(`div`,V,[d(A,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e),disabled:``},{default:h(()=>[...r[2]||(r[2]=[E(` 禁用未选中 `,-1)])]),_:1},8,[`modelValue`]),d(A,{modelValue:n.value,"onUpdate:modelValue":r[1]||(r[1]=e=>n.value=e),disabled:``},{default:h(()=>[...r[3]||(r[3]=[E(` 禁用已选中 `,-1)])]),_:1},8,[`modelValue`])]))}}),U=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const unchecked = shallowRef<CheckboxValue>(false)
const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <div class="flex flex-col gap-3">
    <FaCheckbox v-model="unchecked" disabled>
      禁用未选中
    </FaCheckbox>
    <FaCheckbox v-model="checked" disabled>
      禁用已选中
    </FaCheckbox>
  </div>
</template>
`,W={class:`gap-4 grid`},G={class:`text-sm text-muted-foreground`},K=c({__name:`_group-basic`,setup(e){let t=o([`music`]),n=[{label:`阅读`,value:`reading`},{label:`音乐`,value:`music`},{label:`运动`,value:`sports`}],r=m(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(l(),_(`div`,W,[d(I,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),d(I,{modelValue:t.value,"onUpdate:modelValue":i[1]||(i[1]=e=>t.value=e),options:n,class:`flex`},null,8,[`modelValue`]),g(`div`,G,` 当前值：`+f(r.value||`未选择`),1)]))}}),q=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['music'])

const options = [
  { label: '阅读', value: 'reading' },
  { label: '音乐', value: 'music' },
  { label: '运动', value: 'sports' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <FaCheckboxGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,J={class:`gap-4 grid`},Y={class:`gap-1 grid min-w-0`},X={class:`flex gap-2 items-center`},te={class:`text-sm font-medium truncate`},Z={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},Q={class:`text-xs text-muted-foreground leading-5`},ne={class:`text-sm text-muted-foreground`},re=c({__name:`_group-custom-option`,setup(e){let t=o([`focus`,`balanced`]),n=[{label:`专注模式`,value:`focus`,summary:`任务优先`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,summary:`默认体验`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,summary:`信息看板`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,r)=>(l(),_(`div`,J,[d(I,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e),options:n,class:`gap-2 md:grid-cols-3`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:h(({option:e,checked:t,disabled:n})=>[g(`div`,{class:y([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[g(`div`,Y,[g(`div`,X,[g(`span`,te,f(e.label),1),g(`span`,Z,f(e.summary),1)]),g(`div`,Q,f(e.description),1)]),g(`span`,{class:y([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},f(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),g(`div`,ne,` 当前值：`+f(t.value.join(`、`)||`未选择`),1)]))}}),ie=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['focus', 'balanced'])

const options = [
  {
    label: '专注模式',
    value: 'focus',
    summary: '任务优先',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    summary: '默认体验',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    summary: '信息看板',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup
      v-model="value"
      :options="options"
      class="gap-2 md:grid-cols-3"
      option-class="rounded-xl border border-transparent px-1 py-1"
    >
      <template #option="{ option, checked, disabled }">
        <div
          class="px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between"
          :class="[
            checked ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
            disabled && 'opacity-60',
          ]"
        >
          <div class="gap-1 grid min-w-0">
            <div class="flex gap-2 items-center">
              <span class="text-sm font-medium truncate">{{ option.label }}</span>
              <span class="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                {{ option.summary }}
              </span>
            </div>
            <div class="text-xs text-muted-foreground leading-5">
              {{ option.description }}
            </div>
          </div>
          <span class="text-xs font-medium shrink-0" :class="checked ? 'text-primary' : 'text-muted-foreground'">
            {{ checked ? '已选中' : '可选择' }}
          </span>
        </div>
      </template>
    </FaCheckboxGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value.join('、') || '未选择' }}
    </div>
  </div>
</template>
`,ae={class:`gap-4 grid`},oe={class:`text-sm text-muted-foreground`},$=c({__name:`_group-description`,setup(e){let t=o([`dashboard`,`report`]),n=[{label:`看板订阅`,value:`dashboard`,description:`每天 8:00 推送核心经营指标。`},{label:`周报摘要`,value:`report`,description:`每周一汇总关键数据变化。`},{label:`系统告警`,value:`alarm`,description:`异常波动时立即通知处理人。`}],r=m(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(l(),_(`div`,ae,[d(I,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),g(`div`,oe,` 当前值：`+f(r.value||`未选择`),1)]))}}),se=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard', 'report'])

const options = [
  {
    label: '看板订阅',
    value: 'dashboard',
    description: '每天 8:00 推送核心经营指标。',
  },
  {
    label: '周报摘要',
    value: 'report',
    description: '每周一汇总关键数据变化。',
  },
  {
    label: '系统告警',
    value: 'alarm',
    description: '异常波动时立即通知处理人。',
  },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,ce={class:`gap-4 grid`},le={class:`text-sm text-muted-foreground`},ue=c({__name:`_group-disabled`,setup(e){let t=o([`basic`]),n=[{label:`基础能力`,value:`basic`},{label:`审批流`,value:`approval`},{label:`审计日志`,value:`audit`,disabled:!0}],r=m(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(l(),_(`div`,ce,[d(I,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),g(`div`,le,` 当前值：`+f(r.value||`未选择`),1)]))}}),de=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['basic'])

const options = [
  { label: '基础能力', value: 'basic' },
  { label: '审批流', value: 'approval' },
  { label: '审计日志', value: 'audit', disabled: true },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,fe={class:`gap-4 grid`},pe={class:`text-sm text-muted-foreground`},me=[{title:`基础`,component:L,componentRaw:R},{title:`禁用`,component:H,componentRaw:U},{title:`半选`,component:c({__name:`_indeterminate`,setup(e){let t=o(`indeterminate`);return(e,n)=>(l(),S(A,{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=e=>t.value=e)},{default:h(()=>[...n[1]||(n[1]=[E(` 部分选中 `,-1)])]),_:1},8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>('indeterminate')
<\/script>

<template>
  <FaCheckbox v-model="checked">
    部分选中
  </FaCheckbox>
</template>
`},{title:`自定义样式`,component:z,componentRaw:B},{title:`复选框组 - 基础`,component:K,componentRaw:q},{title:`复选框组 - 描述`,component:$,componentRaw:se},{title:`复选框组 - 禁用`,component:ue,componentRaw:de},{title:`复选框组 - 数量限制`,component:c({__name:`_group-limit`,setup(e){let t=o([`dashboard`]),n=[{label:`看板订阅`,value:`dashboard`},{label:`周报摘要`,value:`report`},{label:`系统告警`,value:`alarm`}],r=m(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(l(),_(`div`,fe,[d(I,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n,min:1,max:2},null,8,[`modelValue`]),g(`div`,pe,` 当前值：`+f(r.value||`未选择`),1),i[1]||(i[1]=g(`div`,{class:`text-xs text-muted-foreground leading-5`},` 已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。 `,-1))]))}}),componentRaw:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard'])

const options = [
  { label: '看板订阅', value: 'dashboard' },
  { label: '周报摘要', value: 'report' },
  { label: '系统告警', value: 'alarm' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup
      v-model="value"
      :options="options"
      :min="1"
      :max="2"
    />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
    <div class="text-xs text-muted-foreground leading-5">
      已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。
    </div>
  </div>
</template>
`},{title:`复选框组 - 自定义选项`,component:re,componentRaw:ie}],he=c({__name:`checkbox`,setup(e){return(e,t)=>{let n=j,a=r;return l(),_(`div`,null,[d(n,{title:`复选框`,description:`FaCheckbox / FaCheckboxGroup`}),(l(!0),_(v,null,i(s(me),e=>(l(),S(a,{key:e.title,code:e.componentRaw,title:e.title},{default:h(()=>[(l(),S(u(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{he as default};
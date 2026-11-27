
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e,m as t}from"./src-BVjLLwVO.js";import{K as n,Pt as r,S as i,U as a,X as o,b as s,dt as c,h as l,i as u,p as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import"./examples-BExPb6pr.js";import{r as f}from"./popover-UeTWm1mo.js";import{t as p}from"./page-header-CR3mtnOl.js";var m=i({__name:`_basic`,setup(e){return(e,t)=>(a(),d(f,{src:`https://fantastic-admin.hurui.me/logo.svg`}))}}),h=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaAvatar from '../index.vue'
<\/script>

<template>
  <FaAvatar src="https://fantastic-admin.hurui.me/logo.svg" />
</template>
`,g={class:`flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background`},_=[{title:`基础`,component:m,componentRaw:h},{title:`回退显示`,component:i({__name:`_fallback`,setup(e){return(e,t)=>(a(),d(f,{src:``,fallback:`Hooray`}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaAvatar from '../index.vue'
<\/script>

<template>
  <FaAvatar src="" fallback="Hooray" />
</template>
`},{title:`自定义样式`,component:i({__name:`_custom-style`,setup(e){return(e,n)=>(a(),l(`div`,g,[s(t,{text:`Fantastic-admin`},{default:c(()=>[s(f,{src:`https://github.com/fantastic-admin.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),s(t,{text:`Hooray`},{default:c(()=>[s(f,{src:`https://github.com/hooray.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),s(t,{text:`Admin`},{default:c(()=>[s(f,{src:`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin`,class:`transition hover:scale-110 hover:z-1`})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTooltip from '../../tooltip/index.vue'
import FaAvatar from '../index.vue'
<\/script>

<template>
  <div class="flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
    <FaTooltip text="Fantastic-admin">
      <FaAvatar src="https://github.com/fantastic-admin.png" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
    <FaTooltip text="Hooray">
      <FaAvatar src="https://github.com/hooray.png" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
    <FaTooltip text="Admin">
      <FaAvatar src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
  </div>
</template>
`}],v=i({__name:`avatar`,setup(t){return(t,i)=>{let f=p,m=e;return a(),l(`div`,null,[s(f,{title:`头像`,description:`FaAvatar`}),(a(!0),l(u,null,n(r(_),e=>(a(),d(m,{key:e.title,code:e.componentRaw,title:e.title},{default:c(()=>[(a(),d(o(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{v as default};
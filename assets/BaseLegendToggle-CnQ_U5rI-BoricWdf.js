
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{n as e}from"./BaseIcon-CQFjKDhE-DRD06l9b.js";import{t}from"./_plugin-vue_export-helper-BDNMzG2s-BDNMzG2s.js";import{U as n,b as r,f as i,h as a,in as o,sn as s}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{d as c}from"./runtime-dom.esm-bundler-BxybgQiV.js";var l=t({__name:`BaseLegendToggle`,props:{backgroundColor:{type:String,default:`#CCCCCC`},color:{type:String,default:`#2D353C`},fontSize:{type:Number,default:14},checked:{type:Boolean},isCursorPointer:{type:Boolean}},emits:[`toggle`],setup(t,{emit:l}){let u=l;return(l,d)=>(n(),a(`div`,{class:o({"vue-ui-legend-toggle-wrapper":t.isCursorPointer}),"data-dom-to-png-ignore":``},[i(`div`,{class:`vue-ui-legend-toggle`,role:`button`,tabindex:`0`,onClick:d[0]||(d[0]=e=>u(`toggle`)),onKeydown:d[1]||(d[1]=c(e=>u(`toggle`),[`enter`])),style:s({position:`relative`,display:`flex`,alignItems:`center`,justifyContent:`center`,backgroundColor:t.backgroundColor,padding:t.fontSize/4+`px`})},[r(e,{name:t.checked?`minus`:`check`,stroke:t.color,size:t.fontSize*.6,"stroke-width":t.fontSize/4},null,8,[`name`,`stroke`,`size`,`stroke-width`])],36)],2))}},[[`__scopeId`,`data-v-f05513e8`]]);export{l as t};
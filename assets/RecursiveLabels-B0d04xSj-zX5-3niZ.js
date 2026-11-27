
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{J as e,K as t,Tt as n,U as r,cn as i,ct as a,h as o,i as s,m as c,p as l}from"./runtime-core.esm-bundler-n_q3MlBT.js";var u=[`x`,`y`,`fill`,`font-size`],d={__name:`RecursiveLabels`,props:{color:{type:String,default:`#000000`},dataset:{type:Array,default:()=>[]},hoveredUid:{type:String,default:null}},emits:[`zoom`,`hover`],setup(d,{emit:f}){let p=d,m=n([]);return a(()=>p.dataset,e=>{m.value=e||[]},{immediate:!0}),(n,a)=>{let f=e(`RecursiveLabels`,!0);return r(!0),o(s,null,t(m.value,(e,n)=>(r(),o(s,{key:`level_${n}`},[e.polygonPath&&e.polygonPath.coordinates?(r(),o(s,{key:0},[(r(!0),o(s,null,t(e.polygonPath.coordinates,(t,a)=>(r(),o(`text`,{key:`node_${n}_${a}`,x:t.x,y:t.y+e.circleRadius*2,fill:d.color,"font-size":e.circleRadius,"text-anchor":`middle`,style:{opacity:`0.8`,"pointer-events":`none`}},i(e.name),9,u))),128)),e.nodes&&e.nodes.length>0?(r(),l(f,{key:0,dataset:e.nodes,color:d.color,hoveredUid:d.hoveredUid},null,8,[`dataset`,`color`,`hoveredUid`])):c(``,!0)],64)):c(``,!0)],64))),128)}}};export{d as default};
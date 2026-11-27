
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Pt as e,S as t,U as n,cn as r,f as i,h as a,in as o,m as s,q as c,rt as l,y as u}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{Ot as d}from"./src-BVjLLwVO.js";var f={class:`text-2xl`},p={class:`text-sm text-secondary-foreground/50 mt-2 empty-hidden`},m=t({name:`BuiltInPageHeader`,__name:`index`,props:{title:{},description:{},class:{type:[Boolean,null,String,Object,Array]},mainClass:{type:[Boolean,null,String,Object,Array]},defaultClass:{type:[Boolean,null,String,Object,Array]}},setup(t){let m=t,h=l();return(l,g)=>(n(),a(`div`,{class:o(e(d)(`mb-4 flex flex-wrap items-center justify-between gap-5 border-b bg-background px-5 py-4`,m.class))},[i(`div`,{class:o(e(d)(`flex-[1_1_70%]`,m.mainClass))},[i(`div`,f,[c(l.$slots,`title`,{},()=>[u(r(t.title),1)])]),i(`div`,p,[c(l.$slots,`description`,{},()=>[u(r(t.description),1)])])],2),h.default?(n(),a(`div`,{key:0,class:o(e(d)(`ml-a flex-none`,m.defaultClass))},[c(l.$slots,`default`)],2)):s(``,!0)],2))}});export{m as t};
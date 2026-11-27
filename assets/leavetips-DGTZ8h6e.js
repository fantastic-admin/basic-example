
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{_ as e,c as t,v as n}from"./src-BVjLLwVO.js";import{Pt as r,S as i,Tt as a,U as o,b as s,dt as c,h as l,y as u,yt as d}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{t as f}from"./page-header-CR3mtnOl.js";import{m as p}from"./index-B_a5QUzm.js";var m=i({__name:`leavetips`,setup(i){let m=a(!0),h=n();return p((e,t,n)=>{m.value?h.confirm({title:`温馨提醒`,content:`当前页面还没有保存，是否确定要离开？`,confirmButtonText:`确定`,cancelButtonText:`取消`,onConfirm:()=>{n()}}):n()}),(n,i)=>{let a=f,p=t,h=e;return o(),l(`div`,null,[s(a,{title:`页面离开提醒`,description:`在页面离开时，增加弹窗二次确认，避免因误操作导致当前页面数据清空`}),s(h,{"main-class":`flex items-center gap-2`},{default:c(()=>[i[1]||(i[1]=u(` 禁用 `,-1)),s(p,{modelValue:r(m),"onUpdate:modelValue":i[0]||(i[0]=e=>d(m)?m.value=e:null)},null,8,[`modelValue`]),i[2]||(i[2]=u(` 启用 `,-1))]),_:1})])}}});export{m as default};
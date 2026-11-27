
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Mt as e,Pt as t,Tt as n,ct as r,d as i}from"./runtime-core.esm-bundler-n_q3MlBT.js";function a({config:a,dataset:o,skeletonDataset:s,skeletonConfig:c,FINAL_CONFIG:l,prepareConfig:u,callback:d=null,dsIsNumber:f=!1,allowEmptyDataset:p=!1}){let m=n(!1),h=i(()=>{let n=t(a)?.loading??!1,r=t(o),i=e(p)?!1:f?[null,void 0].includes(r):r==null||Array.isArray(r)&&r.length===0||Object.keys(r).length===0;return m.value||n||i}),g=n(t(o));return r([h,()=>t(o)],([e,t])=>{g.value=e?s:t,l.value=e?c:u(),d&&d()},{immediate:!0,deep:!0}),{loading:h,FINAL_DATASET:g,manualLoading:m,skeletonDataset:s,skeletonConfig:c}}export{a as t};
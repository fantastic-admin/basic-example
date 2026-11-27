
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
function e({chart:e,title:t=null,slicer:n=null,legend:r=null,source:i=null,noTitle:a=null,padding:o=null}){let s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0;if(e){let{height:g,width:_}=e.parentNode.getBoundingClientRect();l=t?t.getBoundingClientRect().height:0,u=n?n.getBoundingClientRect().height:0,d=r?r.getBoundingClientRect().height:0,f=i?i.getBoundingClientRect().height:0,p=a?a.getBoundingClientRect().height:0,o?(m=o.top+o.bottom,h=o.right+o.left):(m=0,h=0),s=g-l-u-d-f-p-m,c=_-h}return{width:c,height:s,heightTitle:l,heightNoTitle:p,heightSource:f,heightNoTitle:p,heightLegend:d}}export{e as t};
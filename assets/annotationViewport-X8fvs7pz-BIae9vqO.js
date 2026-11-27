
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
function e(e,t){if(!e||!t)return null;let{x:n,y:r,width:i,height:a}=t;return![n,r,i,a].every(Number.isFinite)||i<=0||a<=0?null:{x:{origin:0,unit:1},y:{origin:0,unit:1},shapeScale:{x:i,y:a},clip:{x:n,y:r,width:i,height:a}}}function t({enabled:e,area:t,range:n,ticks:r=[],middle:i=!0,horizontal:a=!1,motion:o=null}){if(!e||!t||!n)return null;let s=Number(n.end)-Number(n.start);if(!(s>0)||!(t.width>0)||!(t.height>0))return null;let c=a?t.height:t.width,l=a?t.top:t.left,u=c/(i?s:Math.max(1,s-1)),d={origin:l+(i||s===1?c/s/2:0)-Number(n.start)*u,unit:u},f=a?`horizontal_x`:`y`,p=r.filter(e=>Number.isFinite(e.value)&&Number.isFinite(e[f])),m=p[0],h=p.find(e=>e.value!==m?.value),g=a?{origin:t.left,unit:t.width}:{origin:t.bottom,unit:-t.height};if(m&&h){let e=(h[f]-m[f])/(h.value-m.value);Number.isFinite(e)&&e!==0&&(g={origin:m[f]-m.value*e,unit:e})}return[d.origin,d.unit,g.origin,g.unit].every(Number.isFinite)?{x:a?g:d,y:a?d:g,motion:o,clip:{x:t.left,y:t.top,width:t.width,height:t.height}}:null}export{t as n,e as t};
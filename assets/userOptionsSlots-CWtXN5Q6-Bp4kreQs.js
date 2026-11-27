
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
var e=new Map,t={__proto__:null,menuIcon:[`isOpen`,`color`],optionFullscreen:[`toggleFullscreen`,`isFullscreen`],optionAnnotator:[`toggleAnnotator`,`isAnnotator`],optionAnimation:[`toggleAnimation`,`isAnimated`],optionZoom:[`toggleZoom`,`isZoomLocked`],optionAltCopy:[`altCopy`]};function n(t,n){let r=e.get(n);return r||(r=n.split(` `),e.set(n,r)),r.filter(e=>t[e])}function r(e,n){let r={};for(let i of t[e]||[])r[i]=n[i];return r}var i={pdf:`hasPdf`,csv:`hasXls`,img:`hasImg`,svg:`hasSvg`,labels:`hasLabel`,table:`hasTable`,fullscreen:`hasFullscreen`,altCopy:`hasAltCopy`,annotator:`hasAnnotator`,zoom:`hasZoom`,sort:`hasSort`,animation:`hasAnimation`};function a(e,t){let n={position:e.position,callbacks:e.callbacks,printScale:e.print.scale,titles:{...e.buttonTitles}};for(let r of t.split(` `))n[i[r]]=e.buttons[r];return n}export{n,r,a as t};
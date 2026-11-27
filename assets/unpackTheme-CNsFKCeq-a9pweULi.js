
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{d as e}from"./runtime-core.esm-bundler-n_q3MlBT.js";function t(){let t=e(()=>e=>!e||!e.theme?!1:[`default`,`dark`,`celebration`,`celebrationNight`,`hack`,`zen`,`concrete`,`minimal`,`minimalDark`].includes(e.theme));function n(e){e?.debug&&console.warn(`Vue Data UI - "${e?.theme}" is not a valid theme.\n\nAvailable themes:\n\n- default (or "")\n- dark\n- celebration\n- celebrationNight \n- hack\n- zen\n- concrete`)}return{isThemeValid:t,warnInvalidTheme:n}}function n(e,t){return Array.isArray(e)?e[0]===-1?e.slice(1).map(e=>n(e,t)):Object.fromEntries(t[e[0]].map((r,i)=>[r,n(e[i+1],t)])):e}export{t as n,n as t};
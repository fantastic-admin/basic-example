
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{t as e}from"./useNestedProp-ri-deXpG-EM8fXIE2.js";import{Kt as t,ft as n}from"./lib-BaWaqwnJ-DvBLXr5U.js";import{n as r}from"./unpackTheme-CNsFKCeq-a9pweULi.js";var{isThemeValid:i,warnInvalidTheme:a}=r();function o(t,n,r){let o=e({userConfig:t,defaultConfig:n}),s=o.theme;if(!s)return o;if(!i.value(o))return a(o),o;let c=e({userConfig:r[s]||t,defaultConfig:o});return e({userConfig:t,defaultConfig:c})}function s(r,o,s){let c=e({userConfig:r,defaultConfig:o}),l=c.theme;if(!l)return c;if(!i.value(c))return a(c),c;let u=e({userConfig:s[l]||r,defaultConfig:c}),d=e({userConfig:r,defaultConfig:u});return{...d,customPalette:d.customPalette.length?d.customPalette:t[l]||n}}export{s as n,o as t};
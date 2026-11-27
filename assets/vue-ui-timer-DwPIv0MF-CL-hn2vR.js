
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PackageVersion-oJIULP4E-CF2XXAM1.js","./rolldown-runtime-DK3Fl9T5-DK3Fl9T5.js","./runtime-core.esm-bundler-n_q3MlBT.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-DK3Fl9T5-DK3Fl9T5.js";import{n as t,t as n}from"./useNestedProp-ri-deXpG-EM8fXIE2.js";import{B as r,E as i,Rt as a}from"./lib-BaWaqwnJ-DvBLXr5U.js";import{t as o}from"./canvas-lib-22VpOI4_-rMZRTy-D.js";import{t as s}from"./useResponsive-CENUxfEL-CENUxfEL.js";import{n as c,t as l}from"./useHints-C-TwxM0Y-BqjRVaok.js";import{t as u}from"./useChartAccessibility-DOMuYJfm-D9-1ymri.js";import{n as d}from"./Title-DlhGIAWX-BG6vEowr.js";import{n as f}from"./BaseIcon-CQFjKDhE-DRD06l9b.js";import{t as ee}from"./DefGrad-DKMq1REY-eSOaxA9m.js";import{t as p}from"./_plugin-vue_export-helper-BDNMzG2s-BDNMzG2s.js";import{B as te,L as ne,N as re,Ot as ie,Pt as ae,T as m,Tt as h,U as g,b as _,cn as oe,ct as se,d as v,f as y,h as b,m as x,on as S,p as ce,q as C,sn as w,x as le}from"./runtime-core.esm-bundler-n_q3MlBT.js";import{t as ue}from"./preload-helper-DclECHGd.js";var de=class{constructor(e,t,n,r=!0,i=!0){this.interval=t,this.elapsed=0,this.isPaused=!1;let a=new Blob([`
            let interval;
            let elapsed = 0;
            let paused = false;
            let startTime;
            let tickInterval;

            onmessage = function(e) {
                const { action, data } = e.data;

                switch(action) {
                    case 'start':
                        clearInterval(interval);
                        startTime = Date.now();
                        tickInterval = data.interval;
                        elapsed = 0;
                        paused = false;
                        interval = setInterval(() => {
                            elapsed += tickInterval;
                            postMessage({ elapsed, timestamp: Date.now() });
                        }, tickInterval);
                        break;
                    
                    case 'pause':
                        paused = true;
                        clearInterval(interval);
                        elapsed = Date.now() - startTime;
                        break;

                    case 'resume':
                        if (paused) {
                            startTime = Date.now() - elapsed;
                            interval = setInterval(() => {
                                elapsed += tickInterval;
                                postMessage({ elapsed, timestamp: Date.now() });
                            }, tickInterval);
                        }
                        paused = false;
                        break;

                    case 'stop':
                        clearInterval(interval);
                        elapsed = 0;
                        postMessage({ elapsed });
                        break;

                    case 'reset':
                        elapsed = 0;
                        clearInterval(interval);
                        postMessage({ elapsed });
                        break;

                    case 'lap':
                        postMessage({
                            elapsed,
                            timestamp: Date.now(),
                            action: 'lap'
                        });
                        break;

                    default:
                        break;
                }
            };
        `],{type:`application/javascript`}),o=URL.createObjectURL(a),s;try{s=new Worker(o)}finally{URL.revokeObjectURL(o)}let c=!1,l=new Set,u=e=>{c||s.postMessage(e)};this.destroy=()=>{c||(c=!0,l.forEach(e=>s.removeEventListener(`message`,e)),l.clear(),s.onmessage=null,s.onerror=null,s.terminate())};function d(e){let t=Math.floor(e/1e3),n=Math.floor(e%1e3/10),a=Math.floor(t/3600),o=Math.floor(t%3600/60),s=t%60,c=``;return i&&(c+=String(a).padStart(2,`0`)+`:`),c+=String(o).padStart(2,`0`)+`:`,c+=String(s).padStart(2,`0`),r&&(c+=`.`+String(n).padStart(2,`0`)),c}this.start=()=>{this.isPaused=!1,u({action:`start`,data:{interval:this.interval}})},this.pause=()=>{this.isPaused?this.resume():(this.isPaused=!0,u({action:`pause`}))},this.resume=()=>{this.isPaused&&(this.isPaused=(u({action:`resume`}),!1))},this.stop=()=>{u({action:`stop`}),this.isPaused=!1},this.reset=()=>{u({action:`reset`}),this.elapsed=0,this.isPaused=!1},this.restart=()=>{this.stop(),this.start()},this.lap=()=>new Promise(e=>{u({action:`lap`});let t=n=>{if(l.delete(t),c)return;let{elapsed:r,timestamp:i,action:a}=n.data;if(a===`lap`){let t=d(r);e({timestamp:i||0,elapsed:r,formatted:t})}};c||(l.add(t),s.addEventListener(`message`,t,{once:!0}))}),s.onmessage=t=>{if(c)return;let{elapsed:n,timestamp:r}=t.data;this.elapsed=n,e({timestamp:r||0,elapsed:this.elapsed,formatted:d(this.elapsed)})},s.onerror=e=>{c||n&&n(e)}}},T=e({default:()=>E}),fe=[`xmlns`,`viewBox`],pe=[`width`,`height`],me={key:1},he=[`cx`,`cy`,`r`,`fill`,`stroke`,`stroke-width`],ge=[`d`,`stroke`,`stroke-width`],_e=[`r`,`fill`,`stroke`,`stroke-width`],ve=[`r`,`fill`,`stroke`,`stroke-width`],ye=[`x`,`y`],be={key:5},xe=[`x`,`y`,`font-size`,`fill`,`font-weight`],Se={key:0,class:`vue-ui-timer-controls`},Ce=[`title`],we=[`title`],Te=[`title`],Ee=[`title`],De=[`title`],E=p({__name:`vue-ui-timer`,props:{config:{type:Object,default(){return{}}}},emits:[`start`,`pause`,`reset`,`restart`,`lap`],setup(e,{expose:p,emit:T}){let E=le(()=>ue(()=>import(`./PackageVersion-oJIULP4E-CF2XXAM1.js`).then(e=>e.t),__vite__mapDeps([0,1,2]),import.meta.url)),{vue_ui_timer:Oe}=t(),D=e,O=T,k=h(null),A=h(null),j=h(null),M=ie(null),N=ie(null),P=h(i()),ke=h(0);te(()=>{Ae()});function Ae(){if(F.value.responsive){let e=o(()=>{let{width:e,height:t}=s({chart:k.value,title:F.value.style.title.text?A.value:null,legend:j.value});requestAnimationFrame(()=>{B.value.width=e,B.value.height=t,F.value.responsiveProportionalSizing?(B.value.tracker.core=a({relator:Math.min(e,t),adjuster:F.value.style.width,source:6*L.value.radiusRatio,threshold:1,fallback:1}),B.value.tracker.aura=a({relator:Math.min(e,t),adjuster:F.value.style.width,source:12*L.value.aura.radiusRatio,threshold:1,fallback:1}),B.value.label=a({relator:Math.min(e,t),adjuster:F.value.style.width,source:I.value.label.fontSize,threshold:10,fallback:10})):B.value.label=I.value.label.fontSize})});M.value&&(N.value&&M.value.unobserve(N.value),M.value.disconnect()),M.value=new ResizeObserver(e),N.value=k.value.parentNode,M.value.observe(N.value)}}ne(()=>{H.destroy(),M.value&&(N.value&&M.value.unobserve(N.value),M.value.disconnect())});let F=v({get:()=>Me(),set:e=>e}),I=v(()=>F.value.stopwatch),L=v(()=>F.value.stopwatch.tracker),R=v(()=>F.value.stopwatch.legend);c({config:()=>F.value,dataset:()=>[],component:`VueUiTimer`,rules:[l.noHint]});let z=v(()=>F.value.useCursorPointer),{svgRef:je}=u({config:F.value.style.title});function Me(){return n({userConfig:D.config,defaultConfig:Oe})}se(()=>D.config,e=>{F.value=Me(),Ae(),ke.value+=1},{deep:!0});let Ne=v(()=>{if(I.value.showHours&&I.value.showHundredth)return`00:00:00.00`;if(I.value.showHours&&!I.value.showHundredth)return`00:00:00`;if(!I.value.showHours&&I.value.showHundredth)return`00:00.00`;if(!I.value.showHours&&!I.value.showHundredth)return`00:00`}),B=h({height:F.value.style.height,width:F.value.style.width,tracker:{core:6*L.value.radiusRatio,aura:12*L.value.aura.radiusRatio},label:I.value.label.fontSize}),V=h(0),H=new de(e=>Pe(e),10,``,I.value.showHundredth,I.value.showHours),U=h(!0),W=h(!1),G=h(!1);function K(){O(`start`),U.value&&H.start(),U.value=!1,W.value=!0}function q(){W.value&&(W.value=(O(`reset`),H.stop(),X.value=[],U.value=!0,!1))}function J(){G.value=!G.value,O(`pause`,V.value),H.pause()}function Y(){W.value&&(G.value=!1,O(`restart`),X.value=[],H.restart())}let X=h([]);async function Z(){if(!W.value||G.value)return;let e=await H.lap();e&&(X.value.push(e),O(`lap`,X.value))}function Pe({timestamp:e,elapsed:t,formatted:n}){V.value={timestamp:e,elapsed:t,formatted:n}}let Q=v(()=>Math.min(B.value.width,B.value.height)/2.5*I.value.track.radiusRatio);function Fe(e,t){return e*(360/(t*1e3))%360}function Ie(e){let t=Math.PI/180*e;return{cx:B.value.width/2+Q.value*Math.cos(t),cy:B.value.height/2+Q.value*Math.sin(t)}}let $=v(()=>{let e=Fe(V.value.elapsed,I.value.cycleSeconds),{cx:t,cy:n}=Ie(e-90),r=+(e>180);return{cx:t||B.value.width/2,cy:n||B.value.height/2-Q.value,largeArcFlag:r,sweepFlag:1}});return p({start:K,pause:J,reset:q,restart:Y,lap:Z}),(e,t)=>(g(),b(`div`,{ref_key:`timerChart`,ref:k,class:`vue-data-ui-component vue-ui-timer`,style:w({fontFamily:F.value.style.fontFamily,width:`100%`,height:F.value.responsive?`100%`:`auto`,textAlign:`center`})},[F.value.style.title.text?(g(),b(`div`,{key:0,ref_key:`chartTitle`,ref:A,style:w({width:`100%`,background:F.value.style.backgroundColor})},[(g(),ce(d,{key:`title_${ke.value}`,config:{title:{cy:`title`,...F.value.style.title},subtitle:{cy:`subtitle`,...F.value.style.title.subtitle}}},null,8,[`config`]))],4)):x(``,!0),(g(),b(`svg`,{ref_key:`svgRef`,ref:je,xmlns:ae(r),viewBox:`0 0 ${B.value.width<=0?10:B.value.width} ${B.value.height<=0?10:B.value.height}`,style:w({maxWidth:`100%`,overflow:`visible`,background:F.value.style.backgroundColor})},[_(ae(E)),e.$slots[`chart-background`]?(g(),b(`foreignObject`,{key:0,x:0,y:0,width:B.value.width<=0?10:B.value.width,height:B.value.height<=0?10:B.value.height,style:{pointerEvents:`none`}},[C(e.$slots,`chart-background`,{},void 0,!0)],8,pe)):x(``,!0),L.value.gradient.show?(g(),b(`defs`,me,[_(ee,{t:`radial`,id:`tracker_gradient_${P.value}`,cx:`50%`,cy:`50%`,r:`50%`,fx:`50%`,fy:`50%`,stops:[[`0%`,L.value.gradient.color,1],[`100%`,L.value.fill,1]]},null,8,[`id`,`stops`])])):x(``,!0),y(`circle`,{cx:B.value.width/2,cy:B.value.height/2,r:Q.value,fill:I.value.track.fill,stroke:I.value.track.stroke,"stroke-width":I.value.track.strokeWidth},null,8,he),I.value.cycleTrack.show?(g(),b(`path`,{key:2,d:`M ${B.value.width/2},${B.value.height/2-Q.value} A ${Q.value},${Q.value} 0 ${$.value.largeArcFlag},${$.value.sweepFlag} ${$.value.cx},${$.value.cy}`,stroke:I.value.cycleTrack.stroke,"stroke-width":I.value.cycleTrack.strokeWidth,"stroke-linecap":`round`,fill:`none`},null,8,ge)):x(``,!0),y(`circle`,re($.value,{r:B.value.tracker.core,fill:L.value.gradient.show?`url(#tracker_gradient_${P.value})`:L.value.fill,stroke:L.value.stroke,"stroke-width":L.value.strokeWidth}),null,16,_e),L.value.aura.show?(g(),b(`circle`,re({key:3},$.value,{r:B.value.tracker.aura,fill:`${L.value.aura.fill}`,opacity:.2,stroke:L.value.aura.stroke,"stroke-width":L.value.aura.strokeWidth}),null,16,ve)):x(``,!0),e.$slots.time?(g(),b(`foreignObject`,{key:4,x:B.value.width/2,y:B.value.height/2,height:`0.1`,width:`0.1`,style:{overflow:`visible`}},[C(e.$slots,`time`,S(m({...V.value,...B.value})),void 0,!0)],8,ye)):e.$slots.timeSvg?(g(),b(`g`,be,[C(e.$slots,`timeSvg`,S(m({...V.value,...B.value})),void 0,!0)])):(g(),b(`text`,{key:6,x:B.value.width/2,y:B.value.height/2+B.value.label/4,"font-size":B.value.label,"text-anchor":`middle`,fill:I.value.label.color,"font-weight":I.value.label.bold?`bold`:`normal`,style:{"font-variant-numeric":`tabular-nums !important`}},oe(V.value.formatted||Ne.value),9,xe))],12,fe)),y(`div`,{ref_key:`chartLegend`,ref:j,style:w({width:`100%`,backgroundColor:R.value.backgroundColor})},[e.$slots.controls?x(``,!0):(g(),b(`div`,Se,[R.value.buttons.start?(g(),b(`button`,{key:0,title:R.value.buttonTitles.start,onClick:K,class:`vue-ui-timer-button`,style:w({opacity:W.value?.2:1,cursor:W.value?`default`:z.value?`pointer`:`default`})},[_(f,{name:`play`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Ce)):x(``,!0),R.value.buttons.pause?(g(),b(`button`,{key:1,title:G.value?R.value.buttonTitles.resume:R.value.buttonTitles.pause,onClick:J,class:`vue-ui-timer-button`,style:w({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[_(f,{name:`pause`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,we)):x(``,!0),R.value.buttons.reset?(g(),b(`button`,{key:2,title:R.value.buttonTitles.reset,onClick:q,class:`vue-ui-timer-button`,style:w({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[_(f,{name:`stop`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Te)):x(``,!0),R.value.buttons.restart?(g(),b(`button`,{key:3,title:R.value.buttonTitles.restart,onClick:Y,class:`vue-ui-timer-button`,style:w({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[_(f,{name:`restart`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Ee)):x(``,!0),R.value.buttons.lap?(g(),b(`button`,{key:4,title:R.value.buttonTitles.lap,onClick:Z,class:`vue-ui-timer-button`,style:w({opacity:W.value&&!G.value?1:.2,cursor:W.value&&!G.value&&z.value?`pointer`:`default`})},[_(f,{name:`lap`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,De)):x(``,!0)])),C(e.$slots,`controls`,S(m({start:K,pause:J,reset:q,restart:Y,lap:Z,laps:X.value,isRunning:W.value,isPaused:G.value,...V.value})),void 0,!0),C(e.$slots,`laps`,S(m({laps:X.value,lap:Z,isRunning:W.value,isPaused:G.value,...V.value})),void 0,!0)],4)],4))}},[[`__scopeId`,`data-v-3660ed59`]]);export{T as n};
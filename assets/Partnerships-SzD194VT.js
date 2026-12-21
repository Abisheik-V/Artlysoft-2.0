import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as t,i as n,n as r,t as i}from"./vendor-react-LirJGG1x.js";import{r as a}from"./vendor-animation-BamT6ZN1.js";import{A as o,B as s,Ct as c,D as l,K as u,N as d,P as f,R as p,S as m,W as h,_t as g,a as _,at as v,bt as y,d as b,ft as x,gt as S,ht as C,l as w,lt as T,mt as E,q as D,s as O,st as k,u as A,vt as j,w as M,wt as ee,x as te,xt as ne,y as re,yt as N}from"./vendor-motion-BGUW4Wtj.js";import{n as P}from"./index-C-IGqmne.js";import{t as F}from"./index.esm-BTm6w5-o.js";import{t as ie}from"./office image 3-F2Vo-6mc.js";var I=e(t(),1),L=e(a(),1),R=r(),z=i(),B={div:T.div,article:T.article,h2:T.h2,p:T.p,span:T.span},V={visible:e=>({y:0,opacity:1,filter:`blur(0px)`,transition:{delay:e*.12,duration:.5,ease:[.22,1,.36,1]}}),hidden:{filter:`blur(10px)`,y:-16,opacity:0}};function H(e){let t=(0,R.c)(22),n,r,i,a,o,s,l;t[0]===e?(n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],l=t[7]):({children:n,animationNum:i,timelineRef:l,customVariants:a,as:o,className:s,...r}=e,t[0]=e,t[1]=n,t[2]=r,t[3]=i,t[4]=a,t[5]=o,t[6]=s,t[7]=l);let u=i===void 0?0:i,d=a===void 0?V:a,f=o===void 0?`div`:o,p=s===void 0?``:s,m;t[8]===Symbol.for(`react.memo_cache_sentinel`)?(m={once:!0,amount:.12},t[8]=m):m=t[8];let h=x(l,m),g=E(),_=B[f]??T.div;if(g){let e=f,i;return t[9]!==e||t[10]!==n||t[11]!==p||t[12]!==r?(i=(0,z.jsx)(e,{className:p,...r,children:n}),t[9]=e,t[10]=n,t[11]=p,t[12]=r,t[13]=i):i=t[13],i}let v=h?`visible`:`hidden`,y;return t[14]!==_||t[15]!==u||t[16]!==n||t[17]!==p||t[18]!==d||t[19]!==r||t[20]!==v?(y=(0,z.jsx)(ee,{features:c,children:(0,z.jsx)(_,{custom:u,initial:`hidden`,animate:v,variants:d,className:p,...r,children:n})}),t[14]=_,t[15]=u,t[16]=n,t[17]=p,t[18]=d,t[19]=r,t[20]=v,t[21]=y):y=t[21],y}function U(e,t,n){let r=t-e;return r===0?e:((n-e)%r+r)%r+e}function W(e){let t=(0,R.c)(31),{items:n,text:r,baseVelocity:i,className:a}=e,o=i===void 0?2:i,s=a===void 0?``:a,l=N(0),{scrollY:u}=y(),d=C(u),f;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(f={damping:50,stiffness:400},t[0]=f):f=t[0];let p=j(d,f),m,h,_;t[1]===Symbol.for(`react.memo_cache_sentinel`)?(m=[0,1e3],h=[0,5],_={clamp:!1},t[1]=m,t[2]=h,t[3]=_):(m=t[1],h=t[2],_=t[3]);let v=S(p,m,h,_),b=E(),[x,w]=(0,I.useState)(3),D=(0,I.useRef)(null),O=(0,I.useRef)(null),k=(0,I.useRef)(1),A;t[4]!==n||t[5]!==r?(A=n?n.join(`|`):r,t[4]=n,t[5]=r,t[6]=A):A=t[6];let M=A,te;t[7]===Symbol.for(`react.memo_cache_sentinel`)?(te=()=>{let e=()=>{if(D.current&&O.current){let e=D.current.offsetWidth,t=O.current.offsetWidth;if(t>0&&e>0){let n=Math.max(2,Math.ceil(e/t)+2);w(n)}}};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},t[7]=te):te=t[7];let ne;t[8]===M?ne=t[9]:(ne=[M],t[8]=M,t[9]=ne),(0,I.useEffect)(te,ne);let re;t[10]===x?re=t[11]:(re=e=>`${U(-100/x,0,e)}%`,t[10]=x,t[11]=re);let P=S(l,re),F;t[12]!==o||t[13]!==l||t[14]!==b||t[15]!==v?(F=(e,t)=>{if(b)return;let n=k.current*o*(t/1e3),r=v.get();r<0?k.current=-1:r>0&&(k.current=1),n+=k.current*n*r,l.set(l.get()+n)},t[12]=o,t[13]=l,t[14]=b,t[15]=v,t[16]=F):F=t[16],g(F);let ie;t[17]!==n||t[18]!==r?(ie=()=>n&&n.length>0?n.map(ae):(0,z.jsxs)(`span`,{className:`artly-vscroll-token`,children:[r,` `]}),t[17]=n,t[18]=r,t[19]=ie):ie=t[19];let L=ie,B=`artly-vscroll-track ${s}`,V;t[20]===P?V=t[21]:(V={x:P},t[20]=P,t[21]=V);let H;t[22]===x?H=t[23]:(H=Array.from({length:x}),t[22]=x,t[23]=H);let W;t[24]!==L||t[25]!==H?(W=H.map((e,t)=>(0,z.jsx)(`span`,{ref:t===0?O:null,"aria-hidden":t>0?`true`:void 0,className:`artly-vscroll-chunk`,children:L()},t)),t[24]=L,t[25]=H,t[26]=W):W=t[26];let oe;return t[27]!==B||t[28]!==V||t[29]!==W?(oe=(0,z.jsx)(`div`,{className:`artly-vscroll-row`,ref:D,children:(0,z.jsx)(ee,{features:c,children:(0,z.jsx)(T.div,{className:B,style:V,children:W})})}),t[27]=B,t[28]=V,t[29]=W,t[30]=oe):oe=t[30],oe}function ae(e){return(0,z.jsxs)(`span`,{className:`artly-vscroll-token`,children:[(0,z.jsx)(`span`,{className:`artly-vscroll-label`,children:e}),(0,z.jsx)(`span`,{className:`artly-vscroll-dot`,"aria-hidden":`true`})]},e)}function oe(e){let t=(0,R.c)(13),{text:n,secondaryText:r,items:i,secondaryItems:a,default_velocity:o,className:s,rowTwoClassName:c}=e,l=n===void 0?``:n,u=o===void 0?2:o,d=s===void 0?``:s,f=c===void 0?``:c,p=i,m=a??i,h=r??l,g;t[0]!==d||t[1]!==u||t[2]!==p||t[3]!==l?(g=(0,z.jsx)(W,{items:p,text:l,baseVelocity:u,className:d}),t[0]=d,t[1]=u,t[2]=p,t[3]=l,t[4]=g):g=t[4];let _=-u,v=f||d,y;t[5]!==m||t[6]!==h||t[7]!==_||t[8]!==v?(y=(0,z.jsx)(W,{items:m,text:h,baseVelocity:_,className:v}),t[5]=m,t[6]=h,t[7]=_,t[8]=v,t[9]=y):y=t[9];let b;return t[10]!==g||t[11]!==y?(b=(0,z.jsxs)(`div`,{className:`artly-vscroll-root`,children:[g,y]}),t[10]=g,t[11]=y,t[12]=b):b=t[12],b}var se={side:`M6 8 C 18 2, 34 6, 30 18 C 26 28, 12 22, 20 14 C 30 6, 46 20, 52 46`,up:`M24 50 C 30 40, 40 38, 36 30 C 32 24, 22 30, 28 22 C 34 12, 30 8, 26 4`};function G(e){let t=e.match(/-?\d+(\.\d+)?/g).map(Number),n=t[t.length-2],r=t[t.length-1],i=t[t.length-4],a=t[t.length-3];return`translate(${n} ${r}) rotate(${Math.atan2(r-a,n-i)*180/Math.PI+45})`}function ce(e){let t=(0,R.c)(36),{text:n,place:r,drawKey:i,sc:a}=e,o;t[0]!==i||t[1]!==a?(o=(e,t,n,r)=>(0,z.jsxs)(`svg`,{width:`56`,height:`50`,viewBox:`0 0 64 56`,className:`artly-cf-arrow-svg`,style:{transform:`${t?`scaleX(-1) `:``}rotate(${n}deg)`},"aria-hidden":`true`,children:[(0,z.jsx)(`path`,{d:e,fill:`none`,stroke:`var(--cf-ink)`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,pathLength:1,style:{strokeDasharray:1,strokeDashoffset:1,animation:`${a}-draw .7s ${r}s cubic-bezier(.6,.1,.3,1) forwards`}},i),(0,z.jsx)(`path`,{d:`M0 0 l-7 -4 M0 0 l-3 -7`,transform:G(e),fill:`none`,stroke:`var(--cf-ink)`,strokeWidth:`1.8`,strokeLinecap:`round`,style:{opacity:0,animation:`${a}-fade .2s ${r+.62}s forwards`}},`${i}h`)]}),t[0]=i,t[1]=a,t[2]=o):o=t[2];let s=o,c;t[3]!==i||t[4]!==a||t[5]!==n?(c=e=>(0,z.jsx)(`span`,{className:`artly-cf-note-label`,style:{opacity:0,animation:`${a}-ink .55s ${e}s cubic-bezier(.2,.8,.2,1) forwards`},children:n},`${i}t`),t[3]=i,t[4]=a,t[5]=n,t[6]=c):c=t[6];let l=c;if(r===0){let e;t[7]===Symbol.for(`react.memo_cache_sentinel`)?(e={marginLeft:44},t[7]=e):e=t[7];let n;t[8]===s?n=t[9]:(n=(0,z.jsx)(`div`,{style:e,children:s(se.up,!1,0,.05)}),t[8]=s,t[9]=n);let r;t[10]===Symbol.for(`react.memo_cache_sentinel`)?(r={marginTop:-4},t[10]=r):r=t[10];let i;t[11]===l?i=t[12]:(i=(0,z.jsx)(`div`,{style:r,children:l(.45)}),t[11]=l,t[12]=i);let a;return t[13]!==n||t[14]!==i?(a=(0,z.jsxs)(`div`,{className:`artly-cf-note is-center`,"data-note":!0,children:[n,i]}),t[13]=n,t[14]=i,t[15]=a):a=t[15],a}let u=r<0,d=`artly-cf-note ${u?`is-left`:`is-right`}`,f;t[16]===u?f=t[17]:(f=u?{marginLeft:-10}:{marginRight:-10},t[16]=u,t[17]=f);let p;t[18]===l?p=t[19]:(p=l(.1),t[18]=l,t[19]=p);let m;t[20]!==f||t[21]!==p?(m=(0,z.jsx)(`div`,{style:f,children:p}),t[20]=f,t[21]=p,t[22]=m):m=t[22];let h;t[23]===u?h=t[24]:(h=u?{marginLeft:34}:{marginRight:34},t[23]=u,t[24]=h);let g=!u,_=u?4:-4,v;t[25]!==s||t[26]!==g||t[27]!==_?(v=s(se.side,g,_,.35),t[25]=s,t[26]=g,t[27]=_,t[28]=v):v=t[28];let y;t[29]!==v||t[30]!==h?(y=(0,z.jsx)(`div`,{style:h,children:v}),t[29]=v,t[30]=h,t[31]=y):y=t[31];let b;return t[32]!==y||t[33]!==d||t[34]!==m?(b=(0,z.jsxs)(`div`,{className:d,"data-note":!0,children:[m,y]}),t[32]=y,t[33]=d,t[34]=m,t[35]=b):b=t[35],b}function le(e){let t=(0,R.c)(64),{items:n,initialIndex:r,autoplay:i,interval:a,likes:o,showLikes:s,showDots:c,transparent:l,onChange:u,onLike:d,className:f,style:p}=e,m;t[0]===n?m=t[1]:(m=n===void 0?[]:n,t[0]=n,t[1]=m);let h=m,g=i===void 0||i,_=a===void 0?3400:a,v=o===void 0?698:o,y=s===void 0||s,b=c===void 0||c,x=l!==void 0&&l,S=f===void 0?``:f,C=(0,I.useId)(),w;if(t[2]!==C){let e;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(e=/[^a-zA-Z0-9]/g,t[4]=e):e=t[4],w=C.replace(e,``),t[2]=C,t[3]=w}else w=t[3];let T=`cf${w}`,E=h.length,D=r??Math.floor(E/2),O=(0,I.useRef)(null),k;t[5]===Symbol.for(`react.memo_cache_sentinel`)?(k=[],t[5]=k):k=t[5];let A=(0,I.useRef)(k),[j,M]=(0,I.useState)(D),[ee,te]=(0,I.useState)(960),[ne,re]=(0,I.useState)(0),N;t[6]===D?N=t[7]:(N={pos:D,vel:0,target:D,dragging:!1,lastX:0,lastT:0,dragV:0,moved:0,hover:!1,settled:!0},t[6]=D,t[7]=N);let P=(0,I.useRef)(N),F=(0,I.useRef)(D),ie=(0,I.useRef)(u),L=(0,I.useRef)(h),B,V;t[8]!==h||t[9]!==u?(B=()=>{ie.current=u,L.current=h},V=[u,h],t[8]=h,t[9]=u,t[10]=B,t[11]=V):(B=t[10],V=t[11]),(0,I.useEffect)(B,V);let H=ee<640,U=Math.round(H?Math.max(210,Math.min(255,ee*.68)):Math.max(225,Math.min(315,ee*.21))),W=Math.round(U*1.18),ae=H?78:94,oe=ae+W+(H?148:156),se,G;t[12]===Symbol.for(`react.memo_cache_sentinel`)?(se=()=>{let e=O.current;if(!e)return;let t=new ResizeObserver(()=>{te(e.getBoundingClientRect().width)});return t.observe(e),()=>t.disconnect()},G=[],t[12]=se,t[13]=G):(se=t[12],G=t[13]),(0,I.useEffect)(se,G);let le;t[14]===E?le=t[15]:(le=e=>{if(E===0)return 0;let t=(e%E+E)%E;return t>E/2&&(t-=E),t},t[14]=E,t[15]=le);let K=le,q;t[16]!==U||t[17]!==H?(q=e=>{let t=Math.abs(e),n=Math.sign(e),r=U*(H?.9:.98),i=U*(H?.45:.62);return{x:n*(t<=1?t*r:r+(t-1)*i),y:t**1.35*U*.068,rot:n*Math.min(t,2.6)*7.2,scale:1-Math.min(t,3)*.085,blur:Math.max(0,t-1.05)*3,gray:Math.max(0,Math.min(1,(t-1.08)*1.25)),op:t>2.6?Math.max(0,1-(t-2.6)*1.6):1,z:100-Math.round(t*10)}},t[16]=U,t[17]=H,t[18]=q):q=t[18];let fe=q,J,pe;t[19]!==fe||t[20]!==E||t[21]!==K?(J=()=>{if(E===0)return;let e=0,t=performance.now(),n=r=>{e=requestAnimationFrame(n);let i=Math.min(.033,(r-t)/1e3);t=r;let a=P.current;if(!a.dragging){let e=a.target-a.pos,t=190*e-24*a.vel;a.vel+=t*i,a.pos+=a.vel*i,e=a.target-a.pos,Math.abs(e)<5e-4&&Math.abs(a.vel)<.002&&(a.pos=a.target,a.vel=0)}for(let e=0;e<E;e+=1){let t=A.current[e];if(!t)continue;let n=K(e-a.pos),r=fe(n);t.style.transform=`translate(-50%,-50%) translate3d(${r.x.toFixed(2)}px,${r.y.toFixed(2)}px,0) rotate(${r.rot.toFixed(3)}deg) scale(${r.scale.toFixed(4)})`,t.style.zIndex=String(r.z),t.style.opacity=r.op.toFixed(3);let i=t.firstElementChild;i&&(i.style.filter=r.blur>.05||r.gray>.02?`blur(${r.blur.toFixed(2)}px) grayscale(${r.gray.toFixed(2)}) brightness(${(1-r.gray*.08).toFixed(3)})`:`none`);let o=t.querySelector(`[data-note]`);if(o){let t=Math.round(K(e-a.target));o.style.opacity=Math.max(0,1-Math.abs(n-t)*3).toFixed(3),o.style.rotate=`${(-r.rot*.55).toFixed(2)}deg`}t.style.pointerEvents=r.op<.2?`none`:`auto`}let o=(Math.round(a.pos)%E+E)%E;o!==F.current&&Math.abs(a.pos-Math.round(a.pos))<.25&&(F.current=o,M(o));let s=Math.abs(a.pos-a.target)<.02&&!a.dragging;s!==a.settled&&(a.settled=s,s&&re(de))};return e=requestAnimationFrame(n),()=>cancelAnimationFrame(e)},pe=[E,fe,K],t[19]=fe,t[20]=E,t[21]=K,t[22]=J,t[23]=pe):(J=t[22],pe=t[23]),(0,I.useEffect)(J,pe);let Y,me;t[24]===j?(Y=t[25],me=t[26]):(Y=()=>{let e=L.current[j];e&&ie.current?.(j,e)},me=[j],t[24]=j,t[25]=Y,t[26]=me),(0,I.useEffect)(Y,me);let X;t[27]===Symbol.for(`react.memo_cache_sentinel`)?(X=e=>{let t=P.current;t.target=Math.round(t.target)+e},t[27]=X):X=t[27];let he=X,ge;t[28]!==E||t[29]!==K?(ge=e=>{if(E===0)return;let t=P.current,n=(Math.round(t.target)%E+E)%E;t.target=Math.round(t.target)+K(e-n)},t[28]=E,t[29]=K,t[30]=ge):ge=t[30];let _e=ge,Z,ve;t[31]!==g||t[32]!==_||t[33]!==E?(Z=()=>{if(!g||E===0||typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)return;let e=!0,t=new IntersectionObserver(t=>{e=t[0]?.isIntersecting??!0});O.current&&t.observe(O.current);let n=window.setInterval(()=>{let t=P.current;e&&!t.hover&&!t.dragging&&!document.hidden&&he(1)},_);return()=>{window.clearInterval(n),t.disconnect()}},ve=[g,_,he,E],t[31]=g,t[32]=_,t[33]=E,t[34]=Z,t[35]=ve):(Z=t[34],ve=t[35]),(0,I.useEffect)(Z,ve);let ye;t[36]===Symbol.for(`react.memo_cache_sentinel`)?(ye=e=>{if(e.button!==0)return;let t=P.current;t.dragging=!0,t.lastX=e.clientX,t.lastT=performance.now(),t.dragV=0,t.moved=0,e.currentTarget.setPointerCapture(e.pointerId)},t[36]=ye):ye=t[36];let be=ye,xe;t[37]===U?xe=t[38]:(xe=e=>{let t=P.current;if(!t.dragging)return;let n=performance.now(),r=e.clientX-t.lastX,i=1/(U*.98);t.pos-=r*i,t.moved+=Math.abs(r);let a=-r*i/Math.max(.001,(n-t.lastT)/1e3);t.dragV=t.dragV*.7+a*.3,t.lastX=e.clientX,t.lastT=n},t[37]=U,t[38]=xe);let Se=xe,Ce;t[39]===Symbol.for(`react.memo_cache_sentinel`)?(Ce=()=>{let e=P.current;if(!e.dragging)return;e.dragging=!1;let t=e.pos+Math.max(-3,Math.min(3,e.dragV*.22));e.target=Math.round(t),e.vel=e.dragV*.6},t[39]=Ce):Ce=t[39];let we=Ce,Te=e=>{P.current.moved>6||_e(e)},[Ee,De]=(0,I.useState)(v),[Oe,ke]=(0,I.useState)(!1),Ae;t[40]===Symbol.for(`react.memo_cache_sentinel`)?(Ae=[],t[40]=Ae):Ae=t[40];let[je,Me]=(0,I.useState)(Ae),Ne;t[41]!==Ee||t[42]!==d?(Ne=()=>{let e=Ee+1;De(e),ke(!0);let t=Date.now();Me(e=>e.concat(t)),window.setTimeout(()=>{Me(e=>e.filter(e=>e!==t))},1100),d?.(e)},t[41]=Ee,t[42]=d,t[43]=Ne):Ne=t[43];let Pe=Ne,Fe=(e,t)=>{if(t!==j||P.current.dragging)return;let n=e.currentTarget,r=n.getBoundingClientRect(),i=(e.clientX-r.left)/r.width,a=(e.clientY-r.top)/r.height;n.style.setProperty(`--rx`,`${((.5-a)*10).toFixed(2)}deg`),n.style.setProperty(`--ry`,`${((i-.5)*12).toFixed(2)}deg`),n.style.setProperty(`--mx`,`${(i*100).toFixed(1)}%`),n.style.setProperty(`--my`,`${(a*100).toFixed(1)}%`),n.style.setProperty(`--sh`,`1`)},Ie=ue,Le=`
@keyframes ${T}-draw{to{stroke-dashoffset:0}}
@keyframes ${T}-fade{to{opacity:1}}
@keyframes ${T}-ink{from{opacity:0;transform:translateY(4px) rotate(-2deg);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes ${T}-pop{0%{transform:scale(1)}30%{transform:scale(1.35)}60%{transform:scale(.92)}100%{transform:scale(1)}}
@keyframes ${T}-burst{0%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(0) scale(.6);opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(-34px) scale(0);opacity:0}}
@keyframes ${T}-float{0%{transform:translate(-50%,0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translate(calc(-50% + var(--dx)),-70px) scale(1.1);opacity:0}}
@keyframes ${T}-roll{from{transform:translateY(60%);opacity:0}to{transform:none;opacity:1}}
`,Re;t[44]===Symbol.for(`react.memo_cache_sentinel`)?(Re=e=>{e.key===`ArrowRight`?(e.preventDefault(),he(1)):e.key===`ArrowLeft`&&(e.preventDefault(),he(-1))},t[44]=Re):Re=t[44];let ze;t[45]===Le?ze=t[46]:(ze=(0,z.jsx)(`style`,{children:Le}),t[45]=Le,t[46]=ze);let Be;t[47]===oe?Be=t[48]:(Be={height:oe},t[47]=oe,t[48]=Be);let Ve;t[49]===Symbol.for(`react.memo_cache_sentinel`)?(Ve=()=>{P.current.hover=!0},t[49]=Ve):Ve=t[49];let Q;t[50]===we?Q=t[51]:(Q=()=>{P.current.hover=!1,we()},t[50]=we,t[51]=Q);let He;t[52]!==j||t[53]!==_e||t[54]!==h||t[55]!==b?(He=b&&(0,z.jsx)(`div`,{className:`artly-cf-dots`,children:h.map((e,t)=>(0,z.jsx)(`button`,{type:`button`,"aria-label":`Show ${e.label??e.note}`,onClick:()=>_e(t),className:`artly-cf-dot ${t===j?`is-active`:``}`},e.id))}),t[52]=j,t[53]=_e,t[54]=h,t[55]=b,t[56]=He):He=t[56];let Ue;return t[57]!==je||t[58]!==Ee||t[59]!==Pe||t[60]!==Oe||t[61]!==T||t[62]!==y?(Ue=y&&(0,z.jsxs)(`button`,{type:`button`,onClick:Pe,"aria-label":`Like · ${Ee}`,className:`artly-cf-like-btn`,children:[(0,z.jsxs)(`span`,{className:`artly-cf-like-icon-wrap`,children:[je.map(e=>(0,z.jsxs)(`span`,{className:`artly-cf-burst-layer`,"aria-hidden":`true`,children:[Array.from({length:10},(e,t)=>(0,z.jsx)(`span`,{className:`artly-cf-burst-dot`,style:{background:t%2?`var(--cf-heart)`:`#ffb547`,"--a":`${t*36}deg`,animation:`${T}-burst .7s cubic-bezier(.2,.8,.2,1) forwards`}},t)),[-14,6,18].map((e,t)=>(0,z.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 24 24`,className:`artly-cf-float-heart`,style:{"--dx":`${e}px`,animation:`${T}-float 1s ${t*.08}s ease-out forwards`,opacity:0},children:(0,z.jsx)(`path`,{d:`M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.6 5c2.1 0 3.6 1.1 5.4 3 1.8-1.9 3.3-3 5.4-3C21 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21z`,fill:`var(--cf-heart)`})},`h${t}`))]},e)),(0,z.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,style:{animation:Oe?`${T}-pop .5s cubic-bezier(.2,.8,.2,1)`:void 0},children:(0,z.jsx)(`path`,{d:`M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.6 5c2.1 0 3.6 1.1 5.4 3 1.8-1.9 3.3-3 5.4-3C21 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21z`,fill:Oe?`var(--cf-heart)`:`none`,stroke:Oe?`var(--cf-heart)`:`var(--cf-tx)`,strokeWidth:`1.9`,strokeLinejoin:`round`})},Ee)]}),(0,z.jsx)(`span`,{className:`artly-cf-like-count-mask`,children:(0,z.jsx)(`span`,{className:`artly-cf-like-count`,style:{animation:Oe?`${T}-roll .35s cubic-bezier(.2,.8,.2,1)`:void 0},children:Ee.toLocaleString()},Ee)})]}),t[57]=je,t[58]=Ee,t[59]=Pe,t[60]=Oe,t[61]=T,t[62]=y,t[63]=Ue):Ue=t[63],(0,z.jsxs)(`div`,{className:`${T} artly-cf-root ${x?`is-transparent`:``} ${S}`,style:p,role:`region`,"aria-roledescription":`carousel`,"aria-label":`Artlysoft partnership advantages`,tabIndex:0,onKeyDown:Re,children:[ze,(0,z.jsx)(`div`,{ref:O,className:`artly-cf-stage`,style:Be,onPointerDown:be,onPointerMove:Se,onPointerUp:we,onPointerCancel:we,onPointerEnter:Ve,onPointerLeave:Q,children:(0,z.jsx)(`div`,{className:`artly-cf-track-wrap`,style:{top:ae,height:W},children:h.map((e,t)=>{let n=Math.round(K(t-j)),r=H?n===0:Math.abs(n)<=1,i=Math.round(U*.11),a=Math.round(U*.08);return(0,z.jsxs)(`div`,{ref:e=>{A.current[t]=e},className:`artly-cf-card`,style:{width:U,height:W,top:`50%`},onClick:()=>Te(t),"aria-label":e.label??e.note,"aria-current":t===j?`true`:void 0,children:[(0,z.jsx)(`div`,{className:`artly-cf-tilt`,style:{borderRadius:i},onPointerMove:e=>Fe(e,t),onPointerLeave:Ie,children:(0,z.jsxs)(`div`,{className:`artly-cf-inner`,style:{borderRadius:a},children:[e.content,(0,z.jsx)(`div`,{className:`artly-cf-sheen`,"aria-hidden":`true`})]})}),r&&(0,z.jsx)(ce,{text:e.note,place:n,drawKey:`${e.id}-${ne}-${n}`,sc:T})]},e.id)})})}),He,Ue]})}function ue(e){let t=e.currentTarget;t.style.setProperty(`--rx`,`0deg`),t.style.setProperty(`--ry`,`0deg`),t.style.setProperty(`--sh`,`0`)}function de(e){return e+1}var K={id:`blr`,location:[12.9716,77.5946],region:`BLR · Bengaluru HQ`,city:`Bengaluru`},q=[{id:`blr-sin`,targetId:`sin`,region:`SIN · Singapore`,city:`Singapore`,location:[1.3521,103.8198]},{id:`blr-dxb`,targetId:`dxb`,region:`DXB · Dubai`,city:`Dubai`,location:[25.2048,55.2708]},{id:`blr-hnd`,targetId:`hnd`,region:`TYO · Tokyo`,city:`Tokyo`,location:[35.6762,139.6503]},{id:`blr-syd`,targetId:`syd`,region:`SYD · Sydney`,city:`Sydney`,location:[-33.8688,151.2093]},{id:`blr-lon`,targetId:`lon`,region:`LON · London`,city:`London`,location:[51.5072,-.1276]},{id:`blr-fra`,targetId:`fra`,region:`FRA · Frankfurt`,city:`Frankfurt`,location:[50.1109,8.6821]},{id:`blr-nyc`,targetId:`nyc`,region:`NYC · New York`,city:`New York`,location:[40.7128,-74.006]},{id:`blr-sfo`,targetId:`sfo`,region:`SFO · San Francisco`,city:`San Francisco`,location:[37.7749,-122.4194]},{id:`blr-gru`,targetId:`gru`,region:`GRU · Sao Paulo`,city:`Sao Paulo`,location:[-23.5505,-46.6333]}],fe=3*Math.PI/2-K.location[1]*Math.PI/180,J=.24,pe=.95,Y=1.15,me=4.5;function X(e){return 1-(1-e)**3}var he=[{color:`#0b4da2`,transform:`rotateY(0deg) translateZ(4px) rotateX(19.5deg)`},{color:`#1d4ed8`,transform:`rotateY(120deg) translateZ(4px) rotateX(19.5deg)`},{color:`#0ea5e9`,transform:`rotateY(240deg) translateZ(4px) rotateX(19.5deg)`},{color:`#093d82`,transform:`rotateX(-90deg) rotateZ(60deg) translateY(4px)`}];function ge({origin:e=K,routes:t=q,className:n=``,speed:r=.0032,onRouteProgress:i}){let a=(0,I.useRef)(null),o=(0,I.useRef)(null),s=(0,I.useRef)(null),c=(0,I.useRef)({phi:0,theta:0}),l=(0,I.useRef)(0),u=(0,I.useRef)(0),d=(0,I.useRef)(!1),f=(0,I.useRef)(i),[p,m]=(0,I.useState)(0),[h,g]=(0,I.useState)(0);(0,I.useEffect)(()=>{f.current=i},[i]);let _=(0,I.useCallback)(e=>{s.current={x:e.clientX,y:e.clientY},o.current&&(o.current.style.cursor=`grabbing`),d.current=!0},[]),v=(0,I.useCallback)(()=>{s.current!==null&&(l.current+=c.current.phi,u.current+=c.current.theta,c.current={phi:0,theta:0}),s.current=null,o.current&&(o.current.style.cursor=`grab`),d.current=!1},[]);(0,I.useEffect)(()=>{let e=e=>{s.current!==null&&(c.current={phi:(e.clientX-s.current.x)/300,theta:(e.clientY-s.current.y)/900})};return window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`pointerup`,v,{passive:!0}),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,v)}},[v]),(0,I.useEffect)(()=>{let n=o.current,i=a.current;if(!n||!i)return;let s=null,p=0,h=null,_=null,v=!0,y=fe,b=0,x=performance.now(),S=-1,C=-1,w=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,T=t.length*pe+Y+me,E=n=>{let r=0,i=0;return{arcList:t.map((t,a)=>{let o=a*pe,s=w?1:Math.max(0,Math.min(1,(n-o)/Y)),c=X(s);return s>=.98&&(r=a+1),(s>0&&s<1||s>=1)&&(i=a),{id:t.id,from:e.location,to:t.location,progress:c}}),markerList:[{id:e.id,location:e.location,size:.024,color:[.043,.302,.635]},...t.map((e,t)=>{let n=t<r;return{id:e.targetId,location:e.location,size:n?.014:.005,color:n?[.055,.647,.914]:[.58,.64,.72]}})],arrived:r,launching:i}},D=()=>{let e=n.offsetWidth;if(e===0||s)return;let t=E(w?T:0);try{s=F(n,{devicePixelRatio:Math.min(window.devicePixelRatio||1,2),width:e,height:e,phi:fe,theta:J,dark:0,diffuse:1.35,mapSamples:16e3,mapBrightness:6,baseColor:[.95,.97,1],markerColor:[.043,.302,.635],glowColor:[.8,.89,.99],markerElevation:.025,markers:t.markerList,arcs:t.arcList,arcColor:[.043,.302,.635],arcWidth:.55,arcHeight:.28,opacity:.82})}catch{return}let i=e=>{let t=Math.min(.05,(e-x)/1e3);x=e,!w&&v&&!document.hidden&&(d.current||(y+=r),b=(b+t)%T);let{arcList:n,markerList:a,arrived:o,launching:h}=E(w?T:b);(o!==S||h!==C)&&(o!==S&&(S=o,m(o)),h!==C&&(C=h,g(h)),f.current?.({arrivedCount:o,activeIndex:h})),s.update({phi:y+l.current+c.current.phi,theta:J+u.current+c.current.theta,arcs:n,markers:a}),p=requestAnimationFrame(i)};p=requestAnimationFrame(i),window.setTimeout(()=>{o.current&&(o.current.style.opacity=`1`)},40)};return _=new IntersectionObserver(e=>{v=e[0]?.isIntersecting??!0},{threshold:.05}),_.observe(i),n.offsetWidth>0?D():(h=new ResizeObserver(e=>{e[0]?.contentRect.width>0&&(h?.disconnect(),D())}),h.observe(n)),()=>{p&&cancelAnimationFrame(p),h?.disconnect(),_?.disconnect(),s&&s.destroy()}},[e,t,r]);let y=[{id:e.id,region:e.region,isOrigin:!0,arrived:!0},...t.map((e,t)=>({id:e.targetId,region:e.region,isOrigin:!1,arrived:t<p,active:t===h}))];return(0,z.jsxs)(`div`,{ref:a,className:`artly-gcdn-wrap ${n}`,children:[(0,z.jsx)(`canvas`,{ref:o,onPointerDown:_,className:`artly-gcdn-canvas`,"aria-label":`Interactive global partnership network globe originating from Bengaluru`}),y.map(e=>(0,z.jsxs)(`div`,{className:`artly-gcdn-marker ${e.isOrigin?`is-origin`:``} ${e.arrived?`is-arrived`:``}`,style:{positionAnchor:`--cobe-${e.id}`,opacity:e.arrived?`var(--cobe-visible-${e.id}, 0)`:0,filter:`blur(calc((1 - var(--cobe-visible-${e.id}, 0)) * 8px))`},children:[(0,z.jsx)(`div`,{className:`artly-gcdn-pyramid`,"aria-hidden":`true`,children:he.map((t,n)=>(0,z.jsx)(`div`,{className:`artly-gcdn-pyramid-face`,style:{borderBottomColor:e.isOrigin?`#0b4da2`:t.color,transform:t.transform}},n))}),(0,z.jsx)(`span`,{className:`artly-gcdn-marker-label`,children:e.region})]},e.id)),t.map((e,t)=>{let n=t<p;return(0,z.jsxs)(`div`,{className:`artly-gcdn-arc-tag ${n?`is-arrived`:``}`,style:{positionAnchor:`--cobe-arc-${e.id}`,opacity:n?`var(--cobe-visible-arc-${e.id}, 0)`:0,filter:`blur(calc((1 - var(--cobe-visible-arc-${e.id}, 0)) * 8px))`},children:[`BLR → `,e.city]},e.id)})]})}function _e(e,t,n){return e<=t?0:e>=n?100:(e-t)/(n-t)*100}function Z(e){let t=(0,R.c)(31),{step:n,number:r,title:i,description:a,thresholdStart:o,thresholdEnd:s,scrollProgress:c,isCurrent:l,prefersReduced:u,onSelect:d}=e,f;t[0]!==l||t[1]!==u||t[2]!==c||t[3]!==s||t[4]!==o?(f=u?l?100:0:_e(c,o,s),t[0]=l,t[1]=u,t[2]=c,t[3]=s,t[4]=o,t[5]=f):f=t[5];let p=f,m=`artly-srev-point ${(u?l:p>0)?`is-active`:`is-muted`} ${l?`is-current`:``}`,h;t[6]===n?h=t[7]:(h=(0,z.jsx)(`span`,{className:`artly-srev-step-badge`,children:n}),t[6]=n,t[7]=h);let g;t[8]===r?g=t[9]:(g=(0,z.jsx)(`span`,{className:`artly-srev-num`,children:r}),t[8]=r,t[9]=g);let _;t[10]!==h||t[11]!==g?(_=(0,z.jsxs)(`div`,{className:`artly-srev-point-head`,children:[h,g]}),t[10]=h,t[11]=g,t[12]=_):_=t[12];let v;t[13]===Symbol.for(`react.memo_cache_sentinel`)?(v=(0,z.jsx)(`span`,{className:`artly-srev-rail-track`}),t[13]=v):v=t[13];let y=`${p}%`,b;t[14]===y?b=t[15]:(b=(0,z.jsxs)(`div`,{className:`artly-srev-rail`,"aria-hidden":`true`,children:[v,(0,z.jsx)(`span`,{className:`artly-srev-rail-fill`,style:{height:y}})]}),t[14]=y,t[15]=b);let x;t[16]===i?x=t[17]:(x=(0,z.jsx)(`h3`,{className:`artly-srev-point-title`,children:i}),t[16]=i,t[17]=x);let S;t[18]===a?S=t[19]:(S=(0,z.jsx)(`p`,{className:`artly-srev-point-desc`,children:a}),t[18]=a,t[19]=S);let C;t[20]!==d||t[21]!==S||t[22]!==x?(C=(0,z.jsx)(`div`,{className:`artly-srev-text`,children:(0,z.jsxs)(`button`,{type:`button`,className:`artly-srev-trigger`,onClick:d,children:[x,S]})}),t[20]=d,t[21]=S,t[22]=x,t[23]=C):C=t[23];let w;t[24]!==C||t[25]!==b?(w=(0,z.jsxs)(`div`,{className:`artly-srev-point-body`,children:[b,C]}),t[24]=C,t[25]=b,t[26]=w):w=t[26];let T;return t[27]!==w||t[28]!==m||t[29]!==_?(T=(0,z.jsxs)(`div`,{className:m,children:[_,w]}),t[27]=w,t[28]=m,t[29]=_,t[30]=T):T=t[30],T}function ve(e){let t=(0,R.c)(36),{items:n,className:r}=e,i;t[0]===n?i=t[1]:(i=n===void 0?[]:n,t[0]=n,t[1]=i);let a=i,o=r===void 0?``:r,s=(0,I.useRef)(null),[c,l]=(0,I.useState)(0),[u,d]=(0,I.useState)(null),f=E(),p;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(p={target:s,offset:[`start start`,`end end`]},t[2]=p):p=t[2];let{scrollYProgress:m}=y(p),h;t[3]===u?h=t[4]:(h=e=>{l(e),u!==null&&d(null)},t[3]=u,t[4]=h),ne(m,`change`,h);let g=a.length||1,_=1/g,v=Math.min(g-1,Math.max(0,Math.floor(c*g))),b=u??(f?0:v),x=`artly-srev-root ${o}`,S;t[5]===g?S=t[6]:(S={"--artly-srev-steps":g},t[5]=g,t[6]=S);let C;if(t[7]!==b||t[8]!==a||t[9]!==f||t[10]!==c||t[11]!==_){let e;t[13]!==b||t[14]!==f||t[15]!==c||t[16]!==_?(e=(e,t)=>{let n=t*_,r=(t+1)*_;return(0,z.jsx)(Z,{step:e.step,number:e.number,title:e.title,description:e.description,thresholdStart:n,thresholdEnd:r,scrollProgress:c,isCurrent:t===b,prefersReduced:!!f,onSelect:()=>d(t)},e.number)},t[13]=b,t[14]=f,t[15]=c,t[16]=_,t[17]=e):e=t[17],C=a.map(e),t[7]=b,t[8]=a,t[9]=f,t[10]=c,t[11]=_,t[12]=C}else C=t[12];let w;t[18]===C?w=t[19]:(w=(0,z.jsx)(`div`,{className:`artly-srev-points`,children:C}),t[18]=C,t[19]=w);let T;if(t[20]!==b||t[21]!==g||t[22]!==a){let e;t[24]!==b||t[25]!==g?(e=(e,t)=>{let n=e.Icon,r=t===b;return(0,z.jsxs)(`div`,{className:`artly-srev-panel ${r?`is-visible`:``}`,style:{background:e.tint},"aria-hidden":!r,children:[(0,z.jsx)(`div`,{className:`artly-srev-panel-grid`,"aria-hidden":`true`}),(0,z.jsx)(`span`,{className:`artly-srev-panel-watermark`,"aria-hidden":`true`,children:e.number}),(0,z.jsxs)(`div`,{className:`artly-srev-panel-top`,children:[(0,z.jsx)(`span`,{className:`artly-srev-panel-pill`,children:e.step}),(0,z.jsxs)(`span`,{className:`artly-srev-panel-counter`,children:[e.number,` / `,String(g).padStart(2,`0`)]})]}),(0,z.jsxs)(`div`,{className:`artly-srev-panel-center`,children:[n?(0,z.jsx)(`div`,{className:`artly-srev-panel-icon`,"aria-hidden":`true`,children:(0,z.jsx)(n,{size:32,strokeWidth:1.65})}):null,(0,z.jsx)(`h3`,{className:`artly-srev-panel-title`,children:e.title}),(0,z.jsx)(`p`,{className:`artly-srev-panel-desc`,children:e.description})]}),e.highlights&&e.highlights.length>0?(0,z.jsx)(`div`,{className:`artly-srev-panel-tags`,children:e.highlights.map(ye)}):null]},e.number)},t[24]=b,t[25]=g,t[26]=e):e=t[26],T=a.map(e),t[20]=b,t[21]=g,t[22]=a,t[23]=T}else T=t[23];let D;t[27]===T?D=t[28]:(D=(0,z.jsx)(`div`,{className:`artly-srev-visual-col`,"aria-live":`polite`,children:(0,z.jsx)(`div`,{className:`artly-srev-stage`,children:T})}),t[27]=T,t[28]=D);let O;t[29]!==D||t[30]!==w?(O=(0,z.jsx)(`div`,{className:`artly-srev-sticky-wrap`,children:(0,z.jsxs)(`div`,{className:`artly-srev-grid`,children:[w,D]})}),t[29]=D,t[30]=w,t[31]=O):O=t[31];let k;return t[32]!==O||t[33]!==x||t[34]!==S?(k=(0,z.jsx)(`div`,{ref:s,className:x,style:S,children:O}),t[32]=O,t[33]=x,t[34]=S,t[35]=k):k=t[35],k}function ye(e){return(0,z.jsx)(`span`,{className:`artly-srev-panel-tag`,children:e},e)}var be={artlysoft:{light:{paper:`#f6f8fc`,ink:`#0b4da2`,onInk:`#ffffff`},dark:{paper:`#091326`,ink:`#60a5fa`,onInk:`#091326`}},signal:{light:{paper:`#ffffff`,ink:`#e10e17`,onInk:`#ffffff`},dark:{paper:`#140c0c`,ink:`#ff4a3d`,onInk:`#140c0c`}},cobalt:{light:{paper:`#f6f7ff`,ink:`#1d3cf5`,onInk:`#ffffff`},dark:{paper:`#0b1030`,ink:`#7b8cff`,onInk:`#0b1030`}},moss:{light:{paper:`#f4f6ef`,ink:`#1f4d2b`,onInk:`#f4f6ef`},dark:{paper:`#0e1a12`,ink:`#8fd19e`,onInk:`#0e1a12`}},carbon:{light:{paper:`#f3f3f1`,ink:`#111111`,onInk:`#f3f3f1`},dark:{paper:`#131313`,ink:`#f1f1ee`,onInk:`#131313`}}};function xe(e){return e.toLowerCase().normalize(`NFKD`).replace(/[\u0300-\u036f]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(0,64)||`question`}function Se(e,t){let n={};return e.map((e,r)=>{let i=t[r]||xe(e);return n[i]=(n[i]||0)+1,n[i]>1?`${i}-${n[i]}`:i})}function Ce(e){return e.toLowerCase().split(/\s+/).filter(Boolean)}function we(e,t){let n=Ce(t);if(!n.length)return!0;let r=e.toLowerCase();return n.every(e=>r.includes(e))}function Te(e,t){let n=Ce(t);if(!n.length||!e)return[{text:e,hit:!1}];let r=e.toLowerCase(),i=Array(e.length).fill(!1);for(let e of n){let t=r.indexOf(e);for(;t>-1;){for(let n=t;n<t+e.length;n+=1)i[n]=!0;t=r.indexOf(e,t+1)}}let a=[];for(let t=0;t<e.length;t+=1){let n=a[a.length-1];n&&n.hit===i[t]?n.text+=e[t]:a.push({text:e[t],hit:i[t]})}return a}function Ee(e,t,n=44){let r=Ce(t);if(!r.length||!e)return``;let i=e.toLowerCase(),a=-1;for(let e of r){let t=i.indexOf(e);t>-1&&(a<0||t<a)&&(a=t)}if(a<0)return``;let o=Math.max(0,a-n),s=Math.min(e.length,a+n*2);return o>0&&(o=e.indexOf(` `,o)+1||o),s<e.length&&(s=e.lastIndexOf(` `,s)>a?e.lastIndexOf(` `,s):s),(o>0?`…`:``)+e.slice(o,s).trim()+(s<e.length?`…`:``)}function De(e,t,n,r=``){if(e===void 0)return[];let i=Array.isArray(e)?e:[e],a=[];for(let e of i){let n=typeof e==`string`?t.includes(e)?e:t.includes(r+e)?r+e:void 0:void 0,i=typeof e==`number`?t[e]:n;i&&!a.includes(i)&&a.push(i)}return n?a.slice(0,1):a}function Oe(e,t,n){return n?e===`ArrowDown`?(t+1)%n:e===`ArrowUp`?(t-1+n)%n:e===`Home`?0:e===`End`?n-1:-1:-1}function ke(e){let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4}function Ae(e){let t=e.trim().replace(`#`,``);if(t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),!/^[0-9a-f]{6}$/i.test(t))return NaN;let n=ke(parseInt(t.slice(0,2),16)),r=ke(parseInt(t.slice(2,4),16)),i=ke(parseInt(t.slice(4,6),16));return .2126*n+.7152*r+.0722*i}function je(e,t){let n=Ae(e),r=Ae(t);return Number.isNaN(n)||Number.isNaN(r)?NaN:(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function Me(e,t){let n=je(e,t);return Number.isNaN(n)||n>=4.5?t:je(e,`#ffffff`)>=je(e,`#111111`)?`#ffffff`:`#111111`}var Ne=typeof window<`u`?I.useLayoutEffect:I.useEffect;function Pe(e){return e==null||typeof e==`boolean`?``:typeof e==`string`||typeof e==`number`?String(e):Array.isArray(e)?e.map(Pe).join(` `):I.isValidElement(e)?Pe(e.props?.children):``}function Fe(e){let t=(0,R.c)(5),{text:n,query:r}=e,i;t[0]!==r||t[1]!==n?(i=Te(n,r).map(Ie),t[0]=r,t[1]=n,t[2]=i):i=t[2];let a;return t[3]===i?a=t[4]:(a=(0,z.jsx)(z.Fragment,{children:i}),t[3]=i,t[4]=a),a}function Ie(e,t){return e.hit?(0,z.jsx)(`mark`,{className:`stf-mark`,children:e.text},t):(0,z.jsx)(I.Fragment,{children:e.text},t)}function Le(){let e=(0,R.c)(1),t;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=(0,z.jsx)(`span`,{className:`stf-cell`,"aria-hidden":`true`,children:(0,z.jsx)(`svg`,{className:`stf-plus`,viewBox:`0 0 32 32`,fill:`none`,children:(0,z.jsx)(`path`,{d:`M16 1v30M1 16h30`,stroke:`currentColor`,strokeWidth:`2`})})}),e[0]=t):t=e[0],t}function Re(){let e=(0,R.c)(1),t;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=(0,z.jsx)(`svg`,{viewBox:`0 0 18 18`,fill:`none`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:`M3 9h11M10 4.5 14.5 9 10 13.5`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`})}),e[0]=t):t=e[0],t}function ze(e){let t=new Set(`what.which.where.when.does.should.could.would.every.there.their.about.before.after.your.from.with.have.this.that.many.much.long.take.make.artlysoft.partner.partnership`.split(`.`));for(let n of e.slice(1))for(let e of n.question.toLowerCase().replace(/[^a-z\s]/g,``).split(/\s+/))if(e.length>4&&!t.has(e))return e;return`collaboration`}function Be(e){let t=(0,R.c)(14),{text:n,id:r,slit:i}=e,a,o,s,c,l;if(t[0]!==r||t[1]!==i||t[2]!==n){let e=0,u=n.split(`
`);a=`stf-title`,o=r,s=u.join(` `),c=i?`true`:`false`,l=u.map((t,n)=>(0,z.jsx)(`span`,{className:`stf-line`,"aria-hidden":`true`,children:t.split(` `).map((t,n,r)=>(0,z.jsxs)(I.Fragment,{children:[(0,z.jsx)(`span`,{className:`stf-word`,children:Array.from(t).map((t,n)=>{let r=e;return e+=1,(0,z.jsx)(`span`,{className:`stf-ch`,style:{"--i":r},children:t},n)})}),n<r.length-1?` `:null]},n))},n)),t[0]=r,t[1]=i,t[2]=n,t[3]=a,t[4]=o,t[5]=s,t[6]=c,t[7]=l}else a=t[3],o=t[4],s=t[5],c=t[6],l=t[7];let u;return t[8]!==a||t[9]!==o||t[10]!==s||t[11]!==c||t[12]!==l?(u=(0,z.jsx)(`h2`,{className:a,id:o,"aria-label":s,"data-slit":c,children:l}),t[8]=a,t[9]=o,t[10]=s,t[11]=c,t[12]=l,t[13]=u):u=t[13],u}var Ve=`
.stf {
  --stf-flood-in: 400ms;
  --stf-flood-out: 280ms;
  --stf-rule: 1px;
  --stf-ease-flood: cubic-bezier(0.76, 0, 0.24, 1);
  --stf-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --stf-gutter: clamp(1.5rem, 4.5vw, 5%);
  --p: var(--stf-paper-l);
  --k: var(--stf-ink-l);
  --o: var(--stf-on-l);
  position: relative;
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  background: var(--p);
  color: var(--k);
  font-family: var(--stf-text-font);
  -webkit-font-smoothing: antialiased;
  border-top: 1px solid var(--artly-border, #e4e4e7);
  padding: clamp(56px, 7cqi, 108px) 0 clamp(48px, 6cqi, 92px);
}
:where(.dark) .stf[data-theme="auto"],
.stf[data-theme="dark"] {
  --p: var(--stf-paper-d);
  --k: var(--stf-ink-d);
  --o: var(--stf-on-d);
}
.stf *,
.stf *::before,
.stf *::after { box-sizing: border-box; }
.stf ::selection { background: var(--k); color: var(--o); }
.stf-wrap {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0 var(--stf-gutter);
}

.stf-eyebrow {
  display: inline-block;
  margin-bottom: 1rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--k);
}

.stf .stf-title {
  margin: 0;
  font-family: var(--stf-display-font);
  font-weight: 800;
  font-size: clamp(40px, 9.2cqi, 118px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: var(--k);
}
.stf-line {
  display: block;
  overflow: hidden;
  padding-top: 0.06em;
  margin-top: -0.06em;
}
.stf-title[data-slit="true"] { cursor: default; }
.stf-title { --stf-cut-k: 1; }
@container (max-width: 560px) {
  .stf-title { --stf-cut-k: 0.86; }
}
.stf-word { display: inline-block; white-space: nowrap; }
.stf-ch {
  display: inline-block;
  transform: translateY(calc(var(--stf-cut) * var(--stf-cut-k)));
  transition: transform 820ms var(--stf-ease-out);
  transition-delay: min(calc(var(--i) * 26ms), 420ms);
}
.stf[data-intro="pending"] .stf-ch {
  transform: translateY(104%);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  .stf-title[data-slit="true"]:hover .stf-ch {
    transform: translateY(0);
    transition-duration: 420ms;
    transition-delay: min(calc(var(--i) * 14ms), 220ms);
  }
}

.stf-ticker {
  margin-top: clamp(28px, 3.4cqi, 48px);
  border-top: var(--stf-rule) solid var(--k);
  border-bottom: var(--stf-rule) solid var(--k);
  overflow: hidden;
  white-space: nowrap;
  font-size: clamp(15px, 1.7cqi, 24px);
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  padding: 0.55em 0;
  display: flex;
  align-items: center;
  gap: 12px;
}
.stf-ticker-mask {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.stf-ticker-toggle {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  appearance: none;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--k);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.stf-ticker-toggle svg { width: 14px; height: 14px; }
.stf-ticker-toggle:hover { background: var(--k); color: var(--o); }
.stf-ticker-toggle:focus-visible { outline: 2px solid var(--k); outline-offset: 2px; }
.stf-ticker-track { display: inline-flex; animation: stf-ticker 38s linear infinite; }
.stf-ticker:hover .stf-ticker-track,
.stf-ticker:focus-within .stf-ticker-track,
.stf-ticker[data-paused="true"] .stf-ticker-track { animation-play-state: paused; }
.stf-ticker-run { display: inline-flex; flex: none; }
.stf-ticker-run span { padding: 0 0.9em; }
.stf-ticker-run span::after { content: ""; display: inline-block; width: 0.38em; height: 0.38em; border-radius: 50%; background: var(--k); margin-left: 1.8em; vertical-align: 0.14em; }
@keyframes stf-ticker { to { transform: translateX(-50%); } }

.stf-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  margin: clamp(32px, 4.2cqi, 56px) 0 clamp(24px, 3cqi, 38px);
  align-items: end;
}
@container (min-width: 760px) {
  .stf-meta { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 48px; }
}
.stf-intro {
  margin: 0;
  max-width: 38ch;
  font-size: clamp(16px, 1.35cqi, 20px);
  line-height: 1.5;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: #334155;
}
.stf-search { position: relative; }
.stf-search label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
}
.stf-field { position: relative; display: flex; align-items: center; border-bottom: var(--stf-rule) solid var(--k); }
.stf-field svg { flex: none; width: 20px; height: 20px; margin-right: 10px; }
.stf-field input {
  flex: 1;
  min-width: 0;
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--k);
  font: inherit;
  font-size: clamp(17px, 1.45cqi, 21px);
  font-weight: 500;
  padding: 10px 0 12px;
  outline: none;
}
.stf-field input::placeholder { color: var(--k); opacity: 0.5; }
.stf-field input::-webkit-search-cancel-button { display: none; }
.stf-field:focus-within { box-shadow: 0 1px 0 var(--k); }
.stf-clear {
  flex: none;
  appearance: none;
  border: 0;
  background: none;
  color: var(--k);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  padding: 10px 0 10px 12px;
}
.stf-count { margin-top: 8px; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; min-height: 1.4em; }

.stf-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 clamp(20px, 2.4cqi, 32px); padding: 0; list-style: none; }
.stf-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1.5px solid var(--k);
  border-radius: 999px;
  background: transparent;
  color: var(--k);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease, transform 120ms ease;
}
.stf-chip small { font-size: 12px; font-weight: 600; opacity: 0.75; font-variant-numeric: tabular-nums; }
.stf-chip[aria-pressed="true"] { background: var(--k); color: var(--o); }
.stf-chip:active { transform: scale(0.97); }
.stf-chip:focus-visible { outline: 2px solid var(--k); outline-offset: 3px; }

.stf-list { margin: 0; padding: 0; list-style: none; border-bottom: var(--stf-rule) solid var(--k); }
.stf-item { position: relative; border-top: var(--stf-rule) solid var(--k); }
.stf-fill {
  position: absolute;
  top: calc(var(--stf-rule) * -1);
  bottom: 0;
  left: calc(var(--stf-gutter) * -1);
  right: calc(var(--stf-gutter) * -1);
  background: var(--k);
  clip-path: inset(0 100% 0 0);
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-fill { clip-path: inset(0 0 0 0); transition: clip-path var(--stf-flood-in) var(--stf-ease-flood); }
.stf-item[data-state="closing"] .stf-fill { clip-path: inset(0 0 0 100%); transition: clip-path var(--stf-flood-out) var(--stf-ease-flood); }

.stf-h { margin: 0; font: inherit; }
.stf-btn {
  position: relative;
  display: block;
  width: 100%;
  appearance: none;
  border: 0;
  margin: 0;
  padding: 0;
  background: none;
  color: var(--k);
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.stf-btn:focus-visible { outline: none; }
.stf-btn::after {
  content: "";
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: calc(var(--stf-gutter) * -0.25);
  right: calc(var(--stf-gutter) * -0.25);
  box-shadow: inset 0 0 0 2px var(--k);
  opacity: 0;
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-btn::after { box-shadow: inset 0 0 0 2px var(--o); }
.stf-btn:focus-visible::after { opacity: 1; }
.stf-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: clamp(16px, 1.8cqi, 24px) 0;
  font-size: clamp(19px, 1.9cqi, 30px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.stf-btn:active .stf-plus { scale: 0.88; }
.stf-row--inv {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--stf-gutter) * -1);
  right: calc(var(--stf-gutter) * -1);
  padding-left: var(--stf-gutter);
  padding-right: var(--stf-gutter);
  color: var(--o);
  clip-path: inset(0 100% 0 0);
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-row--inv { clip-path: inset(0 0 0 0); transition: clip-path var(--stf-flood-in) var(--stf-ease-flood); }
.stf-item[data-state="closing"] .stf-row--inv { clip-path: inset(0 0 0 100%); transition: clip-path var(--stf-flood-out) var(--stf-ease-flood); }
.stf-row--inv .stf-mark { background: var(--o); color: var(--k); }

.stf-label { display: block; transition: transform 240ms var(--stf-ease-out); }
.stf-snippet { display: block; margin-top: 8px; font-size: clamp(15px, 1.15cqi, 17px); font-weight: 500; line-height: 1.4; letter-spacing: -0.005em; opacity: 0.9; }
.stf-cell {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(42px, 3.6cqi, 52px);
  height: clamp(42px, 3.6cqi, 52px);
}
.stf-cell::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--k);
  clip-path: inset(0 100% 0 0);
  transition: clip-path 220ms var(--stf-ease-out);
}
.stf-row--inv .stf-cell::before { display: none; }
.stf-plus {
  position: relative;
  display: block;
  overflow: visible;
  width: clamp(20px, 2cqi, 28px);
  height: clamp(20px, 2cqi, 28px);
  transition: transform 280ms var(--stf-ease-out), scale 120ms ease, color 160ms ease;
}
.stf-item[data-state="open"] .stf-plus { transform: rotate(135deg); transition-duration: var(--stf-flood-in); }
@media (hover: hover) and (pointer: fine) {
  .stf-btn:hover .stf-label { transform: translateX(0.3em); }
  .stf-item[data-state="closed"] .stf-btn:hover .stf-cell::before { clip-path: inset(0 0 0 0); }
  .stf-item[data-state="closed"] .stf-btn:hover .stf-plus { color: var(--o); }
}
.stf-mark { background: var(--k); color: var(--o); border-radius: 0; }

.stf-panel {
  position: relative;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 240ms var(--stf-ease-out);
}
.stf-item[data-state="open"] .stf-panel { grid-template-rows: 1fr; transition: grid-template-rows 360ms var(--stf-ease-out); }
.stf-panel-in { overflow: hidden; min-height: 0; }
.stf-item[data-state="closed"] .stf-panel-in { visibility: hidden; }
.stf-answer {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  padding: 0 0 clamp(24px, 2.6cqi, 36px);
  color: var(--o);
}
.stf-text {
  max-width: 60ch;
  font-size: clamp(16px, 1.3cqi, 19px);
  line-height: 1.55;
  font-weight: 500;
  letter-spacing: -0.005em;
}
.stf-text p { margin: 0 0 0.8em; text-wrap: pretty; }
.stf-text p:last-child { margin-bottom: 0; }
.stf-text a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.stf-text .stf-mark { background: var(--o); color: var(--k); }
.stf-tools { display: flex; align-items: flex-start; gap: 16px; font-size: 14px; font-weight: 600; order: 1; }
.stf-tag { padding: 3px 10px; border: 1.5px solid var(--o); border-radius: 999px; font-size: 13px; }
.stf-copy {
  appearance: none;
  border: 0;
  background: none;
  padding: 9px 0;
  margin-top: -5px;
  color: var(--o);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.stf-copy:focus-visible { outline: 2px solid var(--o); outline-offset: 3px; }
@container (min-width: 760px) {
  .stf-answer { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); column-gap: 48px; row-gap: 20px; }
  .stf-text,
  .stf-tools { grid-column: 2; }
}

.stf-empty { padding: clamp(28px, 4cqi, 56px) 0; border-top: var(--stf-rule) solid var(--k); }
.stf-reset { color: var(--k); font-size: 16px; font-weight: 600; }
.stf-reset:focus-visible { outline-color: var(--k); }
.stf-empty p { margin: 0 0 14px; font-size: clamp(20px, 2.15cqi, 34px); font-weight: 700; letter-spacing: -0.025em; line-height: 1.15; }

.stf-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 32px;
  margin-top: clamp(36px, 5cqi, 64px);
}
.stf-contact p { margin: 0; font-size: clamp(22px, 2.4cqi, 36px); font-weight: 700; letter-spacing: -0.03em; line-height: 1.08; color: #09090b; }
.stf-cta {
  position: relative;
  display: inline-flex;
  min-height: 52px;
  border: 1.5px solid var(--k);
  border-radius: 999px;
  overflow: hidden;
  color: var(--k);
  text-decoration: none;
  font-size: clamp(16px, 1.3cqi, 18px);
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: transform 140ms ease;
}
.stf-cta > span { display: inline-flex; align-items: center; gap: 12px; padding: 0 26px; }
.stf-cta > span + span {
  position: absolute;
  inset: 0;
  background: var(--k);
  color: var(--o);
  clip-path: inset(0 100% 0 0);
  transition: clip-path 360ms var(--stf-ease-flood);
}
.stf-cta svg { width: 18px; height: 18px; transition: transform 360ms var(--stf-ease-out); }
.stf-cta:hover > span + span,
.stf-cta:focus-visible > span + span { clip-path: inset(0 0 0 0); }
.stf-cta:hover svg,
.stf-cta:focus-visible svg { transform: translateX(4px); }
.stf-cta:active { transform: scale(0.98); }
.stf-cta:focus-visible { outline: 2px solid var(--k); outline-offset: 3px; }

.stf-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

@media (prefers-reduced-motion: reduce) {
  .stf-ch,
  .stf[data-intro="pending"] .stf-ch { transform: translateY(calc(var(--stf-cut) * var(--stf-cut-k))); transition: none; }
  .stf-ticker-track { animation: none; }
  .stf-ticker-toggle { display: none; }
  .stf-fill,
  .stf-row--inv,
  .stf-panel,
  .stf-plus,
  .stf-label,
  .stf-cell::before,
  .stf-cta > span + span,
  .stf-cta svg,
  .stf-item[data-state] .stf-fill,
  .stf-item[data-state] .stf-row--inv,
  .stf-item[data-state] .stf-panel { transition: none !important; }
  .stf-btn:hover .stf-label { transform: none !important; }
  .stf-title[data-slit="true"]:hover .stf-ch { transition: none !important; }
}
`;function Q(e){let t=(0,R.c)(182),{items:r,eyebrow:i,headline:a,slit:o,intro:s,preset:c,palette:l,darkPalette:u,theme:d,type:f,defaultOpen:p,open:m,idPrefix:h,search:g,searchLabel:_,categories:v,ticker:y,contact:b,copyLinks:x,syncHash:S,minHeight:C,displayFont:w,textFont:T,onOpenChange:E,ariaLabel:D,className:O,style:k}=e,A;t[0]===r?A=t[1]:(A=r===void 0?[]:r,t[0]=r,t[1]=A);let j=A,M=a===void 0?`Partnership FAQs.`:a,ee=o===void 0?.36:o,te=c===void 0?`artlysoft`:c,ne=d===void 0?`light`:d,re=f===void 0?`single`:f,N=p===void 0?0:p,P=h===void 0?``:h,F=g===void 0||g,ie=_===void 0?`Search the answers`:_,L;t[2]===b?L=t[3]:(L=b===void 0?{prompt:`Still have a question?`,label:`Let's Partner Together`,href:`/contact/business-contact`}:b,t[2]=b,t[3]=L);let B=L,V=x===void 0||x,H=S!==void 0&&S,U=C===void 0?0:C,W=w===void 0?`inherit`:w,ae=T===void 0?`inherit`:T,oe=I.useId(),se;if(t[4]!==oe){let e;t[6]===Symbol.for(`react.memo_cache_sentinel`)?(e=/[^a-zA-Z0-9_-]/g,t[6]=e):e=t[6],se=oe.replace(e,``),t[4]=oe,t[5]=se}else se=t[5];let G=se,ce=I.useRef(null),le;t[7]===Symbol.for(`react.memo_cache_sentinel`)?(le=[],t[7]=le):le=t[7];let ue=I.useRef(le),de;t[8]===Symbol.for(`react.memo_cache_sentinel`)?(de={},t[8]=de):de=t[8];let K=I.useRef(de),q=re===`single`,fe;if(t[9]!==P||t[10]!==j){let e;t[12]===P?e=t[13]:(e=e=>P+e,t[12]=P,t[13]=e),fe=Se(j.map(Ye),j.map(Je)).map(e),t[9]=P,t[10]=j,t[11]=fe}else fe=t[11];let J=fe,pe;t[14]===j?pe=t[15]:(pe=j.map(qe),t[14]=j,t[15]=pe);let Y=pe,me;if(t[16]!==Y||t[17]!==j){let e;t[19]===Y?e=t[20]:(e=(e,t)=>`${e.question} ${Y[t]}`,t[19]=Y,t[20]=e),me=j.map(e),t[16]=Y,t[17]=j,t[18]=me}else me=t[18];let X=me,he;t[21]!==N||t[22]!==P||t[23]!==J||t[24]!==q?(he=()=>De(N,J,q,P),t[21]=N,t[22]=P,t[23]=J,t[24]=q,t[25]=he):he=t[25];let[ge,_e]=I.useState(he),Z=m??ge,ve=I.useRef(Z),ye=I.useRef(m!==void 0),xe=I.useRef(E),Ce,Te;t[26]!==E||t[27]!==Z||t[28]!==m?(Ce=()=>{ve.current=Z,ye.current=m!==void 0,xe.current=E},Te=[Z,m,E],t[26]=E,t[27]=Z,t[28]=m,t[29]=Ce,t[30]=Te):(Ce=t[29],Te=t[30]),I.useEffect(Ce,Te);let ke;t[31]===Symbol.for(`react.memo_cache_sentinel`)?(ke=e=>{ye.current||_e(e),xe.current?.(e)},t[31]=ke):ke=t[31];let Ae=ke,je;t[32]===Symbol.for(`react.memo_cache_sentinel`)?(je=[],t[32]=je):je=t[32];let[Pe,Ie]=I.useState(je),[Q,Xe]=I.useState(``),[$,Ze]=I.useState(null),[Qe,$e]=I.useState(null),[et,tt]=I.useState(!1),[nt,rt]=I.useState(`pending`),it=Ke,at,ot;t[33]===Symbol.for(`react.memo_cache_sentinel`)?(at=()=>{let e=ce.current;if(!e||it()||typeof IntersectionObserver>`u`){rt(`done`);return}let t=new IntersectionObserver(e=>{e.some(Ge)&&(requestAnimationFrame(()=>rt(`done`)),t.disconnect())},{threshold:.12});t.observe(e);let n=window.setTimeout(()=>rt(`done`),2e3);return()=>{t.disconnect(),window.clearTimeout(n)}},ot=[it],t[33]=at,t[34]=ot):(at=t[33],ot=t[34]),I.useEffect(at,ot);let st,ct;t[35]!==J||t[36]!==q?(st=()=>{let e=()=>{let e=decodeURIComponent(window.location.hash.replace(/^#/,``));if(!e||!J.includes(e))return;let t=ve.current;t.includes(e)||Ae(q?[e]:[...t,e]);let n=J.indexOf(e);window.setTimeout(()=>ue.current[n]?.scrollIntoView({block:`center`,behavior:it()?`auto`:`smooth`}),60)};return e(),window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},ct=[J,q,it,Ae],t[35]=J,t[36]=q,t[37]=st,t[38]=ct):(st=t[37],ct=t[38]),I.useEffect(st,ct);let lt,ut;t[39]===Symbol.for(`react.memo_cache_sentinel`)?(lt=()=>{let e=K.current;return()=>Object.values(e).forEach(We)},ut=[],t[39]=lt,t[40]=ut):(lt=t[39],ut=t[40]),I.useEffect(lt,ut);let dt;t[41]===Symbol.for(`react.memo_cache_sentinel`)?(dt=e=>{if(e.length&&!it()){Ie(t=>[...t.filter(t=>!e.includes(t)),...e]);for(let t of e)window.clearTimeout(K.current[t]),K.current[t]=window.setTimeout(()=>{Ie(e=>e.filter(e=>e!==t))},300)}},t[41]=dt):dt=t[41];let ft=dt,pt=I.useRef(Z),mt;t[42]===Z?mt=t[43]:(mt=Z.join(`|`),t[42]=Z,t[43]=mt);let ht=mt,gt,_t;t[44]===ht?(gt=t[45],_t=t[46]):(gt=()=>{let e=pt.current,t=ht?ht.split(`|`):[];pt.current=t;let n=t.filter(t=>!e.includes(t));if(n.length){for(let e of n)window.clearTimeout(K.current[e]);Ie(e=>e.filter(e=>!n.includes(e)))}ft(e.filter(e=>!t.includes(e)))},_t=[ht,ft],t[44]=ht,t[45]=gt,t[46]=_t),Ne(gt,_t);let vt;t[47]!==Z||t[48]!==q||t[49]!==H?(vt=e=>{let t=Z.includes(e);if(Ae(t?Z.filter(t=>t!==e):q?[e]:[...Z,e]),H&&window.history!==void 0){let n=decodeURIComponent(window.location.hash.replace(/^#/,``))===e;(!t||n)&&window.history.replaceState(window.history.state,``,window.location.pathname+window.location.search+(t?``:`#${e}`))}},t[47]=Z,t[48]=q,t[49]=H,t[50]=vt):vt=t[50];let yt=vt,bt;t[51]===Symbol.for(`react.memo_cache_sentinel`)?(bt=async e=>{let t=window.location.origin+window.location.pathname+window.location.search+`#${e}`;try{await navigator.clipboard.writeText(t)}catch{let e=document.createElement(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select();try{document.execCommand(`copy`)}catch{}e.remove()}$e(e),window.clearTimeout(K.current.__copy),K.current.__copy=window.setTimeout(()=>$e(null),1800)},t[51]=bt):bt=t[51];let xt=bt,St;t[52]!==j||t[53]!==Q||t[54]!==X?(St={},j.forEach((e,t)=>{e.category&&we(X[t],Q)&&(St[e.category]=(St[e.category]||0)+1)}),t[52]=j,t[53]=Q,t[54]=X,t[55]=St):St=t[55];let Ct=St,wt;if(t[56]!==Q||t[57]!==X){let e;t[59]===Q?e=t[60]:(e=e=>we(e,Q),t[59]=Q,t[60]=e),wt=X.filter(e),t[56]=Q,t[57]=X,t[58]=wt}else wt=t[58];let Tt=wt.length,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt;if(t[61]!==Tt||t[62]!==Y||t[63]!==D||t[64]!==v||t[65]!==$||t[66]!==O||t[67]!==Pe||t[68]!==B||t[69]!==Qe||t[70]!==V||t[71]!==Ct||t[72]!==u||t[73]!==W||t[74]!==i||t[75]!==M||t[76]!==J||t[77]!==s||t[78]!==nt||t[79]!==j||t[80]!==U||t[81]!==Z||t[82]!==l||t[83]!==te||t[84]!==Q||t[85]!==F||t[86]!==ie||t[87]!==ee||t[88]!==k||t[89]!==ae||t[90]!==X||t[91]!==ne||t[92]!==y||t[93]!==et||t[94]!==yt||t[95]!==G){let e;t[112]===J?e=t[113]:(e=(e,t)=>({it:e,i:t,id:J[t]}),t[112]=J,t[113]=e);let n;t[114]!==$||t[115]!==Q||t[116]!==X?(n=e=>{let{it:t,i:n}=e;return(!$||t.category===$)&&we(X[n],Q)},t[114]=$,t[115]=Q,t[116]=X,t[117]=n):n=t[117];let r=j.map(e).filter(n),a=(e,t)=>{let n=Oe(e.key,t,r.length);n<0||(e.preventDefault(),ue.current[r[n].i]?.focus())},o=be[te]??be.artlysoft,c,d,f,p;t[118]!==o.dark||t[119]!==o.light||t[120]!==u||t[121]!==l?(d={...o.light,...l},c={...o.dark,...u},f=l?.onInk??(l?.ink||l?.paper?Me(d.ink,d.paper):d.onInk),p=u?.onInk??(u?.ink||u?.paper?Me(c.ink,c.paper):c.onInk),t[118]=o.dark,t[119]=o.light,t[120]=u,t[121]=l,t[122]=c,t[123]=d,t[124]=f,t[125]=p):(c=t[122],d=t[123],f=t[124],p=t[125]);let m=p,h=Math.min(.5,Math.max(0,ee)),g;t[126]===h?g=t[127]:(g=h>0?`calc(${(h*.72).toFixed(3)}em + 0.05em)`:`0px`,t[126]=h,t[127]=g);let _=typeof U==`number`?`${U}px`:U,b;t[128]!==c.ink||t[129]!==c.paper||t[130]!==W||t[131]!==d.ink||t[132]!==d.paper||t[133]!==m||t[134]!==f||t[135]!==k||t[136]!==g||t[137]!==_||t[138]!==ae?(b={"--stf-cut":g,"--stf-paper-l":d.paper,"--stf-ink-l":d.ink,"--stf-on-l":f,"--stf-paper-d":c.paper,"--stf-ink-d":c.ink,"--stf-on-d":m,"--stf-display-font":W,"--stf-text-font":ae,minHeight:_,...k},t[128]=c.ink,t[129]=c.paper,t[130]=W,t[131]=d.ink,t[132]=d.paper,t[133]=m,t[134]=f,t[135]=k,t[136]=g,t[137]=_,t[138]=ae,t[139]=b):b=t[139];let x=b,S=M.split(`
`).join(` `),C=Q.trim()!==``||$!==null,w;t[140]===B?w=t[141]:(w=B?.href&&B.href.startsWith(`/`),t[140]=B,t[141]=w),Et=!!w,Pt=ce,Ft=`stf${O?` ${O}`:``}`,It=ne,Lt=nt,Rt=D??(M?void 0:`Frequently asked questions`),zt=!D&&M?`${G}-h`:void 0,Bt=x,t[142]===Symbol.for(`react.memo_cache_sentinel`)?(Vt=(0,z.jsx)(`style`,{children:Ve}),t[142]=Vt):Vt=t[142],Dt=`stf-wrap`,t[143]===i?Ot=t[144]:(Ot=i?(0,z.jsx)(`span`,{className:`stf-eyebrow`,children:i}):null,t[143]=i,t[144]=Ot),t[145]!==h||t[146]!==M||t[147]!==G?(kt=M?(0,z.jsx)(Be,{text:M,id:`${G}-h`,slit:h>0}):null,t[145]=h,t[146]=M,t[147]=G,t[148]=kt):kt=t[148],t[149]!==y||t[150]!==et?(At=y&&y.length?(0,z.jsxs)(`div`,{className:`stf-ticker`,"data-paused":et?`true`:`false`,children:[(0,z.jsx)(`p`,{className:`stf-sr`,children:y.join(`. `)}),(0,z.jsx)(`div`,{className:`stf-ticker-mask`,"aria-hidden":`true`,children:(0,z.jsx)(`div`,{className:`stf-ticker-track`,children:[0,1].map(e=>(0,z.jsx)(`div`,{className:`stf-ticker-run`,children:[...y,...y].map(Ue)},e))})}),(0,z.jsx)(`button`,{type:`button`,className:`stf-ticker-toggle`,"aria-label":et?`Play the moving line`:`Pause the moving line`,"aria-pressed":et,onClick:()=>tt(He),children:et?(0,z.jsx)(`svg`,{viewBox:`0 0 14 14`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:`M3.5 2v10l8.5-5z`,fill:`currentColor`})}):(0,z.jsx)(`svg`,{viewBox:`0 0 14 14`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:`M3 2h3v10H3zM8 2h3v10H8z`,fill:`currentColor`})})})]}):null,t[149]=y,t[150]=et,t[151]=At):At=t[151],jt=s||F?(0,z.jsxs)(`div`,{className:`stf-meta`,children:[s?(0,z.jsx)(`p`,{className:`stf-intro`,children:s}):(0,z.jsx)(`span`,{}),F?(0,z.jsxs)(`div`,{className:`stf-search`,role:`search`,children:[(0,z.jsx)(`label`,{htmlFor:`${G}-q`,children:ie}),(0,z.jsxs)(`div`,{className:`stf-field`,children:[(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,"aria-hidden":`true`,children:[(0,z.jsx)(`circle`,{cx:`8.5`,cy:`8.5`,r:`6`,stroke:`currentColor`,strokeWidth:`1.6`}),(0,z.jsx)(`path`,{d:`m13 13 5 5`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})]}),(0,z.jsx)(`input`,{id:`${G}-q`,type:`search`,autoComplete:`off`,spellCheck:!1,value:Q,placeholder:`Try “${ze(j)}”`,onChange:e=>Xe(e.target.value),onKeyDown:e=>{e.key===`Escape`&&Q&&(e.preventDefault(),Xe(``)),e.key===`ArrowDown`&&r.length&&(e.preventDefault(),ue.current[r[0].i]?.focus())}}),Q?(0,z.jsx)(`button`,{type:`button`,className:`stf-clear`,onClick:()=>Xe(``),children:`Clear`}):null]}),(0,z.jsx)(`div`,{className:`stf-count`,"aria-live":`polite`,children:C?`${r.length} of ${j.length} questions`:``})]}):null]}):null,t[152]!==Tt||t[153]!==v||t[154]!==$||t[155]!==Ct?(Mt=v&&v.length?(0,z.jsxs)(`ul`,{className:`stf-chips`,"aria-label":`Filter by topic`,children:[(0,z.jsx)(`li`,{children:(0,z.jsxs)(`button`,{type:`button`,className:`stf-chip`,"aria-pressed":$===null,onClick:()=>Ze(null),children:[`All `,(0,z.jsx)(`small`,{children:Tt})]})}),v.map(e=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(`button`,{type:`button`,className:`stf-chip`,"aria-pressed":$===e,onClick:()=>Ze($===e?null:e),children:[e,` `,(0,z.jsx)(`small`,{children:Ct[e]||0})]})},e))]}):null,t[152]=Tt,t[153]=v,t[154]=$,t[155]=Ct,t[156]=Mt):Mt=t[156],Nt=r.length?(0,z.jsx)(`ul`,{className:`stf-list`,"aria-label":S?void 0:`Questions`,children:r.map((e,t)=>{let{it:n,i:r,id:i}=e,o=Z.includes(i),s=o?`open`:Pe.includes(i)?`closing`:`closed`,c=`${G}-b-${r}`,l=`${G}-p-${r}`,u=Q.trim()&&!o?Ee(Y[r],Q):``,d=e=>(0,z.jsxs)(`span`,{className:`stf-row${e?` stf-row--inv`:``}`,"aria-hidden":e?`true`:void 0,children:[(0,z.jsxs)(`span`,{className:`stf-label`,children:[(0,z.jsx)(Fe,{text:n.question,query:Q}),u?(0,z.jsx)(`span`,{className:`stf-snippet`,children:(0,z.jsx)(Fe,{text:u,query:Q})}):null]}),(0,z.jsx)(Le,{})]});return(0,z.jsxs)(`li`,{id:i,className:`stf-item`,"data-state":s,children:[(0,z.jsx)(`span`,{className:`stf-fill`,"aria-hidden":`true`}),(0,z.jsx)(`h3`,{className:`stf-h`,children:(0,z.jsxs)(`button`,{ref:e=>{ue.current[r]=e},id:c,type:`button`,className:`stf-btn`,"aria-expanded":o,"aria-controls":l,onClick:()=>yt(i),onKeyDown:e=>a(e,t),children:[d(!1),d(!0)]})}),(0,z.jsx)(`div`,{className:`stf-panel`,id:l,role:`region`,"aria-labelledby":c,children:(0,z.jsx)(`div`,{className:`stf-panel-in`,children:(0,z.jsxs)(`div`,{className:`stf-answer`,children:[(0,z.jsx)(`div`,{className:`stf-text`,children:typeof n.answer==`string`?(0,z.jsx)(`p`,{children:(0,z.jsx)(Fe,{text:n.answer,query:Q})}):n.answer}),V||n.category?(0,z.jsxs)(`div`,{className:`stf-tools`,children:[n.category?(0,z.jsx)(`span`,{className:`stf-tag`,children:n.category}):null,V?(0,z.jsx)(`button`,{type:`button`,className:`stf-copy`,onClick:()=>xt(i),children:Qe===i?`Link copied`:`Copy link`}):null]}):null]})})})]},i)})}):(0,z.jsxs)(`div`,{className:`stf-empty`,role:`status`,children:[(0,z.jsxs)(`p`,{children:[`Nothing here matches “`,Q.trim()||$,`”.`]}),(0,z.jsx)(`button`,{type:`button`,className:`stf-copy stf-reset`,onClick:()=>{Xe(``),Ze(null)},children:`Show every question`})]}),t[61]=Tt,t[62]=Y,t[63]=D,t[64]=v,t[65]=$,t[66]=O,t[67]=Pe,t[68]=B,t[69]=Qe,t[70]=V,t[71]=Ct,t[72]=u,t[73]=W,t[74]=i,t[75]=M,t[76]=J,t[77]=s,t[78]=nt,t[79]=j,t[80]=U,t[81]=Z,t[82]=l,t[83]=te,t[84]=Q,t[85]=F,t[86]=ie,t[87]=ee,t[88]=k,t[89]=ae,t[90]=X,t[91]=ne,t[92]=y,t[93]=et,t[94]=yt,t[95]=G,t[96]=Et,t[97]=Dt,t[98]=Ot,t[99]=kt,t[100]=At,t[101]=jt,t[102]=Mt,t[103]=Nt,t[104]=Pt,t[105]=Ft,t[106]=It,t[107]=Lt,t[108]=Rt,t[109]=zt,t[110]=Bt,t[111]=Vt}else Et=t[96],Dt=t[97],Ot=t[98],kt=t[99],At=t[100],jt=t[101],Mt=t[102],Nt=t[103],Pt=t[104],Ft=t[105],It=t[106],Lt=t[107],Rt=t[108],zt=t[109],Bt=t[110],Vt=t[111];let Ht;t[157]!==B||t[158]!==Et?(Ht=B?(0,z.jsxs)(`div`,{className:`stf-contact`,children:[(0,z.jsx)(`p`,{children:B.prompt}),Et?(0,z.jsxs)(n,{className:`stf-cta`,to:B.href,children:[(0,z.jsxs)(`span`,{children:[B.label,` `,(0,z.jsx)(Re,{})]}),(0,z.jsxs)(`span`,{"aria-hidden":`true`,children:[B.label,` `,(0,z.jsx)(Re,{})]})]}):(0,z.jsxs)(`a`,{className:`stf-cta`,href:B.href,children:[(0,z.jsxs)(`span`,{children:[B.label,` `,(0,z.jsx)(Re,{})]}),(0,z.jsxs)(`span`,{"aria-hidden":`true`,children:[B.label,` `,(0,z.jsx)(Re,{})]})]})]}):null,t[157]=B,t[158]=Et,t[159]=Ht):Ht=t[159];let Ut=Qe?`Link copied`:``,Wt;t[160]===Ut?Wt=t[161]:(Wt=(0,z.jsx)(`span`,{className:`stf-sr`,"aria-live":`polite`,children:Ut}),t[160]=Ut,t[161]=Wt);let Gt;t[162]!==Dt||t[163]!==Ot||t[164]!==kt||t[165]!==At||t[166]!==jt||t[167]!==Mt||t[168]!==Nt||t[169]!==Ht||t[170]!==Wt?(Gt=(0,z.jsxs)(`div`,{className:Dt,children:[Ot,kt,At,jt,Mt,Nt,Ht,Wt]}),t[162]=Dt,t[163]=Ot,t[164]=kt,t[165]=At,t[166]=jt,t[167]=Mt,t[168]=Nt,t[169]=Ht,t[170]=Wt,t[171]=Gt):Gt=t[171];let Kt;return t[172]!==Pt||t[173]!==Ft||t[174]!==It||t[175]!==Lt||t[176]!==Rt||t[177]!==zt||t[178]!==Bt||t[179]!==Vt||t[180]!==Gt?(Kt=(0,z.jsxs)(`section`,{ref:Pt,className:Ft,"data-theme":It,"data-intro":Lt,"aria-label":Rt,"aria-labelledby":zt,style:Bt,children:[Vt,Gt]}),t[172]=Pt,t[173]=Ft,t[174]=It,t[175]=Lt,t[176]=Rt,t[177]=zt,t[178]=Bt,t[179]=Vt,t[180]=Gt,t[181]=Kt):Kt=t[181],Kt}function He(e){return!e}function Ue(e,t){return(0,z.jsx)(`span`,{children:e},t)}function We(e){return window.clearTimeout(e)}function Ge(e){return e.isIntersecting}function Ke(){return typeof window<`u`&&!!window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function qe(e){return e.answerText??Pe(e.answer)}function Je(e){return e.id}function Ye(e){return e.question}var Xe={eyebrow:`Artlysoft Partnerships`,headlineLead:`Great Partnerships.`,headlineAccent:`Greater Possibilities.`,body:`At Artlysoft, we believe the best innovations are built together. Collaborate with us to accelerate technology development, expand business capabilities and unlock global opportunities.`,ctaLabel:`Let's Partner Together`,ctaHref:`/contact/business-contact`},$=[{id:`technology`,title:`Accelerate Tech`,Icon:h},{id:`capabilities`,title:`Expand Capabilities`,Icon:o},{id:`global`,title:`Global Opportunities`,Icon:s}],Ze={eyebrow:`BETTER TOGETHER`,heading:`Building Beyond Boundaries.`,subheading:`Different strengths. Shared ambitions. One direction.`,paragraphs:[`The Artlysoft Partnership Program is designed to bring organizations together through technology, expertise and shared business opportunities.`,`Whether you are an independent software vendor, a growing startup, an established enterprise or a technology consulting company, we provide flexible collaboration opportunities tailored to your business objectives.`,`Our approach combines software engineering, innovation and strategic collaboration to create sustainable value for our partners and their customers.`]},Qe=[{id:`connect`,eyebrow:`01`,title:`Connect`,description:`Meaningful relationships`,icon:(0,z.jsx)(d,{size:24,strokeWidth:1.75,"aria-hidden":`true`})},{id:`innovate`,eyebrow:`02`,title:`Innovate`,description:`Shared technology expertise`,icon:(0,z.jsx)(w,{size:24,strokeWidth:1.75,"aria-hidden":`true`})},{id:`grow`,eyebrow:`03`,title:`Grow`,description:`Mutual business success`,icon:(0,z.jsx)(O,{size:24,strokeWidth:1.75,"aria-hidden":`true`})}],$e={eyebrow:`EXPLORE OUR PARTNERSHIP MODELS`,heading:`One Vision. Multiple Opportunities.`,description:`Every business is unique, and so is every partnership. Explore our flexible partnership models designed to support different business needs, technology requirements and long-term growth strategies.`},et={eyebrow:`OUR PARTNER ECOSYSTEM`,heading:`Built for Ambitious Businesses.`,description:`We welcome organizations of all sizes that share our passion for technology, innovation and collaborative growth. Our partnership ecosystem is designed to create meaningful opportunities across industries and geographical boundaries.`},tt=[`Independent Software Vendors`,`SaaS & Product Companies`,`Global Enterprises`,`IT Consulting Companies`,`Startups & Entrepreneurs`],nt=[`Digital Agencies`,`Technology Distributors`,`Educational Institutions`,`BPO & KPO Companies`,`Business Consultants`],rt={eyebrow:`THE ARTLYSOFT ADVANTAGE`,heading:`More Than a Partner. An Extension of Your Business.`,description:`We believe successful partnerships go beyond delivering projects. Our focus is on understanding your business, aligning with your objectives and building relationships that generate long-term value.`},it=[{num:`01`,title:`Engineering Expertise`,description:`Access technology professionals with skills across modern software development and digital solutions.`,Icon:D},{num:`02`,title:`Flexible Engagement Models`,description:`Choose collaboration models that align with your project requirements, budget and business strategy.`,Icon:A},{num:`03`,title:`Trust & Confidentiality`,description:`Protect business information, intellectual property and client relationships through appropriate confidentiality agreements.`,Icon:b},{num:`04`,title:`Transparent Communication`,description:`Maintain clear communication, defined responsibilities and collaborative project management.`,Icon:te},{num:`05`,title:`Global Business Perspective`,description:`Explore collaboration opportunities across international markets and diverse industries.`,Icon:s},{num:`06`,title:`Scalable Collaboration`,description:`Expand technical resources and development capabilities as your business requirements evolve.`,Icon:O},{num:`07`,title:`Innovation-Driven Approach`,description:`Leverage modern technologies and creative problem-solving to address evolving business challenges.`,Icon:l},{num:`08`,title:`Long-Term Mutual Growth`,description:`Build sustainable partnerships focused on shared success rather than short-term transactions.`,Icon:d}],at={eyebrow:`CONNECTING ACROSS BORDERS`,heading:`Global Vision. Collaborative Growth.`,description:`Innovation knows no geographical boundaries. Artlysoft welcomes partnerships with businesses across the world, creating opportunities for cross-border collaboration, technology exchange and sustainable business expansion.`},ot=[{id:`blr-sin`,targetId:`sin`,region:`SIN · Singapore`,city:`Singapore`,location:[1.3521,103.8198]},{id:`blr-dxb`,targetId:`dxb`,region:`DXB · Dubai`,city:`Dubai`,location:[25.2048,55.2708]},{id:`blr-hnd`,targetId:`hnd`,region:`TYO · Tokyo`,city:`Tokyo`,location:[35.6762,139.6503]},{id:`blr-syd`,targetId:`syd`,region:`SYD · Sydney`,city:`Sydney`,location:[-33.8688,151.2093]},{id:`blr-lon`,targetId:`lon`,region:`LON · London`,city:`London`,location:[51.5072,-.1276]},{id:`blr-fra`,targetId:`fra`,region:`FRA · Frankfurt`,city:`Frankfurt`,location:[50.1109,8.6821]},{id:`blr-nyc`,targetId:`nyc`,region:`NYC · New York`,city:`New York`,location:[40.7128,-74.006]},{id:`blr-sfo`,targetId:`sfo`,region:`SFO · San Francisco`,city:`San Francisco`,location:[37.7749,-122.4194]},{id:`blr-gru`,targetId:`gru`,region:`GRU · Sao Paulo`,city:`Sao Paulo`,location:[-23.5505,-46.6333]}],st={eyebrow:`SIMPLE STEPS. STRONG RELATIONSHIPS.`,heading:`From First Conversation to Shared Success.`,description:`Starting a partnership with Artlysoft is simple. Our collaboration process is designed to ensure clarity, alignment and mutual understanding from the beginning.`},ct=[{step:`STEP 01`,number:`01`,title:`Connect`,description:`Reach out to our team and introduce your business, capabilities and partnership interests.`,Icon:m,tint:`linear-gradient(155deg, rgba(239, 246, 255, 0.94) 0%, rgba(219, 234, 254, 0.72) 100%)`,highlights:[`Initial Introduction`,`Capability Overview`,`Mutual Fit`]},{step:`STEP 02`,number:`02`,title:`Discover`,description:`Discuss business objectives, technical requirements and potential collaboration opportunities.`,Icon:u,tint:`linear-gradient(155deg, rgba(238, 242, 255, 0.94) 0%, rgba(224, 231, 255, 0.72) 100%)`,highlights:[`Business Goals`,`Technical Scope`,`Joint Opportunities`]},{step:`STEP 03`,number:`03`,title:`Align`,description:`Define the partnership scope, engagement model, responsibilities and commercial terms.`,Icon:p,tint:`linear-gradient(155deg, rgba(236, 254, 255, 0.94) 0%, rgba(207, 250, 254, 0.72) 100%)`,highlights:[`Engagement Model`,`Clear Roles`,`Commercial Terms`]},{step:`STEP 04`,number:`04`,title:`Collaborate`,description:`Initiate the agreed partnership activities and work together towards common objectives.`,Icon:d,tint:`linear-gradient(155deg, rgba(240, 249, 255, 0.94) 0%, rgba(224, 242, 254, 0.72) 100%)`,highlights:[`Active Delivery`,`Shared Milestones`,`Open Communication`]},{step:`STEP 05`,number:`05`,title:`Grow`,description:`Strengthen the relationship through continuous improvement and new business opportunities.`,Icon:O,tint:`linear-gradient(155deg, rgba(245, 243, 255, 0.94) 0%, rgba(237, 233, 254, 0.72) 100%)`,highlights:[`Continuous Value`,`Market Expansion`,`Long-Term Success`]}],lt={eyebrow:`EVERYTHING YOU NEED TO KNOW`,headline:`Partnership
FAQs.`,intro:`Find answers to common questions about collaborating with Artlysoft.`},ut=[{question:`Who can become an Artlysoft partner?`,category:`Eligibility`,answer:`Independent software vendors, SaaS and product companies, global enterprises, IT consulting firms, startups, digital agencies, technology distributors, educational institutions, BPO/KPO organizations, and business consultants can partner with Artlysoft.`},{question:`Is there a partnership registration fee?`,category:`Commercial`,answer:`No. There is no registration fee to apply or explore collaboration with Artlysoft. Partnership models and commercial terms are tailored to the agreed scope and business objectives.`},{question:`Can international companies partner with Artlysoft?`,category:`Global`,answer:`Yes. We welcome enquiries from businesses across international markets and explore collaboration based on mutual requirements and capabilities.`},{question:`Do you provide dedicated development teams?`,category:`Collaboration`,answer:`Yes. Through our IT Outsourcing & Subcontracting and Software Development Partnership models, we provide dedicated engineers and cross-functional teams aligned with your delivery roadmap.`},{question:`Do you support white-label development?`,category:`Collaboration`,answer:`Yes. With our White-Label Partnership model, Artlysoft handles software engineering and technical execution behind the scenes so you can deliver solutions under your own brand.`},{question:`Can we collaborate on a revenue-sharing basis?`,category:`Commercial`,answer:`Yes. Depending on the partnership model, joint go-to-market scope, and long-term business goals, we are open to discussing flexible commercial structures including revenue-sharing arrangements.`},{question:`How do you protect confidential information?`,category:`Trust & IP`,answer:`We safeguard business information, intellectual property, source code, and client relationships through mutual confidentiality agreements (NDAs), clearly defined roles, and strict access controls.`},{question:`Can we become a TalentOS product partner?`,category:`Products`,answer:`Yes. Our Product & Institutional Partnership model enables educational institutions, technology distributors, and ecosystem partners to collaborate on TalentOS implementation, adoption, and distribution.`},{question:`How do I start a partnership?`,category:`Onboarding`,answer:`Reach out through our Business Contact page to introduce your organization and partnership goals. Our team will arrange an introductory conversation to explore fit, define scope, and begin collaborating.`}],dt=[[{num:`01`,title:`ISV & SaaS Partnership`,description:`Partner with Artlysoft to accelerate software product development, enhance existing platforms, build new features and scale your engineering capabilities. We collaborate with independent software vendors and SaaS companies across the product development lifecycle.`,tags:`Product engineering • SaaS development • API integrations`,tone:`grid`,Icon:v,animationNum:2},{num:`02`,title:`Software Development Partnership`,description:`Collaborate with our development team to design, build and deliver innovative digital solutions. From concept to implementation, we help businesses transform ideas into scalable software applications.`,tags:`Web applications • Mobile applications • Enterprise software`,tone:`blue`,Icon:D,animationNum:3},{num:`03`,title:`IT Outsourcing & Subcontracting`,description:`Expand your technical capabilities with flexible development resources and dedicated engineering teams. We support IT companies and consulting organizations in delivering projects efficiently while maintaining their client relationships.`,tags:`Dedicated teams • Offshore development • Project outsourcing`,tone:`dark`,Icon:_,animationNum:4}],[{num:`04`,title:`Technology & Innovation Partnership`,description:`Combine technology expertise to develop intelligent, scalable and future-ready solutions. Collaborate with us across emerging technologies, cloud infrastructure and digital transformation initiatives.`,tags:`Artificial intelligence • Cloud • DevOps • Automation`,tone:`dark`,featured:!0,Icon:h,animationNum:5},{num:`05`,title:`White-Label Partnership`,description:`Deliver technology solutions under your own brand while Artlysoft provides the engineering and development support behind the scenes. Focus on your customers while we support technical execution.`,tags:`Confidential delivery • Branded solutions • Development support`,tone:`grid`,featured:!0,Icon:b,animationNum:6}],[{num:`06`,title:`Strategic Business Alliance`,description:`Build long-term business relationships through joint opportunities, market expansion, co-development and strategic collaboration. Together, we explore new markets and create mutually beneficial business models.`,tags:`Joint ventures • Business expansion • Co-development`,tone:`blue`,Icon:d,animationNum:7},{num:`07`,title:`Referral & Channel Partnership`,description:`Connect businesses with suitable Artlysoft technology solutions and services. Collaborate through qualified business referrals, sales opportunities and mutually agreed commercial arrangements.`,tags:`Lead referrals • Channel sales • Business development`,tone:`dark`,Icon:re,animationNum:8},{num:`08`,title:`Product & Institutional Partnership`,description:`Collaborate with Artlysoft on product implementation, distribution and technology adoption. Explore opportunities involving TalentOS and digital transformation solutions for educational institutions.`,tags:`TalentOS • Education technology • Product distribution`,tone:`grid`,Icon:f,animationNum:9}]],ft={visible:e=>({y:0,opacity:1,filter:`blur(0px)`,transition:{delay:e*.1,duration:.5,ease:[.22,1,.36,1]}}),hidden:{filter:`blur(10px)`,y:-18,opacity:0}};function pt(e){let t=(0,R.c)(28),{model:n,timelineRef:r}=e,i=n.Icon,a=`artly-popp-card is-${n.tone} ${n.featured?`is-featured`:``}`,o;t[0]===n.tone?o=t[1]:(o=n.tone===`grid`&&(0,z.jsx)(`div`,{className:`artly-popp-card-grid-bg`,"aria-hidden":`true`}),t[0]=n.tone,t[1]=o);let s;t[2]===n.num?s=t[3]:(s=(0,z.jsx)(`span`,{className:`artly-popp-card-num`,children:n.num}),t[2]=n.num,t[3]=s);let c;t[4]===i?c=t[5]:(c=(0,z.jsx)(`span`,{className:`artly-popp-card-icon`,"aria-hidden":`true`,children:(0,z.jsx)(i,{size:24,strokeWidth:1.75})}),t[4]=i,t[5]=c);let l;t[6]!==s||t[7]!==c?(l=(0,z.jsxs)(`div`,{className:`artly-popp-card-head`,children:[s,c]}),t[6]=s,t[7]=c,t[8]=l):l=t[8];let u;t[9]===n.title?u=t[10]:(u=(0,z.jsx)(`h3`,{className:`artly-popp-card-title`,children:n.title}),t[9]=n.title,t[10]=u);let d;t[11]===n.description?d=t[12]:(d=(0,z.jsx)(`p`,{className:`artly-popp-card-desc`,children:n.description}),t[11]=n.description,t[12]=d);let f;t[13]!==u||t[14]!==d?(f=(0,z.jsxs)(`div`,{className:`artly-popp-card-body`,children:[u,d]}),t[13]=u,t[14]=d,t[15]=f):f=t[15];let p;t[16]===n.tags?p=t[17]:(p=(0,z.jsx)(`p`,{className:`artly-popp-card-tags`,children:n.tags}),t[16]=n.tags,t[17]=p);let m;t[18]!==l||t[19]!==f||t[20]!==p?(m=(0,z.jsxs)(`article`,{className:`artly-popp-card-inner`,children:[l,f,p]}),t[18]=l,t[19]=f,t[20]=p,t[21]=m):m=t[21];let h;return t[22]!==n.animationNum||t[23]!==a||t[24]!==m||t[25]!==o||t[26]!==r?(h=(0,z.jsxs)(H,{animationNum:n.animationNum,customVariants:ft,timelineRef:r,className:a,children:[o,m]}),t[22]=n.animationNum,t[23]=a,t[24]=m,t[25]=o,t[26]=r,t[27]=h):h=t[27],h}function mt(){let e=(0,R.c)(39),t=(0,I.useRef)(null),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r={arrivedCount:0,activeIndex:0},e[0]=r):r=e[0];let[i,a]=(0,I.useState)(r),o;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(o=[],e[1]=o):o=e[1],(0,I.useEffect)(vt,o);let s;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(s={animationDelay:`0.08s`},e[2]=s):s=e[2];let c;e[3]===Symbol.for(`react.memo_cache_sentinel`)?(c=(0,z.jsxs)(`p`,{style:s,className:`artly-whero-rise artly-whero-eyebrow`,children:[(0,z.jsx)(`span`,{"aria-hidden":`true`,className:`artly-whero-dot`}),(0,z.jsx)(`span`,{children:Xe.eyebrow})]}),e[3]=c):c=e[3];let l;e[4]===Symbol.for(`react.memo_cache_sentinel`)?(l={animationDelay:`0.16s`},e[4]=l):l=e[4];let u,f,p;e[5]===Symbol.for(`react.memo_cache_sentinel`)?(u=(0,z.jsxs)(`h1`,{id:`partnerships-hero-title`,style:l,className:`artly-whero-rise artly-phero-h1`,children:[(0,z.jsx)(`span`,{className:`artly-phero-h1-lead`,children:Xe.headlineLead}),(0,z.jsx)(`em`,{className:`artly-phero-h1-accent`,children:Xe.headlineAccent})]}),f=(0,z.jsx)(`p`,{style:{animationDelay:`0.26s`},className:`artly-whero-rise artly-phero-body`,children:Xe.body}),p={animationDelay:`0.34s`},e[5]=u,e[6]=f,e[7]=p):(u=e[5],f=e[6],p=e[7]);let m;e[8]===Symbol.for(`react.memo_cache_sentinel`)?(m=(0,z.jsxs)(`span`,{className:`artly-whero-flip-face`,children:[(0,z.jsx)(d,{className:`artly-whero-btn-icon`,strokeWidth:1.85,"aria-hidden":`true`}),(0,z.jsx)(`span`,{children:Xe.ctaLabel}),(0,z.jsx)(k,{className:`artly-whero-btn-icon`,strokeWidth:1.85,"aria-hidden":`true`})]}),e[8]=m):m=e[8];let h,g;e[9]===Symbol.for(`react.memo_cache_sentinel`)?(g=(0,z.jsx)(`div`,{style:p,className:`artly-whero-rise artly-phero-actions`,children:(0,z.jsx)(n,{to:Xe.ctaHref,className:`artly-whero-flip artly-whero-btn-primary artly-phero-cta`,children:(0,z.jsxs)(`span`,{className:`artly-whero-flip-box`,children:[m,(0,z.jsxs)(`span`,{"aria-hidden":`true`,className:`artly-whero-flip-face is-back`,children:[(0,z.jsx)(d,{className:`artly-whero-btn-icon`,strokeWidth:1.85}),(0,z.jsx)(`span`,{children:Xe.ctaLabel}),(0,z.jsx)(k,{className:`artly-whero-btn-icon`,strokeWidth:1.85})]})]})})}),h={animationDelay:`0.44s`},e[9]=h,e[10]=g):(h=e[9],g=e[10]);let _;e[11]===Symbol.for(`react.memo_cache_sentinel`)?(_=(0,z.jsx)(`section`,{className:`artly-phero-section`,"aria-labelledby":`partnerships-hero-title`,children:(0,z.jsx)(`div`,{className:`artly-phero-container`,children:(0,z.jsxs)(`div`,{className:`artly-phero-copy`,children:[c,u,f,g,(0,z.jsx)(`div`,{style:h,className:`artly-whero-rise artly-phero-pillars`,"aria-label":`Partnership highlights`,children:$.map(_t)})]})})}),e[11]=_):_=e[11];let v;e[12]===Symbol.for(`react.memo_cache_sentinel`)?(v=(0,z.jsxs)(`div`,{className:`artly-pintro-header`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{className:`artly-pintro-eyebrow`,children:Ze.eyebrow}),(0,z.jsx)(`h2`,{id:`partnerships-intro-heading`,className:`artly-pintro-title`,children:Ze.heading}),(0,z.jsx)(`p`,{className:`artly-pintro-subheading`,children:Ze.subheading})]}),e[12]=v):v=e[12];let y;e[13]===Symbol.for(`react.memo_cache_sentinel`)?(y=(0,z.jsxs)(`div`,{className:`artly-pintro-top`,children:[v,(0,z.jsx)(`div`,{className:`artly-pintro-description`,"data-aos":`fade-up`,"data-aos-delay":`80`,children:Ze.paragraphs.map(gt)})]}),e[13]=y):y=e[13];let b;e[14]===Symbol.for(`react.memo_cache_sentinel`)?(b=(0,z.jsx)(`section`,{className:`artly-pintro-section`,"aria-labelledby":`partnerships-intro-heading`,children:(0,z.jsxs)(`div`,{className:`artly-pintro-inner`,children:[y,(0,z.jsx)(`div`,{"data-aos":`fade-up`,"data-aos-delay":`140`,children:(0,z.jsx)(P,{items:Qe,className:`artly-pintro-hover-grid`})})]})}),e[14]=b):b=e[14];let x;e[15]===Symbol.for(`react.memo_cache_sentinel`)?(x=(0,z.jsxs)(`article`,{className:`artly-popp-header`,children:[(0,z.jsx)(H,{as:`span`,className:`artly-popp-eyebrow`,animationNum:0,customVariants:ft,timelineRef:t,children:$e.eyebrow}),(0,z.jsx)(H,{as:`h2`,id:`partnership-opportunities-heading`,className:`artly-popp-title`,animationNum:1,customVariants:ft,timelineRef:t,children:$e.heading}),(0,z.jsx)(H,{as:`p`,className:`artly-popp-subtitle`,animationNum:1.5,customVariants:ft,timelineRef:t,children:$e.description})]}),e[15]=x):x=e[15];let S;e[16]===Symbol.for(`react.memo_cache_sentinel`)?(S=(0,z.jsx)(`div`,{className:`artly-popp-bento`,children:dt.map((e,n)=>(0,z.jsx)(`div`,{className:`artly-popp-col`,children:e.map(e=>(0,z.jsx)(pt,{model:e,timelineRef:t},e.num))},n))}),e[16]=S):S=e[16];let C;e[17]===Symbol.for(`react.memo_cache_sentinel`)?(C=(0,z.jsx)(`section`,{ref:t,className:`artly-popp-section`,"aria-labelledby":`partnership-opportunities-heading`,children:(0,z.jsxs)(`div`,{className:`artly-popp-inner`,children:[x,S,(0,z.jsx)(`div`,{className:`artly-popp-divider-wrap`,"aria-hidden":`true`,children:(0,z.jsxs)(`div`,{className:`artly-popp-divider-line`,children:[(0,z.jsx)(`span`,{className:`artly-popp-divider-node is-left`}),(0,z.jsx)(`span`,{className:`artly-popp-divider-node is-right`})]})})]})}),e[17]=C):C=e[17];let w;e[18]===Symbol.for(`react.memo_cache_sentinel`)?(w=(0,z.jsx)(`div`,{className:`artly-peco-inner`,children:(0,z.jsxs)(`div`,{className:`artly-peco-header`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{className:`artly-peco-eyebrow`,children:et.eyebrow}),(0,z.jsx)(`h2`,{id:`partner-ecosystem-heading`,className:`artly-peco-title`,children:et.heading}),(0,z.jsx)(`p`,{className:`artly-peco-description`,children:et.description})]})}),e[18]=w):w=e[18];let T;e[19]===Symbol.for(`react.memo_cache_sentinel`)?(T=(0,z.jsxs)(`section`,{className:`artly-peco-section`,"aria-labelledby":`partner-ecosystem-heading`,children:[w,(0,z.jsx)(`div`,{className:`artly-peco-stage`,"data-aos":`fade-up`,"data-aos-delay":`100`,children:(0,z.jsx)(oe,{items:tt,secondaryItems:nt,default_velocity:1.5,className:`artly-vscroll-display`,rowTwoClassName:`artly-vscroll-display is-accent`})})]}),e[19]=T):T=e[19];let E,D;e[20]===Symbol.for(`react.memo_cache_sentinel`)?(E=(0,z.jsx)(`div`,{className:`artly-parallax-bg`,style:{backgroundImage:`url(${ie})`},"aria-hidden":`true`}),D=(0,z.jsx)(`div`,{className:`artly-parallax-overlay`,"aria-hidden":`true`}),e[20]=E,e[21]=D):(E=e[20],D=e[21]);let O;e[22]===Symbol.for(`react.memo_cache_sentinel`)?(O=(0,z.jsxs)(`div`,{className:`artly-padv-header`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{className:`artly-padv-eyebrow`,children:rt.eyebrow}),(0,z.jsx)(`h2`,{id:`artlysoft-advantage-heading`,className:`artly-padv-title`,children:rt.heading}),(0,z.jsx)(`p`,{className:`artly-padv-description`,children:rt.description})]}),e[22]=O):O=e[22];let A;e[23]===Symbol.for(`react.memo_cache_sentinel`)?(A=(0,z.jsxs)(`section`,{className:`artly-parallax-section artly-padv-section`,"aria-labelledby":`artlysoft-advantage-heading`,children:[E,D,(0,z.jsxs)(`div`,{className:`artly-padv-inner`,children:[O,(0,z.jsx)(`div`,{className:`artly-padv-fan-wrap`,"data-aos":`fade-up`,"data-aos-delay":`100`,children:(0,z.jsx)(le,{transparent:!0,initialIndex:0,likes:698,items:it.map(ht)})})]})]}),e[23]=A):A=e[23];let j,ee,te;e[24]===Symbol.for(`react.memo_cache_sentinel`)?(j=(0,z.jsx)(`span`,{className:`artly-pglob-eyebrow`,children:at.eyebrow}),ee=(0,z.jsx)(`h2`,{id:`global-partnerships-heading`,className:`artly-pglob-title`,children:at.heading}),te=(0,z.jsx)(`p`,{className:`artly-pglob-description`,children:at.description}),e[24]=j,e[25]=ee,e[26]=te):(j=e[24],ee=e[25],te=e[26]);let ne;e[27]===Symbol.for(`react.memo_cache_sentinel`)?(ne=(0,z.jsxs)(`div`,{className:`artly-pglob-origin-badge`,children:[(0,z.jsx)(M,{size:15,strokeWidth:2,"aria-hidden":`true`}),(0,z.jsx)(`span`,{children:`Origin Hub: Bengaluru, India`})]}),e[27]=ne):ne=e[27];let re;e[28]===i?re=e[29]:(re=ot.map((e,t)=>{let n=t<i.arrivedCount,r=t===i.activeIndex;return(0,z.jsxs)(`span`,{className:`artly-pglob-route-pill ${n?`is-arrived`:``} ${r?`is-current`:``}`,children:[(0,z.jsx)(`span`,{className:`artly-pglob-route-dot`,"aria-hidden":`true`}),(0,z.jsxs)(`span`,{children:[`BLR → `,e.city]})]},e.id)}),e[28]=i,e[29]=re);let N;e[30]===re?N=e[31]:(N=(0,z.jsxs)(`div`,{className:`artly-pglob-copy`,"data-aos":`fade-up`,children:[j,ee,te,(0,z.jsxs)(`div`,{className:`artly-pglob-routes-box`,children:[ne,(0,z.jsx)(`div`,{className:`artly-pglob-route-pills`,"aria-label":`Global partnership routes from Bengaluru`,children:re})]})]}),e[30]=re,e[31]=N);let F;e[32]===Symbol.for(`react.memo_cache_sentinel`)?(F=(0,z.jsx)(`div`,{className:`artly-pglob-visual`,"data-aos":`fade-up`,"data-aos-delay":`120`,children:(0,z.jsx)(ge,{routes:ot,onRouteProgress:a})}),e[32]=F):F=e[32];let L;e[33]===N?L=e[34]:(L=(0,z.jsx)(`section`,{className:`artly-pglob-section`,"aria-labelledby":`global-partnerships-heading`,children:(0,z.jsxs)(`div`,{className:`artly-pglob-inner`,children:[N,F]})}),e[33]=N,e[34]=L);let B;e[35]===Symbol.for(`react.memo_cache_sentinel`)?(B=(0,z.jsx)(`section`,{className:`artly-pproc-section`,"aria-labelledby":`partnership-process-heading`,children:(0,z.jsxs)(`div`,{className:`artly-pproc-inner`,children:[(0,z.jsxs)(`div`,{className:`artly-pproc-header`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{className:`artly-pproc-eyebrow`,children:st.eyebrow}),(0,z.jsx)(`h2`,{id:`partnership-process-heading`,className:`artly-pproc-title`,children:st.heading}),(0,z.jsx)(`p`,{className:`artly-pproc-description`,children:st.description})]}),(0,z.jsx)(ve,{items:ct})]})}),e[35]=B):B=e[35];let V;e[36]===Symbol.for(`react.memo_cache_sentinel`)?(V=(0,z.jsx)(Q,{eyebrow:lt.eyebrow,headline:lt.headline,intro:lt.intro,items:ut,preset:`artlysoft`,theme:`light`,slit:.34,defaultOpen:2,idPrefix:`partner-faq-`,contact:{prompt:`Still have questions about partnering?`,label:`Let's Partner Together`,href:`/contact/business-contact`}}),e[36]=V):V=e[36];let U;return e[37]===L?U=e[38]:(U=(0,z.jsxs)(`main`,{className:`artly-partnerships-main`,children:[_,b,C,T,A,L,B,V]}),e[37]=L,e[38]=U),U}function ht(e){let{num:t,title:n,description:r,Icon:i}=e;return{id:t,note:n,label:`${t} ${n}`,content:(0,z.jsxs)(`article`,{className:`artly-padv-card`,children:[(0,z.jsxs)(`div`,{className:`artly-padv-card-top`,children:[(0,z.jsx)(`span`,{className:`artly-padv-card-num`,children:t}),(0,z.jsx)(`span`,{className:`artly-padv-card-icon`,"aria-hidden":`true`,children:(0,z.jsx)(i,{size:22,strokeWidth:1.8})})]}),(0,z.jsx)(`h3`,{className:`artly-padv-card-title`,children:n}),(0,z.jsx)(`p`,{className:`artly-padv-card-desc`,children:r})]})}}function gt(e){return(0,z.jsx)(`p`,{children:e},e)}function _t(e){let{id:t,title:n,Icon:r}=e;return(0,z.jsxs)(`span`,{className:`artly-phero-pillar-pill`,children:[(0,z.jsx)(r,{size:15,strokeWidth:1.8,"aria-hidden":`true`}),(0,z.jsx)(`span`,{children:n})]},t)}function vt(){let e=0,t=()=>{e=requestAnimationFrame(yt)};return document.documentElement.classList.contains(`is-preloading`)?window.addEventListener(`artly:preloader-reveal`,t,{once:!0}):t(),()=>{cancelAnimationFrame(e),window.removeEventListener(`artly:preloader-reveal`,t)}}function yt(){return L.default.refreshHard()}export{mt as default};
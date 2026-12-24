import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as t,i as n,n as r,t as i}from"./vendor-react-D5Cwrups.js";import{$ as a,M as o,St as s,Tt as c,U as l,Y as u,bt as d,dt as f,h as p,l as m,mt as h,q as g,vt as _,wt as v}from"./vendor-motion-Bjk0fiiA.js";var y=r(),b=e(t(),1),x=i(),S=`
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`,C=`
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 mouseShift = (u_pointer - 0.5) * 0.28;
    uv += mouseShift * 0.35;

    float t = u_time * 0.24;

    vec2 q = vec2(
      fbm(uv * 1.45 + vec2(0.0, t * 0.55)),
      fbm(uv * 1.45 + vec2(5.2, -t * 0.4))
    );

    vec2 r = vec2(
      fbm(uv * 1.7 + 3.2 * q + vec2(1.7, 9.2) + 0.18 * t),
      fbm(uv * 1.7 + 3.2 * q + vec2(8.3, 2.8) - 0.16 * t)
    );

    float f = fbm(uv * 1.25 + 2.4 * r);

    // Subtle glowing aurora ribbon intensity
    float ribbon = smoothstep(0.32, 0.88, f);
    float crest = smoothstep(0.62, 0.96, dot(r, q));

    vec3 deepBg = vec3(0.020, 0.075, 0.188);     // #051330 deep midnight navy
    vec3 cobalt = vec3(0.043, 0.302, 0.635);     // #0b4da2 Artlysoft primary
    vec3 skyGlow = vec3(0.055, 0.647, 0.914);    // #0ea5e9 sky accent
    vec3 mistCrest = vec3(0.730, 0.902, 0.992);  // #bae6fd light aura

    vec3 col = mix(deepBg, cobalt, clamp(f * 1.35, 0.0, 1.0));
    col = mix(col, skyGlow, clamp(ribbon * 0.68, 0.0, 1.0));
    col += mistCrest * crest * 0.36;

    // Gentle radial vignette to keep copy high-contrast
    float dist = length(uv);
    float vignette = smoothstep(1.45, 0.35, dist);
    col *= mix(0.68, 1.08, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;function w({trustBadge:e,headline:t,subtitle:r,primaryCta:i,secondaryCta:a,background:o=`universal`,children:s,className:c=``}){let l=(0,b.useRef)(null),u=(0,b.useRef)(null),d=(0,b.useRef)({x:.5,y:.5,targetX:.5,targetY:.5}),f=_(),p=o===`universal`;(0,b.useEffect)(()=>{if(p)return;let e=u.current,t=l.current;if(!e||!t)return;let n=e.getContext(`webgl`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!n)return;let r=(e,t)=>{let r=n.createShader(e);return r?(n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)?r:(n.deleteShader(r),null)):null},i=r(n.VERTEX_SHADER,S),a=r(n.FRAGMENT_SHADER,C);if(!i||!a)return;let o=n.createProgram();if(!o)return;if(n.attachShader(o,i),n.attachShader(o,a),n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS)){n.deleteProgram(o),n.deleteShader(i),n.deleteShader(a);return}let s=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let c=n.getAttribLocation(o,`a_position`),m=n.getUniformLocation(o,`u_resolution`),h=n.getUniformLocation(o,`u_time`),g=n.getUniformLocation(o,`u_pointer`),_=0,v=0,y=0,b=!0,x=performance.now(),w=()=>{let n=t.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,2);_=Math.max(1,Math.floor(n.width*r)),v=Math.max(1,Math.floor(n.height*r)),(e.width!==_||e.height!==v)&&(e.width=_,e.height=v)},T=new ResizeObserver(()=>{w()});T.observe(t),w();let E=new IntersectionObserver(e=>{b=e[0]?.isIntersecting??!0},{threshold:.05});E.observe(t);let D=e=>{if(b&&!document.hidden){let t=d.current;t.x+=(t.targetX-t.x)*.06,t.y+=(t.targetY-t.y)*.06,n.viewport(0,0,_,v),n.useProgram(o),n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(c),n.vertexAttribPointer(c,2,n.FLOAT,!1,0,0);let r=f?0:(e-x)/1e3;n.uniform2f(m,_,v),n.uniform1f(h,r),n.uniform2f(g,t.x,t.y),n.drawArrays(n.TRIANGLES,0,6)}f||(y=requestAnimationFrame(D))};return y=requestAnimationFrame(D),()=>{cancelAnimationFrame(y),T.disconnect(),E.disconnect(),n.deleteBuffer(s),n.deleteProgram(o),n.deleteShader(i),n.deleteShader(a)}},[p,f]);let m=e=>{let t=l.current?.getBoundingClientRect();t&&t.width!==0&&t.height!==0&&(d.current.targetX=(e.clientX-t.left)/t.width,d.current.targetY=1-(e.clientY-t.top)/t.height)},g=e?.Icon,v=i?.Icon,y=a?.Icon;return(0,x.jsx)(`section`,{className:`artly-ashero-wrap ${c}`.trim(),"aria-labelledby":`journey-hero-title`,children:(0,x.jsxs)(`div`,{ref:l,className:`artly-ashero-card ${p?`is-universal`:``}`,onPointerMove:p?void 0:m,children:[p?null:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`canvas`,{ref:u,className:`artly-ashero-canvas`,"aria-hidden":`true`}),(0,x.jsx)(`div`,{className:`artly-ashero-scrim`,"aria-hidden":`true`}),(0,x.jsx)(`div`,{className:`artly-ashero-dots`,"aria-hidden":`true`})]}),(0,x.jsxs)(`div`,{className:`artly-ashero-content`,children:[e?(0,x.jsxs)(h.div,{className:`artly-ashero-badge`,initial:f?{opacity:1,y:0}:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:{duration:.5,ease:[.22,1,.36,1]},children:[g?(0,x.jsx)(g,{size:15,strokeWidth:2,className:`artly-ashero-badge-icon`,"aria-hidden":`true`}):null,(0,x.jsx)(`span`,{children:e.text})]}):null,(0,x.jsxs)(h.h1,{id:`journey-hero-title`,className:`artly-ashero-title`,initial:f?{opacity:1,y:0}:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.6,delay:.08,ease:[.22,1,.36,1]},children:[(0,x.jsx)(`span`,{className:`artly-ashero-line1`,children:t?.line1}),t?.line2?(0,x.jsx)(`span`,{className:`artly-ashero-line2`,children:t.line2}):null]}),r?(0,x.jsx)(h.p,{className:`artly-ashero-subtitle`,initial:f?{opacity:1,y:0}:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.6,delay:.16,ease:[.22,1,.36,1]},children:r}):null,i||a?(0,x.jsxs)(h.div,{className:`artly-ashero-actions`,initial:f?{opacity:1,y:0}:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.6,delay:.24,ease:[.22,1,.36,1]},children:[i?(0,x.jsxs)(`button`,{type:`button`,onClick:i.onClick,className:`artly-ashero-btn-primary`,children:[(0,x.jsx)(`span`,{children:i.text}),v?(0,x.jsx)(v,{size:16,strokeWidth:2,"aria-hidden":`true`}):null]}):null,a?a.href?(0,x.jsxs)(n,{to:a.href,className:`artly-ashero-btn-secondary`,children:[(0,x.jsx)(`span`,{children:a.text}),y?(0,x.jsx)(y,{size:16,strokeWidth:2,"aria-hidden":`true`}):null]}):(0,x.jsxs)(`button`,{type:`button`,onClick:a.onClick,className:`artly-ashero-btn-secondary`,children:[(0,x.jsx)(`span`,{children:a.text}),y?(0,x.jsx)(y,{size:16,strokeWidth:2,"aria-hidden":`true`}):null]}):null]}):null,s?(0,x.jsx)(h.div,{className:`artly-ashero-extra`,initial:f?{opacity:1,y:0}:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.6,delay:.32,ease:[.22,1,.36,1]},children:s}):null]})]})})}function T(e){let t=(0,y.c)(28),{milestones:n,className:r}=e,i;t[0]===n?i=t[1]:(i=n===void 0?[]:n,t[0]=n,t[1]=i);let a=i,o=r===void 0?``:r,l=(0,b.useRef)(null),u=_(),[f,p]=(0,b.useState)(0),m;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(m={target:l,offset:[`start 68%`,`end 72%`]},t[2]=m):m=t[2];let{scrollYProgress:g}=v(m),S;t[3]===Symbol.for(`react.memo_cache_sentinel`)?(S={stiffness:130,damping:26,restDelta:.001},t[3]=S):S=t[3];let C=s(g,S),w,T;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(w=[0,1],T=[0,1],t[4]=w,t[5]=T):(w=t[4],T=t[5]);let D=d(C,w,T),O;t[6]===Symbol.for(`react.memo_cache_sentinel`)?(O=e=>{p(e)},t[6]=O):O=t[6],c(C,`change`,O);let k=a.length||1,A=`artly-stimeline-root ${o}`,j;t[7]===A?j=t[8]:(j=A.trim(),t[7]=A,t[8]=j);let M;t[9]===Symbol.for(`react.memo_cache_sentinel`)?(M=(0,x.jsx)(`div`,{className:`artly-stimeline-rail-bg`}),t[9]=M):M=t[9];let N;t[10]!==u||t[11]!==D?(N=(0,x.jsxs)(`div`,{className:`artly-stimeline-rail`,"aria-hidden":`true`,children:[M,(0,x.jsx)(h.div,{className:`artly-stimeline-rail-fill`,style:u?{scaleY:1}:{scaleY:D}})]}),t[10]=u,t[11]=D,t[12]=N):N=t[12];let P;if(t[13]!==k||t[14]!==a||t[15]!==u||t[16]!==f){let e;t[18]!==k||t[19]!==u||t[20]!==f?(e=(e,t)=>{let n=k<=1?0:t/(k-1),r=u||f>=Math.max(0,n-.14),i=e.Icon;return(0,x.jsxs)(`li`,{id:`milestone-${e.id}`,className:`artly-stimeline-item ${r?`is-reached`:``}`,children:[(0,x.jsxs)(`div`,{className:`artly-stimeline-node-wrap`,"aria-hidden":`true`,children:[(0,x.jsx)(`span`,{className:`artly-stimeline-node-halo`}),(0,x.jsx)(`span`,{className:`artly-stimeline-node-dot`,children:i?(0,x.jsx)(i,{size:15,strokeWidth:2.1}):null})]}),(0,x.jsx)(`div`,{className:`artly-stimeline-date-col`,children:(0,x.jsxs)(`div`,{className:`artly-stimeline-date-sticky`,children:[(0,x.jsx)(`span`,{className:`artly-stimeline-date-pill`,children:e.date}),e.kicker?(0,x.jsx)(`span`,{className:`artly-stimeline-date-kicker`,children:e.kicker}):null]})}),(0,x.jsxs)(h.article,{className:`artly-stimeline-card`,initial:u?{opacity:1,y:0}:{opacity:0,y:26},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.22},transition:{duration:.55,ease:[.22,1,.36,1]},children:[(0,x.jsx)(`div`,{className:`artly-stimeline-card-bar`,"aria-hidden":`true`}),(0,x.jsxs)(`div`,{className:`artly-stimeline-card-head`,children:[(0,x.jsx)(`span`,{className:`artly-stimeline-mobile-date`,children:e.date}),(0,x.jsx)(`h2`,{className:`artly-stimeline-card-title`,children:e.title})]}),(0,x.jsx)(`p`,{className:`artly-stimeline-card-desc`,children:e.description}),Array.isArray(e.highlights)&&e.highlights.length>0?(0,x.jsx)(`ul`,{className:`artly-stimeline-points`,children:e.highlights.map(E)}):null]})]},e.id)},t[18]=k,t[19]=u,t[20]=f,t[21]=e):e=t[21],P=a.map(e),t[13]=k,t[14]=a,t[15]=u,t[16]=f,t[17]=P}else P=t[17];let F;t[22]===P?F=t[23]:(F=(0,x.jsx)(`ol`,{className:`artly-stimeline-list`,children:P}),t[22]=P,t[23]=F);let I;return t[24]!==j||t[25]!==N||t[26]!==F?(I=(0,x.jsxs)(`div`,{ref:l,className:j,children:[N,F]}),t[24]=j,t[25]=N,t[26]=F,t[27]=I):I=t[27],I}function E(e){return(0,x.jsxs)(`li`,{className:`artly-stimeline-point`,children:[(0,x.jsx)(a,{size:16,strokeWidth:2,className:`artly-stimeline-point-icon`,"aria-hidden":`true`}),(0,x.jsx)(`span`,{children:e})]},e)}var D=[{id:`2025-founding`,date:`2025`,kicker:`Origin & Foundation`,title:`COMPANY FOUNDED IN 2025`,description:`Founded in 2025 in Krishnagiri, Tamil Nadu, Artlysoft has rapidly evolved from a visionary tech startup into a trusted name in IT consulting and software outsourcing. We work closely with clients to turn technology into a sustainable competitive advantage.`,highlights:[`Established core software engineering hub in Krishnagiri, Tamil Nadu`,`Launched tailored IT consulting and custom web solution delivery`,`Built client-first strategy focused on turning tech into competitive advantage`],Icon:p},{id:`2025-q3-expansion`,date:`2025 - Q3`,kicker:`Scale & Capabilities`,title:`EXPANSION & TECH CAPABILITIES`,description:`Rapidly scaled our core engineering capabilities across modern full-stack web development, cloud integrations, and UI/UX design. Assembled a talented team of passionate tech professionals.`,highlights:[`Expanded full-stack web and mobile development services`,`Formed dedicated engineering, UI/UX, and business strategy teams`,`Onboarded diverse business clients across multiple domain sectors`],Icon:o},{id:`2026-ai-hub`,date:`2026`,kicker:`AI & Global Outsourcing`,title:`APPLIED AI & OUTSOURCING HUB`,description:`Incorporated applied AI automation, cloud-native infrastructure, and strategic IT outsourcing models to empower clients with scalable modern digital advantages.`,highlights:[`Integrated applied AI, automation, and modern cloud architecture`,`Established long-term IT outsourcing and consulting partnerships`,`Maintained top-tier delivery standards and high client retention`],Icon:g},{id:`2027-beyond-global-horizon`,date:`2027 & BEYOND`,kicker:`Future Roadmap`,title:`GLOBAL HORIZON`,description:`Continuing our mission to pioneer digital excellence, scaling enterprise software solutions globally while maintaining our commitment to innovation, quality, and strong client relationships.`,highlights:[`Expanding global client footprint and strategic technology alliances`,`Building next-generation scalable platforms & cloud ecosystems`,`Nurturing local tech talent while delivering global impact`],Icon:l}];function O(){let e=(0,y.c)(6),t=A,n=k,r,i;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r={text:`Our Journey · Founded in Tamil Nadu, Built for Scale`,Icon:m},i={line1:`Shaping Software`,line2:`Milestones in Motion`},e[0]=r,e[1]=i):(r=e[0],i=e[1]);let a,o;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(a={text:`Explore Milestones`,onClick:t,Icon:u},o={text:`Partner With Us`,href:`/partnerships`,Icon:f},e[2]=a,e[3]=o):(a=e[2],o=e[3]);let s;e[4]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,x.jsx)(w,{trustBadge:r,headline:i,subtitle:`From our founding engineering hub in Krishnagiri, Tamil Nadu to an applied AI and software outsourcing partner helping ambitious businesses build sustainable digital advantages.`,primaryCta:a,secondaryCta:o,children:(0,x.jsx)(`div`,{className:`artly-jrn-chapter-pills`,"aria-label":`Jump to milestone`,children:D.map(e=>{let t=e.Icon;return(0,x.jsxs)(`button`,{type:`button`,onClick:()=>n(e.id),className:`artly-jrn-chapter-pill`,children:[(0,x.jsx)(t,{size:14,strokeWidth:2,"aria-hidden":`true`}),(0,x.jsx)(`span`,{children:e.date})]},e.id)})})}),e[4]=s):s=e[4];let c;return e[5]===Symbol.for(`react.memo_cache_sentinel`)?(c=(0,x.jsxs)(`main`,{className:`artly-jrn-main`,children:[s,(0,x.jsx)(`section`,{id:`journey-timeline`,className:`artly-jrn-timeline-section`,"aria-label":`Artlysoft company milestones`,children:(0,x.jsx)(`div`,{className:`artly-jrn-timeline-inner`,children:(0,x.jsx)(T,{milestones:D})})})]}),e[5]=c):c=e[5],c}function k(e){let t=document.getElementById(`milestone-${e}`);t&&t.scrollIntoView({behavior:`smooth`,block:`center`})}function A(){let e=document.getElementById(`journey-timeline`);e&&e.scrollIntoView({behavior:`smooth`,block:`start`})}export{O as default};
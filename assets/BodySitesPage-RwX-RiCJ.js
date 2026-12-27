const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/V7Map-DhLchIZP.js","assets/index-DsNSj_b3.js","assets/index-D5U1bmFM.css","assets/V8Map-DqxhoPbR.js"])))=>i.map(i=>d[i]);
import{B as e,Bn as t,Fn as n,Gt as r,Hn as i,I as a,In as o,Jn as s,Kn as c,M as l,Nn as u,Nt as d,P as f,Un as p,Wt as m,Yn as h,ct as g,dt as _,et as v,g as y,jt as b,mt as x,nn as ee,qn as S,rt as te,tn as ne,tt as re,ut as ie}from"./index-DsNSj_b3.js";import{t as ae}from"./Card-DCwYrKaE.js";import{t as oe}from"./EmptyState-BtrJEsrx.js";import{t as se}from"./PageHeader-CsXiCrKS.js";import{r as ce}from"./phases-6w7f2z28.js";import{t as le}from"./pagination-Bti4u3YP.js";import{a as ue}from"./courses-8GEFn9wD.js";import{i as de}from"./reports-DPKeIl3m.js";import{n as et}from"./attachments-BlbHLzzh.js";var C=h(S(),1);function tt(e){let t=new Map;for(let n of e)t.set(n.id,n);return[...t.values()].sort((e,t)=>e.createdAt-t.createdAt)}async function w(e){let[t,n]=await Promise.all([u.problemLinks.where(`[fromProblemId+deletedAt]`).equals([e,0]).toArray(),u.problemLinks.where(`[toProblemId+deletedAt]`).equals([e,0]).toArray()]);return tt([...t,...n])}async function nt(e){if(e.length===0)return[];let t=new Set(e);return(await u.problemLinks.filter(e=>e.deletedAt===0).toArray()).filter(e=>t.has(e.fromProblemId)||t.has(e.toProblemId))}async function rt(e){let t=await u.problemLinks.filter(t=>t.deletedAt===0&&(t.fromProblemId===e.fromProblemId&&t.toProblemId===e.toProblemId||t.fromProblemId===e.toProblemId&&t.toProblemId===e.fromProblemId)).first();return t?v(`problemLinks`,{...t,relationType:e.relationType,note:e.note}):v(`problemLinks`,{...re(),fromProblemId:e.fromProblemId,toProblemId:e.toProblemId,relationType:e.relationType,note:e.note})}async function T(e){await te(`problemLinks`,e)}var E=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1430" class="body-map on-surface on-skin on-facial on-organs" data-view="front" role="group" aria-labelledby="bmTitle bmDesc">
<title id="bmTitle">人体部位图 V6 · 柔和 body scan（体表 / 皮肤 / 五官 / 内脏 / 骨骼）</title>
<desc id="bmDesc">半透明体表、细线分区、低饱和器官的柔和人体扫描图，正面与背面双视图。体表、皮肤、五官、内脏、骨骼五层，皮肤层按体表分区标注肤色与病灶，共 111 个 data-site。</desc>
<style>
.body-map{
  --ink:#0B1526; --ink2:#4E5F76; --ink3:#8496AC; --ink4:#AEBBCB;
  --hair:#E2EBF5; --hair2:#CFDCEC;
  --l-surface:#64748B; --l-skin:#B4587C; --l-facial:#B06A87; --l-organs:#0F766E; --l-skeleton:#64748B;
  font-family:"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
  -webkit-font-smoothing:antialiased;
}
.body-map .bm-bg{fill:url(#gBg);stroke:none}

/* ---- 视图 / 分层 ---- */
.body-map .bm-view{display:none}
.body-map[data-view="front"] .bm-view[data-view="front"]{display:block}
.body-map[data-view="back"] .bm-view[data-view="back"]{display:block}
.body-map:not(.on-surface) .L-surface{display:none}
.body-map:not(.on-skin) .L-skin{display:none}
.body-map:not(.on-facial) .L-facial{display:none}
.body-map:not(.on-organs) .L-organs{display:none}
.body-map:not(.on-skeleton) .L-skeleton{display:none}

/* ---- body scan 基底 ---- */
.body-map .body-glow{fill:#DCEBF9;opacity:.55;filter:url(#blurLg)}
.body-map .skin{fill:url(#gSkin);stroke:#B9B3AB;stroke-width:1.15;stroke-opacity:.95;stroke-linejoin:round}
.body-map .anatomy{fill:none;stroke:#B8B2AA;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-opacity:.65}
.body-map .anatomy--fill{fill:#EAD7CC;stroke:none}
.body-map .shade{pointer-events:none}
.body-map .scanline{fill:none;stroke:#B5AFA7;stroke-width:.9;stroke-opacity:.26;stroke-linecap:round;pointer-events:none}
.body-map .skin-detail{pointer-events:none}
.body-map .skin-detail path,.body-map .skin-detail ellipse,.body-map .skin-detail circle{fill:none;stroke:#B3ADA5;stroke-opacity:.58;stroke-width:.95;stroke-linecap:round;stroke-linejoin:round}
.body-map .skin-detail .soft{fill:#E0DBD4;stroke:none;opacity:.42}
.body-map .skin-detail .finger{fill:url(#gSkin);stroke:#B9B3AB;stroke-width:1.15;stroke-opacity:.95}

/* ---- 体表分区：只留细线，不做色块 ---- */
.body-map .zone{fill:transparent;stroke:#AEBCCB;stroke-width:.7;stroke-opacity:0;cursor:pointer;outline:none;
  transition:fill .16s ease,stroke .16s ease}
.body-map .zone:hover,.body-map .zone:focus-visible{fill:rgba(13,148,136,.07);stroke:#2CB3A6;stroke-opacity:.9}
.body-map .zone.is-active{fill:rgba(13,148,136,.13);stroke:#0D9488;stroke-width:1.25;stroke-opacity:1;filter:url(#glowSoft)}

/* ---- 皮肤层：分区 + 病灶 ---- */
.body-map .sk{fill:transparent;stroke:#C2879F;stroke-width:.7;stroke-dasharray:2.5 3.5;
  stroke-opacity:0;cursor:pointer;outline:none;transition:fill .16s ease,stroke .16s ease}
.body-map .sk:hover,.body-map .sk:focus-visible{fill:rgba(190,24,93,.07);stroke:#B4587C;stroke-opacity:.95;stroke-dasharray:none}
.body-map .sk.is-active{fill:rgba(190,24,93,.12);stroke:#A63D66;stroke-width:1.2;stroke-opacity:1;
  stroke-dasharray:none;filter:url(#glowRose)}
.body-map .sk.is-hl{fill:rgba(190,24,93,.06);stroke:#B4587C;stroke-dasharray:none}

.body-map .les-site{cursor:pointer;outline:none}
.body-map .les-halo{fill:#F43F5E;fill-opacity:.14}
.body-map .les{fill:#E11D48;stroke:#fff;stroke-width:1.5}
.body-map .les-ring{fill:none;stroke:#E11D48;stroke-width:.9;stroke-opacity:.5}
.body-map .les-num{font:600 7.6px ui-monospace,Menlo,monospace;fill:#9F1239}
.body-map .les-site:hover .les,.body-map .les-site.is-active .les{fill:#BE123C;stroke-width:1.8}
.body-map .les-site:hover .les-halo,.body-map .les-site.is-active .les-halo{fill-opacity:.24}
/* 标注态：出现脉冲光晕与编号 */
.body-map.annotate .les-halo{animation:lesPulse 3.4s ease-in-out infinite;fill-opacity:.2}
.body-map.annotate .les-ring{stroke-opacity:.85;stroke-dasharray:2 2}
.body-map.annotate .les-num{font-weight:700;fill:#9F1239}
.body-map:not(.annotate) .les-num{opacity:0}
@keyframes lesPulse{0%,100%{r:9;opacity:.5}50%{r:14;opacity:.85}}

/* 背面不显示口腔放大卡片 */
.body-map[data-view="back"] [data-inset]{display:none}

/* ---- 五官 ---- */
.body-map .fm{fill:transparent;stroke:transparent;stroke-width:.85;cursor:pointer;outline:none;
  transition:fill .16s ease,stroke .16s ease}
.body-map .fm:hover,.body-map .fm:focus-visible{fill:rgba(190,24,93,.14);stroke:#A63D66;stroke-opacity:.95}
.body-map .fm.is-active{fill:url(#gRose);fill-opacity:.85;stroke:#9D174D;stroke-width:1.2;filter:url(#glowRose)}
.body-map .fm--inset{stroke-width:1}
.body-map .face-deco{display:none}
.body-map .face-deco circle{display:none}

/* ---- 内脏：低饱和 + 细描边 ---- */
.body-map .org{stroke-width:.9;cursor:pointer;outline:none;
  transition:fill-opacity .16s ease,stroke-opacity .16s ease}
.body-map .org[data-sys="cardio"]{--c:#DC2626;--soft:#FCA5A5;--mid:#F87171;--grad:url(#gCardio);--gl:url(#glowRed)}
.body-map .org[data-sys="resp"]{--c:#2563EB;--soft:#93C5FD;--mid:#60A5FA;--grad:url(#gResp);--gl:url(#glowBlue)}
.body-map .org[data-sys="digest"]{--c:#B45309;--soft:#FCD34D;--mid:#FBBF24;--grad:url(#gDigest);--gl:url(#glowAmber)}
.body-map .org[data-sys="urin"]{--c:#6D28D9;--soft:#C4B5FD;--mid:#A78BFA;--grad:url(#gUrin);--gl:url(#glowViolet)}
.body-map .org[data-sys="endo"]{--c:#0F766E;--soft:#5EEAD4;--mid:#2DD4BF;--grad:url(#gEndo);--gl:url(#glowTeal)}
.body-map .org[data-sys="neuro"]{--c:#0891B2;--soft:#67E8F9;--mid:#22D3EE;--grad:url(#gNeuro);--gl:url(#glowCyan)}
.body-map .org{fill:var(--soft);fill-opacity:.34;stroke:var(--c);stroke-opacity:.46}
.body-map .org:hover,.body-map .org:focus-visible{fill-opacity:.55;stroke-opacity:.75}
.body-map .org.is-active{fill:var(--grad);fill-opacity:.85;stroke:var(--c);stroke-opacity:1;stroke-width:1.5;
  filter:var(--gl)}
.body-map .tube{fill:none;stroke:var(--c);stroke-opacity:.32;stroke-width:5.4;stroke-linecap:round;
  stroke-linejoin:round;cursor:pointer;outline:none;transition:stroke-opacity .16s ease}
.body-map .tube:hover,.body-map .tube:focus-visible{stroke:var(--mid);stroke-opacity:.85}
.body-map .tube.is-active{stroke:url(#gSel);stroke-opacity:.95;filter:var(--gl)}
.body-map .tube[data-sys="resp"]{--c:#2563EB;--mid:#93C5FD;stroke-width:4.2}
.body-map .tube[data-sys="digest"]{--c:#B45309;--mid:#FCD34D}
.body-map .tube--thin{stroke-width:5}
.body-map .tube--colon{stroke-width:7.6}
.body-map .org[data-site="brain"]{fill-opacity:.2;stroke-opacity:.32}
.body-map .org[data-site="brain"]:hover,.body-map .org[data-site="brain"].is-active{fill-opacity:.7;stroke-opacity:.9}

/* ---- 骨骼：线稿感 ---- */
.body-map .bone{fill:#E9F1FA;fill-opacity:.66;stroke:#9FB4CA;stroke-width:.9;stroke-opacity:.72;cursor:pointer;
  outline:none;transition:fill-opacity .16s ease,stroke-opacity .16s ease}
.body-map .bone-line{fill:none;stroke:#A9BCCF;stroke-opacity:.6;stroke-width:3.2;stroke-linecap:round;
  cursor:pointer;outline:none;transition:stroke-opacity .16s ease}
.body-map .bone-line.thin{stroke-width:2}
.body-map .rib{fill:none;stroke:#B4C5D7;stroke-opacity:.58;stroke-width:1.9;stroke-linecap:round;cursor:pointer;outline:none}
.body-map .vert{fill:#E9F1FA;fill-opacity:.6;stroke:#A9BCCF;stroke-width:.85;stroke-opacity:.55;cursor:pointer;outline:none}
.body-map .bone:hover,.body-map .bone-line:hover,.body-map .rib:hover,.body-map .vert:hover,
.body-map .bone:focus-visible,.body-map .bone-line:focus-visible,.body-map .rib:focus-visible{
  fill-opacity:.9;stroke:#5A7794;stroke-opacity:1}
.body-map .bone.is-active,.body-map .vert.is-active{fill:url(#gSlate);fill-opacity:.9;stroke:#3B5674;
  stroke-opacity:1;filter:url(#glowSlate)}
.body-map .bone-line.is-active,.body-map .rib.is-active{stroke:#3B5674;stroke-opacity:1;stroke-width:3.6;
  filter:url(#glowSlate)}

/* ---- 列表联动 ---- */
.body-map .zone.is-hl{fill:rgba(13,148,136,.07);stroke:#2CB3A6;stroke-opacity:.9}
.body-map .fm.is-hl{fill:rgba(190,24,93,.13);stroke:#A63D66}
.body-map .org.is-hl{fill-opacity:.55;stroke-opacity:.75}
.body-map .tube.is-hl{stroke:var(--mid);stroke-opacity:.85}
.body-map .bone.is-hl,.body-map .vert.is-hl{fill-opacity:.9;stroke:#5A7794}
.body-map .bone-line.is-hl,.body-map .rib.is-hl{stroke:#5A7794;stroke-opacity:1}

/* ---- 标签 ---- */
.body-map .lbl{cursor:pointer;outline:none}
.body-map .lbl text{font-size:9.5px;font-weight:400;fill:#5A6B82;letter-spacing:.015em}
.body-map .lbl .cd{font:500 7.8px ui-monospace,SFMono-Regular,Menlo,monospace;fill:#9DADC2;letter-spacing:.05em}
.body-map .lbl:hover text,.body-map .lbl:focus-visible text{fill:#0B1526;font-weight:600}
.body-map .lbl:hover .cd{fill:#0D9488}
.body-map .lbl.is-active text{fill:#0B1526;font-weight:600}
.body-map .lbl.is-active .cd{fill:#0D9488}
.body-map .lead{stroke:#CFDDEC;stroke-width:.8;fill:none;stroke-opacity:.95}
.body-map .ldot{display:none}
.body-map .lead.on{stroke:#0D9488;stroke-width:1.1}
.body-map .lbl--surface text{fill:#54677E}
.body-map .lbl--facial text{fill:#8C5871}
.body-map .lbl--facial .cd{fill:#C79DAF}
.body-map .lbl--skeleton text{fill:#5E7189}
.body-map .dense .lbl text{font-size:8.8px}
.body-map .dense .lbl .cd{font-size:7.2px}

/* ---- 口腔放大图 ---- */
.body-map .inset-card{fill:#fff;fill-opacity:.94;stroke:#E4EBF4;stroke-width:1}
.body-map .inset-ttl{font:600 8.4px ui-monospace,Menlo,monospace;fill:#A3B2C4;letter-spacing:.14em}
.body-map .inset-cap{font:400 9.2px "PingFang SC",system-ui,sans-serif;fill:#8496AC}
.body-map .inset-frame{fill:#FDF8FA;stroke:#EFE1E8;stroke-width:1}
.body-map .cavity{fill:#F7DFE8;stroke:#D9AFBD;stroke-width:.9}
.body-map .tooth-line{fill:none;stroke:#CBB4BE;stroke-width:.9;stroke-linecap:round}
.body-map .lip{fill:#F1CBD8;stroke:#CB9DAF;stroke-width:.9}
.body-map .lip--low{fill:#EDBECF}
.body-map .tongue-z{fill:#EAB6C7;stroke:#C58FA5;stroke-width:.9}
.body-map .tooth-z{fill:#FFFFFF;stroke:#C9B2BC;stroke-width:.8}
.body-map .fauces{fill:#DEB9C7;stroke:#BB93A3;stroke-width:.9}
.body-map .mouth-hint{font:400 8.6px "PingFang SC",system-ui,sans-serif;fill:#B49AA6}

/* ---- 图例 / 标题 ---- */
.body-map .bm-ttl{font:600 12.5px "PingFang SC",system-ui,sans-serif;fill:#0B1526;letter-spacing:.01em}
.body-map .bm-kick{font:500 8.2px ui-monospace,Menlo,monospace;fill:#A3B2C4;letter-spacing:.18em}
.body-map .bm-sub{font:400 9.2px "PingFang SC",system-ui,sans-serif;fill:#93A3B7}
.body-map .lg text{font:400 9.2px "PingFang SC",system-ui,sans-serif;fill:#6C7D93}
.body-map .lg .k{stroke:#fff;stroke-width:1.2;stroke-opacity:.9}
.body-map .bm-tip{opacity:0;transition:opacity .12s ease;pointer-events:none}
.body-map .bm-tip.on{opacity:1}
.body-map .bm-tip rect{fill:#0B1526}
.body-map .bm-tip text{fill:#fff;font:500 10px "PingFang SC",system-ui,sans-serif}
.body-map .bm-tip .t2{fill:#A9BCCF;font:500 8px ui-monospace,Menlo,monospace}
@media (prefers-reduced-motion:reduce){
  .body-map .zone,.body-map .sk,.body-map .fm,.body-map .org,.body-map .bone{transition:none}
  .body-map.annotate .les-halo{animation:none}
}
</style>

<defs>
  <radialGradient id="gBg" cx="50%" cy="34%" r="78%">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".62" stop-color="#FBFDFF"/>
    <stop offset="1" stop-color="#F3F8FD"/></radialGradient>
  <radialGradient id="gSkin" cx="42%" cy="28%" r="76%">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F7F5F1"/>
    <stop offset="1" stop-color="#E7E2DB"/></radialGradient>
  <linearGradient id="gShadeH" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fff" stop-opacity=".85"/>
    <stop offset=".42" stop-color="#fff" stop-opacity="0"/>
    <stop offset="1" stop-color="#A8A39C" stop-opacity=".17"/></linearGradient>
  <linearGradient id="gShadeV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".55"/>
    <stop offset=".3" stop-color="#fff" stop-opacity="0"/>
    <stop offset=".86" stop-color="#9FB6CE" stop-opacity="0"/>
    <stop offset="1" stop-color="#A8A39C" stop-opacity=".2"/></linearGradient>
  <linearGradient id="gSel" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#14B8A6"/><stop offset=".55" stop-color="#0D9488"/>
    <stop offset="1" stop-color="#3B82F6"/></linearGradient>
  <linearGradient id="gRose" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F9A8C6"/><stop offset="1" stop-color="#B4587C"/></linearGradient>
  <linearGradient id="gSlate" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#94A9C2"/><stop offset="1" stop-color="#4E6382"/></linearGradient>
  <linearGradient id="gCardio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCA5A5"/><stop offset="1" stop-color="#E45B5B"/></linearGradient>
  <linearGradient id="gResp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A5C8FD"/><stop offset="1" stop-color="#5B8DEF"/></linearGradient>
  <linearGradient id="gDigest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCD9A0"/><stop offset="1" stop-color="#D9973F"/></linearGradient>
  <linearGradient id="gUrin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D3C7FD"/><stop offset="1" stop-color="#8E76E8"/></linearGradient>
  <linearGradient id="gEndo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9BEEDF"/><stop offset="1" stop-color="#2AB5A4"/></linearGradient>
  <linearGradient id="gNeuro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9EEBF7"/><stop offset="1" stop-color="#22B8D6"/></linearGradient>
  <filter id="glowSoft" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3.2" flood-color="#0D9488" flood-opacity=".32"/></filter>
  <filter id="glowRose" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#BE185D" flood-opacity=".3"/></filter>
  <filter id="glowSlate" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="#3B5674" flood-opacity=".28"/></filter>
  <filter id="glowRed" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#DC2626" flood-opacity=".3"/></filter>
  <filter id="glowBlue" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#2563EB" flood-opacity=".3"/></filter>
  <filter id="glowAmber" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#D9973F" flood-opacity=".32"/></filter>
  <filter id="glowViolet" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#8B7BE8" flood-opacity=".3"/></filter>
  <filter id="glowTeal" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#0D9488" flood-opacity=".3"/></filter>
  <filter id="glowCyan" x="-70%" y="-70%" width="240%" height="240%">
    <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#0891B2" flood-opacity=".3"/></filter>
  <filter id="blurLg" x="-45%" y="-45%" width="190%" height="190%">
    <feGaussianBlur stdDeviation="16"/></filter>
  <filter id="blurSm" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="5"/></filter>
  <clipPath id="clipBody"><path d="M470,350C491,350 508,367 511,392C513,413 509,440 499,460C490,477 480,486 470,486C460,486 450,477 441,460C431,440 427,413 429,392C432,367 449,350 470,350Z"/><path d="M453,474C456,490 458,510 457,528C456,534 454,538 452,540L488,540C486,538 484,534 483,528C482,510 484,490 487,474Z"/><path d="M470,528C450,528 436,534 424,540C406,547 390,552 380,560C374,566 378,588 385,608C392,628 397,642 400,660C403,684 407,704 411,724C414,740 414,754 410,768C405,788 402,810 403,832C404,848 408,860 416,868C426,877 446,881 470,881C494,881 514,877 524,868C532,860 536,848 537,832C538,810 535,788 530,768C526,754 526,740 529,724C533,704 537,684 540,660C543,642 548,628 555,608C562,588 566,566 560,560C550,552 534,547 516,540C504,534 490,528 470,528Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z" transform="translate(940,0) scale(-1,1)"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z" transform="translate(940,0) scale(-1,1)"/></clipPath>
</defs>

<rect class="bm-bg" x="0" y="0" width="1080" height="1430"/>
<text class="bm-ttl" x="40" y="56">人体部位图 · 柔和体表扫描</text>
<text class="bm-kick" x="40" y="76">SOFT BODY SCAN / V6 · 自绘示意图</text>
<g class="lg">
<text class="bm-kick" x="40" y="132">LAYERS / 图层</text>
<rect class="k" x="40" y="147.6" width="8" height="8" rx="2.4" fill="#94A3B8"/>
<text x="53" y="152">体表分区</text>
<rect class="k" x="172" y="147.6" width="8" height="8" rx="2.4" fill="#B4587C"/>
<text x="185" y="152">皮肤分区</text>
<rect class="k" x="40" y="168.6" width="8" height="8" rx="2.4" fill="#C084A1"/>
<text x="53" y="173">五官</text>
<rect class="k" x="172" y="168.6" width="8" height="8" rx="2.4" fill="#0F766E"/>
<text x="185" y="173">内脏</text>
<rect class="k" x="40" y="189.6" width="8" height="8" rx="2.4" fill="#A9BCCF"/>
<text x="53" y="194">骨骼</text>
<text class="bm-kick" x="40" y="262">LESION / 皮肤病灶</text>
<circle cx="44" cy="282" r="4" fill="#E11D48" stroke="#fff" stroke-width="1.2"/>
<text x="53" y="286">活动病灶</text>
<circle cx="144" cy="282" r="4" fill="#E11D48" fill-opacity=".45" stroke="#E11D48" stroke-width=".9"/>
<text x="153" y="286">稳定病灶</text>
<text class="bm-sub" x="40" y="314">半透明体表 · 细线分区 · 低饱和器官</text>
</g>
<g class="bm-view" data-view="front" transform="translate(0,-92)">
<g class="layer layer--surface L-surface">
<g class="body-glow" filter="url(#blurSm)" stroke="#DCEBF9" stroke-width="12" fill="#F3F9FE"><path d="M470,350C491,350 508,367 511,392C513,413 509,440 499,460C490,477 480,486 470,486C460,486 450,477 441,460C431,440 427,413 429,392C432,367 449,350 470,350Z"/><path d="M453,474C456,490 458,510 457,528C456,534 454,538 452,540L488,540C486,538 484,534 483,528C482,510 484,490 487,474Z"/><path d="M470,528C450,528 436,534 424,540C406,547 390,552 380,560C374,566 378,588 385,608C392,628 397,642 400,660C403,684 407,704 411,724C414,740 414,754 410,768C405,788 402,810 403,832C404,848 408,860 416,868C426,877 446,881 470,881C494,881 514,877 524,868C532,860 536,848 537,832C538,810 535,788 530,768C526,754 526,740 529,724C533,704 537,684 540,660C543,642 548,628 555,608C562,588 566,566 560,560C550,552 534,547 516,540C504,534 490,528 470,528Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z" transform="translate(940,0) scale(-1,1)"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z" transform="translate(940,0) scale(-1,1)"/></g>
<g class="skin-layer">
<path class="skin" d="M470,350C491,350 508,367 511,392C513,413 509,440 499,460C490,477 480,486 470,486C460,486 450,477 441,460C431,440 427,413 429,392C432,367 449,350 470,350Z"/>
<ellipse class="skin" cx="427.5" cy="412" rx="3.6" ry="9"/>
<ellipse class="skin" cx="512.5" cy="412" rx="3.6" ry="9"/>
<path class="skin" d="M453,474C456,490 458,510 457,528C456,534 454,538 452,540L488,540C486,538 484,534 483,528C482,510 484,490 487,474Z"/>
<path class="skin" d="M470,528C450,528 436,534 424,540C406,547 390,552 380,560C374,566 378,588 385,608C392,628 397,642 400,660C403,684 407,704 411,724C414,740 414,754 410,768C405,788 402,810 403,832C404,848 408,860 416,868C426,877 446,881 470,881C494,881 514,877 524,868C532,860 536,848 537,832C538,810 535,788 530,768C526,754 526,740 529,724C533,704 537,684 540,660C543,642 548,628 555,608C562,588 566,566 560,560C550,552 534,547 516,540C504,534 490,528 470,528Z"/>
<path class="skin" d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/>
<g transform="translate(940,0) scale(-1,1)"><path class="skin" d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/></g>
<path class="skin" d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/>
<g transform="translate(940,0) scale(-1,1)"><path class="skin" d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/></g>
</g>
<g class="shade" clip-path="url(#clipBody)"><rect x="300" y="330" width="340" height="1030" fill="url(#gShadeH)"/><rect x="300" y="330" width="340" height="1030" fill="url(#gShadeV)"/><ellipse cx="424" cy="640" rx="96" ry="170" fill="#fff" fill-opacity=".5" filter="url(#blurLg)"/><ellipse cx="424" cy="990" rx="52" ry="150" fill="#fff" fill-opacity=".35" filter="url(#blurLg)"/></g>

<g class="scanline">
  <path d="M418,592 C438,580 458,575 470,574 C482,575 502,580 522,592"/>
  <path d="M470,586 L470,670"/>
  <path d="M434,626 C452,636 488,636 506,626"/>
  <path d="M430,650 C450,660 490,660 510,650"/>
  <path d="M470,706 L470,834"/>
  <path d="M438,844 C446,862 458,872 470,874 C482,872 494,862 502,844"/>
  <path d="M408,1064 C424,1072 442,1072 452,1062"/>
  <g transform="translate(940,0) scale(-1,1)">
    <path d="M378,596 C390,608 394,622 390,640"/>
    <path d="M368,662 C380,682 382,712 374,736"/>
    <path d="M350,802 C360,822 360,852 352,874"/>
    <path d="M414,900 C428,932 432,982 430,1020"/>
    <path d="M414,1120 C426,1152 428,1200 424,1242"/>
    <path d="M452,712 C450,760 452,800 458,832"/>
  </g>
</g>
<g class="site zone L-surface" data-site="head_parietal" data-layer="surface" data-tx="452" data-ty="356" data-name="顶部" data-code="S-01" tabindex="0" role="button" aria-label="顶部"><path d="M470,347C476.2,347 487.1,349.5 492,351C496.9,352.5 502.8,356.2 505,358C507.2,359.8 518.2,363.2 508,364C497.8,364.8 442.2,364.8 432,364C421.8,363.2 432.8,359.8 435,358C437.2,356.2 443.1,352.5 448,351C452.9,349.5 463.8,347 470,347Z"/></g>
<g class="site zone L-surface" data-site="head_forehead" data-layer="surface" data-tx="462" data-ty="375" data-name="额部 · 额窦区" data-code="S-02" tabindex="0" role="button" aria-label="额部 · 额窦区"><path d="M434,366C440,361.8 459.9,362 470,362C480.1,362 500,361.8 506,366C512,370.2 513.8,387.4 513,392C512.2,396.6 510.2,398 500,399C489.8,400 450.2,400 440,399C429.8,398 427.8,396.6 427,392C426.2,387.4 428,370.2 434,366Z"/></g>
<g class="site zone L-surface" data-site="head_temple" data-layer="surface" data-tx="432" data-ty="408" data-name="颞部 · 颞动脉" data-code="S-03" tabindex="0" role="button" aria-label="颞部 · 颞动脉"><path d="M426,393C428.8,392.2 439.2,394.5 441,399C442.8,403.5 441.2,422.2 439,425C436.8,427.8 427.5,421.8 425,419C422.5,416.2 420.9,408.6 421,405C421.1,401.4 423.2,393.8 426,393Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M426,393C428.8,392.2 439.2,394.5 441,399C442.8,403.5 441.2,422.2 439,425C436.8,427.8 427.5,421.8 425,419C422.5,416.2 420.9,408.6 421,405C421.1,401.4 423.2,393.8 426,393Z"/></g></g>
<g class="site zone L-surface" data-site="head_face" data-layer="surface" data-tx="445" data-ty="432" data-name="面部" data-code="S-04" tabindex="0" role="button" aria-label="面部"><path d="M441,399C449.7,394.4 490.3,394.4 499,399C507.7,403.6 503.6,422.9 503,432C502.4,441.1 499.6,458.4 495,464C490.4,469.6 477,472 470,472C463,472 449.6,469.6 445,464C440.4,458.4 437.6,441.1 437,432C436.4,422.9 432.3,403.6 441,399Z"/></g>
<g class="site zone L-surface" data-site="head_cheek" data-layer="surface" data-tx="441" data-ty="450" data-name="颊部 · 腮腺区" data-code="S-05" tabindex="0" role="button" aria-label="颊部 · 腮腺区"><path d="M436,436C438.9,434.6 450,433.8 452,438C454,442.2 452,462.9 450,466C448,469.1 440.7,462.5 438,460C435.3,457.5 431.3,451.4 431,448C430.7,444.6 433.1,437.4 436,436Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M436,436C438.9,434.6 450,433.8 452,438C454,442.2 452,462.9 450,466C448,469.1 440.7,462.5 438,460C435.3,457.5 431.3,451.4 431,448C430.7,444.6 433.1,437.4 436,436Z"/></g></g>
<g class="site zone L-surface" data-site="head_jaw" data-layer="surface" data-tx="442" data-ty="481" data-name="下颌 · 咬肌区" data-code="S-06" tabindex="0" role="button" aria-label="下颌 · 咬肌区"><path d="M433,468C436.5,467.3 451.3,470.6 454,474C456.7,477.4 454,490 452,492C450,494 443.2,489.8 440,488C436.8,486.2 430,481.8 429,479C428,476.2 429.5,468.7 433,468Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M433,468C436.5,467.3 451.3,470.6 454,474C456.7,477.4 454,490 452,492C450,494 443.2,489.8 440,488C436.8,486.2 430,481.8 429,479C428,476.2 429.5,468.7 433,468Z"/></g></g>
<g class="site zone L-surface" data-site="head_chin" data-layer="surface" data-tx="470" data-ty="493" data-name="颏部" data-code="S-07" tabindex="0" role="button" aria-label="颏部"><path d="M454,486C458.2,484.2 481.8,484.2 486,486C490.2,487.8 486.2,496.6 484,499C481.8,501.4 473.9,503 470,503C466.1,503 458.2,501.4 456,499C453.8,496.6 449.8,487.8 454,486Z"/></g>
<g class="site zone L-surface" data-site="neck" data-layer="surface" data-tx="480" data-ty="548" data-name="颈部" data-code="S-09" tabindex="0" role="button" aria-label="颈部"><path d="M452,496C457.6,488.7 482.4,488.7 488,496C493.6,503.3 492.3,538.8 492,548C491.7,557.2 491.3,560 486,562C480.7,564 459.3,564 454,562C448.7,560 448.3,557.2 448,548C447.7,538.8 446.4,503.3 452,496Z"/></g>
<g class="site zone L-surface" data-site="chest" data-layer="surface" data-tx="470" data-ty="610" data-name="胸部 · 前胸" data-code="S-10" tabindex="0" role="button" aria-label="胸部 · 前胸"><path d="M416,566C424.7,554.2 454.9,556 470,556C485.1,556 515.3,554.2 524,566C532.7,577.8 539.6,624.6 532,640C524.4,655.4 487.4,676 470,676C452.6,676 415.6,655.4 408,640C400.4,624.6 407.3,577.8 416,566Z"/></g>
<g class="site zone L-surface" data-site="breast" data-layer="surface" data-tx="462" data-ty="662" data-name="乳房 · 乳腺区" data-code="S-11" tabindex="0" role="button" aria-label="乳房 · 乳腺区"><path d="M424,632C430.7,624.2 457.1,622 470,622C482.9,622 509.3,624.2 516,632C522.7,639.8 524.4,668.2 518,678C511.6,687.8 483.4,702 470,702C456.6,702 428.4,687.8 422,678C415.6,668.2 417.3,639.8 424,632Z"/></g>
<g class="site zone L-surface" data-site="axilla" data-layer="surface" data-tx="414" data-ty="646" data-name="腋窝" data-code="S-12" tabindex="0" role="button" aria-label="腋窝"><path d="M404,630C406,624.5 419.1,622.1 422,626C424.9,629.9 427,652.5 425,658C423,663.5 410.9,668.9 408,665C405.1,661.1 402,635.5 404,630Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M404,630C406,624.5 419.1,622.1 422,626C424.9,629.9 427,652.5 425,658C423,663.5 410.9,668.9 408,665C405.1,661.1 402,635.5 404,630Z"/></g></g>
<g class="site zone L-surface" data-site="epigastrium" data-layer="surface" data-tx="470" data-ty="726" data-name="上腹 · 心窝" data-code="S-13" tabindex="0" role="button" aria-label="上腹 · 心窝"><path d="M424,700C431,691 457.1,688 470,688C482.9,688 509,691 516,700C523,709 526.4,743 520,752C513.6,761 484,764 470,764C456,764 426.4,761 420,752C413.6,743 417,709 424,700Z"/></g>
<g class="site zone L-surface" data-site="abdomen" data-layer="surface" data-tx="470" data-ty="802" data-name="腹部 · 脐周" data-code="S-14" tabindex="0" role="button" aria-label="腹部 · 脐周"><path d="M420,764C427.6,754.5 456,764 470,764C484,764 512.4,754.5 520,764C527.6,773.5 531,820.5 524,832C517,843.5 485.1,846 470,846C454.9,846 423,843.5 416,832C409,820.5 412.4,773.5 420,764Z"/></g>
<g class="site zone L-surface" data-site="flank" data-layer="surface" data-tx="404" data-ty="776" data-name="腰侧 · 胁肋" data-code="S-15" tabindex="0" role="button" aria-label="腰侧 · 胁肋"><path d="M400,730C402.8,719.1 412.6,723.1 414,736C415.4,748.9 412.8,811.1 410,822C407.2,832.9 395.4,826.9 394,814C392.6,801.1 397.2,740.9 400,730Z"/></g>
<g class="site zone L-surface" data-site="inguinal" data-layer="surface" data-tx="433" data-ty="860" data-name="腹股沟" data-code="S-16" tabindex="0" role="button" aria-label="腹股沟"><path d="M414,842C419.9,838.1 446.7,832.4 452,838C457.3,843.6 455.9,875.3 452,882C448.1,888.7 429.9,888.2 424,886C418.1,883.8 411.4,872.2 410,866C408.6,859.8 408.1,845.9 414,842Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M414,842C419.9,838.1 446.7,832.4 452,838C457.3,843.6 455.9,875.3 452,882C448.1,888.7 429.9,888.2 424,886C418.1,883.8 411.4,872.2 410,866C408.6,859.8 408.1,845.9 414,842Z"/></g></g>
<g class="site zone L-surface" data-site="pubic" data-layer="surface" data-tx="470" data-ty="862" data-name="耻骨区" data-code="S-17" tabindex="0" role="button" aria-label="耻骨区"><path d="M454,838C458.8,831.3 481.2,831.3 486,838C490.8,844.7 492.8,879.3 488,886C483.2,892.7 456.8,892.7 452,886C447.2,879.3 449.2,844.7 454,838Z"/></g>
<g class="site zone L-surface" data-site="perineum" data-layer="surface" data-tx="470" data-ty="902" data-name="会阴" data-code="S-18" tabindex="0" role="button" aria-label="会阴"><path d="M458,890C461.6,886.1 478.4,886.1 482,890C485.6,893.9 487.6,914.1 484,918C480.4,921.9 459.6,921.9 456,918C452.4,914.1 454.4,893.9 458,890Z"/></g>
<g class="site zone L-surface" data-site="shoulder" data-layer="surface" data-tx="384" data-ty="606" data-name="肩部 · 三角肌" data-code="S-23" tabindex="0" role="button" aria-label="肩部 · 三角肌"><path d="M364,570C370.4,563.6 394.1,557 400,562C405.9,567 406.3,594.5 406,606C405.7,617.5 402.8,638.1 398,644C393.2,649.9 378.2,653 372,648C365.8,643 355.1,618.9 354,608C352.9,597.1 357.6,576.4 364,570Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M364,570C370.4,563.6 394.1,557 400,562C405.9,567 406.3,594.5 406,606C405.7,617.5 402.8,638.1 398,644C393.2,649.9 378.2,653 372,648C365.8,643 355.1,618.9 354,608C352.9,597.1 357.6,576.4 364,570Z"/></g></g>
<g class="site zone L-surface" data-site="upper_arm" data-layer="surface" data-tx="376" data-ty="704" data-name="上臂" data-code="S-24" tabindex="0" role="button" aria-label="上臂"><path d="M354,648C361.6,639.3 390.4,635.9 396,644C401.6,652.1 395.7,689.5 394,706C392.3,722.5 389,753.6 384,762C379,770.4 363.9,773.8 358,766C352.1,758.2 342.6,722.5 342,706C341.4,689.5 346.4,656.7 354,648Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,648C361.6,639.3 390.4,635.9 396,644C401.6,652.1 395.7,689.5 394,706C392.3,722.5 389,753.6 384,762C379,770.4 363.9,773.8 358,766C352.1,758.2 342.6,722.5 342,706C341.4,689.5 346.4,656.7 354,648Z"/></g></g>
<g class="site zone L-surface" data-site="elbow" data-layer="surface" data-tx="366" data-ty="780" data-name="肘部" data-code="S-25" tabindex="0" role="button" aria-label="肘部"><path d="M340,758C347.8,753.2 381,749.5 388,754C395,758.5 391.1,783.3 390,790C388.9,796.7 385.6,800.3 380,802C374.4,803.7 356.7,804 350,802C343.3,800 333.4,794.2 332,788C330.6,781.8 332.2,762.8 340,758Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M340,758C347.8,753.2 381,749.5 388,754C395,758.5 391.1,783.3 390,790C388.9,796.7 385.6,800.3 380,802C374.4,803.7 356.7,804 350,802C343.3,800 333.4,794.2 332,788C330.6,781.8 332.2,762.8 340,758Z"/></g></g>
<g class="site zone L-surface" data-site="forearm" data-layer="surface" data-tx="356" data-ty="840" data-name="前臂" data-code="S-26" tabindex="0" role="button" aria-label="前臂"><path d="M332,788C339.8,781 373.6,791 380,800C386.4,809 380,839.4 378,852C376,864.6 371,884.7 366,890C361,895.3 347.9,895.6 342,890C336.1,884.4 325.4,864.3 324,850C322.6,835.7 324.2,795 332,788Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M332,788C339.8,781 373.6,791 380,800C386.4,809 380,839.4 378,852C376,864.6 371,884.7 366,890C361,895.3 347.9,895.6 342,890C336.1,884.4 325.4,864.3 324,850C322.6,835.7 324.2,795 332,788Z"/></g></g>
<g class="site zone L-surface" data-site="wrist" data-layer="surface" data-tx="350" data-ty="902" data-name="腕部" data-code="S-27" tabindex="0" role="button" aria-label="腕部"><path d="M324,886C331,883.5 363.3,882.9 370,886C376.7,889.1 372.6,903.8 372,908C371.4,912.2 371.9,914.9 366,916C360.1,917.1 336.4,917.7 330,916C323.6,914.3 320.8,908.2 320,904C319.2,899.8 317,888.5 324,886Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M324,886C331,883.5 363.3,882.9 370,886C376.7,889.1 372.6,903.8 372,908C371.4,912.2 371.9,914.9 366,916C360.1,917.1 336.4,917.7 330,916C323.6,914.3 320.8,908.2 320,904C319.2,899.8 317,888.5 324,886Z"/></g></g>
<g class="site zone L-surface" data-site="hand" data-layer="surface" data-tx="348" data-ty="946" data-name="手" data-code="S-28" tabindex="0" role="button" aria-label="手"><path d="M320,912C327.8,906.7 362.4,905.2 370,910C377.6,914.8 374.8,937.3 374,946C373.2,954.7 369.9,968.1 364,972C358.1,975.9 339,977.4 332,974C325,970.6 315.7,956.7 314,948C312.3,939.3 312.2,917.3 320,912Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M320,912C327.8,906.7 362.4,905.2 370,910C377.6,914.8 374.8,937.3 374,946C373.2,954.7 369.9,968.1 364,972C358.1,975.9 339,977.4 332,974C325,970.6 315.7,956.7 314,948C312.3,939.3 312.2,917.3 320,912Z"/></g></g>
<g class="site zone L-surface" data-site="finger" data-layer="surface" data-tx="348" data-ty="986" data-name="手指" data-code="S-29" tabindex="0" role="button" aria-label="手指"><path d="M318,968C324.2,963.8 362.4,963.2 370,966C377.6,968.8 378.2,983.8 372,988C365.8,992.2 333.6,998.8 326,996C318.4,993.2 311.8,972.2 318,968Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M318,968C324.2,963.8 362.4,963.2 370,966C377.6,968.8 378.2,983.8 372,988C365.8,992.2 333.6,998.8 326,996C318.4,993.2 311.8,972.2 318,968Z"/></g></g>
<g class="site zone L-surface" data-site="thigh" data-layer="surface" data-tx="428" data-ty="966" data-name="大腿" data-code="S-30" tabindex="0" role="button" aria-label="大腿"><path d="M396,880C405.8,861.2 451.9,868.8 462,878C472.1,887.2 468,927.2 468,946C468,964.8 464.5,996.9 462,1012C459.5,1027.1 457.6,1048.1 450,1054C442.4,1059.9 416.1,1059.9 408,1054C399.9,1048.1 393.7,1036.4 392,1012C390.3,987.6 386.2,898.8 396,880Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M396,880C405.8,861.2 451.9,868.8 462,878C472.1,887.2 468,927.2 468,946C468,964.8 464.5,996.9 462,1012C459.5,1027.1 457.6,1048.1 450,1054C442.4,1059.9 416.1,1059.9 408,1054C399.9,1048.1 393.7,1036.4 392,1012C390.3,987.6 386.2,898.8 396,880Z"/></g></g>
<g class="site zone L-surface" data-site="knee" data-layer="surface" data-tx="425" data-ty="1076" data-name="膝部" data-code="S-31" tabindex="0" role="button" aria-label="膝部"><path d="M400,1056C407.6,1052.6 444.4,1052.6 452,1056C459.6,1059.4 454.6,1074.4 454,1080C453.4,1085.6 454.7,1093.8 448,1096C441.3,1098.2 413,1098.2 406,1096C399,1093.8 398.8,1085.6 398,1080C397.2,1074.4 392.4,1059.4 400,1056Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1056C407.6,1052.6 444.4,1052.6 452,1056C459.6,1059.4 454.6,1074.4 454,1080C453.4,1085.6 454.7,1093.8 448,1096C441.3,1098.2 413,1098.2 406,1096C399,1093.8 398.8,1085.6 398,1080C397.2,1074.4 392.4,1059.4 400,1056Z"/></g></g>
<g class="site zone L-surface" data-site="shin" data-layer="surface" data-tx="423" data-ty="1180" data-name="小腿" data-code="S-32" tabindex="0" role="button" aria-label="小腿"><path d="M402,1098C408.7,1087.9 439.6,1087.1 446,1098C452.4,1108.9 448.8,1155.3 448,1176C447.2,1196.7 442.2,1232.3 440,1246C437.8,1259.7 435.9,1270.1 432,1274C428.1,1277.9 416.2,1278.8 412,1274C407.8,1269.2 404,1254.6 402,1240C400,1225.4 398,1189.9 398,1170C398,1150.1 395.3,1108.1 402,1098Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1098C408.7,1087.9 439.6,1087.1 446,1098C452.4,1108.9 448.8,1155.3 448,1176C447.2,1196.7 442.2,1232.3 440,1246C437.8,1259.7 435.9,1270.1 432,1274C428.1,1277.9 416.2,1278.8 412,1274C407.8,1269.2 404,1254.6 402,1240C400,1225.4 398,1189.9 398,1170C398,1150.1 395.3,1108.1 402,1098Z"/></g></g>
<g class="site zone L-surface" data-site="ankle" data-layer="surface" data-tx="420" data-ty="1294" data-name="踝部" data-code="S-33" tabindex="0" role="button" aria-label="踝部"><path d="M402,1276C407.6,1273.2 432.7,1272.9 438,1276C443.3,1279.1 440.6,1293.5 440,1298C439.4,1302.5 438.8,1306.6 434,1308C429.2,1309.4 411,1309.7 406,1308C401,1306.3 398.6,1300.5 398,1296C397.4,1291.5 396.4,1278.8 402,1276Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1276C407.6,1273.2 432.7,1272.9 438,1276C443.3,1279.1 440.6,1293.5 440,1298C439.4,1302.5 438.8,1306.6 434,1308C429.2,1309.4 411,1309.7 406,1308C401,1306.3 398.6,1300.5 398,1296C397.4,1291.5 396.4,1278.8 402,1276Z"/></g></g>
<g class="site zone L-surface" data-site="foot" data-layer="surface" data-tx="420" data-ty="1326" data-name="足 · 足背／足底" data-code="S-34" tabindex="0" role="button" aria-label="足 · 足背／足底"><path d="M400,1308C406.4,1306 431,1305.2 438,1308C445,1310.8 449.4,1323.5 450,1328C450.6,1332.5 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.5 392,1322C392,1317.5 393.6,1310 400,1308Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1308C406.4,1306 431,1305.2 438,1308C445,1310.8 449.4,1323.5 450,1328C450.6,1332.5 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.5 392,1322C392,1317.5 393.6,1310 400,1308Z"/></g></g>
<g class="site zone L-surface" data-site="toe" data-layer="surface" data-tx="420" data-ty="1339" data-name="脚趾" data-code="S-35" tabindex="0" role="button" aria-label="脚趾"><path d="M394,1328C401,1325.2 438.7,1322 446,1324C453.3,1326 453,1339.2 446,1342C439,1344.8 403.3,1346 396,1344C388.7,1342 387,1330.8 394,1328Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M394,1328C401,1325.2 438.7,1322 446,1324C453.3,1326 453,1339.2 446,1342C439,1344.8 403.3,1346 396,1344C388.7,1342 387,1330.8 394,1328Z"/></g></g>
</g>
<g class="layer layer--skeleton L-skeleton">
<g class="site bone L-skeleton" data-site="skull" data-layer="skeleton" data-tx="470" data-ty="420" data-name="颅骨" data-code="B-01" tabindex="0" role="button" aria-label="颅骨"><path d="M444,364C447.9,358.7 457,355.1 462,354C467,352.9 474.7,354 480,356C485.3,358 496.4,363 500,368C503.6,373 506,380.2 506,392C506,403.8 502.8,438.8 500,452C497.2,465.2 490.2,480.1 486,486C481.8,491.9 474.5,494 470,494C465.5,494 458.2,491.9 454,486C449.8,480.1 442.8,465.2 440,452C437.2,438.8 433.4,404.3 434,392C434.6,379.7 440.1,369.3 444,364Z"/><path d="M450,380C451.7,378.6 458.1,371.4 462,370C465.9,368.6 474.1,368.6 478,370C481.9,371.4 488.3,378.6 490,380"/><path d="M458,432"/></g>
<g class="site vert L-skeleton" data-site="cervical" data-layer="skeleton" data-tx="470" data-ty="534" data-name="颈椎 · 7 节" data-code="B-02" tabindex="0" role="button" aria-label="颈椎 · 7 节"><rect x="462.5" y="508" width="15" height="6" rx="1.6"/><rect x="462.5" y="516.6" width="15" height="6" rx="1.6"/><rect x="462.5" y="525.2" width="15" height="6" rx="1.6"/><rect x="462.5" y="533.8" width="15" height="6" rx="1.6"/><rect x="462.5" y="542.4" width="15" height="6" rx="1.6"/><rect x="462.5" y="551" width="15" height="6" rx="1.6"/><rect x="462.5" y="559.6" width="15" height="6" rx="1.6"/></g>
<g class="site vert L-skeleton" data-site="thoracic" data-layer="skeleton" data-tx="470" data-ty="634" data-name="胸椎 · 12 节" data-code="B-03" tabindex="0" role="button" aria-label="胸椎 · 12 节"><rect x="463" y="572" width="14" height="6" rx="1.6"/><rect x="463" y="582.4" width="14" height="6" rx="1.6"/><rect x="463" y="592.8" width="14" height="6" rx="1.6"/><rect x="463" y="603.2" width="14" height="6" rx="1.6"/><rect x="463" y="613.6" width="14" height="6" rx="1.6"/><rect x="463" y="624" width="14" height="6" rx="1.6"/><rect x="463" y="634.4" width="14" height="6" rx="1.6"/><rect x="463" y="644.8" width="14" height="6" rx="1.6"/><rect x="463" y="655.2" width="14" height="6" rx="1.6"/><rect x="463" y="665.6" width="14" height="6" rx="1.6"/><rect x="463" y="676" width="14" height="6" rx="1.6"/><rect x="463" y="686.4" width="14" height="6" rx="1.6"/></g>
<g class="site vert L-skeleton" data-site="lumbar" data-layer="skeleton" data-tx="470" data-ty="736" data-name="腰椎 · 5 节" data-code="B-04" tabindex="0" role="button" aria-label="腰椎 · 5 节"><rect x="461" y="704" width="18" height="8" rx="1.6"/><rect x="461" y="717.6" width="18" height="8" rx="1.6"/><rect x="461" y="731.2" width="18" height="8" rx="1.6"/><rect x="461" y="744.8" width="18" height="8" rx="1.6"/><rect x="461" y="758.4" width="18" height="8" rx="1.6"/></g>
<g class="site bone L-skeleton" data-site="sacrum" data-layer="skeleton" data-tx="470" data-ty="800" data-name="骶骨" data-code="B-05" tabindex="0" role="button" aria-label="骶骨"><path d="M454,776C459,772.4 481,772.4 486,776C491,779.6 491.1,795.3 490,802C488.9,808.7 481.9,820.9 478,824C474.1,827.1 465.9,827.1 462,824C458.1,820.9 451.1,808.7 450,802C448.9,795.3 449,779.6 454,776Z"/><path d="M458,788"/><path d="M460,800"/></g>
<g class="site bone L-skeleton" data-site="coccyx" data-layer="skeleton" data-tx="470" data-ty="833" data-name="尾骨" data-code="B-06" tabindex="0" role="button" aria-label="尾骨"><path d="M464,826C465.4,824 474.6,824 476,826C477.4,828 475.4,838 474,840C472.6,842 467.4,842 466,840C464.6,838 462.6,828 464,826Z"/></g>
<g class="site rib L-skeleton" data-site="ribs" data-layer="skeleton" data-tx="520" data-ty="640" data-name="肋骨 · 12 对" data-code="B-07" tabindex="0" role="button" aria-label="肋骨 · 12 对"><path d="M470,578C467.5,578.4 458.2,579.9 452.4,581C446.5,582.1 429.6,584.2 428,585.7C426.4,587.2 438.8,591.1 440.6,592"/><path d="M470,578C472.5,578.4 481.8,579.9 487.6,581C493.5,582.1 510.4,584.2 512,585.7C513.6,587.2 501.2,591.1 499.4,592"/><path d="M470,588.4C467.3,588.8 457.3,590.2 451,591.4C444.7,592.6 426.6,595.3 424.8,597.1C423,598.9 436.5,603.2 438.4,604.2"/><path d="M470,588.4C472.7,588.8 482.7,590.2 489,591.4C495.3,592.6 513.4,595.3 515.2,597.1C517,598.9 503.5,603.2 501.6,604.2"/><path d="M470,598.8C467.2,599.2 456.4,600.4 449.7,601.8C442.9,603.2 423.5,606.4 421.6,608.5C419.7,610.5 434.1,615.3 436.1,616.4"/><path d="M470,598.8C472.8,599.2 483.6,600.4 490.3,601.8C497.1,603.2 516.5,606.4 518.4,608.5C520.3,610.5 505.9,615.3 503.9,616.4"/><path d="M470,609.2C467,609.6 455.6,610.7 448.3,612.2C441.1,613.7 420.4,617.6 418.4,619.9C416.4,622.2 431.7,627.4 433.9,628.6"/><path d="M470,609.2C473,609.6 484.4,610.7 491.7,612.2C498.9,613.7 519.6,617.6 521.6,619.9C523.6,622.2 508.3,627.4 506.1,628.6"/><path d="M470,619.6C466.8,620 454.7,621 447,622.6C439.3,624.2 417.3,628.7 415.2,631.3C413.1,633.8 429.3,639.5 431.6,640.8"/><path d="M470,619.6C473.2,620 485.3,621 493,622.6C500.7,624.2 522.7,628.7 524.8,631.3C526.9,633.8 510.7,639.5 508.4,640.8"/><path d="M470,630C466.6,630.4 453.8,631.2 445.6,633C437.5,634.8 414.3,639.9 412,642.6C409.7,645.4 427,651.6 429.4,653"/><path d="M470,630C473.4,630.4 486.2,631.2 494.4,633C502.5,634.8 525.7,639.9 528,642.6C530.3,645.4 513,651.6 510.6,653"/><path d="M470,640.4C466.8,640.8 454.7,641.5 447,643.4C439.3,645.3 417.3,651 415.2,654C413.1,657.1 429.3,663.6 431.6,665.2"/><path d="M470,640.4C473.2,640.8 485.3,641.5 493,643.4C500.7,645.3 522.7,651 524.8,654C526.9,657.1 510.7,663.6 508.4,665.2"/><path d="M470,650.8C467,651.2 455.6,651.8 448.3,653.8C441.1,655.8 420.4,662.1 418.4,665.4C416.4,668.7 431.7,675.7 433.9,677.4"/><path d="M470,650.8C473,651.2 484.4,651.8 491.7,653.8C498.9,655.8 519.6,662.1 521.6,665.4C523.6,668.7 508.3,675.7 506.1,677.4"/><path d="M470,661.2C467.2,661.6 456.4,662 449.7,664.2C442.9,666.4 423.5,673.3 421.6,676.8C419.7,680.4 434.1,687.8 436.1,689.6"/><path d="M470,661.2C472.8,661.6 483.6,662 490.3,664.2C497.1,666.4 516.5,673.3 518.4,676.8C520.3,680.4 505.9,687.8 503.9,689.6"/><path d="M470,671.6C467.3,672 457.3,672.3 451,674.6C444.7,676.9 426.6,684.4 424.8,688.2C423,692 436.5,699.9 438.4,701.8"/><path d="M470,671.6C472.7,672 482.7,672.3 489,674.6C495.3,676.9 513.4,684.4 515.2,688.2C517,692 503.5,699.9 501.6,701.8"/><path d="M470,682C467.5,682.4 458.2,682.5 452.4,685C446.5,687.5 429.6,695.5 428,699.6C426.4,703.7 438.8,712 440.6,714"/><path d="M470,682C472.5,682.4 481.8,682.5 487.6,685C493.5,687.5 510.4,695.5 512,699.6C513.6,703.7 501.2,712 499.4,714"/><path d="M470,692.4C467.7,692.8 459.1,692.8 453.7,695.4C448.3,698 432.7,706.7 431.2,711C429.7,715.3 441.2,724.1 442.8,726.2"/><path d="M470,692.4C472.3,692.8 480.9,692.8 486.3,695.4C491.7,698 507.3,706.7 508.8,711C510.3,715.3 498.8,724.1 497.2,726.2"/></g>
<g class="site bone L-skeleton" data-site="sternum" data-layer="skeleton" data-tx="470" data-ty="644" data-name="胸骨" data-code="B-08" tabindex="0" role="button" aria-label="胸骨"><path d="M461,584C463.5,581.2 476.5,581.2 479,584C481.5,586.8 479.6,600.9 479,604C478.4,607.1 475.3,593.4 475,606C474.7,618.6 477.7,680.3 477,694C476.3,707.7 472,704 470,704C468,704 463.7,707.7 463,694C462.3,680.3 465.3,618.6 465,606C464.7,593.4 461.6,607.1 461,604C460.4,600.9 458.5,586.8 461,584Z"/></g>
<g class="site bone-line L-skeleton" data-site="clavicle" data-layer="skeleton" data-tx="450" data-ty="571" data-name="锁骨" data-code="B-10" tabindex="0" role="button" aria-label="锁骨"><path d="M420,578C423.9,576.9 441,571.4 448,570C455,568.6 463.8,568 470,568C476.2,568 485,568.6 492,570C499,571.4 516.1,576.9 520,578"/></g>
<g class="site bone L-skeleton" data-site="humerus" data-layer="skeleton" data-tx="376" data-ty="682" data-name="肱骨" data-code="B-11" tabindex="0" role="button" aria-label="肱骨"><ellipse cx="380" cy="604" rx="11" ry="11"/><path d="M374,612C376.8,593 385.4,593 386,612C386.6,631 380.8,729 378,748C375.2,767 366.6,767 366,748C365.4,729 371.2,631 374,612Z"/><ellipse cx="372" cy="754" rx="9" ry="8"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="380" cy="604" rx="11" ry="11"/><path d="M374,612C376.8,593 385.4,593 386,612C386.6,631 380.8,729 378,748C375.2,767 366.6,767 366,748C365.4,729 371.2,631 374,612Z"/><ellipse cx="372" cy="754" rx="9" ry="8"/></g></g>
<g class="site bone L-skeleton" data-site="radius" data-layer="skeleton" data-tx="356" data-ty="822" data-name="桡骨" data-code="B-12" tabindex="0" role="button" aria-label="桡骨"><ellipse cx="362" cy="770" rx="7" ry="8"/><path d="M356,774C358.8,760.8 366,760.6 366,774C366,787.4 358.8,856.8 356,870C353.2,883.2 346,881.4 346,868C346,854.6 353.2,787.2 356,774Z"/><ellipse cx="351" cy="874" rx="6" ry="6"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="362" cy="770" rx="7" ry="8"/><path d="M356,774C358.8,760.8 366,760.6 366,774C366,787.4 358.8,856.8 356,870C353.2,883.2 346,881.4 346,868C346,854.6 353.2,787.2 356,774Z"/><ellipse cx="351" cy="874" rx="6" ry="6"/></g></g>
<g class="site bone L-skeleton" data-site="ulna" data-layer="skeleton" data-tx="376" data-ty="822" data-name="尺骨" data-code="B-13" tabindex="0" role="button" aria-label="尺骨"><ellipse cx="380" cy="768" rx="8" ry="9"/><path d="M374,774C376.2,761.1 383.4,761.1 384,774C384.6,786.9 380.2,853.1 378,866C375.8,878.9 368.6,878.9 368,866C367.4,853.1 371.8,786.9 374,774Z"/><ellipse cx="373" cy="872" rx="6" ry="6"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="380" cy="768" rx="8" ry="9"/><path d="M374,774C376.2,761.1 383.4,761.1 384,774C384.6,786.9 380.2,853.1 378,866C375.8,878.9 368.6,878.9 368,866C367.4,853.1 371.8,786.9 374,774Z"/><ellipse cx="373" cy="872" rx="6" ry="6"/></g></g>
<g class="site bone L-skeleton" data-site="carpals" data-layer="skeleton" data-tx="365" data-ty="893" data-name="腕骨 · 8 块" data-code="B-14" tabindex="0" role="button" aria-label="腕骨 · 8 块"><circle cx="356" cy="884" r="4.6"/><circle cx="366" cy="882" r="4.4"/><circle cx="375" cy="884" r="4.2"/><circle cx="354" cy="894" r="4.4"/><circle cx="364" cy="893" r="4.2"/><circle cx="373" cy="894" r="4"/><circle cx="357" cy="903" r="3.8"/><circle cx="368" cy="903" r="3.6"/><g transform="translate(940,0) scale(-1,1)"><circle cx="356" cy="884" r="4.6"/><circle cx="366" cy="882" r="4.4"/><circle cx="375" cy="884" r="4.2"/><circle cx="354" cy="894" r="4.4"/><circle cx="364" cy="893" r="4.2"/><circle cx="373" cy="894" r="4"/><circle cx="357" cy="903" r="3.8"/><circle cx="368" cy="903" r="3.6"/></g></g>
<g class="site bone-line L-skeleton" data-site="metacarpals" data-layer="skeleton" data-tx="365" data-ty="930" data-name="掌骨 · 5 块" data-code="B-15" tabindex="0" role="button" aria-label="掌骨 · 5 块"><path d="M354,906"/><path d="M363,907"/><path d="M372,907"/><path d="M380,906"/><path d="M386,902"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,906"/><path d="M363,907"/><path d="M372,907"/><path d="M380,906"/><path d="M386,902"/></g></g>
<g class="site bone-line L-skeleton" data-site="phalanges" data-layer="skeleton" data-tx="365" data-ty="970" data-name="指骨 · 14 块" data-code="B-16" tabindex="0" role="button" aria-label="指骨 · 14 块"><path d="M343,950C342.6,953.1 340.4,967.2 340,972C339.6,976.8 340,982.3 340,984"/><path d="M356,956C355.7,959.1 354.3,973.2 354,978C353.7,982.8 354,988.3 354,990"/><path d="M370,958C369.9,961.1 369.1,975.2 369,980C368.9,984.8 369,990.3 369,992"/><path d="M383,954C383.3,957.1 384.6,971.2 385,976C385.4,980.8 385.9,986.3 386,988"/><path d="M396,938"/><g transform="translate(940,0) scale(-1,1)"><path d="M343,950C342.6,953.1 340.4,967.2 340,972C339.6,976.8 340,982.3 340,984"/><path d="M356,956C355.7,959.1 354.3,973.2 354,978C353.7,982.8 354,988.3 354,990"/><path d="M370,958C369.9,961.1 369.1,975.2 369,980C368.9,984.8 369,990.3 369,992"/><path d="M383,954C383.3,957.1 384.6,971.2 385,976C385.4,980.8 385.9,986.3 386,988"/><path d="M396,938"/></g></g>
<g class="site bone L-skeleton" data-site="pelvis_bone" data-layer="skeleton" data-tx="424" data-ty="806" data-name="骨盆 · 髋骨" data-code="B-17" tabindex="0" role="button" aria-label="骨盆 · 髋骨"><path d="M408,784C410.5,779.8 423.8,772.8 430,772C436.2,771.2 448.2,773.8 452,778C455.8,782.2 457.3,796.4 457,802C456.7,807.6 452.9,814.6 450,818C447.1,821.4 439.9,825.7 436,826C432.1,826.3 425.4,823.4 422,820C418.6,816.6 414,807 412,802C410,797 405.5,788.2 408,784Z"/><path d="M456,818C458,815.2 468,810.6 470,812C472,813.4 472,825.2 470,828C468,830.8 458,833.4 456,832C454,830.6 454,820.8 456,818Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M408,784C410.5,779.8 423.8,772.8 430,772C436.2,771.2 448.2,773.8 452,778C455.8,782.2 457.3,796.4 457,802C456.7,807.6 452.9,814.6 450,818C447.1,821.4 439.9,825.7 436,826C432.1,826.3 425.4,823.4 422,820C418.6,816.6 414,807 412,802C410,797 405.5,788.2 408,784Z"/><path d="M456,818C458,815.2 468,810.6 470,812C472,813.4 472,825.2 470,828C468,830.8 458,833.4 456,832C454,830.6 454,820.8 456,818Z"/></g></g>
<g class="site bone L-skeleton" data-site="femur" data-layer="skeleton" data-tx="424" data-ty="960" data-name="股骨" data-code="B-18" tabindex="0" role="button" aria-label="股骨"><ellipse cx="424" cy="890" rx="14" ry="14"/><path d="M414,898C416,880.4 431.8,880.4 434,898C436.2,915.6 432,1006.4 430,1024C428,1041.6 422.2,1041.6 420,1024C417.8,1006.4 412,915.6 414,898Z"/><ellipse cx="422" cy="1044" rx="11" ry="12"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="424" cy="890" rx="14" ry="14"/><path d="M414,898C416,880.4 431.8,880.4 434,898C436.2,915.6 432,1006.4 430,1024C428,1041.6 422.2,1041.6 420,1024C417.8,1006.4 412,915.6 414,898Z"/><ellipse cx="422" cy="1044" rx="11" ry="12"/></g></g>
<g class="site bone L-skeleton" data-site="patella" data-layer="skeleton" data-tx="419" data-ty="1060" data-name="髌骨" data-code="B-19" tabindex="0" role="button" aria-label="髌骨"><path d="M412,1050C415.1,1048.3 425.2,1045.5 428,1048C430.8,1050.5 432.6,1063.5 432,1068C431.4,1072.5 427.1,1079.2 424,1080C420.9,1080.8 412.5,1076.8 410,1074C407.5,1071.2 405.7,1063.4 406,1060C406.3,1056.6 408.9,1051.7 412,1050Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M412,1050C415.1,1048.3 425.2,1045.5 428,1048C430.8,1050.5 432.6,1063.5 432,1068C431.4,1072.5 427.1,1079.2 424,1080C420.9,1080.8 412.5,1076.8 410,1074C407.5,1071.2 405.7,1063.4 406,1060C406.3,1056.6 408.9,1051.7 412,1050Z"/></g></g>
<g class="site bone L-skeleton" data-site="tibia" data-layer="skeleton" data-tx="421" data-ty="1180" data-name="胫骨" data-code="B-20" tabindex="0" role="button" aria-label="胫骨"><ellipse cx="422" cy="1096" rx="12" ry="10"/><path d="M410,1102C412.2,1082.4 429.5,1082.7 432,1102C434.5,1121.3 430.2,1220.4 428,1240C425.8,1259.6 418.5,1261.3 416,1242C413.5,1222.7 407.8,1121.6 410,1102Z"/><ellipse cx="420" cy="1250" rx="5" ry="5"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="422" cy="1096" rx="12" ry="10"/><path d="M410,1102C412.2,1082.4 429.5,1082.7 432,1102C434.5,1121.3 430.2,1220.4 428,1240C425.8,1259.6 418.5,1261.3 416,1242C413.5,1222.7 407.8,1121.6 410,1102Z"/><ellipse cx="420" cy="1250" rx="5" ry="5"/></g></g>
<g class="site bone-line L-skeleton" data-site="fibula" data-layer="skeleton" data-tx="441" data-ty="1190" data-name="腓骨" data-code="B-21" tabindex="0" role="button" aria-label="腓骨"><path d="M440,1104C440.3,1123 442.3,1217 442,1240C441.7,1263 438.6,1264.1 438,1268"/><g transform="translate(940,0) scale(-1,1)"><path d="M440,1104C440.3,1123 442.3,1217 442,1240C441.7,1263 438.6,1264.1 438,1268"/></g></g>
<g class="site bone L-skeleton" data-site="tarsals" data-layer="skeleton" data-tx="417" data-ty="1297" data-name="跗骨 · 7 块" data-code="B-22" tabindex="0" role="button" aria-label="跗骨 · 7 块"><circle cx="406" cy="1290" r="5.4"/><circle cx="418" cy="1292" r="5"/><circle cx="428" cy="1288" r="4.6"/><circle cx="408" cy="1302" r="4.8"/><circle cx="420" cy="1304" r="4.4"/><g transform="translate(940,0) scale(-1,1)"><circle cx="406" cy="1290" r="5.4"/><circle cx="418" cy="1292" r="5"/><circle cx="428" cy="1288" r="4.6"/><circle cx="408" cy="1302" r="4.8"/><circle cx="420" cy="1304" r="4.4"/></g></g>
<g class="site bone-line L-skeleton" data-site="metatarsals" data-layer="skeleton" data-tx="416" data-ty="1322" data-name="跖骨 · 5 块" data-code="B-23" tabindex="0" role="button" aria-label="跖骨 · 5 块"><path d="M402,1310"/><path d="M411,1310"/><path d="M420,1310"/><path d="M429,1306"/><path d="M436,1298"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1310"/><path d="M411,1310"/><path d="M420,1310"/><path d="M429,1306"/><path d="M436,1298"/></g></g>
<g class="site bone-line L-skeleton" data-site="toe_bones" data-layer="skeleton" data-tx="417" data-ty="1341" data-name="趾骨 · 14 块" data-code="B-24" tabindex="0" role="button" aria-label="趾骨 · 14 块"><path d="M394,1330"/><path d="M407,1334"/><path d="M420,1334"/><path d="M431,1330"/><path d="M439,1323"/><g transform="translate(940,0) scale(-1,1)"><path d="M394,1330"/><path d="M407,1334"/><path d="M420,1334"/><path d="M431,1330"/><path d="M439,1323"/></g></g>
</g>
<g class="layer layer--organs L-organs">
<g class="site org L-organs" data-site="thyroid" data-layer="organs" data-tx="470" data-ty="514" data-name="甲状腺" data-code="O-01" data-sys="endo" data-sysname="内分泌" tabindex="0" role="button" aria-label="甲状腺"><path d="M454,512C455.4,509.2 461.8,507.9 464,508C466.2,508.1 469.2,509.9 470,513C470.8,516.1 471,527.1 470,530C469,532.9 465.2,534.3 463,534C460.8,533.7 455.3,531.1 454,528C452.7,524.9 452.6,514.8 454,512Z"/><path d="M486,512C484.6,509.2 478.2,507.9 476,508C473.8,508.1 470.8,509.9 470,513C469.2,516.1 469,527.1 470,530C471,532.9 474.8,534.3 477,534C479.2,533.7 484.7,531.1 486,528C487.3,524.9 487.4,514.8 486,512Z"/><rect x="465" y="514" width="10" height="4" rx="2"/></g>
<g class="site tube L-organs" data-site="trachea" data-layer="organs" data-tx="470" data-ty="566" data-name="气管" data-code="O-02" data-sys="resp" data-sysname="呼吸" tabindex="0" role="button" aria-label="气管"><path d="M470,518"/></g>
<g class="site tube L-organs" data-site="esophagus" data-layer="organs" data-tx="470" data-ty="610" data-name="食管" data-code="O-03" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="食管"><path d="M470,528"/></g>
<g class="site org L-organs" data-site="lung_r" data-layer="organs" data-tx="438" data-ty="646" data-name="肺（右）" data-code="O-04" data-sys="resp" data-sysname="呼吸" tabindex="0" role="button" aria-label="肺（右）"><path d="M462,604C460.2,599.8 455.6,596 452,594C448.4,592 440.2,589.4 436,590C431.8,590.6 425.1,594.6 422,598C418.9,601.4 415.7,608.4 414,614C412.3,619.6 410.3,631.3 410,638C409.7,644.7 410.9,655.8 412,662C413.1,668.2 415.8,677.5 418,682C420.2,686.5 424.6,691.8 428,694C431.4,696.2 438.1,698.3 442,698C445.9,697.7 452.9,694.8 456,692C459.1,689.2 462.6,683.9 464,678C465.4,672.1 465.9,657.6 466,650C466.1,642.4 465.6,630.4 465,624C464.4,617.6 463.8,608.2 462,604Z"/></g>
<g class="site org L-organs" data-site="lung_l" data-layer="organs" data-tx="502" data-ty="646" data-name="肺（左）" data-code="O-05" data-sys="resp" data-sysname="呼吸" tabindex="0" role="button" aria-label="肺（左）"><path d="M478,604C479.8,599.8 484.4,596 488,594C491.6,592 499.8,589.4 504,590C508.2,590.6 514.9,594.6 518,598C521.1,601.4 524.3,608.4 526,614C527.7,619.6 529.7,631.3 530,638C530.3,644.7 529.1,655.8 528,662C526.9,668.2 524.2,677.5 522,682C519.8,686.5 515.4,691.8 512,694C508.6,696.2 501.9,698.3 498,698C494.1,697.7 487.1,694.8 484,692C480.9,689.2 477.4,683.9 476,678C474.6,672.1 474.1,657.6 474,650C473.9,642.4 474.4,630.4 475,624C475.6,617.6 476.2,608.2 478,604Z"/></g>
<g class="site org L-organs" data-site="heart" data-layer="organs" data-tx="476" data-ty="668" data-name="心脏" data-code="O-06" data-sys="cardio" data-sysname="心血管" tabindex="0" role="button" aria-label="心脏"><path d="M470,640C473.1,639.4 483.8,643.2 488,646C492.2,648.8 497.9,655.2 500,660C502.1,664.8 503.3,675.2 503,680C502.7,684.8 500.1,690.9 498,694C495.9,697.1 491.1,701.4 488,702C484.9,702.6 478.8,700.5 476,698C473.2,695.5 469.7,688.8 468,684C466.3,679.2 464.3,668.8 464,664C463.7,659.2 465.2,653.4 466,650C466.8,646.6 466.9,640.6 470,640Z"/></g>
<g class="site org L-organs" data-site="liver" data-layer="organs" data-tx="452" data-ty="720" data-name="肝脏" data-code="O-07" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="肝脏"><path d="M410,708C410,704.2 414.6,698.5 418,696C421.4,693.5 429.5,690.1 434,690C438.5,689.9 446.2,694.6 450,695C453.8,695.4 457.4,692.4 461,693C464.6,693.6 472.5,697 476,699C479.5,701 484.6,704.3 486,707C487.4,709.7 487.7,715.2 486,718C484.3,720.8 478.8,725 474,727C469.2,729 457.9,731.6 452,732C446.1,732.4 436.8,731.3 432,730C427.2,728.7 421.1,726.1 418,723C414.9,719.9 410,711.8 410,708Z"/><path d="M452,693"/></g>
<g class="site org L-organs" data-site="gallbladder" data-layer="organs" data-tx="437" data-ty="750" data-name="胆囊" data-code="O-08" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="胆囊"><path d="M430,740C431.7,737.8 440,738.3 442,740C444,741.7 444.6,748.9 444,752C443.4,755.1 440,761.4 438,762C436,762.6 431.1,759.1 430,756C428.9,752.9 428.3,742.2 430,740Z"/></g>
<g class="site org L-organs" data-site="stomach" data-layer="organs" data-tx="500" data-ty="730" data-name="胃" data-code="O-09" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="胃"><path d="M498,696C500.9,695.4 508.9,697.5 512,700C515.1,702.5 518.9,709.2 520,714C521.1,718.8 521.1,729 520,734C518.9,739 515.1,746.8 512,750C508.9,753.2 501.5,756.9 498,757C494.5,757.1 489,753.8 487,751C485,748.2 484.1,741.5 484,737C483.9,732.5 485,723.6 486,719C487,714.4 489.3,707.2 491,704C492.7,700.8 495.1,696.6 498,696Z"/></g>
<g class="site org L-organs" data-site="spleen" data-layer="organs" data-tx="414" data-ty="720" data-name="脾脏" data-code="O-10" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="脾脏"><path d="M402,706C403.7,701.8 412.6,701.2 416,702C419.4,702.8 424.6,708.1 426,712C427.4,715.9 427.4,726.1 426,730C424.6,733.9 419.1,739.7 416,740C412.9,740.3 406,736.8 404,732C402,727.2 400.3,710.2 402,706Z"/></g>
<g class="site org L-organs" data-site="pancreas" data-layer="organs" data-tx="470" data-ty="756" data-name="胰腺" data-code="O-11" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="胰腺"><path d="M438,746C440.5,744.3 451.6,741.4 458,741C464.4,740.6 478.1,742 484,743C489.9,744 497.5,746.3 500,748C502.5,749.7 504,753.6 502,755C500,756.4 491.9,758 486,758C480.1,758 466.4,755.7 460,755C453.6,754.3 443.1,754.3 440,753C436.9,751.7 435.5,747.7 438,746Z"/></g>
<g class="site tube tube--thin L-organs" data-site="small_intestine" data-layer="organs" data-tx="470" data-ty="806" data-name="小肠" data-code="O-12" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="小肠"><path d="M456,784C458.2,782.9 467.5,776.3 472,776C476.5,775.7 485.2,779.2 488,782C490.8,784.8 493.1,792.9 492,796C490.9,799.1 483.6,803.4 480,804C476.4,804.6 469.6,799.4 466,800C462.4,800.6 456.2,805.2 454,808C451.8,810.8 448.9,817.2 450,820C451.1,822.8 458.1,827.4 462,828C465.9,828.6 474.1,823.4 478,824C481.9,824.6 488.6,829.5 490,832C491.4,834.5 490.2,840 488,842C485.8,844 477.9,846.1 474,846C470.1,845.9 462,841.7 460,841"/></g>
<g class="site tube tube--colon L-organs" data-site="large_intestine" data-layer="organs" data-tx="478" data-ty="772" data-name="大肠" data-code="O-13" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="大肠"><path d="M452,846C450,843.8 440.9,836.2 438,830C435.1,823.8 431.3,809.6 431,802C430.7,794.4 433.3,781 436,776C438.7,771 445.2,768 450,766C454.8,764 464.4,762 470,762C475.6,762 485.2,764 490,766C494.8,768 501.3,771 504,776C506.7,781 509.3,794.4 509,802C508.7,809.6 504.7,824.1 502,830C499.3,835.9 493.9,840.9 490,844C486.1,847.1 476.2,850.9 474,852"/></g>
<g class="site org L-organs" data-site="appendix" data-layer="organs" data-tx="427" data-ty="852" data-name="阑尾" data-code="O-14" data-sys="digest" data-sysname="消化" tabindex="0" role="button" aria-label="阑尾"><path d="M428,846C430,845.2 437.2,847.8 438,850C438.8,852.2 436,861.2 434,862C432,862.8 424.8,858.2 424,856C423.2,853.8 426,846.8 428,846Z"/></g>
<g class="site org L-organs" data-site="bladder" data-layer="organs" data-tx="470" data-ty="862" data-name="膀胱" data-code="O-15" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="膀胱"><path d="M456,850C457.4,846.9 462.9,843.1 466,842C469.1,840.9 475.2,840.6 478,842C480.8,843.4 485.2,848.9 486,852C486.8,855.1 486.2,861.5 484,864C481.8,866.5 473.9,870 470,870C466.1,870 458,866.8 456,864C454,861.2 454.6,853.1 456,850Z"/></g>
<g class="site org L-organs" data-site="uterus" data-layer="organs" data-tx="470" data-ty="886" data-name="子宫" data-code="O-16" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="子宫"><path d="M462,872C463.4,869.2 467.8,867 470,867C472.2,867 476.6,869.2 478,872C479.4,874.8 480.6,883.6 480,887C479.4,890.4 476,894.7 474,896C472,897.3 468,897.3 466,896C464,894.7 460.6,890.4 460,887C459.4,883.6 460.6,874.8 462,872Z"/></g>
<g class="site org L-organs" data-site="ovary" data-layer="organs" data-tx="444" data-ty="876" data-name="卵巢" data-code="O-17" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="卵巢"><path d="M440,868C441.1,866.2 446.2,865.2 448,866C449.8,866.8 453,871.8 453,874C453,876.2 449.8,881.3 448,882C446.2,882.7 441.1,881 440,879C438.9,877 438.9,869.8 440,868Z"/></g>
<g class="site org L-organs" data-site="prostate" data-layer="organs" data-tx="470" data-ty="898" data-name="前列腺" data-code="O-18" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="前列腺"><path d="M463,884C464,882.2 468,880 470,880C472,880 476,882.2 477,884C478,885.8 478,891.2 477,893C476,894.8 472,897 470,897C468,897 464,894.8 463,893C462,891.2 462,885.8 463,884Z"/></g>
</g>
<g class="layer layer--facial L-facial">
<g class="site fm L-facial" data-site="eye" data-layer="facial" data-tx="453" data-ty="403" data-name="眼 · 眼球与眼睑" data-code="F-01" tabindex="0" role="button" aria-label="眼 · 眼球与眼睑"><path d="M449,402C450.5,401 455.6,398.6 457,399C458.4,399.4 459.8,403.6 459,405C458.2,406.4 452.8,408.9 451,409C449.2,409.1 446.3,407 446,406C445.7,405 447.5,403 449,402Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M449,402C450.5,401 455.6,398.6 457,399C458.4,399.4 459.8,403.6 459,405C458.2,406.4 452.8,408.9 451,409C449.2,409.1 446.3,407 446,406C445.7,405 447.5,403 449,402Z"/></g></g>
<g class="site fm L-facial" data-site="ear" data-layer="facial" data-tx="430" data-ty="417" data-name="耳 · 耳廓" data-code="F-02" tabindex="0" role="button" aria-label="耳 · 耳廓"><path d="M420,404C421.8,401.9 427.3,399.6 429,401C430.7,402.4 432,409.9 432,414C432,418.1 430.5,428 429,430C427.5,432 422.8,430 421,428C419.2,426 416.1,419.4 416,416C415.9,412.6 418.2,406.1 420,404Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M420,404C421.8,401.9 427.3,399.6 429,401C430.7,402.4 432,409.9 432,414C432,418.1 430.5,428 429,430C427.5,432 422.8,430 421,428C419.2,426 416.1,419.4 416,416C415.9,412.6 418.2,406.1 420,404Z"/></g></g>
<g class="site fm L-facial" data-site="nose" data-layer="facial" data-tx="470" data-ty="425" data-name="鼻 · 鼻腔" data-code="F-03" tabindex="0" role="button" aria-label="鼻 · 鼻腔"><path d="M464,414C465.8,411.8 474.2,411.8 476,414C477.8,416.2 477.8,426.9 477,430C476.2,433.1 472,436 470,436C468,436 463.8,433.1 463,430C462.2,426.9 462.2,416.2 464,414Z"/></g>
<g class="site fm L-facial" data-site="oral_cavity" data-layer="facial" data-tx="470" data-ty="458" data-name="口腔" data-code="F-04" tabindex="0" role="button" aria-label="口腔"><path d="M458,450C461.1,448.2 478.9,448.2 482,450C485.1,451.8 481.7,460.6 480,463C478.3,465.4 472.8,467 470,467C467.2,467 461.7,465.4 460,463C458.3,460.6 454.9,451.8 458,450Z"/></g>
<g class="site fm L-facial" data-site="pharynx" data-layer="facial" data-tx="470" data-ty="514" data-name="咽喉 · 咽后壁" data-code="F-05" tabindex="0" role="button" aria-label="咽喉 · 咽后壁"><path d="M463,506C465.2,503.9 474.8,503.9 477,506C479.2,508.1 480,518.2 479,521C478,523.8 472.5,526 470,526C467.5,526 462,523.8 461,521C460,518.2 460.8,508.1 463,506Z"/></g>
<g class="site fm L-facial" data-site="larynx" data-layer="facial" data-tx="470" data-ty="538" data-name="喉 · 声门" data-code="F-06" tabindex="0" role="button" aria-label="喉 · 声门"><path d="M464,528C465.8,526 474.2,526 476,528C477.8,530 477.8,539.5 477,542C476.2,544.5 472,546 470,546C468,546 463.8,544.5 463,542C462.2,539.5 462.2,530 464,528Z"/></g>

<g class="face-deco">
  <path d="M445,394 C451,389 459,390 463,395"/>
  <path d="M477,395 C481,390 489,389 495,394"/>
  <circle cx="452" cy="403" r="1.9"/><circle cx="488" cy="403" r="1.9"/>
  <path d="M464,428 C467,431 473,431 476,428"/>
  <path d="M470,440 L470,449"/>
  <path d="M456,458 C466,463 474,463 484,458"/>
</g>

</g>
<g class="layer layer--skin L-skin">
<g class="site sk L-skin" data-site="skin_cheek" data-layer="skin" data-tx="441.5" data-ty="451" data-name="面颊区" data-code="K-01" tabindex="0" role="button" aria-label="面颊区"><path d="M436,436C438.9,434.6 450,433.8 452,438C454,442.2 452,462.9 450,466C448,469.1 440.7,462.5 438,460C435.3,457.5 431.3,451.4 431,448C430.7,444.6 433.1,437.4 436,436Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M436,436C438.9,434.6 450,433.8 452,438C454,442.2 452,462.9 450,466C448,469.1 440.7,462.5 438,460C435.3,457.5 431.3,451.4 431,448C430.7,444.6 433.1,437.4 436,436Z"/></g></g>
<g class="site sk L-skin" data-site="skin_neck" data-layer="skin" data-tx="470" data-ty="530" data-name="颈部区" data-code="K-02" tabindex="0" role="button" aria-label="颈部区"><path d="M452,500C457.3,493.3 482.7,493.3 488,500C493.3,506.7 490.3,539.6 490,548C489.7,556.4 491,558.3 486,560C481,561.7 459,561.7 454,560C449,558.3 450.3,556.4 450,548C449.7,539.6 446.7,506.7 452,500Z"/></g>
<g class="site sk L-skin" data-site="skin_chest" data-layer="skin" data-tx="470" data-ty="613" data-name="前胸区" data-code="K-03" tabindex="0" role="button" aria-label="前胸区"><path d="M418,568C426.1,557.1 455.4,558 470,558C484.6,558 513.9,557.1 522,568C530.1,578.9 535.3,622 528,636C520.7,650 486.2,668 470,668C453.8,668 419.3,650 412,636C404.7,622 409.9,578.9 418,568Z"/></g>
<g class="site sk L-skin" data-site="skin_abdomen" data-layer="skin" data-tx="470" data-ty="804" data-name="腹部区" data-code="K-04" tabindex="0" role="button" aria-label="腹部区"><path d="M418,762C432.8,752.2 507.2,752.2 522,762C536.8,771.8 531.3,820.2 524,832C516.7,843.8 485.1,846 470,846C454.9,846 423.3,843.8 416,832C408.7,820.2 403.2,771.8 418,762Z"/></g>
<g class="site sk L-skin" data-site="skin_upper_arm" data-layer="skin" data-tx="369" data-ty="705" data-name="上臂区" data-code="K-05" tabindex="0" role="button" aria-label="上臂区"><path d="M354,648C361.6,639.3 390.4,635.9 396,644C401.6,652.1 395.7,689.5 394,706C392.3,722.5 389,753.6 384,762C379,770.4 363.9,773.8 358,766C352.1,758.2 342.6,722.5 342,706C341.4,689.5 346.4,656.7 354,648Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,648C361.6,639.3 390.4,635.9 396,644C401.6,652.1 395.7,689.5 394,706C392.3,722.5 389,753.6 384,762C379,770.4 363.9,773.8 358,766C352.1,758.2 342.6,722.5 342,706C341.4,689.5 346.4,656.7 354,648Z"/></g></g>
<g class="site sk L-skin" data-site="skin_forearm" data-layer="skin" data-tx="352" data-ty="839" data-name="前臂区" data-code="K-06" tabindex="0" role="button" aria-label="前臂区"><path d="M332,788C339.8,781 373.6,791 380,800C386.4,809 380,839.4 378,852C376,864.6 371,884.7 366,890C361,895.3 347.9,895.6 342,890C336.1,884.4 325.4,864.3 324,850C322.6,835.7 324.2,795 332,788Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M332,788C339.8,781 373.6,791 380,800C386.4,809 380,839.4 378,852C376,864.6 371,884.7 366,890C361,895.3 347.9,895.6 342,890C336.1,884.4 325.4,864.3 324,850C322.6,835.7 324.2,795 332,788Z"/></g></g>
<g class="site sk L-skin" data-site="skin_hand" data-layer="skin" data-tx="344" data-ty="942" data-name="手背区" data-code="K-07" tabindex="0" role="button" aria-label="手背区"><path d="M320,912C327.8,906.7 362.4,905.2 370,910C377.6,914.8 374.8,937.3 374,946C373.2,954.7 369.9,968.1 364,972C358.1,975.9 339,977.4 332,974C325,970.6 315.7,956.7 314,948C312.3,939.3 312.2,917.3 320,912Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M320,912C327.8,906.7 362.4,905.2 370,910C377.6,914.8 374.8,937.3 374,946C373.2,954.7 369.9,968.1 364,972C358.1,975.9 339,977.4 332,974C325,970.6 315.7,956.7 314,948C312.3,939.3 312.2,917.3 320,912Z"/></g></g>
<g class="site sk L-skin" data-site="skin_thigh" data-layer="skin" data-tx="430" data-ty="966" data-name="大腿区" data-code="K-08" tabindex="0" role="button" aria-label="大腿区"><path d="M396,880C405.8,861.2 451.9,868.8 462,878C472.1,887.2 468,927.2 468,946C468,964.8 464.5,996.9 462,1012C459.5,1027.1 457.6,1048.1 450,1054C442.4,1059.9 416.1,1059.9 408,1054C399.9,1048.1 393.7,1036.4 392,1012C390.3,987.6 386.2,898.8 396,880Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M396,880C405.8,861.2 451.9,868.8 462,878C472.1,887.2 468,927.2 468,946C468,964.8 464.5,996.9 462,1012C459.5,1027.1 457.6,1048.1 450,1054C442.4,1059.9 416.1,1059.9 408,1054C399.9,1048.1 393.7,1036.4 392,1012C390.3,987.6 386.2,898.8 396,880Z"/></g></g>
<g class="site sk L-skin" data-site="skin_shin" data-layer="skin" data-tx="423" data-ty="1186" data-name="小腿区" data-code="K-09" tabindex="0" role="button" aria-label="小腿区"><path d="M402,1098C408.7,1087.9 439.6,1087.1 446,1098C452.4,1108.9 448.8,1155.3 448,1176C447.2,1196.7 442.2,1232.3 440,1246C437.8,1259.7 435.9,1270.1 432,1274C428.1,1277.9 416.2,1278.8 412,1274C407.8,1269.2 404,1254.6 402,1240C400,1225.4 398,1189.9 398,1170C398,1150.1 395.3,1108.1 402,1098Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1098C408.7,1087.9 439.6,1087.1 446,1098C452.4,1108.9 448.8,1155.3 448,1176C447.2,1196.7 442.2,1232.3 440,1246C437.8,1259.7 435.9,1270.1 432,1274C428.1,1277.9 416.2,1278.8 412,1274C407.8,1269.2 404,1254.6 402,1240C400,1225.4 398,1189.9 398,1170C398,1150.1 395.3,1108.1 402,1098Z"/></g></g>
<g class="site sk L-skin" data-site="skin_foot" data-layer="skin" data-tx="421" data-ty="1324" data-name="足背区" data-code="K-10" tabindex="0" role="button" aria-label="足背区"><path d="M400,1308C406.4,1306 431,1305.2 438,1308C445,1310.8 449.4,1323.5 450,1328C450.6,1332.5 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.5 392,1322C392,1317.5 393.6,1310 400,1308Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1308C406.4,1306 431,1305.2 438,1308C445,1310.8 449.4,1323.5 450,1328C450.6,1332.5 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.5 392,1322C392,1317.5 393.6,1310 400,1308Z"/></g></g>
<g class="les-site" data-site="LS-01" data-name="湿疹样斑块 · 钱币状" data-code="LS-01" data-status="活动中" data-tx="584" data-ty="846" tabindex="0" role="button" aria-label="湿疹样斑块 · 钱币状 · 斑块"><circle class="les-halo" cx="584" cy="846" r="9"/><circle class="les-ring" cx="584" cy="846" r="6.6"/><circle class="les" cx="584" cy="846" r="3.4"/><text class="les-num" x="592.4" y="839.8">L01</text></g>
<g class="les-site" data-site="LS-02" data-name="色素减退斑" data-code="LS-02" data-status="稳定" data-tx="499" data-ty="449" tabindex="0" role="button" aria-label="色素减退斑 · 白斑"><circle class="les-halo" cx="499" cy="449" r="9"/><circle class="les-ring" cx="499" cy="449" r="6.6"/><circle class="les" cx="499" cy="449" r="3.4"/><text class="les-num" x="507.4" y="442.8">L02</text></g>
<g class="les-site" data-site="LS-03" data-name="瘙痒性红斑 · 抓痕" data-code="LS-03" data-status="活动中" data-tx="423" data-ty="1180" tabindex="0" role="button" aria-label="瘙痒性红斑 · 抓痕 · 红斑"><circle class="les-halo" cx="423" cy="1180" r="9"/><circle class="les-ring" cx="423" cy="1180" r="6.6"/><circle class="les" cx="423" cy="1180" r="3.4"/><text class="les-num" x="431.4" y="1173.8">L03</text></g>

</g>
<g class="leads">
<path class="lead L-surface" data-lead="head_parietal" d="M294,356 L373,356 L452,356"/>
<path class="lead L-surface" data-lead="head_forehead" d="M294,380 L378,377.5 L462,375"/>
<path class="lead L-surface" data-lead="head_temple" d="M294,428 L363,418 L432,408"/>
<path class="lead L-surface" data-lead="head_face" d="M294,500 L369.5,466 L445,432"/>
<path class="lead L-surface" data-lead="head_cheek" d="M294,524 L367.5,487 L441,450"/>
<path class="lead L-surface" data-lead="head_jaw" d="M294,548 L368,514.5 L442,481"/>
<path class="lead L-surface" data-lead="head_chin" d="M294,572 L382,532.5 L470,493"/>
<path class="lead L-surface" data-lead="neck" d="M294,596 L387,572 L480,548"/>
<path class="lead L-surface" data-lead="chest" d="M642,696 L556,653 L470,610"/>
<path class="lead L-surface" data-lead="breast" d="M294,716 L378,689 L462,662"/>
<path class="lead L-surface" data-lead="axilla" d="M294,668 L354,657 L414,646"/>
<path class="lead L-surface" data-lead="epigastrium" d="M642,912 L556,819 L470,726"/>
<path class="lead L-surface" data-lead="abdomen" d="M642,1080 L556,941 L470,802"/>
<path class="lead L-surface" data-lead="flank" d="M294,788 L349,782 L404,776"/>
<path class="lead L-surface" data-lead="inguinal" d="M294,932 L363.5,896 L433,860"/>
<path class="lead L-surface" data-lead="pubic" d="M642,1176 L556,1019 L470,862"/>
<path class="lead L-surface" data-lead="perineum" d="M642,1296 L556,1099 L470,902"/>
<path class="lead L-surface" data-lead="shoulder" d="M294,644 L339,625 L384,606"/>
<path class="lead L-surface" data-lead="upper_arm" d="M294,764 L335,734 L376,704"/>
<path class="lead L-surface" data-lead="elbow" d="M294,812 L330,796 L366,780"/>
<path class="lead L-surface" data-lead="forearm" d="M294,908 L325,874 L356,840"/>
<path class="lead L-surface" data-lead="wrist" d="M294,980 L322,941 L350,902"/>
<path class="lead L-surface" data-lead="hand" d="M294,1028 L321,987 L348,946"/>
<path class="lead L-surface" data-lead="finger" d="M294,1124 L321,1055 L348,986"/>
<path class="lead L-surface" data-lead="thigh" d="M294,1076 L361,1021 L428,966"/>
<path class="lead L-surface" data-lead="knee" d="M294,1172 L359.5,1124 L425,1076"/>
<path class="lead L-surface" data-lead="shin" d="M294,1196 L358.5,1188 L423,1180"/>
<path class="lead L-surface" data-lead="ankle" d="M294,1294 L357,1294 L420,1294"/>
<path class="lead L-surface" data-lead="foot" d="M294,1366 L357,1346 L420,1326"/>
<path class="lead L-surface" data-lead="toe" d="M294,1390 L357,1364.5 L420,1339"/>
<path class="lead L-facial" data-lead="eye" d="M294,404 L373.5,403.5 L453,403"/>
<path class="lead L-facial" data-lead="ear" d="M294,452 L362,434.5 L430,417"/>
<path class="lead L-facial" data-lead="nose" d="M294,476 L382,450.5 L470,425"/>
<path class="lead L-facial" data-lead="oral_cavity" d="M642,552 L556,505 L470,458"/>
<path class="lead L-facial" data-lead="pharynx" d="M642,576 L556,545 L470,514"/>
<path class="lead L-facial" data-lead="larynx" d="M642,648 L556,593 L470,538"/>
<path class="lead L-organs" data-lead="thyroid" d="M642,600 L556,557 L470,514"/>
<path class="lead L-organs" data-lead="trachea" d="M642,672 L556,619 L470,566"/>
<path class="lead L-organs" data-lead="esophagus" d="M642,720 L556,665 L470,610"/>
<path class="lead L-organs" data-lead="lung_r" d="M294,692 L366,669 L438,646"/>
<path class="lead L-organs" data-lead="lung_l" d="M642,816 L572,731 L502,646"/>
<path class="lead L-organs" data-lead="heart" d="M642,840 L559,754 L476,668"/>
<path class="lead L-organs" data-lead="liver" d="M642,864 L547,792 L452,720"/>
<path class="lead L-organs" data-lead="gallbladder" d="M642,984 L539.5,867 L437,750"/>
<path class="lead L-organs" data-lead="stomach" d="M642,936 L571,833 L500,730"/>
<path class="lead L-organs" data-lead="spleen" d="M642,888 L528,804 L414,720"/>
<path class="lead L-organs" data-lead="pancreas" d="M642,1008 L556,882 L470,756"/>
<path class="lead L-organs" data-lead="small_intestine" d="M642,1104 L556,955 L470,806"/>
<path class="lead L-organs" data-lead="large_intestine" d="M642,1032 L560,902 L478,772"/>
<path class="lead L-organs" data-lead="appendix" d="M642,1152 L534.5,1002 L427,852"/>
<path class="lead L-organs" data-lead="bladder" d="M642,1200 L556,1031 L470,862"/>
<path class="lead L-organs" data-lead="uterus" d="M642,1248 L556,1067 L470,886"/>
<path class="lead L-organs" data-lead="ovary" d="M642,1224 L543,1050 L444,876"/>
<path class="lead L-organs" data-lead="prostate" d="M642,1272 L556,1085 L470,898"/>
<path class="lead L-skeleton" data-lead="skull" d="M642,528 L556,474 L470,420"/>
<path class="lead L-skeleton" data-lead="cervical" d="M642,624 L556,579 L470,534"/>
<path class="lead L-skeleton" data-lead="thoracic" d="M642,744 L556,689 L470,634"/>
<path class="lead L-skeleton" data-lead="lumbar" d="M642,960 L556,848 L470,736"/>
<path class="lead L-skeleton" data-lead="sacrum" d="M642,1056 L556,928 L470,800"/>
<path class="lead L-skeleton" data-lead="coccyx" d="M642,1128 L556,980.5 L470,833"/>
<path class="lead L-skeleton" data-lead="ribs" d="M642,768 L581,704 L520,640"/>
<path class="lead L-skeleton" data-lead="sternum" d="M642,792 L556,718 L470,644"/>
<path class="lead L-skeleton" data-lead="clavicle" d="M294,620 L372,595.5 L450,571"/>
<path class="lead L-skeleton" data-lead="humerus" d="M294,740 L335,711 L376,682"/>
<path class="lead L-skeleton" data-lead="radius" d="M294,860 L325,841 L356,822"/>
<path class="lead L-skeleton" data-lead="ulna" d="M294,884 L335,853 L376,822"/>
<path class="lead L-skeleton" data-lead="carpals" d="M294,956 L329.5,924.5 L365,893"/>
<path class="lead L-skeleton" data-lead="metacarpals" d="M294,1004 L329.5,967 L365,930"/>
<path class="lead L-skeleton" data-lead="phalanges" d="M294,1100 L329.5,1035 L365,970"/>
<path class="lead L-skeleton" data-lead="pelvis_bone" d="M294,836 L359,821 L424,806"/>
<path class="lead L-skeleton" data-lead="femur" d="M294,1052 L359,1006 L424,960"/>
<path class="lead L-skeleton" data-lead="patella" d="M294,1148 L356.5,1104 L419,1060"/>
<path class="lead L-skeleton" data-lead="tibia" d="M294,1220 L357.5,1200 L421,1180"/>
<path class="lead L-skeleton" data-lead="fibula" d="M294,1244 L367.5,1217 L441,1190"/>
<path class="lead L-skeleton" data-lead="tarsals" d="M294,1318 L355.5,1307.5 L417,1297"/>
<path class="lead L-skeleton" data-lead="metatarsals" d="M294,1342 L355,1332 L416,1322"/>
<path class="lead L-skeleton" data-lead="toe_bones" d="M294,1414 L355.5,1377.5 L417,1341"/>
</g>
<g class="lbl-col" data-col="surface"><g class="lbl-cluster">
<g class="lbl lbl--surface L-surface" data-site="head_parietal" data-layer="surface" data-side="L" data-y0="356" data-ax="452" data-ay="356" tabindex="0"><text x="288" y="359.2" text-anchor="end"><tspan class="cd">S-01</tspan><tspan dx="5">顶部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_forehead" data-layer="surface" data-side="L" data-y0="380" data-ax="462" data-ay="375" tabindex="0"><text x="288" y="383.2" text-anchor="end"><tspan class="cd">S-02</tspan><tspan dx="5">额部 · 额窦区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_temple" data-layer="surface" data-side="L" data-y0="428" data-ax="432" data-ay="408" tabindex="0"><text x="288" y="431.2" text-anchor="end"><tspan class="cd">S-03</tspan><tspan dx="5">颞部 · 颞动脉</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_face" data-layer="surface" data-side="L" data-y0="500" data-ax="445" data-ay="432" tabindex="0"><text x="288" y="503.2" text-anchor="end"><tspan class="cd">S-04</tspan><tspan dx="5">面部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_cheek" data-layer="surface" data-side="L" data-y0="524" data-ax="441" data-ay="450" tabindex="0"><text x="288" y="527.2" text-anchor="end"><tspan class="cd">S-05</tspan><tspan dx="5">颊部 · 腮腺区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_jaw" data-layer="surface" data-side="L" data-y0="548" data-ax="442" data-ay="481" tabindex="0"><text x="288" y="551.2" text-anchor="end"><tspan class="cd">S-06</tspan><tspan dx="5">下颌 · 咬肌区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="head_chin" data-layer="surface" data-side="L" data-y0="572" data-ax="470" data-ay="493" tabindex="0"><text x="288" y="575.2" text-anchor="end"><tspan class="cd">S-07</tspan><tspan dx="5">颏部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="neck" data-layer="surface" data-side="L" data-y0="596" data-ax="480" data-ay="548" tabindex="0"><text x="288" y="599.2" text-anchor="end"><tspan class="cd">S-09</tspan><tspan dx="5">颈部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="chest" data-layer="surface" data-side="R" data-y0="696" data-ax="470" data-ay="610" tabindex="0"><text x="648" y="699.2" text-anchor="start"><tspan class="cd">S-10</tspan><tspan dx="5">胸部 · 前胸</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="breast" data-layer="surface" data-side="L" data-y0="716" data-ax="462" data-ay="662" tabindex="0"><text x="288" y="719.2" text-anchor="end"><tspan class="cd">S-11</tspan><tspan dx="5">乳房 · 乳腺区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="axilla" data-layer="surface" data-side="L" data-y0="668" data-ax="414" data-ay="646" tabindex="0"><text x="288" y="671.2" text-anchor="end"><tspan class="cd">S-12</tspan><tspan dx="5">腋窝</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="epigastrium" data-layer="surface" data-side="R" data-y0="912" data-ax="470" data-ay="726" tabindex="0"><text x="648" y="915.2" text-anchor="start"><tspan class="cd">S-13</tspan><tspan dx="5">上腹 · 心窝</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="abdomen" data-layer="surface" data-side="R" data-y0="1080" data-ax="470" data-ay="802" tabindex="0"><text x="648" y="1083.2" text-anchor="start"><tspan class="cd">S-14</tspan><tspan dx="5">腹部 · 脐周</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="flank" data-layer="surface" data-side="L" data-y0="788" data-ax="404" data-ay="776" tabindex="0"><text x="288" y="791.2" text-anchor="end"><tspan class="cd">S-15</tspan><tspan dx="5">腰侧 · 胁肋</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="inguinal" data-layer="surface" data-side="L" data-y0="932" data-ax="433" data-ay="860" tabindex="0"><text x="288" y="935.2" text-anchor="end"><tspan class="cd">S-16</tspan><tspan dx="5">腹股沟</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="pubic" data-layer="surface" data-side="R" data-y0="1176" data-ax="470" data-ay="862" tabindex="0"><text x="648" y="1179.2" text-anchor="start"><tspan class="cd">S-17</tspan><tspan dx="5">耻骨区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="perineum" data-layer="surface" data-side="R" data-y0="1296" data-ax="470" data-ay="902" tabindex="0"><text x="648" y="1299.2" text-anchor="start"><tspan class="cd">S-18</tspan><tspan dx="5">会阴</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="shoulder" data-layer="surface" data-side="L" data-y0="644" data-ax="384" data-ay="606" tabindex="0"><text x="288" y="647.2" text-anchor="end"><tspan class="cd">S-23</tspan><tspan dx="5">肩部 · 三角肌</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="upper_arm" data-layer="surface" data-side="L" data-y0="764" data-ax="376" data-ay="704" tabindex="0"><text x="288" y="767.2" text-anchor="end"><tspan class="cd">S-24</tspan><tspan dx="5">上臂</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="elbow" data-layer="surface" data-side="L" data-y0="812" data-ax="366" data-ay="780" tabindex="0"><text x="288" y="815.2" text-anchor="end"><tspan class="cd">S-25</tspan><tspan dx="5">肘部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="forearm" data-layer="surface" data-side="L" data-y0="908" data-ax="356" data-ay="840" tabindex="0"><text x="288" y="911.2" text-anchor="end"><tspan class="cd">S-26</tspan><tspan dx="5">前臂</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="wrist" data-layer="surface" data-side="L" data-y0="980" data-ax="350" data-ay="902" tabindex="0"><text x="288" y="983.2" text-anchor="end"><tspan class="cd">S-27</tspan><tspan dx="5">腕部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="hand" data-layer="surface" data-side="L" data-y0="1028" data-ax="348" data-ay="946" tabindex="0"><text x="288" y="1031.2" text-anchor="end"><tspan class="cd">S-28</tspan><tspan dx="5">手</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="finger" data-layer="surface" data-side="L" data-y0="1124" data-ax="348" data-ay="986" tabindex="0"><text x="288" y="1127.2" text-anchor="end"><tspan class="cd">S-29</tspan><tspan dx="5">手指</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="thigh" data-layer="surface" data-side="L" data-y0="1076" data-ax="428" data-ay="966" tabindex="0"><text x="288" y="1079.2" text-anchor="end"><tspan class="cd">S-30</tspan><tspan dx="5">大腿</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="knee" data-layer="surface" data-side="L" data-y0="1172" data-ax="425" data-ay="1076" tabindex="0"><text x="288" y="1175.2" text-anchor="end"><tspan class="cd">S-31</tspan><tspan dx="5">膝部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="shin" data-layer="surface" data-side="L" data-y0="1196" data-ax="423" data-ay="1180" tabindex="0"><text x="288" y="1199.2" text-anchor="end"><tspan class="cd">S-32</tspan><tspan dx="5">小腿</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="ankle" data-layer="surface" data-side="L" data-y0="1294" data-ax="420" data-ay="1294" tabindex="0"><text x="288" y="1297.2" text-anchor="end"><tspan class="cd">S-33</tspan><tspan dx="5">踝部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="foot" data-layer="surface" data-side="L" data-y0="1366" data-ax="420" data-ay="1326" tabindex="0"><text x="288" y="1369.2" text-anchor="end"><tspan class="cd">S-34</tspan><tspan dx="5">足 · 足背／足底</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="toe" data-layer="surface" data-side="L" data-y0="1390" data-ax="420" data-ay="1339" tabindex="0"><text x="288" y="1393.2" text-anchor="end"><tspan class="cd">S-35</tspan><tspan dx="5">脚趾</tspan></text></g>
</g></g>
<g class="lbl-col" data-col="facial"><g class="lbl-cluster">
<g class="lbl lbl--facial L-facial" data-site="eye" data-layer="facial" data-side="L" data-y0="404" data-ax="453" data-ay="403" tabindex="0"><text x="288" y="407.2" text-anchor="end"><tspan class="cd">F-01</tspan><tspan dx="5">眼 · 眼球与眼睑</tspan></text></g>
<g class="lbl lbl--facial L-facial" data-site="ear" data-layer="facial" data-side="L" data-y0="452" data-ax="430" data-ay="417" tabindex="0"><text x="288" y="455.2" text-anchor="end"><tspan class="cd">F-02</tspan><tspan dx="5">耳 · 耳廓</tspan></text></g>
<g class="lbl lbl--facial L-facial" data-site="nose" data-layer="facial" data-side="L" data-y0="476" data-ax="470" data-ay="425" tabindex="0"><text x="288" y="479.2" text-anchor="end"><tspan class="cd">F-03</tspan><tspan dx="5">鼻 · 鼻腔</tspan></text></g>
<g class="lbl lbl--facial L-facial" data-site="oral_cavity" data-layer="facial" data-side="R" data-y0="552" data-ax="470" data-ay="458" tabindex="0"><text x="648" y="555.2" text-anchor="start"><tspan class="cd">F-04</tspan><tspan dx="5">口腔</tspan></text></g>
<g class="lbl lbl--facial L-facial" data-site="pharynx" data-layer="facial" data-side="R" data-y0="576" data-ax="470" data-ay="514" tabindex="0"><text x="648" y="579.2" text-anchor="start"><tspan class="cd">F-05</tspan><tspan dx="5">咽喉 · 咽后壁</tspan></text></g>
<g class="lbl lbl--facial L-facial" data-site="larynx" data-layer="facial" data-side="R" data-y0="648" data-ax="470" data-ay="538" tabindex="0"><text x="648" y="651.2" text-anchor="start"><tspan class="cd">F-06</tspan><tspan dx="5">喉 · 声门</tspan></text></g>
</g></g>
<g class="lbl-col" data-col="organs"><g class="lbl-cluster">
<g class="lbl lbl--organs L-organs" data-site="thyroid" data-layer="organs" data-side="R" data-y0="600" data-ax="470" data-ay="514" tabindex="0"><text x="648" y="603.2" text-anchor="start"><tspan class="cd">O-01</tspan><tspan dx="5">甲状腺</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="trachea" data-layer="organs" data-side="R" data-y0="672" data-ax="470" data-ay="566" tabindex="0"><text x="648" y="675.2" text-anchor="start"><tspan class="cd">O-02</tspan><tspan dx="5">气管</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="esophagus" data-layer="organs" data-side="R" data-y0="720" data-ax="470" data-ay="610" tabindex="0"><text x="648" y="723.2" text-anchor="start"><tspan class="cd">O-03</tspan><tspan dx="5">食管</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="lung_r" data-layer="organs" data-side="L" data-y0="692" data-ax="438" data-ay="646" tabindex="0"><text x="288" y="695.2" text-anchor="end"><tspan class="cd">O-04</tspan><tspan dx="5">肺（右）</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="lung_l" data-layer="organs" data-side="R" data-y0="816" data-ax="502" data-ay="646" tabindex="0"><text x="648" y="819.2" text-anchor="start"><tspan class="cd">O-05</tspan><tspan dx="5">肺（左）</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="heart" data-layer="organs" data-side="R" data-y0="840" data-ax="476" data-ay="668" tabindex="0"><text x="648" y="843.2" text-anchor="start"><tspan class="cd">O-06</tspan><tspan dx="5">心脏</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="liver" data-layer="organs" data-side="R" data-y0="864" data-ax="452" data-ay="720" tabindex="0"><text x="648" y="867.2" text-anchor="start"><tspan class="cd">O-07</tspan><tspan dx="5">肝脏</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="gallbladder" data-layer="organs" data-side="R" data-y0="984" data-ax="437" data-ay="750" tabindex="0"><text x="648" y="987.2" text-anchor="start"><tspan class="cd">O-08</tspan><tspan dx="5">胆囊</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="stomach" data-layer="organs" data-side="R" data-y0="936" data-ax="500" data-ay="730" tabindex="0"><text x="648" y="939.2" text-anchor="start"><tspan class="cd">O-09</tspan><tspan dx="5">胃</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="spleen" data-layer="organs" data-side="R" data-y0="888" data-ax="414" data-ay="720" tabindex="0"><text x="648" y="891.2" text-anchor="start"><tspan class="cd">O-10</tspan><tspan dx="5">脾脏</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="pancreas" data-layer="organs" data-side="R" data-y0="1008" data-ax="470" data-ay="756" tabindex="0"><text x="648" y="1011.2" text-anchor="start"><tspan class="cd">O-11</tspan><tspan dx="5">胰腺</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="small_intestine" data-layer="organs" data-side="R" data-y0="1104" data-ax="470" data-ay="806" tabindex="0"><text x="648" y="1107.2" text-anchor="start"><tspan class="cd">O-12</tspan><tspan dx="5">小肠</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="large_intestine" data-layer="organs" data-side="R" data-y0="1032" data-ax="478" data-ay="772" tabindex="0"><text x="648" y="1035.2" text-anchor="start"><tspan class="cd">O-13</tspan><tspan dx="5">大肠</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="appendix" data-layer="organs" data-side="R" data-y0="1152" data-ax="427" data-ay="852" tabindex="0"><text x="648" y="1155.2" text-anchor="start"><tspan class="cd">O-14</tspan><tspan dx="5">阑尾</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="bladder" data-layer="organs" data-side="R" data-y0="1200" data-ax="470" data-ay="862" tabindex="0"><text x="648" y="1203.2" text-anchor="start"><tspan class="cd">O-15</tspan><tspan dx="5">膀胱</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="uterus" data-layer="organs" data-side="R" data-y0="1248" data-ax="470" data-ay="886" tabindex="0"><text x="648" y="1251.2" text-anchor="start"><tspan class="cd">O-16</tspan><tspan dx="5">子宫</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="ovary" data-layer="organs" data-side="R" data-y0="1224" data-ax="444" data-ay="876" tabindex="0"><text x="648" y="1227.2" text-anchor="start"><tspan class="cd">O-17</tspan><tspan dx="5">卵巢</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="prostate" data-layer="organs" data-side="R" data-y0="1272" data-ax="470" data-ay="898" tabindex="0"><text x="648" y="1275.2" text-anchor="start"><tspan class="cd">O-18</tspan><tspan dx="5">前列腺</tspan></text></g>
</g></g>
<g class="lbl-col" data-col="skeleton"><g class="lbl-cluster">
<g class="lbl lbl--skeleton L-skeleton" data-site="skull" data-layer="skeleton" data-side="R" data-y0="528" data-ax="470" data-ay="420" tabindex="0"><text x="648" y="531.2" text-anchor="start"><tspan class="cd">B-01</tspan><tspan dx="5">颅骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="cervical" data-layer="skeleton" data-side="R" data-y0="624" data-ax="470" data-ay="534" tabindex="0"><text x="648" y="627.2" text-anchor="start"><tspan class="cd">B-02</tspan><tspan dx="5">颈椎 · 7 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="thoracic" data-layer="skeleton" data-side="R" data-y0="744" data-ax="470" data-ay="634" tabindex="0"><text x="648" y="747.2" text-anchor="start"><tspan class="cd">B-03</tspan><tspan dx="5">胸椎 · 12 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="lumbar" data-layer="skeleton" data-side="R" data-y0="960" data-ax="470" data-ay="736" tabindex="0"><text x="648" y="963.2" text-anchor="start"><tspan class="cd">B-04</tspan><tspan dx="5">腰椎 · 5 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="sacrum" data-layer="skeleton" data-side="R" data-y0="1056" data-ax="470" data-ay="800" tabindex="0"><text x="648" y="1059.2" text-anchor="start"><tspan class="cd">B-05</tspan><tspan dx="5">骶骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="coccyx" data-layer="skeleton" data-side="R" data-y0="1128" data-ax="470" data-ay="833" tabindex="0"><text x="648" y="1131.2" text-anchor="start"><tspan class="cd">B-06</tspan><tspan dx="5">尾骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="ribs" data-layer="skeleton" data-side="R" data-y0="768" data-ax="520" data-ay="640" tabindex="0"><text x="648" y="771.2" text-anchor="start"><tspan class="cd">B-07</tspan><tspan dx="5">肋骨 · 12 对</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="sternum" data-layer="skeleton" data-side="R" data-y0="792" data-ax="470" data-ay="644" tabindex="0"><text x="648" y="795.2" text-anchor="start"><tspan class="cd">B-08</tspan><tspan dx="5">胸骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="clavicle" data-layer="skeleton" data-side="L" data-y0="620" data-ax="450" data-ay="571" tabindex="0"><text x="288" y="623.2" text-anchor="end"><tspan class="cd">B-10</tspan><tspan dx="5">锁骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="humerus" data-layer="skeleton" data-side="L" data-y0="740" data-ax="376" data-ay="682" tabindex="0"><text x="288" y="743.2" text-anchor="end"><tspan class="cd">B-11</tspan><tspan dx="5">肱骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="radius" data-layer="skeleton" data-side="L" data-y0="860" data-ax="356" data-ay="822" tabindex="0"><text x="288" y="863.2" text-anchor="end"><tspan class="cd">B-12</tspan><tspan dx="5">桡骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="ulna" data-layer="skeleton" data-side="L" data-y0="884" data-ax="376" data-ay="822" tabindex="0"><text x="288" y="887.2" text-anchor="end"><tspan class="cd">B-13</tspan><tspan dx="5">尺骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="carpals" data-layer="skeleton" data-side="L" data-y0="956" data-ax="365" data-ay="893" tabindex="0"><text x="288" y="959.2" text-anchor="end"><tspan class="cd">B-14</tspan><tspan dx="5">腕骨 · 8 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="metacarpals" data-layer="skeleton" data-side="L" data-y0="1004" data-ax="365" data-ay="930" tabindex="0"><text x="288" y="1007.2" text-anchor="end"><tspan class="cd">B-15</tspan><tspan dx="5">掌骨 · 5 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="phalanges" data-layer="skeleton" data-side="L" data-y0="1100" data-ax="365" data-ay="970" tabindex="0"><text x="288" y="1103.2" text-anchor="end"><tspan class="cd">B-16</tspan><tspan dx="5">指骨 · 14 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="pelvis_bone" data-layer="skeleton" data-side="L" data-y0="836" data-ax="424" data-ay="806" tabindex="0"><text x="288" y="839.2" text-anchor="end"><tspan class="cd">B-17</tspan><tspan dx="5">骨盆 · 髋骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="femur" data-layer="skeleton" data-side="L" data-y0="1052" data-ax="424" data-ay="960" tabindex="0"><text x="288" y="1055.2" text-anchor="end"><tspan class="cd">B-18</tspan><tspan dx="5">股骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="patella" data-layer="skeleton" data-side="L" data-y0="1148" data-ax="419" data-ay="1060" tabindex="0"><text x="288" y="1151.2" text-anchor="end"><tspan class="cd">B-19</tspan><tspan dx="5">髌骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="tibia" data-layer="skeleton" data-side="L" data-y0="1220" data-ax="421" data-ay="1180" tabindex="0"><text x="288" y="1223.2" text-anchor="end"><tspan class="cd">B-20</tspan><tspan dx="5">胫骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="fibula" data-layer="skeleton" data-side="L" data-y0="1244" data-ax="441" data-ay="1190" tabindex="0"><text x="288" y="1247.2" text-anchor="end"><tspan class="cd">B-21</tspan><tspan dx="5">腓骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="tarsals" data-layer="skeleton" data-side="L" data-y0="1318" data-ax="417" data-ay="1297" tabindex="0"><text x="288" y="1321.2" text-anchor="end"><tspan class="cd">B-22</tspan><tspan dx="5">跗骨 · 7 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="metatarsals" data-layer="skeleton" data-side="L" data-y0="1342" data-ax="416" data-ay="1322" tabindex="0"><text x="288" y="1345.2" text-anchor="end"><tspan class="cd">B-23</tspan><tspan dx="5">跖骨 · 5 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="toe_bones" data-layer="skeleton" data-side="L" data-y0="1414" data-ax="417" data-ay="1341" tabindex="0"><text x="288" y="1417.2" text-anchor="end"><tspan class="cd">B-24</tspan><tspan dx="5">趾骨 · 14 块</tspan></text></g>
</g></g>
</g>
<g class="bm-view" data-view="back" transform="translate(0,-92)">
<g class="layer layer--surface L-surface">
<g class="body-glow" filter="url(#blurSm)" stroke="#DCEBF9" stroke-width="12" fill="#F3F9FE"><path d="M470,350C491,350 508,367 511,392C513,413 509,440 499,460C490,477 480,486 470,486C460,486 450,477 441,460C431,440 427,413 429,392C432,367 449,350 470,350Z"/><path d="M453,474C456,490 458,510 457,528C456,534 454,538 452,540L488,540C486,538 484,534 483,528C482,510 484,490 487,474Z"/><path d="M470,528C450,528 436,534 424,540C406,547 390,552 380,560C374,566 378,588 385,608C392,628 397,642 400,660C403,684 407,704 411,724C414,740 414,754 410,768C405,788 402,810 403,832C404,848 408,860 416,868C426,877 446,881 470,881C494,881 514,877 524,868C532,860 536,848 537,832C538,810 535,788 530,768C526,754 526,740 529,724C533,704 537,684 540,660C543,642 548,628 555,608C562,588 566,566 560,560C550,552 534,547 516,540C504,534 490,528 470,528Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/><path d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z" transform="translate(940,0) scale(-1,1)"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/><path d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z" transform="translate(940,0) scale(-1,1)"/></g>
<g class="skin-layer">
<path class="skin" d="M470,350C491,350 508,367 511,392C513,413 509,440 499,460C490,477 480,486 470,486C460,486 450,477 441,460C431,440 427,413 429,392C432,367 449,350 470,350Z"/>
<ellipse class="skin" cx="427.5" cy="412" rx="3.6" ry="9"/>
<ellipse class="skin" cx="512.5" cy="412" rx="3.6" ry="9"/>
<path class="skin" d="M453,474C456,490 458,510 457,528C456,534 454,538 452,540L488,540C486,538 484,534 483,528C482,510 484,490 487,474Z"/>
<path class="skin" d="M470,528C450,528 436,534 424,540C406,547 390,552 380,560C374,566 378,588 385,608C392,628 397,642 400,660C403,684 407,704 411,724C414,740 414,754 410,768C405,788 402,810 403,832C404,848 408,860 416,868C426,877 446,881 470,881C494,881 514,877 524,868C532,860 536,848 537,832C538,810 535,788 530,768C526,754 526,740 529,724C533,704 537,684 540,660C543,642 548,628 555,608C562,588 566,566 560,560C550,552 534,547 516,540C504,534 490,528 470,528Z"/>
<path class="skin" d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/>
<g transform="translate(940,0) scale(-1,1)"><path class="skin" d="M383,558C373,557 358,563 350,575C343,586 343,602 343,618C343,640 339,662 337,686C335,710 332,738 330,766C328,794 326,824 325,854C324,876 322,896 320,914C318,934 316,958 319,974C322,987 332,995 343,995C356,995 365,990 368,979C371,966 370,944 369,926C368,908 366,894 366,884C366,870 368,856 370,842C374,818 379,792 384,764C388,740 392,716 395,692C398,668 401,646 400,624C399,604 397,586 392,572C389,562 387,559 383,558Z"/></g>
<path class="skin" d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/>
<g transform="translate(940,0) scale(-1,1)"><path class="skin" d="M442,864C426,862 412,868 404,880C398,896 402,930 405,962C407,994 409,1028 411,1054C407,1066 403,1078 405,1092C407,1112 404,1142 402,1176C400,1210 402,1246 404,1274C402,1288 397,1304 392,1320C387,1334 396,1341 410,1341C424,1341 439,1341 447,1336C452,1330 449,1314 444,1300C440,1288 438,1282 438,1274C442,1246 446,1212 447,1180C448,1148 448,1120 446,1096C444,1080 448,1068 454,1058C462,1044 466,1020 467,990C468,960 469,930 470,900C470,884 462,870 442,864Z"/></g>
</g>
<g class="shade" clip-path="url(#clipBody)"><rect x="300" y="330" width="340" height="1030" fill="url(#gShadeH)"/><rect x="300" y="330" width="340" height="1030" fill="url(#gShadeV)"/><ellipse cx="424" cy="640" rx="96" ry="170" fill="#fff" fill-opacity=".5" filter="url(#blurLg)"/><ellipse cx="424" cy="990" rx="52" ry="150" fill="#fff" fill-opacity=".35" filter="url(#blurLg)"/></g>

<g class="scanline">
  <path d="M470,570 L470,1010"/>
  <path d="M410,790 C434,812 456,822 470,822 C484,822 504,812 528,790"/>
  <path d="M410,846 C436,866 456,874 470,874 C484,874 504,866 530,846"/>
  <g transform="translate(940,0) scale(-1,1)">
    <path d="M432,590 C442,614 442,644 438,668"/>
    <path d="M412,900 C424,930 426,980 424,1010"/>
    <path d="M406,1110 C418,1150 420,1200 418,1240"/>
    <path d="M376,596 C390,608 394,622 390,640"/>
    <path d="M368,662 C380,682 382,712 374,736"/>
  </g>
</g>
<g class="site zone L-surface" data-site="head_occiput" data-layer="surface" data-tx="470" data-ty="388" data-name="枕部" data-code="S-08" tabindex="0" role="button" aria-label="枕部"><path d="M432,360C443.2,353.8 496.8,353.8 508,360C519.2,366.2 513.7,395.6 512,404C510.3,412.4 505.5,417.8 496,420C486.5,422.2 453.5,422.2 444,420C434.5,417.8 429.7,412.4 428,404C426.3,395.6 420.8,366.2 432,360Z"/></g>
<g class="site zone L-surface" data-site="neck" data-layer="surface" data-tx="480" data-ty="548" data-name="颈部" data-code="S-09" tabindex="0" role="button" aria-label="颈部"><path d="M452,496C457.6,488.7 482.4,488.7 488,496C493.6,503.3 492.3,538.8 492,548C491.7,557.2 491.3,560 486,562C480.7,564 459.3,564 454,562C448.7,560 448.3,557.2 448,548C447.7,538.8 446.4,503.3 452,496Z"/></g>
<g class="site zone L-surface" data-site="axilla" data-layer="surface" data-tx="414" data-ty="646" data-name="腋窝" data-code="S-12" tabindex="0" role="button" aria-label="腋窝"><path d="M404,630C406,624.5 419.1,622.1 422,626C424.9,629.9 427,652.5 425,658C423,663.5 410.9,668.9 408,665C405.1,661.1 402,635.5 404,630Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M404,630C406,624.5 419.1,622.1 422,626C424.9,629.9 427,652.5 425,658C423,663.5 410.9,668.9 408,665C405.1,661.1 402,635.5 404,630Z"/></g></g>
<g class="site zone L-surface" data-site="flank" data-layer="surface" data-tx="404" data-ty="776" data-name="腰侧 · 胁肋" data-code="S-15" tabindex="0" role="button" aria-label="腰侧 · 胁肋"><path d="M400,730C402.8,719.1 412.6,723.1 414,736C415.4,748.9 412.8,811.1 410,822C407.2,832.9 395.4,826.9 394,814C392.6,801.1 397.2,740.9 400,730Z"/></g>
<g class="site zone L-surface" data-site="inguinal" data-layer="surface" data-tx="433" data-ty="860" data-name="腹股沟" data-code="S-16" tabindex="0" role="button" aria-label="腹股沟"><path d="M414,842C419.9,838.1 446.7,832.4 452,838C457.3,843.6 455.9,875.3 452,882C448.1,888.7 429.9,888.2 424,886C418.1,883.8 411.4,872.2 410,866C408.6,859.8 408.1,845.9 414,842Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M414,842C419.9,838.1 446.7,832.4 452,838C457.3,843.6 455.9,875.3 452,882C448.1,888.7 429.9,888.2 424,886C418.1,883.8 411.4,872.2 410,866C408.6,859.8 408.1,845.9 414,842Z"/></g></g>
<g class="site zone L-surface" data-site="pubic" data-layer="surface" data-tx="470" data-ty="862" data-name="耻骨区" data-code="S-17" tabindex="0" role="button" aria-label="耻骨区"><path d="M454,838C458.8,831.3 481.2,831.3 486,838C490.8,844.7 492.8,879.3 488,886C483.2,892.7 456.8,892.7 452,886C447.2,879.3 449.2,844.7 454,838Z"/></g>
<g class="site zone L-surface" data-site="perineum" data-layer="surface" data-tx="470" data-ty="902" data-name="会阴" data-code="S-18" tabindex="0" role="button" aria-label="会阴"><path d="M458,890C461.6,886.1 478.4,886.1 482,890C485.6,893.9 487.6,914.1 484,918C480.4,921.9 459.6,921.9 456,918C452.4,914.1 454.4,893.9 458,890Z"/></g>
<g class="site zone L-surface" data-site="gluteal" data-layer="surface" data-tx="452" data-ty="838" data-name="臀部" data-code="S-19" tabindex="0" role="button" aria-label="臀部"><path d="M406,800C415.2,791.6 452.1,796 470,796C487.9,796 524.8,791.6 534,800C543.2,808.4 545,845.1 536,856C527,866.9 488.5,878 470,878C451.5,878 413,866.9 404,856C395,845.1 396.8,808.4 406,800Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M406,800C415.2,791.6 452.1,796 470,796C487.9,796 524.8,791.6 534,800C543.2,808.4 545,845.1 536,856C527,866.9 488.5,878 470,878C451.5,878 413,866.9 404,856C395,845.1 396.8,808.4 406,800Z"/></g></g>
<g class="site zone L-surface" data-site="sacral" data-layer="surface" data-tx="470" data-ty="835" data-name="骶尾部" data-code="S-20" tabindex="0" role="button" aria-label="骶尾部"><path d="M458,808C461.6,800.4 478.4,800.4 482,808C485.6,815.6 487.6,854.4 484,862C480.4,869.6 459.6,869.6 456,862C452.4,854.4 454.4,815.6 458,808Z"/></g>
<g class="site zone L-surface" data-site="back_upper" data-layer="surface" data-tx="470" data-ty="628" data-name="上背 · 肩胛区" data-code="S-21" tabindex="0" role="button" aria-label="上背 · 肩胛区"><path d="M416,566C424.1,547.5 454.9,558 470,558C485.1,558 515.9,547.5 524,566C532.1,584.5 535.6,671.2 528,690C520.4,708.8 486.2,700 470,700C453.8,700 419.6,708.8 412,690C404.4,671.2 407.9,584.5 416,566Z"/></g>
<g class="site zone L-surface" data-site="back_lower" data-layer="surface" data-tx="470" data-ty="760" data-name="下背 · 腰部" data-code="S-22" tabindex="0" role="button" aria-label="下背 · 腰部"><path d="M412,700C419.8,682.9 453.8,700 470,700C486.2,700 520.2,682.9 528,700C535.8,717.1 534.1,803.5 526,822C517.9,840.5 485.7,832 470,832C454.3,832 422.1,840.5 414,822C405.9,803.5 404.2,717.1 412,700Z"/></g>
<g class="site zone L-surface" data-site="shoulder" data-layer="surface" data-tx="384" data-ty="606" data-name="肩部 · 三角肌" data-code="S-23" tabindex="0" role="button" aria-label="肩部 · 三角肌"><path d="M364,570C370.4,563.6 393.8,557 400,562C406.2,567 408,594.5 408,606C408,617.5 404.8,638.1 400,644C395.2,649.9 380.4,653 374,648C367.6,643 355.4,618.9 354,608C352.6,597.1 357.6,576.4 364,570Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M364,570C370.4,563.6 393.8,557 400,562C406.2,567 408,594.5 408,606C408,617.5 404.8,638.1 400,644C395.2,649.9 380.4,653 374,648C367.6,643 355.4,618.9 354,608C352.6,597.1 357.6,576.4 364,570Z"/></g></g>
<g class="site zone L-surface" data-site="upper_arm" data-layer="surface" data-tx="376" data-ty="704" data-name="上臂" data-code="S-24" tabindex="0" role="button" aria-label="上臂"><path d="M354,648C361.6,639.3 390.1,635.9 396,644C401.9,652.1 397.4,689.5 396,706C394.6,722.5 391,753.6 386,762C381,770.4 366.2,773.8 360,766C353.8,758.2 342.8,722.5 342,706C341.2,689.5 346.4,656.7 354,648Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,648C361.6,639.3 390.1,635.9 396,644C401.9,652.1 397.4,689.5 396,706C394.6,722.5 391,753.6 386,762C381,770.4 366.2,773.8 360,766C353.8,758.2 342.8,722.5 342,706C341.2,689.5 346.4,656.7 354,648Z"/></g></g>
<g class="site zone L-surface" data-site="elbow" data-layer="surface" data-tx="366" data-ty="780" data-name="肘部" data-code="S-25" tabindex="0" role="button" aria-label="肘部"><path d="M340,758C347.8,753.2 380.7,749.5 388,754C395.3,758.5 392.8,783.3 392,790C391.2,796.7 387.6,800.3 382,802C376.4,803.7 359,804 352,802C345,800 333.7,794.2 332,788C330.3,781.8 332.2,762.8 340,758Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M340,758C347.8,753.2 380.7,749.5 388,754C395.3,758.5 392.8,783.3 392,790C391.2,796.7 387.6,800.3 382,802C376.4,803.7 359,804 352,802C345,800 333.7,794.2 332,788C330.3,781.8 332.2,762.8 340,758Z"/></g></g>
<g class="site zone L-surface" data-site="forearm" data-layer="surface" data-tx="356" data-ty="840" data-name="前臂" data-code="S-26" tabindex="0" role="button" aria-label="前臂"><path d="M332,788C340.1,781 375.3,791 382,800C388.7,809 382,839.4 380,852C378,864.6 373,884.7 368,890C363,895.3 350.2,895.6 344,890C337.8,884.4 325.7,864.3 324,850C322.3,835.7 323.9,795 332,788Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M332,788C340.1,781 375.3,791 382,800C388.7,809 382,839.4 380,852C378,864.6 373,884.7 368,890C363,895.3 350.2,895.6 344,890C337.8,884.4 325.7,864.3 324,850C322.3,835.7 323.9,795 332,788Z"/></g></g>
<g class="site zone L-surface" data-site="wrist" data-layer="surface" data-tx="350" data-ty="902" data-name="腕部" data-code="S-27" tabindex="0" role="button" aria-label="腕部"><path d="M324,886C331.3,883.5 365,882.9 372,886C379,889.1 374.6,903.8 374,908C373.4,912.2 373.9,914.9 368,916C362.1,917.1 338.7,917.7 332,916C325.3,914.3 321.1,908.2 320,904C318.9,899.8 316.7,888.5 324,886Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M324,886C331.3,883.5 365,882.9 372,886C379,889.1 374.6,903.8 374,908C373.4,912.2 373.9,914.9 368,916C362.1,917.1 338.7,917.7 332,916C325.3,914.3 321.1,908.2 320,904C318.9,899.8 316.7,888.5 324,886Z"/></g></g>
<g class="site zone L-surface" data-site="hand" data-layer="surface" data-tx="348" data-ty="946" data-name="手" data-code="S-28" tabindex="0" role="button" aria-label="手"><path d="M320,912C328.1,906.7 364.2,905.2 372,910C379.8,914.8 376.8,937.3 376,946C375.2,954.7 371.9,968.1 366,972C360.1,975.9 341.3,977.4 334,974C326.7,970.6 316,956.7 314,948C312,939.3 311.9,917.3 320,912Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M320,912C328.1,906.7 364.2,905.2 372,910C379.8,914.8 376.8,937.3 376,946C375.2,954.7 371.9,968.1 366,972C360.1,975.9 341.3,977.4 334,974C326.7,970.6 316,956.7 314,948C312,939.3 311.9,917.3 320,912Z"/></g></g>
<g class="site zone L-surface" data-site="thigh" data-layer="surface" data-tx="428" data-ty="966" data-name="大腿" data-code="S-30" tabindex="0" role="button" aria-label="大腿"><path d="M394,880C404.4,861.2 453.4,868.8 464,878C474.6,887.2 470,927.2 470,946C470,964.8 466.5,996.9 464,1012C461.5,1027.1 460.1,1048.1 452,1054C443.9,1059.9 414.7,1059.9 406,1054C397.3,1048.1 391.7,1036.4 390,1012C388.3,987.6 383.6,898.8 394,880Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M394,880C404.4,861.2 453.4,868.8 464,878C474.6,887.2 470,927.2 470,946C470,964.8 466.5,996.9 464,1012C461.5,1027.1 460.1,1048.1 452,1054C443.9,1059.9 414.7,1059.9 406,1054C397.3,1048.1 391.7,1036.4 390,1012C388.3,987.6 383.6,898.8 394,880Z"/></g></g>
<g class="site zone L-surface" data-site="knee" data-layer="surface" data-tx="425" data-ty="1076" data-name="膝部" data-code="S-31" tabindex="0" role="button" aria-label="膝部"><path d="M400,1056C407.6,1052.6 444.4,1052.6 452,1056C459.6,1059.4 454.6,1074.4 454,1080C453.4,1085.6 454.7,1093.8 448,1096C441.3,1098.2 413,1098.2 406,1096C399,1093.8 398.8,1085.6 398,1080C397.2,1074.4 392.4,1059.4 400,1056Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1056C407.6,1052.6 444.4,1052.6 452,1056C459.6,1059.4 454.6,1074.4 454,1080C453.4,1085.6 454.7,1093.8 448,1096C441.3,1098.2 413,1098.2 406,1096C399,1093.8 398.8,1085.6 398,1080C397.2,1074.4 392.4,1059.4 400,1056Z"/></g></g>
<g class="site zone L-surface" data-site="ankle" data-layer="surface" data-tx="420" data-ty="1294" data-name="踝部" data-code="S-33" tabindex="0" role="button" aria-label="踝部"><path d="M402,1274C407.6,1270.9 432.7,1270.4 438,1274C443.3,1277.6 440.6,1295 440,1300C439.4,1305 438.8,1308.6 434,1310C429.2,1311.4 411,1312 406,1310C401,1308 398.6,1301 398,1296C397.4,1291 396.4,1277.1 402,1274Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1274C407.6,1270.9 432.7,1270.4 438,1274C443.3,1277.6 440.6,1295 440,1300C439.4,1305 438.8,1308.6 434,1310C429.2,1311.4 411,1312 406,1310C401,1308 398.6,1301 398,1296C397.4,1291 396.4,1277.1 402,1274Z"/></g></g>
<g class="site zone L-surface" data-site="foot" data-layer="surface" data-tx="420" data-ty="1326" data-name="足 · 足背／足底" data-code="S-34" tabindex="0" role="button" aria-label="足 · 足背／足底"><path d="M400,1306C406.4,1303.8 431,1302.9 438,1306C445,1309.1 449.4,1323.2 450,1328C450.6,1332.8 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.8 392,1322C392,1317.2 393.6,1308.2 400,1306Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1306C406.4,1303.8 431,1302.9 438,1306C445,1309.1 449.4,1323.2 450,1328C450.6,1332.8 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.8 392,1322C392,1317.2 393.6,1308.2 400,1306Z"/></g></g>
<g class="site zone L-surface" data-site="thigh_back" data-layer="surface" data-tx="434" data-ty="996" data-name="腘绳肌群" data-code="S-36" tabindex="0" role="button" aria-label="腘绳肌群"><path d="M402,940C410.1,923.2 456.8,929.6 466,938C475.2,946.4 469.7,983.2 468,1000C466.3,1016.8 462.4,1049.9 454,1058C445.6,1066.1 415.3,1074.5 408,1058C400.7,1041.5 393.9,956.8 402,940Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,940C410.1,923.2 456.8,929.6 466,938C475.2,946.4 469.7,983.2 468,1000C466.3,1016.8 462.4,1049.9 454,1058C445.6,1066.1 415.3,1074.5 408,1058C400.7,1041.5 393.9,956.8 402,940Z"/></g></g>
<g class="site zone L-surface" data-site="calf" data-layer="surface" data-tx="423" data-ty="1180" data-name="小腿 · 腓肠肌" data-code="S-37" tabindex="0" role="button" aria-label="小腿 · 腓肠肌"><path d="M402,1100C408.7,1088.8 439.3,1088.8 446,1100C452.7,1111.2 450.8,1159 450,1180C449.2,1201 442.8,1236.6 440,1250C437.2,1263.4 433.9,1272.6 430,1276C426.1,1279.4 416.2,1279 412,1274C407.8,1269 402,1253.2 400,1240C398,1226.8 397.7,1199.6 398,1180C398.3,1160.4 395.3,1111.2 402,1100Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1100C408.7,1088.8 439.3,1088.8 446,1100C452.7,1111.2 450.8,1159 450,1180C449.2,1201 442.8,1236.6 440,1250C437.2,1263.4 433.9,1272.6 430,1276C426.1,1279.4 416.2,1279 412,1274C407.8,1269 402,1253.2 400,1240C398,1226.8 397.7,1199.6 398,1180C398.3,1160.4 395.3,1111.2 402,1100Z"/></g></g>
</g>
<g class="layer layer--skeleton L-skeleton">
<g class="site bone L-skeleton" data-site="skull" data-layer="skeleton" data-tx="470" data-ty="420" data-name="颅骨" data-code="B-01" tabindex="0" role="button" aria-label="颅骨"><path d="M444,364C447.9,358.7 457,355.1 462,354C467,352.9 474.7,354 480,356C485.3,358 496.4,363 500,368C503.6,373 506,380.2 506,392C506,403.8 502.8,438.8 500,452C497.2,465.2 490.2,480.1 486,486C481.8,491.9 474.5,494 470,494C465.5,494 458.2,491.9 454,486C449.8,480.1 442.8,465.2 440,452C437.2,438.8 433.4,404.3 434,392C434.6,379.7 440.1,369.3 444,364Z"/><path d="M450,380C451.7,378.6 458.1,371.4 462,370C465.9,368.6 474.1,368.6 478,370C481.9,371.4 488.3,378.6 490,380"/><path d="M458,432"/></g>
<g class="site vert L-skeleton" data-site="cervical" data-layer="skeleton" data-tx="470" data-ty="534" data-name="颈椎 · 7 节" data-code="B-02" tabindex="0" role="button" aria-label="颈椎 · 7 节"><rect x="462.5" y="508" width="15" height="6" rx="1.6"/><rect x="462.5" y="516.6" width="15" height="6" rx="1.6"/><rect x="462.5" y="525.2" width="15" height="6" rx="1.6"/><rect x="462.5" y="533.8" width="15" height="6" rx="1.6"/><rect x="462.5" y="542.4" width="15" height="6" rx="1.6"/><rect x="462.5" y="551" width="15" height="6" rx="1.6"/><rect x="462.5" y="559.6" width="15" height="6" rx="1.6"/></g>
<g class="site vert L-skeleton" data-site="thoracic" data-layer="skeleton" data-tx="470" data-ty="634" data-name="胸椎 · 12 节" data-code="B-03" tabindex="0" role="button" aria-label="胸椎 · 12 节"><rect x="463" y="572" width="14" height="6" rx="1.6"/><rect x="463" y="582.4" width="14" height="6" rx="1.6"/><rect x="463" y="592.8" width="14" height="6" rx="1.6"/><rect x="463" y="603.2" width="14" height="6" rx="1.6"/><rect x="463" y="613.6" width="14" height="6" rx="1.6"/><rect x="463" y="624" width="14" height="6" rx="1.6"/><rect x="463" y="634.4" width="14" height="6" rx="1.6"/><rect x="463" y="644.8" width="14" height="6" rx="1.6"/><rect x="463" y="655.2" width="14" height="6" rx="1.6"/><rect x="463" y="665.6" width="14" height="6" rx="1.6"/><rect x="463" y="676" width="14" height="6" rx="1.6"/><rect x="463" y="686.4" width="14" height="6" rx="1.6"/></g>
<g class="site vert L-skeleton" data-site="lumbar" data-layer="skeleton" data-tx="470" data-ty="736" data-name="腰椎 · 5 节" data-code="B-04" tabindex="0" role="button" aria-label="腰椎 · 5 节"><rect x="461" y="704" width="18" height="8" rx="1.6"/><rect x="461" y="717.6" width="18" height="8" rx="1.6"/><rect x="461" y="731.2" width="18" height="8" rx="1.6"/><rect x="461" y="744.8" width="18" height="8" rx="1.6"/><rect x="461" y="758.4" width="18" height="8" rx="1.6"/></g>
<g class="site bone L-skeleton" data-site="sacrum" data-layer="skeleton" data-tx="470" data-ty="800" data-name="骶骨" data-code="B-05" tabindex="0" role="button" aria-label="骶骨"><path d="M454,776C459,772.4 481,772.4 486,776C491,779.6 491.1,795.3 490,802C488.9,808.7 481.9,820.9 478,824C474.1,827.1 465.9,827.1 462,824C458.1,820.9 451.1,808.7 450,802C448.9,795.3 449,779.6 454,776Z"/><path d="M458,788"/><path d="M460,800"/></g>
<g class="site bone L-skeleton" data-site="coccyx" data-layer="skeleton" data-tx="470" data-ty="833" data-name="尾骨" data-code="B-06" tabindex="0" role="button" aria-label="尾骨"><path d="M464,826C465.4,824 474.6,824 476,826C477.4,828 475.4,838 474,840C472.6,842 467.4,842 466,840C464.6,838 462.6,828 464,826Z"/></g>
<g class="site rib L-skeleton" data-site="ribs" data-layer="skeleton" data-tx="520" data-ty="640" data-name="肋骨 · 12 对" data-code="B-07" tabindex="0" role="button" aria-label="肋骨 · 12 对"><path d="M470,578C467.5,578.4 458.2,579.9 452.4,581C446.5,582.1 429.6,584.2 428,585.7C426.4,587.2 438.8,591.1 440.6,592"/><path d="M470,578C472.5,578.4 481.8,579.9 487.6,581C493.5,582.1 510.4,584.2 512,585.7C513.6,587.2 501.2,591.1 499.4,592"/><path d="M470,588.4C467.3,588.8 457.3,590.2 451,591.4C444.7,592.6 426.6,595.3 424.8,597.1C423,598.9 436.5,603.2 438.4,604.2"/><path d="M470,588.4C472.7,588.8 482.7,590.2 489,591.4C495.3,592.6 513.4,595.3 515.2,597.1C517,598.9 503.5,603.2 501.6,604.2"/><path d="M470,598.8C467.2,599.2 456.4,600.4 449.7,601.8C442.9,603.2 423.5,606.4 421.6,608.5C419.7,610.5 434.1,615.3 436.1,616.4"/><path d="M470,598.8C472.8,599.2 483.6,600.4 490.3,601.8C497.1,603.2 516.5,606.4 518.4,608.5C520.3,610.5 505.9,615.3 503.9,616.4"/><path d="M470,609.2C467,609.6 455.6,610.7 448.3,612.2C441.1,613.7 420.4,617.6 418.4,619.9C416.4,622.2 431.7,627.4 433.9,628.6"/><path d="M470,609.2C473,609.6 484.4,610.7 491.7,612.2C498.9,613.7 519.6,617.6 521.6,619.9C523.6,622.2 508.3,627.4 506.1,628.6"/><path d="M470,619.6C466.8,620 454.7,621 447,622.6C439.3,624.2 417.3,628.7 415.2,631.3C413.1,633.8 429.3,639.5 431.6,640.8"/><path d="M470,619.6C473.2,620 485.3,621 493,622.6C500.7,624.2 522.7,628.7 524.8,631.3C526.9,633.8 510.7,639.5 508.4,640.8"/><path d="M470,630C466.6,630.4 453.8,631.2 445.6,633C437.5,634.8 414.3,639.9 412,642.6C409.7,645.4 427,651.6 429.4,653"/><path d="M470,630C473.4,630.4 486.2,631.2 494.4,633C502.5,634.8 525.7,639.9 528,642.6C530.3,645.4 513,651.6 510.6,653"/><path d="M470,640.4C466.8,640.8 454.7,641.5 447,643.4C439.3,645.3 417.3,651 415.2,654C413.1,657.1 429.3,663.6 431.6,665.2"/><path d="M470,640.4C473.2,640.8 485.3,641.5 493,643.4C500.7,645.3 522.7,651 524.8,654C526.9,657.1 510.7,663.6 508.4,665.2"/><path d="M470,650.8C467,651.2 455.6,651.8 448.3,653.8C441.1,655.8 420.4,662.1 418.4,665.4C416.4,668.7 431.7,675.7 433.9,677.4"/><path d="M470,650.8C473,651.2 484.4,651.8 491.7,653.8C498.9,655.8 519.6,662.1 521.6,665.4C523.6,668.7 508.3,675.7 506.1,677.4"/><path d="M470,661.2C467.2,661.6 456.4,662 449.7,664.2C442.9,666.4 423.5,673.3 421.6,676.8C419.7,680.4 434.1,687.8 436.1,689.6"/><path d="M470,661.2C472.8,661.6 483.6,662 490.3,664.2C497.1,666.4 516.5,673.3 518.4,676.8C520.3,680.4 505.9,687.8 503.9,689.6"/><path d="M470,671.6C467.3,672 457.3,672.3 451,674.6C444.7,676.9 426.6,684.4 424.8,688.2C423,692 436.5,699.9 438.4,701.8"/><path d="M470,671.6C472.7,672 482.7,672.3 489,674.6C495.3,676.9 513.4,684.4 515.2,688.2C517,692 503.5,699.9 501.6,701.8"/><path d="M470,682C467.5,682.4 458.2,682.5 452.4,685C446.5,687.5 429.6,695.5 428,699.6C426.4,703.7 438.8,712 440.6,714"/><path d="M470,682C472.5,682.4 481.8,682.5 487.6,685C493.5,687.5 510.4,695.5 512,699.6C513.6,703.7 501.2,712 499.4,714"/><path d="M470,692.4C467.7,692.8 459.1,692.8 453.7,695.4C448.3,698 432.7,706.7 431.2,711C429.7,715.3 441.2,724.1 442.8,726.2"/><path d="M470,692.4C472.3,692.8 480.9,692.8 486.3,695.4C491.7,698 507.3,706.7 508.8,711C510.3,715.3 498.8,724.1 497.2,726.2"/></g>
<g class="site bone L-skeleton" data-site="scapula" data-layer="skeleton" data-tx="446" data-ty="618" data-name="肩胛骨" data-code="B-09" tabindex="0" role="button" aria-label="肩胛骨"><path d="M428,588C434.4,582.4 459.8,578.1 466,582C472.2,585.9 472.8,606.5 472,616C471.2,625.5 465,644.7 460,650C455,655.3 441.6,657.9 436,654C430.4,650.1 421.1,631.2 420,622C418.9,612.8 421.6,593.6 428,588Z"/><path d="M428,592"/><g transform="translate(940,0) scale(-1,1)"><path d="M428,588C434.4,582.4 459.8,578.1 466,582C472.2,585.9 472.8,606.5 472,616C471.2,625.5 465,644.7 460,650C455,655.3 441.6,657.9 436,654C430.4,650.1 421.1,631.2 420,622C418.9,612.8 421.6,593.6 428,588Z"/><path d="M428,592"/></g></g>
<g class="site bone L-skeleton" data-site="humerus" data-layer="skeleton" data-tx="376" data-ty="682" data-name="肱骨" data-code="B-11" tabindex="0" role="button" aria-label="肱骨"><ellipse cx="380" cy="604" rx="11" ry="11"/><path d="M374,612C376.8,593 385.4,593 386,612C386.6,631 380.8,729 378,748C375.2,767 366.6,767 366,748C365.4,729 371.2,631 374,612Z"/><ellipse cx="372" cy="754" rx="9" ry="8"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="380" cy="604" rx="11" ry="11"/><path d="M374,612C376.8,593 385.4,593 386,612C386.6,631 380.8,729 378,748C375.2,767 366.6,767 366,748C365.4,729 371.2,631 374,612Z"/><ellipse cx="372" cy="754" rx="9" ry="8"/></g></g>
<g class="site bone L-skeleton" data-site="radius" data-layer="skeleton" data-tx="356" data-ty="822" data-name="桡骨" data-code="B-12" tabindex="0" role="button" aria-label="桡骨"><ellipse cx="362" cy="770" rx="7" ry="8"/><path d="M356,774C358.8,760.8 366,760.6 366,774C366,787.4 358.8,856.8 356,870C353.2,883.2 346,881.4 346,868C346,854.6 353.2,787.2 356,774Z"/><ellipse cx="351" cy="874" rx="6" ry="6"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="362" cy="770" rx="7" ry="8"/><path d="M356,774C358.8,760.8 366,760.6 366,774C366,787.4 358.8,856.8 356,870C353.2,883.2 346,881.4 346,868C346,854.6 353.2,787.2 356,774Z"/><ellipse cx="351" cy="874" rx="6" ry="6"/></g></g>
<g class="site bone L-skeleton" data-site="ulna" data-layer="skeleton" data-tx="376" data-ty="822" data-name="尺骨" data-code="B-13" tabindex="0" role="button" aria-label="尺骨"><ellipse cx="380" cy="768" rx="8" ry="9"/><path d="M374,774C376.2,761.1 383.4,761.1 384,774C384.6,786.9 380.2,853.1 378,866C375.8,878.9 368.6,878.9 368,866C367.4,853.1 371.8,786.9 374,774Z"/><ellipse cx="373" cy="872" rx="6" ry="6"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="380" cy="768" rx="8" ry="9"/><path d="M374,774C376.2,761.1 383.4,761.1 384,774C384.6,786.9 380.2,853.1 378,866C375.8,878.9 368.6,878.9 368,866C367.4,853.1 371.8,786.9 374,774Z"/><ellipse cx="373" cy="872" rx="6" ry="6"/></g></g>
<g class="site bone L-skeleton" data-site="carpals" data-layer="skeleton" data-tx="365" data-ty="893" data-name="腕骨 · 8 块" data-code="B-14" tabindex="0" role="button" aria-label="腕骨 · 8 块"><circle cx="356" cy="884" r="4.6"/><circle cx="366" cy="882" r="4.4"/><circle cx="375" cy="884" r="4.2"/><circle cx="354" cy="894" r="4.4"/><circle cx="364" cy="893" r="4.2"/><circle cx="373" cy="894" r="4"/><circle cx="357" cy="903" r="3.8"/><circle cx="368" cy="903" r="3.6"/><g transform="translate(940,0) scale(-1,1)"><circle cx="356" cy="884" r="4.6"/><circle cx="366" cy="882" r="4.4"/><circle cx="375" cy="884" r="4.2"/><circle cx="354" cy="894" r="4.4"/><circle cx="364" cy="893" r="4.2"/><circle cx="373" cy="894" r="4"/><circle cx="357" cy="903" r="3.8"/><circle cx="368" cy="903" r="3.6"/></g></g>
<g class="site bone-line L-skeleton" data-site="metacarpals" data-layer="skeleton" data-tx="365" data-ty="930" data-name="掌骨 · 5 块" data-code="B-15" tabindex="0" role="button" aria-label="掌骨 · 5 块"><path d="M354,906"/><path d="M363,907"/><path d="M372,907"/><path d="M380,906"/><path d="M386,902"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,906"/><path d="M363,907"/><path d="M372,907"/><path d="M380,906"/><path d="M386,902"/></g></g>
<g class="site bone-line L-skeleton" data-site="phalanges" data-layer="skeleton" data-tx="365" data-ty="970" data-name="指骨 · 14 块" data-code="B-16" tabindex="0" role="button" aria-label="指骨 · 14 块"><path d="M343,950C342.6,953.1 340.4,967.2 340,972C339.6,976.8 340,982.3 340,984"/><path d="M356,956C355.7,959.1 354.3,973.2 354,978C353.7,982.8 354,988.3 354,990"/><path d="M370,958C369.9,961.1 369.1,975.2 369,980C368.9,984.8 369,990.3 369,992"/><path d="M383,954C383.3,957.1 384.6,971.2 385,976C385.4,980.8 385.9,986.3 386,988"/><path d="M396,938"/><g transform="translate(940,0) scale(-1,1)"><path d="M343,950C342.6,953.1 340.4,967.2 340,972C339.6,976.8 340,982.3 340,984"/><path d="M356,956C355.7,959.1 354.3,973.2 354,978C353.7,982.8 354,988.3 354,990"/><path d="M370,958C369.9,961.1 369.1,975.2 369,980C368.9,984.8 369,990.3 369,992"/><path d="M383,954C383.3,957.1 384.6,971.2 385,976C385.4,980.8 385.9,986.3 386,988"/><path d="M396,938"/></g></g>
<g class="site bone L-skeleton" data-site="pelvis_bone" data-layer="skeleton" data-tx="424" data-ty="806" data-name="骨盆 · 髋骨" data-code="B-17" tabindex="0" role="button" aria-label="骨盆 · 髋骨"><path d="M408,784C410.5,779.8 423.8,772.8 430,772C436.2,771.2 448.2,773.8 452,778C455.8,782.2 457.3,796.4 457,802C456.7,807.6 452.9,814.6 450,818C447.1,821.4 439.9,825.7 436,826C432.1,826.3 425.4,823.4 422,820C418.6,816.6 414,807 412,802C410,797 405.5,788.2 408,784Z"/><path d="M456,818C458,815.2 468,810.6 470,812C472,813.4 472,825.2 470,828C468,830.8 458,833.4 456,832C454,830.6 454,820.8 456,818Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M408,784C410.5,779.8 423.8,772.8 430,772C436.2,771.2 448.2,773.8 452,778C455.8,782.2 457.3,796.4 457,802C456.7,807.6 452.9,814.6 450,818C447.1,821.4 439.9,825.7 436,826C432.1,826.3 425.4,823.4 422,820C418.6,816.6 414,807 412,802C410,797 405.5,788.2 408,784Z"/><path d="M456,818C458,815.2 468,810.6 470,812C472,813.4 472,825.2 470,828C468,830.8 458,833.4 456,832C454,830.6 454,820.8 456,818Z"/></g></g>
<g class="site bone L-skeleton" data-site="femur" data-layer="skeleton" data-tx="424" data-ty="960" data-name="股骨" data-code="B-18" tabindex="0" role="button" aria-label="股骨"><ellipse cx="424" cy="890" rx="14" ry="14"/><path d="M414,898C416,880.4 431.8,880.4 434,898C436.2,915.6 432,1006.4 430,1024C428,1041.6 422.2,1041.6 420,1024C417.8,1006.4 412,915.6 414,898Z"/><ellipse cx="422" cy="1044" rx="11" ry="12"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="424" cy="890" rx="14" ry="14"/><path d="M414,898C416,880.4 431.8,880.4 434,898C436.2,915.6 432,1006.4 430,1024C428,1041.6 422.2,1041.6 420,1024C417.8,1006.4 412,915.6 414,898Z"/><ellipse cx="422" cy="1044" rx="11" ry="12"/></g></g>
<g class="site bone L-skeleton" data-site="tibia" data-layer="skeleton" data-tx="421" data-ty="1180" data-name="胫骨" data-code="B-20" tabindex="0" role="button" aria-label="胫骨"><ellipse cx="422" cy="1096" rx="12" ry="10"/><path d="M410,1102C412.2,1082.4 429.5,1082.7 432,1102C434.5,1121.3 430.2,1220.4 428,1240C425.8,1259.6 418.5,1261.3 416,1242C413.5,1222.7 407.8,1121.6 410,1102Z"/><ellipse cx="420" cy="1250" rx="5" ry="5"/><g transform="translate(940,0) scale(-1,1)"><ellipse cx="422" cy="1096" rx="12" ry="10"/><path d="M410,1102C412.2,1082.4 429.5,1082.7 432,1102C434.5,1121.3 430.2,1220.4 428,1240C425.8,1259.6 418.5,1261.3 416,1242C413.5,1222.7 407.8,1121.6 410,1102Z"/><ellipse cx="420" cy="1250" rx="5" ry="5"/></g></g>
<g class="site bone-line L-skeleton" data-site="fibula" data-layer="skeleton" data-tx="441" data-ty="1190" data-name="腓骨" data-code="B-21" tabindex="0" role="button" aria-label="腓骨"><path d="M440,1104C440.3,1123 442.3,1217 442,1240C441.7,1263 438.6,1264.1 438,1268"/><g transform="translate(940,0) scale(-1,1)"><path d="M440,1104C440.3,1123 442.3,1217 442,1240C441.7,1263 438.6,1264.1 438,1268"/></g></g>
<g class="site bone L-skeleton" data-site="tarsals" data-layer="skeleton" data-tx="417" data-ty="1297" data-name="跗骨 · 7 块" data-code="B-22" tabindex="0" role="button" aria-label="跗骨 · 7 块"><circle cx="406" cy="1290" r="5.4"/><circle cx="418" cy="1292" r="5"/><circle cx="428" cy="1288" r="4.6"/><circle cx="408" cy="1302" r="4.8"/><circle cx="420" cy="1304" r="4.4"/><g transform="translate(940,0) scale(-1,1)"><circle cx="406" cy="1290" r="5.4"/><circle cx="418" cy="1292" r="5"/><circle cx="428" cy="1288" r="4.6"/><circle cx="408" cy="1302" r="4.8"/><circle cx="420" cy="1304" r="4.4"/></g></g>
<g class="site bone-line L-skeleton" data-site="metatarsals" data-layer="skeleton" data-tx="416" data-ty="1322" data-name="跖骨 · 5 块" data-code="B-23" tabindex="0" role="button" aria-label="跖骨 · 5 块"><path d="M402,1310"/><path d="M411,1310"/><path d="M420,1310"/><path d="M429,1306"/><path d="M436,1298"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1310"/><path d="M411,1310"/><path d="M420,1310"/><path d="M429,1306"/><path d="M436,1298"/></g></g>
<g class="site bone-line L-skeleton" data-site="toe_bones" data-layer="skeleton" data-tx="417" data-ty="1341" data-name="趾骨 · 14 块" data-code="B-24" tabindex="0" role="button" aria-label="趾骨 · 14 块"><path d="M394,1330"/><path d="M407,1334"/><path d="M420,1334"/><path d="M431,1330"/><path d="M439,1323"/><g transform="translate(940,0) scale(-1,1)"><path d="M394,1330"/><path d="M407,1334"/><path d="M420,1334"/><path d="M431,1330"/><path d="M439,1323"/></g></g>
</g>
<g class="layer layer--organs L-organs">
<g class="site org L-organs" data-site="brain" data-layer="organs" data-tx="470" data-ty="390" data-name="脑 · 大脑皮质" data-code="O-19" data-sys="neuro" data-sysname="神经" tabindex="0" role="button" aria-label="脑 · 大脑皮质"><path d="M446,378C448.2,374.4 453.8,368 458,366C462.2,364 471.2,362.9 476,364C480.8,365.1 488.9,370.1 492,374C495.1,377.9 498,387 498,392C498,397 494.8,406.1 492,410C489.2,413.9 482.5,418.9 478,420C473.5,421.1 464.2,420 460,418C455.8,416 450.5,409.6 448,406C445.5,402.4 442.3,395.9 442,392C441.7,388.1 443.8,381.6 446,378Z"/><path d="M452,386C454.5,384.9 465,378 470,378C475,378 485.5,384.9 488,386"/><path d="M450,398C452.8,397.2 464.4,392 470,392C475.6,392 487.2,397.2 490,398"/><path d="M470,368"/></g>
<g class="site org L-organs" data-site="kidney_r" data-layer="organs" data-tx="436" data-ty="780" data-name="肾（右）" data-code="O-20" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="肾（右）"><path d="M424,764C426.4,760.9 434.4,757.7 438,758C441.6,758.3 448,762.9 450,766C452,769.1 452.3,776.1 452,780C451.7,783.9 450.2,791.2 448,794C445.8,796.8 439.1,800 436,800C432.9,800 428.1,796.8 426,794C423.9,791.2 421.3,784.2 421,780C420.7,775.8 421.6,767.1 424,764Z"/></g>
<g class="site org L-organs" data-site="kidney_l" data-layer="organs" data-tx="504" data-ty="780" data-name="肾（左）" data-code="O-21" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="肾（左）"><path d="M516,764C513.6,760.9 505.6,757.7 502,758C498.4,758.3 492,762.9 490,766C488,769.1 487.7,776.1 488,780C488.3,783.9 489.8,791.2 492,794C494.2,796.8 500.9,800 504,800C507.1,800 511.9,796.8 514,794C516.1,791.2 518.7,784.2 519,780C519.3,775.8 518.4,767.1 516,764Z"/></g>
<g class="site tube L-organs" data-site="ureter_r" data-layer="organs" data-tx="434" data-ty="842" data-name="输尿管（右）" data-code="O-22" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="输尿管（右）"><path d="M436,804C435.4,809 430.9,831.3 432,840C433.1,848.7 442.3,862.4 444,866"/></g>
<g class="site tube L-organs" data-site="ureter_l" data-layer="organs" data-tx="506" data-ty="842" data-name="输尿管（左）" data-code="O-23" data-sys="urin" data-sysname="泌尿生殖" tabindex="0" role="button" aria-label="输尿管（左）"><path d="M504,804C504.6,809 509.1,831.3 508,840C506.9,848.7 497.7,862.4 496,866"/></g>
</g>
<g class="layer layer--facial L-facial">
</g>
<g class="layer layer--skin L-skin">
<g class="site sk L-skin" data-site="skin_back_upper" data-layer="skin" data-tx="470" data-ty="629" data-name="上背区" data-code="K-11" tabindex="0" role="button" aria-label="上背区"><path d="M416,566C424.1,547.5 454.9,558 470,558C485.1,558 515.9,547.5 524,566C532.1,584.5 535.6,671.2 528,690C520.4,708.8 486.2,700 470,700C453.8,700 419.6,708.8 412,690C404.4,671.2 407.9,584.5 416,566Z"/></g>
<g class="site sk L-skin" data-site="skin_back_lower" data-layer="skin" data-tx="470" data-ty="766" data-name="腰骶区" data-code="K-12" tabindex="0" role="button" aria-label="腰骶区"><path d="M412,700C419.8,682.9 453.8,700 470,700C486.2,700 520.2,682.9 528,700C535.8,717.1 534.1,803.5 526,822C517.9,840.5 485.7,832 470,832C454.3,832 422.1,840.5 414,822C405.9,803.5 404.2,717.1 412,700Z"/></g>
<g class="site sk L-skin" data-site="skin_upper_arm_back" data-layer="skin" data-tx="369" data-ty="705" data-name="上臂后区" data-code="K-13" tabindex="0" role="button" aria-label="上臂后区"><path d="M354,648C361.6,639.3 390.1,635.9 396,644C401.9,652.1 397.4,689.5 396,706C394.6,722.5 391,753.6 386,762C381,770.4 366.2,773.8 360,766C353.8,758.2 342.8,722.5 342,706C341.2,689.5 346.4,656.7 354,648Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M354,648C361.6,639.3 390.1,635.9 396,644C401.9,652.1 397.4,689.5 396,706C394.6,722.5 391,753.6 386,762C381,770.4 366.2,773.8 360,766C353.8,758.2 342.8,722.5 342,706C341.2,689.5 346.4,656.7 354,648Z"/></g></g>
<g class="site sk L-skin" data-site="skin_forearm_back" data-layer="skin" data-tx="353" data-ty="839" data-name="前臂后区" data-code="K-14" tabindex="0" role="button" aria-label="前臂后区"><path d="M332,788C340.1,781 375.3,791 382,800C388.7,809 382,839.4 380,852C378,864.6 373,884.7 368,890C363,895.3 350.2,895.6 344,890C337.8,884.4 325.7,864.3 324,850C322.3,835.7 323.9,795 332,788Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M332,788C340.1,781 375.3,791 382,800C388.7,809 382,839.4 380,852C378,864.6 373,884.7 368,890C363,895.3 350.2,895.6 344,890C337.8,884.4 325.7,864.3 324,850C322.3,835.7 323.9,795 332,788Z"/></g></g>
<g class="site sk L-skin" data-site="skin_calf" data-layer="skin" data-tx="424" data-ty="1188" data-name="小腿后区" data-code="K-15" tabindex="0" role="button" aria-label="小腿后区"><path d="M402,1100C408.7,1088.8 439.3,1088.8 446,1100C452.7,1111.2 450.8,1159 450,1180C449.2,1201 442.8,1236.6 440,1250C437.2,1263.4 433.9,1272.6 430,1276C426.1,1279.4 416.2,1279 412,1274C407.8,1269 402,1253.2 400,1240C398,1226.8 397.7,1199.6 398,1180C398.3,1160.4 395.3,1111.2 402,1100Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M402,1100C408.7,1088.8 439.3,1088.8 446,1100C452.7,1111.2 450.8,1159 450,1180C449.2,1201 442.8,1236.6 440,1250C437.2,1263.4 433.9,1272.6 430,1276C426.1,1279.4 416.2,1279 412,1274C407.8,1269 402,1253.2 400,1240C398,1226.8 397.7,1199.6 398,1180C398.3,1160.4 395.3,1111.2 402,1100Z"/></g></g>
<g class="site sk L-skin" data-site="skin_sole" data-layer="skin" data-tx="421" data-ty="1323" data-name="足底 / 足跟区" data-code="K-16" tabindex="0" role="button" aria-label="足底 / 足跟区"><path d="M400,1306C406.4,1303.8 431,1302.9 438,1306C445,1309.1 449.4,1323.2 450,1328C450.6,1332.8 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.8 392,1322C392,1317.2 393.6,1308.2 400,1306Z"/><g transform="translate(940,0) scale(-1,1)"><path d="M400,1306C406.4,1303.8 431,1302.9 438,1306C445,1309.1 449.4,1323.2 450,1328C450.6,1332.8 449,1338.3 442,1340C435,1341.7 407,1342.5 400,1340C393,1337.5 392,1326.8 392,1322C392,1317.2 393.6,1308.2 400,1306Z"/></g></g>



<g class="les-site" data-site="LS-04" data-name="色素痣 · 对称" data-code="LS-04" data-status="稳定" data-tx="502" data-ty="630" tabindex="0" role="button" aria-label="色素痣 · 对称 · 色素痣"><circle class="les-halo" cx="502" cy="630" r="9"/><circle class="les-ring" cx="502" cy="630" r="6.6"/><circle class="les" cx="502" cy="630" r="3.4"/><text class="les-num" x="510.4" y="623.8">L04</text></g>
</g>
<g class="leads">
<path class="lead L-surface" data-lead="head_occiput" d="M294,388 L382,388 L470,388"/>
<path class="lead L-surface" data-lead="neck" d="M294,548 L387,548 L480,548"/>
<path class="lead L-surface" data-lead="axilla" d="M294,654 L354,650 L414,646"/>
<path class="lead L-surface" data-lead="flank" d="M294,776 L349,776 L404,776"/>
<path class="lead L-surface" data-lead="inguinal" d="M294,992 L363.5,926 L433,860"/>
<path class="lead L-surface" data-lead="pubic" d="M642,905 L556,883.5 L470,862"/>
<path class="lead L-surface" data-lead="perineum" d="M642,929 L556,915.5 L470,902"/>
<path class="lead L-surface" data-lead="gluteal" d="M294,920 L373,879 L452,838"/>
<path class="lead L-surface" data-lead="sacral" d="M642,857 L556,846 L470,835"/>
<path class="lead L-surface" data-lead="back_upper" d="M642,628 L556,628 L470,628"/>
<path class="lead L-surface" data-lead="back_lower" d="M642,760 L556,760 L470,760"/>
<path class="lead L-surface" data-lead="shoulder" d="M294,606 L339,606 L384,606"/>
<path class="lead L-surface" data-lead="upper_arm" d="M294,706 L335,705 L376,704"/>
<path class="lead L-surface" data-lead="elbow" d="M294,800 L330,790 L366,780"/>
<path class="lead L-surface" data-lead="forearm" d="M294,944 L325,892 L356,840"/>
<path class="lead L-surface" data-lead="wrist" d="M294,1040 L322,971 L350,902"/>
<path class="lead L-surface" data-lead="hand" d="M294,1088 L321,1017 L348,946"/>
<path class="lead L-surface" data-lead="thigh" d="M294,1136 L361,1051 L428,966"/>
<path class="lead L-surface" data-lead="knee" d="M294,1208 L359.5,1142 L425,1076"/>
<path class="lead L-surface" data-lead="ankle" d="M294,1304 L357,1299 L420,1294"/>
<path class="lead L-surface" data-lead="foot" d="M294,1376 L357,1351 L420,1326"/>
<path class="lead L-surface" data-lead="thigh_back" d="M294,1184 L364,1090 L434,996"/>
<path class="lead L-surface" data-lead="calf" d="M294,1232 L358.5,1206 L423,1180"/>
<path class="lead L-organs" data-lead="brain" d="M294,412 L382,401 L470,390"/>
<path class="lead L-organs" data-lead="kidney_r" d="M294,824 L365,802 L436,780"/>
<path class="lead L-organs" data-lead="kidney_l" d="M642,784 L573,782 L504,780"/>
<path class="lead L-organs" data-lead="ureter_r" d="M294,968 L364,905 L434,842"/>
<path class="lead L-organs" data-lead="ureter_l" d="M642,881 L574,861.5 L506,842"/>
<path class="lead L-skeleton" data-lead="skull" d="M642,528 L556,474 L470,420"/>
<path class="lead L-skeleton" data-lead="cervical" d="M642,552 L556,543 L470,534"/>
<path class="lead L-skeleton" data-lead="thoracic" d="M642,652 L556,643 L470,634"/>
<path class="lead L-skeleton" data-lead="lumbar" d="M642,736 L556,736 L470,736"/>
<path class="lead L-skeleton" data-lead="sacrum" d="M642,808 L556,804 L470,800"/>
<path class="lead L-skeleton" data-lead="coccyx" d="M642,833 L556,833 L470,833"/>
<path class="lead L-skeleton" data-lead="ribs" d="M642,676 L581,658 L520,640"/>
<path class="lead L-skeleton" data-lead="scapula" d="M294,630 L370,624 L446,618"/>
<path class="lead L-skeleton" data-lead="humerus" d="M294,682 L335,682 L376,682"/>
<path class="lead L-skeleton" data-lead="radius" d="M294,872 L325,847 L356,822"/>
<path class="lead L-skeleton" data-lead="ulna" d="M294,896 L335,859 L376,822"/>
<path class="lead L-skeleton" data-lead="carpals" d="M294,1016 L329.5,954.5 L365,893"/>
<path class="lead L-skeleton" data-lead="metacarpals" d="M294,1064 L329.5,997 L365,930"/>
<path class="lead L-skeleton" data-lead="phalanges" d="M294,1160 L329.5,1065 L365,970"/>
<path class="lead L-skeleton" data-lead="pelvis_bone" d="M294,848 L359,827 L424,806"/>
<path class="lead L-skeleton" data-lead="femur" d="M294,1112 L359,1036 L424,960"/>
<path class="lead L-skeleton" data-lead="tibia" d="M294,1256 L357.5,1218 L421,1180"/>
<path class="lead L-skeleton" data-lead="fibula" d="M294,1280 L367.5,1235 L441,1190"/>
<path class="lead L-skeleton" data-lead="tarsals" d="M294,1328 L355.5,1312.5 L417,1297"/>
<path class="lead L-skeleton" data-lead="metatarsals" d="M294,1352 L355,1337 L416,1322"/>
<path class="lead L-skeleton" data-lead="toe_bones" d="M294,1400 L355.5,1370.5 L417,1341"/>
</g>
<g class="lbl-col" data-col="surface"><g class="lbl-cluster">
<g class="lbl lbl--surface L-surface" data-site="head_occiput" data-layer="surface" data-side="L" data-y0="388" data-ax="470" data-ay="388" tabindex="0"><text x="288" y="391.2" text-anchor="end"><tspan class="cd">S-08</tspan><tspan dx="5">枕部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="neck" data-layer="surface" data-side="L" data-y0="548" data-ax="480" data-ay="548" tabindex="0"><text x="288" y="551.2" text-anchor="end"><tspan class="cd">S-09</tspan><tspan dx="5">颈部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="axilla" data-layer="surface" data-side="L" data-y0="654" data-ax="414" data-ay="646" tabindex="0"><text x="288" y="657.2" text-anchor="end"><tspan class="cd">S-12</tspan><tspan dx="5">腋窝</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="flank" data-layer="surface" data-side="L" data-y0="776" data-ax="404" data-ay="776" tabindex="0"><text x="288" y="779.2" text-anchor="end"><tspan class="cd">S-15</tspan><tspan dx="5">腰侧 · 胁肋</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="inguinal" data-layer="surface" data-side="L" data-y0="992" data-ax="433" data-ay="860" tabindex="0"><text x="288" y="995.2" text-anchor="end"><tspan class="cd">S-16</tspan><tspan dx="5">腹股沟</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="pubic" data-layer="surface" data-side="R" data-y0="905" data-ax="470" data-ay="862" tabindex="0"><text x="648" y="908.2" text-anchor="start"><tspan class="cd">S-17</tspan><tspan dx="5">耻骨区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="perineum" data-layer="surface" data-side="R" data-y0="929" data-ax="470" data-ay="902" tabindex="0"><text x="648" y="932.2" text-anchor="start"><tspan class="cd">S-18</tspan><tspan dx="5">会阴</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="gluteal" data-layer="surface" data-side="L" data-y0="920" data-ax="452" data-ay="838" tabindex="0"><text x="288" y="923.2" text-anchor="end"><tspan class="cd">S-19</tspan><tspan dx="5">臀部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="sacral" data-layer="surface" data-side="R" data-y0="857" data-ax="470" data-ay="835" tabindex="0"><text x="648" y="860.2" text-anchor="start"><tspan class="cd">S-20</tspan><tspan dx="5">骶尾部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="back_upper" data-layer="surface" data-side="R" data-y0="628" data-ax="470" data-ay="628" tabindex="0"><text x="648" y="631.2" text-anchor="start"><tspan class="cd">S-21</tspan><tspan dx="5">上背 · 肩胛区</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="back_lower" data-layer="surface" data-side="R" data-y0="760" data-ax="470" data-ay="760" tabindex="0"><text x="648" y="763.2" text-anchor="start"><tspan class="cd">S-22</tspan><tspan dx="5">下背 · 腰部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="shoulder" data-layer="surface" data-side="L" data-y0="606" data-ax="384" data-ay="606" tabindex="0"><text x="288" y="609.2" text-anchor="end"><tspan class="cd">S-23</tspan><tspan dx="5">肩部 · 三角肌</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="upper_arm" data-layer="surface" data-side="L" data-y0="706" data-ax="376" data-ay="704" tabindex="0"><text x="288" y="709.2" text-anchor="end"><tspan class="cd">S-24</tspan><tspan dx="5">上臂</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="elbow" data-layer="surface" data-side="L" data-y0="800" data-ax="366" data-ay="780" tabindex="0"><text x="288" y="803.2" text-anchor="end"><tspan class="cd">S-25</tspan><tspan dx="5">肘部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="forearm" data-layer="surface" data-side="L" data-y0="944" data-ax="356" data-ay="840" tabindex="0"><text x="288" y="947.2" text-anchor="end"><tspan class="cd">S-26</tspan><tspan dx="5">前臂</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="wrist" data-layer="surface" data-side="L" data-y0="1040" data-ax="350" data-ay="902" tabindex="0"><text x="288" y="1043.2" text-anchor="end"><tspan class="cd">S-27</tspan><tspan dx="5">腕部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="hand" data-layer="surface" data-side="L" data-y0="1088" data-ax="348" data-ay="946" tabindex="0"><text x="288" y="1091.2" text-anchor="end"><tspan class="cd">S-28</tspan><tspan dx="5">手</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="thigh" data-layer="surface" data-side="L" data-y0="1136" data-ax="428" data-ay="966" tabindex="0"><text x="288" y="1139.2" text-anchor="end"><tspan class="cd">S-30</tspan><tspan dx="5">大腿</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="knee" data-layer="surface" data-side="L" data-y0="1208" data-ax="425" data-ay="1076" tabindex="0"><text x="288" y="1211.2" text-anchor="end"><tspan class="cd">S-31</tspan><tspan dx="5">膝部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="ankle" data-layer="surface" data-side="L" data-y0="1304" data-ax="420" data-ay="1294" tabindex="0"><text x="288" y="1307.2" text-anchor="end"><tspan class="cd">S-33</tspan><tspan dx="5">踝部</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="foot" data-layer="surface" data-side="L" data-y0="1376" data-ax="420" data-ay="1326" tabindex="0"><text x="288" y="1379.2" text-anchor="end"><tspan class="cd">S-34</tspan><tspan dx="5">足 · 足背／足底</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="thigh_back" data-layer="surface" data-side="L" data-y0="1184" data-ax="434" data-ay="996" tabindex="0"><text x="288" y="1187.2" text-anchor="end"><tspan class="cd">S-36</tspan><tspan dx="5">腘绳肌群</tspan></text></g>
<g class="lbl lbl--surface L-surface" data-site="calf" data-layer="surface" data-side="L" data-y0="1232" data-ax="423" data-ay="1180" tabindex="0"><text x="288" y="1235.2" text-anchor="end"><tspan class="cd">S-37</tspan><tspan dx="5">小腿 · 腓肠肌</tspan></text></g>
</g></g>
<g class="lbl-col" data-col="facial"><g class="lbl-cluster">
</g></g>
<g class="lbl-col" data-col="organs"><g class="lbl-cluster">
<g class="lbl lbl--organs L-organs" data-site="brain" data-layer="organs" data-side="L" data-y0="412" data-ax="470" data-ay="390" tabindex="0"><text x="288" y="415.2" text-anchor="end"><tspan class="cd">O-19</tspan><tspan dx="5">脑 · 大脑皮质</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="kidney_r" data-layer="organs" data-side="L" data-y0="824" data-ax="436" data-ay="780" tabindex="0"><text x="288" y="827.2" text-anchor="end"><tspan class="cd">O-20</tspan><tspan dx="5">肾（右）</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="kidney_l" data-layer="organs" data-side="R" data-y0="784" data-ax="504" data-ay="780" tabindex="0"><text x="648" y="787.2" text-anchor="start"><tspan class="cd">O-21</tspan><tspan dx="5">肾（左）</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="ureter_r" data-layer="organs" data-side="L" data-y0="968" data-ax="434" data-ay="842" tabindex="0"><text x="288" y="971.2" text-anchor="end"><tspan class="cd">O-22</tspan><tspan dx="5">输尿管（右）</tspan></text></g>
<g class="lbl lbl--organs L-organs" data-site="ureter_l" data-layer="organs" data-side="R" data-y0="881" data-ax="506" data-ay="842" tabindex="0"><text x="648" y="884.2" text-anchor="start"><tspan class="cd">O-23</tspan><tspan dx="5">输尿管（左）</tspan></text></g>
</g></g>
<g class="lbl-col" data-col="skeleton"><g class="lbl-cluster">
<g class="lbl lbl--skeleton L-skeleton" data-site="skull" data-layer="skeleton" data-side="R" data-y0="528" data-ax="470" data-ay="420" tabindex="0"><text x="648" y="531.2" text-anchor="start"><tspan class="cd">B-01</tspan><tspan dx="5">颅骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="cervical" data-layer="skeleton" data-side="R" data-y0="552" data-ax="470" data-ay="534" tabindex="0"><text x="648" y="555.2" text-anchor="start"><tspan class="cd">B-02</tspan><tspan dx="5">颈椎 · 7 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="thoracic" data-layer="skeleton" data-side="R" data-y0="652" data-ax="470" data-ay="634" tabindex="0"><text x="648" y="655.2" text-anchor="start"><tspan class="cd">B-03</tspan><tspan dx="5">胸椎 · 12 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="lumbar" data-layer="skeleton" data-side="R" data-y0="736" data-ax="470" data-ay="736" tabindex="0"><text x="648" y="739.2" text-anchor="start"><tspan class="cd">B-04</tspan><tspan dx="5">腰椎 · 5 节</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="sacrum" data-layer="skeleton" data-side="R" data-y0="808" data-ax="470" data-ay="800" tabindex="0"><text x="648" y="811.2" text-anchor="start"><tspan class="cd">B-05</tspan><tspan dx="5">骶骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="coccyx" data-layer="skeleton" data-side="R" data-y0="833" data-ax="470" data-ay="833" tabindex="0"><text x="648" y="836.2" text-anchor="start"><tspan class="cd">B-06</tspan><tspan dx="5">尾骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="ribs" data-layer="skeleton" data-side="R" data-y0="676" data-ax="520" data-ay="640" tabindex="0"><text x="648" y="679.2" text-anchor="start"><tspan class="cd">B-07</tspan><tspan dx="5">肋骨 · 12 对</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="scapula" data-layer="skeleton" data-side="L" data-y0="630" data-ax="446" data-ay="618" tabindex="0"><text x="288" y="633.2" text-anchor="end"><tspan class="cd">B-09</tspan><tspan dx="5">肩胛骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="humerus" data-layer="skeleton" data-side="L" data-y0="682" data-ax="376" data-ay="682" tabindex="0"><text x="288" y="685.2" text-anchor="end"><tspan class="cd">B-11</tspan><tspan dx="5">肱骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="radius" data-layer="skeleton" data-side="L" data-y0="872" data-ax="356" data-ay="822" tabindex="0"><text x="288" y="875.2" text-anchor="end"><tspan class="cd">B-12</tspan><tspan dx="5">桡骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="ulna" data-layer="skeleton" data-side="L" data-y0="896" data-ax="376" data-ay="822" tabindex="0"><text x="288" y="899.2" text-anchor="end"><tspan class="cd">B-13</tspan><tspan dx="5">尺骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="carpals" data-layer="skeleton" data-side="L" data-y0="1016" data-ax="365" data-ay="893" tabindex="0"><text x="288" y="1019.2" text-anchor="end"><tspan class="cd">B-14</tspan><tspan dx="5">腕骨 · 8 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="metacarpals" data-layer="skeleton" data-side="L" data-y0="1064" data-ax="365" data-ay="930" tabindex="0"><text x="288" y="1067.2" text-anchor="end"><tspan class="cd">B-15</tspan><tspan dx="5">掌骨 · 5 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="phalanges" data-layer="skeleton" data-side="L" data-y0="1160" data-ax="365" data-ay="970" tabindex="0"><text x="288" y="1163.2" text-anchor="end"><tspan class="cd">B-16</tspan><tspan dx="5">指骨 · 14 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="pelvis_bone" data-layer="skeleton" data-side="L" data-y0="848" data-ax="424" data-ay="806" tabindex="0"><text x="288" y="851.2" text-anchor="end"><tspan class="cd">B-17</tspan><tspan dx="5">骨盆 · 髋骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="femur" data-layer="skeleton" data-side="L" data-y0="1112" data-ax="424" data-ay="960" tabindex="0"><text x="288" y="1115.2" text-anchor="end"><tspan class="cd">B-18</tspan><tspan dx="5">股骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="tibia" data-layer="skeleton" data-side="L" data-y0="1256" data-ax="421" data-ay="1180" tabindex="0"><text x="288" y="1259.2" text-anchor="end"><tspan class="cd">B-20</tspan><tspan dx="5">胫骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="fibula" data-layer="skeleton" data-side="L" data-y0="1280" data-ax="441" data-ay="1190" tabindex="0"><text x="288" y="1283.2" text-anchor="end"><tspan class="cd">B-21</tspan><tspan dx="5">腓骨</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="tarsals" data-layer="skeleton" data-side="L" data-y0="1328" data-ax="417" data-ay="1297" tabindex="0"><text x="288" y="1331.2" text-anchor="end"><tspan class="cd">B-22</tspan><tspan dx="5">跗骨 · 7 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="metatarsals" data-layer="skeleton" data-side="L" data-y0="1352" data-ax="416" data-ay="1322" tabindex="0"><text x="288" y="1355.2" text-anchor="end"><tspan class="cd">B-23</tspan><tspan dx="5">跖骨 · 5 块</tspan></text></g>
<g class="lbl lbl--skeleton L-skeleton" data-site="toe_bones" data-layer="skeleton" data-side="L" data-y0="1400" data-ax="417" data-ay="1341" tabindex="0"><text x="288" y="1403.2" text-anchor="end"><tspan class="cd">B-24</tspan><tspan dx="5">趾骨 · 14 块</tspan></text></g>
</g></g>
</g>
<g class="L-facial" data-inset="oral">
<rect class="inset-card" x="664" y="44" width="390" height="392" rx="18"/>
<text class="inset-ttl" x="688" y="72">ORAL CAVITY · 口腔放大 ×3</text>
<text class="inset-cap" x="688" y="92">唇 / 舌 / 牙列 / 咽门 可直接点选</text>
<rect class="inset-frame" x="690" y="104" width="338" height="252" rx="14"/>
<path class="cavity" d="M733,224C739.3,220.6 766.1,214.4 778,212C789.9,209.6 806.7,208 818,207C829.3,206 847.5,205 859,205C870.5,205 888.7,206 900,207C911.3,208 928.1,209.6 940,212C951.9,214.4 978.7,220.6 985,224C991.3,227.4 991.3,232.6 985,236C978.7,239.4 951.9,245.6 940,248C928.1,250.4 911.3,252 900,253C888.7,254 870.5,255 859,255C847.5,255 829.3,254 818,253C806.7,252 789.9,250.4 778,248C766.1,245.6 739.3,239.4 733,236C726.7,232.6 726.7,227.4 733,224Z"/>
<g class="site lip" data-site="lips_upper" data-layer="facial" data-tx="859" data-ty="200" data-name="上唇" data-code="F-04a" tabindex="0" role="button" aria-label="上唇"><path d="M711,230C709.7,227.5 717.1,211.3 724,206C730.9,200.7 748.5,195.4 760,192C771.5,188.6 792.1,184 806,182C819.9,180 844.2,178 859,178C873.8,178 898.1,180 912,182C925.9,184 946.5,188.6 958,192C969.5,195.4 987.1,200.7 994,206C1000.9,211.3 1008.3,227.5 1007,230C1005.7,232.5 994.4,226.5 985,224C975.6,221.5 951.9,214.4 940,212C928.1,209.6 911.3,208 900,207C888.7,206 870.5,205 859,205C847.5,205 829.3,206 818,207C806.7,208 789.9,209.6 778,212C766.1,214.4 742.4,221.5 733,224C723.6,226.5 712.3,232.5 711,230Z"/></g>
<g class="site lip lip--low" data-site="lips_lower" data-layer="facial" data-tx="859" data-ty="262" data-name="下唇" data-code="F-04b" tabindex="0" role="button" aria-label="下唇"><path d="M711,230C712.3,227.5 723.6,233.5 733,236C742.4,238.5 766.1,245.6 778,248C789.9,250.4 806.7,252 818,253C829.3,254 847.5,255 859,255C870.5,255 888.7,254 900,253C911.3,252 928.1,250.4 940,248C951.9,245.6 975.6,238.5 985,236C994.4,233.5 1005.7,227.5 1007,230C1008.3,232.5 1000.9,248.7 994,254C987.1,259.3 969.5,264.6 958,268C946.5,271.4 925.9,276 912,278C898.1,280 873.8,282 859,282C844.2,282 819.9,280 806,278C792.1,276 771.5,271.4 760,268C748.5,264.6 730.9,259.3 724,254C717.1,248.7 709.7,232.5 711,230Z"/></g>
<g class="site tongue-z" data-site="tongue" data-layer="facial" data-tx="859" data-ty="252" data-name="舌 · 舌体" data-code="F-06" tabindex="0" role="button" aria-label="舌 · 舌体"><path d="M792,248C794.2,244.4 810.6,241.4 820,240C829.4,238.6 848.1,238 859,238C869.9,238 888.6,238.6 898,240C907.4,241.4 923.8,244.4 926,248C928.2,251.6 923.4,262.5 914,266C904.6,269.5 874.4,273 859,273C843.6,273 813.4,269.5 804,266C794.6,262.5 789.8,251.6 792,248Z"/></g>
<g class="site fauces" data-site="fauces" data-layer="facial" data-tx="859" data-ty="212" data-name="咽喉 · 咽门" data-code="F-05" tabindex="0" role="button" aria-label="咽喉 · 咽门"><path d="M850,197C852.9,195.5 865.1,195.5 868,197C870.9,198.5 872.3,205.8 871,208C869.7,210.2 862.4,213 859,213C855.6,213 848.3,210.2 847,208C845.7,205.8 847.1,198.5 850,197Z"/></g>
<g class="site tooth-z" data-site="teeth" data-layer="facial" data-tx="859" data-ty="224" data-name="牙列 · 上下颌牙" data-code="F-04c" tabindex="0" role="button" aria-label="牙列 · 上下颌牙"><path d="M752,222C759.6,219.2 791,213 806,211C821,209 844.2,208 859,208C873.8,208 897,209 912,211C927,213 958.4,219.2 966,222C973.6,224.8 973.6,231.1 966,231C958.4,230.9 927,222.8 912,221C897,219.2 873.8,218 859,218C844.2,218 821,219.2 806,221C791,222.8 759.6,230.9 752,231C744.4,231.1 744.4,224.8 752,222Z"/><path d="M752,231C758.7,227.6 791,222.8 806,221C821,219.2 844.2,218 859,218C873.8,218 897,219.2 912,221C927,222.8 959.3,227.6 966,231C972.7,234.4 967.6,244.4 960,245C952.4,245.6 926.1,236.8 912,235C897.9,233.2 873.8,232 859,232C844.2,232 820.1,233.2 806,235C791.9,236.8 765.6,245.6 758,245C750.4,244.4 745.3,234.4 752,231Z"/></g>
<path class="tooth-line" d="M800,216"/>
<path class="tooth-line" d="M825,213"/>
<path class="tooth-line" d="M847,212"/>
<path class="tooth-line" d="M871,212"/>
<path class="tooth-line" d="M893,213"/>
<path class="tooth-line" d="M918,216"/>
<path class="tooth-line" d="M800,228"/>
<path class="tooth-line" d="M825,225"/>
<path class="tooth-line" d="M871,225"/>
<path class="tooth-line" d="M896,228"/>
<text class="mouth-hint" x="864" y="376" text-anchor="middle">口腔示意：上／下唇、牙列、舌体、咽门</text>
<text class="inset-cap" x="864" y="396" text-anchor="middle">口腔属头面部，与面部标记联动</text>
</g>
<g transform="translate(0,-92)"><g class="bm-tip"><rect x="0" y="0" width="120" height="38" rx="8"/><text class="t1" x="11" y="16"></text><text class="t2" x="11" y="29"></text></g></g>
<text class="bm-sub" x="40" y="1412">自绘示意图 · 非诊断用途 ｜ 分区口径参照 Gray's Anatomy (1918, 公有领域) 通行划分</text>
<text class="bm-sub" x="1040" y="1412" text-anchor="end">N=111 SITES</text>
<script type="text/javascript"><![CDATA[
(function(){
  var root = document.currentScript && document.currentScript.closest('svg');
  if(!root || root.dataset.bmReady) return;
  root.dataset.bmReady = "1";
  var tip = root.querySelector('.bm-tip');
  var tipR = tip && tip.querySelector('rect');
  var tipT = tip && tip.querySelector('.t1');
  var tipC = tip && tip.querySelector('.t2');
  var cur = null;

  function sites(){ return root.querySelectorAll('.site'); }
  function lbls(){ return root.querySelectorAll('.lbl'); }

  function layout(){
    var view = root.querySelector('.bm-view[data-view="'+root.dataset.view+'"]');
    if(!view) return;
    var cols = {L:[], R:[]};
    view.querySelectorAll('.lbl').forEach(function(g){
      if(g.style.display === 'none') return;
      cols[g.dataset.side].push({g:g, y0:parseFloat(g.dataset.y0)});
    });
    var top = 352, bot = 1452;
    Object.keys(cols).forEach(function(k){
      var arr = cols[k];
      if(!arr.length) return;
      arr.sort(function(a,b){ return a.y0 - b.y0; });
      var gap = Math.min(24, Math.max(12.4, (bot-top)/arr.length));
      var dense = gap < 15.2;
      var y = top;
      for(var i=0;i<arr.length;i++){
        y = Math.max(y, Math.min(bot, arr[i].y0));
        if(i) y = Math.max(y, arr[i-1].y+gap);
        arr[i].y = y;
      }
      var over = arr[arr.length-1].y - bot;
      if(over > 0){
        for(var j=arr.length-1;j>=0;j--){
          arr[j].y = Math.min(arr[j].y-over, j===arr.length-1 ? bot : arr[j+1].y-gap);
        }
      }
      arr.forEach(function(o){
        var g = o.g, ay = parseFloat(g.dataset.ay), ax = parseFloat(g.dataset.ax);
        g.setAttribute('transform','translate(0,'+(o.y - o.y0)+')');
        var lead = view.querySelector('.lead[data-lead="'+g.dataset.site+'"]');
        if(lead){
          var x0 = k === 'L' ? 296 : 884;
          lead.setAttribute('d','M'+x0+','+o.y+' L'+((x0+ax)/2)+','+((o.y+ay)/2)+' L'+ax+','+ay);
        }
      });
      var g0 = view.querySelector('.lbl-col[data-col="'+k+'"]');
      if(g0) g0.classList.toggle('dense', dense);
    });
  }

  function sync(id){
    sites().forEach(function(s){ s.classList.toggle('is-active', s.dataset.site === id); });
    lbls().forEach(function(g){ g.classList.toggle('is-active', g.dataset.site === id); });
    root.querySelectorAll('.les-site').forEach(function(s){ s.classList.toggle('is-active', s.dataset.site === id); });
    cur = id;
    try{ root.dispatchEvent(new CustomEvent('bm:select',{detail:{site:id},bubbles:true})); }catch(e){}
  }

  function showTip(name, code, sys){
    if(!tip) return;
    tipT.textContent = name || '';
    tipC.textContent = (code||'') + (sys? ' · '+sys : '');
    var w = Math.max(84, (name||'').length*10.6 + 24);
    tipR.setAttribute('width', w);
    tipR.setAttribute('height', 38);
    tip.classList.add('on');
  }
  function hideTip(){ if(tip) tip.classList.remove('on'); }

  root.addEventListener('pointerover', function(e){
    var t = e.target.closest('.site,.les-site');
    if(!t) return;
    var x = parseFloat(t.dataset.tx||0), y = parseFloat(t.dataset.ty||0);
    var w = Math.max(84, (t.dataset.name||'').length*10.6 + 24);
    if(tip){ tip.setAttribute('transform','translate('+(x-w/2)+','+(y-50)+')'); }
    showTip(t.dataset.name, t.dataset.code, t.dataset.sysname || t.dataset.status);
  });
  root.addEventListener('pointerout', function(e){
    if(e.target.closest('.site,.les-site')) hideTip();
  });
  root.addEventListener('click', function(e){
    var t = e.target.closest('.site,.lbl,.les-site');
    if(!t) return;
    sync(t.dataset.site);
    hideTip();
  });
  root.addEventListener('keydown', function(e){
    if(e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target.closest ? e.target.closest('.site,.les-site') : null;
    if(t){ e.preventDefault(); sync(t.dataset.site); }
  });

  root._bm = {
    root: root,
    select: sync,
    get selected(){ return cur; },
    setView: function(v){ root.dataset.view = v; layout(); },
    setLayer: function(name, on){ root.classList.toggle('on-'+name, !!on); layout(); },
    setSkin: function(on){ root.classList.toggle('on-skin', !!on); layout(); },
    setAnnotate: function(on){ root.classList.toggle('annotate', !!on); },
    relayout: layout
  };
  layout();
  setTimeout(layout, 60);
  window.addEventListener('resize', function(){ layout(); });
})();
]]><\/script>
</svg>`,D=JSON.parse(`{
  "version": "6.0",
  "generatedAt": "2026-12-20",
  "asset": {
    "file": "body-map-v6.svg",
    "theme": "soft-body-scan",
    "viewBox": "0 0 1080 1430",
    "rootSelector": ".body-map",
    "stateAttributes": {
      "view": "data-view=\\"front|back\\"",
      "layers": "class=\\"on-surface on-skin on-facial on-organs on-skeleton\\"",
      "annotate": "class=\\"annotate\\"（皮肤标注态：病灶脉冲 + 编号）",
      "site": "data-site",
      "layer": "data-layer",
      "system": "data-sys",
      "lesion": "data-site=\\"LS-01\\"（病灶节点同样带 data-site）",
      "selected": "class=\\"is-active\\""
    },
    "defaultState": {
      "view": "front",
      "layers": ["surface", "facial", "organs"],
      "skin": true,
      "annotate": false,
      "selected": "heart"
    },
    "api": "root._bm.select(id) / setView('front|back') / setLayer('skin',true) / setSkin(true) / setAnnotate(true) / relayout()",
    "event": "选中时在根节点派发 bm:select，detail.site 为部位或病灶 id",
    "interaction": "悬停与点选同步图形、标签与宿主列表；皮肤层开启后体表分区可单独点选，标注态下病灶显示脉冲光晕与编号。",
    "visual": "体表半透明 + 细线分区 + 低饱和器官 + 柔光；不使用写实或血腥表达。"
  },
  "layers": [
    {
      "id": "surface",
      "label": "体表",
      "en": "SURFACE",
      "onByDefault": true,
      "count": 37
    },
    {
      "id": "skin",
      "label": "皮肤",
      "en": "SKIN",
      "onByDefault": true,
      "count": 16
    },
    {
      "id": "facial",
      "label": "五官",
      "en": "FACIAL",
      "onByDefault": true,
      "count": 11
    },
    {
      "id": "organs",
      "label": "内脏",
      "en": "ORGANS",
      "onByDefault": true,
      "count": 23
    },
    {
      "id": "skeleton",
      "label": "骨骼",
      "en": "SKELETON",
      "onByDefault": false,
      "count": 24
    }
  ],
  "systems": [
    {
      "id": "cardio",
      "label": "心血管",
      "color": "#DC2626",
      "soft": "#FEE2E2",
      "mid": "#FCA5A5"
    },
    {
      "id": "resp",
      "label": "呼吸",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "mid": "#93C5FD"
    },
    {
      "id": "digest",
      "label": "消化",
      "color": "#B45309",
      "soft": "#FEF3C7",
      "mid": "#FCD34D"
    },
    {
      "id": "urin",
      "label": "泌尿生殖",
      "color": "#6D28D9",
      "soft": "#EDE9FE",
      "mid": "#C4B5FD"
    },
    {
      "id": "endo",
      "label": "内分泌",
      "color": "#0F766E",
      "soft": "#CCFBF1",
      "mid": "#5EEAD4"
    },
    {
      "id": "neuro",
      "label": "神经",
      "color": "#0891B2",
      "soft": "#CFFAFE",
      "mid": "#67E8F9"
    }
  ],
  "sites": [
    {
      "code": "S-01",
      "id": "head_parietal",
      "label": "顶部",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 452,
        "y": 356
      }
    },
    {
      "code": "S-02",
      "id": "head_forehead",
      "label": "额部 · 额窦区",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 462,
        "y": 375
      }
    },
    {
      "code": "S-03",
      "id": "head_temple",
      "label": "颞部 · 颞动脉",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 432,
        "y": 408
      }
    },
    {
      "code": "S-04",
      "id": "head_face",
      "label": "面部",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 445,
        "y": 432
      }
    },
    {
      "code": "S-05",
      "id": "head_cheek",
      "label": "颊部 · 腮腺区",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 441,
        "y": 450
      }
    },
    {
      "code": "S-06",
      "id": "head_jaw",
      "label": "下颌 · 咬肌区",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 442,
        "y": 481
      }
    },
    {
      "code": "S-07",
      "id": "head_chin",
      "label": "颏部",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 493
      }
    },
    {
      "code": "S-08",
      "id": "head_occiput",
      "label": "枕部",
      "layer": "surface",
      "parent": "head",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 388
      }
    },
    {
      "code": "S-09",
      "id": "neck",
      "label": "颈部",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 480,
        "y": 548
      }
    },
    {
      "code": "S-10",
      "id": "chest",
      "label": "胸部 · 前胸",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 610
      }
    },
    {
      "code": "S-11",
      "id": "breast",
      "label": "乳房 · 乳腺区",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 462,
        "y": 662
      }
    },
    {
      "code": "S-12",
      "id": "axilla",
      "label": "腋窝",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 414,
        "y": 646
      }
    },
    {
      "code": "S-13",
      "id": "epigastrium",
      "label": "上腹 · 心窝",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 726
      }
    },
    {
      "code": "S-14",
      "id": "abdomen",
      "label": "腹部 · 脐周",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 802
      }
    },
    {
      "code": "S-15",
      "id": "flank",
      "label": "腰侧 · 胁肋",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 404,
        "y": 776
      }
    },
    {
      "code": "S-16",
      "id": "inguinal",
      "label": "腹股沟",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 433,
        "y": 860
      }
    },
    {
      "code": "S-17",
      "id": "pubic",
      "label": "耻骨区",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 862
      }
    },
    {
      "code": "S-18",
      "id": "perineum",
      "label": "会阴",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 902
      }
    },
    {
      "code": "S-19",
      "id": "gluteal",
      "label": "臀部",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 452,
        "y": 838
      }
    },
    {
      "code": "S-20",
      "id": "sacral",
      "label": "骶尾部",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 835
      }
    },
    {
      "code": "S-21",
      "id": "back_upper",
      "label": "上背 · 肩胛区",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 628
      }
    },
    {
      "code": "S-22",
      "id": "back_lower",
      "label": "下背 · 腰部",
      "layer": "surface",
      "parent": "torso",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 760
      }
    },
    {
      "code": "S-23",
      "id": "shoulder",
      "label": "肩部 · 三角肌",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 384,
        "y": 606
      }
    },
    {
      "code": "S-24",
      "id": "upper_arm",
      "label": "上臂",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 376,
        "y": 704
      }
    },
    {
      "code": "S-25",
      "id": "elbow",
      "label": "肘部",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 366,
        "y": 780
      }
    },
    {
      "code": "S-26",
      "id": "forearm",
      "label": "前臂",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 356,
        "y": 840
      }
    },
    {
      "code": "S-27",
      "id": "wrist",
      "label": "腕部",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 350,
        "y": 902
      }
    },
    {
      "code": "S-28",
      "id": "hand",
      "label": "手",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 348,
        "y": 946
      }
    },
    {
      "code": "S-29",
      "id": "finger",
      "label": "手指",
      "layer": "surface",
      "parent": "arm",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 348,
        "y": 986
      }
    },
    {
      "code": "S-30",
      "id": "thigh",
      "label": "大腿",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 428,
        "y": 966
      }
    },
    {
      "code": "S-31",
      "id": "knee",
      "label": "膝部",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 425,
        "y": 1076
      }
    },
    {
      "code": "S-32",
      "id": "shin",
      "label": "小腿",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 423,
        "y": 1180
      }
    },
    {
      "code": "S-33",
      "id": "ankle",
      "label": "踝部",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 420,
        "y": 1294
      }
    },
    {
      "code": "S-34",
      "id": "foot",
      "label": "足 · 足背／足底",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 420,
        "y": 1326
      }
    },
    {
      "code": "S-35",
      "id": "toe",
      "label": "脚趾",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 420,
        "y": 1339
      }
    },
    {
      "code": "S-36",
      "id": "thigh_back",
      "label": "腘绳肌群",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 434,
        "y": 996
      }
    },
    {
      "code": "S-37",
      "id": "calf",
      "label": "小腿 · 腓肠肌",
      "layer": "surface",
      "parent": "leg",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 423,
        "y": 1180
      }
    },
    {
      "code": "K-01",
      "id": "skin_cheek",
      "label": "面颊区",
      "layer": "skin",
      "parent": "head_cheek",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 441.5,
        "y": 451.0
      }
    },
    {
      "code": "K-02",
      "id": "skin_neck",
      "label": "颈部区",
      "layer": "skin",
      "parent": "neck",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470.0,
        "y": 530.0
      }
    },
    {
      "code": "K-03",
      "id": "skin_chest",
      "label": "前胸区",
      "layer": "skin",
      "parent": "chest",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470.0,
        "y": 613.0
      }
    },
    {
      "code": "K-04",
      "id": "skin_abdomen",
      "label": "腹部区",
      "layer": "skin",
      "parent": "abdomen",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470.0,
        "y": 804.0
      }
    },
    {
      "code": "K-05",
      "id": "skin_upper_arm",
      "label": "上臂区",
      "layer": "skin",
      "parent": "upper_arm",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 369.0,
        "y": 705.0
      }
    },
    {
      "code": "K-06",
      "id": "skin_forearm",
      "label": "前臂区",
      "layer": "skin",
      "parent": "forearm",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 352.0,
        "y": 839.0
      }
    },
    {
      "code": "K-07",
      "id": "skin_hand",
      "label": "手背区",
      "layer": "skin",
      "parent": "hand",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 344.0,
        "y": 942.0
      }
    },
    {
      "code": "K-08",
      "id": "skin_thigh",
      "label": "大腿区",
      "layer": "skin",
      "parent": "thigh",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 430.0,
        "y": 966.0
      }
    },
    {
      "code": "K-09",
      "id": "skin_shin",
      "label": "小腿区",
      "layer": "skin",
      "parent": "shin",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 423.0,
        "y": 1186.0
      }
    },
    {
      "code": "K-10",
      "id": "skin_foot",
      "label": "足背区",
      "layer": "skin",
      "parent": "foot",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 421.0,
        "y": 1324.0
      }
    },
    {
      "code": "K-11",
      "id": "skin_back_upper",
      "label": "上背区",
      "layer": "skin",
      "parent": "back_upper",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470.0,
        "y": 629.0
      }
    },
    {
      "code": "K-12",
      "id": "skin_back_lower",
      "label": "腰骶区",
      "layer": "skin",
      "parent": "back_lower",
      "system": null,
      "views": ["back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470.0,
        "y": 766.0
      }
    },
    {
      "code": "K-13",
      "id": "skin_upper_arm_back",
      "label": "上臂后区",
      "layer": "skin",
      "parent": "upper_arm",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 369.0,
        "y": 705.0
      }
    },
    {
      "code": "K-14",
      "id": "skin_forearm_back",
      "label": "前臂后区",
      "layer": "skin",
      "parent": "forearm",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 353.0,
        "y": 839.0
      }
    },
    {
      "code": "K-15",
      "id": "skin_calf",
      "label": "小腿后区",
      "layer": "skin",
      "parent": "shin",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 424.0,
        "y": 1188.0
      }
    },
    {
      "code": "K-16",
      "id": "skin_sole",
      "label": "足底 / 足跟区",
      "layer": "skin",
      "parent": "foot",
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 421.0,
        "y": 1323.0
      }
    },
    {
      "code": "F-01",
      "id": "eye",
      "label": "眼 · 眼球与眼睑",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 453,
        "y": 403
      }
    },
    {
      "code": "F-02",
      "id": "ear",
      "label": "耳 · 耳廓",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 430,
        "y": 417
      }
    },
    {
      "code": "F-03",
      "id": "nose",
      "label": "鼻 · 鼻腔",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 425
      }
    },
    {
      "code": "F-04",
      "id": "oral_cavity",
      "label": "口腔",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 458
      }
    },
    {
      "code": "F-05",
      "id": "pharynx",
      "label": "咽喉 · 咽后壁",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 514
      }
    },
    {
      "code": "F-06",
      "id": "larynx",
      "label": "喉 · 声门",
      "layer": "facial",
      "parent": "head",
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 538
      }
    },
    {
      "code": "F-07",
      "id": "lips_upper",
      "label": "上唇",
      "layer": "facial",
      "parent": "oral_cavity",
      "system": null,
      "views": [],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 859.0,
        "y": 204.0
      }
    },
    {
      "code": "F-08",
      "id": "lips_lower",
      "label": "下唇",
      "layer": "facial",
      "parent": "oral_cavity",
      "system": null,
      "views": [],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 859.0,
        "y": 256.0
      }
    },
    {
      "code": "F-09",
      "id": "fauces",
      "label": "咽喉 · 咽门",
      "layer": "facial",
      "parent": "oral_cavity",
      "system": null,
      "views": [],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 859.0,
        "y": 205.0
      }
    },
    {
      "code": "F-10",
      "id": "tongue",
      "label": "舌 · 舌体",
      "layer": "facial",
      "parent": "oral_cavity",
      "system": null,
      "views": [],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 859.0,
        "y": 255.5
      }
    },
    {
      "code": "F-11",
      "id": "teeth",
      "label": "牙列 · 上下颌牙",
      "layer": "facial",
      "parent": "oral_cavity",
      "system": null,
      "views": [],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 859.0,
        "y": 219.5
      }
    },
    {
      "code": "O-01",
      "id": "thyroid",
      "label": "甲状腺",
      "layer": "organs",
      "parent": null,
      "system": "endo",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 514
      }
    },
    {
      "code": "O-02",
      "id": "trachea",
      "label": "气管",
      "layer": "organs",
      "parent": null,
      "system": "resp",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 566
      }
    },
    {
      "code": "O-03",
      "id": "esophagus",
      "label": "食管",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 610
      }
    },
    {
      "code": "O-04",
      "id": "lung_r",
      "label": "肺（右）",
      "layer": "organs",
      "parent": null,
      "system": "resp",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 438,
        "y": 646
      }
    },
    {
      "code": "O-05",
      "id": "lung_l",
      "label": "肺（左）",
      "layer": "organs",
      "parent": null,
      "system": "resp",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 502,
        "y": 646
      }
    },
    {
      "code": "O-06",
      "id": "heart",
      "label": "心脏",
      "layer": "organs",
      "parent": null,
      "system": "cardio",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 476,
        "y": 668
      }
    },
    {
      "code": "O-07",
      "id": "liver",
      "label": "肝脏",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 452,
        "y": 720
      }
    },
    {
      "code": "O-08",
      "id": "gallbladder",
      "label": "胆囊",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 437,
        "y": 750
      }
    },
    {
      "code": "O-09",
      "id": "stomach",
      "label": "胃",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 500,
        "y": 730
      }
    },
    {
      "code": "O-10",
      "id": "spleen",
      "label": "脾脏",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 414,
        "y": 720
      }
    },
    {
      "code": "O-11",
      "id": "pancreas",
      "label": "胰腺",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 756
      }
    },
    {
      "code": "O-12",
      "id": "small_intestine",
      "label": "小肠",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 806
      }
    },
    {
      "code": "O-13",
      "id": "large_intestine",
      "label": "大肠",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 478,
        "y": 772
      }
    },
    {
      "code": "O-14",
      "id": "appendix",
      "label": "阑尾",
      "layer": "organs",
      "parent": null,
      "system": "digest",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 427,
        "y": 852
      }
    },
    {
      "code": "O-15",
      "id": "bladder",
      "label": "膀胱",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["front"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 862
      }
    },
    {
      "code": "O-16",
      "id": "uterus",
      "label": "子宫",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 886
      }
    },
    {
      "code": "O-17",
      "id": "ovary",
      "label": "卵巢",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 444,
        "y": 876
      }
    },
    {
      "code": "O-18",
      "id": "prostate",
      "label": "前列腺",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 898
      }
    },
    {
      "code": "O-19",
      "id": "brain",
      "label": "脑 · 大脑皮质",
      "layer": "organs",
      "parent": null,
      "system": "neuro",
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 390
      }
    },
    {
      "code": "O-20",
      "id": "kidney_r",
      "label": "肾（右）",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 436,
        "y": 780
      }
    },
    {
      "code": "O-21",
      "id": "kidney_l",
      "label": "肾（左）",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 504,
        "y": 780
      }
    },
    {
      "code": "O-22",
      "id": "ureter_r",
      "label": "输尿管（右）",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 434,
        "y": 842
      }
    },
    {
      "code": "O-23",
      "id": "ureter_l",
      "label": "输尿管（左）",
      "layer": "organs",
      "parent": null,
      "system": "urin",
      "views": ["back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 506,
        "y": 842
      }
    },
    {
      "code": "B-01",
      "id": "skull",
      "label": "颅骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 420
      }
    },
    {
      "code": "B-02",
      "id": "cervical",
      "label": "颈椎 · 7 节",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 534
      }
    },
    {
      "code": "B-03",
      "id": "thoracic",
      "label": "胸椎 · 12 节",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 634
      }
    },
    {
      "code": "B-04",
      "id": "lumbar",
      "label": "腰椎 · 5 节",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 470,
        "y": 736
      }
    },
    {
      "code": "B-05",
      "id": "sacrum",
      "label": "骶骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 800
      }
    },
    {
      "code": "B-06",
      "id": "coccyx",
      "label": "尾骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 833
      }
    },
    {
      "code": "B-07",
      "id": "ribs",
      "label": "肋骨 · 12 对",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": false,
      "core": true,
      "anchor": {
        "x": 520,
        "y": 640
      }
    },
    {
      "code": "B-08",
      "id": "sternum",
      "label": "胸骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 470,
        "y": 644
      }
    },
    {
      "code": "B-09",
      "id": "scapula",
      "label": "肩胛骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 446,
        "y": 618
      }
    },
    {
      "code": "B-10",
      "id": "clavicle",
      "label": "锁骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front"],
      "pair": false,
      "core": false,
      "anchor": {
        "x": 450,
        "y": 571
      }
    },
    {
      "code": "B-11",
      "id": "humerus",
      "label": "肱骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 376,
        "y": 682
      }
    },
    {
      "code": "B-12",
      "id": "radius",
      "label": "桡骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 356,
        "y": 822
      }
    },
    {
      "code": "B-13",
      "id": "ulna",
      "label": "尺骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 376,
        "y": 822
      }
    },
    {
      "code": "B-14",
      "id": "carpals",
      "label": "腕骨 · 8 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 365,
        "y": 893
      }
    },
    {
      "code": "B-15",
      "id": "metacarpals",
      "label": "掌骨 · 5 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 365,
        "y": 930
      }
    },
    {
      "code": "B-16",
      "id": "phalanges",
      "label": "指骨 · 14 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 365,
        "y": 970
      }
    },
    {
      "code": "B-17",
      "id": "pelvis_bone",
      "label": "骨盆 · 髋骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 424,
        "y": 806
      }
    },
    {
      "code": "B-18",
      "id": "femur",
      "label": "股骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 424,
        "y": 960
      }
    },
    {
      "code": "B-19",
      "id": "patella",
      "label": "髌骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 419,
        "y": 1060
      }
    },
    {
      "code": "B-20",
      "id": "tibia",
      "label": "胫骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": true,
      "anchor": {
        "x": 421,
        "y": 1180
      }
    },
    {
      "code": "B-21",
      "id": "fibula",
      "label": "腓骨",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 441,
        "y": 1190
      }
    },
    {
      "code": "B-22",
      "id": "tarsals",
      "label": "跗骨 · 7 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 417,
        "y": 1297
      }
    },
    {
      "code": "B-23",
      "id": "metatarsals",
      "label": "跖骨 · 5 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 416,
        "y": 1322
      }
    },
    {
      "code": "B-24",
      "id": "toe_bones",
      "label": "趾骨 · 14 块",
      "layer": "skeleton",
      "parent": null,
      "system": null,
      "views": ["front", "back"],
      "pair": true,
      "core": false,
      "anchor": {
        "x": 417,
        "y": 1341
      }
    }
  ],
  "skin": {
    "regions": [
      {
        "id": "skin_cheek",
        "label": "面颊区",
        "view": "front",
        "pair": true,
        "parent": "head_cheek",
        "group": "head_cheek",
        "anchor": {
          "x": 441.4,
          "y": 449.6
        }
      },
      {
        "id": "skin_neck",
        "label": "颈部区",
        "view": "front",
        "pair": false,
        "parent": "neck",
        "group": "neck",
        "anchor": {
          "x": 470.0,
          "y": 536.0
        }
      },
      {
        "id": "skin_chest",
        "label": "前胸区",
        "view": "front",
        "pair": false,
        "parent": "chest",
        "group": "chest",
        "anchor": {
          "x": 470.0,
          "y": 605.7
        }
      },
      {
        "id": "skin_abdomen",
        "label": "腹部区",
        "view": "front",
        "pair": false,
        "parent": "abdomen",
        "group": "abdomen",
        "anchor": {
          "x": 470.0,
          "y": 806.8
        }
      },
      {
        "id": "skin_upper_arm",
        "label": "上臂区",
        "view": "front",
        "pair": true,
        "parent": "upper_arm",
        "group": "upper_arm",
        "anchor": {
          "x": 371.3,
          "y": 705.3
        }
      },
      {
        "id": "skin_forearm",
        "label": "前臂区",
        "view": "front",
        "pair": true,
        "parent": "forearm",
        "group": "forearm",
        "anchor": {
          "x": 353.7,
          "y": 845.0
        }
      },
      {
        "id": "skin_hand",
        "label": "手背区",
        "view": "front",
        "pair": true,
        "parent": "hand",
        "group": "hand",
        "anchor": {
          "x": 345.7,
          "y": 943.7
        }
      },
      {
        "id": "skin_thigh",
        "label": "大腿区",
        "view": "front",
        "pair": true,
        "parent": "thigh",
        "group": "thigh",
        "anchor": {
          "x": 434.0,
          "y": 976.6
        }
      },
      {
        "id": "skin_shin",
        "label": "小腿区",
        "view": "front",
        "pair": true,
        "parent": "shin",
        "group": "shin",
        "anchor": {
          "x": 422.5,
          "y": 1197.0
        }
      },
      {
        "id": "skin_foot",
        "label": "足背区",
        "view": "front",
        "pair": true,
        "parent": "foot",
        "group": "foot",
        "anchor": {
          "x": 420.3,
          "y": 1324.3
        }
      },
      {
        "id": "skin_back_upper",
        "label": "上背区",
        "view": "back",
        "pair": false,
        "parent": "back_upper",
        "group": "back_upper",
        "anchor": {
          "x": 470.0,
          "y": 628.3
        }
      },
      {
        "id": "skin_back_lower",
        "label": "腰骶区",
        "view": "back",
        "pair": false,
        "parent": "back_lower",
        "group": "back_lower",
        "anchor": {
          "x": 470.0,
          "y": 762.7
        }
      },
      {
        "id": "skin_upper_arm_back",
        "label": "上臂后区",
        "view": "back",
        "pair": true,
        "parent": "upper_arm",
        "group": "upper_arm",
        "anchor": {
          "x": 372.3,
          "y": 705.3
        }
      },
      {
        "id": "skin_forearm_back",
        "label": "前臂后区",
        "view": "back",
        "pair": true,
        "parent": "forearm",
        "group": "forearm",
        "anchor": {
          "x": 355.0,
          "y": 845.0
        }
      },
      {
        "id": "skin_calf",
        "label": "小腿后区",
        "view": "back",
        "pair": true,
        "parent": "shin",
        "group": "shin",
        "anchor": {
          "x": 422.2,
          "y": 1200.0
        }
      },
      {
        "id": "skin_sole",
        "label": "足底 / 足跟区",
        "view": "back",
        "pair": true,
        "parent": "foot",
        "group": "foot",
        "anchor": {
          "x": 420.3,
          "y": 1323.7
        }
      }
    ],
    "lesionKinds": [
      {
        "id": "patch",
        "label": "斑块"
      },
      {
        "id": "macule",
        "label": "白斑"
      },
      {
        "id": "erythema",
        "label": "红斑"
      },
      {
        "id": "nevus",
        "label": "色素痣"
      }
    ],
    "lesionStatus": [
      {
        "id": "active",
        "label": "活动中"
      },
      {
        "id": "stable",
        "label": "稳定"
      }
    ],
    "lesions": [
      {
        "id": "LS-01",
        "label": "湿疹样斑块 · 钱币状",
        "kind": "patch",
        "kindLabel": "斑块",
        "regions": ["skin_forearm"],
        "view": "front",
        "size": "2.4 × 1.8 cm",
        "status": "active",
        "statusLabel": "活动中",
        "since": "2026-11-30",
        "note": "边界清、少量渗出，EASI 4.2",
        "anchor": {
          "x": 584,
          "y": 846
        }
      },
      {
        "id": "LS-02",
        "label": "色素减退斑",
        "kind": "macule",
        "kindLabel": "白斑",
        "regions": ["skin_cheek"],
        "view": "front",
        "size": "0.8 cm",
        "status": "stable",
        "statusLabel": "稳定",
        "since": "2026-10-18",
        "note": "无脱屑，随访观察",
        "anchor": {
          "x": 499,
          "y": 449
        }
      },
      {
        "id": "LS-03",
        "label": "瘙痒性红斑 · 抓痕",
        "kind": "erythema",
        "kindLabel": "红斑",
        "regions": ["skin_shin"],
        "view": "front",
        "size": "3.1 × 2.0 cm",
        "status": "active",
        "statusLabel": "活动中",
        "since": "2026-12-06",
        "note": "夜间瘙痒明显，抓痕 2 处",
        "anchor": {
          "x": 423,
          "y": 1180
        }
      },
      {
        "id": "LS-04",
        "label": "色素痣 · 对称",
        "kind": "nevus",
        "kindLabel": "色素痣",
        "regions": ["skin_back_upper"],
        "view": "back",
        "size": "0.5 cm",
        "status": "stable",
        "statusLabel": "稳定",
        "since": "2024-05-02",
        "note": "边缘规则，年度皮肤镜复查",
        "anchor": {
          "x": 502,
          "y": 630
        }
      }
    ],
    "cardUsage": "问题卡缩略图取病灶锚点所在的体表分区裁剪；档案按 regions[].group 归入部位一级分组。"
  },
  "cards": {
    "disease": [
      "部位 chip（label + data-site）",
      "状态胶囊（活动中 / 稳定 / 随访 / 康复）",
      "最近就诊",
      "负责医生",
      "在用疗程",
      "最新报告",
      "皮肤缩略图（lesions[].anchor 裁剪）",
      "快捷操作（复诊 / 加药 / 上传报告）"
    ],
    "member": [
      "档案封面（姓名 + 关系 + 编号）",
      "过敏条（高对比警示）",
      "在管问题按部位 chips 聚合",
      "最近就诊",
      "下次提醒"
    ],
    "archive": [
      "按部位一级分组（头颈 / 皮肤 / 胸腹 / 上肢 / 下肢 / 骨骼）",
      "section 内：疾病卡 + 时间轴 + 用药 + 报告"
    ]
  },
  "total": 111,
  "lesionCount": 4,
  "notes": [
    "全部图形为自绘示意图，非诊断级解剖，不用于定位或手术。",
    "分区口径参照 Gray's Anatomy (1918, 公有领域) 通行划分，不含第三方版权素材。",
    "左右按解剖学体位（受检者视角）：画面左侧为受检者右侧。",
    "标号前缀：S=体表 K=皮肤 F=五官 O=内脏 B=骨骼 LS=病灶。"
  ]
}
`),O=new Map(D.sites.map(e=>[e.id,e])),k={head_parietal:`site:crown`,head_forehead:`site:forehead`,head_temple:`site:temple`,head_face:`site:face`,head_cheek:`site:jaw`,head_jaw:`site:jaw`,head_chin:`site:jaw`,head_occiput:`site:occiput`,neck:`site:neck`,chest:`site:chest`,breast:`site:breast`,axilla:`site:chest`,epigastrium:`site:abdomen`,abdomen:`site:abdomen`,flank:`site:waist`,inguinal:`site:pelvis`,pubic:`site:pelvis`,perineum:`site:pelvis`,gluteal:`site:buttock`,sacral:`site:sacrum`,back_upper:`site:back`,back_lower:`site:waist`,shoulder:`site:shoulder`,upper_arm:`site:upper-arm`,elbow:`site:elbow`,forearm:`site:forearm`,wrist:`site:wrist-hand`,hand:`site:hand`,finger:`site:hand`,thigh:`site:thigh`,knee:`site:knee`,shin:`site:shin`,ankle:`site:foot-ankle`,foot:`site:foot`,toe:`site:foot`,thigh_back:`site:thigh`,calf:`site:calf`,skin_cheek:`site:face`,skin_neck:`site:neck`,skin_chest:`site:chest`,skin_abdomen:`site:abdomen`,skin_upper_arm:`site:upper-arm`,skin_forearm:`site:forearm`,skin_hand:`site:hand`,skin_thigh:`site:thigh`,skin_shin:`site:shin`,skin_foot:`site:foot`,skin_back_upper:`site:back`,skin_back_lower:`site:waist`,skin_upper_arm_back:`site:upper-arm`,skin_forearm_back:`site:forearm`,skin_calf:`site:calf`,skin_sole:`site:foot`,eye:`site:eye`,ear:`site:ear`,nose:`site:nose`,oral_cavity:`site:oral-dental`,pharynx:`site:pharynx`,larynx:`site:larynx`,lips_upper:`site:lip`,lips_lower:`site:lip`,fauces:`site:pharynx`,tongue:`site:tongue`,teeth:`site:tooth`,thyroid:`site:thyroid`,trachea:`site:trachea`,esophagus:`site:esophagus`,lung_r:`site:lung`,lung_l:`site:lung`,heart:`site:heart`,liver:`site:liver`,gallbladder:`site:gallbladder`,stomach:`site:stomach`,spleen:`site:spleen`,pancreas:`site:pancreas`,small_intestine:`site:small-intestine`,large_intestine:`site:large-intestine`,appendix:`site:appendix`,bladder:`site:bladder`,uterus:`site:uterus`,ovary:`site:ovary`,prostate:`site:prostate`,brain:`site:brain`,kidney_r:`site:kidney`,kidney_l:`site:kidney`,ureter_r:`site:ureter`,ureter_l:`site:ureter`,skull:`site:skull`,cervical:`site:cervical-spine`,thoracic:`site:thoracic-spine`,lumbar:`site:lumbar-spine`,sacrum:`site:sacrum`,coccyx:`site:sacrum`,ribs:`site:rib`,sternum:`site:sternum`,scapula:`site:scapula`,clavicle:`site:clavicle`,humerus:`site:humerus`,radius:`site:radius`,ulna:`site:ulna`,carpals:`site:carpal`,metacarpals:`site:metacarpal`,phalanges:`site:metacarpal`,pelvis_bone:`site:pelvic-bone`,femur:`site:femur`,patella:`site:patella`,tibia:`site:tibia`,fibula:`site:fibula`,tarsals:`site:tarsal`,metatarsals:`site:tarsal`,toe_bones:`site:toe-bone`},A=D.skin.regions.map(e=>({id:e.id,name:e.label,code:O.get(e.id)?.code??``,view:e.view,anchor:e.anchor,siteId:k[e.id]??`site:skin`})),j=[{id:`surface`,label:`体表`,defaultOn:!0,count:37},{id:`skin`,label:`皮肤`,defaultOn:!0,count:16},{id:`facial`,label:`五官`,defaultOn:!0,count:11},{id:`organs`,label:`内脏`,defaultOn:!0,count:23},{id:`skeleton`,label:`骨骼`,defaultOn:!1,count:24}],it=j.filter(e=>e.defaultOn).map(e=>e.id),M=(()=>{let e=new Set,t=[];for(let n of E.matchAll(/<[a-zA-Z][^>]*data-site="([^"]+)"[^>]*>/g)){let r=n[0],i=n[1];if(!i||i.startsWith(`LS-`)||e.has(i))continue;let a=/data-layer="([^"]+)"/.exec(r)?.[1];a&&(e.add(i),t.push({id:i,name:/data-name="([^"]*)"/.exec(r)?.[1]||O.get(i)?.label||i,code:/data-code="([^"]*)"/.exec(r)?.[1]||O.get(i)?.code||``,layer:a}))}return t})(),N=(()=>{let e={};for(let t of M){if(t.layer===`skin`)continue;let n=k[t.id];n&&(e[n]??=[]).push(t.id)}return e})(),at=f,ot=Object.fromEntries(D.sites.map(e=>[e.id,e.views??[`front`,`back`]])),P=t(),F=`
  :host { display: flex; justify-content: center; height: var(--bm-height, 760px); position: relative; }
  svg { height: 100%; width: 100%; max-width: 100%; max-height: 100%; }
  /* 页面内按 v6 的 mapcard 模式：隐藏设计稿的标签列、引线、图例与演示病灶，只留人体。 */
  .lbl, .lbl-col, .lbl-cluster, .lead, .leads, .ldot, .lg, .bm-tip, .les-site, [data-inset] { display: none !important; }
  /* 选中态统一用柔和外发光，避免整块色斑压住人体结构。 */
  .body-map .zone.is-active { filter: drop-shadow(0 0 7px rgba(13, 148, 136, 0.55)); }
  .body-map .sk.is-active { fill: rgba(190, 24, 93, 0.08); filter: drop-shadow(0 0 7px rgba(190, 24, 93, 0.5)); }
  .les-markers { pointer-events: none; }
  .les-markers .halo { fill: rgba(190, 24, 93, 0.16); }
  .les-markers .dot { fill: #be185d; stroke: #ffffff; stroke-width: 1.6; }
  .les-markers .num { fill: #ffffff; font: 700 18px/1 var(--font-sans, sans-serif); text-anchor: middle; dominant-baseline: central; }
  .site:focus-visible, .sk:focus-visible { outline: none; }
`,I=`300 232 340 1108`,L=`http://www.w3.org/2000/svg`;function st(e){let t=e.shadowRoot??e.attachShadow({mode:`open`}),n=/<script[^>]*>([\s\S]*?)<\/script>/.exec(E);t.innerHTML=`<style>${F}</style>${n?E.replace(n[0],``):E}`;let r=t.querySelector(`svg`);if(!r)return null;if(n){let e=(n[1]??``).replace(`<![CDATA[`,``).replace(`]]>`,``).replace(/var root = document\.currentScript[^;]*;/,`var root = __bmRoot;`);try{Function(`__bmRoot`,e)(r)}catch{}}return r}function R(e,t){e.querySelector(`.les-markers`)?.remove();let n=t.map(e=>A.find(t=>t.id===e)).filter(e=>!!e).map(e=>e);if(n.length===0)return;let r=document.createElementNS(L,`g`);r.setAttribute(`class`,`les-markers`),n.forEach((e,t)=>{let n=e.anchor;if(!n)return;let i=String(n.x),a=String(n.y),o=document.createElementNS(L,`circle`);o.setAttribute(`class`,`halo`),o.setAttribute(`cx`,i),o.setAttribute(`cy`,a),o.setAttribute(`r`,`22`);let s=document.createElementNS(L,`circle`);s.setAttribute(`class`,`dot`),s.setAttribute(`cx`,i),s.setAttribute(`cy`,a),s.setAttribute(`r`,`13`);let c=document.createElementNS(L,`text`);c.setAttribute(`class`,`num`),c.setAttribute(`x`,i),c.setAttribute(`y`,a),c.textContent=String(t+1),r.append(o,s,c)}),e.append(r)}function ct({view:e,layers:t,activeSiteIds:n,skinRegionIds:r,hoverSite:i,onHover:a,onSelect:o,children:s}){let c=C.useRef(null),l=C.useRef(null),u=C.useRef(null),d=C.useRef(a),f=C.useRef(o),p=C.useRef(r),[m,h]=C.useState(null);return C.useEffect(()=>{d.current=a,f.current=o,p.current=r}),C.useEffect(()=>{let e=c.current;if(!e)return;let t=st(e);if(!t)return;t.setAttribute(`viewBox`,I),l.current=t,u.current=t._bm??null;let n=e=>{let t=e?.closest?.(`[data-site]`)?.getAttribute(`data-site`);if(!t||t.startsWith(`LS-`))return null;let n=k[t];return n?{siteId:n,v6Id:t}:null},r=e=>{let t=n(e.target);t&&d.current(t.siteId)},i=e=>{n(e.target)&&d.current(null)},a=e=>{let t=n(e.target);t&&f.current(t.siteId,t.v6Id)},o=e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=n(e.target);t&&(e.preventDefault(),f.current(t.siteId,t.v6Id))};return t.addEventListener(`pointerover`,r),t.addEventListener(`pointerout`,i),t.addEventListener(`click`,a),t.addEventListener(`keydown`,o),R(t,p.current),()=>{t.removeEventListener(`pointerover`,r),t.removeEventListener(`pointerout`,i),t.removeEventListener(`click`,a),t.removeEventListener(`keydown`,o),l.current=null,u.current=null}},[]),C.useEffect(()=>{let t=l.current;t&&(t.dataset.view=e,u.current?.setView(e))},[e]),C.useEffect(()=>{let e=l.current;if(e)for(let n of j)e.classList.toggle(`on-${n.id}`,t.includes(n.id))},[t]),C.useEffect(()=>{let e=l.current,t=c.current;if(!e||!t)return;let a=new Set(n.flatMap(e=>N[e]??[])),o=new Set(i?N[i]??[]:[]),s=new Set(r),u=new Set(r.map(e=>at[e])),d=[],f=[];e.querySelectorAll(`.site`).forEach(e=>{let t=e.dataset.site??``,n=e.classList.contains(`sk`),r=!n&&u.has(k[t]??``),i=n?s.has(t):a.has(t)&&!r,c=!n&&o.has(t);if(e.classList.toggle(`is-active`,i),e.classList.toggle(`is-peer`,c&&!i),e.setAttribute(`aria-pressed`,i?`true`:`false`),!c&&!i)return;let l=e.getBoundingClientRect();l.width<=1||l.height<=1||(c?d.push(e):f.push(e))}),R(e,r);let p=d[0]??f[0],m=i??n[0];if(!p||!m){h(null);return}let g=p.getBoundingClientRect(),_=t.getBoundingClientRect(),v=e=>M.find(t=>t.id===e)?.name??``,y=n.map(e=>v(N[e]?.[0]??``)).filter(Boolean),b=i?v(p.dataset.site??``):y.length>1?`${y.slice(0,2).join(` · `)}${y.length>2?` 等 ${y.length} 处`:``}`:y[0]??v(p.dataset.site??``),x=g.right-_.left,ee=g.left-_.left,S=x+150<_.width?`right`:`left`;h({name:b,x:S===`right`?x+18:ee-18,y:g.top-_.top+g.height/2,side:S})},[n,i,e,t,r]),P.jsx(`section`,{className:`body-map`,"aria-label":`人体部位图`,children:P.jsxs(`div`,{className:`body-map__stage`,children:[P.jsx(`div`,{className:`body-map__v5`,ref:c}),s,m?P.jsx(`span`,{className:`body-map__tip body-map__tip--${m.side}`,style:{left:m.x,top:m.y},children:m.name}):null]})})}var z={version:8,generatedAt:`2026-12-23`,source:{base:`v7`,input:`src/features/body-sites/body-map-v7.json`,front:`public/body-map/v8/front.jpg`,back:`public/body-map/v8/back.jpg`,note:`坐标只保存一套 1680×2512；390 仅作为显示尺寸，不再单独给 mobile polygon。`},theme:`ivory-display-mannequin-photo`,coordinateSystem:{canvas:[1680,2512],insetViewBox:[700,60,300,390],centerX:850,origin:`top-left`},variants:{canvas:[1680,2512]},layers:[{id:`surface`,label:`体表`,en:`SURFACE`,onByDefault:!0,count:37},{id:`skin`,label:`皮肤`,en:`SKIN`,onByDefault:!0,count:16},{id:`facial`,label:`五官`,en:`FACIAL`,onByDefault:!0,count:11},{id:`organs`,label:`内脏`,en:`ORGANS`,onByDefault:!0,count:23},{id:`skeleton`,label:`骨骼`,en:`SKELETON`,onByDefault:!1,count:24}],systems:[{id:`cardio`,label:`心血管`,color:`#DC2626`,soft:`#FEE2E2`,mid:`#FCA5A5`},{id:`resp`,label:`呼吸`,color:`#2563EB`,soft:`#DBEAFE`,mid:`#93C5FD`},{id:`digest`,label:`消化`,color:`#B45309`,soft:`#FEF3C7`,mid:`#FCD34D`},{id:`urin`,label:`泌尿生殖`,color:`#6D28D9`,soft:`#EDE9FE`,mid:`#C4B5FD`},{id:`endo`,label:`内分泌`,color:`#0F766E`,soft:`#CCFBF1`,mid:`#5EEAD4`},{id:`neuro`,label:`神经`,color:`#0891B2`,soft:`#CFFAFE`,mid:`#67E8F9`}],total:111,sites:[{code:`S-01`,id:`head_parietal`,label:`顶部`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,141]},polygons:{front:[[[926,141],[921.4,156],[908.2,169.3],[888,179.1],[863.2,184.3],[836.8,184.3],[812,179.1],[791.8,169.3],[778.6,156],[774,141],[778.6,126],[791.8,112.7],[812,102.9],[836.8,97.7],[863.2,97.7],[888,102.9],[908.2,112.7],[921.4,126]]]}},{code:`S-02`,id:`head_forehead`,label:`额部 · 额窦区`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,202]},polygons:{front:[[[916,202],[912,211.6],[900.6,220],[883,226.2],[861.5,229.6],[838.5,229.6],[817,226.2],[799.4,220],[788,211.6],[784,202],[788,192.4],[799.4,184],[817,177.8],[838.5,174.4],[861.5,174.4],[883,177.8],[900.6,184],[912,192.4]]]}},{code:`S-03`,id:`head_temple`,label:`颞部 · 颞动脉`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[764,235]},polygons:{front:[[[783,235],[781.1,250.6],[775.8,263.1],[768.2,270.1],[759.8,270.1],[752.2,263.1],[746.9,250.6],[745,235],[746.9,219.4],[752.2,206.9],[759.8,199.9],[768.2,199.9],[775.8,206.9],[781.1,219.4]],[[955,235],[953.1,250.6],[947.8,263.1],[940.2,270.1],[931.8,270.1],[924.2,263.1],[918.9,250.6],[917,235],[918.9,219.4],[924.2,206.9],[931.8,199.9],[940.2,199.9],[947.8,206.9],[953.1,219.4]]]}},{code:`S-04`,id:`head_face`,label:`面部`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,290]},polygons:{front:[[[778,205],[810,188],[848,180],[886,188],[912,208],[928,246],[932,286],[924,326],[905,351],[886,368],[862,386],[850,392],[838,386],[812,368],[782,352],[769,320],[758,284],[762,244]]]}},{code:`S-05`,id:`head_cheek`,label:`颊部 · 腮腺区`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[798,325]},polygons:{front:[[[822,325],[819.6,338],[813,348.5],[803.3,354.2],[792.7,354.2],[783,348.5],[776.4,338],[774,325],[776.4,312],[783,301.5],[792.7,295.8],[803.3,295.8],[813,301.5],[819.6,312]],[[926,325],[923.6,338],[917,348.5],[907.3,354.2],[896.7,354.2],[887,348.5],[880.4,338],[878,325],[880.4,312],[887,301.5],[896.7,295.8],[907.3,295.8],[917,301.5],[923.6,312]]]}},{code:`S-06`,id:`head_jaw`,label:`下颌 · 咬肌区`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[802,362]},polygons:{front:[[[828,362],[825.4,370.7],[818.2,377.6],[807.8,381.5],[796.2,381.5],[785.8,377.6],[778.6,370.7],[776,362],[778.6,353.3],[785.8,346.4],[796.2,342.5],[807.8,342.5],[818.2,346.4],[825.4,353.3]],[[924,362],[921.4,370.7],[914.2,377.6],[903.8,381.5],[892.2,381.5],[881.8,377.6],[874.6,370.7],[872,362],[874.6,353.3],[881.8,346.4],[892.2,342.5],[903.8,342.5],[914.2,346.4],[921.4,353.3]]]}},{code:`S-07`,id:`head_chin`,label:`颏部`,layer:`surface`,system:null,parent:`head`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,383]},polygons:{front:[[[878,383],[875.2,389.9],[867.5,395.5],[856.2,398.6],[843.8,398.6],[832.5,395.5],[824.8,389.9],[822,383],[824.8,376.1],[832.5,370.5],[843.8,367.4],[856.2,367.4],[867.5,370.5],[875.2,376.1]]]}},{code:`S-08`,id:`head_occiput`,label:`枕部`,layer:`surface`,system:null,parent:`head`,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[850,205]},polygons:{back:[[[942,205],[936.5,241.9],[920.5,274.4],[896,298.5],[866,311.4],[834,311.4],[804,298.5],[779.5,274.4],[763.5,241.9],[758,205],[763.5,168.1],[779.5,135.6],[804,111.5],[834,98.6],[866,98.6],[896,111.5],[920.5,135.6],[936.5,168.1]]]}},{code:`S-09`,id:`neck`,label:`颈部`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,452],back:[850,445]},polygons:{front:[[[912,452],[908.3,473.2],[897.5,491.9],[881,505.7],[860.8,513.1],[839.2,513.1],[819,505.7],[802.5,491.9],[791.7,473.2],[788,452],[791.7,430.8],[802.5,412.1],[819,398.3],[839.2,390.9],[860.8,390.9],[881,398.3],[897.5,412.1],[908.3,430.8]]],back:[[[916,445],[912,468.3],[900.6,488.7],[883,503.9],[861.5,512],[838.5,512],[817,503.9],[799.4,488.7],[788,468.3],[784,445],[788,421.7],[799.4,401.3],[817,386.1],[838.5,378],[861.5,378],[883,386.1],[900.6,401.3],[912,421.7]]]}},{code:`S-10`,id:`chest`,label:`胸部 · 前胸`,layer:`surface`,system:null,parent:`torso`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,700]},polygons:{front:[[[1018,700],[1009.8,735.5],[985.9,767.6],[948.7,793],[901.9,809.4],[850,815],[798.1,809.4],[751.3,793],[714.1,767.6],[690.2,735.5],[682,700],[690.2,664.5],[714.1,632.4],[751.3,607],[798.1,590.6],[850,585],[901.9,590.6],[948.7,607],[985.9,632.4],[1009.8,664.5]]]}},{code:`S-11`,id:`breast`,label:`乳房 · 乳腺区`,layer:`surface`,system:null,parent:`torso`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,770]},polygons:{front:[[[960,770],[953.4,796.7],[934.3,820.1],[905,837.5],[869.1,846.8],[830.9,846.8],[795,837.5],[765.7,820.1],[746.6,796.7],[740,770],[746.6,743.3],[765.7,719.9],[795,702.5],[830.9,693.2],[869.1,693.2],[905,702.5],[934.3,719.9],[953.4,743.3]]]}},{code:`S-12`,id:`axilla`,label:`腋窝`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[662,725],back:[665,725]},polygons:{front:[[[692,725],[689,745],[680.7,761],[668.7,769.8],[655.3,769.8],[643.3,761],[635,745],[632,725],[635,705],[643.3,689],[655.3,680.2],[668.7,680.2],[680.7,689],[689,705]],[[1068,725],[1065,745],[1056.7,761],[1044.7,769.8],[1031.3,769.8],[1019.3,761],[1011,745],[1008,725],[1011,705],[1019.3,689],[1031.3,680.2],[1044.7,680.2],[1056.7,689],[1065,705]]],back:[[[695,725],[692,745],[683.7,761],[671.7,769.8],[658.3,769.8],[646.3,761],[638,745],[635,725],[638,705],[646.3,689],[658.3,680.2],[671.7,680.2],[683.7,689],[692,705]],[[1065,725],[1062,745],[1053.7,761],[1041.7,769.8],[1028.3,769.8],[1016.3,761],[1008,745],[1005,725],[1008,705],[1016.3,689],[1028.3,680.2],[1041.7,680.2],[1053.7,689],[1062,705]]]}},{code:`S-13`,id:`epigastrium`,label:`上腹 · 心窝`,layer:`surface`,system:null,parent:`torso`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,895]},polygons:{front:[[[980,895],[972.2,922.4],[949.6,946.4],[915,964.3],[872.6,973.8],[827.4,973.8],[785,964.3],[750.4,946.4],[727.8,922.4],[720,895],[727.8,867.6],[750.4,843.6],[785,825.7],[827.4,816.2],[872.6,816.2],[915,825.7],[949.6,843.6],[972.2,867.6]]]}},{code:`S-14`,id:`abdomen`,label:`腹部 · 脐周`,layer:`surface`,system:null,parent:`torso`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,1035]},polygons:{front:[[[1e3,1035],[992.7,1067.4],[971.4,1096.7],[938.2,1119.9],[896.4,1134.9],[850,1140],[803.6,1134.9],[761.8,1119.9],[728.6,1096.7],[707.3,1067.4],[700,1035],[707.3,1002.6],[728.6,973.3],[761.8,950.1],[803.6,935.1],[850,930],[896.4,935.1],[938.2,950.1],[971.4,973.3],[992.7,1002.6]]]}},{code:`S-15`,id:`flank`,label:`腰侧 · 胁肋`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[715,1010],back:[718,1010]},polygons:{front:[[[745,1010],[742,1055.6],[733.7,1092.1],[721.7,1112.4],[708.3,1112.4],[696.3,1092.1],[688,1055.6],[685,1010],[688,964.4],[696.3,927.9],[708.3,907.6],[721.7,907.6],[733.7,927.9],[742,964.4]],[[1015,1010],[1012,1055.6],[1003.7,1092.1],[991.7,1112.4],[978.3,1112.4],[966.3,1092.1],[958,1055.6],[955,1010],[958,964.4],[966.3,927.9],[978.3,907.6],[991.7,907.6],[1003.7,927.9],[1012,964.4]]],back:[[[748,1010],[745,1055.6],[736.7,1092.1],[724.7,1112.4],[711.3,1112.4],[699.3,1092.1],[691,1055.6],[688,1010],[691,964.4],[699.3,927.9],[711.3,907.6],[724.7,907.6],[736.7,927.9],[745,964.4]],[[1012,1010],[1009,1055.6],[1000.7,1092.1],[988.7,1112.4],[975.3,1112.4],[963.3,1092.1],[955,1055.6],[952,1010],[955,964.4],[963.3,927.9],[975.3,907.6],[988.7,907.6],[1000.7,927.9],[1009,964.4]]]}},{code:`S-16`,id:`inguinal`,label:`腹股沟`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[745,1260],back:[748,1258]},polygons:{front:[[[792.5,1293.3],[777.4,1304.9],[755.8,1307.6],[732.1,1300.9],[710.9,1286.1],[696.5,1266.2],[691.7,1245],[697.5,1226.7],[712.6,1215.1],[734.2,1212.4],[757.9,1219.1],[779.1,1233.9],[793.5,1253.8],[798.3,1275]],[[1002.5,1226.7],[1008.3,1245],[1003.5,1266.2],[989.1,1286.1],[967.9,1300.9],[944.2,1307.6],[922.6,1304.9],[907.5,1293.3],[901.7,1275],[906.5,1253.8],[920.9,1233.9],[942.1,1219.1],[965.8,1212.4],[987.4,1215.1]]],back:[[[793.9,1290.1],[779.4,1301.2],[758.7,1303.6],[735.8,1297.1],[715.4,1282.8],[701.5,1263.6],[696.7,1243.3],[702.1,1225.9],[716.6,1214.8],[737.3,1212.4],[760.2,1218.9],[780.6,1233.2],[794.5,1252.4],[799.3,1272.7]],[[997.9,1225.9],[1003.3,1243.3],[998.5,1263.6],[984.6,1282.8],[964.2,1297.1],[941.3,1303.6],[920.6,1301.2],[906.1,1290.1],[900.7,1272.7],[905.5,1252.4],[919.4,1233.2],[939.8,1218.9],[962.7,1212.4],[983.4,1214.8]]]}},{code:`S-17`,id:`pubic`,label:`耻骨区`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,1280],back:[850,1300]},polygons:{front:[[[925,1280],[919.3,1301],[903,1318.9],[878.7,1330.8],[850,1335],[821.3,1330.8],[797,1318.9],[780.7,1301],[775,1280],[780.7,1259],[797,1241.1],[821.3,1229.2],[850,1225],[878.7,1229.2],[903,1241.1],[919.3,1259]]],back:[[[910,1300],[905.4,1315.3],[892.4,1328.3],[873,1337],[850,1340],[827,1337],[807.6,1328.3],[794.6,1315.3],[790,1300],[794.6,1284.7],[807.6,1271.7],[827,1263],[850,1260],[873,1263],[892.4,1271.7],[905.4,1284.7]]]}},{code:`S-18`,id:`perineum`,label:`会阴`,layer:`surface`,system:null,parent:`torso`,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,1360],back:[850,1350]},polygons:{front:[[[895,1360],[890.5,1372.1],[878.1,1381.9],[860,1387.3],[840,1387.3],[821.9,1381.9],[809.5,1372.1],[805,1360],[809.5,1347.9],[821.9,1338.1],[840,1332.7],[860,1332.7],[878.1,1338.1],[890.5,1347.9]]],back:[[[890,1350],[886,1363],[874.9,1373.5],[858.9,1379.2],[841.1,1379.2],[825.1,1373.5],[814,1363],[810,1350],[814,1337],[825.1,1326.5],[841.1,1320.8],[858.9,1320.8],[874.9,1326.5],[886,1337]]]}},{code:`S-19`,id:`gluteal`,label:`臀部`,layer:`surface`,system:null,parent:`torso`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[752,1215]},polygons:{back:[[[836,1215],[830.9,1250.9],[816.3,1282.5],[794,1305.9],[766.6,1318.4],[737.4,1318.4],[710,1305.9],[687.7,1282.5],[673.1,1250.9],[668,1215],[673.1,1179.1],[687.7,1147.5],[710,1124.1],[737.4,1111.6],[766.6,1111.6],[794,1124.1],[816.3,1147.5],[830.9,1179.1]],[[1032,1215],[1026.9,1250.9],[1012.3,1282.5],[990,1305.9],[962.6,1318.4],[933.4,1318.4],[906,1305.9],[883.7,1282.5],[869.1,1250.9],[864,1215],[869.1,1179.1],[883.7,1147.5],[906,1124.1],[933.4,1111.6],[962.6,1111.6],[990,1124.1],[1012.3,1147.5],[1026.9,1179.1]]]}},{code:`S-20`,id:`sacral`,label:`骶尾部`,layer:`surface`,system:null,parent:`torso`,views:[`back`],pair:!1,core:!1,onModel:!0,anchor:{back:[850,1085]},polygons:{back:[[[905,1085],[900.8,1106],[888.9,1123.9],[871,1135.8],[850,1140],[829,1135.8],[811.1,1123.9],[799.2,1106],[795,1085],[799.2,1064],[811.1,1046.1],[829,1034.2],[850,1030],[871,1034.2],[888.9,1046.1],[900.8,1064]]]}},{code:`S-21`,id:`back_upper`,label:`上背 · 肩胛区`,layer:`surface`,system:null,parent:`torso`,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[850,700]},polygons:{back:[[[1015,700],[1006.9,740.2],[983.5,776.4],[947,805.2],[901,823.6],[850,830],[799,823.6],[753,805.2],[716.5,776.4],[693.1,740.2],[685,700],[693.1,659.8],[716.5,623.6],[753,594.8],[799,576.4],[850,570],[901,576.4],[947,594.8],[983.5,623.6],[1006.9,659.8]]]}},{code:`S-22`,id:`back_lower`,label:`下背 · 腰部`,layer:`surface`,system:null,parent:`torso`,views:[`back`],pair:!1,core:!1,onModel:!0,anchor:{back:[850,985]},polygons:{back:[[[1e3,985],[992.7,1020.5],[971.4,1052.6],[938.2,1078],[896.4,1094.4],[850,1100],[803.6,1094.4],[761.8,1078],[728.6,1052.6],[707.3,1020.5],[700,985],[707.3,949.5],[728.6,917.4],[761.8,892],[803.6,875.6],[850,870],[896.4,875.6],[938.2,892],[971.4,917.4],[992.7,949.5]]]}},{code:`S-23`,id:`shoulder`,label:`肩部 · 三角肌`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[608,620],back:[605,618]},polygons:{front:[[[656,620],[652.3,641],[641.9,658.9],[626.4,670.8],[608,675],[589.6,670.8],[574.1,658.9],[563.7,641],[560,620],[563.7,599],[574.1,581.1],[589.6,569.2],[608,565],[626.4,569.2],[641.9,581.1],[652.3,599]],[[1140,620],[1136.3,641],[1125.9,658.9],[1110.4,670.8],[1092,675],[1073.6,670.8],[1058.1,658.9],[1047.7,641],[1044,620],[1047.7,599],[1058.1,581.1],[1073.6,569.2],[1092,565],[1110.4,569.2],[1125.9,581.1],[1136.3,599]]],back:[[[653,618],[649.3,639],[638.9,656.9],[623.4,668.8],[605,673],[586.6,668.8],[571.1,656.9],[560.7,639],[557,618],[560.7,597],[571.1,579.1],[586.6,567.2],[605,563],[623.4,567.2],[638.9,579.1],[649.3,597]],[[1143,618],[1139.3,639],[1128.9,656.9],[1113.4,668.8],[1095,673],[1076.6,668.8],[1061.1,656.9],[1050.7,639],[1047,618],[1050.7,597],[1061.1,579.1],[1076.6,567.2],[1095,563],[1113.4,567.2],[1128.9,579.1],[1139.3,597]]]}},{code:`S-24`,id:`upper_arm`,label:`上臂`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[582,835],back:[582,835]},polygons:{front:[[[601.3,651],[613.1,663.5],[621.1,696.6],[624.4,746.4],[622.6,807],[615.9,870.9],[605.1,930.4],[591.5,978.5],[576.8,1009.2],[562.7,1019],[550.9,1006.5],[542.9,973.4],[539.6,923.6],[541.4,863],[548.1,799.1],[558.9,739.6],[572.5,691.5],[587.2,660.8]],[[1133.4,1019.2],[1119.1,1009.5],[1104.4,979.2],[1091.1,931.8],[1080.8,873.1],[1074.7,810.2],[1073.7,750.7],[1077.7,701.6],[1086.3,669],[1098.6,656.8],[1112.9,666.5],[1127.6,696.8],[1140.9,744.2],[1151.2,802.9],[1157.3,865.8],[1158.3,925.3],[1154.3,974.4],[1145.7,1007]]],back:[[[601.3,651],[613.1,663.5],[621.1,696.6],[624.4,746.4],[622.6,807],[615.9,870.9],[605.1,930.4],[591.5,978.5],[576.8,1009.2],[562.7,1019],[550.9,1006.5],[542.9,973.4],[539.6,923.6],[541.4,863],[548.1,799.1],[558.9,739.6],[572.5,691.5],[587.2,660.8]],[[1147,1019],[1132.6,1009.5],[1117.6,979.3],[1103.9,932],[1093.1,873.4],[1086.5,810.6],[1084.9,751],[1088.5,702],[1096.9,669.3],[1109,657],[1123.4,666.5],[1138.4,696.7],[1152.1,744],[1162.9,802.6],[1169.5,865.4],[1171.1,925],[1167.5,974],[1159.1,1006.7]]]}},{code:`S-25`,id:`elbow`,label:`肘部`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[560,972],back:[555,972]},polygons:{front:[[[603,972],[598.7,991.1],[586.8,1006.4],[569.6,1014.9],[550.4,1014.9],[533.2,1006.4],[521.3,991.1],[517,972],[521.3,952.9],[533.2,937.6],[550.4,929.1],[569.6,929.1],[586.8,937.6],[598.7,952.9]],[[1193,972],[1188.7,991.1],[1176.8,1006.4],[1159.6,1014.9],[1140.4,1014.9],[1123.2,1006.4],[1111.3,991.1],[1107,972],[1111.3,952.9],[1123.2,937.6],[1140.4,929.1],[1159.6,929.1],[1176.8,937.6],[1188.7,952.9]]],back:[[[598,972],[593.7,991.1],[581.8,1006.4],[564.6,1014.9],[545.4,1014.9],[528.2,1006.4],[516.3,991.1],[512,972],[516.3,952.9],[528.2,937.6],[545.4,929.1],[564.6,929.1],[581.8,937.6],[593.7,952.9]],[[1198,972],[1193.7,991.1],[1181.8,1006.4],[1164.6,1014.9],[1145.4,1014.9],[1128.2,1006.4],[1116.3,991.1],[1112,972],[1116.3,952.9],[1128.2,937.6],[1145.4,929.1],[1164.6,929.1],[1181.8,937.6],[1193.7,952.9]]]}},{code:`S-26`,id:`forearm`,label:`前臂`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[529,1155],back:[526,1155]},polygons:{front:[[[560.3,1039.1],[571.2,1051.6],[575.7,1079.7],[573.1,1119.3],[563.8,1164.4],[549.1,1208],[531.5,1243.6],[513.4,1265.6],[497.7,1270.9],[486.8,1258.4],[482.3,1230.3],[484.9,1190.7],[494.2,1145.6],[508.9,1102],[526.5,1066.4],[544.6,1044.4]],[[1196.9,1269.9],[1182.2,1264.1],[1165.6,1241.7],[1149.7,1206.1],[1136.9,1162.8],[1129.1,1118.2],[1127.5,1079.3],[1132.4,1051.8],[1143.1,1040.1],[1157.8,1045.9],[1174.4,1068.3],[1190.3,1103.9],[1203.1,1147.2],[1210.9,1191.8],[1212.5,1230.7],[1207.6,1258.2]]],back:[[[557.3,1039.1],[568.2,1051.6],[572.7,1079.7],[570.1,1119.3],[560.8,1164.4],[546.1,1208],[528.5,1243.6],[510.4,1265.6],[494.7,1270.9],[483.8,1258.4],[479.3,1230.3],[481.9,1190.7],[491.2,1145.6],[505.9,1102],[523.5,1066.4],[541.6,1044.4]],[[1200.9,1269.9],[1186.2,1264.1],[1169.6,1241.7],[1153.7,1206.1],[1140.9,1162.8],[1133.1,1118.2],[1131.5,1079.3],[1136.4,1051.8],[1147.1,1040.1],[1161.8,1045.9],[1178.4,1068.3],[1194.3,1103.9],[1207.1,1147.2],[1214.9,1191.8],[1216.5,1230.7],[1211.6,1258.2]]]}},{code:`S-27`,id:`wrist`,label:`腕部`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[497,1282],back:[495,1282]},polygons:{front:[[[529,1282],[525.8,1298.5],[517,1311.7],[504.1,1319],[489.9,1319],[477,1311.7],[468.2,1298.5],[465,1282],[468.2,1265.5],[477,1252.3],[489.9,1245],[504.1,1245],[517,1252.3],[525.8,1265.5]],[[1235,1285],[1231.8,1301.5],[1223,1314.7],[1210.1,1322],[1195.9,1322],[1183,1314.7],[1174.2,1301.5],[1171,1285],[1174.2,1268.5],[1183,1255.3],[1195.9,1248],[1210.1,1248],[1223,1255.3],[1231.8,1268.5]]],back:[[[527,1282],[523.8,1298.5],[515,1311.7],[502.1,1319],[487.9,1319],[475,1311.7],[466.2,1298.5],[463,1282],[466.2,1265.5],[475,1252.3],[487.9,1245],[502.1,1245],[515,1252.3],[523.8,1265.5]],[[1237,1285],[1233.8,1301.5],[1225,1314.7],[1212.1,1322],[1197.9,1322],[1185,1314.7],[1176.2,1301.5],[1173,1285],[1176.2,1268.5],[1185,1255.3],[1197.9,1248],[1212.1,1248],[1225,1255.3],[1233.8,1268.5]]]}},{code:`S-28`,id:`hand`,label:`手`,layer:`surface`,system:null,parent:`arm`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[498,1352],back:[496,1352]},polygons:{front:[[[560,1352],[555.3,1375],[541.8,1394.4],[521.7,1407.4],[498,1412],[474.3,1407.4],[454.2,1394.4],[440.7,1375],[436,1352],[440.7,1329],[454.2,1309.6],[474.3,1296.6],[498,1292],[521.7,1296.6],[541.8,1309.6],[555.3,1329]],[[1287,1352],[1282.3,1375],[1268.8,1394.4],[1248.7,1407.4],[1225,1412],[1201.3,1407.4],[1181.2,1394.4],[1167.7,1375],[1163,1352],[1167.7,1329],[1181.2,1309.6],[1201.3,1296.6],[1225,1292],[1248.7,1296.6],[1268.8,1309.6],[1282.3,1329]]],back:[[[558,1352],[553.3,1375],[539.8,1394.4],[519.7,1407.4],[496,1412],[472.3,1407.4],[452.2,1394.4],[438.7,1375],[434,1352],[438.7,1329],[452.2,1309.6],[472.3,1296.6],[496,1292],[519.7,1296.6],[539.8,1309.6],[553.3,1329]],[[1290,1352],[1285.3,1375],[1271.8,1394.4],[1251.7,1407.4],[1228,1412],[1204.3,1407.4],[1184.2,1394.4],[1170.7,1375],[1166,1352],[1170.7,1329],[1184.2,1309.6],[1204.3,1296.6],[1228,1292],[1251.7,1296.6],[1271.8,1309.6],[1285.3,1329]]]}},{code:`S-29`,id:`finger`,label:`手指`,layer:`surface`,system:null,parent:`arm`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[475,1425]},polygons:{front:[[[537,1425],[532.3,1448],[518.8,1467.4],[498.7,1480.4],[475,1485],[451.3,1480.4],[431.2,1467.4],[417.7,1448],[413,1425],[417.7,1402],[431.2,1382.6],[451.3,1369.6],[475,1365],[498.7,1369.6],[518.8,1382.6],[532.3,1402]],[[1284,1425],[1279.3,1448],[1265.8,1467.4],[1245.7,1480.4],[1222,1485],[1198.3,1480.4],[1178.2,1467.4],[1164.7,1448],[1160,1425],[1164.7,1402],[1178.2,1382.6],[1198.3,1369.6],[1222,1365],[1245.7,1369.6],[1265.8,1382.6],[1279.3,1402]]]}},{code:`S-30`,id:`thigh`,label:`大腿`,layer:`surface`,system:null,parent:`leg`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[735,1525],back:[740,1525]},polygons:{front:[[[825,1525],[820.6,1579.1],[807.8,1627.9],[787.9,1666.6],[762.8,1691.4],[735,1700],[707.2,1691.4],[682.1,1666.6],[662.2,1627.9],[649.4,1579.1],[645,1525],[649.4,1470.9],[662.2,1422.1],[682.1,1383.4],[707.2,1358.6],[735,1350],[762.8,1358.6],[787.9,1383.4],[807.8,1422.1],[820.6,1470.9]],[[1042.9,1520.4],[1041.4,1575.2],[1031.5,1625.2],[1014.1,1665.3],[991,1691.7],[964.3,1701.8],[936.7,1694.5],[910.8,1670.7],[889.3,1632.6],[874.3,1584],[867.1,1529.6],[868.6,1474.8],[878.5,1424.8],[895.9,1384.7],[919,1358.3],[945.7,1348.2],[973.3,1355.5],[999.2,1379.3],[1020.7,1417.4],[1035.7,1466]]],back:[[[829.9,1529.7],[822.6,1583.5],[807.3,1631.5],[785.4,1669.2],[759.1,1692.7],[730.8,1699.8],[703.5,1689.8],[679.8,1663.6],[661.9,1623.9],[651.7,1574.5],[650.1,1520.3],[657.4,1466.5],[672.7,1418.5],[694.6,1380.8],[720.9,1357.3],[749.2,1350.2],[776.5,1360.2],[800.2,1386.4],[818.1,1426.1],[828.3,1475.5]],[[1047.9,1521.9],[1045.6,1576.7],[1034.8,1626.5],[1016.7,1666.3],[993.1,1692.3],[966.2,1701.9],[938.7,1694.2],[913.3,1669.9],[892.5,1631.5],[878.3,1582.6],[872.1,1528.1],[874.4,1473.3],[885.2,1423.5],[903.3,1383.7],[926.9,1357.7],[953.8,1348.1],[981.3,1355.8],[1006.7,1380.1],[1027.5,1418.5],[1041.7,1467.4]]]}},{code:`S-31`,id:`knee`,label:`膝部`,layer:`surface`,system:null,parent:`leg`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[735,1745],back:[737,1745]},polygons:{front:[[[801,1745],[796,1767.2],[781.7,1786],[760.3,1798.6],[735,1803],[709.7,1798.6],[688.3,1786],[674,1767.2],[669,1745],[674,1722.8],[688.3,1704],[709.7,1691.4],[735,1687],[760.3,1691.4],[781.7,1704],[796,1722.8]],[[1016,1745],[1011,1767.2],[996.7,1786],[975.3,1798.6],[950,1803],[924.7,1798.6],[903.3,1786],[889,1767.2],[884,1745],[889,1722.8],[903.3,1704],[924.7,1691.4],[950,1687],[975.3,1691.4],[996.7,1704],[1011,1722.8]]],back:[[[803,1745],[798,1767.2],[783.7,1786],[762.3,1798.6],[737,1803],[711.7,1798.6],[690.3,1786],[676,1767.2],[671,1745],[676,1722.8],[690.3,1704],[711.7,1691.4],[737,1687],[762.3,1691.4],[783.7,1704],[798,1722.8]],[[1021,1745],[1016,1767.2],[1001.7,1786],[980.3,1798.6],[955,1803],[929.7,1798.6],[908.3,1786],[894,1767.2],[889,1745],[894,1722.8],[908.3,1704],[929.7,1691.4],[955,1687],[980.3,1691.4],[1001.7,1704],[1016,1722.8]]]}},{code:`S-32`,id:`shin`,label:`小腿`,layer:`surface`,system:null,parent:`leg`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[726,2010]},polygons:{front:[[[788,2010],[784.3,2083.5],[773.5,2148.2],[757,2196.2],[736.8,2221.7],[715.2,2221.7],[695,2196.2],[678.5,2148.2],[667.7,2083.5],[664,2010],[667.7,1936.5],[678.5,1871.8],[695,1823.8],[715.2,1798.3],[736.8,1798.3],[757,1823.8],[773.5,1871.8],[784.3,1936.5]],[[1011.9,2007.4],[1011.5,2081],[1003.9,2146.1],[990.1,2194.7],[971.6,2221.1],[950.8,2222],[930.2,2197.3],[912.1,2150.1],[898.9,2085.9],[892.1,2012.6],[892.5,1939],[900.1,1873.9],[913.9,1825.3],[932.4,1798.9],[953.2,1798],[973.8,1822.7],[991.9,1869.9],[1005.1,1934.1]]]}},{code:`S-33`,id:`ankle`,label:`踝部`,layer:`surface`,system:null,parent:`leg`,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[733,2305],back:[748,2302]},polygons:{front:[[[771,2305],[767.2,2321.5],[756.7,2334.7],[741.5,2342],[724.5,2342],[709.3,2334.7],[698.8,2321.5],[695,2305],[698.8,2288.5],[709.3,2275.3],[724.5,2268],[741.5,2268],[756.7,2275.3],[767.2,2288.5]],[[982,2305],[978.2,2321.5],[967.7,2334.7],[952.5,2342],[935.5,2342],[920.3,2334.7],[909.8,2321.5],[906,2305],[909.8,2288.5],[920.3,2275.3],[935.5,2268],[952.5,2268],[967.7,2275.3],[978.2,2288.5]]],back:[[[786,2302],[782.2,2319.4],[771.7,2333.3],[756.5,2341],[739.5,2341],[724.3,2333.3],[713.8,2319.4],[710,2302],[713.8,2284.6],[724.3,2270.7],[739.5,2263],[756.5,2263],[771.7,2270.7],[782.2,2284.6]],[[991,2302],[987.2,2319.4],[976.7,2333.3],[961.5,2341],[944.5,2341],[929.3,2333.3],[918.8,2319.4],[915,2302],[918.8,2284.6],[929.3,2270.7],[944.5,2263],[961.5,2263],[976.7,2270.7],[987.2,2284.6]]]}},{code:`S-34`,id:`foot`,label:`足 · 足背／足底`,layer:`surface`,system:null,parent:`leg`,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[712,2380],back:[735,2375]},polygons:{front:[[[774,2380],[769.3,2399.9],[755.8,2416.8],[735.7,2428],[712,2432],[688.3,2428],[668.2,2416.8],[654.7,2399.9],[650,2380],[654.7,2360.1],[668.2,2343.2],[688.3,2332],[712,2328],[735.7,2332],[755.8,2343.2],[769.3,2360.1]],[[1020,2380],[1015.3,2399.9],[1001.8,2416.8],[981.7,2428],[958,2432],[934.3,2428],[914.2,2416.8],[900.7,2399.9],[896,2380],[900.7,2360.1],[914.2,2343.2],[934.3,2332],[958,2328],[981.7,2332],[1001.8,2343.2],[1015.3,2360.1]]],back:[[[790,2375],[785.8,2394.1],[773.9,2410.4],[756,2421.2],[735,2425],[714,2421.2],[696.1,2410.4],[684.2,2394.1],[680,2375],[684.2,2355.9],[696.1,2339.6],[714,2328.8],[735,2325],[756,2328.8],[773.9,2339.6],[785.8,2355.9]],[[1017,2375],[1012.8,2394.1],[1000.9,2410.4],[983,2421.2],[962,2425],[941,2421.2],[923.1,2410.4],[911.2,2394.1],[907,2375],[911.2,2355.9],[923.1,2339.6],[941,2328.8],[962,2325],[983,2328.8],[1000.9,2339.6],[1012.8,2355.9]]]}},{code:`S-35`,id:`toe`,label:`脚趾`,layer:`surface`,system:null,parent:`leg`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[700,2415]},polygons:{front:[[[755,2415],[749.6,2423.7],[734.3,2430.6],[712.2,2434.5],[687.8,2434.5],[665.7,2430.6],[650.4,2423.7],[645,2415],[650.4,2406.3],[665.7,2399.4],[687.8,2395.5],[712.2,2395.5],[734.3,2399.4],[749.6,2406.3]],[[1023,2415],[1017.6,2423.7],[1002.3,2430.6],[980.2,2434.5],[955.8,2434.5],[933.7,2430.6],[918.4,2423.7],[913,2415],[918.4,2406.3],[933.7,2399.4],[955.8,2395.5],[980.2,2395.5],[1002.3,2399.4],[1017.6,2406.3]]]}},{code:`S-36`,id:`thigh_back`,label:`腘绳肌群`,layer:`surface`,system:null,parent:`leg`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[740,1525]},polygons:{back:[[[829.9,1529.7],[822.6,1583.5],[807.3,1631.5],[785.4,1669.2],[759.1,1692.7],[730.8,1699.8],[703.5,1689.8],[679.8,1663.6],[661.9,1623.9],[651.7,1574.5],[650.1,1520.3],[657.4,1466.5],[672.7,1418.5],[694.6,1380.8],[720.9,1357.3],[749.2,1350.2],[776.5,1360.2],[800.2,1386.4],[818.1,1426.1],[828.3,1475.5]],[[1047.9,1521.9],[1045.6,1576.7],[1034.8,1626.5],[1016.7,1666.3],[993.1,1692.3],[966.2,1701.9],[938.7,1694.2],[913.3,1669.9],[892.5,1631.5],[878.3,1582.6],[872.1,1528.1],[874.4,1473.3],[885.2,1423.5],[903.3,1383.7],[926.9,1357.7],[953.8,1348.1],[981.3,1355.8],[1006.7,1380.1],[1027.5,1418.5],[1041.7,1467.4]]]}},{code:`S-37`,id:`calf`,label:`小腿 · 腓肠肌`,layer:`surface`,system:null,parent:`leg`,views:[`back`],pair:!0,core:!0,onModel:!0,anchor:{back:[738,2010]},polygons:{back:[[[804,2010],[800,2083.5],[788.6,2148.2],[771,2196.2],[749.5,2221.7],[726.5,2221.7],[705,2196.2],[687.4,2148.2],[676,2083.5],[672,2010],[676,1936.5],[687.4,1871.8],[705,1823.8],[726.5,1798.3],[749.5,1798.3],[771,1823.8],[788.6,1871.8],[800,1936.5]],[[1030,2007.7],[1028.6,2081.4],[1019.6,2146.4],[1004,2194.9],[983.7,2221.2],[961.1,2222],[939,2197.2],[920.1,2149.9],[906.5,2085.6],[900,2012.3],[901.4,1938.6],[910.4,1873.6],[926,1825.1],[946.3,1798.8],[968.9,1798],[991,1822.8],[1009.9,1870.1],[1023.5,1934.4]]]}},{code:`K-01`,id:`skin_cheek`,label:`面颊区`,layer:`skin`,system:null,parent:`head_cheek`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[798,330]},polygons:{front:[[[822,330],[819.6,342.1],[813,351.9],[803.3,357.3],[792.7,357.3],[783,351.9],[776.4,342.1],[774,330],[776.4,317.9],[783,308.1],[792.7,302.7],[803.3,302.7],[813,308.1],[819.6,317.9]],[[926,330],[923.6,342.1],[917,351.9],[907.3,357.3],[896.7,357.3],[887,351.9],[880.4,342.1],[878,330],[880.4,317.9],[887,308.1],[896.7,302.7],[907.3,302.7],[917,308.1],[923.6,317.9]]]}},{code:`K-02`,id:`skin_neck`,label:`颈部区`,layer:`skin`,system:null,parent:`neck`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,455]},polygons:{front:[[[905,455],[900.8,476],[888.9,493.9],[871,505.8],[850,510],[829,505.8],[811.1,493.9],[799.2,476],[795,455],[799.2,434],[811.1,416.1],[829,404.2],[850,400],[871,404.2],[888.9,416.1],[900.8,434]]]}},{code:`K-03`,id:`skin_chest`,label:`前胸区`,layer:`skin`,system:null,parent:`chest`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,700]},polygons:{front:[[[1008,700],[998.5,738.3],[971,772],[929,797],[877.4,810.3],[822.6,810.3],[771,797],[729,772],[701.5,738.3],[692,700],[701.5,661.7],[729,628],[771,603],[822.6,589.7],[877.4,589.7],[929,603],[971,628],[998.5,661.7]]]}},{code:`K-04`,id:`skin_abdomen`,label:`腹部区`,layer:`skin`,system:null,parent:`abdomen`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,1045]},polygons:{front:[[[1e3,1045],[991,1092.9],[964.9,1135],[925,1166.2],[876,1182.9],[824,1182.9],[775,1166.2],[735.1,1135],[709,1092.9],[700,1045],[709,997.1],[735.1,955],[775,923.8],[824,907.1],[876,907.1],[925,923.8],[964.9,955],[991,997.1]]]}},{code:`K-05`,id:`skin_upper_arm`,label:`上臂区`,layer:`skin`,system:null,parent:`upper_arm`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[585,830]},polygons:{front:[[[603.8,651],[615.7,666],[622.9,706],[624.4,764.9],[619.8,833.7],[610,901.9],[596.3,959.2],[580.9,996.8],[566.2,1009],[554.3,994],[547.1,954],[545.6,895.1],[550.2,826.3],[560,758.1],[573.7,700.8],[589.1,663.2]],[[1138.8,1009],[1124.1,996.8],[1108.7,959.2],[1095,901.9],[1085.2,833.7],[1080.6,764.9],[1082.1,706],[1089.3,666],[1101.2,651],[1115.9,663.2],[1131.3,700.8],[1145,758.1],[1154.8,826.3],[1159.4,895.1],[1157.9,954],[1150.7,994]]]}},{code:`K-06`,id:`skin_forearm`,label:`前臂区`,layer:`skin`,system:null,parent:`forearm`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[526,1150]},polygons:{front:[[[556.7,1036.1],[566.2,1047.9],[569.6,1075.3],[566.3,1114.1],[556.9,1158.3],[542.8,1201.3],[526.1,1236.5],[509.4,1258.4],[495.3,1263.9],[485.8,1252.1],[482.4,1224.7],[485.7,1185.9],[495.1,1141.7],[509.2,1098.7],[525.9,1063.5],[542.6,1041.6]],[[1198.5,1262.9],[1184.6,1257.1],[1168.7,1235],[1153.4,1200],[1140.8,1157.3],[1133.1,1113.5],[1131.2,1075.3],[1135.6,1048.5],[1145.5,1037.1],[1159.4,1042.9],[1175.3,1065],[1190.6,1100],[1203.2,1142.7],[1210.9,1186.5],[1212.8,1224.7],[1208.4,1251.5]]]}},{code:`K-07`,id:`skin_hand`,label:`手背区`,layer:`skin`,system:null,parent:`hand`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[495,1345]},polygons:{front:[[[550,1345],[545.8,1366],[533.9,1383.9],[516,1395.8],[495,1400],[474,1395.8],[456.1,1383.9],[444.2,1366],[440,1345],[444.2,1324],[456.1,1306.1],[474,1294.2],[495,1290],[516,1294.2],[533.9,1306.1],[545.8,1324]],[[1279,1345],[1274.8,1366],[1262.9,1383.9],[1245,1395.8],[1224,1400],[1203,1395.8],[1185.1,1383.9],[1173.2,1366],[1169,1345],[1173.2,1324],[1185.1,1306.1],[1203,1294.2],[1224,1290],[1245,1294.2],[1262.9,1306.1],[1274.8,1324]]]}},{code:`K-08`,id:`skin_thigh`,label:`大腿区`,layer:`skin`,system:null,parent:`thigh`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[735,1535]},polygons:{front:[[[821,1535],[815.8,1593.8],[800.9,1645.6],[778,1684],[749.9,1704.4],[720.1,1704.4],[692,1684],[669.1,1645.6],[654.2,1593.8],[649,1535],[654.2,1476.2],[669.1,1424.4],[692,1386],[720.1,1365.6],[749.9,1365.6],[778,1386],[800.9,1424.4],[815.8,1476.2]],[[1038.9,1530.6],[1036.9,1590.3],[1025.1,1643.3],[1004.8,1683.3],[978.5,1705.4],[949.4,1706.9],[920.9,1687.7],[896.6,1650.1],[879.3,1598.6],[871.1,1539.4],[873.1,1479.7],[884.9,1426.7],[905.2,1386.7],[931.5,1364.6],[960.6,1363.1],[989.1,1382.3],[1013.4,1419.9],[1030.7,1471.4]]]}},{code:`K-09`,id:`skin_shin`,label:`小腿区`,layer:`skin`,system:null,parent:`shin`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[724,2010]},polygons:{front:[[[782,2010],[777.6,2089.6],[765,2157.1],[746.2,2202.2],[724,2218],[701.8,2202.2],[683,2157.1],[670.4,2089.6],[666,2010],[670.4,1930.4],[683,1862.9],[701.8,1817.8],[724,1802],[746.2,1817.8],[765,1862.9],[777.6,1930.4]],[[1007.9,2007.6],[1007.2,2087.3],[998,2155.2],[981.8,2201],[961.1,2217.8],[939,2202.9],[918.9,2158.7],[903.8,2091.8],[896.1,2012.4],[896.8,1932.7],[906,1864.8],[922.2,1819],[942.9,1802.2],[965,1817.1],[985.1,1861.3],[1000.2,1928.2]]]}},{code:`K-10`,id:`skin_foot`,label:`足背区`,layer:`skin`,system:null,parent:`foot`,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[710,2375]},polygons:{front:[[[768,2375],[763.6,2393.4],[751,2408.9],[732.2,2419.3],[710,2423],[687.8,2419.3],[669,2408.9],[656.4,2393.4],[652,2375],[656.4,2356.6],[669,2341.1],[687.8,2330.7],[710,2327],[732.2,2330.7],[751,2341.1],[763.6,2356.6]],[[1016,2375],[1011.6,2393.4],[999,2408.9],[980.2,2419.3],[958,2423],[935.8,2419.3],[917,2408.9],[904.4,2393.4],[900,2375],[904.4,2356.6],[917,2341.1],[935.8,2330.7],[958,2327],[980.2,2330.7],[999,2341.1],[1011.6,2356.6]]]}},{code:`K-11`,id:`skin_back_upper`,label:`上背区`,layer:`skin`,system:null,parent:`back_upper`,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[850,700]},polygons:{back:[[[1008,700],[998.5,742.8],[971,780.3],[929,808.3],[877.4,823.1],[822.6,823.1],[771,808.3],[729,780.3],[701.5,742.8],[692,700],[701.5,657.2],[729,619.7],[771,591.7],[822.6,576.9],[877.4,576.9],[929,591.7],[971,619.7],[998.5,657.2]]]}},{code:`K-12`,id:`skin_back_lower`,label:`腰骶区`,layer:`skin`,system:null,parent:`back_lower`,views:[`back`],pair:!1,core:!1,onModel:!0,anchor:{back:[850,1010]},polygons:{back:[[[998,1010],[989.1,1050.4],[963.4,1085.8],[924,1112.2],[875.7,1126.2],[824.3,1126.2],[776,1112.2],[736.6,1085.8],[710.9,1050.4],[702,1010],[710.9,969.6],[736.6,934.2],[776,907.8],[824.3,893.8],[875.7,893.8],[924,907.8],[963.4,934.2],[989.1,969.6]]]}},{code:`K-13`,id:`skin_upper_arm_back`,label:`上臂后区`,layer:`skin`,system:null,parent:`upper_arm`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[585,830]},polygons:{back:[[[603.8,651],[615.7,666],[622.9,706],[624.4,764.9],[619.8,833.7],[610,901.9],[596.3,959.2],[580.9,996.8],[566.2,1009],[554.3,994],[547.1,954],[545.6,895.1],[550.2,826.3],[560,758.1],[573.7,700.8],[589.1,663.2]],[[1140.8,1009],[1126.1,996.8],[1110.7,959.2],[1097,901.9],[1087.2,833.7],[1082.6,764.9],[1084.1,706],[1091.3,666],[1103.2,651],[1117.9,663.2],[1133.3,700.8],[1147,758.1],[1156.8,826.3],[1161.4,895.1],[1159.9,954],[1152.7,994]]]}},{code:`K-14`,id:`skin_forearm_back`,label:`前臂后区`,layer:`skin`,system:null,parent:`forearm`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[526,1150]},polygons:{back:[[[556.7,1036.1],[566.2,1047.9],[569.6,1075.3],[566.3,1114.1],[556.9,1158.3],[542.8,1201.3],[526.1,1236.5],[509.4,1258.4],[495.3,1263.9],[485.8,1252.1],[482.4,1224.7],[485.7,1185.9],[495.1,1141.7],[509.2,1098.7],[525.9,1063.5],[542.6,1041.6]],[[1198.5,1262.9],[1184.6,1257.1],[1168.7,1235],[1153.4,1200],[1140.8,1157.3],[1133.1,1113.5],[1131.2,1075.3],[1135.6,1048.5],[1145.5,1037.1],[1159.4,1042.9],[1175.3,1065],[1190.6,1100],[1203.2,1142.7],[1210.9,1186.5],[1212.8,1224.7],[1208.4,1251.5]]]}},{code:`K-15`,id:`skin_calf`,label:`小腿后区`,layer:`skin`,system:null,parent:`shin`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[738,2010]},polygons:{back:[[[796,2010],[791.6,2090.4],[779,2158.5],[760.2,2204],[738,2220],[715.8,2204],[697,2158.5],[684.4,2090.4],[680,2010],[684.4,1929.6],[697,1861.5],[715.8,1816],[738,1800],[760.2,1816],[779,1861.5],[791.6,1929.6]],[[1022,2008],[1020.4,2088.5],[1010.5,2157],[993.6,2203.1],[972.3,2219.9],[950,2204.7],[929.9,2159.8],[915.2,2092.2],[908,2012],[909.6,1931.5],[919.5,1863],[936.4,1816.9],[957.7,1800.1],[980,1815.3],[1000.1,1860.2],[1014.8,1927.8]]]}},{code:`K-16`,id:`skin_sole`,label:`足底 / 足跟区`,layer:`skin`,system:null,parent:`foot`,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[735,2385]},polygons:{back:[[[790,2385],[785.8,2401.1],[773.9,2414.7],[756,2423.8],[735,2427],[714,2423.8],[696.1,2414.7],[684.2,2401.1],[680,2385],[684.2,2368.9],[696.1,2355.3],[714,2346.2],[735,2343],[756,2346.2],[773.9,2355.3],[785.8,2368.9]],[[1017,2385],[1012.8,2401.1],[1000.9,2414.7],[983,2423.8],[962,2427],[941,2423.8],[923.1,2414.7],[911.2,2401.1],[907,2385],[911.2,2368.9],[923.1,2355.3],[941,2346.2],[962,2343],[983,2346.2],[1000.9,2355.3],[1012.8,2368.9]]]}},{code:`F-01`,id:`eye`,label:`眼 · 眼球与眼睑`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[803,242]},polygons:{front:[[[827,242],[824.6,248.1],[818,252.9],[808.3,255.6],[797.7,255.6],[788,252.9],[781.4,248.1],[779,242],[781.4,235.9],[788,231.1],[797.7,228.4],[808.3,228.4],[818,231.1],[824.6,235.9]],[[923,242],[920.6,248.1],[914,252.9],[904.3,255.6],[893.7,255.6],[884,252.9],[877.4,248.1],[875,242],[877.4,235.9],[884,231.1],[893.7,228.4],[904.3,228.4],[914,231.1],[920.6,235.9]]]}},{code:`F-02`,id:`ear`,label:`耳 · 耳廓`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!0,core:!0,onModel:!0,anchor:{front:[752,280]},polygons:{front:[[[775.9,278.3],[775.5,298.3],[771.5,315.5],[764.5,327.3],[755.6,331.9],[746.2,328.6],[737.6,317.9],[731.3,301.4],[728.1,281.7],[728.5,261.7],[732.5,244.5],[739.5,232.7],[748.4,228.1],[757.8,231.4],[766.4,242.1],[772.7,258.6]],[[971.9,281.7],[968.7,301.4],[962.4,317.9],[953.8,328.6],[944.4,331.9],[935.5,327.3],[928.5,315.5],[924.5,298.3],[924.1,278.3],[927.3,258.6],[933.6,242.1],[942.2,231.4],[951.6,228.1],[960.5,232.7],[967.5,244.5],[971.5,261.7]]]}},{code:`F-03`,id:`nose`,label:`鼻 · 鼻腔`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,280]},polygons:{front:[[[838,252],[850,246],[863,252],[867,268],[872,284],[876,296],[870,305],[858,309],[850,307],[841,309],[830,305],[826,294],[831,280],[835,266]]]}},{code:`F-04`,id:`oral_cavity`,label:`口腔`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,338]},polygons:{front:[[[888,338],[884.2,342.8],[873.7,346.6],[858.5,348.7],[841.5,348.7],[826.3,346.6],[815.8,342.8],[812,338],[815.8,333.2],[826.3,329.4],[841.5,327.3],[858.5,327.3],[873.7,329.4],[884.2,333.2]]]}},{code:`F-05`,id:`pharynx`,label:`咽喉 · 咽后壁`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,370]},polygons:{front:[[[877,370],[874.3,378.7],[866.8,385.6],[856,389.5],[844,389.5],[833.2,385.6],[825.7,378.7],[823,370],[825.7,361.3],[833.2,354.4],[844,350.5],[856,350.5],[866.8,354.4],[874.3,361.3]]]}},{code:`F-06`,id:`larynx`,label:`喉 · 声门`,layer:`facial`,system:null,parent:`head`,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,420]},polygons:{front:[[[876,420],[873.4,430.8],[866.2,439.5],[855.8,444.4],[844.2,444.4],[833.8,439.5],[826.6,430.8],[824,420],[826.6,409.2],[833.8,400.5],[844.2,395.6],[855.8,395.6],[866.2,400.5],[873.4,409.2]]]}},{code:`F-07`,id:`lips_upper`,label:`上唇`,layer:`facial`,system:null,parent:`oral_cavity`,views:[],pair:!1,core:!1,onModel:!1},{code:`F-08`,id:`lips_lower`,label:`下唇`,layer:`facial`,system:null,parent:`oral_cavity`,views:[],pair:!1,core:!1,onModel:!1},{code:`F-09`,id:`fauces`,label:`咽喉 · 咽门`,layer:`facial`,system:null,parent:`oral_cavity`,views:[],pair:!1,core:!1,onModel:!1},{code:`F-10`,id:`tongue`,label:`舌 · 舌体`,layer:`facial`,system:null,parent:`oral_cavity`,views:[],pair:!1,core:!1,onModel:!1},{code:`F-11`,id:`teeth`,label:`牙列 · 上下颌牙`,layer:`facial`,system:null,parent:`oral_cavity`,views:[],pair:!1,core:!1,onModel:!1},{code:`O-01`,id:`thyroid`,label:`甲状腺`,layer:`organs`,system:`endo`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[851,431]},polygons:{front:[[[816,420],[820,408],[832,404],[844,407],[850,415],[856,407],[868,404],[880,409],[888,420],[888,440],[880,452],[866,456],[858,448],[850,444],[842,448],[832,454],[820,444],[814,428]]]}},{code:`O-02`,id:`trachea`,label:`气管`,layer:`organs`,system:`resp`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[850,520]},polygons:{front:[[[841,462],[845,456],[853,456],[859,462],[862,500],[863,540],[863,575],[868,590],[860,601],[840,601],[832,590],[838,575],[838,540],[839,500]]]}},{code:`O-03`,id:`esophagus`,label:`食管`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[868,774]},polygons:{front:[[[855,752],[872,752],[882,758],[888,768],[888,780],[883,789],[874,795],[862,795],[852,790],[848,780],[848,768],[851,758]]]}},{code:`O-04`,id:`lung_r`,label:`肺（右）`,layer:`organs`,system:`resp`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[745,662]},polygons:{front:[[[790,520],[813,523],[821,531],[826,546],[826,584],[819,591],[820,635],[814,647],[811,667],[815,687],[829,711],[829,719],[822,719],[818,714],[814,746],[804,763],[743,784],[701,811],[684,810],[674,795],[673,752],[680,695],[694,642],[699,640],[719,595],[747,554],[767,533]]]}},{code:`O-05`,id:`lung_l`,label:`肺（左）`,layer:`organs`,system:`resp`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[950,662]},polygons:{front:[[[901,520],[919,521],[948,542],[997,619],[1016,676],[1025,736],[1026,787],[1017,809],[998,807],[976,791],[945,780],[901,773],[895,765],[895,756],[905,756],[917,747],[925,721],[924,694],[908,654],[908,639],[896,627],[896,620],[912,603],[909,598],[895,600],[889,579],[879,580],[885,535]]]}},{code:`O-06`,id:`heart`,label:`心脏`,layer:`organs`,system:`cardio`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[856,684]},polygons:{front:[[[870,552],[884,560],[896,576],[906,590],[921,604],[928,622],[930,648],[930,678],[926,708],[915,732],[896,750],[872,757],[848,747],[826,728],[810,706],[803,682],[805,656],[811,632],[820,610],[833,591],[846,574],[858,560]]]}},{code:`O-07`,id:`liver`,label:`肝脏`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[800,860]},polygons:{front:[[[841.8,776.5],[851.3,775.5],[870,780],[887.4,779],[939.6,785.1],[955.6,792.6],[958.4,796.9],[957.4,802],[926.7,827.3],[891.9,864.9],[881,859.5],[870.5,860.6],[801.1,889.1],[765.5,910],[724.1,948.5],[712.2,953.3],[705.8,951],[701.3,943.7],[698.6,932.3],[694.7,873.8],[699.6,839.4],[710.4,817.6],[726.7,801.2],[753.4,787],[779.8,781.4]]]}},{code:`O-08`,id:`gallbladder`,label:`胆囊`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[780,930]},polygons:{front:[[[825,879],[832,880],[835,886],[837,885],[829,899],[830,902],[827,902],[809,920],[787,934],[773,965],[752,981],[746,983],[731,981],[724,973],[721,960],[722,955],[747,933],[754,921],[770,906]]]}},{code:`O-09`,id:`stomach`,label:`胃`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[915,865]},polygons:{front:[[[954,802],[960,802],[974,812],[985,839],[985,861],[978,886],[956,921],[935,938],[906,948],[872,945],[844,923],[837,923],[832,935],[820,941],[820,913],[840,899],[863,900],[879,894],[892,875],[891,859],[886,852],[933,811]]]}},{code:`O-10`,id:`spleen`,label:`脾脏`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[945,1005]},polygons:{front:[[[991,889],[1008,902],[1013,911],[1014,923],[1008,936],[995,948],[982,955],[975,954],[966,949],[969,950],[968,948],[977,940],[988,935],[997,924],[995,917],[998,916],[997,903],[999,902],[995,896],[998,895],[990,891]],[[961,952],[984,963],[997,992],[996,1026],[983,1053],[978,1057],[964,1030],[935,1022],[911,1031],[904,1043],[883,1054],[873,1053],[872,1043],[884,1025],[884,1014],[872,1002],[906,992],[918,984],[917,996],[928,1002],[934,990],[930,974],[937,973],[938,968]]]}},{code:`O-11`,id:`pancreas`,label:`胰腺`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[862,971]},polygons:{front:[[[986,890],[994,892],[991,902],[997,907],[989,931],[899,984],[910,984],[903,989],[891,988],[873,999],[840,998],[837,1012],[843,1002],[849,1004],[845,1028],[796,1028],[789,1018],[790,980],[811,948],[851,938],[886,952],[932,946],[973,916],[971,905]],[[790,976],[792,988],[792,1006],[792,1018],[796,1028],[780,1031],[768,1032],[760,1028],[755,1020],[752,1008],[753,996],[754,990],[756,984],[758,980]]]}},{code:`O-12`,id:`small_intestine`,label:`小肠`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,1185]},polygons:{front:[[[756,1122],[768,1109],[792,1105],[820,1112],[848,1106],[878,1102],[906,1108],[932,1120],[940,1142],[945,1170],[940,1198],[937,1224],[928,1246],[918,1264],[902,1278],[878,1286],[850,1282],[826,1288],[806,1282],[792,1266],[780,1246],[766,1224],[758,1200],[751,1176],[750,1148]]]}},{code:`O-13`,id:`large_intestine`,label:`大肠`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[850,1085]},polygons:{front:[[[718,1059],[734,1043],[758,1035],[802,1056],[858,1062],[886,1056],[918,1030],[950,1027],[966,1037],[982,1066],[986,1119],[946,1119],[938,1085],[862,1114],[798,1108],[754,1088],[750,1119],[718,1119]],[[774,1040],[786,1048],[789,1104],[748,1108],[745,1164],[752,1212],[771,1228],[774,1244],[753,1256],[759,1264],[747,1276],[722,1276],[703,1248],[706,1232],[695,1212],[702,1192],[695,1180],[697,1144],[705,1128],[699,1116],[714,1064],[740,1040]],[[971,1044],[987,1092],[987,1164],[994,1180],[988,1252],[964,1292],[939,1308],[925,1308],[925,1260],[940,1244],[945,1220],[938,1212],[945,1196],[947,1112],[940,1096],[925,1092],[925,1040]],[[974,1255],[974,1279],[965,1291],[943,1307],[925,1311],[921,1315],[911,1315],[885,1303],[840,1295],[841,1287],[890,1279],[876,1271],[842,1267],[852,1255]]]}},{code:`O-14`,id:`appendix`,label:`阑尾`,layer:`organs`,system:`digest`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[776,1294]},polygons:{front:[[[766,1266],[780,1270],[788,1280],[787,1292],[790,1302],[788,1314],[780,1322],[770,1320],[764,1308],[762,1294],[760,1280],[762,1270]]]}},{code:`O-15`,id:`bladder`,label:`膀胱`,layer:`organs`,system:`urin`,parent:null,views:[`front`],pair:!1,core:!0,onModel:!0,anchor:{front:[852,1350]},polygons:{front:[[[850,1297],[876,1299],[896,1305],[913,1314],[920,1325],[920,1341],[912,1358],[872,1392],[869,1400],[870,1417],[864,1425],[862,1446],[858,1449],[846,1447],[844,1427],[839,1418],[839,1397],[835,1390],[806,1370],[785,1344],[785,1326],[789,1318],[796,1318],[811,1304]]]}},{code:`O-16`,id:`uterus`,label:`子宫`,layer:`organs`,system:`urin`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[856,1288]},polygons:{front:[[[859,1269],[894,1275],[891,1278],[889,1290],[891,1298],[898,1308],[888,1303],[864,1298],[823,1301],[819,1296],[819,1289],[824,1282],[840,1273]]]}},{code:`O-17`,id:`ovary`,label:`卵巢`,layer:`organs`,system:`urin`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[833,1290]},polygons:{front:[[[843,1290],[841.7,1293.5],[838,1296.1],[833,1297],[828,1296.1],[824.3,1293.5],[823,1290],[824.3,1286.5],[828,1283.9],[833,1283],[838,1283.9],[841.7,1286.5]],[[891,1290],[889.7,1293.5],[886,1296.1],[881,1297],[876,1296.1],[872.3,1293.5],[871,1290],[872.3,1286.5],[876,1283.9],[881,1283],[886,1283.9],[889.7,1286.5]]]}},{code:`O-18`,id:`prostate`,label:`前列腺`,layer:`organs`,system:`urin`,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[852,1432]},polygons:{front:[[[871,1432],[869.1,1437.6],[863.8,1442.2],[856.2,1444.7],[847.8,1444.7],[840.2,1442.2],[834.9,1437.6],[833,1432],[834.9,1426.4],[840.2,1421.8],[847.8,1419.3],[856.2,1419.3],[863.8,1421.8],[869.1,1426.4]]]}},{code:`O-19`,id:`brain`,label:`脑 · 大脑皮质`,layer:`organs`,system:`neuro`,parent:null,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[850,220]},polygons:{back:[[[872,162],[893,166],[915,178],[931,194],[940,214],[943,235],[939,255],[929,269],[912,275],[890,277],[864,276],[850,278],[837,276],[810,277],[782,276],[764,270],[756,256],[756,236],[763,214],[774,194],[790,178],[810,166],[830,162],[850,163]],[[833,290],[830.6,296.1],[824,300.9],[814.3,303.6],[803.7,303.6],[794,300.9],[787.4,296.1],[785,290],[787.4,283.9],[794,279.1],[803.7,276.4],[814.3,276.4],[824,279.1],[830.6,283.9]],[[914,290],[911.6,296.1],[905,300.9],[895.3,303.6],[884.7,303.6],[875,300.9],[868.4,296.1],[866,290],[868.4,283.9],[875,279.1],[884.7,276.4],[895.3,276.4],[905,279.1],[911.6,283.9]]]}},{code:`O-20`,id:`kidney_r`,label:`肾（右）`,layer:`organs`,system:`urin`,parent:null,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[944,916]},polygons:{back:[[[930,837],[950,840],[966,853],[979,872],[990,905],[993,931],[987,958],[972,979],[957,986],[935,984],[920,970],[920,939],[915,938],[915,932],[924,926],[924,902],[910,902],[915,900],[903,891],[901,894],[897,884],[897,870],[899,880],[906,853]]]}},{code:`O-21`,id:`kidney_l`,label:`肾（左）`,layer:`organs`,system:`urin`,parent:null,views:[`back`],pair:!1,core:!0,onModel:!0,anchor:{back:[755,920]},polygons:{back:[[[774.9,840],[791.6,843.1],[802.7,852.3],[809.4,866.2],[809.6,881.3],[806.5,889.3],[799.1,896.8],[790.4,899.7],[778.1,898.8],[781.8,910.3],[782.5,928.3],[789,949.5],[785.3,966.4],[778.5,975],[769.1,981],[757.7,983.9],[748.6,983.5],[735.7,978.1],[727.2,967.4],[718.2,938.6],[719.3,912.3],[729.9,882.2],[742.8,858.6],[758.1,845.4]]]}},{code:`O-22`,id:`ureter_r`,label:`输尿管（右）`,layer:`organs`,system:`urin`,parent:null,views:[`back`],pair:!1,core:!1,onModel:!0,anchor:{back:[921,1150]},polygons:{back:[[[900,982],[920,982],[912,1010],[909,1032],[911,1050],[916,1072],[921,1096],[927,1122],[934,1148],[940,1176],[944,1200],[946,1224],[944,1248],[939,1270],[931,1292],[924,1308],[916,1318],[906,1310],[915,1292],[925,1272],[929,1250],[931,1226],[929,1202],[926,1176],[920,1150],[913,1124],[906,1100],[902,1076],[899,1052],[897,1028],[895,1004],[897,984]]]}},{code:`O-23`,id:`ureter_l`,label:`输尿管（左）`,layer:`organs`,system:`urin`,parent:null,views:[`back`],pair:!1,core:!1,onModel:!0,anchor:{back:[781,1150]},polygons:{back:[[[786,982],[806,982],[808,998],[800,1014],[796,1032],[797,1050],[804,1068],[802,1090],[796,1112],[788,1140],[781,1170],[772,1200],[766,1230],[765,1258],[771,1286],[782,1304],[790,1312],[778,1307],[766,1288],[760,1262],[758,1234],[762,1206],[769,1176],[778,1144],[787,1114],[792,1088],[794,1062],[792,1040],[789,1015],[788,994]]]}},{code:`B-01`,id:`skull`,label:`颅骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!0,onModel:!0,anchor:{front:[847.2,252.1],back:[851.2,221.6]},polygons:{front:[[[847.7,407.8],[815.4,400.3],[786.2,378.3],[763,343.9],[748,300.6],[742.7,252.5],[747.6,204.3],[762.3,160.9],[785.3,126.4],[814.4,104.1],[846.7,96.4],[879,103.9],[908.2,125.9],[931.4,160.3],[946.4,203.6],[951.7,251.7],[946.8,299.9],[932.1,343.3],[909.1,377.8],[880,400.1]]],back:[[[854.7,96],[889.4,103.2],[920.3,121.9],[944.5,150.4],[959.5,185.8],[964,224.7],[957.4,263.4],[940.4,297.9],[914.6,325],[882.7,342],[847.7,347.2],[813,340],[782.1,321.3],[757.9,292.8],[742.9,257.4],[738.4,218.5],[745,179.8],[762,145.3],[787.8,118.2],[819.7,101.2]]]}},{code:`B-02`,id:`cervical`,label:`颈椎 · 7 节`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[851.7,461],back:[852,424.5]},polygons:{front:[[[852.5,528.9],[837.6,523.9],[824.9,509.3],[816.2,487.4],[812.9,461.5],[815.5,435.5],[823.7,413.3],[836.1,398.5],[850.9,393.1],[865.8,398.1],[878.5,412.7],[887.2,434.6],[890.5,460.5],[887.9,486.5],[879.7,508.7],[867.3,523.5]]],back:[[[852.1,506],[837.2,499.8],[824.5,482.2],[816,455.8],[813,424.6],[815.9,393.4],[824.3,366.9],[836.9,349.2],[851.9,343],[866.8,349.2],[879.5,366.8],[888,393.2],[891,424.4],[888.1,455.6],[879.7,482.1],[867.1,499.8]]]}},{code:`B-03`,id:`thoracic`,label:`胸椎 · 12 节`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[852,705],back:[851,714.5]},polygons:{front:[[[852,895],[842.4,880.5],[834.3,839.4],[828.9,777.7],[827,705],[828.9,632.3],[834.3,570.6],[842.4,529.5],[852,515],[861.6,529.5],[869.7,570.6],[875.1,632.3],[877,705],[875.1,777.7],[869.7,839.4],[861.6,880.5]]],back:[[[851,929],[841.4,916.1],[833,878.8],[826.8,821.8],[823.4,751.7],[823.4,677.3],[826.8,607.2],[833,550.2],[841.4,512.9],[851,500],[860.6,512.9],[869,550.2],[875.2,607.2],[878.6,677.3],[878.6,751.7],[875.2,821.7],[869,878.8],[860.6,916.1]]]}},{code:`B-04`,id:`lumbar`,label:`腰椎 · 5 节`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!0,onModel:!0,anchor:{front:[852,985],back:[854.5,1004.5]},polygons:{front:[[[852,1085],[840.1,1077.4],[830.1,1055.7],[823.4,1023.3],[821,985],[823.4,946.7],[830.1,914.3],[840.1,892.6],[852,885],[863.9,892.6],[873.9,914.3],[880.6,946.7],[883,985],[880.6,1023.3],[873.9,1055.7],[863.9,1077.4]]],back:[[[854.5,1086],[840.8,1077.9],[829.9,1055.3],[823.8,1022.6],[823.8,986.4],[829.9,953.7],[840.8,931.1],[854.5,923],[868.2,931.1],[879.1,953.7],[885.2,986.4],[885.2,1022.6],[879.1,1055.3],[868.2,1077.9]]]}},{code:`B-05`,id:`sacrum`,label:`骶骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[852,1145],back:[852,1145]},polygons:{front:[[[852,1213],[833.6,1207.8],[818.1,1193.1],[807.7,1171],[804,1145],[807.7,1119],[818.1,1096.9],[833.6,1082.2],[852,1077],[870.4,1082.2],[885.9,1096.9],[896.3,1119],[900,1145],[896.3,1171],[885.9,1193.1],[870.4,1207.8]]],back:[[[852,1213],[833.6,1207.8],[818.1,1193.1],[807.7,1171],[804,1145],[807.7,1119],[818.1,1096.9],[833.6,1082.2],[852,1077],[870.4,1082.2],[885.9,1096.9],[896.3,1119],[900,1145],[896.3,1171],[885.9,1193.1],[870.4,1207.8]]]}},{code:`B-06`,id:`coccyx`,label:`尾骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!1,onModel:!0,anchor:{front:[852,1228],back:[852,1228]},polygons:{front:[[[852,1251],[846,1247.9],[841.6,1239.5],[840,1228],[841.6,1216.5],[846,1208.1],[852,1205],[858,1208.1],[862.4,1216.5],[864,1228],[862.4,1239.5],[858,1247.9]]],back:[[[852,1251],[846,1247.9],[841.6,1239.5],[840,1228],[841.6,1216.5],[846,1208.1],[852,1205],[858,1208.1],[862.4,1216.5],[864,1228],[862.4,1239.5],[858,1247.9]]]}},{code:`B-07`,id:`ribs`,label:`肋骨 · 12 对`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!1,core:!0,onModel:!0,anchor:{front:[755,645],back:[760,640]},polygons:{front:[[[846.1,632.2],[843.3,662.7],[827.1,690.6],[799.9,711.5],[765.9,722.2],[730.2,721.3],[698.3,708.7],[675,686.4],[663.9,657.8],[666.7,627.3],[682.9,599.4],[710.1,578.5],[744.1,567.8],[779.8,568.7],[811.7,581.3],[835,603.6]],[[1036.1,657.8],[1025,686.4],[1001.7,708.7],[969.8,721.3],[934.1,722.2],[900.1,711.5],[872.9,690.6],[856.7,662.7],[853.9,632.2],[865,603.6],[888.3,581.3],[920.2,568.7],[955.9,567.8],[989.9,578.5],[1017.1,599.4],[1033.3,627.3]],[[842.6,853.3],[832.5,886.2],[809.5,912.8],[777.1,929.2],[740.3,932.7],[704.7,922.8],[675.7,901.1],[657.6,870.9],[653.4,836.7],[663.5,803.8],[686.5,777.2],[718.9,760.8],[755.7,757.3],[791.3,767.2],[820.3,788.9],[838.4,819.1]],[[1046.6,836.7],[1042.4,870.9],[1024.3,901.1],[995.3,922.8],[959.7,932.7],[922.9,929.2],[890.5,912.8],[867.5,886.2],[857.4,853.3],[861.6,819.1],[879.7,788.9],[908.7,767.2],[944.3,757.3],[981.1,760.8],[1013.5,777.2],[1036.5,803.8]]],back:[[[849.1,627.5],[846.6,658.7],[830.9,687.2],[804.4,708.4],[771.1,719.2],[736.2,718],[704.9,704.9],[681.9,681.9],[670.9,652.5],[673.4,621.3],[689.1,592.8],[715.6,571.6],[748.9,560.8],[783.8,562],[815.1,575.1],[838.1,598.1]],[[1029.1,652.5],[1018.1,681.9],[995.1,704.9],[963.8,718],[928.9,719.2],[895.6,708.4],[869.1,687.2],[853.4,658.7],[850.9,627.5],[861.9,598.1],[884.9,575.1],[916.2,562],[951.1,560.8],[984.4,571.6],[1010.9,592.8],[1026.6,621.3]],[[843.6,853],[833.7,886],[811.4,912.7],[780,929.1],[744.3,932.7],[709.8,922.9],[681.8,901.3],[664.4,871.1],[660.4,837],[670.3,804],[692.6,777.3],[724,760.9],[759.7,757.3],[794.2,767.1],[822.2,788.7],[839.6,818.9]],[[1039.6,837],[1035.6,871.1],[1018.2,901.3],[990.2,922.9],[955.7,932.7],[920,929.1],[888.6,912.7],[866.3,886],[856.4,853],[860.4,818.9],[877.8,788.7],[905.8,767.1],[940.3,757.3],[976,760.9],[1007.4,777.3],[1029.7,804]]]}},{code:`B-08`,id:`sternum`,label:`胸骨`,layer:`skeleton`,system:null,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[852,565]},polygons:{front:[[[892,565],[888,582.4],[876.9,596.3],[860.9,604],[843.1,604],[827.1,596.3],[816,582.4],[812,565],[816,547.6],[827.1,533.7],[843.1,526],[860.9,526],[876.9,533.7],[888,547.6]],[[853,790],[844.8,780.1],[838.1,752.3],[834.5,712.3],[834.5,667.7],[838.1,627.7],[844.8,599.9],[853,590],[861.2,599.9],[867.9,627.7],[871.5,667.7],[871.5,712.3],[867.9,752.3],[861.2,780.1]],[[852,818],[846,815.6],[841.6,809],[840,800],[841.6,791],[846,784.4],[852,782],[858,784.4],[862.4,791],[864,800],[862.4,809],[858,815.6]]]}},{code:`B-09`,id:`scapula`,label:`肩胛骨`,layer:`skeleton`,system:null,parent:null,views:[`back`],pair:!0,core:!1,onModel:!0,anchor:{back:[708,645]},polygons:{back:[[[715,744.8],[694.8,740.1],[676.2,724],[661.4,698.4],[652.2,666.3],[649.8,631.7],[654.4,598.6],[665.5,571.2],[681.7,552.6],[701,545.2],[721.2,549.9],[739.8,566],[754.6,591.6],[763.8,623.7],[766.2,658.3],[761.6,691.4],[750.5,718.8],[734.3,737.4]],[[985,744.8],[965.7,737.4],[949.5,718.8],[938.4,691.4],[933.8,658.3],[936.2,623.7],[945.4,591.6],[960.2,566],[978.8,549.9],[999,545.2],[1018.3,552.6],[1034.5,571.2],[1045.6,598.6],[1050.2,631.7],[1047.8,666.3],[1038.6,698.4],[1023.8,724],[1005.2,740.1]]]}},{code:`B-10`,id:`clavicle`,label:`锁骨`,layer:`skeleton`,system:null,parent:null,views:[`front`],pair:!1,core:!1,onModel:!0,anchor:{front:[730,543]},polygons:{front:[[[859.7,533.9],[850.2,540.3],[822.4,547.2],[780.6,553.4],[731,558],[681.3,560.3],[639,560],[610.6,557.1],[600.3,552.1],[609.8,545.7],[637.6,538.8],[679.4,532.6],[729,528],[778.7,525.7],[821,526],[849.4,528.9]],[[1099.7,552.1],[1089.4,557.1],[1061,560],[1018.7,560.3],[969,558],[919.4,553.4],[877.6,547.2],[849.8,540.3],[840.3,533.9],[850.6,528.9],[879,526],[921.3,525.7],[971,528],[1020.6,532.6],[1062.4,538.8],[1090.2,545.7]]]}},{code:`B-11`,id:`humerus`,label:`肱骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[590.4,765.3],back:[584.5,765]},polygons:{front:[[[624.2,549.4],[635.9,564.6],[642,604],[642,662.8],[635.7,734],[623.9,809],[608.1,878.7],[590.2,934.7],[572.3,970.3],[556.6,981.2],[544.9,966],[538.8,926.6],[538.8,867.8],[545.1,796.6],[556.9,721.6],[572.7,651.9],[590.6,595.9],[608.5,560.3]],[[1128.4,981],[1113.6,969.5],[1097.7,933.5],[1082.7,877.2],[1070.3,807.6],[1062,732.9],[1058.9,662.2],[1061.3,604.1],[1069,565.5],[1081,551],[1095.8,562.5],[1111.7,598.5],[1126.7,654.8],[1139.1,724.4],[1147.4,799.1],[1150.5,869.8],[1148.1,927.9],[1140.4,966.5]]],back:[[[619.5,549.1],[631.9,564.5],[638.7,604.1],[638.9,663],[632.6,734.3],[620.4,809.3],[603.9,878.9],[585.1,934.8],[566.2,970.2],[549.5,980.9],[537.1,965.5],[530.3,925.9],[530.1,867],[536.4,795.7],[548.6,720.7],[565.1,651.1],[583.9,595.2],[602.8,559.8]],[[1141.7,980.6],[1126.5,969.4],[1109.9,933.5],[1093.8,877.3],[1080.4,807.7],[1071.1,732.9],[1067,662.1],[1068.8,603.7],[1076.1,564.8],[1088.1,550.2],[1103.3,561.4],[1119.9,597.3],[1136,653.5],[1149.4,723.1],[1158.7,797.9],[1162.8,868.7],[1161,927.1],[1153.7,966]]]}},{code:`B-12`,id:`radius`,label:`桡骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[515.4,1127.3],back:[505.5,1130.3]},polygons:{front:[[[534.6,975.6],[544.9,988.6],[550.7,1022.8],[551.1,1072.8],[546.2,1131.2],[536.5,1188.9],[523.6,1237.3],[509.5,1268.9],[496.2,1279],[485.9,1266],[480.1,1231.8],[479.7,1181.8],[484.6,1123.4],[494.3,1065.7],[507.2,1017.3],[521.3,985.7]],[[1201.9,1279.9],[1188.1,1270.7],[1172.9,1240.8],[1158.8,1194.7],[1147.8,1139.5],[1141.6,1083.5],[1141.1,1035.3],[1146.5,1002.3],[1156.9,989.3],[1170.7,998.5],[1185.9,1028.4],[1200,1074.5],[1211,1129.7],[1217.2,1185.7],[1217.7,1233.9],[1212.3,1266.9]]],back:[[[525.2,982.4],[534.4,995.1],[539.1,1028.3],[538.7,1077.1],[533.3,1134],[523.6,1190.3],[511.2,1237.5],[497.9,1268.3],[485.8,1278.2],[476.6,1265.5],[471.9,1232.3],[472.3,1183.5],[477.7,1126.6],[487.4,1070.3],[499.8,1023.1],[513.1,992.3]],[[1207,1278.8],[1194.1,1269],[1180,1238],[1167,1190.5],[1156.9,1133.7],[1151.3,1076.3],[1151.1,1027],[1156.3,993.3],[1166.2,980.4],[1179.1,990.2],[1193.2,1021.2],[1206.2,1068.7],[1216.3,1125.5],[1221.9,1182.9],[1222.1,1232.2],[1216.9,1265.9]]]}},{code:`B-13`,id:`ulna`,label:`尺骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[543.3,1121.6],back:[528.3,1123.2]},polygons:{front:[[[556.7,969.2],[565.3,981.8],[569.9,1015.4],[569.8,1064.8],[565.1,1122.6],[556.5,1179.9],[545.3,1228.1],[533.1,1259.7],[521.9,1270],[513.3,1257.4],[508.7,1223.8],[508.8,1174.4],[513.5,1116.6],[522.1,1059.3],[533.3,1011.1],[545.5,979.5]],[[1158.5,1264.3],[1149.1,1253.6],[1140,1222.4],[1132.6,1175.3],[1128,1119.5],[1127,1063.5],[1129.6,1015.9],[1135.4,983.8],[1143.7,972.3],[1153.1,983],[1162.2,1014.2],[1169.6,1061.3],[1174.2,1117.1],[1175.2,1173.1],[1172.6,1220.7],[1166.8,1252.8]]],back:[[[548.1,968.8],[556.8,981.8],[561.2,1016.4],[560.6,1067.3],[555.1,1126.6],[545.5,1185.5],[533.2,1234.8],[520.3,1267.2],[508.5,1277.6],[499.8,1264.6],[495.4,1230],[496,1179.1],[501.5,1119.8],[511.1,1060.9],[523.4,1011.6],[536.3,979.2]],[[1168,1274],[1157.3,1263.1],[1146.7,1231],[1137.9,1182.4],[1132.1,1124.8],[1130.2,1067],[1132.6,1017.6],[1138.8,984.4],[1148,972.2],[1158.7,983.1],[1169.3,1015.2],[1178.1,1063.8],[1183.9,1121.4],[1185.8,1179.2],[1183.4,1228.6],[1177.2,1261.8]]]}},{code:`B-14`,id:`carpals`,label:`腕骨 · 8 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[497.5,1285],back:[493.6,1284.4]},polygons:{front:[[[544,1261.8],[546.6,1278.5],[539.4,1296.4],[524,1312.1],[503.2,1322.4],[481.4,1325.4],[462.7,1320.3],[451,1308.2],[448.4,1291.5],[455.6,1273.6],[471,1257.9],[491.8,1247.6],[513.6,1244.6],[532.3,1249.7]],[[1257.6,1311.7],[1245.5,1324.2],[1225.8,1329.4],[1202.4,1326.4],[1179.9,1315.7],[1162.8,1299.4],[1154.5,1280.8],[1156.6,1263.5],[1168.7,1251],[1188.4,1245.8],[1211.8,1248.8],[1234.3,1259.5],[1251.4,1275.8],[1259.7,1294.4]]],back:[[[537.2,1256.1],[541.9,1272.7],[537,1291.7],[523.5,1309.2],[504.1,1321.8],[482.6,1327],[463.3,1323.7],[450,1312.7],[445.3,1296.1],[450.2,1277.1],[463.7,1259.6],[483.1,1247],[504.6,1241.8],[523.9,1245.1]],[[1258.6,1315.3],[1245.7,1327.1],[1225.7,1331.1],[1202.5,1326.6],[1180.7,1314.6],[1164.7,1297.3],[1157.5,1278.2],[1160.6,1261.1],[1173.5,1249.3],[1193.5,1245.3],[1216.7,1249.8],[1238.5,1261.8],[1254.5,1279.1],[1261.7,1298.2]]]}},{code:`B-15`,id:`metacarpals`,label:`掌骨 · 5 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[478.4,1343.6],back:[474,1342.2]},polygons:{front:[[[539.9,1334.5],[537.4,1359.6],[523.2,1381.6],[500.1,1396],[472.7,1400],[446.5,1392.9],[426.5,1376],[416.9,1352.7],[419.4,1327.6],[433.6,1305.6],[456.7,1291.2],[484.1,1287.2],[510.3,1294.3],[530.3,1311.2]],[[1292.2,1375.4],[1276.4,1395.2],[1250.5,1405.6],[1219.7,1404.7],[1190.1,1392.5],[1167.5,1371.6],[1156.4,1346],[1159,1320.8],[1174.8,1301],[1200.7,1290.6],[1231.5,1291.5],[1261.1,1303.7],[1283.7,1324.6],[1294.8,1350.2]]],back:[[[529.7,1340.6],[524.8,1364.2],[509.9,1383.4],[487.9,1394.5],[463.1,1395.2],[440.5,1385.4],[424.5,1367],[418.3,1343.8],[423.2,1320.2],[438.1,1301],[460.1,1289.9],[484.9,1289.2],[507.5,1299],[523.5,1317.4]],[[1296.1,1384],[1278.2,1403.1],[1250.7,1411.9],[1219.2,1408.5],[1189.8,1393.6],[1168.4,1370.3],[1159.1,1343],[1163.9,1317.2],[1181.8,1298.1],[1209.3,1289.3],[1240.8,1292.7],[1270.2,1307.6],[1291.6,1330.9],[1300.9,1358.2]]]}},{code:`B-16`,id:`phalanges`,label:`指骨 · 14 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[470,1420.8],back:[464,1423]},polygons:{front:[[[476.9,1333.7],[503.7,1342.5],[525.5,1363.2],[538.8,1392.7],[541.6,1426.4],[533.5,1459.3],[515.8,1486.4],[491.1,1503.5],[463.1,1507.9],[436.3,1499.1],[414.5,1478.4],[401.2,1448.9],[398.4,1415.2],[406.5,1382.3],[424.2,1355.2],[448.9,1338.1]],[[1232,1507.5],[1204.9,1501.5],[1181.6,1483.1],[1165.7,1455.3],[1159.6,1422.1],[1164.2,1388.7],[1178.8,1360.1],[1201.2,1340.8],[1228,1333.5],[1255.1,1339.5],[1278.4,1357.9],[1294.3,1385.7],[1300.4,1418.9],[1295.8,1452.3],[1281.2,1480.9],[1258.8,1500.2]]],back:[[[470.7,1331.2],[498.1,1340.3],[520.2,1361.9],[533.8,1392.8],[536.8,1428.3],[528.7,1463.1],[510.7,1491.7],[485.6,1509.8],[457.3,1514.8],[429.9,1505.7],[407.8,1484.1],[394.2,1453.2],[391.2,1417.7],[399.3,1382.9],[417.3,1354.3],[442.4,1336.2]],[[1237.6,1508.8],[1208.2,1504.1],[1182.3,1486.9],[1164.1,1459.8],[1156.2,1426.9],[1159.8,1393.3],[1174.4,1364.1],[1197.8,1343.7],[1226.4,1335.2],[1255.8,1339.9],[1281.7,1357.1],[1299.9,1384.2],[1307.8,1417.1],[1304.2,1450.7],[1289.6,1479.9],[1266.2,1500.3]]]}},{code:`B-17`,id:`pelvis_bone`,label:`骨盆 · 髋骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[739.6,1148.9],back:[739.3,1148.9]},polygons:{front:[[[750,1022.2],[778.2,1032.2],[801.8,1056.3],[817.8,1091.6],[824.4,1133.7],[820.8,1177.7],[807.4,1218.2],[785.8,1250.4],[758.7,1270.3],[729.2,1275.6],[701,1265.6],[677.4,1241.5],[661.4,1206.2],[654.8,1164.1],[658.4,1120.1],[671.8,1079.6],[693.4,1047.4],[720.5,1027.5]],[[965.4,1275],[937.1,1269.3],[911.3,1249],[890.9,1216.7],[878.6,1176.3],[875.8,1132.6],[882.8,1091],[898.8,1056.4],[921.8,1032.9],[949.2,1023.6],[977.5,1029.3],[1003.3,1049.6],[1023.7,1081.9],[1036,1122.3],[1038.8,1166],[1031.8,1207.6],[1015.8,1242.2],[992.8,1265.7]]],back:[[[750.4,1022.1],[778.5,1032.3],[801.9,1056.5],[817.7,1091.9],[824.1,1134.1],[820.3,1178.2],[806.7,1218.7],[784.9,1250.8],[757.7,1270.6],[728.2,1275.7],[700.1,1265.5],[676.7,1241.3],[660.9,1205.9],[654.5,1163.7],[658.3,1119.6],[671.9,1079.1],[693.7,1047],[720.9,1027.2]],[[969.4,1275.6],[940.3,1270.3],[913.4,1250.2],[892.1,1218],[878.8,1177.3],[875.1,1133.2],[881.6,1090.9],[897.4,1055.6],[920.7,1031.4],[948.6,1021.4],[977.7,1026.7],[1004.6,1046.8],[1025.9,1079],[1039.2,1119.7],[1042.9,1163.8],[1036.4,1206.1],[1020.6,1241.4],[997.3,1265.6]]]}},{code:`B-18`,id:`femur`,label:`股骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[716,1494],back:[716,1494]},polygons:{front:[[[738.2,1724.9],[722.3,1712.4],[705.5,1673.6],[690.1,1613],[677.7,1538.2],[670,1458],[667.8,1382.1],[671.5,1319.7],[680.5,1278.4],[693.8,1263.1],[709.7,1275.6],[726.5,1314.4],[741.9,1375],[754.3,1449.8],[762,1530],[764.2,1605.9],[760.5,1668.3],[751.5,1709.6]],[[1004.2,1263.1],[1017.2,1278.4],[1025.9,1319.7],[1029.3,1382],[1027,1457.9],[1019.3,1538.1],[1007.1,1613],[991.8,1673.5],[975.4,1712.4],[959.8,1724.9],[946.8,1709.6],[938.1,1668.3],[934.7,1606],[937,1530.1],[944.7,1449.9],[956.9,1375],[972.2,1314.5],[988.6,1275.6]]],back:[[[738.2,1724.9],[722.3,1712.4],[705.5,1673.6],[690.1,1613],[677.7,1538.2],[670,1458],[667.8,1382.1],[671.5,1319.7],[680.5,1278.4],[693.8,1263.1],[709.7,1275.6],[726.5,1314.4],[741.9,1375],[754.3,1449.8],[762,1530],[764.2,1605.9],[760.5,1668.3],[751.5,1709.6]],[[1008.2,1263.1],[1021.2,1278.4],[1029.9,1319.7],[1033.3,1382],[1031,1457.9],[1023.3,1538.1],[1011.1,1613],[995.8,1673.5],[979.4,1712.4],[963.8,1724.9],[950.8,1709.6],[942.1,1668.3],[938.7,1606],[941,1530.1],[948.7,1449.9],[960.9,1375],[976.2,1314.5],[992.6,1275.6]]]}},{code:`B-19`,id:`patella`,label:`髌骨`,layer:`skeleton`,system:null,parent:null,views:[`front`],pair:!0,core:!1,onModel:!0,anchor:{front:[744,1765]},polygons:{front:[[[777,1765],[773.7,1778],[764.6,1788.5],[751.3,1794.2],[736.7,1794.2],[723.4,1788.5],[714.3,1778],[711,1765],[714.3,1752],[723.4,1741.5],[736.7,1735.8],[751.3,1735.8],[764.6,1741.5],[773.7,1752]],[[993,1765],[989.7,1778],[980.6,1788.5],[967.3,1794.2],[952.7,1794.2],[939.4,1788.5],[930.3,1778],[927,1765],[930.3,1752],[939.4,1741.5],[952.7,1735.8],[967.3,1735.8],[980.6,1741.5],[989.7,1752]]]}},{code:`B-20`,id:`tibia`,label:`胫骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!0,onModel:!0,anchor:{front:[748.8,2029.5],back:[749.2,2029.2]},polygons:{front:[[[749.7,2276.1],[737.3,2261.3],[726.3,2218.5],[718.1,2152.9],[713.5,2072.4],[713.2,1986.8],[717.2,1906.3],[725,1840.7],[735.7,1797.8],[747.9,1782.9],[760.3,1797.7],[771.3,1840.5],[779.5,1906.1],[784.1,1986.6],[784.4,2072.2],[780.4,2152.7],[772.6,2218.3],[761.9,2261.2]],[[945.9,1782.8],[958,1797.8],[968.3,1840.8],[975.6,1906.5],[978.9,1987.1],[977.8,2072.8],[972.6,2153.2],[963.7,2218.8],[952.4,2261.5],[939.9,2276.2],[927.8,2261.2],[917.5,2218.2],[910.2,2152.5],[906.9,2071.9],[908,1986.2],[913.2,1905.8],[922.1,1840.2],[933.4,1797.5]]],back:[[[752.6,1782.3],[764.4,1797.4],[774.3,1840.4],[781.2,1906.2],[784.3,1986.8],[783.1,2072.6],[777.8,2153.1],[769.1,2218.6],[757.9,2261.4],[745.8,2276.1],[734,2261],[724.1,2218],[717.2,2152.2],[714.1,2071.6],[715.3,1985.8],[720.6,1905.3],[729.3,1839.8],[740.5,1797]],[[960.6,2275.9],[946.8,2261.2],[934.1,2218.5],[924.3,2153],[918.4,2072.5],[917.2,1986.8],[920.8,1906.2],[928.9,1840.4],[940.3,1797.4],[953.8,1782.3],[967.6,1797],[980.3,1839.7],[990.1,1905.2],[996,1985.7],[997.2,2071.4],[993.6,2152],[985.5,2217.8],[974.1,2260.8]]]}},{code:`B-21`,id:`fibula`,label:`腓骨`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[706.2,2029.3],back:[707.6,2028.8]},polygons:{front:[[[713.5,2275.7],[705.3,2257.2],[697.2,2203.9],[690.5,2124.1],[686.2,2029.9],[684.9,1935.6],[686.9,1855.5],[691.8,1801.9],[698.9,1782.9],[707.1,1801.4],[715.2,1854.7],[721.9,1934.5],[726.2,2028.7],[727.5,2123],[725.5,2203.1],[720.6,2256.7]],[[995.3,1783],[1002.2,1801.9],[1006.8,1855.1],[1008.2,1934.6],[1006.3,2028.2],[1001.3,2121.8],[994.1,2200.9],[985.7,2253.7],[977.3,2272],[970.4,2253.1],[965.8,2199.9],[964.4,2120.4],[966.3,2026.8],[971.3,1933.2],[978.5,1854.1],[986.9,1801.3]]],back:[[[713.6,2275.1],[705.5,2256.6],[697.7,2203.3],[691.4,2123.5],[687.6,2029.3],[686.8,1935],[689.2,1855],[694.4,1801.4],[701.6,1782.5],[709.7,1801],[717.5,1854.3],[723.8,1934.1],[727.6,2028.3],[728.4,2122.6],[726,2202.6],[720.8,2256.2]],[[997.6,1782.5],[1004.8,1801.4],[1010,1855],[1012.4,1935],[1011.6,2029.3],[1007.8,2123.5],[1001.5,2203.3],[993.7,2256.6],[985.6,2275.1],[978.4,2256.2],[973.2,2202.6],[970.8,2122.6],[971.6,2028.3],[975.4,1934.1],[981.7,1854.3],[989.5,1801]]]}},{code:`B-22`,id:`tarsals`,label:`跗骨 · 7 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[727.8,2304.2],back:[738,2360]},polygons:{front:[[[776.8,2274.4],[781.9,2293.7],[776.3,2315.1],[761.1,2334.3],[739.2,2347.6],[715.1,2352.3],[693.6,2347.4],[678.8,2334],[673.7,2314.7],[679.3,2293.3],[694.5,2274.1],[716.4,2260.8],[740.5,2256.1],[762,2261]],[[1001.4,2337.8],[985.9,2350.2],[964.6,2353.8],[941.7,2347.9],[921.7,2333.8],[908.6,2314.1],[904.9,2292.8],[911.4,2274.2],[926.9,2261.8],[948.2,2258.2],[971.1,2264.1],[991.1,2278.2],[1004.2,2297.9],[1007.9,2319.2]]],back:[[[796,2360],[790.3,2383.9],[774.2,2403],[750.9,2413.6],[725.1,2413.6],[701.8,2403],[685.7,2383.9],[680,2360],[685.7,2336.1],[701.8,2317],[725.1,2306.4],[750.9,2306.4],[774.2,2317],[790.3,2336.1]],[[1020,2360],[1014.3,2383.9],[998.2,2403],[974.9,2413.6],[949.1,2413.6],[925.8,2403],[909.7,2383.9],[904,2360],[909.7,2336.1],[925.8,2317],[949.1,2306.4],[974.9,2306.4],[998.2,2317],[1014.3,2336.1]]]}},{code:`B-23`,id:`metatarsals`,label:`跖骨 · 5 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[715.5,2357.1],back:[700,2385]},polygons:{front:[[[776.5,2330.2],[778.2,2351.9],[766.8,2374.7],[744.8,2394],[716.3,2406],[687.1,2408.2],[662.9,2400.4],[648.5,2384],[646.8,2362.3],[658.2,2339.5],[680.2,2320.2],[708.7,2308.2],[737.9,2306],[762.1,2313.8]],[[1032.4,2381.8],[1018.8,2398.3],[995.6,2406.8],[967.4,2405.4],[939.9,2394.4],[918.4,2376.2],[907.2,2354.2],[908.6,2332.8],[922.2,2316.3],[945.4,2307.8],[973.6,2309.2],[1001.1,2320.2],[1022.6,2338.4],[1033.8,2360.4]]],back:[[[742.3,2369.6],[741.8,2381.3],[733.1,2393.8],[717.7,2404.5],[698.9,2411.3],[680.3,2413],[665.6,2409.1],[657.7,2400.4],[658.2,2388.7],[666.9,2376.2],[682.3,2365.5],[701.1,2358.7],[719.7,2357],[734.4,2360.9]],[[1042.3,2400.4],[1034.4,2409.1],[1019.7,2413],[1001.1,2411.3],[982.3,2404.5],[966.9,2393.8],[958.2,2381.3],[957.7,2369.6],[965.6,2360.9],[980.3,2357],[998.9,2358.7],[1017.7,2365.5],[1033.1,2376.2],[1041.8,2388.7]]]}},{code:`B-24`,id:`toe_bones`,label:`趾骨 · 14 块`,layer:`skeleton`,system:null,parent:null,views:[`front`,`back`],pair:!0,core:!1,onModel:!0,anchor:{front:[698,2404.5],back:[706,2403]},polygons:{front:[[[757.2,2410.1],[750.2,2422.3],[732.8,2431],[708.5,2434.4],[682.1,2431.9],[658.9,2424],[643.4,2412.2],[638.8,2398.9],[645.8,2386.7],[663.2,2378],[687.5,2374.6],[713.9,2377.1],[737.1,2385],[752.6,2396.8]],[[1030.3,2399.5],[1026.1,2412.5],[1012.1,2423.9],[991,2431.4],[967,2433.5],[945,2429.9],[929.2,2421.2],[922.7,2409.1],[926.9,2396.1],[940.9,2384.7],[962,2377.2],[986,2375.1],[1008,2378.7],[1023.8,2387.4]]],back:[[[778.5,2400.5],[771.8,2414.8],[752.1,2426.8],[723.2,2434.1],[691,2435.2],[661.7,2430],[641.2,2419.4],[633.5,2405.5],[640.2,2391.2],[659.9,2379.2],[688.8,2371.9],[721,2370.8],[750.3,2376],[770.8,2386.6]],[[1061,2405.7],[1052.7,2419.6],[1030.5,2430.1],[998.9,2435.3],[963.9,2434.1],[932.7,2426.7],[911.3,2414.6],[904,2400.3],[912.3,2386.4],[934.5,2375.9],[966.1,2370.7],[1001.1,2371.9],[1032.3,2379.3],[1053.7,2391.4]]]}}],skin:{regions:[{id:`skin_cheek`,label:`面颊区`,view:`front`,pair:!0,parent:`head_cheek`},{id:`skin_neck`,label:`颈部区`,view:`front`,pair:!1,parent:`neck`},{id:`skin_chest`,label:`前胸区`,view:`front`,pair:!1,parent:`chest`},{id:`skin_abdomen`,label:`腹部区`,view:`front`,pair:!1,parent:`abdomen`},{id:`skin_upper_arm`,label:`上臂区`,view:`front`,pair:!0,parent:`upper_arm`},{id:`skin_forearm`,label:`前臂区`,view:`front`,pair:!0,parent:`forearm`},{id:`skin_hand`,label:`手背区`,view:`front`,pair:!0,parent:`hand`},{id:`skin_thigh`,label:`大腿区`,view:`front`,pair:!0,parent:`thigh`},{id:`skin_shin`,label:`小腿区`,view:`front`,pair:!0,parent:`shin`},{id:`skin_foot`,label:`足背区`,view:`front`,pair:!0,parent:`foot`},{id:`skin_back_upper`,label:`上背区`,view:`back`,pair:!1,parent:`back_upper`},{id:`skin_back_lower`,label:`腰骶区`,view:`back`,pair:!1,parent:`back_lower`},{id:`skin_upper_arm_back`,label:`上臂后区`,view:`back`,pair:!0,parent:`upper_arm`},{id:`skin_forearm_back`,label:`前臂后区`,view:`back`,pair:!0,parent:`forearm`},{id:`skin_calf`,label:`小腿后区`,view:`back`,pair:!0,parent:`shin`},{id:`skin_sole`,label:`足底 / 足跟区`,view:`back`,pair:!0,parent:`foot`}],lesions:[{id:`LS-01`,label:`湿疹样斑块 · 钱币状`,kind:`patch`,kindLabel:`斑块`,regions:[`skin_forearm`],status:`active`,statusLabel:`活动中`,size:`2.4 × 1.8 cm`,since:`2026-11-30`,note:`边界清、少量渗出，EASI 4.2`,view:`front`,anchor:{desktop:[910,913.3],mobile:[285.8,425.2]}},{id:`LS-02`,label:`色素减退斑`,kind:`macule`,kindLabel:`白斑`,regions:[`skin_cheek`],status:`stable`,statusLabel:`稳定`,size:`0.8 cm`,since:`2026-10-18`,note:`无脱屑，随访观察`,view:`front`,anchor:{desktop:[768.3,251.7],mobile:[218.1,109.1]}},{id:`LS-03`,label:`瘙痒性红斑 · 抓痕`,kind:`erythema`,kindLabel:`红斑`,regions:[`skin_shin`],status:`active`,statusLabel:`活动中`,size:`3.1 × 2.0 cm`,since:`2026-12-06`,note:`夜间瘙痒明显，抓痕 2 处`,view:`front`,anchor:{desktop:[641.7,1470],mobile:[157.6,691.1]}},{id:`LS-04`,label:`色素痣 · 对称`,kind:`nevus`,kindLabel:`色素痣`,regions:[`skin_back_upper`],status:`stable`,statusLabel:`稳定`,size:`0.5 cm`,since:`2024-05-02`,note:`边缘规则，年度皮肤镜复查`,view:`back`,anchor:{desktop:[666.7,553.3],mobile:[169.5,253.2]}}]},notes:[`v8 站点元数据继承自 v7，只替换 anchor / polygons；111 个点位 id、五层结构与数量不变。`,`全部 106 个上人台点位（surface 37 / skin 16 / facial 6 / organs 23 / skeleton 24，正背各自出现的视图）均由 scripts/remap-body-map-v8.mjs 的 V8_OVERRIDES 按 v8 真图校准；其余 5 个五官细项仅在放大浮层中展示。`,`organs：按 organs-front/back.png 的真实器官轮廓逐点描边（闭环 Catmull-Rom 平滑，大肠按升/横/降/乙状结肠分段）；skeleton：按 skeleton-front/back.png 的骨轴方向给出椭圆环，由 v8Ellipses 拟合为可旋转椭圆；surface/skin/facial：按 front.jpg/back.jpg 人台与五官位置重校。`,`器官/骨骼使用新解剖图版切分的整画布 PNG，multiply 叠加；v8OrganPaths/v8Ellipses 提供可点选热区几何，不再作为主要视觉底图。`,`重复运行 node scripts/remap-body-map-v8.mjs 会按 V8_OVERRIDES 重建 body-map-v8.json，旧的分段线性映射仅覆盖无 override 的点位，不会回退校准坐标。`]},lt=new Map(z.sites.map(e=>[e.id,e])),ut=`/family-health-records-pages/body-map/v8/`,B=e=>`${ut}${e}`,V=z.sites.map(e=>({id:e.id,code:e.code,name:e.label,layer:e.layer,system:e.system,parent:e.parent,views:e.views,onModel:e.onModel,siteId:k[e.id]??`site:skin`})),H=k,U=(()=>{let e={};for(let t of V)t.layer!==`skin`&&(e[t.siteId]??=[]).push(t.id);return e})();Object.fromEntries(V.map(e=>[e.id,e.views])),z.layers,z.layers.filter(e=>e.onByDefault).map(e=>e.id);var dt=[{id:`surface`,label:`体表`},{id:`facial`,label:`五官`},{id:`organs`,label:`内脏`},{id:`skeleton`,label:`骨骼`},{id:`skin`,label:`病灶`}],en=[`surface`,`skin`,`facial`,`organs`,`skeleton`],tn=(()=>{let e={};for(let t of V)t.layer!==`skin`&&(e[t.siteId]||(e[t.siteId]=t.layer));return e})();function nn(e,t,n=[]){if(t.length>0||n.length>0)return`skin`;for(let t of e){let e=tn[t];if(e)return e}return null}var rn=V.filter(e=>e.layer===`skin`).map(e=>({id:e.id,name:e.name,code:e.code,views:e.views,siteId:e.siteId}));Object.fromEntries(rn.map(e=>[e.id,e.siteId]));var an=z.coordinateSystem.canvas,W=z.coordinateSystem.insetViewBox,on={front:{src:B(`front.jpg`),srcSet:`${B(`front-840.jpg`)} 840w, ${B(`front.jpg`)} 1680w`,alt:`人体人台正面`},back:{src:B(`back.jpg`),srcSet:`${B(`back-840.jpg`)} 840w, ${B(`back.jpg`)} 1680w`,alt:`人体人台背面`}},G={front:{skeleton:{desktop:{src:B(`skeleton-front.png`),srcSet:`${B(`skeleton-front-840.png`)} 840w, ${B(`skeleton-front.png`)} 1680w`},mobile:{src:B(`skeleton-front-840.png`),srcSet:`${B(`skeleton-front-840.png`)} 840w, ${B(`skeleton-front.png`)} 1680w`}},organs:{desktop:{src:B(`organs-front.png`),srcSet:`${B(`organs-front-840.png`)} 840w, ${B(`organs-front.png`)} 1680w`},mobile:{src:B(`organs-front-840.png`),srcSet:`${B(`organs-front-840.png`)} 840w, ${B(`organs-front.png`)} 1680w`}}},back:{skeleton:{desktop:{src:B(`skeleton-back.png`),srcSet:`${B(`skeleton-back-840.png`)} 840w, ${B(`skeleton-back.png`)} 1680w`},mobile:{src:B(`skeleton-back-840.png`),srcSet:`${B(`skeleton-back-840.png`)} 840w, ${B(`skeleton-back.png`)} 1680w`}},organs:{desktop:{src:B(`organs-back.png`),srcSet:`${B(`organs-back-840.png`)} 840w, ${B(`organs-back.png`)} 1680w`},mobile:{src:B(`organs-back-840.png`),srcSet:`${B(`organs-back-840.png`)} 840w, ${B(`organs-back.png`)} 1680w`}}}};z.systems;var K=new Map(z.systems.map(e=>[e.id,e.color])),sn={surface:`#0f766e`,skin:`#e11d48`,facial:`#0284c7`,organs:`#d97706`,skeleton:`#64748b`};function cn(e){return e.layer===`organs`&&e.system?K.get(e.system)??sn.organs:sn[e.layer]}function q(e,t){return lt.get(e)?.polygons?.[t]??[]}function ln(e,t){let n=lt.get(e);if(!n)return null;let r=n.anchor?.[t];if(r)return r;let i=n.polygons?.[t]?.[0];if(!i||i.length===0)return null;let a=i.reduce((e,t)=>[e[0]+t[0],e[1]+t[1]],[0,0]);return[a[0]/i.length,a[1]/i.length]}function J(e){return Math.round(e*10)/10}function un(e){if(e.length===0)return null;if(e.length===1){let[t,n]=e[0]??[0,0];return{cx:J(t),cy:J(n),rx:12,ry:12,angle:0,circle:!0}}let t=e.length,n=e.reduce((e,t)=>e+t[0],0)/t,r=e.reduce((e,t)=>e+t[1],0)/t,i=0,a=0,o=0;for(let[t,s]of e){let e=t-n,c=s-r;i+=e*e,a+=c*c,o+=e*c}let s=.5*Math.atan2(2*o,i-a),c=Math.cos(s),l=Math.sin(s),u=0,d=0;for(let[t,i]of e){let e=t-n,a=i-r,o=e*c+a*l,s=-e*l+a*c;u=Math.max(u,Math.abs(o)),d=Math.max(d,Math.abs(s))}u=Math.max(u,8),(d=Math.max(d,8))>u&&([u,d]=[d,u],s+=Math.PI/2);let f=s*180/Math.PI;for(;f>90;)f-=180;for(;f<-90;)f+=180;let p=Math.abs(u-d)<=Math.max(u,d)*.04,m=(u+d)/2;return p?{cx:J(n),cy:J(r),rx:J(m),ry:J(m),angle:0,circle:!0}:{cx:J(n),cy:J(r),rx:J(u),ry:J(d),angle:J(f),circle:!1}}function dn(e){if(e.length<3)return``;let t=e.length,n=n=>e[(n%t+t)%t]??[0,0],r=n(0),i=[`M${J(r[0])},${J(r[1])}`];for(let e=0;e<t;e+=1){let t=n(e-1),r=n(e),a=n(e+1),o=n(e+2),s=r[0]+(a[0]-t[0])/6,c=r[1]+(a[1]-t[1])/6,l=a[0]-(o[0]-r[0])/6,u=a[1]-(o[1]-r[1])/6;i.push(`C${J(s)},${J(c)} ${J(l)},${J(u)} ${J(a[0])},${J(a[1])}`)}return i.push(`Z`),i.join(` `)}function er(e,t){return q(e,t).map(e=>dn(e)).filter(e=>e.length>0)}function tr(e,t){return q(e,t).map(e=>un(e)).filter(e=>e!==null)}var Y=V.filter(e=>e.layer===`facial`&&e.onModel).map(e=>e.id),nr=V.filter(e=>e.layer===`facial`&&!e.onModel),X=new Set(V.filter(e=>e.layer===`facial`).map(e=>e.id));function rr(e=window.location.search){let t=new URLSearchParams(e);return t.get(`map`)===`v8`?`v8`:t.get(`map`)===`v7`?`v7`:`v6`}function ir(e=window.location.search){return new URLSearchParams(e).get(`calib`)===`1`}var ar=C.lazy(()=>i(()=>import(`./V7Map-DhLchIZP.js`).then(e=>({default:e.V7Map})),__vite__mapDeps([0,1,2]))),Z=C.lazy(()=>i(()=>import(`./V8Map-DqxhoPbR.js`).then(e=>({default:e.V8Map})),__vite__mapDeps([3,1,2])));function or({activeSiteIds:e,skinRegionIds:t=[],lesionSiteIds:n=[],hoverSite:r,onHover:i,onSelect:a,activeLayer:o,onActiveLayerChange:s}){let[c]=C.useState(()=>rr()),[l,u]=C.useState(it),[d,f]=C.useState(`surface`),[p,m]=C.useState(`front`),h=C.useRef(``),g=c===`v8`,_=o??d;function v(e){o===void 0&&f(e),s?.(e)}C.useEffect(()=>{if(!g||o!==void 0)return;let r=nn(e,t,n);r&&r!==_&&v(r)},[g,o,e,t,n,_]),C.useEffect(()=>{g||u(n=>{let r=[...n];for(let t of e)for(let e of M)k[e.id]===t&&!r.includes(e.layer)&&r.push(e.layer);return t.length>0&&!r.includes(`skin`)&&r.push(`skin`),r.length===n.length?n:r})},[e,t,g]),C.useEffect(()=>{let n=[...e.flatMap(e=>N[e]??[]),...t];if(n.length===0)return;let r=n.join(`,`);if(h.current===r)return;h.current=r;let i=e=>n.some(t=>{let n=A.find(e=>e.id===t);if(n)return n.view===e;let r=ot[t];return!r||r.includes(e)});if(!i(p)){let e=p===`front`?`back`:`front`;i(e)&&m(e)}},[e,t,p]);let y=P.jsxs(P.Fragment,{children:[c===`v7`||c===`v8`?P.jsxs(`div`,{className:`body-map__mode`,children:[P.jsxs(`span`,{className:`body-map__mode-tag`,children:[c,` 预览`]}),P.jsx(`a`,{className:`body-map__mode-link`,href:function(){let e=new URL(window.location.href);return e.searchParams.delete(`map`),e.searchParams.delete(`calib`),`${e.pathname}${e.search}${e.hash}`}(),children:`切回 v6`})]}):null,P.jsx(`div`,{className:`body-map__ovl body-map__ovl--tl`,role:`group`,"aria-label":`解剖图层`,children:g?dt.map(e=>{let r=_===e.id,i=e.id===`skin`?n.length>0?n.length:t.length:void 0;return P.jsxs(`button`,{type:`button`,className:[`body-map__ovl-btn`,r?`is-on`:``].filter(Boolean).join(` `),"aria-pressed":r,"data-v8-layer":e.id,onClick:()=>v(e.id),children:[P.jsx(`span`,{className:`body-map__ovl-dot body-map__ovl-dot--${e.id}`}),e.label,P.jsx(`span`,{className:`body-map__ovl-count`,children:i??j.find(t=>t.id===e.id)?.count??0})]},e.id)}):j.map(e=>P.jsxs(`button`,{type:`button`,className:[`body-map__ovl-btn`,l.includes(e.id)?`is-on`:``].filter(Boolean).join(` `),"aria-pressed":l.includes(e.id),onClick:()=>function(e){u(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])}(e.id),children:[P.jsx(`span`,{className:`body-map__ovl-dot body-map__ovl-dot--${e.id}`}),e.label,P.jsx(`span`,{className:`body-map__ovl-count`,children:e.count})]},e.id))}),P.jsx(`div`,{className:`body-map__ovl body-map__ovl--tr`,role:`group`,"aria-label":`视图`,children:[`front`,`back`].map(e=>P.jsx(`button`,{type:`button`,className:[`body-map__ovl-btn`,p===e?`is-on`:``].filter(Boolean).join(` `),"aria-pressed":p===e,onClick:()=>m(e),children:e===`front`?`正面`:`背面`},e))})]}),b={view:p,layers:g?en:l,activeSiteIds:e,skinRegionIds:t,lesionSiteIds:n,hoverSite:r,onHover:i,onSelect:a};return c===`v7`?P.jsx(C.Suspense,{fallback:P.jsx(`div`,{className:`bm7 bm7--loading`,"aria-hidden":`true`}),children:P.jsx(ar,{...b,children:y})}):c===`v8`?P.jsx(C.Suspense,{fallback:P.jsx(`div`,{className:`body-map body-map--v8`,children:P.jsx(`div`,{className:`bm8 bm8--loading`,"aria-hidden":`true`})}),children:P.jsx(Z,{...b,activeLayer:_,children:y})}):P.jsx(ct,{...b,children:y})}var Q=s({BodySitesPage:()=>$}),sr=50,cr={encounter:`就诊`,report:`报告`,course:`疗程开始`};function $(){let{activePatient:t}=n(),i=t?.id,s=ee(),[u,f]=c(),[h,v]=C.useState(null),S=o(()=>i?l(i):Promise.resolve([]),[i],[]),te=o(()=>i?e(i):Promise.resolve([]),[i],[]),re=o(()=>i?de(i):Promise.resolve([]),[i],[]),tt=o(()=>i?ue(i):Promise.resolve([]),[i],[]),w=(S??[]).map(e=>e.id).join(`,`),rt=o(()=>w?nt(w.split(`,`)):Promise.resolve([]),[w],[]),T=S??[],[E]=C.useState(()=>rr()),D=E===`v8`,O=u.get(`site`)??``,it=(u.get(`sites`)??``).split(`,`).map(e=>e.trim()).filter(Boolean),N=(u.get(`skin`)??``).split(`,`).map(e=>e.trim()).filter(e=>A.some(t=>t.id===e)),at=T.length>0?T.map(e=>e.primaryBodySiteId).find(e=>s.some(t=>t.id===e))??``:``,ot=[`surface`,`facial`,`organs`,`skeleton`,`skin`],F=u.get(`layer`),I=it.length>0?it:O?[O]:[],L=(u.get(`lesion`)??``).split(`,`).map(e=>e.trim()).filter(e=>e.startsWith(`site:`)),st=a(N),R=L.length>0?L:st,ct=nn(I,N,L),z=F&&ot.includes(F)?F:ct??`surface`,lt=e=>{let t=rn.filter(t=>t.siteId===e&&N.includes(t.id)).map(e=>e.name);return t.length>0?`（${[...new Set(t)].join(` / `)}）`:``},ut=D?z===`skin`?R[0]??``:M.filter(e=>e.layer===z).map(e=>k[e.id]).filter(Boolean)[0]??``:``,B=D?ut:k[M[0]?.id??``]??`site:crown`,V=D&&F?I.filter(e=>function(e,t){return e?t===`skin`?R.includes(e)||rn.some(t=>t.siteId===e):tn[e]===t:!1}(e,z)):I,H=V.length>0?V:D?B?[B]:[]:[O||at||B],U=H[0]??B,dt=s.find(e=>e.id===U)?.displayName??M.find(e=>k[e.id]===U)?.name??(D&&z===`skin`?`皮肤病灶`:`选择部位`),en=N,an=new Set(x(U,s)),W=T.filter(e=>an.has(e.primaryBodySiteId)),on=W.map(e=>e.id).join(`,`),G=new Set(on?on.split(`,`):[]),K=g({problemIds:G,encounters:te??[],reports:re??[],courses:tt??[]}),sn=K.map(e=>e.key).join(`|`),cn=K.filter(e=>e.type===`encounter`).map(e=>e.refId),q=K.filter(e=>e.type===`report`).map(e=>e.refId),ln=`${cn.join(`,`)}|${q.join(`,`)}`,J=o(()=>y(`encounter`,cn),[ln],[]),un=o(()=>y(`report`,q),[ln],[]),dn=[...J??[],...un??[]].filter(e=>e.kind===`photo`).sort((e,t)=>t.createdAt-e.createdAt),[er,tr]=C.useState(null),[Y,nr]=C.useState([]);C.useEffect(()=>{let e=le(K,null,sr);nr(e.items),tr(e.nextCursor)},[sn]);let X=K.length-Y.length,ir=(tt??[]).filter(e=>e.problemId&&G.has(e.problemId)&&(e.status===`ongoing`||e.status===`asNeeded`)),ar=ie(te??[],G),Z=_(rt??[],G,T);function Q(e,t){let n=t?A.find(e=>e.id===t):void 0;f(n?D?{sites:e,skin:n.id,layer:`skin`}:{sites:e,skin:n.id}:D?{site:e,layer:z}:{site:e})}let $=U||B||`site:crown`;return P.jsxs(`div`,{className:`page page--sites`,children:[P.jsx(se,{title:`部位视图`,subtitle:`按部位找记录：进行中疗程置顶，关联问题独立成块，不混主时间轴。`,actions:P.jsx(p,{className:`btn btn--primary btn--sm`,to:`/problems/new?site=${$}`,children:`＋ 新建问题`})}),P.jsxs(`div`,{className:`site-layout`,children:[P.jsx(or,{activeSiteIds:H,skinRegionIds:en,lesionSiteIds:D?R:[],hoverSite:h,onHover:v,onSelect:Q,activeLayer:D?z:void 0,onActiveLayerChange:D?function(e){f({layer:e})}:void 0}),P.jsxs(`aside`,{className:`site-rail`,"aria-label":`部位目录与详情`,children:[P.jsx(`div`,{className:`v5-dir`,children:P.jsx(`div`,{className:`v5-dir__groups`,children:D&&z===`skin`?P.jsxs(`section`,{className:`v5-dir__group`,children:[P.jsxs(`h3`,{className:`v5-dir__title`,children:[`病灶`,P.jsx(`span`,{className:`v5-dir__count`,children:R.length})]}),R.length>0?P.jsx(`ul`,{className:`v5-dir__list`,children:R.map((e,t)=>{let n=s.find(t=>t.id===e)?.displayName??M.find(t=>k[t.id]===e)?.name??e,r=H.includes(e);return P.jsx(`li`,{children:P.jsxs(`button`,{type:`button`,className:[`v5-dir__item`,r?`v5-dir__item--active`:``].filter(Boolean).join(` `),"aria-pressed":r,onClick:()=>function(e){f({site:e,layer:`skin`,lesion:R.join(`,`)})}(e),onPointerEnter:()=>v(e),onPointerLeave:()=>v(null),children:[P.jsx(`span`,{className:`v5-dir__code`,children:t+1}),P.jsxs(`span`,{className:`v5-dir__name`,children:[n,lt(e)]})]})},e)})}):P.jsx(`p`,{className:`card__empty`,children:`当前患者还没有皮肤病灶点。`})]}):j.filter(e=>!D||e.id===z).map(e=>{let t=M.filter(t=>t.layer===e.id);return P.jsxs(`section`,{className:`v5-dir__group`,children:[P.jsxs(`h3`,{className:`v5-dir__title`,children:[e.label,P.jsx(`span`,{className:`v5-dir__count`,children:t.length})]}),P.jsx(`ul`,{className:`v5-dir__list`,children:t.map(e=>{let t=k[e.id],n=t?function(e){let t=new Set(x(e,s));return T.filter(e=>t.has(e.primaryBodySiteId)).length}(t):0,r=!!t&&H.includes(t);return P.jsx(`li`,{children:P.jsxs(`button`,{type:`button`,className:[`v5-dir__item`,r?`v5-dir__item--active`:``].filter(Boolean).join(` `),"aria-pressed":r,onClick:()=>t&&Q(t,e.id),onPointerEnter:()=>t&&v(t),onPointerLeave:()=>v(null),children:[P.jsx(`span`,{className:`v5-dir__code`,children:e.code}),P.jsx(`span`,{className:`v5-dir__name`,children:e.name}),n>0?P.jsx(`span`,{className:`v5-dir__badge`,children:n}):null]})},e.id)})})]},e.id)})})}),P.jsxs(`div`,{className:`site-detail`,children:[P.jsx(`h2`,{className:`site-panel__title`,children:dt}),P.jsxs(`p`,{className:`site-panel__meta`,children:[W.length,` 个问题 · `,K.length,` 条记录`]}),W.length>0?P.jsx(`div`,{className:`problem-chips`,children:W.map(e=>P.jsxs(p,{className:`problem-chip`,to:`/problems/${e.id}`,children:[P.jsx(`span`,{children:e.name}),P.jsx(ne,{tone:e.status===`resolved`?`neutral`:`ok`,children:d[e.status]})]},e.id))}):P.jsx(`p`,{className:`card__empty`,children:`还没有问题，先建一个问题再挂到就诊或报告上。`}),P.jsx(p,{className:`btn btn--primary btn--sm`,to:`/problems/new?site=${$}`,children:`＋ 新建问题`})]})]}),P.jsx(`section`,{className:`site-records`,"aria-label":`该部位的记录`,children:W.length===0?P.jsx(oe,{title:`${dt}还没有记录`,description:`先建一个问题并挂到就诊/报告上，这里就会出现时间轴。`,action:P.jsxs(`div`,{className:`empty__actions`,children:[P.jsx(p,{className:`btn btn--primary`,to:`/problems/new?site=${$}`,children:`新建问题`}),P.jsx(p,{className:`btn btn--secondary`,to:`/encounters/new`,children:`新建就诊`}),P.jsx(p,{className:`btn btn--secondary`,to:`/reports/new`,children:`归档报告`})]})}):P.jsxs(P.Fragment,{children:[ir.length>0?P.jsxs(ae,{accent:!0,className:`pinned-courses`,children:[P.jsx(`p`,{className:`card__eyebrow`,children:`进行中疗程 · 置顶`}),P.jsx(`ul`,{className:`pinned-list`,children:ir.map(e=>P.jsxs(`li`,{className:`pinned-list__item`,children:[P.jsx(p,{className:`pinned-list__title`,to:`/courses/${e.id}`,children:e.drug.displayText}),P.jsx(`span`,{className:`pinned-list__meta`,children:r(e.startDate,e.expectedEndDate)}),P.jsx(`span`,{className:`pinned-list__freq`,children:ce(e)})]},e.id))})]}):null,Z.length>0?P.jsxs(ae,{className:`related-block`,children:[P.jsxs(`div`,{className:`card__head`,children:[P.jsx(`h3`,{className:`card__title`,children:`关联问题`}),P.jsx(`span`,{className:`card__count`,children:Z.length})]}),P.jsx(`p`,{className:`card__hint`,children:`独立入口，不混进下方时间轴；两侧双向可见。`}),P.jsx(`ul`,{className:`related-list`,children:Z.map(e=>P.jsxs(`li`,{className:`related-list__item`,children:[P.jsxs(`div`,{children:[P.jsx(p,{className:`related-list__title`,to:`/problems/${e.other.id}`,children:e.other.name}),P.jsxs(`p`,{className:`related-list__meta`,children:[s.find(t=>t.id===e.other.primaryBodySiteId)?.displayName??`部位未识别`,` `,`· `,b[e.link.relationType]]}),e.link.note?P.jsx(`p`,{className:`related-list__note`,children:e.link.note}):null]}),P.jsx(p,{className:`btn btn--ghost btn--sm`,to:`/body-sites?site=${e.other.primaryBodySiteId}`,children:`进入部位`})]},e.link.id))})]}):null,P.jsxs(`section`,{className:`section`,children:[P.jsxs(`div`,{className:`section__head`,children:[P.jsx(`h2`,{className:`section__title`,children:`主时间轴`}),P.jsx(`span`,{className:`section__hint`,children:`就诊 / 报告 / 疗程起点混排，倒序`})]}),K.length===0?P.jsx(`p`,{className:`card__empty`,children:`问题已建立，但还没有记录挂上来。编辑就诊或报告时选中它即可。`}):P.jsxs(P.Fragment,{children:[P.jsx(`ol`,{className:`timeline`,children:Y.map(e=>P.jsxs(`li`,{className:`timeline__item`,children:[P.jsx(`span`,{className:`timeline__dot`,"aria-hidden":`true`}),P.jsx(`time`,{className:`timeline__date`,dateTime:e.date,children:m(e.date)}),P.jsxs(p,{className:`timeline__card`,to:function(e,t){return e===`encounter`?`/encounters/${t}`:e===`report`?`/reports/${t}`:`/courses/${t}`}(e.type,e.refId),children:[P.jsxs(`span`,{className:`timeline__head`,children:[P.jsx(ne,{tone:e.type===`course`?`ok`:`neutral`,children:cr[e.type]}),P.jsx(`span`,{className:`timeline__title`,children:e.title})]}),P.jsx(`span`,{className:`timeline__subtitle`,children:e.subtitle})]})]},e.key))}),P.jsxs(`div`,{className:`timeline__foot`,children:[P.jsxs(`span`,{className:`timeline__count`,children:[`已显示 `,Y.length,` / `,K.length,` 条`]}),X>0?P.jsxs(`button`,{type:`button`,className:`btn btn--secondary btn--sm`,onClick:function(){let e=le(K,er,sr);nr(t=>[...t,...e.items]),tr(e.nextCursor)},children:[`加载更多（剩余 `,X,`）`]}):null]})]})]}),dn.length>0?P.jsxs(`section`,{className:`section`,children:[P.jsxs(`div`,{className:`section__head`,children:[P.jsx(`h2`,{className:`section__title`,children:`部位照片`}),P.jsx(`span`,{className:`section__hint`,children:`挂在本部位就诊 / 报告上的照片`})]}),P.jsx(et,{items:dn})]}):null,ar.length>0?P.jsxs(ae,{children:[P.jsxs(`div`,{className:`card__head`,children:[P.jsx(`h3`,{className:`card__title`,children:`诊治医生`}),P.jsx(`span`,{className:`card__hint`,children:`按该部位就诊次数 · 不排职称`})]}),P.jsx(`ul`,{className:`doctor-stats`,children:ar.map(e=>P.jsxs(`li`,{className:`doctor-stats__item`,children:[P.jsx(`span`,{children:e.name}),P.jsxs(`span`,{children:[`×`,e.count,` · 最近 `,m(e.lastDate)]})]},e.name))})]}):null,P.jsxs(`p`,{className:`page-note`,children:[`共 `,K.length,` 条记录；关联问题的记录不会出现在这里。`]})]})})]})]})}export{T as C,rt as S,er as _,X as a,ot as b,U as c,G as d,V as f,tr as g,cn as h,an as i,on as l,ln as m,or as n,nr as o,H as p,ir as r,Y as s,Q as t,W as u,M as v,w,A as x,k as y};
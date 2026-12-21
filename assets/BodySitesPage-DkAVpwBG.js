const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/V7Map-C-GE5uKD.js","assets/index-CH15WHql.js","assets/index-C4yjTKAG.css"])))=>i.map(i=>d[i]);
import{$t as e,An as t,At as n,Bn as r,Gn as i,Ht as a,Kn as o,L as s,Ln as c,M as l,Mn as u,Nn as d,Ot as f,Q as p,Qt as m,Un as h,Vt as g,Wn as _,Z as v,at as y,ct as ee,dt as b,et as x,g as S,st as te,zn as C}from"./index-CH15WHql.js";import{t as w}from"./Card-FNTA2ijg.js";import{t as ne}from"./EmptyState-BslzHCuK.js";import{t as re}from"./PageHeader-B7Tm4CEg.js";import{r as ie}from"./phases-DoqXmzdN.js";import{t as ae}from"./pagination-Bti4u3YP.js";import{a as oe}from"./courses-CimtLz2i.js";import{i as se}from"./reports-DFvDFDaW.js";import{n as ce}from"./attachments-BbWjZNqI.js";var T=o(_(),1);function E(e){let t=new Map;for(let n of e)t.set(n.id,n);return[...t.values()].sort((e,t)=>e.createdAt-t.createdAt)}async function D(e){let[n,r]=await Promise.all([t.problemLinks.where(`[fromProblemId+deletedAt]`).equals([e,0]).toArray(),t.problemLinks.where(`[toProblemId+deletedAt]`).equals([e,0]).toArray()]);return E([...n,...r])}async function le(e){if(e.length===0)return[];let n=new Set(e);return(await t.problemLinks.filter(e=>e.deletedAt===0).toArray()).filter(e=>n.has(e.fromProblemId)||n.has(e.toProblemId))}async function O(e){let n=await t.problemLinks.filter(t=>t.deletedAt===0&&(t.fromProblemId===e.fromProblemId&&t.toProblemId===e.toProblemId||t.fromProblemId===e.toProblemId&&t.toProblemId===e.fromProblemId)).first();return n?v(`problemLinks`,{...n,relationType:e.relationType,note:e.note}):v(`problemLinks`,{...p(),fromProblemId:e.fromProblemId,toProblemId:e.toProblemId,relationType:e.relationType,note:e.note})}async function k(e){await x(`problemLinks`,e)}var A=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1430" class="body-map on-surface on-skin on-facial on-organs" data-view="front" role="group" aria-labelledby="bmTitle bmDesc">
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
.body-map .skin{fill:url(#gSkin);stroke:#B9AEA3;stroke-width:1.15;stroke-opacity:.92;stroke-linejoin:round}
.body-map .anatomy{fill:none;stroke:#C0B4A8;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-opacity:.7}
.body-map .anatomy--fill{fill:#EAD7CC;stroke:none}
.body-map .shade{pointer-events:none}
.body-map .scanline{fill:none;stroke:#B6A99D;stroke-width:.95;stroke-opacity:.34;stroke-linecap:round;pointer-events:none}
.body-map .skin-detail{pointer-events:none}
.body-map .skin-detail path,.body-map .skin-detail ellipse,.body-map .skin-detail circle{fill:none;stroke:#B3A599;stroke-opacity:.58;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.body-map .skin-detail .soft{fill:#DED3C8;stroke:none;opacity:.45}
.body-map .skin-detail .finger{fill:url(#gSkin);stroke:#B9AEA3;stroke-width:1.15;stroke-opacity:.92}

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
.body-map .face-deco{fill:none;stroke:#AA9C8E;stroke-width:1.05;stroke-opacity:.55;stroke-linecap:round}
.body-map .face-deco circle{fill:#958779;stroke:none;opacity:.48}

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
    <stop offset="0" stop-color="#FFFEFC"/><stop offset=".55" stop-color="#F4EFE9"/>
    <stop offset="1" stop-color="#E2D9CF"/></radialGradient>
  <linearGradient id="gShadeH" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fff" stop-opacity=".85"/>
    <stop offset=".42" stop-color="#fff" stop-opacity="0"/>
    <stop offset="1" stop-color="#B7A799" stop-opacity=".18"/></linearGradient>
  <linearGradient id="gShadeV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".55"/>
    <stop offset=".3" stop-color="#fff" stop-opacity="0"/>
    <stop offset=".86" stop-color="#9FB6CE" stop-opacity="0"/>
    <stop offset="1" stop-color="#B7A799" stop-opacity=".22"/></linearGradient>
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
  <clipPath id="clipBody"><path d="M473,348C475.1,348.4 479.5,349.9 482,351C484.5,352.1 488.6,354.3 491,356C493.4,357.7 496.9,360.8 499,363C501.1,365.2 504.3,369.2 506,372C507.7,374.8 510,379.6 511,383C512,386.4 512.6,392.2 513,396C513.4,399.8 514,406.1 514,410C514,413.9 513.6,420.2 513,424C512.4,427.8 511,433.5 510,437C509,440.5 507.3,445.9 506,449C504.7,452.1 502.4,456.5 501,459C499.6,461.5 497.7,464.8 496,467C494.3,469.2 491,473 489,475C487,477 484,479.6 482,481C480,482.4 476.7,484.2 475,485C473.3,485.8 470.7,486.7 470,487C469.3,487.3 470.7,487.3 470,487C469.3,486.7 466.7,485.8 465,485C463.3,484.2 460,482.4 458,481C456,479.6 453,477 451,475C449,473 445.7,469.2 444,467C442.3,464.8 440.4,461.5 439,459C437.6,456.5 435.3,452.1 434,449C432.7,445.9 431,440.5 430,437C429,433.5 427.6,427.8 427,424C426.4,420.2 426,413.9 426,410C426,406.1 426.6,399.8 427,396C427.4,392.2 428,386.4 429,383C430,379.6 432.3,374.8 434,372C435.7,369.2 438.9,365.2 441,363C443.1,360.8 446.6,357.7 449,356C451.4,354.3 455.5,352.1 458,351C460.5,349.9 464.9,348.4 467,348C469.1,347.6 470.9,347.6 473,348Z"/><path d="M498,528C508.6,529.4 511.3,535.2 518,538C524.7,540.8 539.8,545.5 546,548C552.2,550.5 559.3,552.9 562,556C564.7,559.1 565,565 565,570C565,575 563.1,585.3 562,592C560.9,598.7 558.7,609.6 557,618C555.3,626.4 551.8,641.9 550,652C548.2,662.1 545.5,681 544,690C542.5,699 540.1,709.3 539,716C537.9,722.7 535.7,731.6 536,738C536.3,744.4 539,755.3 541,762C543,768.7 548,779.6 550,786C552,792.4 554.4,802.4 555,808C555.6,813.6 555.3,820.7 554,826C552.7,831.3 548.8,841 546,846C543.2,851 537.6,858.1 534,862C530.4,865.9 536,872.3 520,874C504,875.7 436,875.7 420,874C404,872.3 409.6,865.9 406,862C402.4,858.1 396.8,851 394,846C391.2,841 387.3,831.3 386,826C384.7,820.7 384.4,813.6 385,808C385.6,802.4 388,792.4 390,786C392,779.6 397,768.7 399,762C401,755.3 403.7,744.4 404,738C404.3,731.6 402.1,722.7 401,716C399.9,709.3 397.5,699 396,690C394.5,681 391.8,662.1 390,652C388.2,641.9 384.7,626.4 383,618C381.3,609.6 379.1,598.7 378,592C376.9,585.3 375,575 375,570C375,565 375.3,559.1 378,556C380.7,552.9 387.8,550.5 394,548C400.2,545.5 415.3,540.8 422,538C428.7,535.2 431.4,529.4 442,528C452.6,526.6 487.4,526.6 498,528Z"/><path d="M430.9,849.1C421.4,848.8 400.8,864.3 396,876.9C391.3,889.5 396.5,920.6 397,939.1C397.6,957.5 399.6,992.2 400,1008.7C400.5,1025.2 400,1041.3 400,1056.8C400,1072.3 399.6,1099.5 400,1119.4C400.4,1139.4 402.4,1180.5 403,1199.6C403.6,1218.6 403.9,1242.4 404,1255.6C404.1,1268.8 402.5,1287 404,1293.7C405.5,1300.4 411.7,1303.3 414.8,1303.3C417.8,1303.4 424.1,1300.9 426,1294.3C427.8,1287.7 427,1269.5 428,1256.4C429,1243.2 431.3,1219.5 433,1200.4C434.7,1181.4 438.5,1140.3 440,1120.6C441.5,1100.8 442.3,1074.5 444,1059.2C445.6,1043.9 449.9,1027.9 452,1011.3C454.1,994.8 457.3,959.5 459,940.9C460.7,922.4 467.9,892 464,879.1C460.1,866.2 440.4,849.4 430.9,849.1Z"/><path d="M509.1,849.1C499.6,849.4 479.9,866.2 476,879.1C472.1,892 479.3,922.4 481,940.9C482.7,959.5 485.9,994.8 488,1011.3C490.1,1027.9 494.4,1043.9 496,1059.2C497.7,1074.5 498.5,1100.8 500,1120.6C501.5,1140.3 505.3,1181.4 507,1200.4C508.7,1219.5 511,1243.2 512,1256.4C513,1269.5 512.2,1287.7 514,1294.3C515.9,1300.9 522.2,1303.4 525.2,1303.3C528.3,1303.3 534.5,1300.4 536,1293.7C537.5,1287 535.9,1268.8 536,1255.6C536.1,1242.4 536.4,1218.6 537,1199.6C537.6,1180.5 539.6,1139.4 540,1119.4C540.4,1099.5 540,1072.3 540,1056.8C540,1041.3 539.5,1025.2 540,1008.7C540.4,992.2 542.4,957.5 543,939.1C543.5,920.6 548.7,889.5 544,876.9C539.2,864.3 518.6,848.8 509.1,849.1Z"/><path d="M375.5,559.1C367.9,558.6 350.9,568.7 347.1,580.3C343.2,591.8 349,624.6 348.1,641.5C347.3,658.4 343.4,684.3 341.3,700.8C339.2,717.4 334.9,743.2 333.2,759.7C331.4,776.2 329.3,802.3 329,818.8C328.7,835.3 331.4,864.3 331,877.6C330.6,890.8 327.1,903.4 326,913.4C324.9,923.4 321.4,942.3 323,949.2C324.6,956.1 333.1,962.5 337.3,962.7C341.5,963 350.6,957.6 353,950.8C355.3,944.1 354.3,924.7 354,914.6C353.7,904.4 350.3,891.5 351,878.4C351.7,865.3 356.7,837.1 359,821.2C361.2,805.2 364.1,780.3 366.8,764.3C369.6,748.4 375.2,723.7 378.7,707.2C382.2,690.7 388.7,663.8 391.9,646.5C395,629.2 403.2,596 400.9,583.7C398.7,571.5 383,559.6 375.5,559.1Z"/><path d="M564.5,559.1C557,559.6 541.3,571.5 539.1,583.7C536.8,596 545,629.2 548.1,646.5C551.3,663.8 557.8,690.7 561.3,707.2C564.8,723.7 570.4,748.4 573.2,764.3C575.9,780.3 578.8,805.2 581,821.2C583.3,837.1 588.3,865.3 589,878.4C589.7,891.5 586.3,904.4 586,914.6C585.7,924.7 584.7,944.1 587,950.8C589.4,957.6 598.5,963 602.7,962.7C606.9,962.5 615.4,956.1 617,949.2C618.6,942.3 615.1,923.4 614,913.4C612.9,903.4 609.4,890.8 609,877.6C608.6,864.3 611.3,835.3 611,818.8C610.7,802.3 608.6,776.2 606.8,759.7C605.1,743.2 600.8,717.4 598.7,700.8C596.6,684.3 592.7,658.4 591.9,641.5C591,624.6 596.8,591.8 592.9,580.3C589.1,568.7 572.1,558.6 564.5,559.1Z"/><path d="M398,1298C392,1301.6 391.3,1318.4 391,1324C390.7,1329.6 390.5,1335.8 396,1338C401.5,1340.2 423,1340.8 430,1340C437,1339.2 443.2,1336.5 446,1332C448.8,1327.5 451.7,1312.8 450,1308C448.3,1303.2 441.3,1299.4 434,1298C426.7,1296.6 404,1294.4 398,1298Z"/><path d="M542,1298C548,1301.6 548.7,1318.4 549,1324C549.3,1329.6 549.5,1335.8 544,1338C538.5,1340.2 517,1340.8 510,1340C503,1339.2 496.8,1336.5 494,1332C491.2,1327.5 488.3,1312.8 490,1308C491.7,1303.2 498.7,1299.4 506,1298C513.3,1296.6 536,1294.4 542,1298Z"/></clipPath>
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
<g class="body-glow" filter="url(#blurSm)" stroke="#DCEBF9" stroke-width="12" fill="#F3F9FE"><path d="M473,348C475.1,348.4 479.5,349.9 482,351C484.5,352.1 488.6,354.3 491,356C493.4,357.7 496.9,360.8 499,363C501.1,365.2 504.3,369.2 506,372C507.7,374.8 510,379.6 511,383C512,386.4 512.6,392.2 513,396C513.4,399.8 514,406.1 514,410C514,413.9 513.6,420.2 513,424C512.4,427.8 511,433.5 510,437C509,440.5 507.3,445.9 506,449C504.7,452.1 502.4,456.5 501,459C499.6,461.5 497.7,464.8 496,467C494.3,469.2 491,473 489,475C487,477 484,479.6 482,481C480,482.4 476.7,484.2 475,485C473.3,485.8 470.7,486.7 470,487C469.3,487.3 470.7,487.3 470,487C469.3,486.7 466.7,485.8 465,485C463.3,484.2 460,482.4 458,481C456,479.6 453,477 451,475C449,473 445.7,469.2 444,467C442.3,464.8 440.4,461.5 439,459C437.6,456.5 435.3,452.1 434,449C432.7,445.9 431,440.5 430,437C429,433.5 427.6,427.8 427,424C426.4,420.2 426,413.9 426,410C426,406.1 426.6,399.8 427,396C427.4,392.2 428,386.4 429,383C430,379.6 432.3,374.8 434,372C435.7,369.2 438.9,365.2 441,363C443.1,360.8 446.6,357.7 449,356C451.4,354.3 455.5,352.1 458,351C460.5,349.9 464.9,348.4 467,348C469.1,347.6 470.9,347.6 473,348Z"/><path d="M498,528C508.6,529.4 511.3,535.2 518,538C524.7,540.8 539.8,545.5 546,548C552.2,550.5 559.3,552.9 562,556C564.7,559.1 565,565 565,570C565,575 563.1,585.3 562,592C560.9,598.7 558.7,609.6 557,618C555.3,626.4 551.8,641.9 550,652C548.2,662.1 545.5,681 544,690C542.5,699 540.1,709.3 539,716C537.9,722.7 535.7,731.6 536,738C536.3,744.4 539,755.3 541,762C543,768.7 548,779.6 550,786C552,792.4 554.4,802.4 555,808C555.6,813.6 555.3,820.7 554,826C552.7,831.3 548.8,841 546,846C543.2,851 537.6,858.1 534,862C530.4,865.9 536,872.3 520,874C504,875.7 436,875.7 420,874C404,872.3 409.6,865.9 406,862C402.4,858.1 396.8,851 394,846C391.2,841 387.3,831.3 386,826C384.7,820.7 384.4,813.6 385,808C385.6,802.4 388,792.4 390,786C392,779.6 397,768.7 399,762C401,755.3 403.7,744.4 404,738C404.3,731.6 402.1,722.7 401,716C399.9,709.3 397.5,699 396,690C394.5,681 391.8,662.1 390,652C388.2,641.9 384.7,626.4 383,618C381.3,609.6 379.1,598.7 378,592C376.9,585.3 375,575 375,570C375,565 375.3,559.1 378,556C380.7,552.9 387.8,550.5 394,548C400.2,545.5 415.3,540.8 422,538C428.7,535.2 431.4,529.4 442,528C452.6,526.6 487.4,526.6 498,528Z"/><path d="M430.9,849.1C421.4,848.8 400.8,864.3 396,876.9C391.3,889.5 396.5,920.6 397,939.1C397.6,957.5 399.6,992.2 400,1008.7C400.5,1025.2 400,1041.3 400,1056.8C400,1072.3 399.6,1099.5 400,1119.4C400.4,1139.4 402.4,1180.5 403,1199.6C403.6,1218.6 403.9,1242.4 404,1255.6C404.1,1268.8 402.5,1287 404,1293.7C405.5,1300.4 411.7,1303.3 414.8,1303.3C417.8,1303.4 424.1,1300.9 426,1294.3C427.8,1287.7 427,1269.5 428,1256.4C429,1243.2 431.3,1219.5 433,1200.4C434.7,1181.4 438.5,1140.3 440,1120.6C441.5,1100.8 442.3,1074.5 444,1059.2C445.6,1043.9 449.9,1027.9 452,1011.3C454.1,994.8 457.3,959.5 459,940.9C460.7,922.4 467.9,892 464,879.1C460.1,866.2 440.4,849.4 430.9,849.1Z"/><path d="M509.1,849.1C499.6,849.4 479.9,866.2 476,879.1C472.1,892 479.3,922.4 481,940.9C482.7,959.5 485.9,994.8 488,1011.3C490.1,1027.9 494.4,1043.9 496,1059.2C497.7,1074.5 498.5,1100.8 500,1120.6C501.5,1140.3 505.3,1181.4 507,1200.4C508.7,1219.5 511,1243.2 512,1256.4C513,1269.5 512.2,1287.7 514,1294.3C515.9,1300.9 522.2,1303.4 525.2,1303.3C528.3,1303.3 534.5,1300.4 536,1293.7C537.5,1287 535.9,1268.8 536,1255.6C536.1,1242.4 536.4,1218.6 537,1199.6C537.6,1180.5 539.6,1139.4 540,1119.4C540.4,1099.5 540,1072.3 540,1056.8C540,1041.3 539.5,1025.2 540,1008.7C540.4,992.2 542.4,957.5 543,939.1C543.5,920.6 548.7,889.5 544,876.9C539.2,864.3 518.6,848.8 509.1,849.1Z"/><path d="M375.5,559.1C367.9,558.6 350.9,568.7 347.1,580.3C343.2,591.8 349,624.6 348.1,641.5C347.3,658.4 343.4,684.3 341.3,700.8C339.2,717.4 334.9,743.2 333.2,759.7C331.4,776.2 329.3,802.3 329,818.8C328.7,835.3 331.4,864.3 331,877.6C330.6,890.8 327.1,903.4 326,913.4C324.9,923.4 321.4,942.3 323,949.2C324.6,956.1 333.1,962.5 337.3,962.7C341.5,963 350.6,957.6 353,950.8C355.3,944.1 354.3,924.7 354,914.6C353.7,904.4 350.3,891.5 351,878.4C351.7,865.3 356.7,837.1 359,821.2C361.2,805.2 364.1,780.3 366.8,764.3C369.6,748.4 375.2,723.7 378.7,707.2C382.2,690.7 388.7,663.8 391.9,646.5C395,629.2 403.2,596 400.9,583.7C398.7,571.5 383,559.6 375.5,559.1Z"/><path d="M564.5,559.1C557,559.6 541.3,571.5 539.1,583.7C536.8,596 545,629.2 548.1,646.5C551.3,663.8 557.8,690.7 561.3,707.2C564.8,723.7 570.4,748.4 573.2,764.3C575.9,780.3 578.8,805.2 581,821.2C583.3,837.1 588.3,865.3 589,878.4C589.7,891.5 586.3,904.4 586,914.6C585.7,924.7 584.7,944.1 587,950.8C589.4,957.6 598.5,963 602.7,962.7C606.9,962.5 615.4,956.1 617,949.2C618.6,942.3 615.1,923.4 614,913.4C612.9,903.4 609.4,890.8 609,877.6C608.6,864.3 611.3,835.3 611,818.8C610.7,802.3 608.6,776.2 606.8,759.7C605.1,743.2 600.8,717.4 598.7,700.8C596.6,684.3 592.7,658.4 591.9,641.5C591,624.6 596.8,591.8 592.9,580.3C589.1,568.7 572.1,558.6 564.5,559.1Z"/><path d="M398,1298C392,1301.6 391.3,1318.4 391,1324C390.7,1329.6 390.5,1335.8 396,1338C401.5,1340.2 423,1340.8 430,1340C437,1339.2 443.2,1336.5 446,1332C448.8,1327.5 451.7,1312.8 450,1308C448.3,1303.2 441.3,1299.4 434,1298C426.7,1296.6 404,1294.4 398,1298Z"/><path d="M542,1298C548,1301.6 548.7,1318.4 549,1324C549.3,1329.6 549.5,1335.8 544,1338C538.5,1340.2 517,1340.8 510,1340C503,1339.2 496.8,1336.5 494,1332C491.2,1327.5 488.3,1312.8 490,1308C491.7,1303.2 498.7,1299.4 506,1298C513.3,1296.6 536,1294.4 542,1298Z"/></g>
<g class="skin-layer">
<path class="skin" d="M473,348C475.1,348.4 479.5,349.9 482,351C484.5,352.1 488.6,354.3 491,356C493.4,357.7 496.9,360.8 499,363C501.1,365.2 504.3,369.2 506,372C507.7,374.8 510,379.6 511,383C512,386.4 512.6,392.2 513,396C513.4,399.8 514,406.1 514,410C514,413.9 513.6,420.2 513,424C512.4,427.8 511,433.5 510,437C509,440.5 507.3,445.9 506,449C504.7,452.1 502.4,456.5 501,459C499.6,461.5 497.7,464.8 496,467C494.3,469.2 491,473 489,475C487,477 484,479.6 482,481C480,482.4 476.7,484.2 475,485C473.3,485.8 470.7,486.7 470,487C469.3,487.3 470.7,487.3 470,487C469.3,486.7 466.7,485.8 465,485C463.3,484.2 460,482.4 458,481C456,479.6 453,477 451,475C449,473 445.7,469.2 444,467C442.3,464.8 440.4,461.5 439,459C437.6,456.5 435.3,452.1 434,449C432.7,445.9 431,440.5 430,437C429,433.5 427.6,427.8 427,424C426.4,420.2 426,413.9 426,410C426,406.1 426.6,399.8 427,396C427.4,392.2 428,386.4 429,383C430,379.6 432.3,374.8 434,372C435.7,369.2 438.9,365.2 441,363C443.1,360.8 446.6,357.7 449,356C451.4,354.3 455.5,352.1 458,351C460.5,349.9 464.9,348.4 467,348C469.1,347.6 470.9,347.6 473,348Z"/>
<ellipse class="skin" cx="427" cy="412" rx="3.6" ry="8.6"/>
<ellipse class="skin" cx="513" cy="412" rx="3.6" ry="8.6"/>
<path class="anatomy" d="M444,452 C452,474 486,476 496,452"/>
<path class="skin" d="M455,476 L485,476 L489,536 L451,536 Z"/>
<path class="anatomy" d="M452,398 C458,393 466,392 471,396 M489,396 C494,392 502,393 507,398"/>
<path class="anatomy" d="M462,412 C464,408 476,408 478,412"/>
<path class="anatomy" d="M456,452 C464,449 476,449 484,452"/>

<g class="sil-limb"><path class="skin" d="M430.9,849.1C421.4,848.8 400.8,864.3 396,876.9C391.3,889.5 396.5,920.6 397,939.1C397.6,957.5 399.6,992.2 400,1008.7C400.5,1025.2 400,1041.3 400,1056.8C400,1072.3 399.6,1099.5 400,1119.4C400.4,1139.4 402.4,1180.5 403,1199.6C403.6,1218.6 403.9,1242.4 404,1255.6C404.1,1268.8 402.5,1287 404,1293.7C405.5,1300.4 411.7,1303.3 414.8,1303.3C417.8,1303.4 424.1,1300.9 426,1294.3C427.8,1287.7 427,1269.5 428,1256.4C429,1243.2 431.3,1219.5 433,1200.4C434.7,1181.4 438.5,1140.3 440,1120.6C441.5,1100.8 442.3,1074.5 444,1059.2C445.6,1043.9 449.9,1027.9 452,1011.3C454.1,994.8 457.3,959.5 459,940.9C460.7,922.4 467.9,892 464,879.1C460.1,866.2 440.4,849.4 430.9,849.1Z"/><path class="skin" d="M509.1,849.1C499.6,849.4 479.9,866.2 476,879.1C472.1,892 479.3,922.4 481,940.9C482.7,959.5 485.9,994.8 488,1011.3C490.1,1027.9 494.4,1043.9 496,1059.2C497.7,1074.5 498.5,1100.8 500,1120.6C501.5,1140.3 505.3,1181.4 507,1200.4C508.7,1219.5 511,1243.2 512,1256.4C513,1269.5 512.2,1287.7 514,1294.3C515.9,1300.9 522.2,1303.4 525.2,1303.3C528.3,1303.3 534.5,1300.4 536,1293.7C537.5,1287 535.9,1268.8 536,1255.6C536.1,1242.4 536.4,1218.6 537,1199.6C537.6,1180.5 539.6,1139.4 540,1119.4C540.4,1099.5 540,1072.3 540,1056.8C540,1041.3 539.5,1025.2 540,1008.7C540.4,992.2 542.4,957.5 543,939.1C543.5,920.6 548.7,889.5 544,876.9C539.2,864.3 518.6,848.8 509.1,849.1Z"/></g>
<g class="sil-limb"><path class="skin" d="M375.5,559.1C367.9,558.6 350.9,568.7 347.1,580.3C343.2,591.8 349,624.6 348.1,641.5C347.3,658.4 343.4,684.3 341.3,700.8C339.2,717.4 334.9,743.2 333.2,759.7C331.4,776.2 329.3,802.3 329,818.8C328.7,835.3 331.4,864.3 331,877.6C330.6,890.8 327.1,903.4 326,913.4C324.9,923.4 321.4,942.3 323,949.2C324.6,956.1 333.1,962.5 337.3,962.7C341.5,963 350.6,957.6 353,950.8C355.3,944.1 354.3,924.7 354,914.6C353.7,904.4 350.3,891.5 351,878.4C351.7,865.3 356.7,837.1 359,821.2C361.2,805.2 364.1,780.3 366.8,764.3C369.6,748.4 375.2,723.7 378.7,707.2C382.2,690.7 388.7,663.8 391.9,646.5C395,629.2 403.2,596 400.9,583.7C398.7,571.5 383,559.6 375.5,559.1Z"/><path class="skin" d="M564.5,559.1C557,559.6 541.3,571.5 539.1,583.7C536.8,596 545,629.2 548.1,646.5C551.3,663.8 557.8,690.7 561.3,707.2C564.8,723.7 570.4,748.4 573.2,764.3C575.9,780.3 578.8,805.2 581,821.2C583.3,837.1 588.3,865.3 589,878.4C589.7,891.5 586.3,904.4 586,914.6C585.7,924.7 584.7,944.1 587,950.8C589.4,957.6 598.5,963 602.7,962.7C606.9,962.5 615.4,956.1 617,949.2C618.6,942.3 615.1,923.4 614,913.4C612.9,903.4 609.4,890.8 609,877.6C608.6,864.3 611.3,835.3 611,818.8C610.7,802.3 608.6,776.2 606.8,759.7C605.1,743.2 600.8,717.4 598.7,700.8C596.6,684.3 592.7,658.4 591.9,641.5C591,624.6 596.8,591.8 592.9,580.3C589.1,568.7 572.1,558.6 564.5,559.1Z"/></g>
<g class="sil-limb"><path class="skin" d="M398,1298C392,1301.6 391.3,1318.4 391,1324C390.7,1329.6 390.5,1335.8 396,1338C401.5,1340.2 423,1340.8 430,1340C437,1339.2 443.2,1336.5 446,1332C448.8,1327.5 451.7,1312.8 450,1308C448.3,1303.2 441.3,1299.4 434,1298C426.7,1296.6 404,1294.4 398,1298Z"/><path class="skin" d="M542,1298C548,1301.6 548.7,1318.4 549,1324C549.3,1329.6 549.5,1335.8 544,1338C538.5,1340.2 517,1340.8 510,1340C503,1339.2 496.8,1336.5 494,1332C491.2,1327.5 488.3,1312.8 490,1308C491.7,1303.2 498.7,1299.4 506,1298C513.3,1296.6 536,1294.4 542,1298Z"/></g>
<path class="skin" d="M470,527C450,527 438,533 428,538C414,544 394,548 380,556C376,562 380,584 386,604C390,620 398,640 400,660C402,680 406,700 410,720C412,736 410,748 406,760C402,780 400,804 402,826C403,842 406,856 414,864C424,872 446,876 470,876C494,876 516,872 526,864C534,856 537,842 538,826C540,804 538,780 534,760C530,748 528,736 530,720C534,700 538,680 540,660C542,640 550,620 554,604C560,584 564,562 560,556C546,548 526,544 512,538C502,533 490,527 470,527Z"/>
</g>
<g class="skin-detail" aria-hidden="true">
  <path d="M452,492C458,506 464,522 466,534"/>
  <path d="M488,492C482,506 476,522 474,534"/>
  <path d="M430,570C444,577 458,581 470,583"/>
  <path d="M510,570C496,577 482,581 470,583"/>
  <path d="M470,583C470,592 470,600 470,606" opacity=".6"/>
  <path d="M424,608C438,598 454,594 466,596"/>
  <path d="M516,608C502,598 486,594 474,596"/>
  <path d="M426,634C440,645 456,651 468,651"/>
  <path d="M514,634C500,645 484,651 472,651"/>
  <path d="M440,692C452,700 459,703 470,703C481,703 488,700 500,692"/>
  <path d="M444,752C454,756 462,756 470,754"/>
  <path d="M496,752C486,756 478,756 470,754" opacity=".6"/>
  <circle class="soft" cx="470" cy="778" r="2.2"/>
  <path d="M412,742C416,770 418,798 416,822" opacity=".5"/>
  <path d="M528,742C524,770 522,798 524,822" opacity=".5"/>
  <path d="M344,782C352,788 366,788 374,782"/>
  <path d="M328,908C338,904 356,904 368,908"/>
  <path class="finger" d="M322,946C319,960 319,976 323,986C327,994 337,996 346,995C356,995 366,992 370,983C373,974 372,957 368,946Z"/>
  <path d="M334,962C333,972 333,981 336,989"/>
  <path d="M346,962C346,974 346,983 347,991"/>
  <path d="M358,961C359,971 359,980 357,988"/>
  <path d="M327,934C322,940 320,948 323,956"/>
  <ellipse class="soft" cx="432" cy="1075" rx="11" ry="16"/>
  <path d="M418,1074C424,1070 440,1070 446,1074"/>
  <path d="M416,1090C424,1096 440,1096 448,1090"/>
  <path d="M408,1120C414,1150 414,1180 412,1210" opacity=".5"/>
  <path d="M456,1120C452,1150 452,1180 454,1210" opacity=".45"/>
  <path d="M406,1240C414,1244 432,1244 440,1240"/>
  <path d="M404,1294C414,1298 432,1298 440,1294"/>
  <path d="M398,1316C410,1310 430,1310 442,1316"/>
  <path d="M402,1328L401,1338"/>
  <path d="M411,1326L411,1339"/>
  <path d="M420,1325L420,1340"/>
  <path d="M429,1326L430,1338"/>
  <g transform="translate(940,0) scale(-1,1)">
    <path d="M344,782C352,788 366,788 374,782"/>
    <path d="M328,908C338,904 356,904 368,908"/>
    <path class="finger" d="M322,946C319,960 319,976 323,986C327,994 337,996 346,995C356,995 366,992 370,983C373,974 372,957 368,946Z"/>
    <path d="M334,962C333,972 333,981 336,989"/>
    <path d="M346,962C346,974 346,983 347,991"/>
    <path d="M358,961C359,971 359,980 357,988"/>
    <path d="M327,934C322,940 320,948 323,956"/>
    <ellipse class="soft" cx="432" cy="1075" rx="11" ry="16"/>
    <path d="M418,1074C424,1070 440,1070 446,1074"/>
    <path d="M416,1090C424,1096 440,1096 448,1090"/>
    <path d="M408,1120C414,1150 414,1180 412,1210" opacity=".5"/>
    <path d="M456,1120C452,1150 452,1180 454,1210" opacity=".45"/>
    <path d="M406,1240C414,1244 432,1244 440,1240"/>
    <path d="M404,1294C414,1298 432,1298 440,1294"/>
    <path d="M398,1316C410,1310 430,1310 442,1316"/>
    <path d="M402,1328L401,1338"/>
    <path d="M411,1326L411,1339"/>
    <path d="M420,1325L420,1340"/>
    <path d="M429,1326L430,1338"/>
  </g>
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
<g class="body-glow" filter="url(#blurSm)" stroke="#DCEBF9" stroke-width="12" fill="#F3F9FE"><path d="M473,348C475.1,348.4 479.5,349.9 482,351C484.5,352.1 488.6,354.3 491,356C493.4,357.7 496.9,360.8 499,363C501.1,365.2 504.3,369.2 506,372C507.7,374.8 510,379.6 511,383C512,386.4 512.6,392.2 513,396C513.4,399.8 514,406.1 514,410C514,413.9 513.6,420.2 513,424C512.4,427.8 511,433.5 510,437C509,440.5 507.3,445.9 506,449C504.7,452.1 502.4,456.5 501,459C499.6,461.5 497.7,464.8 496,467C494.3,469.2 491,473 489,475C487,477 484,479.6 482,481C480,482.4 476.7,484.2 475,485C473.3,485.8 470.7,486.7 470,487C469.3,487.3 470.7,487.3 470,487C469.3,486.7 466.7,485.8 465,485C463.3,484.2 460,482.4 458,481C456,479.6 453,477 451,475C449,473 445.7,469.2 444,467C442.3,464.8 440.4,461.5 439,459C437.6,456.5 435.3,452.1 434,449C432.7,445.9 431,440.5 430,437C429,433.5 427.6,427.8 427,424C426.4,420.2 426,413.9 426,410C426,406.1 426.6,399.8 427,396C427.4,392.2 428,386.4 429,383C430,379.6 432.3,374.8 434,372C435.7,369.2 438.9,365.2 441,363C443.1,360.8 446.6,357.7 449,356C451.4,354.3 455.5,352.1 458,351C460.5,349.9 464.9,348.4 467,348C469.1,347.6 470.9,347.6 473,348Z"/><path d="M498,528C508.6,529.4 511.3,535.2 518,538C524.7,540.8 539.8,545.5 546,548C552.2,550.5 559.3,552.9 562,556C564.7,559.1 565,565 565,570C565,575 563.1,585.3 562,592C560.9,598.7 558.7,609.6 557,618C555.3,626.4 551.8,641.9 550,652C548.2,662.1 545.5,681 544,690C542.5,699 540.1,709.3 539,716C537.9,722.7 535.7,731.6 536,738C536.3,744.4 539,755.3 541,762C543,768.7 548,779.6 550,786C552,792.4 554.4,802.4 555,808C555.6,813.6 555.3,820.7 554,826C552.7,831.3 548.8,841 546,846C543.2,851 537.6,858.1 534,862C530.4,865.9 536,872.3 520,874C504,875.7 436,875.7 420,874C404,872.3 409.6,865.9 406,862C402.4,858.1 396.8,851 394,846C391.2,841 387.3,831.3 386,826C384.7,820.7 384.4,813.6 385,808C385.6,802.4 388,792.4 390,786C392,779.6 397,768.7 399,762C401,755.3 403.7,744.4 404,738C404.3,731.6 402.1,722.7 401,716C399.9,709.3 397.5,699 396,690C394.5,681 391.8,662.1 390,652C388.2,641.9 384.7,626.4 383,618C381.3,609.6 379.1,598.7 378,592C376.9,585.3 375,575 375,570C375,565 375.3,559.1 378,556C380.7,552.9 387.8,550.5 394,548C400.2,545.5 415.3,540.8 422,538C428.7,535.2 431.4,529.4 442,528C452.6,526.6 487.4,526.6 498,528Z"/><path d="M430.9,849.1C421.4,848.8 400.8,864.3 396,876.9C391.3,889.5 396.5,920.6 397,939.1C397.6,957.5 399.6,992.2 400,1008.7C400.5,1025.2 400,1041.3 400,1056.8C400,1072.3 399.6,1099.5 400,1119.4C400.4,1139.4 402.4,1180.5 403,1199.6C403.6,1218.6 403.9,1242.4 404,1255.6C404.1,1268.8 402.5,1287 404,1293.7C405.5,1300.4 411.7,1303.3 414.8,1303.3C417.8,1303.4 424.1,1300.9 426,1294.3C427.8,1287.7 427,1269.5 428,1256.4C429,1243.2 431.3,1219.5 433,1200.4C434.7,1181.4 438.5,1140.3 440,1120.6C441.5,1100.8 442.3,1074.5 444,1059.2C445.6,1043.9 449.9,1027.9 452,1011.3C454.1,994.8 457.3,959.5 459,940.9C460.7,922.4 467.9,892 464,879.1C460.1,866.2 440.4,849.4 430.9,849.1Z"/><path d="M509.1,849.1C499.6,849.4 479.9,866.2 476,879.1C472.1,892 479.3,922.4 481,940.9C482.7,959.5 485.9,994.8 488,1011.3C490.1,1027.9 494.4,1043.9 496,1059.2C497.7,1074.5 498.5,1100.8 500,1120.6C501.5,1140.3 505.3,1181.4 507,1200.4C508.7,1219.5 511,1243.2 512,1256.4C513,1269.5 512.2,1287.7 514,1294.3C515.9,1300.9 522.2,1303.4 525.2,1303.3C528.3,1303.3 534.5,1300.4 536,1293.7C537.5,1287 535.9,1268.8 536,1255.6C536.1,1242.4 536.4,1218.6 537,1199.6C537.6,1180.5 539.6,1139.4 540,1119.4C540.4,1099.5 540,1072.3 540,1056.8C540,1041.3 539.5,1025.2 540,1008.7C540.4,992.2 542.4,957.5 543,939.1C543.5,920.6 548.7,889.5 544,876.9C539.2,864.3 518.6,848.8 509.1,849.1Z"/><path d="M375.5,559.1C367.9,558.6 350.9,568.7 347.1,580.3C343.2,591.8 349,624.6 348.1,641.5C347.3,658.4 343.4,684.3 341.3,700.8C339.2,717.4 334.9,743.2 333.2,759.7C331.4,776.2 329.3,802.3 329,818.8C328.7,835.3 331.4,864.3 331,877.6C330.6,890.8 327.1,903.4 326,913.4C324.9,923.4 321.4,942.3 323,949.2C324.6,956.1 333.1,962.5 337.3,962.7C341.5,963 350.6,957.6 353,950.8C355.3,944.1 354.3,924.7 354,914.6C353.7,904.4 350.3,891.5 351,878.4C351.7,865.3 356.7,837.1 359,821.2C361.2,805.2 364.1,780.3 366.8,764.3C369.6,748.4 375.2,723.7 378.7,707.2C382.2,690.7 388.7,663.8 391.9,646.5C395,629.2 403.2,596 400.9,583.7C398.7,571.5 383,559.6 375.5,559.1Z"/><path d="M564.5,559.1C557,559.6 541.3,571.5 539.1,583.7C536.8,596 545,629.2 548.1,646.5C551.3,663.8 557.8,690.7 561.3,707.2C564.8,723.7 570.4,748.4 573.2,764.3C575.9,780.3 578.8,805.2 581,821.2C583.3,837.1 588.3,865.3 589,878.4C589.7,891.5 586.3,904.4 586,914.6C585.7,924.7 584.7,944.1 587,950.8C589.4,957.6 598.5,963 602.7,962.7C606.9,962.5 615.4,956.1 617,949.2C618.6,942.3 615.1,923.4 614,913.4C612.9,903.4 609.4,890.8 609,877.6C608.6,864.3 611.3,835.3 611,818.8C610.7,802.3 608.6,776.2 606.8,759.7C605.1,743.2 600.8,717.4 598.7,700.8C596.6,684.3 592.7,658.4 591.9,641.5C591,624.6 596.8,591.8 592.9,580.3C589.1,568.7 572.1,558.6 564.5,559.1Z"/><path d="M398,1298C392,1301.6 391.3,1318.4 391,1324C390.7,1329.6 390.5,1335.8 396,1338C401.5,1340.2 423,1340.8 430,1340C437,1339.2 443.2,1336.5 446,1332C448.8,1327.5 451.7,1312.8 450,1308C448.3,1303.2 441.3,1299.4 434,1298C426.7,1296.6 404,1294.4 398,1298Z"/><path d="M542,1298C548,1301.6 548.7,1318.4 549,1324C549.3,1329.6 549.5,1335.8 544,1338C538.5,1340.2 517,1340.8 510,1340C503,1339.2 496.8,1336.5 494,1332C491.2,1327.5 488.3,1312.8 490,1308C491.7,1303.2 498.7,1299.4 506,1298C513.3,1296.6 536,1294.4 542,1298Z"/></g>
<g class="skin-layer">
<path class="skin" d="M473,348C475.1,348.4 479.5,349.9 482,351C484.5,352.1 488.6,354.3 491,356C493.4,357.7 496.9,360.8 499,363C501.1,365.2 504.3,369.2 506,372C507.7,374.8 510,379.6 511,383C512,386.4 512.6,392.2 513,396C513.4,399.8 514,406.1 514,410C514,413.9 513.6,420.2 513,424C512.4,427.8 511,433.5 510,437C509,440.5 507.3,445.9 506,449C504.7,452.1 502.4,456.5 501,459C499.6,461.5 497.7,464.8 496,467C494.3,469.2 491,473 489,475C487,477 484,479.6 482,481C480,482.4 476.7,484.2 475,485C473.3,485.8 470.7,486.7 470,487C469.3,487.3 470.7,487.3 470,487C469.3,486.7 466.7,485.8 465,485C463.3,484.2 460,482.4 458,481C456,479.6 453,477 451,475C449,473 445.7,469.2 444,467C442.3,464.8 440.4,461.5 439,459C437.6,456.5 435.3,452.1 434,449C432.7,445.9 431,440.5 430,437C429,433.5 427.6,427.8 427,424C426.4,420.2 426,413.9 426,410C426,406.1 426.6,399.8 427,396C427.4,392.2 428,386.4 429,383C430,379.6 432.3,374.8 434,372C435.7,369.2 438.9,365.2 441,363C443.1,360.8 446.6,357.7 449,356C451.4,354.3 455.5,352.1 458,351C460.5,349.9 464.9,348.4 467,348C469.1,347.6 470.9,347.6 473,348Z"/>
<ellipse class="skin" cx="427" cy="412" rx="3.6" ry="8.6"/>
<ellipse class="skin" cx="513" cy="412" rx="3.6" ry="8.6"/>
<path class="anatomy" d="M444,452 C452,474 486,476 496,452"/>
<path class="skin" d="M455,476 L485,476 L489,536 L451,536 Z"/>
<path class="anatomy" d="M452,398 C458,393 466,392 471,396 M489,396 C494,392 502,393 507,398"/>
<path class="anatomy" d="M462,412 C464,408 476,408 478,412"/>
<path class="anatomy" d="M456,452 C464,449 476,449 484,452"/>

<g class="sil-limb"><path class="skin" d="M430.9,849.1C421.4,848.8 400.8,864.3 396,876.9C391.3,889.5 396.5,920.6 397,939.1C397.6,957.5 399.6,992.2 400,1008.7C400.5,1025.2 400,1041.3 400,1056.8C400,1072.3 399.6,1099.5 400,1119.4C400.4,1139.4 402.4,1180.5 403,1199.6C403.6,1218.6 403.9,1242.4 404,1255.6C404.1,1268.8 402.5,1287 404,1293.7C405.5,1300.4 411.7,1303.3 414.8,1303.3C417.8,1303.4 424.1,1300.9 426,1294.3C427.8,1287.7 427,1269.5 428,1256.4C429,1243.2 431.3,1219.5 433,1200.4C434.7,1181.4 438.5,1140.3 440,1120.6C441.5,1100.8 442.3,1074.5 444,1059.2C445.6,1043.9 449.9,1027.9 452,1011.3C454.1,994.8 457.3,959.5 459,940.9C460.7,922.4 467.9,892 464,879.1C460.1,866.2 440.4,849.4 430.9,849.1Z"/><path class="skin" d="M509.1,849.1C499.6,849.4 479.9,866.2 476,879.1C472.1,892 479.3,922.4 481,940.9C482.7,959.5 485.9,994.8 488,1011.3C490.1,1027.9 494.4,1043.9 496,1059.2C497.7,1074.5 498.5,1100.8 500,1120.6C501.5,1140.3 505.3,1181.4 507,1200.4C508.7,1219.5 511,1243.2 512,1256.4C513,1269.5 512.2,1287.7 514,1294.3C515.9,1300.9 522.2,1303.4 525.2,1303.3C528.3,1303.3 534.5,1300.4 536,1293.7C537.5,1287 535.9,1268.8 536,1255.6C536.1,1242.4 536.4,1218.6 537,1199.6C537.6,1180.5 539.6,1139.4 540,1119.4C540.4,1099.5 540,1072.3 540,1056.8C540,1041.3 539.5,1025.2 540,1008.7C540.4,992.2 542.4,957.5 543,939.1C543.5,920.6 548.7,889.5 544,876.9C539.2,864.3 518.6,848.8 509.1,849.1Z"/></g>
<g class="sil-limb"><path class="skin" d="M375.5,559.1C367.9,558.6 350.9,568.7 347.1,580.3C343.2,591.8 349,624.6 348.1,641.5C347.3,658.4 343.4,684.3 341.3,700.8C339.2,717.4 334.9,743.2 333.2,759.7C331.4,776.2 329.3,802.3 329,818.8C328.7,835.3 331.4,864.3 331,877.6C330.6,890.8 327.1,903.4 326,913.4C324.9,923.4 321.4,942.3 323,949.2C324.6,956.1 333.1,962.5 337.3,962.7C341.5,963 350.6,957.6 353,950.8C355.3,944.1 354.3,924.7 354,914.6C353.7,904.4 350.3,891.5 351,878.4C351.7,865.3 356.7,837.1 359,821.2C361.2,805.2 364.1,780.3 366.8,764.3C369.6,748.4 375.2,723.7 378.7,707.2C382.2,690.7 388.7,663.8 391.9,646.5C395,629.2 403.2,596 400.9,583.7C398.7,571.5 383,559.6 375.5,559.1Z"/><path class="skin" d="M564.5,559.1C557,559.6 541.3,571.5 539.1,583.7C536.8,596 545,629.2 548.1,646.5C551.3,663.8 557.8,690.7 561.3,707.2C564.8,723.7 570.4,748.4 573.2,764.3C575.9,780.3 578.8,805.2 581,821.2C583.3,837.1 588.3,865.3 589,878.4C589.7,891.5 586.3,904.4 586,914.6C585.7,924.7 584.7,944.1 587,950.8C589.4,957.6 598.5,963 602.7,962.7C606.9,962.5 615.4,956.1 617,949.2C618.6,942.3 615.1,923.4 614,913.4C612.9,903.4 609.4,890.8 609,877.6C608.6,864.3 611.3,835.3 611,818.8C610.7,802.3 608.6,776.2 606.8,759.7C605.1,743.2 600.8,717.4 598.7,700.8C596.6,684.3 592.7,658.4 591.9,641.5C591,624.6 596.8,591.8 592.9,580.3C589.1,568.7 572.1,558.6 564.5,559.1Z"/></g>
<g class="sil-limb"><path class="skin" d="M398,1298C392,1301.6 391.3,1318.4 391,1324C390.7,1329.6 390.5,1335.8 396,1338C401.5,1340.2 423,1340.8 430,1340C437,1339.2 443.2,1336.5 446,1332C448.8,1327.5 451.7,1312.8 450,1308C448.3,1303.2 441.3,1299.4 434,1298C426.7,1296.6 404,1294.4 398,1298Z"/><path class="skin" d="M542,1298C548,1301.6 548.7,1318.4 549,1324C549.3,1329.6 549.5,1335.8 544,1338C538.5,1340.2 517,1340.8 510,1340C503,1339.2 496.8,1336.5 494,1332C491.2,1327.5 488.3,1312.8 490,1308C491.7,1303.2 498.7,1299.4 506,1298C513.3,1296.6 536,1294.4 542,1298Z"/></g>
<path class="skin" d="M498,528C508.6,529.4 511.3,535.2 518,538C524.7,540.8 539.8,545.5 546,548C552.2,550.5 559.3,552.9 562,556C564.7,559.1 565,565 565,570C565,575 563.1,585.3 562,592C560.9,598.7 558.7,609.6 557,618C555.3,626.4 551.8,641.9 550,652C548.2,662.1 545.5,681 544,690C542.5,699 540.1,709.3 539,716C537.9,722.7 535.7,731.6 536,738C536.3,744.4 539,755.3 541,762C543,768.7 548,779.6 550,786C552,792.4 554.4,802.4 555,808C555.6,813.6 555.3,820.7 554,826C552.7,831.3 548.8,841 546,846C543.2,851 537.6,858.1 534,862C530.4,865.9 536,872.3 520,874C504,875.7 436,875.7 420,874C404,872.3 409.6,865.9 406,862C402.4,858.1 396.8,851 394,846C391.2,841 387.3,831.3 386,826C384.7,820.7 384.4,813.6 385,808C385.6,802.4 388,792.4 390,786C392,779.6 397,768.7 399,762C401,755.3 403.7,744.4 404,738C404.3,731.6 402.1,722.7 401,716C399.9,709.3 397.5,699 396,690C394.5,681 391.8,662.1 390,652C388.2,641.9 384.7,626.4 383,618C381.3,609.6 379.1,598.7 378,592C376.9,585.3 375,575 375,570C375,565 375.3,559.1 378,556C380.7,552.9 387.8,550.5 394,548C400.2,545.5 415.3,540.8 422,538C428.7,535.2 431.4,529.4 442,528C452.6,526.6 487.4,526.6 498,528Z"/>
</g>
<g class="skin-detail" aria-hidden="true">
  <path d="M446,472C454,486 462,494 470,496C478,494 486,486 494,472"/>
  <path d="M452,488C460,496 480,496 488,488"/>
  <path d="M444,560C458,568 482,568 496,560"/>
  <path d="M470,566C471,640 471,752 470,852" opacity=".45"/>
  <path class="soft" d="M432,604C444,596 458,600 462,610C456,626 444,638 430,640C428,628 429,614 432,604Z"/>
  <path d="M432,604C444,596 458,600 462,610C456,626 444,638 430,640"/>
  <path d="M438,700C452,706 488,706 502,700"/>
  <path d="M412,640C416,690 418,740 416,790" opacity=".4"/>
  <path d="M528,640C524,690 522,740 524,790" opacity=".4"/>
  <circle class="soft" cx="450" cy="842" r="2"/>
  <path d="M410,850C420,868 444,878 468,880"/>
  <path d="M344,782C352,788 366,788 374,782"/>
  <path d="M328,908C338,904 356,904 368,908"/>
  <path class="finger" d="M322,946C319,960 319,976 323,986C327,994 337,996 346,995C356,995 366,992 370,983C373,974 372,957 368,946Z"/>
  <path d="M334,962C333,972 333,981 336,989"/>
  <path d="M346,962C346,974 346,983 347,991"/>
  <path d="M358,961C359,971 359,980 357,988"/>
  <path d="M327,934C322,940 320,948 323,956"/>
  <ellipse class="soft" cx="432" cy="1075" rx="11" ry="16"/>
  <path d="M418,1074C424,1070 440,1070 446,1074"/>
  <path d="M416,1090C424,1096 440,1096 448,1090"/>
  <path d="M408,1120C414,1150 414,1180 412,1210" opacity=".5"/>
  <path d="M456,1120C452,1150 452,1180 454,1210" opacity=".45"/>
  <path d="M406,1240C414,1244 432,1244 440,1240"/>
  <path d="M404,1294C414,1298 432,1298 440,1294"/>
  <path d="M398,1316C410,1310 430,1310 442,1316"/>
  <path d="M402,1328L401,1338"/>
  <path d="M411,1326L411,1339"/>
  <path d="M420,1325L420,1340"/>
  <path d="M429,1326L430,1338"/>
  <path d="M418,1076C426,1080 438,1080 446,1076"/>
  <g transform="translate(940,0) scale(-1,1)">
    <path d="M344,782C352,788 366,788 374,782"/>
    <path d="M328,908C338,904 356,904 368,908"/>
    <path class="finger" d="M322,946C319,960 319,976 323,986C327,994 337,996 346,995C356,995 366,992 370,983C373,974 372,957 368,946Z"/>
    <path d="M334,962C333,972 333,981 336,989"/>
    <path d="M346,962C346,974 346,983 347,991"/>
    <path d="M358,961C359,971 359,980 357,988"/>
    <path d="M327,934C322,940 320,948 323,956"/>
    <ellipse class="soft" cx="432" cy="1075" rx="11" ry="16"/>
    <path d="M418,1074C424,1070 440,1070 446,1074"/>
    <path d="M416,1090C424,1096 440,1096 448,1090"/>
    <path d="M408,1120C414,1150 414,1180 412,1210" opacity=".5"/>
    <path d="M456,1120C452,1150 452,1180 454,1210" opacity=".45"/>
    <path d="M406,1240C414,1244 432,1244 440,1240"/>
    <path d="M404,1294C414,1298 432,1298 440,1294"/>
    <path d="M398,1316C410,1310 430,1310 442,1316"/>
    <path d="M402,1328L401,1338"/>
    <path d="M411,1326L411,1339"/>
    <path d="M420,1325L420,1340"/>
    <path d="M429,1326L430,1338"/>
    <path d="M418,1076C426,1080 438,1080 446,1076"/>
  </g>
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
</svg>`,j=JSON.parse(`{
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
`),M=new Map(j.sites.map(e=>[e.id,e])),N={head_parietal:`site:crown`,head_forehead:`site:forehead`,head_temple:`site:temple`,head_face:`site:face`,head_cheek:`site:jaw`,head_jaw:`site:jaw`,head_chin:`site:jaw`,head_occiput:`site:occiput`,neck:`site:neck`,chest:`site:chest`,breast:`site:breast`,axilla:`site:chest`,epigastrium:`site:abdomen`,abdomen:`site:abdomen`,flank:`site:waist`,inguinal:`site:pelvis`,pubic:`site:pelvis`,perineum:`site:pelvis`,gluteal:`site:buttock`,sacral:`site:sacrum`,back_upper:`site:back`,back_lower:`site:waist`,shoulder:`site:shoulder`,upper_arm:`site:upper-arm`,elbow:`site:elbow`,forearm:`site:forearm`,wrist:`site:wrist-hand`,hand:`site:hand`,finger:`site:hand`,thigh:`site:thigh`,knee:`site:knee`,shin:`site:shin`,ankle:`site:foot-ankle`,foot:`site:foot`,toe:`site:foot`,thigh_back:`site:thigh`,calf:`site:calf`,skin_cheek:`site:face`,skin_neck:`site:neck`,skin_chest:`site:chest`,skin_abdomen:`site:abdomen`,skin_upper_arm:`site:upper-arm`,skin_forearm:`site:forearm`,skin_hand:`site:hand`,skin_thigh:`site:thigh`,skin_shin:`site:shin`,skin_foot:`site:foot`,skin_back_upper:`site:back`,skin_back_lower:`site:waist`,skin_upper_arm_back:`site:upper-arm`,skin_forearm_back:`site:forearm`,skin_calf:`site:calf`,skin_sole:`site:foot`,eye:`site:eye`,ear:`site:ear`,nose:`site:nose`,oral_cavity:`site:oral-dental`,pharynx:`site:pharynx`,larynx:`site:larynx`,lips_upper:`site:lip`,lips_lower:`site:lip`,fauces:`site:pharynx`,tongue:`site:tongue`,teeth:`site:tooth`,thyroid:`site:thyroid`,trachea:`site:trachea`,esophagus:`site:esophagus`,lung_r:`site:lung`,lung_l:`site:lung`,heart:`site:heart`,liver:`site:liver`,gallbladder:`site:gallbladder`,stomach:`site:stomach`,spleen:`site:spleen`,pancreas:`site:pancreas`,small_intestine:`site:small-intestine`,large_intestine:`site:large-intestine`,appendix:`site:appendix`,bladder:`site:bladder`,uterus:`site:uterus`,ovary:`site:ovary`,prostate:`site:prostate`,brain:`site:brain`,kidney_r:`site:kidney`,kidney_l:`site:kidney`,ureter_r:`site:ureter`,ureter_l:`site:ureter`,skull:`site:skull`,cervical:`site:cervical-spine`,thoracic:`site:thoracic-spine`,lumbar:`site:lumbar-spine`,sacrum:`site:sacrum`,coccyx:`site:sacrum`,ribs:`site:rib`,sternum:`site:sternum`,scapula:`site:scapula`,clavicle:`site:clavicle`,humerus:`site:humerus`,radius:`site:radius`,ulna:`site:ulna`,carpals:`site:carpal`,metacarpals:`site:metacarpal`,phalanges:`site:metacarpal`,pelvis_bone:`site:pelvic-bone`,femur:`site:femur`,patella:`site:patella`,tibia:`site:tibia`,fibula:`site:fibula`,tarsals:`site:tarsal`,metatarsals:`site:tarsal`,toe_bones:`site:toe-bone`},P=j.skin.regions.map(e=>({id:e.id,name:e.label,code:M.get(e.id)?.code??``,view:e.view,anchor:e.anchor,siteId:N[e.id]??`site:skin`})),F=[{id:`surface`,label:`体表`,defaultOn:!0,count:37},{id:`skin`,label:`皮肤`,defaultOn:!0,count:16},{id:`facial`,label:`五官`,defaultOn:!0,count:11},{id:`organs`,label:`内脏`,defaultOn:!0,count:23},{id:`skeleton`,label:`骨骼`,defaultOn:!1,count:24}],I=F.filter(e=>e.defaultOn).map(e=>e.id),L=(()=>{let e=new Set,t=[];for(let n of A.matchAll(/<[a-zA-Z][^>]*data-site="([^"]+)"[^>]*>/g)){let r=n[0],i=n[1];if(!i||i.startsWith(`LS-`)||e.has(i))continue;let a=/data-layer="([^"]+)"/.exec(r)?.[1];a&&(e.add(i),t.push({id:i,name:/data-name="([^"]*)"/.exec(r)?.[1]||M.get(i)?.label||i,code:/data-code="([^"]*)"/.exec(r)?.[1]||M.get(i)?.code||``,layer:a}))}return t})(),R=(()=>{let e={};for(let t of L){if(t.layer===`skin`)continue;let n=N[t.id];n&&(e[n]??=[]).push(t.id)}return e})(),z=Object.fromEntries(P.map(e=>[e.id,e.siteId])),B=Object.fromEntries(j.sites.map(e=>[e.id,e.views??[`front`,`back`]])),V=c(),H=`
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
`,U=`300 232 340 1108`,W=`http://www.w3.org/2000/svg`;function G(e){let t=e.shadowRoot??e.attachShadow({mode:`open`}),n=/<script[^>]*>([\s\S]*?)<\/script>/.exec(A);t.innerHTML=`<style>${H}</style>${n?A.replace(n[0],``):A}`;let r=t.querySelector(`svg`);if(!r)return null;if(n){let e=(n[1]??``).replace(`<![CDATA[`,``).replace(`]]>`,``).replace(/var root = document\.currentScript[^;]*;/,`var root = __bmRoot;`);try{Function(`__bmRoot`,e)(r)}catch{}}return r}function K(e,t){e.querySelector(`.les-markers`)?.remove();let n=t.map(e=>P.find(t=>t.id===e)).filter(e=>!!e).map(e=>e);if(n.length===0)return;let r=document.createElementNS(W,`g`);r.setAttribute(`class`,`les-markers`),n.forEach((e,t)=>{let n=e.anchor;if(!n)return;let i=String(n.x),a=String(n.y),o=document.createElementNS(W,`circle`);o.setAttribute(`class`,`halo`),o.setAttribute(`cx`,i),o.setAttribute(`cy`,a),o.setAttribute(`r`,`22`);let s=document.createElementNS(W,`circle`);s.setAttribute(`class`,`dot`),s.setAttribute(`cx`,i),s.setAttribute(`cy`,a),s.setAttribute(`r`,`13`);let c=document.createElementNS(W,`text`);c.setAttribute(`class`,`num`),c.setAttribute(`x`,i),c.setAttribute(`y`,a),c.textContent=String(t+1),r.append(o,s,c)}),e.append(r)}function q({view:e,layers:t,activeSiteIds:n,skinRegionIds:r,hoverSite:i,onHover:a,onSelect:o,children:s}){let c=T.useRef(null),l=T.useRef(null),u=T.useRef(null),d=T.useRef(a),f=T.useRef(o),p=T.useRef(r),[m,h]=T.useState(null);return T.useEffect(()=>{d.current=a,f.current=o,p.current=r}),T.useEffect(()=>{let e=c.current;if(!e)return;let t=G(e);if(!t)return;t.setAttribute(`viewBox`,U),l.current=t,u.current=t._bm??null;let n=e=>{let t=e?.closest?.(`[data-site]`)?.getAttribute(`data-site`);if(!t||t.startsWith(`LS-`))return null;let n=N[t];return n?{siteId:n,v6Id:t}:null},r=e=>{let t=n(e.target);t&&d.current(t.siteId)},i=e=>{n(e.target)&&d.current(null)},a=e=>{let t=n(e.target);t&&f.current(t.siteId,t.v6Id)},o=e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=n(e.target);t&&(e.preventDefault(),f.current(t.siteId,t.v6Id))};return t.addEventListener(`pointerover`,r),t.addEventListener(`pointerout`,i),t.addEventListener(`click`,a),t.addEventListener(`keydown`,o),K(t,p.current),()=>{t.removeEventListener(`pointerover`,r),t.removeEventListener(`pointerout`,i),t.removeEventListener(`click`,a),t.removeEventListener(`keydown`,o),l.current=null,u.current=null}},[]),T.useEffect(()=>{let t=l.current;t&&(t.dataset.view=e,u.current?.setView(e))},[e]),T.useEffect(()=>{let e=l.current;if(e)for(let n of F)e.classList.toggle(`on-${n.id}`,t.includes(n.id))},[t]),T.useEffect(()=>{let e=l.current,t=c.current;if(!e||!t)return;let a=new Set(n.flatMap(e=>R[e]??[])),o=new Set(i?R[i]??[]:[]),s=new Set(r),u=new Set(r.map(e=>z[e])),d=[],f=[];e.querySelectorAll(`.site`).forEach(e=>{let t=e.dataset.site??``,n=e.classList.contains(`sk`),r=!n&&u.has(N[t]??``),i=n?s.has(t):a.has(t)&&!r,c=!n&&o.has(t);if(e.classList.toggle(`is-active`,i),e.classList.toggle(`is-peer`,c&&!i),e.setAttribute(`aria-pressed`,i?`true`:`false`),!c&&!i)return;let l=e.getBoundingClientRect();l.width<=1||l.height<=1||(c?d.push(e):f.push(e))}),K(e,r);let p=d[0]??f[0],m=i??n[0];if(!p||!m){h(null);return}let g=p.getBoundingClientRect(),_=t.getBoundingClientRect(),v=e=>L.find(t=>t.id===e)?.name??``,y=n.map(e=>v(R[e]?.[0]??``)).filter(Boolean),ee=i?v(p.dataset.site??``):y.length>1?`${y.slice(0,2).join(` · `)}${y.length>2?` 等 ${y.length} 处`:``}`:y[0]??v(p.dataset.site??``),b=g.right-_.left,x=g.left-_.left,S=b+150<_.width?`right`:`left`;h({name:ee,x:S===`right`?b+18:x-18,y:g.top-_.top+g.height/2,side:S})},[n,i,e,t,r]),V.jsx(`section`,{className:`body-map`,"aria-label":`人体部位图`,children:V.jsxs(`div`,{className:`body-map__stage`,children:[V.jsx(`div`,{className:`body-map__v5`,ref:c}),s,m?V.jsx(`span`,{className:`body-map__tip body-map__tip--${m.side}`,style:{left:m.x,top:m.y},children:m.name}):null]})})}function J(e=window.location.search){return new URLSearchParams(e).get(`map`)===`v7`?`v7`:`v6`}var Y=T.lazy(()=>C(()=>import(`./V7Map-C-GE5uKD.js`).then(e=>({default:e.V7Map})),__vite__mapDeps([0,1,2])));function ue({activeSiteIds:e,skinRegionIds:t=[],hoverSite:n,onHover:r,onSelect:i}){let[a]=T.useState(()=>J()),[o,s]=T.useState(I),[c,l]=T.useState(`front`),u=T.useRef(``);T.useEffect(()=>{s(n=>{let r=[...n];for(let t of e)for(let e of L)N[e.id]===t&&!r.includes(e.layer)&&r.push(e.layer);return t.length>0&&!r.includes(`skin`)&&r.push(`skin`),r.length===n.length?n:r})},[e,t]),T.useEffect(()=>{let n=[...e.flatMap(e=>R[e]??[]),...t];if(n.length===0)return;let r=n.join(`,`);if(u.current===r)return;u.current=r;let i=e=>n.some(t=>{let n=P.find(e=>e.id===t);if(n)return n.view===e;let r=B[t];return!r||r.includes(e)});if(!i(c)){let e=c===`front`?`back`:`front`;i(e)&&l(e)}},[e,t,c]);let d=V.jsxs(V.Fragment,{children:[a===`v7`?V.jsxs(`div`,{className:`body-map__mode`,children:[V.jsx(`span`,{className:`body-map__mode-tag`,children:`v7 预览`}),V.jsx(`a`,{className:`body-map__mode-link`,href:function(){let e=new URL(window.location.href);return e.searchParams.delete(`map`),`${e.pathname}${e.search}${e.hash}`}(),children:`切回 v6`})]}):null,V.jsx(`div`,{className:`body-map__ovl body-map__ovl--tl`,role:`group`,"aria-label":`解剖图层`,children:F.map(e=>V.jsxs(`button`,{type:`button`,className:[`body-map__ovl-btn`,o.includes(e.id)?`is-on`:``].filter(Boolean).join(` `),"aria-pressed":o.includes(e.id),onClick:()=>function(e){s(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])}(e.id),children:[V.jsx(`span`,{className:`body-map__ovl-dot body-map__ovl-dot--${e.id}`}),e.label,V.jsx(`span`,{className:`body-map__ovl-count`,children:e.count})]},e.id))}),V.jsx(`div`,{className:`body-map__ovl body-map__ovl--tr`,role:`group`,"aria-label":`视图`,children:[`front`,`back`].map(e=>V.jsx(`button`,{type:`button`,className:[`body-map__ovl-btn`,c===e?`is-on`:``].filter(Boolean).join(` `),"aria-pressed":c===e,onClick:()=>l(e),children:e===`front`?`正面`:`背面`},e))})]}),f={view:c,layers:o,activeSiteIds:e,skinRegionIds:t,hoverSite:n,onHover:r,onSelect:i};return a===`v7`?V.jsx(T.Suspense,{fallback:V.jsx(`div`,{className:`bm7 bm7--loading`,"aria-hidden":`true`}),children:V.jsx(Y,{...f,children:d})}):V.jsx(q,{...f,children:d})}var de=i({BodySitesPage:()=>X}),et=50,tt={encounter:`就诊`,report:`报告`,course:`疗程开始`};function X(){let{activePatient:t}=u(),i=t?.id,o=e(),[c,p]=h(),[_,v]=T.useState(null),x=d(()=>i?l(i):Promise.resolve([]),[i],[]),C=d(()=>i?s(i):Promise.resolve([]),[i],[]),E=d(()=>i?se(i):Promise.resolve([]),[i],[]),D=d(()=>i?oe(i):Promise.resolve([]),[i],[]),O=(x??[]).map(e=>e.id).join(`,`),k=d(()=>O?le(O.split(`,`)):Promise.resolve([]),[O],[]),A=x??[],j=c.get(`site`)??``,M=(c.get(`sites`)??``).split(`,`).map(e=>e.trim()).filter(Boolean),I=A.length>0?A.map(e=>e.primaryBodySiteId).find(e=>o.some(t=>t.id===e))??``:``,R=N[L[0]?.id??``]??`site:crown`,z=(c.get(`skin`)??``).split(`,`).map(e=>e.trim()).filter(e=>P.some(t=>t.id===e)),B=M.length>0?M:[j||I||R],H=B[0]??R,U=o.find(e=>e.id===H)?.displayName??L.find(e=>N[e.id]===H)?.name??`选择部位`,W=z,G=T.useMemo(()=>new Set(b(H,o)),[H,o]),K=A.filter(e=>G.has(e.primaryBodySiteId)),q=K.map(e=>e.id).join(`,`),J=new Set(q?q.split(`,`):[]),Y=y({problemIds:J,encounters:C??[],reports:E??[],courses:D??[]}),de=Y.map(e=>e.key).join(`|`),X=Y.filter(e=>e.type===`encounter`).map(e=>e.refId),nt=Y.filter(e=>e.type===`report`).map(e=>e.refId),rt=`${X.join(`,`)}|${nt.join(`,`)}`,it=d(()=>S(`encounter`,X),[rt],[]),at=d(()=>S(`report`,nt),[rt],[]),ot=[...it??[],...at??[]].filter(e=>e.kind===`photo`).sort((e,t)=>t.createdAt-e.createdAt),[st,ct]=T.useState(null),[Z,lt]=T.useState([]);T.useEffect(()=>{let e=ae(Y,null,et);lt(e.items),ct(e.nextCursor)},[de]);let ut=Y.length-Z.length,dt=(D??[]).filter(e=>e.problemId&&J.has(e.problemId)&&(e.status===`ongoing`||e.status===`asNeeded`)),en=te(C??[],J),Q=ee(k??[],J,A);function $(e,t){let n=t?P.find(e=>e.id===t):void 0;p(n?{sites:e,skin:n.id}:{site:e})}return V.jsxs(`div`,{className:`page page--sites`,children:[V.jsx(re,{title:`部位视图`,subtitle:`按部位找记录：进行中疗程置顶，关联问题独立成块，不混主时间轴。`,actions:V.jsx(r,{className:`btn btn--primary btn--sm`,to:`/problems/new?site=${H}`,children:`＋ 新建问题`})}),V.jsxs(`div`,{className:`site-layout`,children:[V.jsx(ue,{activeSiteIds:B,skinRegionIds:W,hoverSite:_,onHover:v,onSelect:$}),V.jsxs(`aside`,{className:`site-rail`,"aria-label":`部位目录与详情`,children:[V.jsx(`div`,{className:`v5-dir`,children:V.jsx(`div`,{className:`v5-dir__groups`,children:F.map(e=>{let t=L.filter(t=>t.layer===e.id);return V.jsxs(`section`,{className:`v5-dir__group`,children:[V.jsxs(`h3`,{className:`v5-dir__title`,children:[e.label,V.jsx(`span`,{className:`v5-dir__count`,children:t.length})]}),V.jsx(`ul`,{className:`v5-dir__list`,children:t.map(e=>{let t=N[e.id],n=t?function(e){let t=new Set(b(e,o));return A.filter(e=>t.has(e.primaryBodySiteId)).length}(t):0,r=!!t&&B.includes(t);return V.jsx(`li`,{children:V.jsxs(`button`,{type:`button`,className:[`v5-dir__item`,r?`v5-dir__item--active`:``].filter(Boolean).join(` `),"aria-pressed":r,onClick:()=>t&&$(t,e.id),onPointerEnter:()=>t&&v(t),onPointerLeave:()=>v(null),children:[V.jsx(`span`,{className:`v5-dir__code`,children:e.code}),V.jsx(`span`,{className:`v5-dir__name`,children:e.name}),n>0?V.jsx(`span`,{className:`v5-dir__badge`,children:n}):null]})},e.id)})})]},e.id)})})}),V.jsxs(`div`,{className:`site-detail`,children:[V.jsx(`h2`,{className:`site-panel__title`,children:U}),V.jsxs(`p`,{className:`site-panel__meta`,children:[K.length,` 个问题 · `,Y.length,` 条记录`]}),K.length>0?V.jsx(`div`,{className:`problem-chips`,children:K.map(e=>V.jsxs(r,{className:`problem-chip`,to:`/problems/${e.id}`,children:[V.jsx(`span`,{children:e.name}),V.jsx(m,{tone:e.status===`resolved`?`neutral`:`ok`,children:n[e.status]})]},e.id))}):V.jsx(`p`,{className:`card__empty`,children:`还没有问题，先建一个问题再挂到就诊或报告上。`}),V.jsx(r,{className:`btn btn--primary btn--sm`,to:`/problems/new?site=${H}`,children:`＋ 新建问题`})]})]}),V.jsx(`section`,{className:`site-records`,"aria-label":`该部位的记录`,children:K.length===0?V.jsx(ne,{title:`${U}还没有记录`,description:`先建一个问题并挂到就诊/报告上，这里就会出现时间轴。`,action:V.jsxs(`div`,{className:`empty__actions`,children:[V.jsx(r,{className:`btn btn--primary`,to:`/problems/new?site=${H}`,children:`新建问题`}),V.jsx(r,{className:`btn btn--secondary`,to:`/encounters/new`,children:`新建就诊`}),V.jsx(r,{className:`btn btn--secondary`,to:`/reports/new`,children:`归档报告`})]})}):V.jsxs(V.Fragment,{children:[dt.length>0?V.jsxs(w,{accent:!0,className:`pinned-courses`,children:[V.jsx(`p`,{className:`card__eyebrow`,children:`进行中疗程 · 置顶`}),V.jsx(`ul`,{className:`pinned-list`,children:dt.map(e=>V.jsxs(`li`,{className:`pinned-list__item`,children:[V.jsx(r,{className:`pinned-list__title`,to:`/courses/${e.id}`,children:e.drug.displayText}),V.jsx(`span`,{className:`pinned-list__meta`,children:a(e.startDate,e.expectedEndDate)}),V.jsx(`span`,{className:`pinned-list__freq`,children:ie(e)})]},e.id))})]}):null,Q.length>0?V.jsxs(w,{className:`related-block`,children:[V.jsxs(`div`,{className:`card__head`,children:[V.jsx(`h3`,{className:`card__title`,children:`关联问题`}),V.jsx(`span`,{className:`card__count`,children:Q.length})]}),V.jsx(`p`,{className:`card__hint`,children:`独立入口，不混进下方时间轴；两侧双向可见。`}),V.jsx(`ul`,{className:`related-list`,children:Q.map(e=>V.jsxs(`li`,{className:`related-list__item`,children:[V.jsxs(`div`,{children:[V.jsx(r,{className:`related-list__title`,to:`/problems/${e.other.id}`,children:e.other.name}),V.jsxs(`p`,{className:`related-list__meta`,children:[o.find(t=>t.id===e.other.primaryBodySiteId)?.displayName??`部位未识别`,` `,`· `,f[e.link.relationType]]}),e.link.note?V.jsx(`p`,{className:`related-list__note`,children:e.link.note}):null]}),V.jsx(r,{className:`btn btn--ghost btn--sm`,to:`/body-sites?site=${e.other.primaryBodySiteId}`,children:`进入部位`})]},e.link.id))})]}):null,V.jsxs(`section`,{className:`section`,children:[V.jsxs(`div`,{className:`section__head`,children:[V.jsx(`h2`,{className:`section__title`,children:`主时间轴`}),V.jsx(`span`,{className:`section__hint`,children:`就诊 / 报告 / 疗程起点混排，倒序`})]}),Y.length===0?V.jsx(`p`,{className:`card__empty`,children:`问题已建立，但还没有记录挂上来。编辑就诊或报告时选中它即可。`}):V.jsxs(V.Fragment,{children:[V.jsx(`ol`,{className:`timeline`,children:Z.map(e=>V.jsxs(`li`,{className:`timeline__item`,children:[V.jsx(`span`,{className:`timeline__dot`,"aria-hidden":`true`}),V.jsx(`time`,{className:`timeline__date`,dateTime:e.date,children:g(e.date)}),V.jsxs(r,{className:`timeline__card`,to:function(e,t){return e===`encounter`?`/encounters/${t}`:e===`report`?`/reports/${t}`:`/courses/${t}`}(e.type,e.refId),children:[V.jsxs(`span`,{className:`timeline__head`,children:[V.jsx(m,{tone:e.type===`course`?`ok`:`neutral`,children:tt[e.type]}),V.jsx(`span`,{className:`timeline__title`,children:e.title})]}),V.jsx(`span`,{className:`timeline__subtitle`,children:e.subtitle})]})]},e.key))}),V.jsxs(`div`,{className:`timeline__foot`,children:[V.jsxs(`span`,{className:`timeline__count`,children:[`已显示 `,Z.length,` / `,Y.length,` 条`]}),ut>0?V.jsxs(`button`,{type:`button`,className:`btn btn--secondary btn--sm`,onClick:function(){let e=ae(Y,st,et);lt(t=>[...t,...e.items]),ct(e.nextCursor)},children:[`加载更多（剩余 `,ut,`）`]}):null]})]})]}),ot.length>0?V.jsxs(`section`,{className:`section`,children:[V.jsxs(`div`,{className:`section__head`,children:[V.jsx(`h2`,{className:`section__title`,children:`部位照片`}),V.jsx(`span`,{className:`section__hint`,children:`挂在本部位就诊 / 报告上的照片`})]}),V.jsx(ce,{items:ot})]}):null,en.length>0?V.jsxs(w,{children:[V.jsxs(`div`,{className:`card__head`,children:[V.jsx(`h3`,{className:`card__title`,children:`诊治医生`}),V.jsx(`span`,{className:`card__hint`,children:`按该部位就诊次数 · 不排职称`})]}),V.jsx(`ul`,{className:`doctor-stats`,children:en.map(e=>V.jsxs(`li`,{className:`doctor-stats__item`,children:[V.jsx(`span`,{children:e.name}),V.jsxs(`span`,{children:[`×`,e.count,` · 最近 `,g(e.lastDate)]})]},e.name))})]}):null,V.jsxs(`p`,{className:`page-note`,children:[`共 `,Y.length,` 条记录；关联问题的记录不会出现在这里。`]})]})})]})]})}export{z as a,k as c,P as i,D as l,ue as n,A as o,N as r,O as s,de as t};
import{Dt as e,R as t,Rt as n,Tt as r,U as i,Yt as a,_n as o,cn as s,dn as c,gn as l,h as u,ln as d,pn as f,vn as p,zt as m}from"./index-DnlWjKdQ.js";import{t as h}from"./useBodySites-7mF6CxiQ.js";import{t as g}from"./Card-wYkMwFyA.js";import{t as ee}from"./EmptyState-B9HZ8EPi.js";import{t as te}from"./PageHeader-cf-cIzef.js";import{a as ne,c as re,i as ie,l as _,o as ae,s as oe}from"./problem-links-PZg71sAI.js";import{r as se}from"./phases-DBGisndk.js";import{t as v}from"./pagination-Bti4u3YP.js";import{a as ce}from"./courses-CC4tLVxz.js";import{i as le}from"./reports-Dns_yNoL.js";import{t as y}from"./attachments-3oT3mv8r.js";var b=p(o(),1),x=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 700" role="group" aria-labelledby="bmTitle bmDesc" class="body-map" data-bm-root="true" data-view="front" data-layer="both">
  <title id="bmTitle">人体器官部位图 · 正面 / 背面（17 个器官）</title>
  <desc id="bmDesc">桌面优先的器官级人体图，体表与内脏双层。正面显示甲状腺、肺、心、肝、胆囊、胃、脾、胰、小肠、大肠、膀胱、子宫与卵巢；背面显示双肾与输尿管。按系统配色：心血管红、呼吸蓝、消化琥珀、泌尿生殖紫、内分泌青。选中器官为渐变填充加发光，可与右侧器官列表双向联动。</desc>

  <defs>
    <linearGradient id="gCardio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F87171"/><stop offset="1" stop-color="#DC2626"/></linearGradient>
    <linearGradient id="gResp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="#3B82F6"/></linearGradient>
    <linearGradient id="gDigest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCD34D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>
    <linearGradient id="gUrin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4B5FD"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient>
    <linearGradient id="gEndo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5EEAD4"/><stop offset="1" stop-color="#0D9488"/></linearGradient>
  </defs>

  <style>
    .body-map{
      --skin:#F4F8FD; --skin-line:#CFDDED; --anatomy:#DFEAF7; --ink:#0F172A; --ink-4:#8C9AB0;
      font-family:"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
    }
    .skin{fill:var(--skin);stroke:var(--skin-line);stroke-width:1.4;stroke-linejoin:round}
    .anatomy{fill:none;stroke:var(--anatomy);stroke-width:1;stroke-linecap:round}
    .body-map[data-layer="organs"] .layer--surface .skin{fill:none;stroke-dasharray:3 4}
    .body-map[data-layer="surface"] .layer--organs{display:none}
    .body-map[data-view="front"] .bm-view[data-view="back"]{display:none}
    .body-map[data-view="back"] .bm-view[data-view="front"]{display:none}

    .organ{stroke-width:1.4;cursor:pointer;outline:none;
      transition:fill .16s ease,stroke .16s ease,stroke-width .16s ease}
    .organ[data-system="cardio"]{--c:#DC2626;--soft:#FEE2E2;--mid:#FCA5A5;--grad:url(#gCardio);--glow:rgba(220,38,38,.38)}
    .organ[data-system="resp"]{--c:#2563EB;--soft:#DBEAFE;--mid:#93C5FD;--grad:url(#gResp);--glow:rgba(37,99,235,.38)}
    .organ[data-system="digest"]{--c:#B45309;--soft:#FEF3C7;--mid:#FCD34D;--grad:url(#gDigest);--glow:rgba(245,158,11,.4)}
    .organ[data-system="urin"]{--c:#6D28D9;--soft:#EDE9FE;--mid:#C4B5FD;--grad:url(#gUrin);--glow:rgba(124,58,237,.38)}
    .organ[data-system="endo"]{--c:#0F766E;--soft:#CCFBF1;--mid:#5EEAD4;--grad:url(#gEndo);--glow:rgba(13,148,136,.38)}
    .organ{fill:var(--soft);stroke:var(--c);stroke-opacity:.5}
    .organ:hover,.organ:focus-visible{fill:var(--mid);stroke-opacity:1;stroke-width:1.8}
    .organ.is-active{fill:var(--grad);stroke:var(--c);stroke-opacity:1;stroke-width:2;
      filter:drop-shadow(0 0 5px var(--glow))}
    .organ--deep{fill:#FDE68A}
    .organ--tube{fill:none;stroke:var(--c);stroke-opacity:.6;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
    .organ--tube .cap{fill:var(--c);stroke:none}
    .organ--tube:hover,.organ--tube:focus-visible{stroke:var(--mid);stroke-opacity:1;stroke-width:9.5}
    .organ--tube.is-active{stroke:var(--grad);stroke-opacity:1;stroke-width:10;
      filter:drop-shadow(0 0 5px var(--glow))}
    .organ--ghost{opacity:.34}

    .lbl{--c:#475569;cursor:pointer;outline:none}
    .lbl[data-system="cardio"]{--c:#DC2626}
    .lbl[data-system="resp"]{--c:#2563EB}
    .lbl[data-system="digest"]{--c:#B45309}
    .lbl[data-system="urin"]{--c:#6D28D9}
    .lbl[data-system="endo"]{--c:#0F766E}
    .lbl text{font-size:11px;font-weight:500;fill:var(--c);letter-spacing:.04em}
    .lbl .lead{stroke:#C3D2E4;stroke-width:1;fill:none}
    .lbl .dot{fill:var(--c);stroke:none}
    .lbl:hover text,.lbl:focus-visible text,.lbl.is-active text{font-weight:700}
    .lbl:hover .lead,.lbl:focus-visible .lead,.lbl.is-active .lead{stroke:var(--c);stroke-width:1.4}

    .bm-cap{font:600 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;fill:#8C9AB0;letter-spacing:.16em}
    .bm-note{font:400 8.5px/1.4 "PingFang SC","Noto Sans SC",system-ui,sans-serif;fill:#A7B3C4;letter-spacing:.02em}
    .lg text{font:500 10.5px/1 "PingFang SC","Noto Sans SC",system-ui,sans-serif;fill:#475569;letter-spacing:.02em}
    .lg .k{stroke:#fff;stroke-width:1}
    @media (prefers-reduced-motion:reduce){.organ{transition:none}}
  </style>

  <!-- 视图标题 -->
  <g class="bm-view" data-view="front">
    <text class="bm-cap" x="28" y="34">正面 / ANTERIOR</text>
  </g>
  <g class="bm-view" data-view="back">
    <text class="bm-cap" x="28" y="34">背面 / POSTERIOR</text>
  </g>
  <text class="bm-cap" x="532" y="34" text-anchor="end">ORGAN MAP / V4</text>

  <!-- ================= 体表层 ================= -->
  <g class="layer layer--surface">
    <ellipse class="skin" cx="280" cy="84" rx="43" ry="51"/>
    <rect class="skin" x="262" y="126" width="36" height="44" rx="10"/>
    <path class="skin" d="M280 160 L324 163 C348 167 358 180 362 202 C366 226 367 252 366 278 C359 304 356 332 354 358 C352 384 352 410 354 436 C356 462 357 488 355 512 C353 536 344 554 326 561 L280 568 L234 561 C216 554 207 536 205 512 C203 488 204 462 206 436 C208 410 208 384 206 358 C204 332 197 304 194 278 C193 252 194 226 198 202 C202 180 212 167 236 163 Z"/>
    <path class="skin" d="M238 168 C218 171 206 184 198 206 C190 228 184 250 178 272 L192 278 C198 256 204 234 212 214 C219 197 228 187 242 183 Z"/>
    <path class="skin" d="M322 168 C342 171 354 184 362 206 C370 228 376 250 382 272 L368 278 C362 256 356 234 348 214 C341 197 332 187 318 183 Z"/>

    <g class="bm-view" data-view="front">
      <g class="anatomy">
        <path d="M254 176 C266 170 294 170 306 176"/>
        <path d="M280 182 L280 300"/>
        <path d="M280 200 C262 202 246 210 236 224"/>
        <path d="M280 200 C298 202 314 210 324 224"/>
        <path d="M280 228 C259 230 242 239 231 255"/>
        <path d="M280 228 C301 230 318 239 329 255"/>
        <path d="M280 256 C258 258 240 268 228 286"/>
        <path d="M280 256 C302 258 320 268 332 286"/>
        <path d="M280 284 C258 286 240 296 229 314"/>
        <path d="M280 284 C302 286 320 296 331 314"/>
        <circle cx="280" cy="472" r="2.6"/>
      </g>
    </g>

    <g class="bm-view" data-view="back">
      <g class="anatomy">
        <rect x="272" y="178" width="16" height="292" rx="8" fill="#E9F1FA" stroke="#D3DFEE" stroke-width="1.2"/>
        <path d="M272 206 H288 M272 230 H288 M272 254 H288 M272 278 H288 M272 302 H288 M272 326 H288 M272 350 H288 M272 374 H288 M272 398 H288 M272 422 H288 M272 446 H288" stroke="#DCE8F5" stroke-width="1"/>
        <path d="M230 214 C238 222 241 242 240 264" stroke="#DCE8F5"/>
        <path d="M330 214 C322 222 319 242 320 264" stroke="#DCE8F5"/>
      </g>
    </g>
  </g>

  <!-- ================= 正面器官 ================= -->
  <g class="layer layer--organs bm-view" data-view="front">
    <!-- 肺 -->
    <g class="organ" data-site="lung_right" data-system="resp" data-view="front" tabindex="0" role="button" aria-label="右肺：呼吸系统">
      <path d="M268 198 C256 184 240 184 231 198 C222 213 220 244 223 272 C226 300 232 322 241 332 C250 342 262 338 265 324 L268 210 Z"/>
    </g>
    <g class="organ" data-site="lung_left" data-system="resp" data-view="front" tabindex="0" role="button" aria-label="左肺：呼吸系统">
      <path d="M292 198 C304 184 320 184 329 198 C338 213 340 244 337 272 C334 300 328 322 319 332 C310 342 298 338 295 324 L294 302 C306 294 310 282 305 270 C299 257 294 240 294 220 Z"/>
    </g>
    <!-- 肝脏 -->
    <g class="organ" data-site="liver" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="肝脏：消化系统">
      <path d="M210 330 C238 318 272 316 298 324 C306 327 310 336 306 344 C300 358 288 366 272 368 L228 368 C216 368 208 360 208 348 C208 340 208 334 210 330 Z"/>
      <path d="M252 320 C254 336 252 352 248 366" fill="none" stroke="#B45309" stroke-opacity=".3" stroke-width="1"/>
    </g>
    <!-- 大肠 -->
    <g class="organ organ--tube" data-site="large_intestine" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="大肠：消化系统">
      <path d="M232 458 L232 404 C232 398 238 394 246 394 L314 394 C322 394 328 398 328 404 L328 452 C328 464 320 474 306 480 L292 482"/>
      <circle class="cap" cx="232" cy="462" r="6"/>
    </g>
    <!-- 小肠 -->
    <g class="organ organ--tube" data-site="small_intestine" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="小肠：消化系统">
      <path d="M258 410 C274 402 293 406 297 416 C301 426 287 432 275 429 C261 426 252 434 256 444 C260 454 277 452 289 446 C301 440 311 448 305 458 C299 466 283 466 271 461"/>
    </g>
    <!-- 胰腺 -->
    <g class="organ" data-site="pancreas" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="胰腺：消化系统">
      <path d="M236 392 C252 385 272 384 292 389 C302 391 310 394 316 399 C309 407 298 409 288 406 C272 402 254 400 240 399 Z"/>
    </g>
    <!-- 胆囊 -->
    <g class="organ" data-site="gallbladder" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="胆囊：消化系统">
      <path d="M252 364 C259 364 264 370 264 377 C264 384 258 389 252 389 C246 389 240 384 240 377 C240 370 245 364 252 364 Z"/>
    </g>
    <!-- 胃 -->
    <g class="organ" data-site="stomach" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="胃：消化系统">
      <path d="M316 326 C328 323 338 332 339 346 C340 362 333 380 321 386 C311 390 303 384 302 374 C301 362 306 348 310 336 C311 331 313 327 316 326 Z"/>
      <path d="M303 383 C299 388 297 392 297 396" fill="none" stroke="#B45309" stroke-opacity=".5" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <!-- 脾脏 -->
    <g class="organ organ--deep" data-site="spleen" data-system="digest" data-view="front" tabindex="0" role="button" aria-label="脾脏：消化系统">
      <path d="M348 326 C357 324 363 332 362 343 C361 354 354 363 345 364 C339 364 335 358 336 350 C337 339 341 329 348 326 Z"/>
    </g>
    <!-- 子宫与输卵管 -->
    <g class="organ" data-site="uterus" data-system="urin" data-view="front" tabindex="0" role="button" aria-label="子宫：泌尿生殖系统">
      <path d="M280 464 C286 464 290 469 290 475 C290 482 286 488 280 494 C274 488 270 482 270 475 C270 469 274 464 280 464 Z"/>
      <path d="M277 492 L283 492 L280 500 Z"/>
      <path d="M272 468 C265 463 258 460 253 461" fill="none" stroke="#6D28D9" stroke-opacity=".45" stroke-width="1.6"/>
      <path d="M288 468 C295 463 302 460 307 461" fill="none" stroke="#6D28D9" stroke-opacity=".45" stroke-width="1.6"/>
    </g>
    <g class="organ" data-site="ovary_left" data-system="urin" data-view="front" tabindex="0" role="button" aria-label="左卵巢：泌尿生殖系统">
      <ellipse cx="310" cy="461" rx="3" ry="5" transform="rotate(-16 310 461)"/>
    </g>
    <g class="organ" data-site="ovary_right" data-system="urin" data-view="front" tabindex="0" role="button" aria-label="右卵巢：泌尿生殖系统">
      <ellipse cx="250" cy="461" rx="3" ry="5" transform="rotate(16 250 461)"/>
    </g>
    <!-- 膀胱 -->
    <g class="organ" data-site="bladder" data-system="urin" data-view="front" tabindex="0" role="button" aria-label="膀胱：泌尿生殖系统">
      <path d="M280 510 C293 510 301 518 301 527 C301 538 292 544 280 548 C268 544 259 538 259 527 C259 518 267 510 280 510 Z"/>
    </g>
    <!-- 心脏 -->
    <g class="organ is-active" data-site="heart" data-system="cardio" data-view="front" tabindex="0" role="button" aria-label="心脏：心血管系统">
      <path d="M292 242 C304 236 316 242 320 254 C324 268 316 282 306 292 C300 298 295 303 292 308 C287 300 278 291 272 282 C266 272 265 260 271 252 C275 245 284 243 292 242 Z"/>
    </g>
    <!-- 甲状腺 -->
    <g class="organ" data-site="thyroid" data-system="endo" data-view="front" tabindex="0" role="button" aria-label="甲状腺：内分泌系统">
      <path d="M272 136 C266 136 262 142 262 150 C262 158 266 164 272 164 C277 164 280 160 280 154 L280 146 C280 140 277 136 272 136 Z"/>
      <path d="M288 136 C294 136 298 142 298 150 C298 158 294 164 288 164 C283 164 280 160 280 154 L280 146 C280 140 283 136 288 136 Z"/>
      <rect x="276" y="146" width="8" height="9" rx="2"/>
    </g>

    <!-- 标注 -->
    <g class="lbl" data-site="thyroid" data-system="endo"><path class="lead" d="M104 152 L258 152"/><circle class="dot" cx="258" cy="152" r="2"/><text x="56" y="156">甲状腺</text></g>
    <g class="lbl" data-site="lung_right" data-system="resp"><path class="lead" d="M104 212 L226 212"/><circle class="dot" cx="226" cy="212" r="2"/><text x="56" y="216">右肺</text></g>
    <g class="lbl" data-site="liver" data-system="digest"><path class="lead" d="M104 336 L212 336"/><circle class="dot" cx="212" cy="336" r="2"/><text x="56" y="340">肝脏</text></g>
    <g class="lbl" data-site="gallbladder" data-system="digest"><path class="lead" d="M104 376 L240 376"/><circle class="dot" cx="240" cy="376" r="2"/><text x="56" y="380">胆囊</text></g>
    <g class="lbl" data-site="small_intestine" data-system="digest"><path class="lead" d="M104 436 L254 436"/><circle class="dot" cx="254" cy="436" r="2"/><text x="56" y="440">小肠</text></g>
    <g class="lbl" data-site="bladder" data-system="urin"><path class="lead" d="M104 528 L256 528"/><circle class="dot" cx="256" cy="528" r="2"/><text x="56" y="532">膀胱</text></g>

    <g class="lbl" data-site="lung_left" data-system="resp"><path class="lead" d="M452 212 L336 212"/><circle class="dot" cx="336" cy="212" r="2"/><text x="504" y="216" text-anchor="end">左肺</text></g>
    <g class="lbl is-active" data-site="heart" data-system="cardio"><path class="lead" d="M452 264 L322 264"/><circle class="dot" cx="322" cy="264" r="2"/><text x="504" y="268" text-anchor="end">心脏</text></g>
    <g class="lbl" data-site="stomach" data-system="digest"><path class="lead" d="M452 332 L340 332"/><circle class="dot" cx="340" cy="332" r="2"/><text x="504" y="336" text-anchor="end">胃</text></g>
    <g class="lbl" data-site="spleen" data-system="digest"><path class="lead" d="M452 348 L356 348"/><circle class="dot" cx="356" cy="348" r="2"/><text x="504" y="352" text-anchor="end">脾脏</text></g>
    <g class="lbl" data-site="pancreas" data-system="digest"><path class="lead" d="M452 396 L306 396"/><circle class="dot" cx="306" cy="396" r="2"/><text x="504" y="400" text-anchor="end">胰腺</text></g>
    <g class="lbl" data-site="large_intestine" data-system="digest"><path class="lead" d="M452 440 L332 440"/><circle class="dot" cx="332" cy="440" r="2"/><text x="504" y="444" text-anchor="end">大肠</text></g>
    <g class="lbl" data-site="uterus" data-system="urin"><path class="lead" d="M452 484 L292 482"/><circle class="dot" cx="292" cy="482" r="2"/><text x="504" y="488" text-anchor="end">子宫·卵巢</text></g>
  </g>

  <!-- ================= 背面器官 ================= -->
  <g class="layer layer--organs bm-view" data-view="back">
    <g class="organ--ghost">
      <g class="organ" data-site="lung_right" data-system="resp" data-view="back" tabindex="0" role="button" aria-label="右肺（后）：呼吸系统">
        <path d="M268 198 C256 184 240 184 231 198 C222 213 220 244 223 272 C226 300 232 322 241 332 C250 342 262 338 265 324 L268 210 Z"/>
      </g>
      <g class="organ" data-site="lung_left" data-system="resp" data-view="back" tabindex="0" role="button" aria-label="左肺（后）：呼吸系统">
        <path d="M292 198 C304 184 320 184 329 198 C338 213 340 244 337 272 C334 300 328 322 319 332 C310 342 298 338 295 324 L294 302 C306 294 310 282 305 270 C299 257 294 240 294 220 Z"/>
      </g>
    </g>

    <!-- 右肾 -->
    <g class="organ" data-site="kidney_right" data-system="urin" data-view="back" tabindex="0" role="button" aria-label="右肾：泌尿生殖系统">
      <path d="M250 376 C264 374 275 384 276 397 C276 403 273 407 266 409 C273 412 276 418 273 425 C269 434 258 439 248 434 C237 428 232 414 234 401 C236 389 242 379 250 376 Z"/>
      <path d="M271 421 C271 450 276 478 280 502" fill="none" stroke="#8B5CF6" stroke-opacity=".65" stroke-width="2.2"/>
    </g>
    <!-- 左肾 -->
    <g class="organ" data-site="kidney_left" data-system="urin" data-view="back" tabindex="0" role="button" aria-label="左肾：泌尿生殖系统">
      <path d="M310 376 C296 374 285 384 284 397 C284 403 287 407 294 409 C287 412 284 418 287 425 C291 434 302 439 312 434 C323 428 328 414 326 401 C324 389 318 379 310 376 Z"/>
      <path d="M289 421 C289 450 284 478 280 502" fill="none" stroke="#8B5CF6" stroke-opacity=".65" stroke-width="2.2"/>
    </g>
    <!-- 膀胱（后位投影） -->
    <g class="organ" data-site="bladder" data-system="urin" data-view="back" tabindex="0" role="button" aria-label="膀胱（后）：泌尿生殖系统">
      <path d="M280 510 C293 510 301 518 301 527 C301 538 292 544 280 548 C268 544 259 538 259 527 C259 518 267 510 280 510 Z"/>
    </g>

    <g class="lbl" data-site="kidney_right" data-system="urin"><path class="lead" d="M104 400 L236 400"/><circle class="dot" cx="236" cy="400" r="2"/><text x="56" y="404">右肾</text></g>
    <g class="lbl" data-site="kidney_left" data-system="urin"><path class="lead" d="M452 400 L324 400"/><circle class="dot" cx="324" cy="400" r="2"/><text x="504" y="404" text-anchor="end">左肾</text></g>
    <text class="bm-note" x="280" y="590" text-anchor="middle">背面显示双肾与输尿管；肺为后位投影</text>
  </g>

  <!-- 图注 -->
  <g class="lg">
    <circle class="k" cx="44" cy="628" r="4.5" fill="#DC2626"/><text x="54" y="632">心血管</text>
    <circle class="k" cx="146" cy="628" r="4.5" fill="#2563EB"/><text x="156" y="632">呼吸</text>
    <circle class="k" cx="228" cy="628" r="4.5" fill="#F59E0B"/><text x="238" y="632">消化</text>
    <circle class="k" cx="320" cy="628" r="4.5" fill="#8B5CF6"/><text x="330" y="632">泌尿生殖</text>
    <circle class="k" cx="434" cy="628" r="4.5" fill="#0D9488"/><text x="444" y="632">内分泌</text>
  </g>
  <text class="bm-note" x="28" y="684">器官形状为自绘示意，用于部位索引与记录归类，不作为解剖定位或诊断依据。</text>
  <text class="bm-note" x="532" y="684" text-anchor="end">SELF-DRAWN · NO THIRD-PARTY ASSETS</text>
  <script><![CDATA[
  (function(){
    var s = document.currentScript;
    if (!s) return;
    var root = s.ownerSVGElement || s.parentNode;
    function act(id){
      root.querySelectorAll('[data-site]').forEach(function(el){
        el.classList.toggle('is-active', el.getAttribute('data-site') === id);
      });
    }
    root.querySelectorAll('[data-site]').forEach(function(el){
      el.addEventListener('click', function(){ act(el.getAttribute('data-site')); });
      el.addEventListener('mouseenter', function(){ act(el.getAttribute('data-site')); });
    });
  })();
  ]]><\/script>
</svg>
`,S={heart:`site:heart`,lung_left:`site:lung`,lung_right:`site:lung`,liver:`site:liver`,gallbladder:`site:gallbladder`,spleen:`site:spleen`,stomach:`site:stomach`,pancreas:`site:pancreas`,small_intestine:`site:small-intestine`,large_intestine:`site:large-intestine`,kidney_left:`site:kidney`,kidney_right:`site:kidney`,bladder:`site:bladder`,thyroid:`site:thyroid`,uterus:`site:uterus`,ovary_left:`site:ovary`,ovary_right:`site:ovary`},C=[`site:heart`,`site:lung`,`site:liver`,`site:gallbladder`,`site:spleen`,`site:stomach`,`site:pancreas`,`site:small-intestine`,`site:large-intestine`,`site:kidney`,`site:bladder`],w=c(),T=`
  svg { display: block; width: 100%; height: auto; }
  /* 标签字号跟着图的实际渲染尺寸走：手机放大、桌面收紧，保证不重叠又看得清。 */
  .lbl text { font-size: 20px; }
  .lbl .dot { r: 2.8px; }
  .lg text { font-size: 17px; }
  .lg circle { r: 6.5px; }
  /* 胃与脾的标签间距只有 16 单位，脾下移让出呼吸区。 */
  [data-site="spleen"].lbl { transform: translateY(18px); }
  .bm-note, .bm-cap { display: none; }
  .organ.is-peer { stroke-opacity: 1; stroke-width: 1.8; }
  .organ--tube.is-peer { stroke-opacity: 1; }
  .lbl.is-peer text { font-weight: 700; }
  .lbl.is-peer .lead { stroke-width: 1.4; }
  @media (min-width: 720px) {
    .lbl text { font-size: 15px; }
    .lbl .dot { r: 2.2px; }
    .lg text { font-size: 14px; }
  }
  @media (min-width: 1200px) {
    .lbl text { font-size: 13.5px; }
    .lg text { font-size: 12.5px; }
  }
`;function E({view:e,activeSites:t,hoverSite:n,onHover:r,onSelect:i}){let a=b.useRef(null),o=b.useRef(null),s=b.useRef({onHover:r,onSelect:i});return b.useEffect(()=>{s.current={onHover:r,onSelect:i}},[r,i]),b.useEffect(()=>{let e=a.current;if(!e)return;let t=e.shadowRoot??e.attachShadow({mode:`open`});t.innerHTML=x;let n=document.createElement(`style`);n.textContent=T,t.appendChild(n),o.current=t;let r=e=>e instanceof Element?e.closest(`[data-site]`):null;function i(e){let t=r(e);return t?S[t.getAttribute(`data-site`)??``]??null:null}function c(e){if(!(e instanceof PointerEvent)||r(e.target)===r(e.relatedTarget))return;let t=i(e.target);t&&s.current.onHover(t)}function l(e){e instanceof PointerEvent&&r(e.target)!==r(e.relatedTarget)&&r(e.target)&&s.current.onHover(null)}function u(e){let t=i(e.target);t&&s.current.onSelect(t)}function d(e){if(!(e instanceof KeyboardEvent)||e.key!==`Enter`&&e.key!==` `)return;let t=i(e.target);t&&(e.preventDefault(),s.current.onSelect(t))}return t.addEventListener(`pointerover`,c),t.addEventListener(`pointerout`,l),t.addEventListener(`click`,u),t.addEventListener(`keydown`,d),()=>{t.removeEventListener(`pointerover`,c),t.removeEventListener(`pointerout`,l),t.removeEventListener(`click`,u),t.removeEventListener(`keydown`,d)}},[]),b.useEffect(()=>{let r=o.current;if(!r)return;let i=r.querySelector(`svg`);if(i){i.setAttribute(`data-view`,e),i.setAttribute(`data-layer`,`organs`);for(let e of r.querySelectorAll(`[data-site]`)){let r=S[e.getAttribute(`data-site`)??``],i=!!r&&t.has(r);e.classList.toggle(`is-active`,i),e.classList.toggle(`is-peer`,!!r&&n===r&&!i)}}},[e,t,n]),w.jsx(`div`,{className:`body-map__ui`,ref:a,role:`group`,"aria-label":`人体器官示意图`})}function D({siteId:e,label:t,active:n,hovered:r,hasRecords:i,onSelect:a,onHover:o,children:s}){let c=[`body-map__region`,n?`body-map__region--active`:``,r?`body-map__region--hover`:``,i?`body-map__region--has`:``].filter(Boolean).join(` `);return w.jsxs(`g`,{className:c,role:`button`,tabIndex:0,"aria-label":t,"aria-pressed":n,onClick:()=>a(e),onKeyDown:function(t){(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),a(e))},onPointerEnter:()=>o(e),onPointerLeave:()=>o(null),onFocus:()=>o(e),onBlur:()=>o(null),children:[w.jsx(`title`,{children:t}),s]})}function O({sites:e,activeSiteId:t,hoverSiteId:n,countFor:r,onHover:i,onSelect:a}){let o=t=>e.find(e=>e.id===t)?.displayName??`部位`,s=n=>_(n,e).includes(t),c=t=>n?_(t,e).includes(n):!1,l=e=>r?r(e)>0:!1,[u,d]=b.useState(()=>C.includes(t)?`organs`:`surface`),[f,p]=b.useState(`front`),m=new Set(C.filter(e=>s(e)));function h(e,t){return w.jsx(D,{siteId:e,label:o(e),active:s(e),hovered:c(e),hasRecords:l(e),onSelect:a,onHover:i,children:t})}let g=w.jsxs(`g`,{className:`body-map__figure`,children:[w.jsx(`ellipse`,{cx:`60`,cy:`28`,rx:`18`,ry:`22`}),w.jsx(`rect`,{x:`54`,y:`47`,width:`12`,height:`12`,rx:`4`}),w.jsx(`path`,{d:`M40 64 Q60 57 80 64 L84 112 Q86 127 80 140 L40 140 Q34 127 36 112 Z`}),w.jsx(`rect`,{x:`22`,y:`66`,width:`12`,height:`88`,rx:`6`}),w.jsx(`rect`,{x:`86`,y:`66`,width:`12`,height:`88`,rx:`6`}),w.jsx(`ellipse`,{cx:`28`,cy:`158`,rx:`6`,ry:`8`}),w.jsx(`ellipse`,{cx:`92`,cy:`158`,rx:`6`,ry:`8`}),w.jsx(`rect`,{x:`46`,y:`136`,width:`12`,height:`98`,rx:`6`}),w.jsx(`rect`,{x:`62`,y:`136`,width:`12`,height:`98`,rx:`6`}),w.jsx(`ellipse`,{cx:`52`,cy:`240`,rx:`7`,ry:`5`}),w.jsx(`ellipse`,{cx:`68`,cy:`240`,rx:`7`,ry:`5`})]});return w.jsxs(`section`,{className:`body-map`,"aria-label":`人体部位示意图`,children:[w.jsx(`svg`,{className:`body-map__defs`,"aria-hidden":`true`,focusable:`false`,children:w.jsx(`defs`,{children:w.jsxs(`linearGradient`,{id:`body-map-active`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[w.jsx(`stop`,{offset:`0%`,stopColor:`#0ea5e9`}),w.jsx(`stop`,{offset:`100%`,stopColor:`#14b8a6`})]})})}),w.jsxs(`div`,{className:`body-map__toolbar`,children:[w.jsxs(`div`,{className:`body-map__layers`,role:`group`,"aria-label":`人体图层`,children:[w.jsx(`button`,{type:`button`,className:u===`surface`?`body-map__layer body-map__layer--active`:`body-map__layer`,"aria-pressed":u===`surface`,onClick:()=>d(`surface`),children:`体表`}),w.jsx(`button`,{type:`button`,className:u===`organs`?`body-map__layer body-map__layer--active`:`body-map__layer`,"aria-pressed":u===`organs`,onClick:()=>d(`organs`),children:`内脏`})]}),u===`organs`?w.jsxs(`div`,{className:`body-map__layers`,role:`group`,"aria-label":`器官视图`,children:[w.jsx(`button`,{type:`button`,className:f===`front`?`body-map__layer body-map__layer--active`:`body-map__layer`,"aria-pressed":f===`front`,onClick:()=>p(`front`),children:`正面`}),w.jsx(`button`,{type:`button`,className:f===`back`?`body-map__layer body-map__layer--active`:`body-map__layer`,"aria-pressed":f===`back`,onClick:()=>p(`back`),children:`背面`})]}):null]}),u===`surface`?w.jsxs(w.Fragment,{children:[w.jsxs(`div`,{className:`body-map__view`,children:[w.jsx(`p`,{className:`body-map__label`,children:`正面`}),w.jsxs(`svg`,{viewBox:`0 0 120 260`,role:`group`,"aria-label":`人体正面`,children:[g,h(`site:head-face`,w.jsx(`ellipse`,{cx:`60`,cy:`28`,rx:`18`,ry:`22`})),h(`site:eye`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`52`,cy:`27`,rx:`4`,ry:`3.2`}),w.jsx(`ellipse`,{cx:`68`,cy:`27`,rx:`4`,ry:`3.2`})]})),h(`site:ent`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`40.5`,cy:`30`,rx:`3`,ry:`6`}),w.jsx(`ellipse`,{cx:`79.5`,cy:`30`,rx:`3`,ry:`6`}),w.jsx(`path`,{d:`M60 31 L57 37 L63 37 Z`})]})),h(`site:oral-dental`,w.jsx(`rect`,{x:`52`,y:`41`,width:`16`,height:`6`,rx:`3`})),h(`site:endocrine-metabolic`,w.jsx(`ellipse`,{cx:`60`,cy:`54`,rx:`7`,ry:`4`})),h(`site:neck-shoulder`,w.jsx(`rect`,{x:`32`,y:`60`,width:`56`,height:`12`,rx:`6`})),h(`site:respiratory`,w.jsx(`ellipse`,{cx:`60`,cy:`86`,rx:`19`,ry:`18`})),h(`site:cardiovascular`,w.jsx(`ellipse`,{cx:`55.5`,cy:`87`,rx:`9`,ry:`8`})),h(`site:breast`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`48`,cy:`97`,rx:`7`,ry:`6`}),w.jsx(`ellipse`,{cx:`72`,cy:`97`,rx:`7`,ry:`6`})]})),h(`site:digestive`,w.jsx(`ellipse`,{cx:`60`,cy:`116`,rx:`17`,ry:`13`})),h(`site:hepatobiliary-pancreas`,w.jsx(`ellipse`,{cx:`51`,cy:`111`,rx:`6`,ry:`5`})),h(`site:urinary`,w.jsx(`ellipse`,{cx:`60`,cy:`130`,rx:`14`,ry:`7`})),h(`site:reproductive`,w.jsx(`ellipse`,{cx:`60`,cy:`141`,rx:`13`,ry:`6`})),h(`site:bone-joint`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`28`,cy:`121`,rx:`6`,ry:`6`}),w.jsx(`ellipse`,{cx:`92`,cy:`121`,rx:`6`,ry:`6`}),w.jsx(`ellipse`,{cx:`52`,cy:`196`,rx:`7`,ry:`7`}),w.jsx(`ellipse`,{cx:`68`,cy:`196`,rx:`7`,ry:`7`})]}))]})]}),w.jsxs(`div`,{className:`body-map__view`,children:[w.jsx(`p`,{className:`body-map__label`,children:`背面`}),w.jsxs(`svg`,{viewBox:`0 0 120 260`,role:`group`,"aria-label":`人体背面`,children:[g,h(`site:head-face`,w.jsx(`ellipse`,{cx:`60`,cy:`28`,rx:`18`,ry:`22`})),h(`site:neck-shoulder`,w.jsx(`rect`,{x:`32`,y:`60`,width:`56`,height:`14`,rx:`7`})),h(`site:respiratory`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`52`,cy:`86`,rx:`11`,ry:`16`}),w.jsx(`ellipse`,{cx:`68`,cy:`86`,rx:`11`,ry:`16`})]})),h(`site:urinary`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`50`,cy:`106`,rx:`4.5`,ry:`8`}),w.jsx(`ellipse`,{cx:`70`,cy:`106`,rx:`4.5`,ry:`8`})]})),h(`site:low-back`,w.jsx(`ellipse`,{cx:`60`,cy:`119`,rx:`15`,ry:`11`})),h(`site:muscle-soft-tissue`,w.jsxs(w.Fragment,{children:[w.jsx(`rect`,{x:`46`,y:`148`,width:`12`,height:`30`,rx:`6`}),w.jsx(`rect`,{x:`62`,y:`148`,width:`12`,height:`30`,rx:`6`})]})),h(`site:bone-joint`,w.jsxs(w.Fragment,{children:[w.jsx(`ellipse`,{cx:`28`,cy:`121`,rx:`6`,ry:`6`}),w.jsx(`ellipse`,{cx:`92`,cy:`121`,rx:`6`,ry:`6`}),w.jsx(`ellipse`,{cx:`52`,cy:`196`,rx:`7`,ry:`7`}),w.jsx(`ellipse`,{cx:`68`,cy:`196`,rx:`7`,ry:`7`})]}))]})]})]}):w.jsxs(w.Fragment,{children:[w.jsx(`div`,{className:`body-map__view body-map__view--wide`,children:w.jsx(E,{view:f,activeSites:m,hoverSite:n,onHover:i,onSelect:a})}),w.jsx(`div`,{className:`body-map__chips`,role:`group`,"aria-label":`器官列表`,children:C.map(e=>{let t=r?r(e):0,n=[`organ-chip`,s(e)?`organ-chip--active`:``,c(e)?`organ-chip--hover`:``,t>0?`organ-chip--has`:``].filter(Boolean).join(` `);return w.jsxs(`button`,{type:`button`,className:n,"aria-pressed":s(e),onClick:()=>a(e),onPointerEnter:()=>i(e),onPointerLeave:()=>i(null),onFocus:()=>i(e),onBlur:()=>i(null),children:[o(e),t>0?w.jsx(`span`,{className:`organ-chip__count`,children:t}):null]},e)})})]}),w.jsx(`p`,{className:`body-map__hint`,"aria-live":`polite`,children:n?o(n):u===`organs`?`悬停或点按器官，与部位列表联动`:`悬停或点按身体部位，与部位列表联动`})]})}var k=50,ue={encounter:`就诊`,report:`报告`,course:`疗程开始`};function A(){let{activePatient:o}=s(),c=o?.id,p=h(),x=b.useMemo(()=>ae(p),[p]),[S,C]=l(),[T,E]=b.useState(null),D=d(()=>c?t(c):Promise.resolve([]),[c],[]),A=d(()=>c?i(c):Promise.resolve([]),[c],[]),de=d(()=>c?le(c):Promise.resolve([]),[c],[]),j=d(()=>c?ce(c):Promise.resolve([]),[c],[]),M=(D??[]).map(e=>e.id).join(`,`),et=d(()=>M?ie(M.split(`,`)):Promise.resolve([]),[M],[]),N=D??[],tt=S.get(`site`)??``,nt=N.length>0?N.map(e=>e.primaryBodySiteId).find(e=>p.some(t=>t.id===e))??``:``,P=tt||nt||x[0]?.id||``,rt=x.find(e=>e.id===P||e.children.some(e=>e.id===P)),F=p.find(e=>e.id===P)?.displayName??rt?.name??`选择部位`,it=b.useMemo(()=>new Set(_(P,p)),[P,p]),I=N.filter(e=>it.has(e.primaryBodySiteId)),L=I.map(e=>e.id).join(`,`),R=new Set(L?L.split(`,`):[]),z=ne({problemIds:R,encounters:A??[],reports:de??[],courses:j??[]}),at=z.map(e=>e.key).join(`|`),B=z.filter(e=>e.type===`encounter`).map(e=>e.refId),V=z.filter(e=>e.type===`report`).map(e=>e.refId),H=`${B.join(`,`)}|${V.join(`,`)}`,ot=d(()=>u(`encounter`,B),[H],[]),st=d(()=>u(`report`,V),[H],[]),U=[...ot??[],...st??[]].filter(e=>e.kind===`photo`).sort((e,t)=>t.createdAt-e.createdAt),[ct,W]=b.useState(null),[G,K]=b.useState([]);b.useEffect(()=>{let e=v(z,null,k);K(e.items),W(e.nextCursor)},[at]);let q=z.length-G.length,J=(j??[]).filter(e=>e.problemId&&R.has(e.problemId)&&(e.status===`ongoing`||e.status===`asNeeded`)),Y=oe(A??[],R),X=re(et??[],R,N);function Z(e){let t=new Set(_(e,p));return N.filter(e=>t.has(e.primaryBodySiteId)).length}function Q(e){return T?_(e,p).includes(T):!1}function $(e){C(e?{site:e}:{})}return w.jsxs(`div`,{className:`page page--sites`,children:[w.jsx(te,{title:`部位视图`,subtitle:`按部位找记录：进行中疗程置顶，关联问题独立成块，不混主时间轴。`,actions:w.jsx(f,{className:`btn btn--primary btn--sm`,to:`/problems/new?site=${P}`,children:`＋ 新建问题`})}),w.jsxs(`div`,{className:`site-layout`,children:[w.jsx(`aside`,{className:`site-tree`,"aria-label":`部位列表`,children:x.length===0?w.jsx(`p`,{className:`page-note`,children:`部位字典载入中…`}):x.map(e=>{let t=P===e.id||e.children.some(e=>e.id===P);return w.jsxs(`div`,{className:`site-tree__group`,children:[w.jsxs(`button`,{type:`button`,className:[`site-tree__item`,P===e.id?`site-tree__item--active`:``,Q(e.id)?`site-tree__item--hover`:``].filter(Boolean).join(` `),onClick:()=>$(e.id),onPointerEnter:()=>E(e.id),onPointerLeave:()=>E(null),children:[w.jsx(`span`,{children:e.name}),Z(e.id)>0?w.jsx(`span`,{className:`site-tree__count`,children:Z(e.id)}):null]}),t&&e.children.length>0?w.jsx(`div`,{className:`site-tree__children`,children:e.children.map(e=>w.jsxs(`button`,{type:`button`,className:[`site-tree__child`,P===e.id?`site-tree__child--active`:``,Q(e.id)?`site-tree__child--hover`:``].filter(Boolean).join(` `),onClick:()=>$(e.id),onPointerEnter:()=>E(e.id),onPointerLeave:()=>E(null),children:[e.name,Z(e.id)>0?w.jsx(`span`,{className:`site-tree__count`,children:Z(e.id)}):null]},e.id))}):null]},e.id)})}),w.jsxs(`section`,{className:`site-panel`,children:[w.jsxs(`header`,{className:`site-panel__head`,children:[w.jsx(`h2`,{className:`site-panel__title`,children:F}),w.jsxs(`span`,{className:`site-panel__meta`,children:[I.length,` 个问题 · `,z.length,` 条记录`]})]}),I.length===0?w.jsx(ee,{title:`${F}还没有记录`,description:`先建一个问题并挂到就诊/报告上，这里就会出现时间轴。`,action:w.jsxs(`div`,{className:`empty__actions`,children:[w.jsx(f,{className:`btn btn--primary`,to:`/problems/new?site=${P}`,children:`新建问题`}),w.jsx(f,{className:`btn btn--secondary`,to:`/encounters/new`,children:`新建就诊`}),w.jsx(f,{className:`btn btn--secondary`,to:`/reports/new`,children:`归档报告`})]})}):w.jsxs(w.Fragment,{children:[w.jsx(`div`,{className:`problem-chips`,children:I.map(t=>w.jsxs(f,{className:`problem-chip`,to:`/problems/${t.id}`,children:[w.jsx(`span`,{children:t.name}),w.jsx(a,{tone:t.status===`resolved`?`neutral`:`ok`,children:e[t.status]})]},t.id))}),J.length>0?w.jsxs(g,{accent:!0,className:`pinned-courses`,children:[w.jsx(`p`,{className:`card__eyebrow`,children:`进行中疗程 · 置顶`}),w.jsx(`ul`,{className:`pinned-list`,children:J.map(e=>w.jsxs(`li`,{className:`pinned-list__item`,children:[w.jsx(f,{className:`pinned-list__title`,to:`/courses/${e.id}`,children:e.drug.displayText}),w.jsx(`span`,{className:`pinned-list__meta`,children:m(e.startDate,e.expectedEndDate)}),w.jsx(`span`,{className:`pinned-list__freq`,children:se(e)})]},e.id))})]}):null,X.length>0?w.jsxs(g,{className:`related-block`,children:[w.jsxs(`div`,{className:`card__head`,children:[w.jsx(`h3`,{className:`card__title`,children:`关联问题`}),w.jsx(`span`,{className:`card__count`,children:X.length})]}),w.jsx(`p`,{className:`card__hint`,children:`独立入口，不混进下方时间轴；两侧双向可见。`}),w.jsx(`ul`,{className:`related-list`,children:X.map(e=>w.jsxs(`li`,{className:`related-list__item`,children:[w.jsxs(`div`,{children:[w.jsx(f,{className:`related-list__title`,to:`/problems/${e.other.id}`,children:e.other.name}),w.jsxs(`p`,{className:`related-list__meta`,children:[p.find(t=>t.id===e.other.primaryBodySiteId)?.displayName??`部位未识别`,` `,`· `,r[e.link.relationType]]}),e.link.note?w.jsx(`p`,{className:`related-list__note`,children:e.link.note}):null]}),w.jsx(f,{className:`btn btn--ghost btn--sm`,to:`/body-sites?site=${e.other.primaryBodySiteId}`,children:`进入部位`})]},e.link.id))})]}):null,w.jsxs(`section`,{className:`section`,children:[w.jsxs(`div`,{className:`section__head`,children:[w.jsx(`h2`,{className:`section__title`,children:`主时间轴`}),w.jsx(`span`,{className:`section__hint`,children:`就诊 / 报告 / 疗程起点混排，倒序`})]}),z.length===0?w.jsx(`p`,{className:`card__empty`,children:`问题已建立，但还没有记录挂上来。编辑就诊或报告时选中它即可。`}):w.jsxs(w.Fragment,{children:[w.jsx(`ol`,{className:`timeline`,children:G.map(e=>w.jsxs(`li`,{className:`timeline__item`,children:[w.jsx(`span`,{className:`timeline__dot`,"aria-hidden":`true`}),w.jsx(`time`,{className:`timeline__date`,dateTime:e.date,children:n(e.date)}),w.jsxs(f,{className:`timeline__card`,to:function(e,t){return e===`encounter`?`/encounters/${t}`:e===`report`?`/reports/${t}`:`/courses/${t}`}(e.type,e.refId),children:[w.jsxs(`span`,{className:`timeline__head`,children:[w.jsx(a,{tone:e.type===`course`?`ok`:`neutral`,children:ue[e.type]}),w.jsx(`span`,{className:`timeline__title`,children:e.title})]}),w.jsx(`span`,{className:`timeline__subtitle`,children:e.subtitle})]})]},e.key))}),w.jsxs(`div`,{className:`timeline__foot`,children:[w.jsxs(`span`,{className:`timeline__count`,children:[`已显示 `,G.length,` / `,z.length,` 条`]}),q>0?w.jsxs(`button`,{type:`button`,className:`btn btn--secondary btn--sm`,onClick:function(){let e=v(z,ct,k);K(t=>[...t,...e.items]),W(e.nextCursor)},children:[`加载更多（剩余 `,q,`）`]}):null]})]})]}),U.length>0?w.jsxs(`section`,{className:`section`,children:[w.jsxs(`div`,{className:`section__head`,children:[w.jsx(`h2`,{className:`section__title`,children:`部位照片`}),w.jsx(`span`,{className:`section__hint`,children:`挂在本部位就诊 / 报告上的照片`})]}),w.jsx(y,{items:U})]}):null,Y.length>0?w.jsxs(g,{children:[w.jsxs(`div`,{className:`card__head`,children:[w.jsx(`h3`,{className:`card__title`,children:`诊治医生`}),w.jsx(`span`,{className:`card__hint`,children:`按该部位就诊次数 · 不排职称`})]}),w.jsx(`ul`,{className:`doctor-stats`,children:Y.map(e=>w.jsxs(`li`,{className:`doctor-stats__item`,children:[w.jsx(`span`,{children:e.name}),w.jsxs(`span`,{children:[`×`,e.count,` · 最近 `,n(e.lastDate)]})]},e.name))})]}):null,w.jsxs(`p`,{className:`page-note`,children:[`共 `,z.length,` 条记录；关联问题的记录不会出现在这里。`]})]})]}),w.jsx(O,{sites:p,activeSiteId:P,hoverSiteId:T,countFor:Z,onHover:E,onSelect:$})]})]})}export{A as BodySitesPage};
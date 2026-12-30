import{i as e,n as t,r as n,t as r}from"./index-CpVq0DPM.js";var i=r(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),a=r(`dices`,[[`rect`,{width:`12`,height:`12`,x:`2`,y:`10`,rx:`2`,ry:`2`,key:`6agr2n`}],[`path`,{d:`m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6`,key:`1o487t`}],[`path`,{d:`M6 18h.01`,key:`uhywen`}],[`path`,{d:`M10 14h.01`,key:`ssrbsk`}],[`path`,{d:`M15 6h.01`,key:`cblpky`}],[`path`,{d:`M18 9h.01`,key:`2061c0`}]]),o=r(`download`,[[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`polyline`,{points:`7 10 12 15 17 10`,key:`2ggqvy`}],[`line`,{x1:`12`,x2:`12`,y1:`15`,y2:`3`,key:`1vk2je`}]]),s=r(`lock-open`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`,key:`1mm8w8`}]]),c=r(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),l=r(`undo-2`,[[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`,key:`f3b9sd`}]]),u=e(n(),1),d=t();function f({title:e,hint:t,children:n}){return(0,d.jsxs)(`section`,{className:`min-w-0 border border-border bg-card`,children:[(0,d.jsxs)(`header`,{className:`flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2 sm:px-4`,children:[(0,d.jsxs)(`h2`,{className:`text-sm font-bold tracking-wide text-bright`,children:[(0,d.jsx)(`span`,{className:`text-accent`,children:`> `}),e]}),t?(0,d.jsx)(`p`,{className:`text-xs text-dim`,children:t}):null]}),(0,d.jsx)(`div`,{className:`min-w-0 p-3 sm:p-4`,children:n})]})}function p({children:e,onClick:t,pressed:n,flash:r,disabled:i,title:a}){return(0,d.jsx)(`button`,{type:`button`,title:a,disabled:i,"aria-pressed":n,onClick:t,className:`inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-xs font-bold tracking-wide transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 `+(n?`border-border-active bg-card-hover text-accent `:`border-border bg-bg text-bright hover:border-border-active hover:bg-card-hover `)+(r?`meow-flash`:``),children:e})}function m({children:e}){return(0,d.jsx)(`kbd`,{className:`border border-border bg-status px-1.5 py-0.5 text-xs font-bold text-bright`,children:e})}function h({label:e,children:t}){return(0,d.jsxs)(`label`,{className:`block min-w-0 space-y-1`,children:[(0,d.jsx)(`span`,{className:`text-xs font-bold tracking-wide text-dim`,children:e}),t]})}var g=`w-full min-w-0 border border-border bg-bg px-3 py-2 text-sm text-bright outline-none focus:border-border-active`,_=[{id:`aleatoria`,label:`ALEATORIA`},{id:`analoga`,label:`ANÁLOGA`},{id:`complementaria`,label:`COMPLEMENTO`},{id:`triadica`,label:`TRÍADA`},{id:`monocroma`,label:`MONO`},{id:`dividida`,label:`DIVIDIDA`},{id:`degradado`,label:`DEGRADADO`},{id:`neon`,label:`NEÓN`},{id:`mosaico`,label:`MOSAICO`},{id:`pastel`,label:`PASTEL`},{id:`tierra`,label:`TIERRA`}],v=[{hex:`#14110E`,locked:!1},{hex:`#E8873A`,locked:!1},{hex:`#F4E7C8`,locked:!1},{hex:`#3DFF8A`,locked:!1},{hex:`#147A62`,locked:!1}],y=`#000000`,b=`#FFFFFF`;function x(e){let t=e.trim().replace(/^#/,``);return/^[0-9a-fA-F]{3}$/.test(t)&&(t=t.split(``).map(e=>e+e).join(``)),/^[0-9a-fA-F]{6}$/.test(t)?`#${t.toUpperCase()}`:null}function S(e){let t=x(e)??y,n=Number.parseInt(t.slice(1),16);return{r:n>>16&255,g:n>>8&255,b:n&255}}function C(e,t,n){let r=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`.toUpperCase()}function w(e){let{r:t,g:n,b:r}=S(e),i=t/255,a=n/255,o=r/255,s=Math.max(i,a,o),c=Math.min(i,a,o),l=(s+c)/2;if(s===c)return{h:0,s:0,l:l*100};let u=s-c,d=l>.5?u/(2-s-c):u/(s+c),f=0;return f=s===i?(a-o)/u+(a<o?6:0):s===a?(o-i)/u+2:(i-a)/u+4,{h:f*60,s:d*100,l:l*100}}function T(e,t,n){let r=Math.max(0,Math.min(100,t))/100,i=Math.max(0,Math.min(100,n))/100,a=(e%360+360)%360,o=(1-Math.abs(2*i-1))*r,s=a/60,c=o*(1-Math.abs(s%2-1)),l=0,u=0,d=0;s<1?[l,u,d]=[o,c,0]:s<2?[l,u,d]=[c,o,0]:s<3?[l,u,d]=[0,o,c]:s<4?[l,u,d]=[0,c,o]:s<5?[l,u,d]=[c,0,o]:[l,u,d]=[o,0,c];let f=i-o/2,p=e=>Math.round((e+f)*255);return C(p(l),p(u),p(d))}function E(e){let{r:t,g:n,b:r}=S(e);return`rgb(${t}, ${n}, ${r})`}function D(e){let{h:t,s:n,l:r}=w(e);return`hsl(${Math.round(t)}, ${Math.round(n)}%, ${Math.round(r)}%)`}function O(e){let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function k(e,t){let n=S(e),r=S(t),i=.2126*O(n.r)+.7152*O(n.g)+.0722*O(n.b),a=.2126*O(r.r)+.7152*O(r.g)+.0722*O(r.b),o=Math.max(i,a),s=Math.min(i,a);return(o+.05)/(s+.05)}function A(e){return e>=7?`AAA`:e>=4.5?`AA`:e>=3?`AA G`:`NO`}function j(e){return k(e,y)>=k(e,b)?y:b}function ee(e,t){let n=t.replace(/[^a-zA-Z0-9-_]/g,``).replace(/^-+/,``)||`meow`,r=e.map(e=>x(e)??y),i=r.map((e,t)=>`  --${n}-${t+1}: ${e}; /* ${E(e)} · ${D(e)} */`);return i.push(`  --${n}-degradado: linear-gradient(90deg, ${r.join(`, `)});`),`:root {\n${i.join(`
`)}\n}\n`}function te(e,t){let n=t.replace(/[^a-zA-Z0-9-_]/g,``).replace(/^-+/,``)||`meow`,r=e.map(e=>x(e)??y);return{gradient:`.${n}-degradado {\n  background: linear-gradient(90deg, ${r.join(`, `)});\n}\n`,mosaic:`.${n}-mosaico {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n}\n${r.map((e,t)=>`.${n}-mosaico > :nth-child(${t+1}) {\n  background: ${e};\n}\n`).join(``)}`,neon:r.map((e,t)=>`.${n}-neon-${t+1} {\n  background: #050505;\n  color: ${e};\n  box-shadow: 0 0 18px ${e};\n}\n`).join(``)}}function M(e,t,n){return Math.min(n,Math.max(t,e))}function N(e,t,n){return{h:(e%360+360)%360,s:M(t,8,92),l:M(n,18,86)}}function ne(e,t){let n=58+Math.random()*24,r=46+Math.random()*12,i=(e,n,r)=>e.map((e,i)=>N(t+e,n-i*2,r(i)));switch(e){case`analoga`:return i([0,16,-18,34,-34],n,e=>r+(e-2)*7);case`complementaria`:return i([0,180,14,194,-16],n,e=>r+(e%2==0?-8:10));case`triadica`:return i([0,120,240,16,136],n,e=>36+e*9);case`monocroma`:return[22,36,50,66,80].map((e,n)=>N(t,28+n*10,e));case`dividida`:return i([0,150,210,18,-20],n,e=>r+(e-2)*6);case`degradado`:return[22,34,48,62,78].map((e,n)=>N(t,78-n*6,e));case`neon`:return[0,42,168,198,312].map((e,n)=>({h:(t+e)%360,s:92,l:n%2==0?58:66}));case`mosaico`:return[0,36,78,150,210].map((e,n)=>({h:(t+e)%360,s:64+n%3*8,l:n%2==0?32:62}));case`pastel`:return[0,24,-22,48,-46].map((e,n)=>N(t+e,36,74+n%2*4));case`tierra`:return[22,34,48,78,16].map((e,t)=>N(e,38+t*6,26+t*11));default:return Array.from({length:5},()=>N(Math.random()*360,48+Math.random()*40,32+Math.random()*40))}}function re(e,t){let n=e.find(e=>e.locked),r=ne(t,n?w(n.hex).h:Math.random()*360);return e.map((e,t)=>e.locked?e:{...e,hex:T(r[t].h,r[t].s,r[t].l)})}var P=[{id:`negro`,label:`NEGRO`,hex:y},{id:`blanco`,label:`BLANCO`,hex:b}],ie=[{id:`bloques`,label:`BLOQUES`},{id:`hash`,label:`HASH`},{id:`puntos`,label:`PUNTOS`},{id:`sombra`,label:`SOMBRA`},{id:`caja`,label:`CAJA`},{id:`doble`,label:`DOBLE`},{id:`gato`,label:`GATO`},{id:`comentario`,label:`COMENTARIO`},{id:`apilado`,label:`APILADO`},{id:`onda`,label:`ONDA`}],F={A:`0111010001111111000110001`,B:`1111010001111101000111110`,C:`0111110000100001000001111`,D:`1111010001100011000111110`,E:`1111110000111101000011111`,F:`1111110000111101000010000`,G:`0111110000101111000101111`,H:`1000110001111111000110001`,I:`1111100100001000010011111`,J:`0011100001000011000101110`,K:`1000110010111001001010001`,L:`1000010000100001000011111`,M:`1000111011101011000110001`,N:`1000111001101011001110001`,O:`0111010001100011000101110`,P:`1111010001111101000010000`,Q:`0111010001100011001101111`,R:`1111010001111101001010001`,S:`0111110000011100000111110`,T:`1111100100001000010000100`,U:`1000110001100011000101110`,V:`1000110001100010101000100`,W:`1000110001101011101110001`,X:`1000101010001000101010001`,Y:`1000101010001000010000100`,Z:`1111100010001000100011111`,0:`0111010011101011100101110`,1:`0010001100001000010001110`,2:`0111010001001100100011111`,3:`1111000001011100000111110`,4:`1001010010111110001000010`,5:`1111110000111100000111110`,6:`0111010000111101000101110`,7:`1111100010001000100001000`,8:`0111010001011101000101110`,9:`0111010001011110000101110`," ":`0000000000000000000000000`,"!":`0010000100001000000000100`,"?":`0111010001001100000000100`,".":`0000000000000000000000100`,"-":`0000000000111110000000000`,_:`0000000000000000000011111`,":":`0010000000001000000000100`,"/":`0000100010001000100010000`,"#":`0101011111010101111101010`,"@":`0111010001101111000001110`,"+":`0010000100111110010000100`,"*":`1010101110111110111001010`,"'":`0010000100000000000000000`,",":`0000000000001000010001000`};function ae(e){return e.normalize(`NFD`).replace(/\p{M}/gu,``).toUpperCase()}function oe(e){let t=F[e]??F[`?`];return[0,1,2,3,4].map(e=>t.slice(e*5,e*5+5))}function I(e){return e===`hash`||e===`comentario`?`#`:e===`puntos`?`*`:`#`}function se(e){return e===`hash`||e===`comentario`?`#`:e===`puntos`?`*`:`█`}function ce(e,t){let n=[``,``,``,``,``];for(let r of e){let e=oe(r);for(let r=0;r<5;r++)n[r]+=e[r].replace(/1/g,t).replace(/0/g,` `)+` `}return n.map(e=>e.replace(/\s+$/,``))}function le(e,t=14){let n=e.trim().split(/\s+/).filter(Boolean),r=[],i=``;for(let e of n){if(e.length>t){i&&r.push(i);for(let n=0;n<e.length;n+=t)r.push(e.slice(n,n+t));i=``;continue}let n=i?`${i} ${e}`:e;n.length>t&&i?(r.push(i),i=e):i=n}return i&&r.push(i),r.length?r:[``]}function L(e,t,n){let r=le(e),i=[];return r.forEach((e,r)=>{r>0&&n&&i.push(``),i.push(...ce(e,t))}),i}function ue(e){return[...e].length}function de(e,t){let n=t-ue(e);return n>0?e+` `.repeat(n):e}function fe(e,t){let n=e.reduce((e,t)=>Math.max(e,ue(t)),0),r=t?`═`:`─`,i=t?`║`:`│`,a=t?`╔`:`┌`,o=t?`╗`:`┐`,s=t?`╚`:`└`,c=t?`╝`:`┘`,l=r.repeat(n+2);return[a+l+o,...e.map(e=>`${i} ${de(e,n)} ${i}`),s+l+c]}function pe(e,t){let n=e.reduce((e,t)=>Math.max(e,ue(t)),0)+1,r=e.map(e=>[...de(e,n)]),i=r.map(e=>[...e]);i.push(Array.from({length:n},()=>` `));for(let e=0;e<r.length;e++)for(let n=0;n<r[e].length;n++)r[e][n]===t&&i[e+1][n+1]===` `&&(i[e+1][n+1]=`░`);return i.map(e=>e.join(``).replace(/\s+$/,``))}function me(e){return[`/**`,...e.map(e=>` * ${e}`),` */`]}function he(){return[`  /\\_/\\`,` ( o.o )  meow`,`  > ^ <`]}function ge(e,t){let n=ae(e);if(!n.trim())return[];let r=se(t),i;return i=t===`apilado`?L(n,`█`,!0):t===`onda`?L(n,`█`,!1).map((e,t)=>e.trim()===``?``:`${` `.repeat((Math.sin(t*.85)+1)*2)}`+e):t===`hash`||t===`puntos`||t===`comentario`?L(n,I(t)===`*`?`*`:`#`,!1):L(n,r,!1),t===`sombra`&&(i=pe(i,`█`)),(t===`caja`||t===`gato`)&&(i=fe(i,!1)),t===`doble`&&(i=fe(i,!0)),t===`gato`&&(i=[...he(),...i]),t===`comentario`&&(i=me(i)),i}function _e(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=i===` `?null:t(r,i),o=n[n.length-1];o&&o.color===a?o.text+=i:n.push({text:i,color:a})}return n}function ve(e,t,n,r){let i=t.length?t:[`#00FF66`];if(e===`solido`){let e=i[Math.min(n,i.length-1)];return()=>e}if(e===`linea`)return()=>i[r%i.length];let a=0;return()=>{let e=i[a%i.length];return a+=1,e}}function ye(e,t){let{r:n,g:r,b:i}=S(e);return`\u001b[38;2;${n};${r};${i}m${t}\u001b[0m`}function be(e,t,n,r){return e.map((e,i)=>{let a=ve(t,n,r,i);return _e(e,e=>a(e)).map(e=>e.color?ye(e.color,e.text):e.text).join(``)}).join(`
`)}var xe=[{id:`boton`,label:`BOTÓN`},{id:`tarjeta`,label:`TARJETA`},{id:`alerta`,label:`ALERTA`},{id:`insignia`,label:`INSIGNIA`},{id:`campo`,label:`CAMPO`},{id:`atajo`,label:`ATAJO`},{id:`hero`,label:`HERO`},{id:`precio`,label:`PRECIO`},{id:`cita`,label:`CITA`},{id:`barra`,label:`BARRA`},{id:`enlace`,label:`ENLACE`},{id:`pie`,label:`PIE`}],R={kind:`tarjeta`,bg:2,border:0,accent:1,fg:`auto`,pad:20,radius:0,borderW:2,shadow:`dura`,uppercase:!1,weight:700,size:14,tracking:0,label:`EJECUTAR`,kicker:`LAB/01`,title:`Meow Generador`,body:`Diseña la pieza. El HTML y el CSS salen solos.`},Se={boton:{pad:14,radius:0,borderW:2,uppercase:!0,size:13,tracking:14,shadow:`glow`},tarjeta:{pad:20,radius:0,borderW:2,uppercase:!1,size:14,tracking:0,shadow:`dura`},alerta:{pad:14,radius:0,borderW:1,uppercase:!1,size:13,tracking:0,shadow:`none`},insignia:{pad:6,radius:999,borderW:1,uppercase:!0,size:11,tracking:12,shadow:`none`},campo:{pad:12,radius:0,borderW:1,uppercase:!1,size:13,tracking:0,shadow:`none`},atajo:{pad:8,radius:2,borderW:1,uppercase:!0,size:12,tracking:8,shadow:`dura`},hero:{pad:28,radius:0,borderW:1,uppercase:!1,size:16,tracking:0,shadow:`none`},precio:{pad:22,radius:0,borderW:2,uppercase:!1,size:14,tracking:0,shadow:`dura`},cita:{pad:18,radius:0,borderW:0,uppercase:!1,size:15,tracking:0,shadow:`none`},barra:{pad:12,radius:0,borderW:1,uppercase:!0,size:13,tracking:6,shadow:`none`},enlace:{pad:2,radius:0,borderW:2,uppercase:!1,size:15,tracking:0,shadow:`none`},pie:{pad:14,radius:0,borderW:1,uppercase:!1,size:12,tracking:0,shadow:`none`}};function Ce(e,t){return x(e[t]??``)??x(e[0]??``)??`#000000`}function we(e,t){let n=Ce(t,e.bg),r=Ce(t,e.border),i=Ce(t,e.accent),a=e.fg===`negro`?`#000000`:e.fg===`blanco`?`#FFFFFF`:j(n),o=j(i),s=k(n,a);return{bg:n,fg:a,border:r,accent:i,accentFg:o,ratio:s,grade:A(s)}}function Te(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function Ee(e,t){return e===`dura`?`4px 4px 0 ${t}`:e===`glow`?`0 0 18px ${t}`:`none`}function De(e,t){let n=we(e,t),r=(e.tracking/100).toFixed(2),i=e.uppercase?`uppercase`:`none`,a=Ee(e.shadow,n.accent),o=`${e.radius}px`,s=e.kind===`alerta`||e.kind===`cita`?Math.max(e.borderW,4):e.borderW,c=`.meow-ui {
  --p-bg: ${n.bg};
  --p-fg: ${n.fg};
  --p-border: ${n.border};
  --p-accent: ${n.accent};
  --p-accent-fg: ${n.accentFg};
  box-sizing: border-box;
  margin: 0;
  background: var(--p-bg);
  color: var(--p-fg);
  border-style: solid;
  border-color: var(--p-border);
  border-width: ${e.borderW}px;
  border-left-width: ${s}px;
  border-radius: ${o};
  padding: ${e.pad}px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: ${e.size}px;
  font-weight: ${e.weight};
  letter-spacing: ${r}em;
  text-transform: ${i};
  line-height: 1.45;
  box-shadow: ${a};
  transition: border-color 160ms ease, transform 160ms ease;
}
.meow-ui:hover {
  border-color: var(--p-accent);
}
.meow-ui:focus-visible {
  outline: 1px solid var(--p-accent);
  outline-offset: 3px;
}
.meow-kicker,
.meow-title,
.meow-body {
  margin: 0;
  letter-spacing: inherit;
  text-transform: inherit;
}
.meow-kicker {
  color: var(--p-accent);
  font-size: 0.78em;
  font-weight: 700;
}
.meow-title {
  font-size: 1.35em;
  font-weight: 700;
  line-height: 1.2;
}
.meow-body {
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  max-width: 38em;
}
.meow-action {
  margin-top: 0.4em;
  background: var(--p-accent);
  color: var(--p-accent-fg);
  border: ${Math.max(1,e.borderW)}px solid var(--p-border);
  border-radius: ${o};
  padding: 0.55em 0.9em;
  font: inherit;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}
.meow-action:hover { transform: translateY(-1px); }
.meow-input {
  display: block;
  width: 100%;
  margin-top: 0.45em;
  box-sizing: border-box;
  background: transparent;
  color: inherit;
  border: 1px solid var(--p-border);
  border-radius: ${o};
  padding: 0.55em 0.7em;
  font: inherit;
  text-transform: none;
  letter-spacing: 0;
}
.meow-input:focus { outline: 1px solid var(--p-accent); }
.meow-display { font-size: 2.1em; line-height: 1.05; }
.meow-price {
  margin: 0.15em 0 0;
  font-size: 2em;
  font-weight: 700;
  color: var(--p-accent);
  letter-spacing: 0;
  text-transform: none;
}
.meow-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8em;
  width: min(100%, 40rem);
}
.meow-bar .meow-title { font-size: 1em; margin-right: auto; }
.meow-bar .meow-action,
.meow-bar .meow-body { margin-top: 0; }
a.meow-link {
  display: inline-block;
  background: transparent;
  border-width: 0 0 ${Math.max(1,e.borderW)}px;
  border-radius: 0;
  box-shadow: none;
  padding: 0.12em 0;
  text-decoration: none;
}`,l=Te(e.label||`meow`),u=Te(e.kicker||`LAB`),d=Te(e.title||`Título`),f=Te(e.body||``),p=``;p=e.kind===`boton`?`<button class="meow-ui" type="button">${l}</button>`:e.kind===`insignia`?`<span class="meow-ui">${l}</span>`:e.kind===`atajo`?`<kbd class="meow-ui">${l}</kbd>`:e.kind===`enlace`?`<a class="meow-ui meow-link" href="#${l}">${l}</a>`:e.kind===`alerta`?`<div class="meow-ui" role="status">
  <strong class="meow-title">${d}</strong>
  <p class="meow-body">${f}</p>
</div>`:e.kind===`campo`?`<label class="meow-ui">
  <span class="meow-kicker">${d}</span>
  <input class="meow-input" type="text" placeholder="${l}" />
</label>`:e.kind===`hero`?`<section class="meow-ui">
  <p class="meow-kicker">${u}</p>
  <h1 class="meow-title meow-display">${d}</h1>
  <p class="meow-body">${f}</p>
  <button class="meow-action" type="button">${l}</button>
</section>`:e.kind===`precio`?`<article class="meow-ui">
  <p class="meow-kicker">${u}</p>
  <h2 class="meow-title">${d}</h2>
  <p class="meow-price">${l}</p>
  <p class="meow-body">${f}</p>
  <button class="meow-action" type="button">ELEGIR</button>
</article>`:e.kind===`cita`?`<blockquote class="meow-ui">
  <p class="meow-body">${f}</p>
  <footer class="meow-kicker">${d}</footer>
</blockquote>`:e.kind===`barra`?`<nav class="meow-ui meow-bar">
  <strong class="meow-title">${d}</strong>
  <span class="meow-kicker">${u}</span>
  <a class="meow-action" href="#">${l}</a>
</nav>`:e.kind===`pie`?`<footer class="meow-ui meow-bar">
  <p class="meow-body">${f}</p>
  <span class="meow-kicker">${u}</span>
</footer>`:`<article class="meow-ui">
  <p class="meow-kicker">${u}</p>
  <h2 class="meow-title">${d}</h2>
  <p class="meow-body">${f}</p>
  <button class="meow-action" type="button">${l}</button>
</article>`;let m=`/* Meow Generador App · ${e.kind} */\n${c}\n`;return{html:p,css:m,grade:n.grade,ratio:n.ratio}}function Oe(e,t){return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Meow Generador App</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0a120b;
      padding: 24px;
    }
${t.split(`
`).map(e=>e&&`    ${e}`).join(`
`)}
  </style>
</head>
<body>
  ${e.split(`
`).join(`
  `)}
</body>
</html>
`}async function ke(e){try{return await navigator.clipboard.writeText(e),!0}catch{try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.left=`-9999px`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}}function z(e,t,n=`text/plain;charset=utf-8`){B(e,new Blob([t],{type:n}))}function B(e,t){let n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(n)}var Ae=`meow-gen-state`,je=`meow-gen-theme`,Me={swatches:v,harmony:`analoga`,prefix:`meow`,theme:`green`,lab:`paleta`,active:1,asciiText:`MEOW`,asciiLayout:`gato`,asciiColor:!0,asciiMode:`linea`,asciiSolid:3,css:R};function V(e,t){return typeof e==`string`&&t.includes(e)}function H(e,t,n,r){return Math.min(n,Math.max(t,Math.round(typeof e==`number`&&Number.isFinite(e)?e:r)))}function U(e,t,n){return typeof e==`string`?e.slice(0,n):t}function Ne(e){let t=e&&typeof e==`object`?e:{};return{kind:V(t.kind,xe.map(e=>e.id))?t.kind:R.kind,bg:H(t.bg,0,4,R.bg),border:H(t.border,0,4,R.border),accent:H(t.accent,0,4,R.accent),fg:t.fg===`negro`||t.fg===`blanco`||t.fg===`auto`?t.fg:`auto`,pad:H(t.pad,4,48,R.pad),radius:H(t.radius,0,999,R.radius),borderW:H(t.borderW,0,6,R.borderW),shadow:t.shadow===`none`||t.shadow===`dura`||t.shadow===`glow`?t.shadow:`dura`,uppercase:!!t.uppercase,weight:t.weight===500?500:700,size:H(t.size,11,32,R.size),tracking:H(t.tracking,0,24,R.tracking),label:U(t.label,R.label,42),kicker:U(t.kicker,R.kicker,32),title:U(t.title,R.title,48),body:U(t.body,R.body,160)}}function Pe(e){let t=e&&typeof e==`object`?e:{},n=Array.isArray(t.swatches)?t.swatches:[];return{swatches:v.map((e,t)=>{let r=n[t],i=r&&typeof r==`object`?x(String(r.hex??``)):null,a=!!(r&&typeof r==`object`&&r.locked);return{hex:i??e.hex,locked:a}}),harmony:V(t.harmony,_.map(e=>e.id))?t.harmony:Me.harmony,prefix:U(t.prefix,`meow`,24)||`meow`,theme:V(t.theme,[`green`,`amber`,`cyan`,`mono`,`dracula`,`cappuccino`])?t.theme:`green`,lab:V(t.lab,[`paleta`,`ascii`,`css`,`svg`,`tabla`,`js`,`git`])?t.lab:`paleta`,active:H(t.active,0,4,0),asciiText:U(t.asciiText,`MEOW`,42),asciiLayout:V(t.asciiLayout,ie.map(e=>e.id))?t.asciiLayout:`gato`,asciiColor:t.asciiColor!==!1,asciiMode:V(t.asciiMode,[`solido`,`linea`,`caracter`])?t.asciiMode:`linea`,asciiSolid:H(t.asciiSolid,0,4,3),css:Ne(t.css)}}var Fe=(0,u.createContext)(null);function Ie({children:e}){let[t,n]=(0,u.useState)({...Me,help:!1,notice:`LISTO`,copiedId:null,ready:!1}),r=(0,u.useRef)(t);r.current=t;let i=(0,u.useRef)([]),a=(0,u.useRef)(null);(0,u.useEffect)(()=>{let e=Me;try{let t=localStorage.getItem(Ae);t&&(e=Pe(JSON.parse(t)))}catch{e=Me}document.documentElement.setAttribute(`data-theme`,e.theme),n(t=>({...t,...e,ready:!0}))},[]),(0,u.useEffect)(()=>{if(!t.ready)return;let{help:e,notice:n,copiedId:r,ready:i,...a}=t;localStorage.setItem(Ae,JSON.stringify(a)),localStorage.setItem(je,a.theme),document.documentElement.setAttribute(`data-theme`,a.theme)},[t]);let o=(0,u.useCallback)((e,t)=>{a.current&&window.clearTimeout(a.current),n(n=>({...n,copiedId:e,notice:t})),a.current=window.setTimeout(()=>{n(t=>t.copiedId===e?{...t,copiedId:null}:t)},700)},[]),s=(0,u.useCallback)((e,t,n)=>{o(e,n),ke(t).then(t=>{t||o(e,`NO SE PUDO COPIAR`)})},[o]),c=e=>{i.current.push(e.map(e=>({...e}))),i.current.length>30&&i.current.shift()},l=e=>n(t=>({...t,lab:e,notice:e.toUpperCase()})),f=e=>n(t=>({...t,theme:e,notice:`TEMA ${e.toUpperCase()}`})),p=e=>n(t=>({...t,harmony:e})),m=e=>n(t=>{let n=_.map(e=>e.id),r=n[(n.indexOf(t.harmony)+e+n.length)%n.length];return{...t,harmony:r,notice:`ARMONÍA ${r.toUpperCase()}`}}),h=e=>n(t=>({...t,prefix:e.slice(0,24)})),g=e=>n(t=>({...t,active:e})),y=e=>n(t=>{let n=t.swatches.map((t,n)=>n===e?{...t,locked:!t.locked}:t),r=n[e].locked;return{...t,swatches:n,active:e,notice:r?`BLOQUEADA 0${e+1}`:`LIBRE 0${e+1}`}}),b=e=>n(t=>({...t,swatches:t.swatches.map(t=>({...t,locked:e})),notice:e?`TODAS BLOQUEADAS`:`TODAS LIBRES`})),S=(e,t)=>{let r=x(t);r&&n(t=>{if(t.swatches[e].hex===r)return t;c(t.swatches);let n=t.swatches.map((t,n)=>n===e?{hex:r,locked:!0}:t);return{...t,swatches:n,active:e,notice:`HEX 0${e+1} · BLOQUEADA`}})},C=()=>n(e=>e.swatches.every(e=>e.locked)?{...e,notice:`TODO BLOQUEADO`}:(c(e.swatches),{...e,swatches:re(e.swatches,e.harmony),notice:`PALETA NUEVA`})),w=()=>{let e=i.current.pop();n(e?t=>({...t,swatches:e,notice:`DESHECHO`}):e=>({...e,notice:`NADA QUE DESHACER`}))},T=()=>n(e=>(c(e.swatches),{...e,swatches:v.map(e=>({...e})),harmony:`analoga`,notice:`PALETA BASE`})),O=e=>n(t=>({...t,asciiText:e.slice(0,42)})),k=e=>n(t=>({...t,asciiLayout:e})),A=e=>n(t=>({...t,asciiColor:e,notice:e?`COLOR ON`:`COLOR OFF`})),j=e=>n(t=>({...t,asciiMode:e})),te=e=>n(t=>({...t,asciiSolid:e})),M=e=>n(t=>({...t,css:{...t.css,...Se[e],kind:e},notice:`PIEZA ${e.toUpperCase()}`})),N=e=>n(t=>({...t,css:Ne({...t.css,...e})})),ne=e=>n(t=>({...t,help:e??!t.help})),P=()=>ee(r.current.swatches.map(e=>e.hex),r.current.prefix),ie=()=>s(`css-vars`,P(),`VARIABLES CSS COPIADAS`),F=e=>{let t=r.current,n=t.swatches[t.active]?.hex??`#000000`,i=e===`rgb`?E(n):e===`hsl`?D(n):n;s(`active-${e}`,i,`COPIADO ${i}`)},ae=()=>{z(`meow-paleta.css`,P(),`text/css;charset=utf-8`),n(e=>({...e,notice:`CSS DESCARGADO`}))},oe=()=>ge(r.current.asciiText,r.current.asciiLayout),I=e=>{let t=r.current,i=oe();if(!i.length){n(e=>({...e,notice:`NADA QUE COPIAR`}));return}let a=e?be(i,t.asciiMode,t.swatches.map(e=>e.hex),t.asciiSolid):i.join(`
`);s(e?`ascii-ansi`:`ascii-plain`,a,e?`ANSI COPIADO`:`ASCII COPIADO`)},se=e=>{let t=r.current,i=oe();if(!i.length){n(e=>({...e,notice:`NADA QUE DESCARGAR`}));return}let a=e?be(i,t.asciiMode,t.swatches.map(e=>e.hex),t.asciiSolid):i.join(`
`);z(e?`meow-ascii-color.txt`:`meow-ascii.txt`,`${a}\n`),n(t=>({...t,notice:e?`TXT ANSI`:`TXT PLANO`}))},ce=()=>De(r.current.css,r.current.swatches.map(e=>e.hex)),le=e=>{let t=ce(),n=e===`html`?t.html:e===`css`?t.css:`${t.html}\n\n<style>\n${t.css}</style>\n`,r=e===`html`?`HTML COPIADO`:e===`css`?`CSS COPIADO`:`HTML+CSS COPIADO`;s(`piece-${e}`,n,r)},L=()=>{let e=ce();z(`meow-pieza.html`,Oe(e.html,e.css),`text/html;charset=utf-8`),n(e=>({...e,notice:`HTML DESCARGADO`}))},ue=e=>n(t=>({...t,notice:e}));(0,u.useEffect)(()=>{function e(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName;return t===`INPUT`||t===`TEXTAREA`||t===`SELECT`||e.isContentEditable}function t(t){let i=r.current;if(t.key===`Escape`&&i.help)n(e=>({...e,help:!1}));else if((t.key===`?`||t.key===`F1`)&&!e(t.target))t.preventDefault(),n(e=>({...e,help:!e.help}));else if(t.altKey&&/^[1-7]$/.test(t.key)){t.preventDefault();let e=[`paleta`,`ascii`,`css`,`svg`,`tabla`,`js`,`git`][Number(t.key)-1];n(t=>({...t,lab:e,help:!1,notice:e.toUpperCase()}))}else if(!(i.help||e(t.target))&&!(t.metaKey||t.ctrlKey)){if(i.lab===`paleta`){if(t.key===` `||t.key===`r`||t.key===`R`){t.preventDefault(),C();return}if(/^[1-5]$/.test(t.key)){t.preventDefault(),y(Number(t.key)-1);return}if(t.key===`ArrowRight`||t.key===`ArrowLeft`){t.preventDefault();let e=t.key===`ArrowRight`?1:-1;n(t=>({...t,active:(t.active+e+5)%5}));return}if(t.key===`Enter`||t.key===`h`||t.key===`H`){t.preventDefault(),F(`hex`);return}if(t.key===`u`||t.key===`U`){t.preventDefault(),F(`rgb`);return}if(t.key===`s`||t.key===`S`){t.preventDefault(),F(`hsl`);return}if(t.key===`c`||t.key===`C`){t.preventDefault(),ie();return}if(t.key===`z`||t.key===`Z`){t.preventDefault(),w();return}(t.key===`m`||t.key===`M`)&&(t.preventDefault(),m(1))}else i.lab===`ascii`?t.key===`c`||t.key===`C`?(t.preventDefault(),I(!1)):t.key===`a`||t.key===`A`?(t.preventDefault(),I(!0)):(t.key===`d`||t.key===`D`)&&(t.preventDefault(),se(!1)):i.lab===`css`&&(t.key===`c`||t.key===`C`)&&(t.preventDefault(),le(`both`))}}return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[s]);let de={state:t,setLab:l,setTheme:f,setHarmony:p,cycleHarmony:m,setPrefix:h,setActive:g,toggleLock:y,setLockAll:b,setSwatchHex:S,randomize:C,undo:w,resetPalette:T,setAsciiText:O,setAsciiLayout:k,setAsciiColor:A,setAsciiMode:j,setAsciiSolid:te,setKind:M,patchCss:N,toggleHelp:ne,copy:s,copyCssVars:ie,copyActive:F,downloadPalette:ae,copyAscii:I,downloadAscii:se,copyPiece:le,downloadPiece:L,note:ue};return(0,d.jsx)(Fe.Provider,{value:de,children:e})}function W(){let e=(0,u.useContext)(Fe);if(!e)throw Error(`useLab fuera de LabProvider`);return e}function G(e,t){return getComputedStyle(document.documentElement).getPropertyValue(e).trim()||t}async function Le(e){let{lines:t}=e;if(!t.length)return!1;let n=e.scale,r=16*n,i=`700 ${r}px "JetBrains Mono", ui-monospace, monospace`;try{await document.fonts.load(i)}catch{}let a=document.createElement(`canvas`).getContext(`2d`);if(!a)return!1;a.font=i;let o=Math.max(...t.map(e=>a.measureText(e||` `).width),0),s=Math.round(r*1.2),c=24*n,l=e.frame?40*n:0,u=Math.ceil(Math.max(o+c*2,280*n)),d=Math.ceil(l+c+t.length*s+c),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);if(!p)return!1;let m=G(`--c-bg`,`#0a120b`),h=G(`--c-bright`,`#b8ffd0`),g=G(`--c-dim`,`#00aa44`),_=G(`--c-accent`,`#00ffcc`),v=G(`--c-border`,`#0c4a28`),y=G(`--c-status`,`#040905`),b=G(`--c-ink`,`#020403`);if(e.backdrop===`tema`?(p.fillStyle=m,p.fillRect(0,0,u,d)):e.backdrop===`muestra`&&(p.fillStyle=e.sample,p.fillRect(0,0,u,d)),e.frame){p.fillStyle=y,p.fillRect(0,0,u,l),p.strokeStyle=v,p.lineWidth=Math.max(2,n),p.strokeRect(p.lineWidth,p.lineWidth,u-p.lineWidth*2,d-p.lineWidth*2);let t=[g,h,_],r=5*n;t.forEach((e,t)=>{p.beginPath(),p.fillStyle=e,p.arc(18*n+t*16*n,l/2,r,0,Math.PI*2),p.fill()}),p.font=`700 ${12*n}px "JetBrains Mono", ui-monospace, monospace`,p.fillStyle=h,p.textBaseline=`middle`,p.fillText(e.title.slice(0,42)||`MEOW ASCII`,72*n,l/2),p.beginPath(),p.strokeStyle=v,p.moveTo(0,l),p.lineTo(u,l),p.stroke()}if(e.scan&&e.backdrop!==`transparente`){p.fillStyle=b,p.globalAlpha=.22;let e=3*n;for(let t=0;t<d;t+=e)p.fillRect(0,t,u,Math.max(1,n));p.globalAlpha=1}p.font=i,p.textBaseline=`top`,t.forEach((t,n)=>{let r=l+c+n*s;if(!t)return;let i=ve(e.mode,e.colors,e.solid,n),a=e.colored?_e(t,e=>i(e)):[{text:t,color:null}],o=c;for(let e of a)p.fillStyle=e.color??h,p.fillText(e.text,o,r),o+=p.measureText(e.text).width});let x=await new Promise(e=>f.toBlob(e,`image/png`));return x?(B(`meow-ascii.png`,x),!0):!1}function Re(){let e=W(),{state:t}=e,n=ge(t.asciiText,t.asciiLayout),r=t.swatches.map(e=>e.hex),[a,s]=(0,u.useState)(!0),[c,l]=(0,u.useState)(!0),[_,v]=(0,u.useState)(`tema`),[y,b]=(0,u.useState)(3),[x,S]=(0,u.useState)(`MEOW ASCII`),C=r[t.active]??r[0]??`#0a120b`,w=_===`muestra`?{background:C}:_===`transparente`?{backgroundColor:`#111111`,backgroundImage:`linear-gradient(45deg, #2a2a2a 25%, transparent 25%), linear-gradient(-45deg, #2a2a2a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2a2a2a 75%), linear-gradient(-45deg, transparent 75%, #2a2a2a 75%)`,backgroundSize:`16px 16px`,backgroundPosition:`0 0, 0 8px, 8px -8px, -8px 0`}:void 0;return(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsxs)(f,{title:`ASCII.SH // BANNER`,hint:`Clic en el bloque para copiar plano`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap items-end gap-3`,children:[(0,d.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,d.jsx)(h,{label:`TEXTO`,children:(0,d.jsx)(`input`,{value:t.asciiText,maxLength:42,spellCheck:!1,onChange:t=>e.setAsciiText(t.target.value),className:g,placeholder:`MEOW`})})}),(0,d.jsxs)(`p`,{className:`pb-2 text-xs text-dim`,children:[t.asciiText.length,`/42`]})]}),(0,d.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:ie.map(n=>(0,d.jsx)(p,{pressed:t.asciiLayout===n.id,onClick:()=>e.setAsciiLayout(n.id),children:n.label},n.id))}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap items-center gap-2`,children:[(0,d.jsx)(p,{pressed:t.asciiColor,onClick:()=>e.setAsciiColor(!t.asciiColor),children:t.asciiColor?`CON COLOR`:`SIN COLOR`}),[`linea`,`caracter`,`solido`].map(n=>(0,d.jsx)(p,{pressed:t.asciiMode===n,onClick:()=>e.setAsciiMode(n),disabled:!t.asciiColor,children:n===`linea`?`POR LÍNEA`:n===`caracter`?`POR SIGNO`:`SÓLIDO`},n))]}),t.asciiColor&&t.asciiMode===`solido`?(0,d.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:r.map((n,r)=>(0,d.jsx)(`button`,{type:`button`,"aria-label":`Color sólido ${r+1}`,onClick:()=>e.setAsciiSolid(r),className:`size-11 border `+(t.asciiSolid===r?`border-border-active`:`border-border`),style:{background:n}},n+r))}):null,(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copiar plano`,(0,d.jsx)(m,{children:`A`}),` copiar ANSI`,(0,d.jsx)(m,{children:`D`}),` descargar txt`]})]}),(0,d.jsxs)(f,{title:`VISTA // MARCO DE LA APP`,hint:n.length?`${n.length} líneas`:`Escribe un texto`,children:[(0,d.jsxs)(`div`,{className:`relative border border-border `+(_===`tema`?`bg-bg`:``),style:w,children:[a?(0,d.jsxs)(`div`,{className:`flex items-center gap-2 border-b border-border bg-status px-3 py-2`,children:[(0,d.jsxs)(`span`,{className:`flex items-center gap-1.5`,"aria-hidden":!0,children:[(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-dim`}),(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-fg`}),(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-accent`})]}),(0,d.jsx)(`p`,{className:`min-w-0 truncate text-xs font-bold text-bright`,children:x||`MEOW ASCII`})]}):null,(0,d.jsx)(`button`,{type:`button`,onClick:()=>e.copyAscii(!1),className:`block w-full overflow-x-auto p-3 text-left `+(t.copiedId===`ascii-plain`?`meow-flash`:``),children:n.length===0?(0,d.jsx)(`span`,{className:`text-sm text-dim`,children:`Nada que dibujar todavía.`}):(0,d.jsx)(`pre`,{className:`text-xs leading-none text-bright sm:text-sm`,children:n.map((e,n)=>{if(!e)return(0,d.jsx)(`div`,{children:`\xA0`},n);let i=ve(t.asciiMode,r,t.asciiSolid,n),a=t.asciiColor?_e(e,e=>i(e)):[{text:e,color:null}];return(0,d.jsx)(`div`,{children:a.map((e,t)=>(0,d.jsx)(`span`,{style:e.color?{color:e.color}:void 0,children:e.text},t))},n)})})}),c&&_!==`transparente`?(0,d.jsx)(`div`,{className:`art-scan`,"aria-hidden":!0}):null]}),(0,d.jsxs)(`div`,{className:`mt-3 grid gap-3 sm:grid-cols-2`,children:[(0,d.jsx)(h,{label:`TÍTULO DEL MARCO`,children:(0,d.jsx)(`input`,{value:x,maxLength:42,spellCheck:!1,onChange:e=>S(e.target.value),className:g})}),(0,d.jsxs)(`div`,{className:`flex flex-wrap items-end gap-2`,children:[(0,d.jsx)(p,{pressed:a,onClick:()=>s(e=>!e),children:a?`CON MARCO`:`SIN MARCO`}),(0,d.jsx)(p,{pressed:c,onClick:()=>l(e=>!e),children:c?`SCAN`:`SIN SCAN`})]})]}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[[[`tema`,`FONDO TEMA`],[`muestra`,`MUESTRA`],[`transparente`,`TRANSPARENTE`]].map(([e,t])=>(0,d.jsx)(p,{pressed:_===e,onClick:()=>v(e),children:t},e)),[2,3,4].map(e=>(0,d.jsxs)(p,{pressed:y===e,onClick:()=>b(e),children:[e,`×`]},e))]}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:t.copiedId===`ascii-plain`,onClick:()=>e.copyAscii(!1),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR`]}),(0,d.jsxs)(p,{flash:t.copiedId===`ascii-ansi`,onClick:()=>e.copyAscii(!0),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR ANSI`]}),(0,d.jsxs)(p,{onClick:()=>e.downloadAscii(!1),children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`TXT`]}),(0,d.jsxs)(p,{onClick:()=>e.downloadAscii(!0),children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`TXT COLOR`]}),(0,d.jsxs)(p,{onClick:()=>{Le({lines:n,colors:r,mode:t.asciiMode,solid:t.asciiSolid,colored:t.asciiColor,frame:a,scan:c,backdrop:_,sample:C,scale:y,title:x}).then(t=>e.note(t?`PNG ${y}×`:`NADA QUE DIBUJAR`))},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`PNG `,y,`×`]})]}),(0,d.jsx)(`p`,{className:`mt-3 text-xs text-dim`,children:`El PNG sale con el marco y el fondo que ves. 3× y 4× son alta resolución.`})]})]})}function ze({html:e,css:t}){let n=(0,u.useRef)(null);return(0,u.useEffect)(()=>{let r=n.current;if(!r)return;let i=r.shadowRoot??r.attachShadow({mode:`open`});i.innerHTML=`<style>:host{display:grid;place-items:center;min-height:220px;padding:20px;box-sizing:border-box}${t}</style>${e}`},[e,t]),(0,d.jsx)(`div`,{ref:n,className:`min-h-56`})}function Be({label:e,value:t,hexes:n,onPick:r}){return(0,d.jsxs)(`div`,{className:`space-y-1`,children:[(0,d.jsx)(`span`,{className:`text-xs font-bold tracking-wide text-dim`,children:e}),(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:n.map((n,i)=>(0,d.jsx)(`button`,{type:`button`,"aria-label":`${e} muestra ${i+1}`,"aria-pressed":t===i,onClick:()=>r(i),className:`size-11 border `+(t===i?`border-border-active`:`border-border`),style:{background:n}},`${e}-${i}`))})]})}function Ve(){let e=W(),{state:t,patchCss:n}=e,r=t.css,a=t.swatches.map(e=>e.hex),s=(0,u.useMemo)(()=>De(r,a),[r,a]),c=we(r,a);function l(e,t){n({[e]:t})}return(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsxs)(`div`,{className:`grid min-w-0 gap-3 lg:grid-cols-2`,children:[(0,d.jsxs)(f,{title:`VISTA PREVIA // LA PIEZA`,hint:`${s.ratio.toFixed(1)}:1 ${s.grade}`,children:[(0,d.jsx)(`div`,{className:`border border-border bg-bg`,children:(0,d.jsx)(ze,{html:s.html,css:s.css})}),(0,d.jsxs)(`p`,{className:`mt-3 text-xs text-dim`,children:[`El diseño manda. El código de abajo es exactamente esta pieza`,s.grade===`NO`?` · el texto no llega a AA`:` · contraste ${s.grade}`,`.`]})]}),(0,d.jsxs)(f,{title:`CONTROLES`,hint:`Se reescribe al vuelo`,children:[(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:xe.map(t=>(0,d.jsx)(p,{pressed:r.kind===t.id,onClick:()=>e.setKind(t.id),children:t.label},t.id))}),(0,d.jsxs)(`div`,{className:`mt-4 grid gap-3`,children:[(0,d.jsx)(Be,{label:`FONDO`,value:r.bg,hexes:a,onPick:e=>l(`bg`,e)}),(0,d.jsx)(Be,{label:`BORDE`,value:r.border,hexes:a,onPick:e=>l(`border`,e)}),(0,d.jsx)(Be,{label:`ACENTO`,value:r.accent,hexes:a,onPick:e=>l(`accent`,e)}),(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:[[`auto`,`TEXTO AUTO`],[`negro`,`NEGRO`],[`blanco`,`BLANCO`]].map(([e,t])=>(0,d.jsx)(p,{pressed:r.fg===e,onClick:()=>l(`fg`,e),children:t},e))}),(0,d.jsxs)(`p`,{className:`text-xs text-dim`,children:[`Texto resuelto `,(0,d.jsx)(`span`,{className:`font-bold text-bright`,children:c.fg}),` · `,`acento `,(0,d.jsx)(`span`,{className:`font-bold text-bright`,children:c.accentFg})]}),(0,d.jsx)(h,{label:`RELLENO ${r.pad}`,children:(0,d.jsx)(`input`,{type:`range`,min:4,max:40,value:r.pad,onChange:e=>l(`pad`,Number(e.target.value))})}),(0,d.jsx)(h,{label:`RADIO ${r.radius}`,children:(0,d.jsx)(`input`,{type:`range`,min:0,max:32,value:Math.min(r.radius,32),onChange:e=>l(`radius`,Number(e.target.value))})}),(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{pressed:r.radius===999,onClick:()=>l(`radius`,r.radius===999?0:999),children:`PÍLDORA`}),[[`none`,`SIN SOMBRA`],[`dura`,`SOMBRA DURA`],[`glow`,`GLOW`]].map(([e,t])=>(0,d.jsx)(p,{pressed:r.shadow===e,onClick:()=>l(`shadow`,e),children:t},e))]}),(0,d.jsx)(h,{label:`BORDE ${r.borderW}PX`,children:(0,d.jsx)(`input`,{type:`range`,min:0,max:6,value:r.borderW,onChange:e=>l(`borderW`,Number(e.target.value))})}),(0,d.jsx)(h,{label:`TAMAÑO ${r.size}`,children:(0,d.jsx)(`input`,{type:`range`,min:11,max:28,value:r.size,onChange:e=>l(`size`,Number(e.target.value))})}),(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{pressed:r.uppercase,onClick:()=>l(`uppercase`,!r.uppercase),children:`MAYÚSCULAS`}),(0,d.jsx)(p,{pressed:r.weight===700,onClick:()=>l(`weight`,r.weight===700?500:700),children:r.weight===700?`NEGRITA`:`MEDIA`})]}),(0,d.jsx)(h,{label:r.kind===`tarjeta`?`BOTÓN`:`ETIQUETA`,children:(0,d.jsx)(`input`,{value:r.label,onChange:e=>l(`label`,e.target.value),className:g})}),r.kind===`tarjeta`?(0,d.jsx)(h,{label:`KICKER`,children:(0,d.jsx)(`input`,{value:r.kicker,onChange:e=>l(`kicker`,e.target.value),className:g})}):null,r.kind===`tarjeta`||r.kind===`alerta`||r.kind===`campo`?(0,d.jsx)(h,{label:`TÍTULO`,children:(0,d.jsx)(`input`,{value:r.title,onChange:e=>l(`title`,e.target.value),className:g})}):null,r.kind===`tarjeta`||r.kind===`alerta`?(0,d.jsx)(h,{label:`CUERPO`,children:(0,d.jsx)(`textarea`,{value:r.body,rows:3,onChange:e=>l(`body`,e.target.value),className:g+` resize-y`})}):null]})]})]}),(0,d.jsxs)(f,{title:`CÓDIGO // HTML + CSS`,hint:`Sale de la vista, no al revés`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:t.copiedId===`piece-html`,onClick:()=>e.copyPiece(`html`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR HTML`]}),(0,d.jsxs)(p,{flash:t.copiedId===`piece-css`,onClick:()=>e.copyPiece(`css`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR CSS`]}),(0,d.jsxs)(p,{flash:t.copiedId===`piece-both`,onClick:()=>e.copyPiece(`both`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`AMBOS`]}),(0,d.jsxs)(p,{onClick:e.downloadPiece,children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`DESCARGAR HTML`]})]}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copiar HTML+CSS cuando no estás escribiendo`]}),(0,d.jsxs)(`div`,{className:`mt-3 grid min-w-0 gap-3 lg:grid-cols-2`,children:[(0,d.jsx)(`pre`,{className:`min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright`,children:s.html}),(0,d.jsx)(`pre`,{className:`max-h-80 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-fg`,children:s.css})]})]})]})}var K={name:`Meow App`,slug:`meow-app`,appId:`app.meow.generador`,version:`1.0.0`,versionCode:`1`,description:`Aplicación lista para compilar en GitHub Actions.`,maintainer:`Meow Lab`,email:`dev@example.com`,repo:`usuario/meow-app`,license:`MIT`,minSdk:`24`},He=`&`;function q(e){return e.replaceAll(He,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function Ue(e){return e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`meow-app`}function We(e){let t=e.split(`.`).map(e=>e.replace(/[^A-Za-z0-9_]/g,``)).filter(Boolean).map(e=>/^[0-9]/.test(e)?`a${e}`:e);return t.length?t.join(`.`):`app.meow.generador`}function Ge(e){let t=e.split(`.`).map(e=>e.replace(/[^0-9]/g,``)).filter(Boolean).slice(0,3);for(;t.length<3;)t.push(`0`);return t.join(`.`)}function Ke(e,t){return e.replace(/[^0-9]/g,``)||t}function qe(e){return e.replace(/^https?:\/\/github\.com\//,``).replace(/\.git$/,``).replace(/[^A-Za-z0-9._/-]/g,``).replace(/^\/+|\/+$/g,``)||`usuario/meow-app`}function Je(e){return{name:e.name.replaceAll(`
`,` `).trim().slice(0,60)||K.name,slug:Ue(e.slug||e.name),appId:We(e.appId),version:Ge(e.version),versionCode:Ke(e.versionCode,`1`),description:e.description.replaceAll(`
`,` `).trim().slice(0,180)||K.description,maintainer:e.maintainer.replaceAll(`
`,` `).trim().slice(0,60)||K.maintainer,email:e.email.replace(/[^A-Za-z0-9._%+\-@]/g,``).slice(0,80)||K.email,repo:qe(e.repo),license:e.license.replace(/[^A-Za-z0-9 .+_-]/g,``).trim().slice(0,24)||`MIT`,minSdk:Ke(e.minSdk,`24`)}}function Ye(e){let t=Je(e),n=t.appId.replaceAll(`.`,`/`),r=`https://github.com/${t.repo}`,i=`${t.version}-1`,a=`${t.slug}.desktop`,o=`name: Android APK

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  apk:
    name: Compilar APK
    runs-on: ubuntu-latest
    steps:
      - name: Código
        uses: actions/checkout@v4

      - name: Java 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "17"

      - name: Android SDK
        uses: android-actions/setup-android@v3

      - name: Plataforma y build-tools
        run: |
          sdkmanager --install "platforms;android-35" "build-tools;35.0.0"

      - name: Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: "8.11.1"

      - name: assembleRelease
        working-directory: android
        run: gradle assembleRelease --no-daemon

      - name: Subir APK
        uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-apk
          path: android/app/build/outputs/apk/release/*.apk
          if-no-files-found: error
`,s=`name: Linux

# Debian y Ubuntu comparten el .deb.
# Fedora (y openSUSE) reciben el .rpm.
# Arch Linux se construye dentro de un contenedor oficial.

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  debian:
    name: Debian / Ubuntu
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${t.slug} packaging/linux/main.c
      - name: Empaquetar .deb
        run: |
          rm -rf debroot
          mkdir -p debroot/DEBIAN debroot/usr/bin debroot/usr/share/applications
          install -m 755 ${t.slug} "debroot/usr/bin/${t.slug}"
          install -m 644 "packaging/linux/${a}" "debroot/usr/share/applications/${a}"
          install -m 644 packaging/debian/control debroot/DEBIAN/control
          dpkg-deb --root-owner-group --build debroot "${t.slug}_${i}_amd64.deb"
      - uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-deb
          path: ${t.slug}_${i}_amd64.deb

  fedora:
    name: Fedora
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${t.slug} packaging/linux/main.c
      - name: Herramientas RPM
        run: |
          sudo apt-get update
          sudo apt-get install -y rpm
      - name: Empaquetar .rpm
        run: |
          mkdir -p rpmbuild/{BUILD,BUILDROOT,RPMS,SOURCES,SPECS,SRPMS}
          rpmbuild -bb packaging/fedora/${t.slug}.spec \\
            --define "_topdir $PWD/rpmbuild" \\
            --define "binary $PWD/${t.slug}" \\
            --define "desktop $PWD/packaging/linux/${a}"
      - uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-rpm
          path: rpmbuild/RPMS/**/*.rpm

  arch:
    name: Arch Linux
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: makepkg en Arch
        run: |
          docker run --rm -v "$PWD":/src -w /src archlinux:base-devel bash -lc '
            pacman-key --init
            pacman-key --populate archlinux
            pacman -Syu --noconfirm
            pacman -S --noconfirm base-devel sudo
            useradd -m builder
            echo "builder ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers
            cp packaging/linux/main.c packaging/arch/main.c
            cp packaging/linux/${a} packaging/arch/${a}
            chown -R builder packaging/arch
            su builder -c "cd packaging/arch && makepkg -sf --noconfirm"
          '
      - uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-arch
          path: packaging/arch/*.pkg.tar.*
`,c=`name: Windows

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  windows:
    name: Compilar exe
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4

      - name: .NET 8
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: "8.0.x"

      - name: Publicar
        run: dotnet publish packaging/windows/${Xe(t.slug)}.csproj -c Release -o dist/windows

      - name: Subir exe
        uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-windows
          path: dist/windows/**
`,l=`name: macOS

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  macos:
    name: Compilar .app
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4

      - name: Compilar
        run: clang -O2 -o ${t.slug} packaging/linux/main.c

      - name: Armar bundle
        run: |
          APP="${t.name}.app"
          mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
          cp ${t.slug} "$APP/Contents/MacOS/${t.slug}"
          chmod +x "$APP/Contents/MacOS/${t.slug}"
          cp packaging/macos/Info.plist "$APP/Contents/Info.plist"
          ditto -c -k --keepParent "$APP" "${t.slug}-macos.zip"

      - name: Subir .app
        uses: actions/upload-artifact@v4
        with:
          name: ${t.slug}-macos
          path: ${t.slug}-macos.zip
`,u=`{
  "name": ${JSON.stringify(t.name)},
  "short_name": ${JSON.stringify(t.name.slice(0,12))},
  "id": "/",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#0a120b",
  "theme_color": "#00ff66",
  "lang": "es",
  "description": ${JSON.stringify(t.description)}
}
`,d=`<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application
        android:allowBackup="true"
        android:icon="@android:drawable/sym_def_app_icon"
        android:label="${q(t.name)}"
        android:supportsRtl="true"
        android:theme="@android:style/Theme.DeviceDefault">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`,f=`pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = ${JSON.stringify(t.slug)}
include(":app")
`,p=`plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "${t.appId}"
    compileSdk = 35

    defaultConfig {
        applicationId = "${t.appId}"
        minSdk = ${t.minSdk}
        targetSdk = 35
        versionCode = ${t.versionCode}
        versionName = "${t.version}"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}
`,m=`package ${t.appId}

import android.app.Activity
import android.os.Bundle
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(TextView(this).apply {
            text = ${JSON.stringify(t.name)}
            textSize = 22f
            setPadding(48, 48, 48, 48)
        })
    }
}
`,h=`#include <stdio.h>

int main(void) {
    puts(${JSON.stringify(t.name)});
    return 0;
}
`,g=`[Desktop Entry]
Type=Application
Name=${t.name}
Comment=${t.description}
Exec=${t.slug}
Terminal=false
Categories=Utility;
`,_=`Package: ${t.slug}
Version: ${i}
Section: utils
Priority: optional
Architecture: amd64
Maintainer: ${t.maintainer} <${t.email}>
Description: ${t.name}
 ${t.description}
`,v=`Name: ${t.slug}
Version: ${t.version}
Release: 1
Summary: ${t.description}
License: ${t.license}
URL: ${r}
BuildArch: x86_64

%description
${t.description}

%prep

%build

%install
rm -rf %{buildroot}
install -D -m 755 %{binary} %{buildroot}%{_bindir}/${t.slug}
install -D -m 644 %{desktop} %{buildroot}%{_datadir}/applications/${a}

%files
%{_bindir}/${t.slug}
%{_datadir}/applications/${a}
`,y=`pkgname=${t.slug}
pkgver=${t.version}
pkgrel=1
pkgdesc=${JSON.stringify(t.description)}
arch=('x86_64')
url=${JSON.stringify(r)}
license=('${t.license}')
source=('main.c' '${a}')
sha256sums=('SKIP' 'SKIP')

build() {
  gcc -O2 -o "$pkgname" main.c
}

package() {
  install -Dm755 "$pkgname" "$pkgdir/usr/bin/$pkgname"
  install -Dm644 "${a}" "$pkgdir/usr/share/applications/${a}"
}
`,b=`<?xml version="1.0" encoding="utf-8"?>
<assembly manifestVersion="1.0" xmlns="urn:schemas-microsoft-com:asm.v1">
  <assemblyIdentity version="${t.version}.0" name="${q(t.slug)}" />
  <description>${q(t.description)}</description>
  <compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1">
    <application>
      <supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}" />
    </application>
  </compatibility>
  <application xmlns="urn:schemas-microsoft-com:asm.v3">
    <windowsSettings>
      <longPathAware xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">true</longPathAware>
    </windowsSettings>
  </application>
</assembly>
`,x=Xe(t.slug),S=`<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <AssemblyName>${q(t.slug)}</AssemblyName>
    <Version>${q(t.version)}</Version>
    <Product>${q(t.name)}</Product>
    <Company>${q(t.maintainer)}</Company>
    <Description>${q(t.description)}</Description>
    <ApplicationManifest>app.manifest</ApplicationManifest>
  </PropertyGroup>
</Project>
`,C=`Console.WriteLine(${JSON.stringify(t.name)});
`,w=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>${q(t.name)}</string>
  <key>CFBundleDisplayName</key>
  <string>${q(t.name)}</string>
  <key>CFBundleIdentifier</key>
  <string>${q(t.appId)}</string>
  <key>CFBundleExecutable</key>
  <string>${q(t.slug)}</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>${q(t.version)}</string>
  <key>CFBundleVersion</key>
  <string>${q(t.versionCode)}</string>
  <key>LSMinimumSystemVersion</key>
  <string>11.0</string>
</dict>
</plist>
`;return[J(`android-yml`,`.github/workflows/android-apk.yml`,`ANDROID`,`workflow`,`Workflow APK`,o),J(`android-manifest`,`android/app/src/main/AndroidManifest.xml`,`ANDROID`,`manifest`,`AndroidManifest`,d),J(`gradle-settings`,`android/settings.gradle.kts`,`ANDROID`,`build`,`settings.gradle.kts`,f),J(`gradle-root`,`android/build.gradle.kts`,`ANDROID`,`build`,`build.gradle.kts raíz`,`plugins {
    id("com.android.application") version "8.7.3" apply false
    id("org.jetbrains.kotlin.android") version "2.0.21" apply false
}
`),J(`gradle-app`,`android/app/build.gradle.kts`,`ANDROID`,`build`,`build.gradle.kts app`,p),J(`gradle-props`,`android/gradle.properties`,`ANDROID`,`build`,`gradle.properties`,`org.gradle.jvmargs=-Xmx2g -Dfile.encoding=UTF-8
android.useAndroidX=true
android.nonTransitiveRClass=true
`),J(`activity`,`android/app/src/main/kotlin/${n}/MainActivity.kt`,`ANDROID`,`code`,`MainActivity.kt`,m),J(`linux-yml`,`.github/workflows/linux.yml`,`LINUX`,`workflow`,`Workflow Linux`,s),J(`main-c`,`packaging/linux/main.c`,`LINUX`,`code`,`main.c`,h),J(`desktop`,`packaging/linux/${a}`,`LINUX`,`manifest`,`Archivo .desktop`,g),J(`control`,`packaging/debian/control`,`LINUX`,`build`,`Debian / Ubuntu control`,_),J(`spec`,`packaging/fedora/${t.slug}.spec`,`LINUX`,`build`,`Fedora .spec`,v),J(`pkgbuild`,`packaging/arch/PKGBUILD`,`LINUX`,`build`,`Arch PKGBUILD`,y),J(`windows-yml`,`.github/workflows/windows.yml`,`WINDOWS`,`workflow`,`Workflow Windows`,c),J(`win-manifest`,`packaging/windows/app.manifest`,`WINDOWS`,`manifest`,`app.manifest`,b),J(`csproj`,`packaging/windows/${x}.csproj`,`WINDOWS`,`build`,`Proyecto .NET`,S),J(`program`,`packaging/windows/Program.cs`,`WINDOWS`,`code`,`Program.cs`,C),J(`macos-yml`,`.github/workflows/macos.yml`,`MACOS`,`workflow`,`Workflow macOS`,l),J(`info-plist`,`packaging/macos/Info.plist`,`MACOS`,`manifest`,`Info.plist`,w),J(`web-manifest`,`manifest.json`,`REPO`,`manifest`,`manifest.json`,u)]}function Xe(e){let t=e.split(`-`).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(``);return/^[0-9]/.test(t)?`App${t}`:t||`MeowApp`}function J(e,t,n,r,i,a){return{id:e,path:t,group:n,kind:r,title:i,body:a.endsWith(`
`)?a:`${a}\n`}}function Ze(e){let t=4294967295;for(let n=0;n<e.length;n++){t^=e[n];for(let e=0;e<8;e++)t=t&1?t>>>1^3988292384:t>>>1}return(t^4294967295)>>>0}function Y(e,t,n){e.setUint16(t,n,!0)}function X(e,t,n){e.setUint32(t,n,!0)}function Qe(e){let t=new TextEncoder,n=[],r=[],i=0;for(let a of e){let e=t.encode(a.name.replaceAll(`\\`,`/`)),o=t.encode(a.text),s=Ze(o),c=new Uint8Array(30+e.length),l=new DataView(c.buffer);X(l,0,67324752),Y(l,4,20),X(l,14,s),X(l,18,o.length),X(l,22,o.length),Y(l,26,e.length),c.set(e,30),n.push(c,o);let u=new Uint8Array(46+e.length),d=new DataView(u.buffer);X(d,0,33639248),Y(d,4,20),Y(d,6,20),X(d,16,s),X(d,20,o.length),X(d,24,o.length),Y(d,28,e.length),X(d,42,i),u.set(e,46),r.push(u),i+=c.length+o.length}let a=r.reduce((e,t)=>e+t.length,0),o=new Uint8Array(22),s=new DataView(o.buffer);X(s,0,101010256),Y(s,8,e.length),Y(s,10,e.length),X(s,12,a),X(s,16,i);let c=[...n,...r,o].map(e=>e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength));return new Blob(c,{type:`application/zip`})}var $e=[`TODO`,`YML`,`ANDROID`,`LINUX`,`WINDOWS`,`MACOS`,`MANIFIESTOS`];function et(e,t){return t===`TODO`?!0:t===`YML`?e.kind===`workflow`:t===`MANIFIESTOS`?e.kind===`manifest`:e.group===t}function tt(){let e=W(),[t,n]=(0,u.useState)(K),[r,a]=(0,u.useState)(`TODO`),[s,c]=(0,u.useState)(`android-yml`),[l,_]=(0,u.useState)({}),v=(0,u.useMemo)(()=>Ye(t),[t]),y=v.filter(e=>et(e,r)),b=y.find(e=>e.id===s)??y[0]??v[0],x=l[b.id]??b.body,S=l[b.id]!==void 0&&l[b.id]!==b.body;function C(e,t){n(n=>({...n,[e]:t}))}function w(t){c(t.id),e.note(t.path)}function T(){e.copy(`git-file`,x,`COPIADO ${b.path}`)}function E(){let t=b.path.split(`/`).pop()||`archivo.txt`;z(t,x),e.note(`DESCARGADO ${t}`)}function D(){let n=Qe(v.map(e=>({name:e.path,text:l[e.id]??e.body})));B(`${t.slug||`meow-app`}-github.zip`,n),e.note(`KIT ZIP`)}return(0,u.useEffect)(()=>{function t(e){return e instanceof HTMLElement&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)}function n(n){e.state.lab!==`git`||t(n.target)||n.metaKey||n.ctrlKey||n.altKey||(n.key===`c`||n.key===`C`)&&(n.preventDefault(),e.copy(`git-file`,x,`COPIADO ${b.path}`))}return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,x,b.path]),(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsx)(f,{title:`GIT.SH // DATOS DEL PROYECTO`,hint:`Los YAML y los manifiestos salen de aquí`,children:(0,d.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[(0,d.jsx)(h,{label:`NOMBRE`,children:(0,d.jsx)(`input`,{value:t.name,onChange:e=>C(`name`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`SLUG / BINARIO`,children:(0,d.jsx)(`input`,{value:t.slug,spellCheck:!1,onChange:e=>C(`slug`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`APPLICATION ID`,children:(0,d.jsx)(`input`,{value:t.appId,spellCheck:!1,onChange:e=>C(`appId`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`REPOSITORIO`,children:(0,d.jsx)(`input`,{value:t.repo,spellCheck:!1,onChange:e=>C(`repo`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`VERSIÓN`,children:(0,d.jsx)(`input`,{value:t.version,onChange:e=>C(`version`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`VERSION CODE`,children:(0,d.jsx)(`input`,{value:t.versionCode,onChange:e=>C(`versionCode`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`MIN SDK`,children:(0,d.jsx)(`input`,{value:t.minSdk,onChange:e=>C(`minSdk`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`LICENCIA`,children:(0,d.jsx)(`input`,{value:t.license,onChange:e=>C(`license`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`MANTENEDOR`,children:(0,d.jsx)(`input`,{value:t.maintainer,onChange:e=>C(`maintainer`,e.target.value),className:g})}),(0,d.jsx)(h,{label:`EMAIL`,children:(0,d.jsx)(`input`,{value:t.email,onChange:e=>C(`email`,e.target.value),className:g})}),(0,d.jsx)(`div`,{className:`sm:col-span-2`,children:(0,d.jsx)(h,{label:`DESCRIPCIÓN`,children:(0,d.jsx)(`input`,{value:t.description,onChange:e=>C(`description`,e.target.value),className:g})})})]})}),(0,d.jsxs)(f,{title:`ARCHIVOS // WORKFLOWS Y DEPENDENCIAS`,hint:`Pon cada uno en la ruta que indica el editor`,children:[(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:$e.map(e=>(0,d.jsx)(p,{pressed:r===e,onClick:()=>a(e),children:e},e))}),(0,d.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:y.map(e=>(0,d.jsxs)(p,{pressed:e.id===b.id,onClick:()=>w(e),children:[e.title.toUpperCase(),l[e.id]!==void 0&&l[e.id]!==e.body?` *`:``]},e.id))}),(0,d.jsx)(`p`,{className:`mt-3 text-xs text-dim`,children:`Android genera un APK. Linux cubre Debian, Ubuntu, Fedora y Arch. Windows publica un exe. macOS arma un .app.`})]}),(0,d.jsxs)(f,{title:b.title.toUpperCase(),hint:S?`EDITADO A MANO`:nt(b.kind),children:[(0,d.jsx)(`p`,{className:`mb-3 break-all text-xs font-bold text-accent`,children:b.path}),(0,d.jsx)(`textarea`,{value:x,spellCheck:!1,rows:18,"aria-label":b.path,onChange:e=>_(t=>({...t,[b.id]:e.target.value})),className:g+` min-h-64 resize-y leading-relaxed`}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:e.state.copiedId===`git-file`,onClick:T,children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR`]}),(0,d.jsxs)(p,{onClick:E,children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`DESCARGAR`]}),(0,d.jsxs)(p,{onClick:D,children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`ZIP DEL KIT`]}),(0,d.jsx)(p,{disabled:!S,onClick:()=>_(e=>{let t={...e};return delete t[b.id],t}),children:`RESTAURAR`})]}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copia el archivo si no estás escribiendo`]})]})]})}function nt(e){return e===`workflow`?`GITHUB ACTIONS`:e===`manifest`?`MANIFIESTO`:e===`build`?`DEPENDENCIA DE COMPILACIÓN`:`CÓDIGO QUE COMPILA EL WORKFLOW`}var Z=[{id:`audio`,group:`MEDIA`,title:`Reproducir audio`,hint:`Efecto o clip corto`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/efecto.mp3`},{key:`volumen`,label:`VOLUMEN`,kind:`number`,initial:`0.8`}]},{id:`audio-clic`,group:`MEDIA`,title:`Audio al clic`,hint:`Suena al pulsar un botón`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`#play`},{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/efecto.mp3`},{key:`volumen`,label:`VOLUMEN`,kind:`number`,initial:`1`}]},{id:`musica`,group:`MEDIA`,title:`Reproducir música`,hint:`Pista con volumen y bucle`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/pista.mp3`},{key:`volumen`,label:`VOLUMEN`,kind:`number`,initial:`0.6`},{key:`bucle`,label:`BUCLE`,kind:`bool`,initial:`true`}]},{id:`pistas`,group:`MEDIA`,title:`Lista de pistas`,hint:`Pasa a la siguiente al terminar`,fields:[{key:`pistas`,label:`URLS`,kind:`text`,initial:`https://ejemplo.com/a.mp3, https://ejemplo.com/b.mp3`},{key:`volumen`,label:`VOLUMEN`,kind:`number`,initial:`0.7`}]},{id:`imagen`,group:`MEDIA`,title:`Añadir imagen`,hint:`Crea un img y lo inserta`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/foto.png`},{key:`alt`,label:`ALT`,kind:`text`,initial:`Foto`},{key:`ancho`,label:`ANCHO`,kind:`number`,initial:`320`},{key:`destino`,label:`DESTINO`,kind:`text`,initial:`#galeria`}]},{id:`video`,group:`MEDIA`,title:`Añadir video`,hint:`Video con controles`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/clip.mp4`},{key:`ancho`,label:`ANCHO`,kind:`number`,initial:`480`},{key:`destino`,label:`DESTINO`,kind:`text`,initial:`#escena`}]},{id:`elemento`,group:`PÁGINA`,title:`Crear elemento`,hint:`Etiqueta, texto y dónde va`,fields:[{key:`etiqueta`,label:`ETIQUETA`,kind:`text`,initial:`p`},{key:`texto`,label:`TEXTO`,kind:`text`,initial:`Hola`},{key:`destino`,label:`DESTINO`,kind:`text`,initial:`body`}]},{id:`clase`,group:`PÁGINA`,title:`Alternar clase`,hint:`classList.toggle`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`.tarjeta`},{key:`clase`,label:`CLASE`,kind:`text`,initial:`activa`}]},{id:`color`,group:`PÁGINA`,title:`Cambiar color`,hint:`Fondo de un nodo`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`body`},{key:`color`,label:`COLOR`,kind:`text`,initial:`#3DFF8A`}]},{id:`scroll`,group:`PÁGINA`,title:`Scroll suave`,hint:`Lleva la vista a un nodo`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`#inicio`}]},{id:`copiar`,group:`DATOS`,title:`Copiar texto`,hint:`Clipboard`,fields:[{key:`texto`,label:`TEXTO`,kind:`text`,initial:`Hola`}]},{id:`descargar`,group:`DATOS`,title:`Descargar archivo`,hint:`Enlace con download`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/archivo.png`},{key:`nombre`,label:`NOMBRE`,kind:`text`,initial:`archivo.png`}]},{id:`guardar`,group:`DATOS`,title:`Guardar dato`,hint:`localStorage.setItem`,fields:[{key:`clave`,label:`CLAVE`,kind:`text`,initial:`meow`},{key:`valor`,label:`VALOR`,kind:`text`,initial:`listo`}]},{id:`leer`,group:`DATOS`,title:`Leer dato`,hint:`localStorage.getItem`,fields:[{key:`clave`,label:`CLAVE`,kind:`text`,initial:`meow`}]},{id:`json`,group:`DATOS`,title:`Pedir JSON`,hint:`fetch y response.json`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/datos.json`}]},{id:`tecla`,group:`EVENTOS`,title:`Detectar tecla`,hint:`keydown`,fields:[{key:`tecla`,label:`TECLA`,kind:`text`,initial:`Enter`},{key:`mensaje`,label:`MENSAJE`,kind:`text`,initial:`Tecla pulsada`}]},{id:`timer`,group:`EVENTOS`,title:`Temporizador`,hint:`setTimeout`,fields:[{key:`ms`,label:`MS`,kind:`number`,initial:`1500`},{key:`mensaje`,label:`MENSAJE`,kind:`text`,initial:`Listo`}]},{id:`aviso`,group:`EVENTOS`,title:`Notificación`,hint:`Pide permiso y avisa`,fields:[{key:`titulo`,label:`TÍTULO`,kind:`text`,initial:`Meow`},{key:`mensaje`,label:`MENSAJE`,kind:`text`,initial:`Paleta lista`}]},{id:`debounce`,group:`AVANZADO`,title:`Debounce`,hint:`Espera a que dejes de escribir`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`#buscar`},{key:`ms`,label:`MS`,kind:`number`,initial:`300`}]},{id:`throttle`,group:`AVANZADO`,title:`Throttle`,hint:`Como máximo una vez por intervalo`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`#lienzo`},{key:`ms`,label:`MS`,kind:`number`,initial:`120`}]},{id:`reintento`,group:`AVANZADO`,title:`Fetch con reintento`,hint:`Vuelve a pedir si falla`,fields:[{key:`url`,label:`URL`,kind:`text`,initial:`https://ejemplo.com/datos.json`},{key:`intentos`,label:`INTENTOS`,kind:`number`,initial:`3`}]},{id:`visible`,group:`AVANZADO`,title:`Al entrar en pantalla`,hint:`IntersectionObserver`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`.tarjeta`},{key:`clase`,label:`CLASE`,kind:`text`,initial:`visible`},{key:`umbral`,label:`UMBRAL`,kind:`number`,initial:`0.4`}]},{id:`arrastre`,group:`AVANZADO`,title:`Arrastrar archivo`,hint:`Suelta un archivo en la zona`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`#zona`}]},{id:`tema`,group:`AVANZADO`,title:`Tema claro u oscuro`,hint:`Sistema y localStorage`,fields:[{key:`clave`,label:`CLAVE`,kind:`text`,initial:`tema`}]},{id:`validar`,group:`AVANZADO`,title:`Validar formulario`,hint:`checkValidity antes de enviar`,fields:[{key:`selector`,label:`SELECTOR`,kind:`text`,initial:`form`}]},{id:`fecha`,group:`AVANZADO`,title:`Formatear fecha`,hint:`Intl.DateTimeFormat`,fields:[{key:`locale`,label:`LOCALE`,kind:`text`,initial:`es-MX`},{key:`estilo`,label:`ESTILO`,kind:`text`,initial:`medium`}]},{id:`query`,group:`AVANZADO`,title:`Leer query string`,hint:`URLSearchParams`,fields:[{key:`clave`,label:`CLAVE`,kind:`text`,initial:`q`}]},{id:`paralelo`,group:`AVANZADO`,title:`Peticiones en paralelo`,hint:`Promise.all`,fields:[{key:`urls`,label:`URLS`,kind:`text`,initial:`https://ejemplo.com/a.json, https://ejemplo.com/b.json`}]},{id:`filtro`,group:`AVANZADO`,title:`Filtrar y ordenar`,hint:`Lista de texto`,fields:[{key:`lista`,label:`LISTA`,kind:`text`,initial:`meow, ascii, css, paleta`},{key:`q`,label:`BUSCAR`,kind:`text`,initial:`a`}]},{id:`atajo`,group:`AVANZADO`,title:`Atajo Ctrl o Cmd`,hint:`keydown con modificador`,fields:[{key:`tecla`,label:`TECLA`,kind:`text`,initial:`k`},{key:`mensaje`,label:`MENSAJE`,kind:`text`,initial:`Paleta de comandos`}]}];function Q(e){return`'${e.replaceAll(`\\`,`\\\\`).replaceAll(`'`,`\\'`).replaceAll(`
`,`\\n`).replaceAll(`\r`,``)}'`}function $(e,t){let n=Number(e);return String(Number.isFinite(n)?n:t)}function rt(e){return e===`true`?`true`:`false`}function it(e){let t=e.split(/[\n,]/).map(e=>e.trim()).filter(Boolean);return`[${(t.length?t:[`https://ejemplo.com/pista.mp3`]).map(e=>Q(e)).join(`, `)}]`}function at(e,t){let n=(e,n=``)=>t[e]??n;switch(e){case`audio`:return`// Reproducir audio — edita las constantes
const url = ${Q(n(`url`))};
const volumen = ${$(n(`volumen`),.8)};

const audio = new Audio(url);
audio.volume = volumen;
void audio.play();
`;case`audio-clic`:return`// Audio al hacer clic — edita las constantes
const selector = ${Q(n(`selector`,`#play`))};
const url = ${Q(n(`url`))};
const volumen = ${$(n(`volumen`),1)};

const boton = document.querySelector(selector);
const audio = new Audio(url);
audio.volume = volumen;
boton?.addEventListener("click", () => {
  void audio.play();
});
`;case`musica`:return`// Reproducir música — edita las constantes
const url = ${Q(n(`url`))};
const volumen = ${$(n(`volumen`),.6)};
const bucle = ${rt(n(`bucle`,`true`))};

const musica = new Audio(url);
musica.volume = volumen;
musica.loop = bucle;
void musica.play();
`;case`pistas`:return`// Lista de pistas — edita las constantes
const pistas = ${it(n(`pistas`))};
const volumen = ${$(n(`volumen`),.7)};

let indice = 0;
const musica = new Audio(pistas[0]);
musica.volume = volumen;
musica.addEventListener("ended", () => {
  indice = (indice + 1) % pistas.length;
  musica.src = pistas[indice];
  void musica.play();
});
void musica.play();
`;case`imagen`:return`// Añadir imagen — edita las constantes
const url = ${Q(n(`url`))};
const alt = ${Q(n(`alt`,`Foto`))};
const ancho = ${$(n(`ancho`),320)};
const destino = ${Q(n(`destino`,`body`))};

const imagen = document.createElement("img");
imagen.src = url;
imagen.alt = alt;
imagen.width = ancho;
document.querySelector(destino)?.append(imagen);
`;case`video`:return`// Añadir video — edita las constantes
const url = ${Q(n(`url`))};
const ancho = ${$(n(`ancho`),480)};
const destino = ${Q(n(`destino`,`body`))};

const video = document.createElement("video");
video.src = url;
video.controls = true;
video.width = ancho;
document.querySelector(destino)?.append(video);
`;case`elemento`:return`// Crear elemento — edita las constantes
const etiqueta = ${Q(n(`etiqueta`,`p`))};
const texto = ${Q(n(`texto`))};
const destino = ${Q(n(`destino`,`body`))};

const nodo = document.createElement(etiqueta);
nodo.textContent = texto;
document.querySelector(destino)?.append(nodo);
`;case`clase`:return`// Alternar clase — edita las constantes
const selector = ${Q(n(`selector`,`.tarjeta`))};
const clase = ${Q(n(`clase`,`activa`))};

document.querySelector(selector)?.classList.toggle(clase);
`;case`color`:return`// Cambiar color de fondo — edita las constantes
const selector = ${Q(n(`selector`,`body`))};
const color = ${Q(n(`color`,`#3DFF8A`))};

const nodo = document.querySelector(selector);
if (nodo instanceof HTMLElement) nodo.style.backgroundColor = color;
`;case`scroll`:return`// Scroll suave — edita las constantes
const selector = ${Q(n(`selector`,`#inicio`))};

document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
`;case`copiar`:return`// Copiar texto — edita las constantes
const texto = ${Q(n(`texto`))};

async function copiar() {
  await navigator.clipboard.writeText(texto);
}
void copiar();
`;case`descargar`:return`// Descargar archivo — edita las constantes
const url = ${Q(n(`url`))};
const nombre = ${Q(n(`nombre`,`archivo`))};

const enlace = document.createElement("a");
enlace.href = url;
enlace.download = nombre;
enlace.click();
`;case`guardar`:return`// Guardar dato — edita las constantes
const clave = ${Q(n(`clave`,`meow`))};
const valor = ${Q(n(`valor`))};

localStorage.setItem(clave, valor);
`;case`leer`:return`// Leer dato — edita las constantes
const clave = ${Q(n(`clave`,`meow`))};

const valor = localStorage.getItem(clave);
console.log(valor);
`;case`json`:return`// Pedir JSON — edita las constantes
const url = ${Q(n(`url`))};

async function cargar() {
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  console.log(datos);
}
void cargar();
`;case`tecla`:return`// Detectar tecla — edita las constantes
const tecla = ${Q(n(`tecla`,`Enter`))};
const mensaje = ${Q(n(`mensaje`))};

window.addEventListener("keydown", (event) => {
  if (event.key === tecla) console.log(mensaje);
});
`;case`timer`:return`// Temporizador — edita las constantes
const milisegundos = ${$(n(`ms`),1500)};
const mensaje = ${Q(n(`mensaje`,`Listo`))};

window.setTimeout(() => {
  console.log(mensaje);
}, milisegundos);
`;case`aviso`:return`// Notificación — edita las constantes
const titulo = ${Q(n(`titulo`,`Meow`))};
const mensaje = ${Q(n(`mensaje`))};

void Notification.requestPermission().then((permiso) => {
  if (permiso === "granted") new Notification(titulo, { body: mensaje });
});
`;case`debounce`:return`// Debounce — edita las constantes
const selector = ${Q(n(`selector`,`#buscar`))};
const espera = ${$(n(`ms`),300)};

function debounce(fn, ms) {
  let id = 0;
  return (...args) => {
    window.clearTimeout(id);
    id = window.setTimeout(() => fn(...args), ms);
  };
}

const buscar = debounce((valor) => {
  console.log(valor);
}, espera);

document.querySelector(selector)?.addEventListener("input", (event) => {
  const nodo = event.target;
  if (nodo instanceof HTMLInputElement) buscar(nodo.value);
});
`;case`throttle`:return`// Throttle — edita las constantes
const selector = ${Q(n(`selector`,`#lienzo`))};
const espera = ${$(n(`ms`),120)};

function throttle(fn, ms) {
  let ultimo = 0;
  return (...args) => {
    const ahora = Date.now();
    if (ahora - ultimo < ms) return;
    ultimo = ahora;
    fn(...args);
  };
}

const mover = throttle((x, y) => {
  console.log(x, y);
}, espera);

document.querySelector(selector)?.addEventListener("pointermove", (event) => {
  if (event instanceof PointerEvent) mover(event.clientX, event.clientY);
});
`;case`reintento`:return`// Fetch con reintento — edita las constantes
const url = ${Q(n(`url`))};
const intentos = ${$(n(`intentos`),3)};

async function pedir(queda = intentos) {
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error(String(respuesta.status));
    return await respuesta.json();
  } catch (error) {
    if (queda <= 1) throw error;
    await new Promise((listo) => window.setTimeout(listo, 400));
    return pedir(queda - 1);
  }
}

void pedir().then((datos) => console.log(datos));
`;case`visible`:return`// Al entrar en pantalla — edita las constantes
const selector = ${Q(n(`selector`,`.tarjeta`))};
const clase = ${Q(n(`clase`,`visible`))};
const umbral = ${$(n(`umbral`),.4)};

const observador = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) entrada.target.classList.add(clase);
  }
}, { threshold: umbral });

document.querySelectorAll(selector).forEach((nodo) => observador.observe(nodo));
`;case`arrastre`:return`// Arrastrar archivo — edita las constantes
const selector = ${Q(n(`selector`,`#zona`))};

const zona = document.querySelector(selector);
zona?.addEventListener("dragover", (event) => event.preventDefault());
zona?.addEventListener("drop", (event) => {
  event.preventDefault();
  if (!(event instanceof DragEvent)) return;
  const archivo = event.dataTransfer?.files[0];
  if (archivo) console.log(archivo.name, archivo.size);
});
`;case`tema`:return`// Tema claro u oscuro — edita las constantes
const clave = ${Q(n(`clave`,`tema`))};

const guardado = localStorage.getItem(clave);
const sistema = window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
document.documentElement.dataset.tema = guardado || sistema;

function alternarTema() {
  const actual = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
  document.documentElement.dataset.tema = actual;
  localStorage.setItem(clave, actual);
}
`;case`validar`:return`// Validar formulario — edita las constantes
const selector = ${Q(n(`selector`,`form`))};

const formulario = document.querySelector(selector);
formulario?.addEventListener("submit", (event) => {
  if (!(formulario instanceof HTMLFormElement)) return;
  if (!formulario.checkValidity()) {
    event.preventDefault();
    formulario.reportValidity();
  }
});
`;case`fecha`:{let e=[`full`,`long`,`medium`,`short`].includes(n(`estilo`,`medium`))?n(`estilo`,`medium`):`medium`;return`// Formatear fecha — edita las constantes
const locale = ${Q(n(`locale`,`es-MX`))};
const estilo = ${Q(e)};

const texto = new Intl.DateTimeFormat(locale, {
  dateStyle: estilo,
  timeStyle: "short",
}).format(new Date());
console.log(texto);
`}case`query`:return`// Leer query string — edita las constantes
const clave = ${Q(n(`clave`,`q`))};

const params = new URLSearchParams(location.search);
const valor = params.get(clave);
console.log(valor);
`;case`paralelo`:return`// Peticiones en paralelo — edita las constantes
const urls = ${it(n(`urls`))};

async function cargar() {
  const datos = await Promise.all(urls.map(async (url) => {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error(url);
    return respuesta.json();
  }));
  console.log(datos);
}
void cargar();
`;case`filtro`:return`// Filtrar y ordenar — edita las constantes
const lista = ${it(n(`lista`))};
const buscar = ${Q(n(`q`,``))}.toLowerCase();

const salida = lista
  .filter((item) => item.toLowerCase().includes(buscar))
  .sort((a, b) => a.localeCompare(b, "es"));
console.log(salida);
`;case`atajo`:return`// Atajo Ctrl o Cmd — edita las constantes
const tecla = ${Q(n(`tecla`,`k`))};
const mensaje = ${Q(n(`mensaje`))};

window.addEventListener("keydown", (event) => {
  const misma = event.key.toLowerCase() === tecla.toLowerCase();
  if (misma && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    console.log(mensaje);
  }
});
`;default:return`// Elige una función
`}}var ot=[`MEDIA`,`PÁGINA`,`DATOS`,`EVENTOS`,`AVANZADO`];function st(){let e={};for(let t of Z)e[t.id]=Object.fromEntries(t.fields.map(e=>[e.key,e.initial]));return e}function ct(){let e=W(),[t,n]=(0,u.useState)(Z[0].id),[r,a]=(0,u.useState)(`TODO`),[s,c]=(0,u.useState)(st),l=Z.find(e=>e.id===t)??Z[0],_=(0,u.useMemo)(()=>at(l.id,s[l.id]??{}),[l.id,s]),v=Z.filter(e=>r===`TODO`||e.group===r);function y(e,t){c(n=>({...n,[l.id]:{...n[l.id],[e]:t.slice(0,240)}}))}function b(t){n(t.id),e.note(t.title.toUpperCase())}return(0,u.useEffect)(()=>{function t(e){return e instanceof HTMLElement&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)}function n(n){e.state.lab!==`js`||t(n.target)||n.metaKey||n.ctrlKey||n.altKey||(n.key===`c`||n.key===`C`)&&(n.preventDefault(),e.copy(`js-code`,_,`JS COPIADO`))}return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,_]),(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsxs)(f,{title:`JS.SH // CATÁLOGO`,hint:`Las constantes de arriba son lo que cambias`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{pressed:r===`TODO`,onClick:()=>a(`TODO`),children:`TODO`}),ot.map(e=>(0,d.jsx)(p,{pressed:r===e,onClick:()=>a(e),children:e},e))]}),(0,d.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:v.map(e=>(0,d.jsx)(p,{pressed:e.id===l.id,onClick:()=>b(e),children:e.title.toUpperCase()},e.id))})]}),(0,d.jsxs)(`div`,{className:`grid min-w-0 gap-3 lg:grid-cols-2`,children:[(0,d.jsx)(f,{title:l.title.toUpperCase(),hint:l.hint,children:(0,d.jsx)(`div`,{className:`grid gap-3`,children:l.fields.map(e=>e.kind===`bool`?(0,d.jsxs)(`div`,{className:`space-y-1`,children:[(0,d.jsx)(`span`,{className:`text-xs font-bold text-dim`,children:e.label}),(0,d.jsxs)(`div`,{className:`flex gap-2`,children:[(0,d.jsx)(p,{pressed:(s[l.id]?.[e.key]??`false`)===`true`,onClick:()=>y(e.key,`true`),children:`SÍ`}),(0,d.jsx)(p,{pressed:(s[l.id]?.[e.key]??`false`)!==`true`,onClick:()=>y(e.key,`false`),children:`NO`})]})]},e.key):(0,d.jsx)(h,{label:e.label,children:(0,d.jsx)(`input`,{value:s[l.id]?.[e.key]??``,type:e.kind===`number`?`number`:`text`,step:e.kind===`number`?`0.1`:void 0,onChange:t=>y(e.key,t.target.value),className:g})},e.key))})}),(0,d.jsxs)(f,{title:`CÓDIGO // LISTO PARA PEGAR`,hint:`Copia y cambia las constantes si quieres`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:e.state.copiedId===`js-code`,onClick:()=>e.copy(`js-code`,_,`JS COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR`]}),(0,d.jsxs)(p,{onClick:()=>{z(`meow-${l.id}.js`,_,`text/javascript;charset=utf-8`),e.note(`JS DESCARGADO`)},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`.JS`]})]}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copiar función`]}),(0,d.jsx)(`pre`,{className:`mt-3 max-h-96 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright`,children:_})]})]})]})}function lt({bg:e,fg:t,label:n}){let r=k(e,t),i=A(r);return(0,d.jsxs)(`p`,{className:`flex items-center justify-between gap-2 text-xs`,children:[(0,d.jsx)(`span`,{className:`text-dim`,children:n}),(0,d.jsxs)(`span`,{className:`font-bold ${i===`NO`?`text-dim`:i===`AA G`?`text-fg`:`text-bright`}`,children:[r.toFixed(1),` `,i]})]})}function ut({index:e,hex:t}){let{setSwatchHex:n}=W(),[r,i]=(0,u.useState)(t);return(0,u.useEffect)(()=>i(t),[t]),(0,d.jsx)(`input`,{"aria-label":`Editar hex de la muestra ${e+1}`,spellCheck:!1,value:r,onChange:t=>{let r=t.target.value.toUpperCase();i(r),n(e,r)},onBlur:()=>i(t),className:g+` font-bold tracking-wide`})}function dt(){let e=W(),{state:t,copy:n}=e,r=t.swatches.map(e=>e.hex),u=ee(r,t.prefix),v=te(r,t.prefix),y=t.harmony===`neon`;return(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsxs)(f,{title:`PALETA.SH // CINCO MUESTRAS`,hint:`Clic en un valor para copiarlo`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,d.jsxs)(p,{onClick:e.randomize,title:`Aleatorizar (Espacio)`,children:[(0,d.jsx)(a,{className:`size-4`,"aria-hidden":!0}),`ALEATORIZAR`]}),(0,d.jsxs)(p,{onClick:e.undo,title:`Deshacer (Z)`,children:[(0,d.jsx)(l,{className:`size-4`,"aria-hidden":!0}),`DESHACER`]}),(0,d.jsxs)(p,{onClick:()=>e.setLockAll(!0),children:[(0,d.jsx)(c,{className:`size-4`,"aria-hidden":!0}),`BLOQUEAR`]}),(0,d.jsxs)(p,{onClick:()=>e.setLockAll(!1),children:[(0,d.jsx)(s,{className:`size-4`,"aria-hidden":!0}),`SOLTAR`]}),(0,d.jsx)(p,{onClick:e.resetPalette,children:`BASE`})]}),(0,d.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:_.map(n=>(0,d.jsx)(p,{pressed:t.harmony===n.id,onClick:()=>e.setHarmony(n.id),children:n.label},n.id))}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`ESPACIO`}),` aleatorizar`,(0,d.jsx)(m,{children:`1-5`}),` bloqueo`,(0,d.jsx)(m,{children:`ENTER`}),` hex`,(0,d.jsx)(m,{children:`U`}),` rgb`,(0,d.jsx)(m,{children:`S`}),` hsl`,(0,d.jsx)(m,{children:`C`}),` variables`,(0,d.jsx)(m,{children:`Z`}),` deshacer`,(0,d.jsx)(m,{children:`M`}),` armonía`]})]}),(0,d.jsx)(`div`,{className:`grid grid-cols-1 gap-2 sm:grid-cols-5`,children:t.swatches.map((r,i)=>{let a=j(r.hex),o=t.active===i;return(0,d.jsxs)(`article`,{className:`flex min-w-0 flex-col border bg-card `+(o?`border-border-active`:`border-border`),children:[(0,d.jsxs)(`button`,{type:`button`,onClick:()=>{e.setActive(i),n(`swatch-${i}`,r.hex,`COPIADO ${r.hex}`)},className:`flex h-24 items-end justify-between px-3 py-2 text-left sm:h-40`,style:{background:r.hex,color:a},children:[(0,d.jsxs)(`span`,{className:`text-sm font-bold`,children:[`0`,i+1]}),(0,d.jsx)(`span`,{className:`text-xs font-bold`,children:r.locked?`LOCK`:`HEX`})]}),(0,d.jsxs)(`div`,{className:`flex flex-1 flex-col gap-2 p-2`,children:[[[`hex`,r.hex],[`rgb`,E(r.hex)],[`hsl`,D(r.hex)]].map(([r,a])=>{let o=`${r}-${i}`;return(0,d.jsxs)(`button`,{type:`button`,onClick:()=>{e.setActive(i),n(o,a,`COPIADO ${a}`)},className:`w-full border border-transparent px-1 py-1 text-left hover:border-border `+(t.copiedId===o?`meow-flash`:``),children:[(0,d.jsx)(`span`,{className:`block text-xs font-bold text-dim`,children:r.toUpperCase()}),(0,d.jsx)(`span`,{className:`block text-xs font-bold break-all text-bright`,children:a})]},r)}),(0,d.jsxs)(`div`,{className:`space-y-1 border-t border-border pt-2`,children:[(0,d.jsx)(lt,{bg:r.hex,fg:`#000000`,label:`TEXTO NEGRO`}),(0,d.jsx)(lt,{bg:r.hex,fg:`#FFFFFF`,label:`TEXTO BLANCO`}),(0,d.jsxs)(`p`,{className:`text-xs text-dim`,children:[`IDEAL`,` `,(0,d.jsx)(`span`,{className:`font-bold text-bright`,children:a===`#000000`?`NEGRO`:`BLANCO`})]})]}),(0,d.jsx)(`div`,{className:`mt-auto flex items-center gap-2`,children:(0,d.jsxs)(p,{pressed:r.locked,onClick:()=>e.toggleLock(i),title:`Bloquear muestra ${i+1}`,children:[r.locked?(0,d.jsx)(c,{className:`size-4`}):(0,d.jsx)(s,{className:`size-4`}),r.locked?`FIJO`:`LIBRE`]})}),(0,d.jsx)(ut,{index:i,hex:r.hex})]})]},i)})}),(0,d.jsxs)(f,{title:`DISEÑO // DEGRADADO, NEÓN Y MOSAICO`,hint:`Se arma con las cinco muestras`,children:[(0,d.jsx)(`div`,{className:`h-16 border border-border`,style:{background:`linear-gradient(90deg, ${r.join(`, `)})`},role:`img`,"aria-label":`Degradado de la paleta`}),(0,d.jsx)(`div`,{className:`mt-3 grid grid-cols-5`,children:r.map((e,t)=>(0,d.jsxs)(`div`,{className:`flex h-16 items-end border border-border p-1 text-xs font-bold sm:h-20`,style:{background:y?`#050505`:e,color:y?e:j(e),boxShadow:y?`inset 0 0 18px ${e}`:void 0},children:[`0`,t+1]},e+t))}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:t.copiedId===`css-gradient`,onClick:()=>n(`css-gradient`,v.gradient,`DEGRADADO COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`DEGRADADO`]}),(0,d.jsxs)(p,{flash:t.copiedId===`css-mosaic`,onClick:()=>n(`css-mosaic`,v.mosaic,`MOSAICO COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`MOSAICO`]}),(0,d.jsxs)(p,{flash:t.copiedId===`css-neon`,onClick:()=>n(`css-neon`,v.neon,`NEÓN COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`NEÓN`]})]})]}),(0,d.jsx)(f,{title:`CONTRASTE // FONDO × TEXTO`,hint:`AA 4.5 · AAA 7 · AA G 3 texto grande`,children:(0,d.jsx)(`div`,{className:`min-w-0 overflow-x-auto`,children:(0,d.jsxs)(`table`,{className:`w-full min-w-max border-collapse text-left text-xs`,children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{className:`text-dim`,children:[(0,d.jsx)(`th`,{className:`px-2 py-2 font-bold`,children:`FONDO`}),P.map(e=>(0,d.jsx)(`th`,{className:`px-2 py-2 font-bold`,children:e.label},e.id)),r.map((e,t)=>(0,d.jsxs)(`th`,{className:`px-2 py-2 font-bold`,children:[`0`,t+1]},e+t))]})}),(0,d.jsx)(`tbody`,{children:r.map((e,t)=>(0,d.jsxs)(`tr`,{className:`border-t border-border`,children:[(0,d.jsxs)(`th`,{className:`px-2 py-2 text-left font-bold text-bright`,children:[(0,d.jsx)(`span`,{className:`mr-2 inline-block size-3 border border-border align-middle`,style:{background:e}}),`0`,t+1]}),[...P.map(e=>e.hex),...r].map((r,i)=>{let a=k(e,r),o=A(a);return(0,d.jsx)(`td`,{className:`px-1 py-1`,children:(0,d.jsxs)(`button`,{type:`button`,onClick:()=>n(`ratio-${t}-${i}`,`${e} sobre ${r} · ${a.toFixed(2)}:1 ${o}`,`COPIADO ${a.toFixed(1)} ${o}`),className:`flex w-full min-w-16 flex-col items-start px-1 py-1 hover:bg-card-hover`,style:{background:e,color:r},children:[(0,d.jsx)(`span`,{className:`font-bold`,children:o}),(0,d.jsx)(`span`,{children:a.toFixed(1)})]})},`${t}-${i}`)})]},e+t))})]})})}),(0,d.jsxs)(f,{title:`EXPORTAR // VARIABLES CSS`,hint:`Listas para :root`,children:[(0,d.jsxs)(`div`,{className:`flex flex-col gap-3 sm:flex-row sm:items-end`,children:[(0,d.jsx)(`div`,{className:`sm:w-48`,children:(0,d.jsx)(h,{label:`PREFIJO`,children:(0,d.jsx)(`input`,{value:t.prefix,spellCheck:!1,onChange:t=>e.setPrefix(t.target.value),className:g})})}),(0,d.jsxs)(`div`,{className:`flex flex-wrap items-end gap-2`,children:[(0,d.jsxs)(p,{flash:t.copiedId===`css-vars`,onClick:e.copyCssVars,children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR CSS`]}),(0,d.jsxs)(p,{onClick:e.downloadPalette,children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`DESCARGAR .CSS`]})]})]}),(0,d.jsx)(`pre`,{className:`mt-3 min-w-0 overflow-x-auto border border-border bg-bg p-3 text-xs leading-relaxed text-bright`,children:u})]})]})}var ft=[{id:`terminal`,label:`TERMINAL`},{id:`rayas`,label:`RAYAS`},{id:`minima`,label:`MÍNIMA`},{id:`bloque`,label:`BLOQUE`}],pt={style:`terminal`,header:0,body:2,alt:4,border:1,ink:`auto`,striped:!0,compact:!1,headers:[`NOMBRE`,`VALOR`,`NOTA`],rows:[[`audio`,`url`,`mp3 o wav`],[`imagen`,`src`,`alt y ancho`],[`color`,`#3DFF8A`,`de la paleta`]]};function mt(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function ht(e,t){return x(e[t]??``)??`#14110E`}function gt(e,t){let n=ht(t,e.header),r=ht(t,e.body),i=ht(t,e.alt),a=ht(t,e.border),o=e.ink===`negro`?`#000000`:e.ink===`blanco`?`#FFFFFF`:j(r),s=j(n),c=e.compact?`6px 8px`:`10px 12px`,l=e.striped?`.meow-table tbody tr:nth-child(even) td { background: ${i}; color: ${j(i)}; }`:``,u=``;return u=e.style===`bloque`?`.meow-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 6px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  color: ${o};
}
.meow-table th, .meow-table td {
  padding: ${c};
  text-align: left;
  background: ${r};
  border: 2px solid ${a};
}
.meow-table th {
  background: ${n};
  color: ${s};
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
${l}`:e.style===`minima`?`.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  background: ${r};
  color: ${o};
}
.meow-table th, .meow-table td {
  padding: ${c};
  text-align: left;
  border-bottom: 1px solid ${a};
}
.meow-table th {
  color: ${n};
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
${l}`:e.style===`rayas`?`.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  color: ${o};
}
.meow-table th, .meow-table td {
  padding: ${c};
  text-align: left;
}
.meow-table th {
  background: ${n};
  color: ${s};
  letter-spacing: 0.06em;
}
.meow-table td { background: ${r}; }
.meow-table tbody tr:nth-child(even) td { background: ${i}; color: ${j(i)}; }`:`.meow-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  background: ${r};
  color: ${o};
}
.meow-table th, .meow-table td {
  padding: ${c};
  text-align: left;
  border: 1px solid ${a};
}
.meow-table th {
  background: ${n};
  color: ${s};
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
${l}`,{html:`<table class="meow-table">
  <thead>
  <tr>
${e.headers.map(e=>`    <th>${mt(e)}</th>`).join(`
`)}
  </tr>
  </thead>
  <tbody>
${e.rows.map(t=>`  <tr>\n${e.headers.map((e,n)=>`    <td>${mt(t[n]??``)}</td>`).join(`
`)}\n  </tr>`).join(`
`)}
  </tbody>
</table>`,css:`/* Meow Generador App · tabla ${e.style} */\n${u}\n`}}function _t({html:e,css:t}){let n=(0,u.useRef)(null);return(0,u.useEffect)(()=>{let r=n.current;if(!r)return;let i=r.shadowRoot??r.attachShadow({mode:`open`});i.innerHTML=`<style>:host{display:block;overflow:auto}${t}</style>${e}`},[e,t]),(0,d.jsx)(`div`,{ref:n,className:`min-h-40`})}function vt({label:e,value:t,hexes:n,onPick:r}){return(0,d.jsxs)(`div`,{className:`space-y-1`,children:[(0,d.jsx)(`span`,{className:`text-xs font-bold text-dim`,children:e}),(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:n.map((n,i)=>(0,d.jsx)(`button`,{type:`button`,"aria-label":`${e} ${i+1}`,"aria-pressed":t===i,onClick:()=>r(i),className:`size-11 border `+(t===i?`border-border-active`:`border-border`),style:{background:n}},`${e}-${i}`))})]})}function yt(){let e=W(),[t,n]=(0,u.useState)(pt),r=e.state.swatches.map(e=>e.hex),a=(0,u.useMemo)(()=>gt(t,r),[t,r]);function s(e){n(t=>({...t,...e}))}function c(e,n){s({headers:t.headers.map((t,r)=>r===e?n.slice(0,32):t)})}function l(e,n,r){s({rows:t.rows.map((t,i)=>i===e?t.map((e,t)=>t===n?r.slice(0,48):e):t)})}function _(){t.headers.length>=6||s({headers:[...t.headers,`COL ${t.headers.length+1}`],rows:t.rows.map(e=>[...e,``])})}function v(){t.headers.length<=1||s({headers:t.headers.slice(0,-1),rows:t.rows.map(e=>e.slice(0,-1))})}function y(){t.rows.length>=10||s({rows:[...t.rows,t.headers.map(()=>``)]})}function b(){t.rows.length<=1||s({rows:t.rows.slice(0,-1)})}let x=`${a.html}\n\n<style>\n${a.css}</style>\n`;return(0,u.useEffect)(()=>{function t(e){return e instanceof HTMLElement&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)}function n(n){e.state.lab!==`tabla`||t(n.target)||n.metaKey||n.ctrlKey||n.altKey||(n.key===`c`||n.key===`C`)&&(n.preventDefault(),e.copy(`tabla-both`,x,`TABLA COPIADA`))}return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,x]),(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsx)(f,{title:`VISTA // TABLA`,hint:`El HTML sale de este diseño`,children:(0,d.jsx)(`div`,{className:`overflow-x-auto border border-border bg-bg p-3`,children:(0,d.jsx)(_t,{html:a.html,css:a.css})})}),(0,d.jsxs)(`div`,{className:`grid min-w-0 gap-3 lg:grid-cols-2`,children:[(0,d.jsxs)(f,{title:`DATOS`,hint:`Edita celdas`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{onClick:_,children:`+ COLUMNA`}),(0,d.jsx)(p,{onClick:v,children:`- COLUMNA`}),(0,d.jsx)(p,{onClick:y,children:`+ FILA`}),(0,d.jsx)(p,{onClick:b,children:`- FILA`})]}),(0,d.jsx)(`div`,{className:`mt-3 min-w-0 overflow-x-auto`,children:(0,d.jsxs)(`div`,{className:`grid gap-2`,style:{gridTemplateColumns:`repeat(${t.headers.length}, minmax(7rem, 1fr))`},children:[t.headers.map((e,t)=>(0,d.jsx)(`input`,{value:e,"aria-label":`Encabezado ${t+1}`,onChange:e=>c(t,e.target.value),className:g+` font-bold`},`h-${t}`)),t.rows.map((e,n)=>t.headers.map((t,r)=>(0,d.jsx)(`input`,{value:e[r]??``,"aria-label":`Fila ${n+1} columna ${r+1}`,onChange:e=>l(n,r,e.target.value),className:g},`${n}-${r}`)))]})})]}),(0,d.jsxs)(f,{title:`ESTILO`,hint:`Colores de la paleta`,children:[(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:ft.map(e=>(0,d.jsx)(p,{pressed:t.style===e.id,onClick:()=>s({style:e.id,striped:e.id===`rayas`||t.striped}),children:e.label},e.id))}),(0,d.jsxs)(`div`,{className:`mt-4 grid gap-3`,children:[(0,d.jsx)(vt,{label:`CABECERA`,value:t.header,hexes:r,onPick:e=>s({header:e})}),(0,d.jsx)(vt,{label:`CUERPO`,value:t.body,hexes:r,onPick:e=>s({body:e})}),(0,d.jsx)(vt,{label:`RAYA`,value:t.alt,hexes:r,onPick:e=>s({alt:e})}),(0,d.jsx)(vt,{label:`BORDE`,value:t.border,hexes:r,onPick:e=>s({border:e})})]}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{pressed:t.striped,onClick:()=>s({striped:!t.striped}),children:`RAYAS`}),(0,d.jsx)(p,{pressed:t.compact,onClick:()=>s({compact:!t.compact}),children:`COMPACTA`}),[[`auto`,`TEXTO AUTO`],[`negro`,`NEGRO`],[`blanco`,`BLANCO`]].map(([e,n])=>(0,d.jsx)(p,{pressed:t.ink===e,onClick:()=>s({ink:e}),children:n},e))]})]})]}),(0,d.jsxs)(f,{title:`CÓDIGO // HTML + CSS`,hint:`Copia la tabla entera`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:e.state.copiedId===`tabla-html`,onClick:()=>e.copy(`tabla-html`,a.html,`HTML COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`HTML`]}),(0,d.jsxs)(p,{flash:e.state.copiedId===`tabla-css`,onClick:()=>e.copy(`tabla-css`,a.css,`CSS COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`CSS`]}),(0,d.jsxs)(p,{flash:e.state.copiedId===`tabla-both`,onClick:()=>e.copy(`tabla-both`,x,`TABLA COPIADA`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`AMBOS`]}),(0,d.jsxs)(p,{onClick:()=>{z(`meow-tabla.html`,`<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><style>\n${a.css}</style></head><body>\n${a.html}\n</body></html>\n`,`text/html;charset=utf-8`),e.note(`TABLA DESCARGADA`)},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`HTML`]})]}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copiar HTML y CSS`]}),(0,d.jsx)(h,{label:`HTML`,children:(0,d.jsx)(`pre`,{className:`mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-bright`,children:a.html})}),(0,d.jsx)(h,{label:`CSS`,children:(0,d.jsx)(`pre`,{className:`mt-1 max-h-64 min-w-0 overflow-auto border border-border bg-bg p-3 text-xs text-fg`,children:a.css})})]})]})}function bt(e){return e.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi,``).replace(/\son[a-z]+\s*=\s*"[^"]*"/gi,``).replace(/\son[a-z]+\s*=\s*'[^']*'/gi,``)}function xt(e,t,n){return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}">
  <image href="${e}" width="${t}" height="${n}" />
</svg>
`}function St(e){return Math.max(0,Math.min(255,e)).toString(16).padStart(2,`0`)}function Ct(e,t,n){let r=[];for(let i=0;i<t;i++){let t=0;for(;t<e;){let a=(i*e+t)*4,o=n[a+3];if(o<12){t+=1;continue}let s=n[a],c=n[a+1],l=n[a+2],u=t+1;for(;u<e;){let t=(i*e+u)*4;if(n[t]!==s||n[t+1]!==c||n[t+2]!==l||Math.abs(n[t+3]-o)>10)break;u+=1}let d=o>250?``:` opacity="${(o/255).toFixed(2)}"`;r.push(`<rect x="${t}" y="${i}" width="${u-t}" height="1" fill="#${St(s)}${St(c)}${St(l)}"${d}/>`),t=u}}return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" shape-rendering="crispEdges">
  ${r.join(`
  `)}
</svg>
`}function wt(e,t=512){let n=e.match(/viewBox\s*=\s*["']\s*([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s*["']/i),r=e.match(/\bwidth\s*=\s*["']([\d.]+)/i),i=e.match(/\bheight\s*=\s*["']([\d.]+)/i),a=r?Number(r[1]):0,o=i?Number(i[1]):0;if((!a||!o)&&n&&(a||=Number(n[3]),o||=Number(n[4])),!a||!o||!Number.isFinite(a)||!Number.isFinite(o))return{width:t,height:t};let s=Math.min(1,1400/Math.max(a,o));return{width:Math.max(1,Math.round(a*s)),height:Math.max(1,Math.round(o*s))}}function Tt(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result??``)),r.onerror=()=>n(Error(`lectura`)),e.type===`image/svg+xml`||e.name.toLowerCase().endsWith(`.svg`)?r.readAsText(e):r.readAsDataURL(e)})}function Et(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`imagen`)),r.src=e})}function Dt(e){let t=e.name.toLowerCase();return e.type===`image/svg+xml`||t.endsWith(`.svg`)?`svg`:e.type===`image/png`||e.type===`image/jpeg`||t.endsWith(`.png`)||t.endsWith(`.jpg`)||t.endsWith(`.jpeg`)?`raster`:null}async function Ot(e,t,n){let r=bt(e),i=wt(r),a=new Blob([r],{type:`image/svg+xml`}),o=URL.createObjectURL(a);try{let e=await Et(o),r=document.createElement(`canvas`);r.width=i.width,r.height=i.height;let a=r.getContext(`2d`);if(!a)throw Error(`canvas`);t===`jpeg`&&(a.fillStyle=`#ffffff`,a.fillRect(0,0,r.width,r.height)),a.drawImage(e,0,0,r.width,r.height);let s=await new Promise(e=>r.toBlob(e,t===`jpeg`?`image/jpeg`:`image/png`,n));if(!s)throw Error(`blob`);return s}finally{URL.revokeObjectURL(o)}}function kt(){let e=W(),[t,n]=(0,u.useState)(`incrustar`),[r,a]=(0,u.useState)(48),[s,c]=(0,u.useState)(.92),[l,h]=(0,u.useState)(``),[g,_]=(0,u.useState)(``),[v,y]=(0,u.useState)(``),[b,x]=(0,u.useState)(``),[S,C]=(0,u.useState)(`Suelta un PNG, JPG o SVG`),w=(0,u.useRef)(null),T=(0,u.useRef)(``),E=(0,u.useRef)(null),D=(0,u.useRef)(null),O=(0,u.useRef)(``),k=(0,u.useRef)(``),A=(0,u.useRef)(0);(0,u.useEffect)(()=>()=>{O.current&&URL.revokeObjectURL(O.current),k.current&&URL.revokeObjectURL(k.current)},[]);function j(e){O.current&&URL.revokeObjectURL(O.current),O.current=e,y(e)}function ee(e){k.current&&URL.revokeObjectURL(k.current);let t=URL.createObjectURL(e);k.current=t,E.current=e,x(t)}async function te(){let e=w.current,n=T.current;if(!e||!n)return;let i=++A.current,a=t===`incrustar`?xt(n,e.naturalWidth,e.naturalHeight):await At(e,r);if(i!==A.current)return;_(a);let o=await Ot(a,`png`,1);i===A.current&&(ee(o),j(URL.createObjectURL(new Blob([a],{type:`image/svg+xml`}))))}async function M(n){let r=Dt(n);if(!r){C(`SOLO PNG, JPG O SVG`),e.note(`FORMATO NO VÁLIDO`);return}if(n.size>8e6){C(`MÁXIMO 8 MB`),e.note(`ARCHIVO GRANDE`);return}h(n.name.replace(/\.[^.]+$/,``));let i=await Tt(n);if(r===`svg`){let t=bt(i);w.current=null,T.current=``,A.current+=1,_(t),j(URL.createObjectURL(new Blob([t],{type:`image/svg+xml`}))),ee(await Ot(t,`png`,1)),C(`SVG LISTO · PNG Y JPG SALEN DE ESTE DIBUJO`),e.note(`SVG CARGADO`);return}let a=await Et(i);w.current=a,T.current=i,await te(),C(t===`incrustar`?`PNG/JPG ENVUELTO EN SVG`:`TRAZO POR RECTÁNGULOS`),e.note(`CONVERTIDO A SVG`)}return(0,u.useEffect)(()=>{w.current&&te().catch(()=>e.note(`NO SE PUDO TRAZAR`))},[t,r]),(0,u.useEffect)(()=>{function t(e){return e instanceof HTMLElement&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)}function n(n){e.state.lab!==`svg`||t(n.target)||n.metaKey||n.ctrlKey||n.altKey||(n.key===`c`||n.key===`C`)&&g&&(n.preventDefault(),e.copy(`svg-code`,g,`SVG COPIADO`))}return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,g]),(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsxs)(f,{title:`SVG.SH // PNG JPG Y SVG`,hint:S,children:[(0,d.jsxs)(`div`,{onDragOver:e=>e.preventDefault(),onDrop:t=>{t.preventDefault();let n=t.dataTransfer.files[0];n&&M(n).catch(()=>e.note(`NO SE PUDO LEER`))},className:`flex flex-col items-start gap-3 border border-dashed border-border bg-bg p-4`,children:[(0,d.jsx)(`p`,{className:`text-sm text-bright`,children:`Suelta aquí un PNG, JPG o SVG`}),(0,d.jsx)(p,{onClick:()=>D.current?.click(),children:`ELEGIR ARCHIVO`}),(0,d.jsx)(`input`,{ref:D,type:`file`,accept:`image/png,image/jpeg,image/svg+xml,.svg`,className:`sr-only`,onChange:t=>{let n=t.target.files?.[0];n&&M(n).catch(()=>e.note(`NO SE PUDO LEER`)),t.target.value=``}})]}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsx)(p,{pressed:t===`incrustar`,onClick:()=>n(`incrustar`),children:`INCRUSTAR`}),(0,d.jsx)(p,{pressed:t===`pixel`,onClick:()=>n(`pixel`),children:`TRAZO PIXEL`})]}),(0,d.jsxs)(`label`,{className:`mt-3 block space-y-1`,children:[(0,d.jsxs)(`span`,{className:`text-xs font-bold text-dim`,children:[`DETALLE DEL TRAZO `,r,`px`]}),(0,d.jsx)(`input`,{type:`range`,min:16,max:72,value:r,onChange:e=>a(Number(e.target.value))})]}),(0,d.jsxs)(`p`,{className:`mt-3 flex flex-wrap items-center gap-2 text-xs text-dim`,children:[(0,d.jsx)(m,{children:`C`}),` copiar SVG`]})]}),(0,d.jsxs)(f,{title:`VISTA // ENTRADA Y SALIDA`,hint:l||`sin archivo`,children:[(0,d.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[(0,d.jsxs)(`figure`,{className:`min-w-0 border border-border bg-bg p-3`,children:[(0,d.jsx)(`figcaption`,{className:`mb-2 text-xs font-bold text-dim`,children:`SVG`}),v?(0,d.jsx)(`img`,{src:v,alt:`SVG convertido`,className:`max-h-72 max-w-full`}):(0,d.jsx)(`p`,{className:`text-sm text-dim`,children:`Todavía no hay dibujo.`})]}),(0,d.jsxs)(`figure`,{className:`min-w-0 border border-border bg-bg p-3`,children:[(0,d.jsx)(`figcaption`,{className:`mb-2 text-xs font-bold text-dim`,children:`PNG`}),b?(0,d.jsx)(`img`,{src:b,alt:`PNG convertido`,className:`max-h-72 max-w-full`}):(0,d.jsx)(`p`,{className:`text-sm text-dim`,children:`El PNG aparece al convertir.`})]})]}),(0,d.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,d.jsxs)(p,{flash:e.state.copiedId===`svg-code`,disabled:!g,onClick:()=>e.copy(`svg-code`,g,`SVG COPIADO`),children:[(0,d.jsx)(i,{className:`size-4`,"aria-hidden":!0}),`COPIAR SVG`]}),(0,d.jsxs)(p,{disabled:!g,onClick:()=>{B(`${l||`meow`}.svg`,new Blob([g],{type:`image/svg+xml`})),e.note(`SVG DESCARGADO`)},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`SVG`]}),(0,d.jsxs)(p,{disabled:!g,onClick:()=>{E.current&&(B(`${l||`meow`}.png`,E.current),e.note(`PNG DESCARGADO`))},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`PNG`]}),(0,d.jsxs)(p,{disabled:!g,onClick:()=>{Ot(g,`jpeg`,s).then(t=>{B(`${l||`meow`}.jpg`,t),e.note(`JPG DESCARGADO`)})},children:[(0,d.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`JPG`]})]}),(0,d.jsxs)(`label`,{className:`mt-3 block max-w-xs space-y-1`,children:[(0,d.jsxs)(`span`,{className:`text-xs font-bold text-dim`,children:[`CALIDAD JPG `,Math.round(s*100)]}),(0,d.jsx)(`input`,{type:`range`,min:60,max:100,value:Math.round(s*100),onChange:e=>c(Number(e.target.value)/100)})]})]})]})}async function At(e,t){let n=Math.min(1,t/Math.max(e.naturalWidth,e.naturalHeight)),r=Math.max(1,Math.round(e.naturalWidth*n)),i=Math.max(1,Math.round(e.naturalHeight*n)),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});if(!o)return xt(e.src,e.naturalWidth,e.naturalHeight);o.drawImage(e,0,0,r,i);let s=o.getImageData(0,0,r,i).data;return Ct(r,i,s)}var jt=[{id:`paleta`,label:`PALETA`,key:`1`},{id:`ascii`,label:`ASCII`,key:`2`},{id:`css`,label:`CSS`,key:`3`},{id:`svg`,label:`SVG`,key:`4`},{id:`tabla`,label:`TABLA`,key:`5`},{id:`js`,label:`JS`,key:`6`},{id:`git`,label:`GIT`,key:`7`}],Mt=[{id:`green`,label:`FÓSFORO`,dot:`#00ff66`},{id:`amber`,label:`ÁMBAR`,dot:`#ffb000`},{id:`cyan`,label:`CIAN`,dot:`#00f0ff`},{id:`dracula`,label:`DRÁCULA`,dot:`#bd93f9`},{id:`mono`,label:`MONO`,dot:`#eeeeee`},{id:`cappuccino`,label:`CAFÉ`,dot:`#e69a58`}];function Nt(){let[e,t]=(0,u.useState)(`--:--:--`);return(0,u.useEffect)(()=>{let e=()=>t(new Date().toLocaleTimeString(`es-MX`,{hour12:!1,timeZone:`America/Mexico_City`}));e();let n=window.setInterval(e,1e3);return()=>window.clearInterval(n)},[]),(0,d.jsxs)(`span`,{className:`text-bright`,children:[e,` CDMX`]})}function Pt(){let e=W(),{state:t}=e;return(0,d.jsxs)(`div`,{className:`relative min-h-screen`,children:[(0,d.jsx)(`div`,{className:`scanlines`,"aria-hidden":!0}),(0,d.jsx)(`div`,{className:`vignette`,"aria-hidden":!0}),(0,d.jsx)(`div`,{className:`relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-3 py-4 sm:px-4 sm:py-6`,children:(0,d.jsxs)(`div`,{className:`flex min-w-0 flex-1 flex-col border border-border bg-bg`,children:[(0,d.jsxs)(`header`,{className:`flex flex-wrap items-center gap-3 border-b border-border bg-status px-3 py-2`,children:[(0,d.jsxs)(`span`,{className:`flex items-center gap-1.5`,"aria-hidden":!0,children:[(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-dim`}),(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-fg`}),(0,d.jsx)(`span`,{className:`size-2.5 rounded-full bg-accent`})]}),(0,d.jsxs)(`p`,{className:`min-w-0 text-xs font-bold text-bright sm:text-sm`,children:[`meow@generador — `,(0,d.jsx)(`span`,{className:`text-accent`,children:`MEOW GENERADOR APP`})]}),(0,d.jsx)(`p`,{className:`ml-auto hidden text-xs text-dim lg:block`,children:`TUI_ENGINE · paleta / ascii / css / svg / tabla / js / git`})]}),(0,d.jsx)(`div`,{className:`flex flex-wrap items-center gap-1 border-b border-border bg-status px-2 py-1`,role:`radiogroup`,"aria-label":`Tema de color`,children:Mt.map(n=>(0,d.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":t.theme===n.id,onClick:()=>e.setTheme(n.id),className:`inline-flex min-h-11 items-center gap-2 px-2 text-xs font-bold `+(t.theme===n.id?`text-bright`:`text-dim`),children:[(0,d.jsx)(`span`,{className:`size-2.5 rounded-full`,style:{background:n.dot},"aria-hidden":!0}),n.label]},n.id))}),(0,d.jsxs)(`div`,{className:`border-b border-border px-3 py-4 sm:px-5`,children:[(0,d.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4`,children:[(0,d.jsxs)(`div`,{className:`min-w-0`,children:[(0,d.jsx)(`p`,{className:`text-xs font-bold text-accent`,children:`root@meow-lab:~$ ./generador`}),(0,d.jsx)(`h1`,{className:`mt-1 text-xl font-bold tracking-wide text-bright sm:text-2xl`,children:`MEOW GENERADOR APP`}),(0,d.jsx)(`p`,{className:`mt-1 max-w-xl text-sm text-fg`,children:`Paleta, ASCII, CSS, SVG, tablas y JS. También un kit de GitHub para compilar APK, Linux, Windows y macOS.`})]}),(0,d.jsx)(`pre`,{className:`hidden text-xs leading-none text-fg md:block`,"aria-hidden":!0,children:`  /\\_/\\
 ( o.o )
  > ^ <`})]}),(0,d.jsxs)(`nav`,{className:`mt-4 flex flex-wrap gap-2`,"aria-label":`Laboratorios`,children:[jt.map(n=>(0,d.jsxs)(p,{pressed:t.lab===n.id,onClick:()=>e.setLab(n.id),children:[n.label,(0,d.jsxs)(`span`,{className:`text-dim`,children:[`ALT+`,n.key]})]},n.id)),(0,d.jsxs)(p,{onClick:()=>e.toggleHelp(!0),children:[`ATAJOS `,(0,d.jsx)(`span`,{className:`text-dim`,children:`?`})]})]})]}),(0,d.jsxs)(`main`,{className:`min-w-0 flex-1 bg-card p-3 sm:p-4`,children:[(0,d.jsx)(`p`,{className:`sr-only`,"aria-live":`polite`,children:t.notice}),t.lab===`paleta`?(0,d.jsx)(dt,{}):null,t.lab===`ascii`?(0,d.jsx)(Re,{}):null,t.lab===`css`?(0,d.jsx)(Ve,{}):null,t.lab===`svg`?(0,d.jsx)(kt,{}):null,t.lab===`tabla`?(0,d.jsx)(yt,{}):null,t.lab===`js`?(0,d.jsx)(ct,{}):null,t.lab===`git`?(0,d.jsx)(tt,{}):null]}),(0,d.jsxs)(`footer`,{className:`flex flex-wrap items-center justify-between gap-2 border-t border-border bg-status px-3 py-2 text-xs text-dim`,children:[(0,d.jsxs)(`span`,{className:`font-bold text-fg`,children:[`STATUS 200 · `,t.notice]}),(0,d.jsxs)(`span`,{className:`flex flex-wrap items-center gap-3`,children:[(0,d.jsx)(Nt,{}),(0,d.jsx)(`span`,{className:`font-bold text-accent`,children:`MEOW v1.0`})]})]})]})}),t.help?(0,d.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-3 sm:items-center`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`help-title`,onClick:()=>e.toggleHelp(!1),children:(0,d.jsxs)(`div`,{className:`max-h-full w-full max-w-lg overflow-auto border border-border-active bg-card p-4`,onClick:e=>e.stopPropagation(),children:[(0,d.jsxs)(`h2`,{id:`help-title`,className:`text-sm font-bold text-bright`,children:[(0,d.jsx)(`span`,{className:`text-accent`,children:`> `}),`ATAJOS`]}),(0,d.jsxs)(`ul`,{className:`mt-3 space-y-2 text-sm text-fg`,children:[(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`ALT`}),` + `,(0,d.jsx)(m,{children:`1`}),` … `,(0,d.jsx)(m,{children:`7`}),` cambiar laboratorio`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`ESPACIO`}),` / `,(0,d.jsx)(m,{children:`R`}),` aleatorizar lo que no esté bloqueado`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`1-5`}),` bloqueo · `,(0,d.jsx)(m,{children:`←`}),` `,(0,d.jsx)(m,{children:`→`}),` muestra activa`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`ENTER`}),` hex · `,(0,d.jsx)(m,{children:`U`}),` rgb · `,(0,d.jsx)(m,{children:`S`}),` hsl · `,(0,d.jsx)(m,{children:`C`}),` variables`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`Z`}),` deshacer · `,(0,d.jsx)(m,{children:`M`}),` siguiente armonía`]}),(0,d.jsxs)(`li`,{children:[`ASCII: `,(0,d.jsx)(m,{children:`C`}),` plano · `,(0,d.jsx)(m,{children:`A`}),` ANSI · `,(0,d.jsx)(m,{children:`D`}),` txt`]}),(0,d.jsxs)(`li`,{children:[`CSS, tabla y JS: `,(0,d.jsx)(m,{children:`C`}),` copia el código. SVG: `,(0,d.jsx)(m,{children:`C`}),` copia el dibujo. GIT: `,(0,d.jsx)(m,{children:`C`}),` copia el archivo.`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(m,{children:`ESC`}),` cierra esto`]})]}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(p,{onClick:()=>e.toggleHelp(!1),children:`CERRAR`})})]})}):null]})}function Ft(){return(0,d.jsx)(Ie,{children:(0,d.jsx)(Pt,{})})}export{Ft as component};
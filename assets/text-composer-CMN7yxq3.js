import{O as c,r as b,j as r,ae as T,a0 as V,q as H,R as C,x as K}from"./index-Bpv-IBq5.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=c("Bold",[["path",{d:"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",key:"mg9rjx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=c("Heading2",[["path",{d:"M4 12h8",key:"17cfdx"}],["path",{d:"M4 18V6",key:"1rz3zl"}],["path",{d:"M12 18V6",key:"zqpxq5"}],["path",{d:"M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1",key:"9jr5yi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=c("Heading3",[["path",{d:"M4 12h8",key:"17cfdx"}],["path",{d:"M4 18V6",key:"1rz3zl"}],["path",{d:"M12 18V6",key:"zqpxq5"}],["path",{d:"M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2",key:"68ncm8"}],["path",{d:"M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2",key:"1ejuhz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=c("Italic",[["line",{x1:"19",x2:"10",y1:"4",y2:"4",key:"15jd3p"}],["line",{x1:"14",x2:"5",y1:"20",y2:"20",key:"bu0au3"}],["line",{x1:"15",x2:"9",y1:"4",y2:"20",key:"uljnxc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=c("RemoveFormatting",[["path",{d:"M4 7V4h16v3",key:"9msm58"}],["path",{d:"M5 20h6",key:"1h6pxn"}],["path",{d:"M13 4 8 20",key:"kqq6aj"}],["path",{d:"m15 15 5 5",key:"me55sn"}],["path",{d:"m20 15-5 5",key:"11p7ol"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=c("Type",[["polyline",{points:"4 7 4 4 20 4 20 7",key:"1nosan"}],["line",{x1:"9",x2:"15",y1:"20",y2:"20",key:"swin9y"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20",key:"1tx1rr"}]]);function U({value:t,onChange:p,label:j,rows:E=5,heading:u=!1}){const d=b.useRef(null),h=b.useRef({start:0,end:0}),[x,k]=b.useState(!1),m=()=>{const e=d.current;e&&(h.current={start:e.selectionStart,end:e.selectionEnd})},y=(e,s)=>{h.current={start:e,end:s},requestAnimationFrame(()=>{var n,a;(n=d.current)==null||n.focus(),(a=d.current)==null||a.setSelectionRange(e,s)})},w=e=>{var z;if(!d.current){k(!1);return}const n=Math.min(h.current.start,t.length),a=Math.min(h.current.end,t.length);if(e==="link"){const i=t.slice(n,a)||((z=window.prompt("Texto visível do link",""))==null?void 0:z.trim());if(!i||/[\[\]\r\n]/.test(i))return;const S=window.prompt("Endereço do link","https://");if(S===null)return;const g=K(S);if(!g||/[\s()]/.test(g)){window.alert("Informe um endereço válido (https://, http://, mailto: ou rota interna), sem espaços ou parênteses.");return}p(t.slice(0,n)+"["+i+"]("+g+")"+t.slice(a)),y(n+1,n+1+i.length);return}if(e==="bold"||e==="italic"||e==="accent"){const o=e==="bold"?"**":e==="italic"?"*":"==",i=t.slice(n,a)||"texto";if(n>=o.length&&t.slice(n-o.length,n)===o&&t.slice(a,a+o.length)===o){p(t.slice(0,n-o.length)+i+t.slice(a+o.length)),y(n-o.length,n-o.length+i.length);return}p(t.slice(0,n)+o+i+o+t.slice(a)),y(n+o.length,n+o.length+i.length);return}const l=t.lastIndexOf(`
`,Math.max(0,n-1))+1,M=t.indexOf(`
`,n),I=M<0?t.length:M,q=t.slice(l,I).replace(/^#{1,3}\s*/,""),f=e==="h2"?"## ":e==="h3"?"### ":"";p(t.slice(0,l)+f+q+t.slice(I)),y(l+f.length,l+f.length+q.length)},N=e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey){const s=e.key.toLowerCase();(s==="b"||s==="i"||s==="k")&&(e.preventDefault(),m(),w(s==="b"?"bold":s==="i"?"italic":"link"))}},R=[{key:"bold",name:"Negrito · Ctrl+B",icon:B,aria:"Negrito"},{key:"italic",name:"Itálico · Ctrl+I",icon:O,aria:"Itálico"},{key:"link",name:"Inserir link · Ctrl+K",icon:T,aria:"Inserir link"},{key:"accent",name:"Destacar com a cor do tema",icon:V,aria:"Destaque do tema"},{key:"h2",name:"Subtítulo grande",icon:D,aria:"Subtítulo grande"},{key:"h3",name:"Subtítulo menor",icon:F,aria:"Subtítulo menor"},{key:"normal",name:"Texto comum",icon:P,aria:"Texto comum"}];return r.jsxs("div",{className:"text-composer",children:[r.jsxs("div",{className:"composer-toolbar",role:"toolbar","aria-label":"Formatação: "+j,children:[R.map(({key:e,name:s,icon:n,aria:a})=>r.jsx("button",{type:"button",title:s,"aria-label":a,onMouseDown:l=>l.preventDefault(),onClick:()=>w(e),children:r.jsx(n,{size:16})},e)),r.jsx("button",{type:"button",className:x?"active":"","aria-label":x?"Voltar à edição":"Expandir visualização","aria-pressed":x,onClick:()=>k(e=>!e),title:"Alternar edição/prévia",children:x?r.jsx(A,{size:16}):r.jsx(H,{size:16})})]}),x?r.jsxs("div",{className:"composer-preview",children:[r.jsx(C,{value:t,heading:u}),r.jsx("button",{type:"button",onClick:()=>k(!1),children:"Voltar à edição"})]}):r.jsxs(r.Fragment,{children:[r.jsx("textarea",{ref:d,value:t,rows:E,onChange:e=>{p(e.target.value),h.current={start:e.target.selectionStart,end:e.target.selectionEnd}},onSelect:m,onClick:m,onKeyUp:m,onKeyDown:N,"aria-label":j,placeholder:u?"Escreva um título e selecione trechos para formatar.":"Escreva seu texto. Selecione palavras e clique em B, I ou na paleta roxa."}),t.trim()&&r.jsxs("div",{className:"composer-live-preview",children:[r.jsx("span",{className:"composer-preview-label",children:"Prévia formatada"}),r.jsx(C,{value:t,heading:u})]})]}),r.jsx("small",{children:"Selecione palavras e clique em B (negrito), I (itálico) ou na paleta (cor do tema). Para links, selecione o texto e clique no ícone de corrente ou use Ctrl+K. Atalhos: Ctrl+B e Ctrl+I."})]})}export{D as H,U as T};

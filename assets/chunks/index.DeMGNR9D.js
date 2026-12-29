import{p as G,v as nn,q as X,x as en,af as tn,d as on,u as an,o as rn,b as sn,P as ln,k as cn}from"./framework.6uqSfbGU.js";var dn=Object.create,K=Object.defineProperty,un=Object.getOwnPropertyDescriptor,pn=Object.getOwnPropertyNames,mn=Object.getPrototypeOf,gn=Object.prototype.hasOwnProperty,hn=(c,m)=>()=>(m||c((m={exports:{}}).exports,m),m.exports),vn=(c,m,_,b)=>{if(m&&typeof m=="object"||typeof m=="function")for(let u of pn(m))!gn.call(c,u)&&u!==_&&K(c,u,{get:()=>m[u],enumerable:!(b=un(m,u))||b.enumerable});return c},fn=(c,m,_)=>(_=c!=null?dn(mn(c)):{},vn(!c||!c.__esModule?K(_,"default",{value:c,enumerable:!0}):_,c)),bn=hn((c,m)=>{var _=function(){var b=String.fromCharCode,u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",P="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",C={};function $(o,a){if(!C[o]){C[o]={};for(var r=0;r<o.length;r++)C[o][o.charAt(r)]=r}return C[o][a]}var A={compressToBase64:function(o){if(o==null)return"";var a=A._compress(o,6,function(r){return u.charAt(r)});switch(a.length%4){default:case 0:return a;case 1:return a+"===";case 2:return a+"==";case 3:return a+"="}},decompressFromBase64:function(o){return o==null?"":o==""?null:A._decompress(o.length,32,function(a){return $(u,o.charAt(a))})},compressToUTF16:function(o){return o==null?"":A._compress(o,15,function(a){return b(a+32)})+" "},decompressFromUTF16:function(o){return o==null?"":o==""?null:A._decompress(o.length,16384,function(a){return o.charCodeAt(a)-32})},compressToUint8Array:function(o){for(var a=A.compress(o),r=new Uint8Array(a.length*2),n=0,t=a.length;n<t;n++){var g=a.charCodeAt(n);r[n*2]=g>>>8,r[n*2+1]=g%256}return r},decompressFromUint8Array:function(o){if(o==null)return A.decompress(o);for(var a=new Array(o.length/2),r=0,n=a.length;r<n;r++)a[r]=o[r*2]*256+o[r*2+1];var t=[];return a.forEach(function(g){t.push(b(g))}),A.decompress(t.join(""))},compressToEncodedURIComponent:function(o){return o==null?"":A._compress(o,6,function(a){return P.charAt(a)})},decompressFromEncodedURIComponent:function(o){return o==null?"":o==""?null:(o=o.replace(/ /g,"+"),A._decompress(o.length,32,function(a){return $(P,o.charAt(a))}))},compress:function(o){return A._compress(o,16,function(a){return b(a)})},_compress:function(o,a,r){if(o==null)return"";var n,t,g={},f={},S="",w="",v="",x=2,p=3,d=2,h=[],e=0,l=0,s;for(s=0;s<o.length;s+=1)if(S=o.charAt(s),Object.prototype.hasOwnProperty.call(g,S)||(g[S]=p++,f[S]=!0),w=v+S,Object.prototype.hasOwnProperty.call(g,w))v=w;else{if(Object.prototype.hasOwnProperty.call(f,v)){if(v.charCodeAt(0)<256){for(n=0;n<d;n++)e=e<<1,l==a-1?(l=0,h.push(r(e)),e=0):l++;for(t=v.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<d;n++)e=e<<1|t,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=0;for(t=v.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1}x--,x==0&&(x=Math.pow(2,d),d++),delete f[v]}else for(t=g[v],n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1;x--,x==0&&(x=Math.pow(2,d),d++),g[w]=p++,v=String(S)}if(v!==""){if(Object.prototype.hasOwnProperty.call(f,v)){if(v.charCodeAt(0)<256){for(n=0;n<d;n++)e=e<<1,l==a-1?(l=0,h.push(r(e)),e=0):l++;for(t=v.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<d;n++)e=e<<1|t,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=0;for(t=v.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1}x--,x==0&&(x=Math.pow(2,d),d++),delete f[v]}else for(t=g[v],n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1;x--,x==0&&(x=Math.pow(2,d),d++)}for(t=2,n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,h.push(r(e)),e=0):l++,t=t>>1;for(;;)if(e=e<<1,l==a-1){h.push(r(e));break}else l++;return h.join("")},decompress:function(o){return o==null?"":o==""?null:A._decompress(o.length,32768,function(a){return o.charCodeAt(a)})},_decompress:function(o,a,r){var n=[],t=4,g=4,f=3,S="",w=[],v,x,p,d,h,e,l,s={val:r(0),position:a,index:1};for(v=0;v<3;v+=1)n[v]=v;for(p=0,h=Math.pow(2,2),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;switch(p){case 0:for(p=0,h=Math.pow(2,8),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;l=b(p);break;case 1:for(p=0,h=Math.pow(2,16),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;l=b(p);break;case 2:return""}for(n[3]=l,x=l,w.push(l);;){if(s.index>o)return"";for(p=0,h=Math.pow(2,f),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;switch(l=p){case 0:for(p=0,h=Math.pow(2,8),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;n[g++]=b(p),l=g-1,t--;break;case 1:for(p=0,h=Math.pow(2,16),e=1;e!=h;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),p|=(d>0?1:0)*e,e<<=1;n[g++]=b(p),l=g-1,t--;break;case 2:return w.join("")}if(t==0&&(t=Math.pow(2,f),f++),n[l])S=n[l];else if(l===g)S=x+x.charAt(0);else return null;w.push(S),n[g++]=x+S.charAt(0),t--,x=S,t==0&&(t=Math.pow(2,f),f++)}}};return A}();typeof m<"u"&&m!=null&&(m.exports=_)});fn(bn());async function I(c,m={}){typeof c=="object"&&!(c instanceof HTMLElement)&&c.view==="headless"&&(m=c,c=null);let{appUrl:_="https://livecodes.io/",params:b={},config:u={},import:P,headless:C,lite:$,loading:A="lazy",template:o,view:a}=m,r=C||a==="headless",n=null;if(typeof c=="string")n=document.querySelector(c);else if(c instanceof HTMLElement)n=c;else if(!(r&&typeof c=="object"))throw new Error("A valid container element is required.");if(!n)if(r)n=document.createElement("div"),H(n),document.body.appendChild(n);else throw new Error(`Cannot find element: "${c}"`);let t;try{t=new URL(_)}catch{throw new Error(`"${_}" is not a valid URL.`)}let g=t.origin;if(typeof b=="object"&&Object.keys(b).forEach(i=>{t.searchParams.set(i,String(b[i]))}),o&&t.searchParams.set("template",o),P&&t.searchParams.set("x",P),r&&t.searchParams.set("headless","true"),$&&(console.warn(`Deprecation notice: "lite" option is deprecated. Use "config: { mode: 'lite' }" instead.`),typeof u=="object"&&u.mode==null?u.mode="lite":t.searchParams.set("lite","true")),a&&(console.warn('Deprecation notice: The "view" option has been moved to "config.view". For headless mode use "headless: true".'),typeof u=="object"&&u.view==null&&a!=="headless"?u.view=a:t.searchParams.set("view",a)),typeof u=="string")try{new URL(u),t.searchParams.set("config",u)}catch{throw new Error('"config" is not a valid URL or configuration object.')}else if(typeof u=="object")Object.keys(u).length>0&&t.searchParams.set("config","sdk");else throw new Error('"config" is not a valid URL or configuration object.');t.searchParams.set("embed","true"),t.searchParams.set("loading",r?"eager":A);let f=!1,S="Cannot call API methods after calling `destroy()`.",w=await new Promise(i=>{var y,j,E,T,M,L,R,U,W;if(!n)return;let O=n.dataset.height||n.style.height;if(O&&!r){let z=isNaN(Number(O))?O:O+"px";n.style.height=z}n.dataset.defaultStyles!=="false"&&!r&&((y=n.style).backgroundColor||(y.backgroundColor="#fff"),(j=n.style).border||(j.border="1px solid black"),(E=n.style).borderRadius||(E.borderRadius="8px"),(T=n.style).boxSizing||(T.boxSizing="border-box"),(M=n.style).padding||(M.padding="0"),(L=n.style).width||(L.width="100%"),(R=n.style).height||(R.height=n.style.height||"300px"),n.style.minHeight="200px",n.style.flexGrow="1",(U=n.style).overflow||(U.overflow="hidden"),(W=n.style).resize||(W.resize="vertical"));let q="livecodes",J=n.querySelector(`iframe.${q}`),k=J||document.createElement("iframe");k.classList.add(q),k.setAttribute("allow","accelerometer; camera; encrypted-media; display-capture; geolocation; gyroscope; microphone; midi; clipboard-read; clipboard-write; web-share"),k.setAttribute("allowtransparency","true"),k.setAttribute("allowpaymentrequest","true"),k.setAttribute("allowfullscreen","true"),k.setAttribute("sandbox","allow-same-origin allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-presentation allow-scripts");let Z=A==="eager"?"eager":"lazy";k.setAttribute("loading",Z),r?H(k):(k.style.height="100%",k.style.minHeight="200px",k.style.width="100%",k.style.margin="0",k.style.border="0",k.style.borderRadius=n.style.borderRadius),addEventListener("message",function z(B){var D,V;B.source!==k.contentWindow||B.origin!==g||((D=B.data)==null?void 0:D.type)!=="livecodes-get-config"||(removeEventListener("message",z),(V=k.contentWindow)==null||V.postMessage({type:"livecodes-config",payload:u},g))}),k.onload=()=>{i(k)},k.src=t.href,J||n.appendChild(k)}),v=new Promise(i=>{addEventListener("message",function y(j){var E;j.source!==w.contentWindow||j.origin!==g||((E=j.data)==null?void 0:E.type)!=="livecodes-ready"||(removeEventListener("message",y),i(),v.settled=!0)})}),x=()=>f?Promise.reject(S):new Promise(async i=>{var y;v.settled&&i();let j={type:"livecodes-load"};(y=w.contentWindow)==null||y.postMessage(j,g),await v,i()}),p=(i,y)=>new Promise(async(j,E)=>{var T;if(f)return E(S);await x();let M=Q();addEventListener("message",function L(R){var U,W;if(!(R.source!==w.contentWindow||R.origin!==g||((U=R.data)==null?void 0:U.type)!=="livecodes-api-response"||((W=R.data)==null?void 0:W.id)!==M)&&R.data.method===i){removeEventListener("message",L);let O=R.data.payload;O!=null&&O.error?E(O.error):j(O)}}),(T=w.contentWindow)==null||T.postMessage({method:i,id:M,args:y},g)}),d={},h=["load","ready","code","console","tests","destroy"],e=(i,y)=>{var j;if(f)throw new Error(S);return h.includes(i)?(p("watch",[i]),d[i]||(d[i]=[]),(j=d[i])==null||j.push(y),{remove:()=>{var E,T;d[i]=(E=d[i])==null?void 0:E.filter(M=>M!==y),((T=d[i])==null?void 0:T.length)===0&&p("watch",[i,"unsubscribe"])}}):{remove:()=>{}}},l=i=>({"livecodes-app-loaded":"load","livecodes-ready":"ready","livecodes-change":"code","livecodes-console":"console","livecodes-test-results":"tests","livecodes-destroy":"destroy"})[i];addEventListener("message",async i=>{var y,j,E,T;let M=l((j=(y=i.data)==null?void 0:y.type)!=null?j:"");if(i.source!==w.contentWindow||i.origin!==g||!M||!d[M])return;let L=(E=i.data)==null?void 0:E.payload;(T=d[M])==null||T.forEach(R=>{R(L)})});let s=()=>{var i;Object.values(d).forEach(y=>{y.length=0}),(i=w==null?void 0:w.remove)==null||i.call(w),f=!0};A==="lazy"&&"IntersectionObserver"in window&&new IntersectionObserver((i,y)=>{i.forEach(async j=>{j.isIntersecting&&(await x(),y.unobserve(n))})},{rootMargin:"150px"}).observe(n);function H(i){i.style.position="absolute",i.style.top="0",i.style.visibility="hidden",i.style.opacity="0"}let Q=()=>(String(Math.random())+Date.now().toFixed()).replace("0.","");return{load:()=>x(),run:()=>p("run"),format:i=>p("format",[i]),getShareUrl:i=>p("getShareUrl",[i]),getConfig:i=>p("getConfig",[i]),setConfig:i=>p("setConfig",[i]),getCode:()=>p("getCode"),show:(i,y)=>p("show",[i,y]),runTests:()=>p("runTests"),onChange:i=>e("code",i),watch:e,exec:(i,...y)=>p("exec",[i,...y]),destroy:()=>v.settled?p("destroy").then(s):f?Promise.reject(S):(s(),Promise.resolve())}}var Y;globalThis.document&&document.currentScript&&"prefill"in((Y=document.currentScript)==null?void 0:Y.dataset)&&window.addEventListener("load",()=>{document.querySelectorAll(".livecodes").forEach(c=>{let m,_=c.dataset.options;if(_)try{m=JSON.parse(_)}catch{}let b,u=c.dataset.config||c.dataset.prefill;if(u)try{b=JSON.parse(u)}catch{}let P=encodeURIComponent(c.outerHTML);c.innerHTML="",I(c,{import:"dom/"+P,...m,...b?{config:b}:{}})})});var yn={appUrl:String,config:[Object,String],headless:Boolean,import:String,lite:Boolean,loading:String,params:Object,template:String,view:String,height:String},F=c=>JSON.parse(JSON.stringify(c)),wn={props:yn,emits:["sdkReady"],setup(c,m){let{height:_,...b}=c,u=G(),P=G(_||""),C=G(),{config:$,...A}=b,o=JSON.stringify($),a=JSON.stringify(A);return nn(()=>{u.value&&I(u.value,F(b)).then(r=>{C.value=r,m.emit("sdkReady",r)})}),X(c,async r=>{var n;if(!u.value||!C.value)return;let{height:t,...g}=r;P.value=t||"";let{config:f,...S}=g;typeof f=="string"&&(f=await fetch(f).then(w=>w.json())),JSON.stringify(S)!==a?(await((n=C.value)==null?void 0:n.destroy()),I(u.value,F(g)).then(w=>{C.value=w,m.emit("sdkReady",w)})):JSON.stringify(f)!==o&&C.value.setConfig(F(f)||{}),o=JSON.stringify(f),a=JSON.stringify(S)}),en(()=>{var r;(r=C.value)==null||r.destroy()}),()=>{var r,n;return tn("div",{ref:u,"data-height":P},((n=(r=m.slots).default)==null?void 0:n.call(r))||"")}}},xn=wn;const Un=on({__name:"LiveCodes",props:{code:{},styles:{},loading:{},view:{},mode:{},height:{}},setup(c){const m=c,{isDark:_}=an(),b={title:"Vue3-carousel",theme:_.value?"dark":"light",themeColor:"hsl(220, 14%, 80%)",view:m.view||"result",mode:m.mode||"simple",activeEditor:"script",tools:{status:"none"},style:{language:"css",content:m.styles||""},script:{language:"vue",content:m.code,title:"App.vue"},imports:{vue:"https://cdn.jsdelivr.net/npm/vue/dist/vue.runtime.esm-browser.prod.js","vue3-carousel":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.mjs","vue3-carousel/carousel.css":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.css"}};let u;const P=C=>{u=C};return X(_,()=>{u&&u.setConfig({theme:_.value?"dark":"light"})}),(C,$)=>(rn(),sn(cn(xn),{appUrl:"https://v43.livecodes.io/",config:b,onSdkReady:P,style:ln({height:m.height||"250px"})},null,8,["style"]))}}),Sn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Navigation } from '../../dist/carousel.mjs'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const carouselConfig = {
  height: 200,
  itemsToShow: 3.5,
  wrapAround: true,
}
<\/script>

<template>
  <Carousel v-bind="carouselConfig">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
:root {
  --carousel-transition: 300ms;
  --carousel-opacity-inactive: 0.7;
  --carousel-opacity-active: 1;
  --carousel-opacity-near: 0.9;

  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel__viewport {
  perspective: 2000px;
}

.carousel__track {
  transform-style: preserve-3d;
}

.carousel__slide--sliding {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel.is-dragging .carousel__slide {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(10px) rotateY(-12deg) scale(0.9);
}

.carousel__slide--prev {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(-10deg) scale(0.95);
}

.carousel__slide--active {
  opacity: var(--carousel-opacity-active);
  transform: rotateY(0) scale(1);
}

.carousel__slide--next {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(10deg) scale(0.95);
}

.carousel__slide--next ~ .carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(-10px) rotateY(12deg) scale(0.9);
}
</style>
`,kn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Navigation } from '../../dist/carousel.mjs'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 200,
  itemsToShow: 2,
  gap: 5,
  autoplay: 4000,
  wrapAround: true,
  pauseAutoplayOnHover: true,
}
<\/script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,_n=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Pagination, Navigation } from '../../dist/carousel.mjs'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 200,
  itemsToShow: 2,
  gap: 5,
}
<\/script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-pgn-background-color: rgba(255, 255, 255, 0.7);
  --vc-pgn-active-color: rgba(255, 255, 255, 1);
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,Cn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Navigation } from '../../dist/carousel.mjs'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

// Carousel configuration
const config = {
  height: 200,
  itemsToShow: 1,
  gap: 5,
  snapAlign: 'center',

  // 'breakpointMode' determines how the carousel breakpoints are calculated
  // Acceptable values: 'viewport' (default) | 'carousel'
  // 'viewport' - breakpoints are based on the viewport width
  // 'carousel' - breakpoints are based on the carousel width
  breakpointMode: 'carousel',

  // Breakpoints are mobile-first
  // Any settings not specified will fall back to the carousel's default settings
  breakpoints: {
    // 300px and up
    300: {
      itemsToShow: 2,
      snapAlign: 'center',
    },
    // 400px and up
    400: {
      itemsToShow: 3,
      snapAlign: 'start',
    },
    // 500px and up
    500: {
      itemsToShow: 4,
      snapAlign: 'start',
    },
  },
}
<\/script>

<template>
  <!-- Resizable container for testing 'carousel' breakpointMode -->
  <!-- Drag the right edge to adjust the width and see the breakpoints change -->
  <div class="carousel__wrapper">
    <Carousel v-bind="config">
      <Slide v-for="image in images" :key="image.id">
        <img :src="image.url" alt="image" />
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </div>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel__wrapper {
  resize: horizontal;
  border: 2px dashed gray;
  overflow: auto;
  max-width: 688px;
  padding: 2px;
}
</style>
`,An=`<script setup>
import '../../dist/carousel.css'
import { ref } from 'vue'
import { Carousel, Slide } from '../../dist/carousel.mjs'

const carouselRef = ref()
const currentSlide = ref(1)

const next = () => carouselRef.value.next()
const prev = () => carouselRef.value.prev()

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 200,
  itemsToShow: 2,
  gap: 5,
}
<\/script>

<template>
  <Carousel ref="carouselRef" v-model="currentSlide" v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>
  </Carousel>

  <div>
    <button @click="prev">Prev</button>
    <input type="number" min="0" max="9" v-model="currentSlide" />
    <button @click="next">Next</button>
  </div>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,jn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Navigation } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const currentSlide = ref(0)

const slideTo = (nextSlide) => (currentSlide.value = nextSlide)

const galleryConfig = {
  itemsToShow: 1,
  wrapAround: true,
  slideEffect: 'fade',
  mouseDrag: false,
  touchDrag: false,
  height: 320,
}

const thumbnailsConfig = {
  height: 80,
  itemsToShow: 6,
  wrapAround: true,
  touchDrag: false,
  gap: 10,
}

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))
<\/script>

<template>
  <Carousel id="gallery" v-bind="galleryConfig" v-model="currentSlide">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="Gallery Image" class="gallery-image" />
    </Slide>
  </Carousel>

  <Carousel id="thumbnails" v-bind="thumbnailsConfig" v-model="currentSlide">
    <Slide v-for="image in images" :key="image.id">
      <template #default="{ currentIndex, isActive }">
        <div
          :class="['thumbnail', { 'is-active': isActive }]"
          @click="slideTo(currentIndex)"
        >
          <img :src="image.url" alt="Thumbnail Image" class="thumbnail-image" />
        </div>
      </template>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-image {
  border-radius: 16px;
}

#thumbnails {
  margin-top: 10px;
}

.thumbnail {
  height: 100%;
  width: 100%;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.3s ease-in-out;
}

.thumbnail.is-active,
.thumbnail:hover {
  opacity: 1;
}
</style>
`,En=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Counter, Navigation, Slide, Thumbnails } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()

const settings = {
  itemsToShow: 1,
  height: 400,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNavigateToSlide: 'Show photo {slideNumber}',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  { id: 1015, alt: 'A blue fjord between steep rock walls' },
  { id: 1016, alt: 'A red rock canyon at sunset' },
  { id: 1018, alt: 'A path winding through green hills under low clouds' },
  { id: 1036, alt: 'A snowy camp in front of mountain peaks' },
  { id: 1039, alt: 'A waterfall dropping into a green forest valley' },
  { id: 58, alt: 'A lighthouse on a rocky shore, in black and white' },
  { id: 49, alt: 'White houses and a windmill on a hillside above the sea' },
  { id: 76, alt: 'A green bicycle leaning on a weathered wooden shed' },
].map((photo) => ({
  ...photo,
  url: \`https://picsum.photos/id/\${photo.id}/1200/800\`,
  thumbnail: \`https://picsum.photos/id/\${photo.id}/160/120\`,
}))
<\/script>

<template>
  <div class="gallery">
    <Carousel ref="carousel" v-bind="settings">
      <Slide v-for="photo in photos" :key="photo.id">
        <img :src="photo.url" :alt="photo.alt" class="gallery__photo" />
      </Slide>

      <template #addons>
        <Navigation />
        <Counter />
      </template>
    </Carousel>

    <!-- After the carousel, whose fixed height leaves no room inside -->
    <Thumbnails :carousel="carousel">
      <template #default="{ index }">
        <!-- Empty alt: the button already has a label -->
        <img :src="photos[index].thumbnail" alt="" width="160" height="120" />
      </template>
    </Thumbnails>
  </div>
</template>

<style>
.gallery {
  --vc-counter-background: rgb(0 0 0 / 70%);
  --vc-counter-color: #fff;
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-thumb-active-color: #2563eb;
  display: grid;
  font-family: system-ui, sans-serif;
  gap: 8px;
  /* Lets the row of thumbnails scroll instead of widening the page */
  grid-template-columns: minmax(0, 1fr);
}

.gallery .carousel__prev,
.gallery .carousel__next {
  margin-inline: 12px;
}

.gallery .carousel__counter {
  border-radius: 999px;
  margin: 12px;
}

.gallery__photo {
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`,Nn=`<script setup>
import '../../dist/carousel.css'
import { Autoplay, Carousel, Navigation, Progress, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 420,
  slideEffect: 'fade',
  wrapAround: true,
  transition: 600,
  i18n: { ariaGallery: 'Featured trips' },
}

const banners = [
  {
    id: 1036,
    title: 'Winter in the mountains',
    text: 'Guided snow hikes with a warm tent at the end of the day.',
    url: '#winter',
    action: 'See winter trips',
  },
  {
    id: 1039,
    title: 'Follow the waterfalls',
    text: 'Four days on green forest trails, with small groups.',
    url: '#waterfalls',
    action: 'See the route',
  },
  {
    id: 1016,
    title: 'Sunset in the canyon',
    text: 'Red rock, open sky and a camp far from the city.',
    url: '#canyon',
    action: 'Plan your visit',
  },
].map((banner) => ({
  ...banner,
  image: \`https://picsum.photos/id/\${banner.id}/1600/840\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="hero">
    <Slide v-for="banner in banners" :key="banner.id">
      <div class="hero__banner">
        <!-- Empty alt: the image is decoration behind the text -->
        <img :src="banner.image" alt="" class="hero__image" />
        <div class="hero__content">
          <h2>{{ banner.title }}</h2>
          <p>{{ banner.text }}</p>
          <a :href="banner.url">{{ banner.action }}</a>
        </div>
      </div>
    </Slide>

    <template #addons>
      <Navigation />
      <Autoplay :delay="6000" />
      <Progress />
    </template>
  </Carousel>
</template>

<style>
.hero {
  --vc-autoplay-background: rgb(0 0 0 / 60%);
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 40px;
  --vc-nav-background: rgb(0 0 0 / 60%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-progress-background: rgb(255 255 255 / 40%);
  --vc-progress-color: #fff;
  color: #fff;
  font-family: system-ui, sans-serif;
}

.hero .carousel__prev,
.hero .carousel__next {
  margin-inline: 12px;
}

.hero .carousel__autoplay {
  border-radius: 50%;
  inset-block-end: 16px;
  inset-inline-start: 12px;
}

.hero button:focus-visible,
.hero a:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

.hero__banner {
  height: 100%;
  position: relative;
  width: 100%;
}

.hero__image {
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.hero__content {
  /* Dark enough for white text on any photo */
  background: rgb(0 0 0 / 60%);
  display: flex;
  flex-direction: column;
  inset: 0;
  justify-content: center;
  /* Clear of the buttons on both sides */
  padding: 24px 72px;
  position: absolute;
  text-align: start;
}

.hero__content h2 {
  font-size: clamp(24px, 5vw, 44px);
  line-height: 1.15;
  margin: 0;
}

.hero__content p {
  font-size: 18px;
  line-height: 1.5;
  margin: 12px 0 20px;
  max-width: 40ch;
}

.hero__content a {
  align-self: start;
  background: #fff;
  border-radius: 8px;
  color: #111827;
  font-weight: 600;
  padding: 12px 20px;
  text-decoration: none;
}
</style>
`,Pn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide } from '../../dist/carousel.mjs'

const images = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 160,
  itemsToShow: 3,
  gap: 10,
  marquee: true,
  marqueeSpeed: 60,
  pauseAutoplayOnHover: true,
}
<\/script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,Tn=`<script setup>
import { Carousel, Pagination, Navigation, Slide } from '../../dist/carousel.mjs'
import '../../dist/carousel.css'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 200,
  itemsToShow: 2,
  gap: 5,
  mouseWheel: true,
  wrapAround: true,
}
<\/script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <div class="carousel__item">
        <img :src="image.url" alt="image" />
      </div>
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-pgn-background-color: rgba(255, 255, 255, 0.7);
  --vc-pgn-active-color: rgba(255, 255, 255, 1);
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,Mn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Pagination, Navigation } from '../../dist/carousel.mjs'

const carouselConfig = {
  // CSS-only buttons and markers where the browser has them;
  // the Navigation and Pagination below are the fallback elsewhere
  nativeCss: { navigation: true, pagination: true },
  itemsToShow: 2.5,
  gap: 10,
  snapAlign: 'start',
}
<\/script>

<template>
  <Carousel v-bind="carouselConfig">
    <Slide v-for="slide in 10" :key="slide">
      <div class="carousel__item">{{ slide }}</div>
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-pgn-background-color: rgba(255, 255, 255, 0.7);
  --vc-pgn-active-color: rgba(255, 255, 255, 1);
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

.carousel__item {
  min-height: 200px;
  width: 100%;
  background-color: #3b3f5c;
  color: var(--vc-clr-white);
  font-size: 20px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
`,Rn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  // A part of the next card shows that there is more
  itemsToShow: 1.2,
  gap: 16,
  snapAlign: 'start',
  // Based on the carousel's own width, so it fits any layout
  breakpointMode: 'carousel',
  // Scrolling by whole cards in view makes Next stop as soon as the last one shows
  breakpoints: {
    600: { itemsToShow: 2.5, itemsToScroll: 2 },
    960: { itemsToShow: 4, itemsToScroll: 4 },
  },
  i18n: {
    ariaGallery: 'Popular products',
    ariaNextSlide: 'Next products',
    ariaPreviousSlide: 'Previous products',
  },
}

const products = [
  { id: 21, name: 'White heels', price: '$89' },
  { id: 30, name: 'Vintage mug', price: '$14' },
  { id: 96, name: 'Game controller', price: '$59' },
  { id: 175, name: 'Wall clock', price: '$45' },
  { id: 225, name: 'Glass teapot', price: '$32' },
  { id: 250, name: 'Film camera', price: '$210' },
  { id: 367, name: 'E-reader', price: '$129' },
  { id: 530, name: 'Glass terrarium', price: '$38' },
].map((product) => ({
  ...product,
  url: \`#product-\${product.id}\`,
  image: \`https://picsum.photos/id/\${product.id}/480/360\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="products">
    <Slide v-for="product in products" :key="product.id">
      <a :href="product.url" class="product">
        <!-- Empty alt: the name is right below -->
        <img :src="product.image" alt="" width="480" height="360" />
        <span class="product__name">{{ product.name }}</span>
        <span class="product__price">{{ product.price }}</span>
      </a>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.products {
  --vc-nav-background: #fff;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #1f2937;
  --vc-nav-color-hover: #1f2937;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  font-family: system-ui, sans-serif;
}

.products .carousel__prev,
.products .carousel__next {
  box-shadow: 0 1px 6px rgb(0 0 0 / 35%);
  margin-inline: 8px;
}

.product {
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  color: #1f2937;
  display: grid;
  gap: 4px;
  overflow: hidden;
  padding-bottom: 12px;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.product:focus-visible {
  outline: 3px solid #2563eb;
  /* Inside the card, because the carousel hides what is outside it */
  outline-offset: -3px;
}

.product img {
  aspect-ratio: 4 / 3;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.product__name,
.product__price {
  padding-inline: 12px;
}

.product__name {
  font-weight: 600;
}
</style>
`,On=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Pagination, Navigation } from '../../dist/carousel.mjs'

const carouselConfig = {
  dir: 'ttb',
  wrapAround: true,
  itemsToShow: 2,
  snapAlign: 'center',
  height: '400px',
  gap: 5,
}

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="carouselConfig">
    <Slide v-for="img in images" :key="img.id">
      <img :src="img.url" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-pgn-background-color: rgba(255, 255, 255, 0.7);
  --vc-pgn-active-color: rgba(255, 255, 255, 1);
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

.carousel__slide {
  border-radius: 8px;
  overflow: hidden;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`,$n=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide, Navigation } from '../../dist/carousel.mjs'

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  url: \`https://picsum.photos/seed/\${Math.random()}/800/600\`,
}))

const config = {
  height: 200,
  itemsToShow: 2,
  gap: 5,
  wrapAround: true,
}
<\/script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="image in images" :key="image.id">
      <img :src="image.url" alt="image" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
:root {
  background-color: #242424;
}

.carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

img {
  border-radius: 8px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
`;function N(c){return c.replace("../../dist/carousel.css","vue3-carousel/carousel.css").replace("../../dist/carousel.mjs","vue3-carousel")}const Wn=N(_n),zn=N($n),Bn=N(On),Gn=N(Cn),Fn=N(kn),In=N(Sn),Hn=N(An),qn=N(jn),Jn=N(Tn),Dn=N(Pn),Vn=N(Mn),Yn=N(Nn),Xn=N(En),Kn=N(Rn);export{Fn as A,Wn as B,Hn as C,qn as G,Yn as H,Dn as M,Vn as N,Kn as P,Bn as V,zn as W,Un as _,Gn as a,Jn as b,In as c,Xn as d};

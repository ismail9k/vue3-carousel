import{p as W,v as nn,q as V,x as en,af as tn,d as on,u as an,o as rn,b as sn,P as ln,k as cn}from"./framework.6uqSfbGU.js";var dn=Object.create,Z=Object.defineProperty,pn=Object.getOwnPropertyDescriptor,un=Object.getOwnPropertyNames,hn=Object.getPrototypeOf,gn=Object.prototype.hasOwnProperty,mn=(c,h)=>()=>(h||c((h={exports:{}}).exports,h),h.exports),fn=(c,h,S,b)=>{if(h&&typeof h=="object"||typeof h=="function")for(let p of un(h))!gn.call(c,p)&&p!==S&&Z(c,p,{get:()=>h[p],enumerable:!(b=pn(h,p))||b.enumerable});return c},vn=(c,h,S)=>(S=c!=null?dn(hn(c)):{},fn(!c||!c.__esModule?Z(S,"default",{value:c,enumerable:!0}):S,c)),bn=mn((c,h)=>{var S=function(){var b=String.fromCharCode,p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",P="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",A={};function z(o,a){if(!A[o]){A[o]={};for(var r=0;r<o.length;r++)A[o][o.charAt(r)]=r}return A[o][a]}var j={compressToBase64:function(o){if(o==null)return"";var a=j._compress(o,6,function(r){return p.charAt(r)});switch(a.length%4){default:case 0:return a;case 1:return a+"===";case 2:return a+"==";case 3:return a+"="}},decompressFromBase64:function(o){return o==null?"":o==""?null:j._decompress(o.length,32,function(a){return z(p,o.charAt(a))})},compressToUTF16:function(o){return o==null?"":j._compress(o,15,function(a){return b(a+32)})+" "},decompressFromUTF16:function(o){return o==null?"":o==""?null:j._decompress(o.length,16384,function(a){return o.charCodeAt(a)-32})},compressToUint8Array:function(o){for(var a=j.compress(o),r=new Uint8Array(a.length*2),n=0,t=a.length;n<t;n++){var g=a.charCodeAt(n);r[n*2]=g>>>8,r[n*2+1]=g%256}return r},decompressFromUint8Array:function(o){if(o==null)return j.decompress(o);for(var a=new Array(o.length/2),r=0,n=a.length;r<n;r++)a[r]=o[r*2]*256+o[r*2+1];var t=[];return a.forEach(function(g){t.push(b(g))}),j.decompress(t.join(""))},compressToEncodedURIComponent:function(o){return o==null?"":j._compress(o,6,function(a){return P.charAt(a)})},decompressFromEncodedURIComponent:function(o){return o==null?"":o==""?null:(o=o.replace(/ /g,"+"),j._decompress(o.length,32,function(a){return z(P,o.charAt(a))}))},compress:function(o){return j._compress(o,16,function(a){return b(a)})},_compress:function(o,a,r){if(o==null)return"";var n,t,g={},v={},_="",w="",f="",y=2,u=3,d=2,m=[],e=0,l=0,s;for(s=0;s<o.length;s+=1)if(_=o.charAt(s),Object.prototype.hasOwnProperty.call(g,_)||(g[_]=u++,v[_]=!0),w=f+_,Object.prototype.hasOwnProperty.call(g,w))f=w;else{if(Object.prototype.hasOwnProperty.call(v,f)){if(f.charCodeAt(0)<256){for(n=0;n<d;n++)e=e<<1,l==a-1?(l=0,m.push(r(e)),e=0):l++;for(t=f.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<d;n++)e=e<<1|t,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=0;for(t=f.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1}y--,y==0&&(y=Math.pow(2,d),d++),delete v[f]}else for(t=g[f],n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1;y--,y==0&&(y=Math.pow(2,d),d++),g[w]=u++,f=String(_)}if(f!==""){if(Object.prototype.hasOwnProperty.call(v,f)){if(f.charCodeAt(0)<256){for(n=0;n<d;n++)e=e<<1,l==a-1?(l=0,m.push(r(e)),e=0):l++;for(t=f.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<d;n++)e=e<<1|t,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=0;for(t=f.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1}y--,y==0&&(y=Math.pow(2,d),d++),delete v[f]}else for(t=g[f],n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1;y--,y==0&&(y=Math.pow(2,d),d++)}for(t=2,n=0;n<d;n++)e=e<<1|t&1,l==a-1?(l=0,m.push(r(e)),e=0):l++,t=t>>1;for(;;)if(e=e<<1,l==a-1){m.push(r(e));break}else l++;return m.join("")},decompress:function(o){return o==null?"":o==""?null:j._decompress(o.length,32768,function(a){return o.charCodeAt(a)})},_decompress:function(o,a,r){var n=[],t=4,g=4,v=3,_="",w=[],f,y,u,d,m,e,l,s={val:r(0),position:a,index:1};for(f=0;f<3;f+=1)n[f]=f;for(u=0,m=Math.pow(2,2),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;switch(u){case 0:for(u=0,m=Math.pow(2,8),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;l=b(u);break;case 1:for(u=0,m=Math.pow(2,16),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;l=b(u);break;case 2:return""}for(n[3]=l,y=l,w.push(l);;){if(s.index>o)return"";for(u=0,m=Math.pow(2,v),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;switch(l=u){case 0:for(u=0,m=Math.pow(2,8),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;n[g++]=b(u),l=g-1,t--;break;case 1:for(u=0,m=Math.pow(2,16),e=1;e!=m;)d=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=r(s.index++)),u|=(d>0?1:0)*e,e<<=1;n[g++]=b(u),l=g-1,t--;break;case 2:return w.join("")}if(t==0&&(t=Math.pow(2,v),v++),n[l])_=n[l];else if(l===g)_=y+y.charAt(0);else return null;w.push(_),n[g++]=y+_.charAt(0),t--,y=_,t==0&&(t=Math.pow(2,v),v++)}}};return j}();typeof h<"u"&&h!=null&&(h.exports=S)});vn(bn());async function B(c,h={}){typeof c=="object"&&!(c instanceof HTMLElement)&&c.view==="headless"&&(h=c,c=null);let{appUrl:S="https://livecodes.io/",params:b={},config:p={},import:P,headless:A,lite:z,loading:j="lazy",template:o,view:a}=h,r=A||a==="headless",n=null;if(typeof c=="string")n=document.querySelector(c);else if(c instanceof HTMLElement)n=c;else if(!(r&&typeof c=="object"))throw new Error("A valid container element is required.");if(!n)if(r)n=document.createElement("div"),H(n),document.body.appendChild(n);else throw new Error(`Cannot find element: "${c}"`);let t;try{t=new URL(S)}catch{throw new Error(`"${S}" is not a valid URL.`)}let g=t.origin;if(typeof b=="object"&&Object.keys(b).forEach(i=>{t.searchParams.set(i,String(b[i]))}),o&&t.searchParams.set("template",o),P&&t.searchParams.set("x",P),r&&t.searchParams.set("headless","true"),z&&(console.warn(`Deprecation notice: "lite" option is deprecated. Use "config: { mode: 'lite' }" instead.`),typeof p=="object"&&p.mode==null?p.mode="lite":t.searchParams.set("lite","true")),a&&(console.warn('Deprecation notice: The "view" option has been moved to "config.view". For headless mode use "headless: true".'),typeof p=="object"&&p.view==null&&a!=="headless"?p.view=a:t.searchParams.set("view",a)),typeof p=="string")try{new URL(p),t.searchParams.set("config",p)}catch{throw new Error('"config" is not a valid URL or configuration object.')}else if(typeof p=="object")Object.keys(p).length>0&&t.searchParams.set("config","sdk");else throw new Error('"config" is not a valid URL or configuration object.');t.searchParams.set("embed","true"),t.searchParams.set("loading",r?"eager":j);let v=!1,_="Cannot call API methods after calling `destroy()`.",w=await new Promise(i=>{var x,T,E,N,M,$,R,I,G;if(!n)return;let O=n.dataset.height||n.style.height;if(O&&!r){let U=isNaN(Number(O))?O:O+"px";n.style.height=U}n.dataset.defaultStyles!=="false"&&!r&&((x=n.style).backgroundColor||(x.backgroundColor="#fff"),(T=n.style).border||(T.border="1px solid black"),(E=n.style).borderRadius||(E.borderRadius="8px"),(N=n.style).boxSizing||(N.boxSizing="border-box"),(M=n.style).padding||(M.padding="0"),($=n.style).width||($.width="100%"),(R=n.style).height||(R.height=n.style.height||"300px"),n.style.minHeight="200px",n.style.flexGrow="1",(I=n.style).overflow||(I.overflow="hidden"),(G=n.style).resize||(G.resize="vertical"));let D="livecodes",X=n.querySelector(`iframe.${D}`),k=X||document.createElement("iframe");k.classList.add(D),k.setAttribute("allow","accelerometer; camera; encrypted-media; display-capture; geolocation; gyroscope; microphone; midi; clipboard-read; clipboard-write; web-share"),k.setAttribute("allowtransparency","true"),k.setAttribute("allowpaymentrequest","true"),k.setAttribute("allowfullscreen","true"),k.setAttribute("sandbox","allow-same-origin allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-presentation allow-scripts");let K=j==="eager"?"eager":"lazy";k.setAttribute("loading",K),r?H(k):(k.style.height="100%",k.style.minHeight="200px",k.style.width="100%",k.style.margin="0",k.style.border="0",k.style.borderRadius=n.style.borderRadius),addEventListener("message",function U(L){var q,Y;L.source!==k.contentWindow||L.origin!==g||((q=L.data)==null?void 0:q.type)!=="livecodes-get-config"||(removeEventListener("message",U),(Y=k.contentWindow)==null||Y.postMessage({type:"livecodes-config",payload:p},g))}),k.onload=()=>{i(k)},k.src=t.href,X||n.appendChild(k)}),f=new Promise(i=>{addEventListener("message",function x(T){var E;T.source!==w.contentWindow||T.origin!==g||((E=T.data)==null?void 0:E.type)!=="livecodes-ready"||(removeEventListener("message",x),i(),f.settled=!0)})}),y=()=>v?Promise.reject(_):new Promise(async i=>{var x;f.settled&&i();let T={type:"livecodes-load"};(x=w.contentWindow)==null||x.postMessage(T,g),await f,i()}),u=(i,x)=>new Promise(async(T,E)=>{var N;if(v)return E(_);await y();let M=Q();addEventListener("message",function $(R){var I,G;if(!(R.source!==w.contentWindow||R.origin!==g||((I=R.data)==null?void 0:I.type)!=="livecodes-api-response"||((G=R.data)==null?void 0:G.id)!==M)&&R.data.method===i){removeEventListener("message",$);let O=R.data.payload;O!=null&&O.error?E(O.error):T(O)}}),(N=w.contentWindow)==null||N.postMessage({method:i,id:M,args:x},g)}),d={},m=["load","ready","code","console","tests","destroy"],e=(i,x)=>{var T;if(v)throw new Error(_);return m.includes(i)?(u("watch",[i]),d[i]||(d[i]=[]),(T=d[i])==null||T.push(x),{remove:()=>{var E,N;d[i]=(E=d[i])==null?void 0:E.filter(M=>M!==x),((N=d[i])==null?void 0:N.length)===0&&u("watch",[i,"unsubscribe"])}}):{remove:()=>{}}},l=i=>({"livecodes-app-loaded":"load","livecodes-ready":"ready","livecodes-change":"code","livecodes-console":"console","livecodes-test-results":"tests","livecodes-destroy":"destroy"})[i];addEventListener("message",async i=>{var x,T,E,N;let M=l((T=(x=i.data)==null?void 0:x.type)!=null?T:"");if(i.source!==w.contentWindow||i.origin!==g||!M||!d[M])return;let $=(E=i.data)==null?void 0:E.payload;(N=d[M])==null||N.forEach(R=>{R($)})});let s=()=>{var i;Object.values(d).forEach(x=>{x.length=0}),(i=w==null?void 0:w.remove)==null||i.call(w),v=!0};j==="lazy"&&"IntersectionObserver"in window&&new IntersectionObserver((i,x)=>{i.forEach(async T=>{T.isIntersecting&&(await y(),x.unobserve(n))})},{rootMargin:"150px"}).observe(n);function H(i){i.style.position="absolute",i.style.top="0",i.style.visibility="hidden",i.style.opacity="0"}let Q=()=>(String(Math.random())+Date.now().toFixed()).replace("0.","");return{load:()=>y(),run:()=>u("run"),format:i=>u("format",[i]),getShareUrl:i=>u("getShareUrl",[i]),getConfig:i=>u("getConfig",[i]),setConfig:i=>u("setConfig",[i]),getCode:()=>u("getCode"),show:(i,x)=>u("show",[i,x]),runTests:()=>u("runTests"),onChange:i=>e("code",i),watch:e,exec:(i,...x)=>u("exec",[i,...x]),destroy:()=>f.settled?u("destroy").then(s):v?Promise.reject(_):(s(),Promise.resolve())}}var J;globalThis.document&&document.currentScript&&"prefill"in((J=document.currentScript)==null?void 0:J.dataset)&&window.addEventListener("load",()=>{document.querySelectorAll(".livecodes").forEach(c=>{let h,S=c.dataset.options;if(S)try{h=JSON.parse(S)}catch{}let b,p=c.dataset.config||c.dataset.prefill;if(p)try{b=JSON.parse(p)}catch{}let P=encodeURIComponent(c.outerHTML);c.innerHTML="",B(c,{import:"dom/"+P,...h,...b?{config:b}:{}})})});var xn={appUrl:String,config:[Object,String],headless:Boolean,import:String,lite:Boolean,loading:String,params:Object,template:String,view:String,height:String},F=c=>JSON.parse(JSON.stringify(c)),wn={props:xn,emits:["sdkReady"],setup(c,h){let{height:S,...b}=c,p=W(),P=W(S||""),A=W(),{config:z,...j}=b,o=JSON.stringify(z),a=JSON.stringify(j);return nn(()=>{p.value&&B(p.value,F(b)).then(r=>{A.value=r,h.emit("sdkReady",r)})}),V(c,async r=>{var n;if(!p.value||!A.value)return;let{height:t,...g}=r;P.value=t||"";let{config:v,..._}=g;typeof v=="string"&&(v=await fetch(v).then(w=>w.json())),JSON.stringify(_)!==a?(await((n=A.value)==null?void 0:n.destroy()),B(p.value,F(g)).then(w=>{A.value=w,h.emit("sdkReady",w)})):JSON.stringify(v)!==o&&A.value.setConfig(F(v)||{}),o=JSON.stringify(v),a=JSON.stringify(_)}),en(()=>{var r;(r=A.value)==null||r.destroy()}),()=>{var r,n;return tn("div",{ref:p,"data-height":P},((n=(r=h.slots).default)==null?void 0:n.call(r))||"")}}},yn=wn;const Fn=on({__name:"LiveCodes",props:{code:{},styles:{},loading:{},view:{},mode:{},height:{}},setup(c){const h=c,{isDark:S}=an(),b={title:"Vue3-carousel",theme:S.value?"dark":"light",themeColor:"hsl(220, 14%, 80%)",view:h.view||"result",mode:h.mode||"simple",activeEditor:"script",tools:{status:"none"},style:{language:"css",content:h.styles||""},script:{language:"vue",content:h.code,title:"App.vue"},imports:{vue:"https://cdn.jsdelivr.net/npm/vue/dist/vue.runtime.esm-browser.prod.js","vue3-carousel":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.mjs","vue3-carousel/carousel.css":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.css"}};let p;const P=A=>{p=A};return V(S,()=>{p&&p.setConfig({theme:S.value?"dark":"light"})}),(A,z)=>(rn(),sn(cn(yn),{appUrl:"https://v43.livecodes.io/",config:b,onSdkReady:P,style:ln({height:h.height||"250px"})},null,8,["style"]))}}),_n=`<script setup>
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
`,Sn=`<script setup>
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
import { Carousel, Counter, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()
const current = ref(0)
const drag = ref({ x: 0, y: 0 })
// The card that travels between the top and the bottom of the pile
const moving = ref()

const settings = {
  height: 400,
  // Fade puts every slide in the same place; the styles below turn that into a pile
  slideEffect: 'fade',
  wrapAround: true,
  transition: 600,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  {
    id: 1036,
    tilt: -4,
    title: 'First snow',
    text: 'A winter camp below the peaks',
    alt: 'A snowy camp in front of mountain peaks',
  },
  {
    id: 1016,
    tilt: 5,
    title: 'Red canyon',
    text: 'The last light of the day',
    alt: 'A red rock canyon at sunset',
  },
  {
    id: 1039,
    tilt: -6,
    title: 'Hidden falls',
    text: 'Two hours along the forest trail',
    alt: 'A waterfall dropping into a green forest valley',
  },
  {
    id: 1015,
    tilt: 3,
    title: 'Quiet fjord',
    text: 'The view from the upper path',
    alt: 'A blue fjord between steep rock walls',
  },
  {
    id: 1018,
    tilt: -3,
    title: 'Green hills',
    text: 'Low clouds after the rain',
    alt: 'A path winding through green hills under low clouds',
  },
].map((photo) => ({
  ...photo,
  url: \`https://picsum.photos/id/\${photo.id}/600/800\`,
}))

// 0 is the top card, 1 the card below it, and so on
const depth = (index) => (index - current.value + photos.length) % photos.length

const resetDrag = () => (drag.value = { x: 0, y: 0 })

const onSlideStart = ({ slidingToIndex, currentSlideIndex }) => {
  const isNext = slidingToIndex > currentSlideIndex
  const index = isNext ? currentSlideIndex : slidingToIndex
  moving.value = { index: (index + photos.length) % photos.length, isNext }
}

const onSlideEnd = () => {
  moving.value = undefined
  resetDrag()
}
<\/script>

<template>
  <div class="deck" :style="{ '--drag-x': drag.x, '--drag-y': drag.y }">
    <Carousel
      ref="carousel"
      v-model="current"
      v-bind="settings"
      @drag="drag = { x: $event.deltaX, y: $event.deltaY }"
      @pointerdown="resetDrag"
      @slide-start="onSlideStart"
      @slide-end="onSlideEnd"
    >
      <Slide
        v-for="(photo, index) in photos"
        :key="photo.id"
        class="deck__card"
        :class="{
          'deck__card--top': depth(index) === 0,
          'deck__card--to-bottom': moving?.index === index && moving.isNext,
          'deck__card--to-top': moving?.index === index && !moving.isNext,
        }"
        :style="{ '--tilt': \`\${photo.tilt}deg\`, zIndex: photos.length - depth(index) }"
      >
        <img :src="photo.url" :alt="photo.alt" />
      </Slide>
    </Carousel>

    <div class="deck__footer">
      <Navigation :carousel="carousel" />
      <div class="deck__caption">
        <strong>{{ photos[current].title }}</strong>
        <span>{{ photos[current].text }}</span>
      </div>
      <Counter :carousel="carousel" />
    </div>
  </div>
</template>

<style>
.deck {
  --vc-nav-background: #fff;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #111827;
  --vc-nav-color-hover: #111827;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  font-family: system-ui, sans-serif;
  /* Cards leave the pile sideways without widening the page */
  overflow: clip;
  padding: 32px 16px 16px;
}

.deck .carousel,
.deck__footer {
  margin-inline: auto;
  max-width: 300px;
}

.deck .carousel__viewport {
  overflow: visible;
}

/* Copies made for the loop; the pile shows every card already */
.deck .carousel__slide--clone {
  display: none;
}

.deck .carousel .deck__card {
  cursor: grab;
  opacity: 1;
  transform: rotate(var(--tilt));
  transition: transform 400ms ease-out;
}

.deck .carousel .deck__card--top {
  pointer-events: auto;
  transform: none;
}

.deck .carousel.is-dragging .deck__card--top {
  cursor: grabbing;
  transform: translate(calc(var(--drag-x) * 1px), calc(var(--drag-y) * 1px))
    rotate(calc(var(--drag-x) * 0.05deg));
  transition: none;
}

.deck .carousel .deck__card--to-bottom {
  animation: deck-to-bottom var(--vc-transition-duration) ease-in-out;
}

.deck .carousel .deck__card--to-top {
  animation: deck-to-top var(--vc-transition-duration) ease-in-out;
}

/* Out to the side, then under the pile. Starts where a drag let go */
@keyframes deck-to-bottom {
  from {
    transform: translate(calc(var(--drag-x) * 1px), calc(var(--drag-y) * 1px))
      rotate(calc(var(--drag-x) * 0.05deg));
    z-index: 10;
  }

  50% {
    transform: translateX(-110%) rotate(-10deg);
    z-index: 10;
  }

  51% {
    z-index: 0;
  }
}

/* The same way back */
@keyframes deck-to-top {
  from {
    transform: rotate(var(--tilt));
    z-index: 0;
  }

  49% {
    z-index: 0;
  }

  50% {
    transform: translateX(-110%) rotate(-10deg);
    z-index: 10;
  }
}

.deck__card img {
  border-radius: 16px;
  box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.deck__footer {
  align-items: center;
  display: flex;
  gap: 12px;
  margin-block-start: 32px;
}

/* The buttons sit in the row instead of over the slides */
.deck .carousel__prev,
.deck .carousel__next {
  border: 1px solid #d1d5db;
  flex-shrink: 0;
  position: static;
  transform: none;
}

.deck .carousel__next {
  order: 1;
}

.deck .carousel__counter {
  flex-shrink: 0;
  padding: 0;
}

.deck__caption {
  display: grid;
  flex: 1;
  font-size: 14px;
  line-height: 1.4;
  /* Room for two lines of text, so the page does not move */
  min-height: 64px;
}

.deck__caption strong {
  font-size: 18px;
}

@media (prefers-reduced-motion: reduce) {
  .deck .carousel .deck__card {
    animation: none;
    transition: none;
  }
}
</style>
`,jn=`<script setup>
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
`,Tn=`<script setup>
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
`,Pn=`<script setup>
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
`,Nn=`<script setup>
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
`,Mn=`<script setup>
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
`,Rn=`<script setup>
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
`,On=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Counter, Navigation, Slide } from '../../dist/carousel.mjs'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const board = ref()
const carousel = ref()
const current = ref(0)

const settings = {
  breakpointMode: 'carousel',
  // About 240px per photo at every width
  breakpoints: {
    480: { itemsToShow: 2 },
    720: { itemsToShow: 3 },
    960: { itemsToShow: 4 },
  },
  height: 400,
  itemsToShow: 1.5,
  transition: 600,
  wrapAround: true,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  {
    id: 1015,
    title: 'Blue Fjord',
    text: 'Still water between steep walls.',
    alt: 'A blue fjord between steep rock walls',
  },
  {
    id: 1016,
    title: 'Red Canyon',
    text: 'The last light on the rock.',
    alt: 'A red rock canyon at sunset',
  },
  {
    id: 1018,
    title: 'Green Hills',
    text: 'A long walk under low clouds.',
    alt: 'A path winding through green hills under low clouds',
  },
  {
    id: 1036,
    title: 'Snow Camp',
    text: 'Warm tents, very cold boots.',
    alt: 'A snowy camp in front of mountain peaks',
  },
  {
    id: 1039,
    title: 'Hidden Falls',
    text: 'We heard it before we saw it.',
    alt: 'A waterfall dropping into a green forest valley',
  },
  {
    id: 49,
    title: 'Windmill Hill',
    text: 'White houses above the sea.',
    alt: 'White houses and a windmill on a hillside above the sea',
  },
].map((photo) => ({ ...photo, url: \`https://picsum.photos/id/\${photo.id}/480/480\` }))

/** How far the middle of the string hangs below its ends, in px */
const SAG = 56

let frame = 0
let runUntil = 0
let lastTime = 0
let lastX = Infinity
let swing = 0
let swingSpeed = 0
let resizeObserver

// The carousel moves the slides; each frame hangs them where the string is
function hangPhotos(time) {
  const { left, width } = board.value.getBoundingClientRect()
  const slides = [...board.value.querySelectorAll('.carousel__slide')].map((el) => ({
    el,
    rect: el.getBoundingClientRect(),
  }))

  for (const { el, rect } of slides) {
    const x = (rect.left + rect.width / 2 - left) / width
    const fromCenter = Math.min(1, (Math.abs(x - 0.5) * width) / rect.width)
    // Past the ends of the string, stay level with them
    const drop = Math.max(0, 4 * SAG * x * (1 - x))
    el.style.setProperty('--drop', \`\${drop}px\`)
    el.style.setProperty('--scale', 1 - 0.1 * fromCenter)
  }

  // Follow a real slide, since clones come and go
  const x =
    slides.find(({ el }) => !el.matches('.carousel__slide--clone'))?.rect.left ?? 0
  const seconds = Math.min(0.03, Math.max(0.001, (time - lastTime) / 1000))
  // A jump this big is the first frame or the loop starting over, not movement
  const moved = Math.abs(x - lastX) > width / 2 ? 0 : x - lastX
  lastX = x
  lastTime = time

  // A spring pulled by the speed of the photos, which trail behind their pegs
  const target = Math.max(-12, Math.min(12, moved / seconds / 100))
  swingSpeed += ((target - swing) * 60 - swingSpeed * 5) * seconds
  swing += swingSpeed * seconds
  board.value.style.setProperty('--swing', \`\${swing}deg\`)

  const isSwinging = Math.abs(swing) + Math.abs(swingSpeed) > 0.05
  frame = time < runUntil || isSwinging ? requestAnimationFrame(hangPhotos) : 0
}

function keepHanging() {
  // Longer than one transition, after which the loop stops with the swing
  runUntil = performance.now() + settings.transition + 400
  frame ||= requestAnimationFrame(hangPhotos)
}

onMounted(() => {
  resizeObserver = new ResizeObserver(keepHanging)
  resizeObserver.observe(board.value)
})

onBeforeUnmount(() => {
  resizeObserver.disconnect()
  cancelAnimationFrame(frame)
})
<\/script>

<template>
  <div ref="board" class="polaroids">
    <svg
      class="polaroids__string"
      :height="SAG"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 0 Q50 200 100 0" vector-effect="non-scaling-stroke" />
    </svg>

    <!-- transitionrun also covers the slide back after a short drag -->
    <Carousel
      ref="carousel"
      v-model="current"
      v-bind="settings"
      @drag="keepHanging"
      @transitionrun="keepHanging"
    >
      <Slide v-for="photo in photos" :key="photo.id" v-slot="{ currentIndex }">
        <figure class="polaroid" @click="carousel.slideTo(currentIndex)">
          <img :src="photo.url" :alt="photo.alt" width="480" height="480" />
          <figcaption>{{ photo.title }}</figcaption>
        </figure>
      </Slide>
    </Carousel>

    <div class="polaroids__footer">
      <p>
        <strong>{{ photos[current].title }}</strong>
        {{ photos[current].text }}
      </p>
      <Counter :carousel="carousel" />
      <Navigation :carousel="carousel" />
    </div>
  </div>
</template>

<style>
.polaroids {
  --string-top: 28px;
  --vc-counter-color: #57534e;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #1c1917;
  --vc-nav-color-hover: #1c1917;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  background: #eeedeb;
  color: #1c1917;
  font-family: system-ui, sans-serif;
  overflow: hidden;
  position: relative;
}

.polaroids__string {
  inset: var(--string-top) 0 auto;
  overflow: visible;
  position: absolute;
  width: 100%;
}

.polaroids__string path {
  fill: none;
  stroke: #78716c;
  stroke-width: 2px;
}

.polaroids .carousel__slide {
  align-items: flex-start;
  padding-top: var(--string-top);
}

.polaroid {
  background: #fff;
  box-shadow: 0 12px 24px rgb(0 0 0 / 18%);
  cursor: grab;
  margin: 0;
  padding: 12px 12px 0;
  position: relative;
  transform: translateY(var(--drop, 0)) rotate(var(--swing, 0deg)) scale(var(--scale, 1));
  /* The peg, so photos hang and swing from it */
  transform-origin: top;
  width: min(100% - 16px, 240px);
}

.polaroids .is-dragging .polaroid {
  cursor: grabbing;
}

.polaroid::before {
  background: linear-gradient(90deg, #d6b27c, #b98d52);
  border-radius: 2px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 30%);
  content: '';
  height: 32px;
  inset: -14px auto auto calc(50% - 6px);
  position: absolute;
  width: 12px;
}

.polaroid img {
  aspect-ratio: 1;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.polaroid figcaption {
  font:
    italic 18px/52px Georgia,
    serif;
  text-align: center;
}

.polaroids__footer {
  align-items: center;
  display: flex;
  gap: 8px;
  padding: 0 16px 16px;
}

.polaroids__footer p {
  flex: 1;
  line-height: 1.5;
  margin: 0;
}

.polaroids__footer strong {
  display: block;
}

/* In the row instead of over the photos */
.polaroids .carousel__prev,
.polaroids .carousel__next {
  border: 1px solid #a8a29e;
  flex-shrink: 0;
  position: static;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .polaroid {
    transform: translateY(var(--drop, 0)) scale(var(--scale, 1));
  }
}
</style>
`,zn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Counter, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()
const current = ref(0)
const dragged = ref(0)

const settings = {
  // Dragging by the width of one slide turns the wheel by one print
  itemsToShow: 3,
  breakpointMode: 'carousel',
  breakpoints: { 900: { itemsToShow: 5 } },
  wrapAround: true,
  height: 560,
  transition: 900,
  transitionEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

// Titles stay short enough to fit the arc, and every tone is light enough for dark text
const photos = [
  {
    id: 1016,
    title: 'Red Rock',
    caption: 'Canyon at sunset',
    alt: 'A red rock canyon at sunset',
    tone: '#e59a6b',
  },
  {
    id: 1015,
    title: 'Fjord',
    caption: 'Still blue water',
    alt: 'A blue fjord between steep rock walls',
    tone: '#9cc3d9',
  },
  {
    id: 1018,
    title: 'Low Cloud',
    caption: 'Path in the hills',
    alt: 'A path winding through green hills under low clouds',
    tone: '#b5c48f',
  },
  {
    id: 1036,
    title: 'Snowfall',
    caption: 'Camp below the peaks',
    alt: 'A snowy camp in front of mountain peaks',
    tone: '#c3cfe2',
  },
  {
    id: 1039,
    title: 'Falls',
    caption: 'Green forest valley',
    alt: 'A waterfall dropping into a green forest valley',
    tone: '#8fc09c',
  },
  {
    id: 58,
    title: 'Beacon',
    caption: 'Lighthouse on the rocks',
    alt: 'A lighthouse on a rocky shore, in black and white',
    tone: '#c9c7c2',
  },
  {
    id: 49,
    title: 'Windmill',
    caption: 'White houses by the sea',
    alt: 'White houses and a windmill on a hillside above the sea',
    tone: '#ecd08f',
  },
  {
    id: 76,
    title: 'Old Shed',
    caption: 'Resting bicycle',
    alt: 'A green bicycle leaning on a weathered wooden shed',
    tone: '#d3ab8c',
  },
].map((photo) => ({
  ...photo,
  image: \`https://picsum.photos/id/\${photo.id}/480/560\`,
}))

// Part of a slide the pointer has moved, so the wheel follows the finger
const onDrag = ({ deltaX }) => {
  dragged.value = deltaX / carousel.value.slideSize
}
<\/script>

<template>
  <!-- On the wrapper, because the copies that make the loop do not get slot updates -->
  <div
    class="arc"
    :style="{
      '--current': carousel?.currentSlide ?? 0,
      '--dragged': dragged,
      background: photos[current].tone,
    }"
  >
    <!-- The curve that every title is written along -->
    <svg width="0" height="0" class="arc__curve" aria-hidden="true">
      <path id="polaroid-arc-curve" d="M0 85A501 501 0 0 1 340 85" />
    </svg>

    <Carousel ref="carousel" v-bind="settings" v-model="current" @drag="onDrag">
      <Slide v-for="photo in photos" :key="photo.id" v-slot="{ currentIndex }">
        <div class="arc__arm" :style="{ '--index': currentIndex }">
          <figure class="arc__print">
            <img :src="photo.image" :alt="photo.alt" width="480" height="560" />
            <figcaption>
              <svg viewBox="0 0 340 90" class="arc__title">
                <text text-anchor="middle">
                  <textPath href="#polaroid-arc-curve" startOffset="50%">
                    {{ photo.title }}
                  </textPath>
                </text>
              </svg>
              {{ photo.caption }}
            </figcaption>
          </figure>
        </div>
      </Slide>

      <template #addons>
        <Navigation />
        <Counter />
      </template>
    </Carousel>
  </div>
</template>

<style>
.arc {
  --vc-counter-color: #161616;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #161616;
  --vc-nav-color-hover: #161616;
  --vc-nav-height: 44px;
  --vc-nav-width: 44px;
  color: #161616;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  transition: background-color 900ms;
}

.arc__curve {
  position: absolute;
}

.arc .carousel.is-dragging {
  --drag: var(--dragged);
}

/*
 * The carousel moves its slides along a straight line. Each arm cancels that move and
 * turns around a hub below the carousel instead, with the same duration and easing.
 */
.arc__arm {
  /* Slides away from the middle: 0 is the current one, 1 the next one */
  --offset: calc(var(--index) - var(--current) + var(--drag, 0));
  --distance: max(var(--offset), -1 * var(--offset));
  --print: clamp(150px, 24cqi, 220px);
  display: grid;
  flex-shrink: 0;
  height: 100%;
  place-content: center;
  transform: translateX(calc(var(--offset) * -100%)) rotate(calc(var(--offset) * 16deg));
  transform-origin: 50% calc(50% + 4.2 * var(--print));
  width: 100%;
}

.arc__print {
  background: #fdfcf9;
  box-shadow: 0 12px 28px rgb(0 0 0 / 25%);
  margin: 0;
  padding: 5% 5% 0;
  position: relative;
  transform: scale(calc(1 - 0.14 * min(1, var(--distance))));
  width: var(--print);
}

.arc__print img {
  aspect-ratio: 6 / 7;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.arc__print figcaption {
  font-size: 13px;
  line-height: 40px;
  text-align: center;
  white-space: nowrap;
}

.arc__title {
  bottom: 100%;
  fill: currentcolor;
  font-size: 40px;
  font-weight: 700;
  left: 50%;
  letter-spacing: -0.03em;
  /* The ends of the curve hang beside the print */
  margin: 0 0 -20% -170%;
  opacity: calc(1 - 1.6 * var(--distance));
  overflow: visible;
  pointer-events: none;
  position: absolute;
  width: 340%;
}

.arc__arm,
.arc__print,
.arc__title {
  transition: var(--vc-transition-easing);
  transition-duration: var(--vc-transition-duration);
  transition-property: transform, opacity;
}

.arc .carousel__prev,
.arc .carousel__next,
.arc .carousel__counter {
  inset: auto auto 24px 50%;
  transform: translateX(-50%);
}

.arc .carousel__prev,
.arc .carousel__next {
  border: 1px solid;
}

.arc .carousel__prev {
  margin-left: -80px;
}

.arc .carousel__next {
  margin-left: 80px;
}

.arc .carousel__counter {
  line-height: 36px;
}

.arc button:focus-visible {
  outline: 3px solid #161616;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .arc,
  .arc .carousel__track,
  .arc__arm,
  .arc__print,
  .arc__title {
    transition: none;
  }
}
</style>
`,$n=`<script setup>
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
`,In=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const settings = {
  height: 300,
  // Stacks the slides in one place, so the CSS below can arrange them in a ring
  slideEffect: 'fade',
  wrapAround: true,
  transition: 600,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  { id: 1015, alt: 'A blue fjord between steep rock walls' },
  { id: 1016, alt: 'A red rock canyon at sunset' },
  { id: 29, alt: 'Snowy mountain peaks under a band of cloud' },
  { id: 57, alt: 'A cobbled city street between brick buildings' },
  { id: 1039, alt: 'A waterfall dropping into a green forest valley' },
  { id: 110, alt: 'An orange sunset over a grassy field' },
  { id: 74, alt: 'A small boat on blue water with a city skyline behind it' },
  { id: 28, alt: 'Green forest around a rocky stream' },
  { id: 1036, alt: 'A snowy camp in front of mountain peaks' },
  { id: 84, alt: 'A lit suspension bridge at night, seen from below' },
  { id: 15, alt: 'A thin waterfall behind a rocky riverbed' },
  { id: 37, alt: 'A calm sea behind green bushes with red flowers' },
].map((photo) => ({
  ...photo,
  url: \`https://picsum.photos/id/\${photo.id}/400/400\`,
  large: \`https://picsum.photos/id/\${photo.id}/1200/800\`,
}))

const carousel = ref()
const turned = ref(0)
const dragged = ref(0)

// Counts past the last photo instead of jumping back to 0, so the ring never spins back
const turn = ({ slidingToIndex, currentSlideIndex }) => {
  turned.value += slidingToIndex - currentSlideIndex
}

const drag = ({ deltaX }) => {
  dragged.value = deltaX / carousel.value.data.slideSize
}

const dialog = ref()
const opened = ref(photos[0])

const open = (photo) => {
  opened.value = photo
  dialog.value.showModal()
}
<\/script>

<template>
  <Carousel
    ref="carousel"
    v-bind="settings"
    class="ring"
    :style="{ '--count': photos.length, '--turned': turned, '--dragged': dragged }"
    @slide-start="turn"
    @drag="drag"
  >
    <Slide v-for="(photo, index) in photos" :key="photo.id" :style="{ '--index': index }">
      <button type="button" class="ring__photo" @click="open(photo)">
        <img :src="photo.url" :alt="photo.alt" />
      </button>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>

  <!-- A click anywhere closes it, and so does Escape -->
  <dialog
    ref="dialog"
    class="ring-dialog"
    :aria-label="opened.alt"
    @click="dialog.close()"
  >
    <img :key="opened.id" :src="opened.large" :alt="opened.alt" />
    <button type="button">Close</button>
  </dialog>
</template>

<style>
.ring {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  overflow: hidden;
}

/* As wide as one photo, so dragging that far turns the ring by one photo */
.ring .carousel__viewport {
  --photo: clamp(72px, 22cqi, 160px);
  --angle: calc(360deg / var(--count));
  --radius: calc(var(--photo) * 0.55 / tan(var(--angle) / 2));
  height: calc(100% - 56px);
  margin-inline: auto;
  overflow: visible;
  perspective: 1000px;
  width: var(--photo);
}

.ring.carousel.is-effect-fade .carousel__track {
  transform: translateZ(calc(var(--radius) * -1))
    rotateY(calc(var(--turned) * var(--angle) * -1));
  transform-style: preserve-3d;
  transition: transform var(--vc-transition-duration) ease-out;
}

/* The class is removed on release, so the ring then settles on a photo by itself */
.ring.carousel.is-dragging .carousel__track {
  transform: translateZ(calc(var(--radius) * -1))
    rotateY(calc((var(--dragged) - var(--turned)) * var(--angle)));
  transition: none;
}

.ring.carousel.is-effect-fade .carousel__slide {
  opacity: 1;
  pointer-events: auto;
  transform: rotateY(calc(var(--index) * var(--angle))) translateZ(var(--radius));
}

/* The ring is already closed, so it needs no copies at its ends */
.ring.carousel.is-effect-fade .carousel__slide--clone {
  display: none;
}

.ring__photo {
  aspect-ratio: 1;
  background: none;
  border: 0;
  border-radius: 16px;
  cursor: pointer;
  padding: 0;
  width: 100%;
}

.ring__photo img {
  border-radius: inherit;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.ring button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

.ring .carousel__prev,
.ring .carousel__next {
  inset-block: auto 8px;
  transform: none;
}

.ring .carousel__prev {
  inset-inline: auto calc(50% + 6px);
}

.ring .carousel__next {
  inset-inline: calc(50% + 6px) auto;
}

.ring-dialog {
  background: none;
  border: 0;
  max-width: none;
  padding: 0;
}

.ring-dialog::backdrop {
  background: rgb(0 0 0 / 80%);
}

.ring-dialog img {
  aspect-ratio: 3 / 2;
  border-radius: 16px;
  display: block;
  width: min(90vw, 120vh);
}

.ring-dialog button {
  background: #fff;
  border: 0;
  border-radius: 999px;
  color: #111827;
  cursor: pointer;
  font:
    600 14px system-ui,
    sans-serif;
  inset: 12px 12px auto auto;
  padding: 10px 16px;
  position: absolute;
}

@media (prefers-reduced-motion: reduce) {
  .ring.carousel.is-effect-fade .carousel__track {
    transition: none;
  }
}
</style>
`,Gn=`<script setup>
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
`,Un=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const currentPhoto = ref(3)

const settings = {
  height: 420,
  transition: 600,
  transitionEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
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
  url: \`https://picsum.photos/id/\${photo.id}/400/400\`,
}))
<\/script>

<template>
  <Carousel v-model="currentPhoto" v-bind="settings" class="flip">
    <Slide v-for="(photo, index) in photos" :key="photo.id" :style="{ '--index': index }">
      <!-- A shortcut for the pointer; the buttons and arrow keys reach every photo -->
      <img
        :src="photo.url"
        :alt="photo.alt"
        class="flip__photo"
        @click="currentPhoto = index"
      />
    </Slide>

    <template #addons>
      <div class="flip__frame" aria-hidden="true" />
      <div class="flip__controls">
        <Navigation />
        <Pagination />
      </div>
    </template>
  </Carousel>
</template>

<style>
.flip {
  --flip-photo: 200px;
  /* Distance between two folded photos */
  --flip-step: 70px;
  /* Extra room on each side of the flat photo */
  --flip-room: 115px;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 32px;
  --vc-nav-width: 32px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: #8a8a8a;
  --vc-pgn-border-radius: 4px;
  --vc-pgn-height: 8px;
  --vc-pgn-width: 8px;
  background: #171717;
  overflow: clip;
}

/* One step wide, so the carousel centers every photo, the first and last too */
.flip .carousel__viewport {
  margin-inline: auto;
  overflow: visible;
  width: var(--flip-step);
}

/* -1 before the current photo, 0 on it, 1 after it */
.flip .carousel__slide {
  --side: -1;
}

.flip .carousel__slide--active {
  --side: 0;
  z-index: 1;
}

.flip .carousel__slide--active ~ .carousel__slide {
  --side: 1;
  /* Photos after the current one stack the other way around */
  z-index: calc(-1 * var(--index));
}

.flip__photo {
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  height: var(--flip-photo);
  max-width: none;
  object-fit: cover;
  transform: translateX(calc(var(--side) * var(--flip-room))) perspective(800px)
    rotateY(calc(var(--side) * -60deg)) rotateZ(calc(var(--side) * -90deg));
  transition: transform var(--vc-transition-duration) var(--vc-transition-easing);
  width: var(--flip-photo);
}

.flip__frame {
  animation: flip-land 0.4s ease-out;
  border: 2px solid #fff;
  border-radius: 14px;
  height: calc(var(--flip-photo) + 20px);
  inset: 0;
  margin: auto;
  pointer-events: none;
  position: absolute;
  width: calc(var(--flip-photo) + 20px);
}

/* Removed while sliding, so the pulse plays again when a photo lands */
.flip.is-sliding .flip__frame {
  animation: none;
}

@keyframes flip-land {
  40% {
    transform: scale(1.05);
  }
}

.flip__controls {
  align-items: center;
  background: #2a2a2a;
  border-radius: 999px;
  display: flex;
  gap: 12px;
  inset-block-end: 16px;
  inset-inline: 0;
  margin-inline: auto;
  padding: 4px 8px;
  position: absolute;
  width: fit-content;
}

.flip__controls > * {
  position: static;
  transform: none;
}

.flip__controls .carousel__pagination {
  order: 1;
}

.flip__controls .carousel__next {
  order: 2;
}

.flip .carousel__pagination-button {
  transition: width 0.3s;
}

.flip .carousel__pagination-button--active {
  width: 24px;
}

.flip:focus-visible,
.flip button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

.flip:focus-visible {
  outline-offset: -8px;
}

@media (prefers-reduced-motion: reduce) {
  .flip .carousel__track,
  .flip .carousel__pagination-button,
  .flip__photo {
    transition: none;
  }

  .flip__frame {
    animation: none;
  }
}
</style>
`,Ln=`<script setup>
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
`;function C(c){return c.replace("../../dist/carousel.css","vue3-carousel/carousel.css").replace("../../dist/carousel.mjs","vue3-carousel")}const Bn=C(Sn),Hn=C(Ln),Dn=C(Gn),Xn=C(Cn),qn=C(kn),Yn=C(_n),Jn=C(jn),Vn=C(Tn),Zn=C(Mn),Qn=C(Nn),Kn=C(Rn),ne=C(Pn),ee=C(En),te=C(An),oe=C(On),ae=C($n),re=C(zn),ie=C(Un),se=C(In);export{qn as A,Bn as B,Jn as C,Vn as G,ne as H,Qn as M,Kn as N,re as P,se as T,Dn as V,Hn as W,Fn as _,Xn as a,Zn as b,Yn as c,te as d,ee as e,oe as f,ae as g,ie as h};

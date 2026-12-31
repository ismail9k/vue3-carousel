import{p as U,v as nn,q as V,x as en,af as tn,d as on,u as an,o as rn,b as sn,P as ln,k as dn}from"./framework.6uqSfbGU.js";var cn=Object.create,Z=Object.defineProperty,pn=Object.getOwnPropertyDescriptor,hn=Object.getOwnPropertyNames,un=Object.getPrototypeOf,gn=Object.prototype.hasOwnProperty,fn=(d,u)=>()=>(u||d((u={exports:{}}).exports,u),u.exports),vn=(d,u,A,b)=>{if(u&&typeof u=="object"||typeof u=="function")for(let p of hn(u))!gn.call(d,p)&&p!==A&&Z(d,p,{get:()=>u[p],enumerable:!(b=pn(u,p))||b.enumerable});return d},mn=(d,u,A)=>(A=d!=null?cn(un(d)):{},vn(!d||!d.__esModule?Z(A,"default",{value:d,enumerable:!0}):A,d)),bn=fn((d,u)=>{var A=function(){var b=String.fromCharCode,p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",j="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",C={};function z(o,a){if(!C[o]){C[o]={};for(var i=0;i<o.length;i++)C[o][o.charAt(i)]=i}return C[o][a]}var T={compressToBase64:function(o){if(o==null)return"";var a=T._compress(o,6,function(i){return p.charAt(i)});switch(a.length%4){default:case 0:return a;case 1:return a+"===";case 2:return a+"==";case 3:return a+"="}},decompressFromBase64:function(o){return o==null?"":o==""?null:T._decompress(o.length,32,function(a){return z(p,o.charAt(a))})},compressToUTF16:function(o){return o==null?"":T._compress(o,15,function(a){return b(a+32)})+" "},decompressFromUTF16:function(o){return o==null?"":o==""?null:T._decompress(o.length,16384,function(a){return o.charCodeAt(a)-32})},compressToUint8Array:function(o){for(var a=T.compress(o),i=new Uint8Array(a.length*2),n=0,t=a.length;n<t;n++){var g=a.charCodeAt(n);i[n*2]=g>>>8,i[n*2+1]=g%256}return i},decompressFromUint8Array:function(o){if(o==null)return T.decompress(o);for(var a=new Array(o.length/2),i=0,n=a.length;i<n;i++)a[i]=o[i*2]*256+o[i*2+1];var t=[];return a.forEach(function(g){t.push(b(g))}),T.decompress(t.join(""))},compressToEncodedURIComponent:function(o){return o==null?"":T._compress(o,6,function(a){return j.charAt(a)})},decompressFromEncodedURIComponent:function(o){return o==null?"":o==""?null:(o=o.replace(/ /g,"+"),T._decompress(o.length,32,function(a){return z(j,o.charAt(a))}))},compress:function(o){return T._compress(o,16,function(a){return b(a)})},_compress:function(o,a,i){if(o==null)return"";var n,t,g={},m={},k="",y="",v="",x=2,h=3,c=2,f=[],e=0,l=0,s;for(s=0;s<o.length;s+=1)if(k=o.charAt(s),Object.prototype.hasOwnProperty.call(g,k)||(g[k]=h++,m[k]=!0),y=v+k,Object.prototype.hasOwnProperty.call(g,y))v=y;else{if(Object.prototype.hasOwnProperty.call(m,v)){if(v.charCodeAt(0)<256){for(n=0;n<c;n++)e=e<<1,l==a-1?(l=0,f.push(i(e)),e=0):l++;for(t=v.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<c;n++)e=e<<1|t,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=0;for(t=v.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1}x--,x==0&&(x=Math.pow(2,c),c++),delete m[v]}else for(t=g[v],n=0;n<c;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1;x--,x==0&&(x=Math.pow(2,c),c++),g[y]=h++,v=String(k)}if(v!==""){if(Object.prototype.hasOwnProperty.call(m,v)){if(v.charCodeAt(0)<256){for(n=0;n<c;n++)e=e<<1,l==a-1?(l=0,f.push(i(e)),e=0):l++;for(t=v.charCodeAt(0),n=0;n<8;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1}else{for(t=1,n=0;n<c;n++)e=e<<1|t,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=0;for(t=v.charCodeAt(0),n=0;n<16;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1}x--,x==0&&(x=Math.pow(2,c),c++),delete m[v]}else for(t=g[v],n=0;n<c;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1;x--,x==0&&(x=Math.pow(2,c),c++)}for(t=2,n=0;n<c;n++)e=e<<1|t&1,l==a-1?(l=0,f.push(i(e)),e=0):l++,t=t>>1;for(;;)if(e=e<<1,l==a-1){f.push(i(e));break}else l++;return f.join("")},decompress:function(o){return o==null?"":o==""?null:T._decompress(o.length,32768,function(a){return o.charCodeAt(a)})},_decompress:function(o,a,i){var n=[],t=4,g=4,m=3,k="",y=[],v,x,h,c,f,e,l,s={val:i(0),position:a,index:1};for(v=0;v<3;v+=1)n[v]=v;for(h=0,f=Math.pow(2,2),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;switch(h){case 0:for(h=0,f=Math.pow(2,8),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;l=b(h);break;case 1:for(h=0,f=Math.pow(2,16),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;l=b(h);break;case 2:return""}for(n[3]=l,x=l,y.push(l);;){if(s.index>o)return"";for(h=0,f=Math.pow(2,m),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;switch(l=h){case 0:for(h=0,f=Math.pow(2,8),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;n[g++]=b(h),l=g-1,t--;break;case 1:for(h=0,f=Math.pow(2,16),e=1;e!=f;)c=s.val&s.position,s.position>>=1,s.position==0&&(s.position=a,s.val=i(s.index++)),h|=(c>0?1:0)*e,e<<=1;n[g++]=b(h),l=g-1,t--;break;case 2:return y.join("")}if(t==0&&(t=Math.pow(2,m),m++),n[l])k=n[l];else if(l===g)k=x+x.charAt(0);else return null;y.push(k),n[g++]=x+k.charAt(0),t--,x=k,t==0&&(t=Math.pow(2,m),m++)}}};return T}();typeof u<"u"&&u!=null&&(u.exports=A)});mn(bn());async function B(d,u={}){typeof d=="object"&&!(d instanceof HTMLElement)&&d.view==="headless"&&(u=d,d=null);let{appUrl:A="https://livecodes.io/",params:b={},config:p={},import:j,headless:C,lite:z,loading:T="lazy",template:o,view:a}=u,i=C||a==="headless",n=null;if(typeof d=="string")n=document.querySelector(d);else if(d instanceof HTMLElement)n=d;else if(!(i&&typeof d=="object"))throw new Error("A valid container element is required.");if(!n)if(i)n=document.createElement("div"),H(n),document.body.appendChild(n);else throw new Error(`Cannot find element: "${d}"`);let t;try{t=new URL(A)}catch{throw new Error(`"${A}" is not a valid URL.`)}let g=t.origin;if(typeof b=="object"&&Object.keys(b).forEach(r=>{t.searchParams.set(r,String(b[r]))}),o&&t.searchParams.set("template",o),j&&t.searchParams.set("x",j),i&&t.searchParams.set("headless","true"),z&&(console.warn(`Deprecation notice: "lite" option is deprecated. Use "config: { mode: 'lite' }" instead.`),typeof p=="object"&&p.mode==null?p.mode="lite":t.searchParams.set("lite","true")),a&&(console.warn('Deprecation notice: The "view" option has been moved to "config.view". For headless mode use "headless: true".'),typeof p=="object"&&p.view==null&&a!=="headless"?p.view=a:t.searchParams.set("view",a)),typeof p=="string")try{new URL(p),t.searchParams.set("config",p)}catch{throw new Error('"config" is not a valid URL or configuration object.')}else if(typeof p=="object")Object.keys(p).length>0&&t.searchParams.set("config","sdk");else throw new Error('"config" is not a valid URL or configuration object.');t.searchParams.set("embed","true"),t.searchParams.set("loading",i?"eager":T);let m=!1,k="Cannot call API methods after calling `destroy()`.",y=await new Promise(r=>{var w,N,P,E,O,$,R,W,G;if(!n)return;let M=n.dataset.height||n.style.height;if(M&&!i){let F=isNaN(Number(M))?M:M+"px";n.style.height=F}n.dataset.defaultStyles!=="false"&&!i&&((w=n.style).backgroundColor||(w.backgroundColor="#fff"),(N=n.style).border||(N.border="1px solid black"),(P=n.style).borderRadius||(P.borderRadius="8px"),(E=n.style).boxSizing||(E.boxSizing="border-box"),(O=n.style).padding||(O.padding="0"),($=n.style).width||($.width="100%"),(R=n.style).height||(R.height=n.style.height||"300px"),n.style.minHeight="200px",n.style.flexGrow="1",(W=n.style).overflow||(W.overflow="hidden"),(G=n.style).resize||(G.resize="vertical"));let D="livecodes",q=n.querySelector(`iframe.${D}`),S=q||document.createElement("iframe");S.classList.add(D),S.setAttribute("allow","accelerometer; camera; encrypted-media; display-capture; geolocation; gyroscope; microphone; midi; clipboard-read; clipboard-write; web-share"),S.setAttribute("allowtransparency","true"),S.setAttribute("allowpaymentrequest","true"),S.setAttribute("allowfullscreen","true"),S.setAttribute("sandbox","allow-same-origin allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-presentation allow-scripts");let K=T==="eager"?"eager":"lazy";S.setAttribute("loading",K),i?H(S):(S.style.height="100%",S.style.minHeight="200px",S.style.width="100%",S.style.margin="0",S.style.border="0",S.style.borderRadius=n.style.borderRadius),addEventListener("message",function F(L){var X,Y;L.source!==S.contentWindow||L.origin!==g||((X=L.data)==null?void 0:X.type)!=="livecodes-get-config"||(removeEventListener("message",F),(Y=S.contentWindow)==null||Y.postMessage({type:"livecodes-config",payload:p},g))}),S.onload=()=>{r(S)},S.src=t.href,q||n.appendChild(S)}),v=new Promise(r=>{addEventListener("message",function w(N){var P;N.source!==y.contentWindow||N.origin!==g||((P=N.data)==null?void 0:P.type)!=="livecodes-ready"||(removeEventListener("message",w),r(),v.settled=!0)})}),x=()=>m?Promise.reject(k):new Promise(async r=>{var w;v.settled&&r();let N={type:"livecodes-load"};(w=y.contentWindow)==null||w.postMessage(N,g),await v,r()}),h=(r,w)=>new Promise(async(N,P)=>{var E;if(m)return P(k);await x();let O=Q();addEventListener("message",function $(R){var W,G;if(!(R.source!==y.contentWindow||R.origin!==g||((W=R.data)==null?void 0:W.type)!=="livecodes-api-response"||((G=R.data)==null?void 0:G.id)!==O)&&R.data.method===r){removeEventListener("message",$);let M=R.data.payload;M!=null&&M.error?P(M.error):N(M)}}),(E=y.contentWindow)==null||E.postMessage({method:r,id:O,args:w},g)}),c={},f=["load","ready","code","console","tests","destroy"],e=(r,w)=>{var N;if(m)throw new Error(k);return f.includes(r)?(h("watch",[r]),c[r]||(c[r]=[]),(N=c[r])==null||N.push(w),{remove:()=>{var P,E;c[r]=(P=c[r])==null?void 0:P.filter(O=>O!==w),((E=c[r])==null?void 0:E.length)===0&&h("watch",[r,"unsubscribe"])}}):{remove:()=>{}}},l=r=>({"livecodes-app-loaded":"load","livecodes-ready":"ready","livecodes-change":"code","livecodes-console":"console","livecodes-test-results":"tests","livecodes-destroy":"destroy"})[r];addEventListener("message",async r=>{var w,N,P,E;let O=l((N=(w=r.data)==null?void 0:w.type)!=null?N:"");if(r.source!==y.contentWindow||r.origin!==g||!O||!c[O])return;let $=(P=r.data)==null?void 0:P.payload;(E=c[O])==null||E.forEach(R=>{R($)})});let s=()=>{var r;Object.values(c).forEach(w=>{w.length=0}),(r=y==null?void 0:y.remove)==null||r.call(y),m=!0};T==="lazy"&&"IntersectionObserver"in window&&new IntersectionObserver((r,w)=>{r.forEach(async N=>{N.isIntersecting&&(await x(),w.unobserve(n))})},{rootMargin:"150px"}).observe(n);function H(r){r.style.position="absolute",r.style.top="0",r.style.visibility="hidden",r.style.opacity="0"}let Q=()=>(String(Math.random())+Date.now().toFixed()).replace("0.","");return{load:()=>x(),run:()=>h("run"),format:r=>h("format",[r]),getShareUrl:r=>h("getShareUrl",[r]),getConfig:r=>h("getConfig",[r]),setConfig:r=>h("setConfig",[r]),getCode:()=>h("getCode"),show:(r,w)=>h("show",[r,w]),runTests:()=>h("runTests"),onChange:r=>e("code",r),watch:e,exec:(r,...w)=>h("exec",[r,...w]),destroy:()=>v.settled?h("destroy").then(s):m?Promise.reject(k):(s(),Promise.resolve())}}var J;globalThis.document&&document.currentScript&&"prefill"in((J=document.currentScript)==null?void 0:J.dataset)&&window.addEventListener("load",()=>{document.querySelectorAll(".livecodes").forEach(d=>{let u,A=d.dataset.options;if(A)try{u=JSON.parse(A)}catch{}let b,p=d.dataset.config||d.dataset.prefill;if(p)try{b=JSON.parse(p)}catch{}let j=encodeURIComponent(d.outerHTML);d.innerHTML="",B(d,{import:"dom/"+j,...u,...b?{config:b}:{}})})});var wn={appUrl:String,config:[Object,String],headless:Boolean,import:String,lite:Boolean,loading:String,params:Object,template:String,view:String,height:String},I=d=>JSON.parse(JSON.stringify(d)),yn={props:wn,emits:["sdkReady"],setup(d,u){let{height:A,...b}=d,p=U(),j=U(A||""),C=U(),{config:z,...T}=b,o=JSON.stringify(z),a=JSON.stringify(T);return nn(()=>{p.value&&B(p.value,I(b)).then(i=>{C.value=i,u.emit("sdkReady",i)})}),V(d,async i=>{var n;if(!p.value||!C.value)return;let{height:t,...g}=i;j.value=t||"";let{config:m,...k}=g;typeof m=="string"&&(m=await fetch(m).then(y=>y.json())),JSON.stringify(k)!==a?(await((n=C.value)==null?void 0:n.destroy()),B(p.value,I(g)).then(y=>{C.value=y,u.emit("sdkReady",y)})):JSON.stringify(m)!==o&&C.value.setConfig(I(m)||{}),o=JSON.stringify(m),a=JSON.stringify(k)}),en(()=>{var i;(i=C.value)==null||i.destroy()}),()=>{var i,n;return tn("div",{ref:p,"data-height":j},((n=(i=u.slots).default)==null?void 0:n.call(i))||"")}}},xn=yn;const Dn=on({__name:"LiveCodes",props:{code:{},styles:{},loading:{},view:{},mode:{},height:{}},setup(d){const u=d,{isDark:A}=an(),b={title:"Vue3-carousel",theme:A.value?"dark":"light",themeColor:"hsl(220, 14%, 80%)",view:u.view||"result",mode:u.mode||"simple",activeEditor:"script",tools:{status:"none"},style:{language:"css",content:u.styles||""},script:{language:"vue",content:u.code,title:"App.vue"},imports:{vue:"https://cdn.jsdelivr.net/npm/vue/dist/vue.runtime.esm-browser.prod.js","vue3-carousel":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.mjs","vue3-carousel/carousel.css":"https://cdn.jsdelivr.net/npm/vue3-carousel@0/dist/carousel.css"}};let p;const j=C=>{p=C};return V(A,()=>{p&&p.setConfig({theme:A.value?"dark":"light"})}),(C,z)=>(rn(),sn(dn(xn),{appUrl:"https://v43.livecodes.io/",config:b,onSdkReady:j,style:ln({height:u.height||"250px"})},null,8,["style"]))}}),_n=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 3.5,
  wrapAround: true,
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.photos .carousel__viewport {
  perspective: 2000px;
}

.photos .carousel__track {
  transform-style: preserve-3d;
}

/* Photos before the previous one */
.photos .carousel__slide {
  opacity: 0.7;
  transform: translateX(10px) rotateY(-12deg) scale(0.9);
}

.photos.is-dragging .carousel__slide,
.photos .carousel__slide--sliding {
  transition:
    opacity 300ms,
    transform 300ms;
}

.photos .carousel__slide--prev {
  opacity: 0.9;
  transform: rotateY(-10deg) scale(0.95);
}

.photos .carousel__slide--active {
  opacity: 1;
  transform: rotateY(0) scale(1);
}

/* Photos after the next one */
.photos .carousel__slide--next ~ .carousel__slide {
  opacity: 0.7;
  transform: translateX(-10px) rotateY(12deg) scale(0.9);
}

.photos .carousel__slide--next {
  opacity: 0.9;
  transform: rotateY(10deg) scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .photos.is-dragging .carousel__slide,
  .photos .carousel__slide--sliding {
    transition: none;
  }
}
</style>
`,kn=`<script setup>
import '../../dist/carousel.css'
import { Autoplay, Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  // Without it, Autoplay pauses at the last photo
  wrapAround: true,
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Autoplay :delay="4000" />
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-autoplay-background: rgb(0 0 0 / 70%);
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 40px;
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.photos .carousel__autoplay {
  border-radius: 50%;
  margin: 8px;
}
</style>
`,Sn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 2,
  // Next shows two new photos
  itemsToScroll: 2,
  gap: 8,
  snapAlign: 'start',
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination paginate-by-items-to-show />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: rgb(255 255 255 / 60%);
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`,An=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 1,
  gap: 8,
  snapAlign: 'start',
  // 'carousel' measures the carousel itself, 'viewport' (default) the window
  breakpointMode: 'carousel',
  // Each key is a minimum width in pixels; settings it leaves out keep the value above
  breakpoints: {
    300: { itemsToShow: 2, itemsToScroll: 2 },
    400: { itemsToShow: 3, itemsToScroll: 3 },
    500: { itemsToShow: 4, itemsToScroll: 4 },
  },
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <!-- Only for the demo: drag the bottom right corner to change the width -->
  <div class="resizable">
    <Carousel v-bind="settings" class="photos">
      <Slide v-for="photo in photos" :key="photo.id">
        <img :src="photo.url" :alt="photo.alt" />
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </div>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.resizable {
  border: 2px dashed gray;
  max-width: 100%;
  overflow: auto;
  padding: 2px;
  resize: horizontal;
}
</style>
`,Cn=`<script setup>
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
`,Tn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  itemsToShow: 1.2,
  gap: 16,
  snapAlign: 'start',
  breakpointMode: 'carousel',
  // Scrolling by whole cards in view makes Next stop as soon as the last one shows
  breakpoints: {
    560: { itemsToShow: 2.4, itemsToScroll: 2 },
    900: { itemsToShow: 3.7, itemsToScroll: 3 },
  },
}

const eventSettings = {
  ...settings,
  i18n: {
    ariaGallery: 'Upcoming events',
    ariaNextSlide: 'Next events',
    ariaPreviousSlide: 'Previous events',
  },
}

const videoSettings = {
  ...settings,
  i18n: {
    ariaGallery: 'Latest videos',
    ariaNextSlide: 'Next videos',
    ariaPreviousSlide: 'Previous videos',
  },
}

const events = [
  { title: 'Read a trail map', place: 'Online', date: 'March 4', seats: 'Open' },
  { title: 'Pack for three days', place: 'Bergen', date: 'March 9', seats: '6 left' },
  { title: 'Night photography', place: 'Bergen', date: 'March 12', seats: '2 left' },
  { title: 'First aid outdoors', place: 'Online', date: 'March 18', seats: 'Open' },
  { title: 'Cook on one burner', place: 'Oslo', date: 'March 21', seats: '9 left' },
  { title: 'Plan a family hike', place: 'Online', date: 'March 27', seats: 'Open' },
  { title: 'Repair your own gear', place: 'Oslo', date: 'April 2', seats: '4 left' },
].map((event, index) => ({ ...event, url: \`#event-\${index + 1}\` }))

const videos = [
  { id: 1036, title: 'Setting up a winter camp', length: '12 min' },
  { id: 1016, title: 'Light and shadow in the canyon', length: '8 min' },
  { id: 1015, title: 'Paddling the fjord, part one', length: '21 min' },
  { id: 58, title: 'The last lighthouse keeper', length: '15 min' },
  { id: 1039, title: 'Finding water in the forest', length: '9 min' },
  { id: 76, title: 'Across the country by bicycle', length: '18 min' },
  { id: 1018, title: 'Walking above the clouds', length: '11 min' },
].map((video) => ({
  ...video,
  url: \`#video-\${video.id}\`,
  image: \`https://picsum.photos/id/\${video.id}/640/360\`,
}))
<\/script>

<template>
  <div class="shelves">
    <section class="shelf">
      <h2>Join an event</h2>
      <Carousel v-bind="eventSettings">
        <Slide v-for="event in events" :key="event.url">
          <a :href="event.url" class="shelf__card shelf__event">
            <strong>{{ event.title }}</strong>
            <span class="shelf__muted">{{ event.place }}</span>
            <span class="shelf__date">
              <span class="shelf__badge">{{ event.seats }}</span>
              {{ event.date }}
            </span>
          </a>
        </Slide>

        <template #addons>
          <div class="shelf__footer">
            <a href="#events">View all events</a>
            <Navigation />
          </div>
        </template>
      </Carousel>
    </section>

    <section class="shelf">
      <h2>Latest videos</h2>
      <Carousel v-bind="videoSettings">
        <Slide v-for="video in videos" :key="video.id">
          <a :href="video.url" class="shelf__card">
            <!-- Empty alt: the title is right below -->
            <img :src="video.image" alt="" width="640" height="360" />
            <span>{{ video.title }}</span>
            <span class="shelf__muted">{{ video.length }}</span>
          </a>
        </Slide>

        <template #addons>
          <div class="shelf__footer">
            <a href="#videos">View all videos</a>
            <Navigation />
          </div>
        </template>
      </Carousel>
    </section>
  </div>
</template>

<style>
.shelves {
  --vc-nav-background: #38383d;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 36px;
  --vc-nav-width: 36px;
  background: #111;
  color: #fff;
  font-family: system-ui, sans-serif;
  /* Cuts the cards at the edge of the page. With hidden, keyboard focus could scroll it */
  overflow: clip;
  padding-block: 32px;
}

.shelf {
  margin-inline: auto;
  max-width: 1250px;
  width: calc(100% - 48px);
}

.shelf + .shelf {
  margin-top: 48px;
}

.shelf h2 {
  font-size: 26px;
  line-height: 1.2;
  margin: 0 0 20px;
}

.shelf .carousel__viewport {
  overflow: visible;
}

.shelf .carousel__slide {
  align-items: stretch;
}

.shelf__card {
  border-radius: 16px;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 6px;
  line-height: 1.4;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.shelf__card img {
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  display: block;
  height: auto;
  margin-bottom: 8px;
  object-fit: cover;
  width: 100%;
}

.shelf__event {
  background: #212124;
  min-height: 190px;
  padding: 20px;
}

.shelf__event strong {
  font-size: 18px;
}

.shelf__muted {
  color: #a8a8ad;
  font-size: 14px;
}

.shelf__date {
  align-items: center;
  display: flex;
  font-size: 14px;
  gap: 10px;
  margin-top: auto;
}

.shelf__badge {
  background: #3d3d42;
  border-radius: 6px;
  font-weight: 600;
  padding: 3px 8px;
}

.shelf__footer {
  align-items: center;
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.shelf__footer a {
  background: #38383d;
  border-radius: 999px;
  color: #fff;
  font-size: 14px;
  margin-inline-end: auto;
  padding: 8px 16px;
  text-decoration: none;
}

.shelf .carousel__prev,
.shelf .carousel__next {
  position: static;
  transform: none;
}

.shelf a:focus-visible,
.shelf button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .shelf .carousel__track {
    transition: none;
  }
}
</style>
`,Nn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()
const currentSlide = ref(0)

const settings = {
  height: 200,
  itemsToShow: 1,
  i18n: { ariaGallery: 'Travel photos' },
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel ref="carousel" v-model="currentSlide" v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>

  <div class="controls">
    <button type="button" :disabled="currentSlide === 0" @click="carousel.prev()">
      Previous
    </button>
    <label>
      Photo
      <select v-model="currentSlide">
        <option v-for="(photo, index) in photos" :key="photo.id" :value="index">
          {{ index + 1 }}
        </option>
      </select>
      of {{ photos.length }}
    </label>
    <button
      type="button"
      :disabled="currentSlide === photos.length - 1"
      @click="carousel.next()"
    >
      Next
    </button>
  </div>
</template>

<style>
.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.controls {
  align-items: center;
  display: flex;
  font-family: system-ui, sans-serif;
  gap: 16px;
  justify-content: center;
  margin-top: 12px;
}
</style>
`,Pn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

// Shared by both carousels, so moving one moves the other
const currentSlide = ref(0)

const gallerySettings = {
  height: 320,
  itemsToShow: 1,
  slideEffect: 'fade',
  wrapAround: true,
  mouseDrag: false,
  touchDrag: false,
  i18n: { ariaGallery: 'Travel photos' },
}

const rowSettings = {
  height: 80,
  itemsToShow: 5,
  gap: 8,
  wrapAround: true,
  i18n: {
    ariaGallery: 'Choose a photo',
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-model="currentSlide" v-bind="gallerySettings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>

  <Carousel v-model="currentSlide" v-bind="rowSettings" class="photos photos--row">
    <Slide v-for="(photo, index) in photos" :key="photo.id">
      <button
        type="button"
        class="choice"
        :aria-label="\`Show photo \${index + 1}\`"
        :aria-current="index === currentSlide"
        @click="currentSlide = index"
      >
        <!-- Empty alt: the button already has a label -->
        <img :src="photo.url" alt="" />
      </button>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.photos--row {
  margin-top: 8px;
}

.choice {
  background: none;
  border: 3px solid transparent;
  border-radius: 11px;
  cursor: pointer;
  height: 100%;
  padding: 0;
  width: 100%;
}

/* The class also marks the copies that make the loop */
.photos--row .carousel__slide--active .choice {
  border-color: #2563eb;
}

.choice:focus-visible {
  outline: 3px solid #2563eb;
  /* Inside the button, because the carousel hides what is outside it */
  outline-offset: -6px;
}
</style>
`,jn=`<script setup>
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
`,En=`<script setup>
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
`,On=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 160,
  itemsToShow: 3,
  gap: 8,
  marquee: true,
  // Pixels per second
  marqueeSpeed: 60,
  // Also pauses the marquee
  pauseAutoplayOnHover: true,
  i18n: { ariaGallery: 'Travel photos' },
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>
</template>

<style>
.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  /* Outranks the library rule that starts the animation */
  .photos.carousel.is-marquee .carousel__track {
    animation-play-state: paused;
  }
}
</style>
`,Rn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  mouseWheel: true,
  wrapAround: true,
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: rgb(255 255 255 / 60%);
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`,Mn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 2.5,
  gap: 8,
  snapAlign: 'start',
  // Buttons and markers drawn by the browser where it supports them;
  // Navigation and Pagination below are the fallback elsewhere
  nativeCss: { navigation: true, pagination: true },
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: rgb(255 255 255 / 60%);
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`,zn=`<script setup>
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
`,$n=`<script setup>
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
`,Wn=`<script setup>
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
`,Gn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  // The browser scrolls the row, so its own scrollbar can be shown
  nativeCss: true,
  itemsToShow: 1.2,
  gap: 12,
  snapAlign: 'start',
  breakpointMode: 'carousel',
  breakpoints: {
    560: { itemsToShow: 2, itemsToScroll: 2 },
    900: { itemsToShow: 3, itemsToScroll: 3 },
  },
  i18n: {
    ariaGallery: 'Stories from the trail',
    ariaNextSlide: 'Next stories',
    ariaPreviousSlide: 'Previous stories',
  },
}

const stories = [
  { id: 1036, title: 'A Camp in the Snow', text: 'Three nights above the tree line.' },
  { id: 1016, title: 'Canyon Light', text: 'Why the best hour is the last one.' },
  { id: 1015, title: 'Down the Fjord', text: 'Forty kilometers by paddle.' },
  { id: 58, title: 'The Last Keeper', text: 'A lighthouse and its long winter.' },
  { id: 1039, title: 'Finding Water', text: 'Follow the valley, then the sound.' },
  { id: 76, title: 'Across by Bicycle', text: 'One gear, two borders, no map.' },
  { id: 1018, title: 'Above the Clouds', text: 'A ridge walk for clear mornings.' },
  { id: 49, title: 'The White Village', text: 'Where the island path ends.' },
].map((story) => ({
  ...story,
  url: \`#story-\${story.id}\`,
  image: \`https://picsum.photos/id/\${story.id}/720/480\`,
}))
<\/script>

<template>
  <section class="stories">
    <h2>Stories from the Trail</h2>
    <p>Meet the people and places behind the routes.</p>

    <Carousel v-bind="settings">
      <Slide v-for="story in stories" :key="story.id">
        <a :href="story.url" class="story">
          <!-- Empty alt: the title is right below -->
          <img :src="story.image" alt="" width="720" height="480" />
          <strong>{{ story.title }}</strong>
          <span>{{ story.text }}</span>
        </a>
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </section>
</template>

<style>
.stories {
  --vc-nav-background: #e5e5e5;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #111;
  --vc-nav-color-hover: #111;
  --vc-nav-height: 44px;
  --vc-nav-width: 44px;
  --scrollbar-color: transparent;
  background: #fff;
  color: #111;
  font-family: system-ui, sans-serif;
  padding: 24px;
}

.stories h2 {
  border: 0;
  font-size: 28px;
  line-height: 1.2;
  margin: 0;
  padding: 0;
}

.stories p {
  line-height: 1.5;
  margin: 8px 0 72px;
}

/* Above the cards, at the end of the row */
.stories .carousel__prev,
.stories .carousel__next {
  inset-block: auto calc(100% + 14px);
  inset-inline: auto 0;
  transform: none;
}

.stories .carousel__prev {
  inset-inline-end: 52px;
}

.stories .carousel__slide {
  align-items: stretch;
}

.story {
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 1.4;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.story img {
  aspect-ratio: 3 / 2;
  display: block;
  height: auto;
  margin-bottom: 12px;
  object-fit: cover;
  width: 100%;
}

.story strong {
  font-size: 18px;
  font-weight: 500;
}

.story span {
  font-size: 14px;
}

.story:focus-visible {
  outline: 3px solid #111;
  /* Inside the card, because the row cuts what is outside it */
  outline-offset: -3px;
}

/* The scrollbar shows while the row is in use. Touch screens have no hover, so not hidden there */
.stories:hover,
.stories:focus-within {
  --scrollbar-color: #707072;
}

@media (hover: none) {
  .stories {
    --scrollbar-color: #707072;
  }
}

/* The carousel hides the scrollbar in native mode */
.stories .carousel.is-native .carousel__viewport {
  padding-bottom: 24px;
  scrollbar-width: auto;
}

.stories .carousel__viewport::-webkit-scrollbar {
  height: 14px;
}

/* A transparent border keeps the thumb slim but easy to grab */
.stories .carousel__viewport::-webkit-scrollbar-thumb {
  background: var(--scrollbar-color) padding-box;
  border: 4px solid transparent;
  border-radius: 7px;
}

/* Firefox. Elsewhere these would turn the styles above off */
@supports not selector(::-webkit-scrollbar) {
  .stories .carousel.is-native .carousel__viewport {
    scrollbar-color: var(--scrollbar-color) transparent;
    scrollbar-width: thin;
  }
}
</style>
`,Fn=`<script setup>
import '../../dist/carousel.css'
import { Autoplay, Carousel, Pagination, Slide } from '../../dist/carousel.mjs'

// Shared by the timer and the filling dot
const delay = 6000

const settings = {
  // The rest of the width shows the cards on both sides
  itemsToShow: 1.15,
  gap: 12,
  breakpointMode: 'carousel',
  breakpoints: {
    600: { itemsToShow: 1.3, gap: 16 },
    1200: { itemsToShow: 1.8, gap: 20 },
  },
  wrapAround: true,
  transition: 700,
  transitionEasing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  i18n: { ariaGallery: 'Featured stories' },
}

const stories = [
  {
    id: 1015,
    title: 'Down the fjord',
    text: 'Three quiet days by kayak.',
    url: '#fjord',
    action: 'Read more',
  },
  {
    id: 1036,
    title: 'Winter camp',
    text: 'How to stay warm above the snow line.',
    url: '#winter',
    action: 'Watch now',
  },
  {
    id: 1039,
    title: 'Hidden waterfalls',
    text: 'A forest walk for a slow weekend.',
    url: '#waterfalls',
    action: 'See the route',
  },
  {
    id: 1016,
    title: 'Red rock country',
    text: 'The best hour to see the canyon.',
    url: '#canyon',
    action: 'Read more',
  },
  {
    id: 1018,
    title: 'Above the clouds',
    text: 'Five hill paths for beginners.',
    url: '#hills',
    action: 'Pick a path',
  },
].map((story) => ({
  ...story,
  image: \`https://picsum.photos/id/\${story.id}/1200/675\`,
}))
<\/script>

<template>
  <div class="spotlight" :style="{ '--delay': \`\${delay}ms\` }">
    <Carousel v-bind="settings">
      <Slide v-for="story in stories" :key="story.id">
        <article class="spotlight__card">
          <!-- Empty alt: the image is decoration behind the text -->
          <img :src="story.image" alt="" width="1200" height="675" />
          <div class="spotlight__caption">
            <a :href="story.url" :aria-label="\`\${story.action}: \${story.title}\`">
              {{ story.action }}
            </a>
            <p>
              <strong>{{ story.title }}</strong>
              {{ story.text }}
            </p>
          </div>
        </article>
      </Slide>

      <template #addons>
        <div class="spotlight__controls">
          <Pagination />
          <Autoplay :delay="delay" />
        </div>
      </template>
    </Carousel>
  </div>
</template>

<style>
.spotlight {
  --vc-autoplay-background: #2a2a2e;
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 48px;
  background: #111;
  color: #fff;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  padding-block: 16px;
}

.spotlight__card {
  aspect-ratio: 4 / 5;
  border-radius: 24px;
  overflow: hidden;
  position: relative;
  width: 100%;
}

.spotlight__card img {
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.spotlight__caption {
  align-items: start;
  /* Dark enough behind the text for any photo */
  background: linear-gradient(transparent, rgb(0 0 0 / 75%) 72px);
  display: flex;
  flex-direction: column-reverse;
  gap: 16px;
  inset: auto 0 0;
  padding: 88px 24px 24px;
  position: absolute;
  text-align: start;
}

.spotlight__caption p {
  font-size: 17px;
  line-height: 1.4;
  margin: 0;
}

.spotlight__caption strong {
  display: block;
}

.spotlight__caption a {
  background: #fff;
  border-radius: 999px;
  color: #111;
  flex-shrink: 0;
  font-size: 15px;
  padding: 10px 18px;
  text-decoration: none;
}

/* The cards on the sides step back until they are current */
.spotlight__caption > * {
  transition: opacity 400ms;
}

.spotlight .carousel__slide:not(.carousel__slide--active) .spotlight__caption > * {
  opacity: 0.45;
}

@container (min-width: 480px) {
  .spotlight__card {
    aspect-ratio: 16 / 9;
  }

  .spotlight__caption {
    align-items: center;
    flex-direction: row;
  }
}

.spotlight__controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}

.spotlight .carousel__pagination,
.spotlight .carousel__autoplay {
  position: static;
  transform: none;
}

.spotlight .carousel__autoplay {
  --vc-icn-width: 60%;
  border-radius: 50%;
}

.spotlight .carousel__pagination {
  align-items: center;
  background: #2a2a2e;
  border-radius: 999px;
  gap: 0;
  padding-inline: 12px;
}

/* The button is larger than its dot, so it is easy to press */
.spotlight .carousel__pagination-button {
  background: none;
  height: 32px;
  padding-inline: 8px;
  transition: width 400ms;
  width: 24px;
}

.spotlight .carousel__pagination-button--active {
  width: 60px;
}

.spotlight .carousel__pagination-button::before {
  background: #97979d;
  border-radius: 4px;
  content: '';
  display: block;
  height: 8px;
}

.spotlight .carousel__pagination-button--active::before {
  background: linear-gradient(#fff, #fff) no-repeat #66666c;
}

/* Fills only while the timer runs. A hold restarts the timer, and so the fill */
.spotlight__controls:has(.carousel__autoplay--playing:not(.carousel__autoplay--holding))
  .carousel__pagination-button--active::before {
  animation: spotlight-fill var(--delay) linear;
}

@keyframes spotlight-fill {
  from {
    background-size: 0 100%;
  }

  to {
    background-size: 100% 100%;
  }
}

.spotlight a:focus-visible,
.spotlight button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .spotlight .carousel__track,
  .spotlight .carousel__pagination-button,
  .spotlight__caption > * {
    transition: none;
  }
}
</style>
`,Ln=`<script setup>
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
`,Un=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from '../../dist/carousel.mjs'

const settings = {
  dir: 'ttb',
  // A vertical carousel needs a fixed height
  height: 400,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  wrapAround: true,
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
      <Pagination />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: rgb(255 255 255 / 60%);
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`,In=`<script setup>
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
`,Bn=`<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  // Continues from the last photo to the first
  wrapAround: true,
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
  url: \`https://picsum.photos/id/\${photo.id}/800/600\`,
}))
<\/script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
`;function _(d){return d.replace("../../dist/carousel.css","vue3-carousel/carousel.css").replace("../../dist/carousel.mjs","vue3-carousel")}const qn=_(Sn),Xn=_(Bn),Yn=_(Un),Jn=_(An),Vn=_(kn),Zn=_(_n),Qn=_(Nn),Kn=_(Pn),ne=_(Rn),ee=_(On),te=_(Mn),oe=_(En),ae=_(Fn),ie=_(Tn),re=_(Gn),se=_(jn),le=_(Cn),de=_(zn),ce=_(Wn),pe=_($n),he=_(In),ue=_(Ln);export{Zn as A,qn as B,le as C,se as G,oe as H,ee as M,te as N,pe as P,re as S,ue as T,Yn as V,Xn as W,Dn as _,Vn as a,Jn as b,ie as c,Qn as d,ne as e,de as f,ce as g,ae as h,Kn as i,he as j};

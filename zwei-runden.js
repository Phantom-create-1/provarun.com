(()=>{var v=3.1875570652173915,$=2*v+2*Math.PI*1.39,D=[50,100,200,400,800],S=e=>Math.max(0,Math.min(1,e)),ne=e=>e*e*(3-2*e);function T(e){let t=(e%1*$+2*v+Math.PI*1.39)%$;if(t<v)return[t-v/2,1.39,0,1];if(t-=v,t<Math.PI*1.39){let i=t/1.39;return[v/2+Math.sin(i)*1.39,Math.cos(i)*1.39,Math.sin(i),Math.cos(i)]}if(t-=Math.PI*1.39,t<v)return[v/2-t,-1.39,0,-1];let a=(t-v)/1.39;return[-v/2-Math.sin(a)*1.39,-Math.cos(a)*1.39,-Math.sin(a),-Math.cos(a)]}function oe(e,t){let a=t?360:720,i=t?360:576,c=ne(S((e-.28)/.53)),l=1.48*ne(S((e-.12)/.435))+1.15*c,f=-.59+.28*c,r=.79-.225*c,n=[Math.cos(f),0,-Math.sin(f)],o=[-Math.sin(f)*Math.sin(r),Math.cos(r),-Math.cos(f)*Math.sin(r)],s=[Math.sin(f)*Math.cos(r),Math.sin(r),Math.cos(f)*Math.cos(r)],u=.19+l*(.5+.5*c),h=t?32.8:61.8,p=i*(t?.466:.45),w=28,A=s.map((d,b)=>d*w+(b===1?u:0)),m=[];for(let d=0;d<3;d++){let b=-s[d]/w;m.push(n[d]*2*h/a,o[d]*2*h/i+(1-2*p/i)*b,-s[d]/10,b)}m.push(0,1-2*p/i-u*m[5],-u*m[6],1-u*m[7]);function j(d,b=0,B=0){let[K,C,L,M]=T(d),Z=K+L*b,ve=.19+l*d+B,xe=C+M*b,E=q=>m[q]*Z+m[q+4]*ve+m[q+8]*xe+m[q+12];return[a*(.5+.5*E(0)/E(3)),i*(.5-.5*E(1)/E(3)),E(2)/E(3)]}let X=[a/h,i/h,p/i,u];return{b:a,h:i,bild:m,auge:A,hub:l,punkt:j,ebene:X,rechts:n,oben:o,mobil:t,schriftgrad:t?18.5:23}}function re(e,t){let{punkt:a,mobil:i}=t,[c,l]=a(e/400),[f,r]=a(e/400,1.21),[n,o]=(i?{50:[-11,42],100:[14,38],200:[12,60],400:[-48,-30],800:[-50,-14]}:{50:[-20,57],100:[31,52],200:[41,78],400:[-74,-50],800:[-80,-22]})[e];return{x:c,y:l,ex:f,ey:r,tx:f+n,ty:r+o}}function se(e){let t=[],a=[],i=e?128:256,c=[[-.145,0],[1.185,0],[1.203,-.006],[1.21,-.025],[1.21,-.122],[1.197,-.14],[-.157,-.14],[-.17,-.122],[-.17,-.025],[-.163,-.006],[-.145,0]];function l(n,o){let[s,u,h,p]=T(n);for(let[w,A]of c)t.push(s,u,h,p,n,w,A,o)}for(let n of[-1,1]){let o=t.length/8;l(0,n);for(let s=2;s<c.length-1;s++)a.push(o,o+s-1,o+s)}let f=a.length;for(let n=0;n<=2*i;n++){let o=t.length/8;if(l(n/i,0),n===2*i)break;for(let s=0;s<c.length-1;s++){let u=o+s,h=u+c.length;a.push(u,u+1,h,h,h+1,u+1)}}let r=6*(c.length-1);return{daten:new Float32Array(t),indizes:new Uint16Array(a),anzahl:n=>f+Math.ceil(n*i)*r}}var ae=`
float korn(vec2 p) {
  return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715))))-.5;
}`,ie=`
uniform vec4 ebene;
uniform vec3 rechts;
uniform vec3 oben;
uniform vec3 auge;
out vec2 uv;
out vec3 strahl;
void main(){
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv*2.-1.,0.,1.);
  vec2 q = (uv-vec2(.5,1.-ebene.z))*ebene.xy;
  strahl = vec3(0.,ebene.w,0.)+rechts*q.x+oben*q.y-auge;
}`,ce=`
in vec2 uv;
in vec3 strahl;
uniform vec3 auge;
uniform float hub;
uniform float mobil;
out vec4 pixel;
${ae}
void main() {
  vec2 p = auge.xz-strahl.xz*auge.y/strahl.y;
  vec2 q = p-vec2(-.35,.76)*(.5+hub*.4);
  float d = length(vec2(max(abs(q.x)-1.9,0.),q.y));
  float a = length(vec2(max(abs(p.x)-1.9,0.),p.y));
  float licht = exp(-.029*dot(p-vec2(2.,-3.),p-vec2(2.,-3.)));
  float fleck = exp(-pow(abs(d-1.91)/1.32,2.));
  float kontakt = exp(-pow(abs(a-1.91)/.87,2.));
  vec3 rgb = vec3(.11,.082,.07)+vec3(.255,.145,.084)*licht;
  rgb *= 1.-.56*fleck;
  rgb *= 1.-.59*kontakt*(.55+.45*smoothstep(-1.5,2.,p.x));
  float rand = smoothstep(0.,.31,mix(uv.x,1.-uv.y,mobil));
  pixel = vec4(mix(vec3(25.,20.,18.)/255.,rgb+.024*korn(gl_FragCoord.xy),rand),1.);
}`,fe=`
layout(location=0) in vec4 basis;
layout(location=1) in vec4 mass;
uniform mat4 bild;
uniform float hub;
uniform float laenge;
uniform vec4 stirn;
out vec3 welt;
out vec2 st;
out vec2 aussen;
out float kante;
out float hoehe;
void main(){
  bool ende = mass.x>laenge || mass.w>0.;
  float t = ende ? laenge : mass.x;
  vec4 kurve = ende ? stirn : basis;
  aussen = kurve.zw;
  vec2 xz = kurve.xy+aussen*mass.y;
  welt = vec3(xz.x,.19+hub*t+mass.z,xz.y);
  gl_Position = bild*vec4(welt,1.);
  st = vec2(t,mass.y);
  kante = abs(mass.w);
  hoehe = mass.z;
}`,ue=`
in vec3 welt;
in vec2 st;
in vec2 aussen;
in float kante;
in float hoehe;
uniform vec3 auge;
uniform float hub;
uniform float spitze;
out vec4 pixel;
${ae}
const float runde = ${$};
const float ziele[5] = float[5](${D.map(e=>(e/400).toFixed(3)).join(",")});
float strich(float x, float b, float aa) {
  return 1.-smoothstep(b-aa,b+aa,abs(x));
}
void main() {
  float s = st.x*runde;
  float u = st.y-.52;
  vec3 n = normalize(cross(dFdx(welt),dFdy(welt)));
  vec3 blick = normalize(auge-welt);
  vec3 licht = normalize(vec3(.45,.82,-.75));
  float aa = max(fwidth(u)*.58,.0002);
  float da = max(fwidth(s)*.52,.0002);
  float quer = strich(s,.077,da);
  for (int i=0;i<5;i++) {
    float breite = i==4 ? .088 : .036;
    quer = max(quer,step(ziele[i],spitze)*strich((st.x-ziele[i])*runde,breite,da));
  }
  float linie = strich(mod(u,.26)-.13,.013,aa);
  float rand = 1.-smoothstep(.66,.68+aa,abs(u));
  float farbe = max(linie,quer)*rand;
  float decke = smoothstep(-.027,0.,hoehe)*(1.-kante);
  float schatten = smoothstep(-.4,.64,u+hub*.49-.64+.31*aussen.x-.52*aussen.y);
  float obendrueber = smoothstep(.91,1.10,spitze-st.x);
  float frei = mix(1.,.34+.48*schatten,obendrueber);
  float sonne = max(0.,dot(n,licht));
  float fuge = .5+.5*cos(hoehe*220.);
  vec3 ton = mix(vec3(.39,.118,.049)*(.70+.28*fuge),vec3(.65,.231,.124),decke);
  ton = mix(ton,vec3(.965,.87,.738),clamp(farbe*decke,0.,1.));
  float glanz = pow(max(dot(normalize(licht+blick),n),0.),14.);
  float saum = pow(1.-clamp(dot(n,blick),0.,1.),4.);
  vec3 rgb = ton*(vec3(.4,.32,.28)+vec3(.81,.8,.73)*sonne)*frei;
  rgb += vec3(1.,.67,.43)*(glanz*.24+saum*.15)*frei;
  rgb += vec3(.16,.063,.02)*(1.-decke)*(1.-.45*fuge)*(.35+max(0.,-n.z));
  float fenster = smoothstep(-3.,1.8,welt.x-welt.z*.55);
  float spot = exp(-.15*dot(welt.xz-vec2(1.3,1.9),welt.xz-vec2(1.3,1.9)));
  rgb *= vec3(.64,.59,.56)+vec3(.355,.33,.31)*fenster+.21*spot;
  rgb += vec3(.12,.054,.03)*max(0.,-aussen.y)*frei*decke;
  rgb += vec3(.38,.16,.058)*exp(-abs(hoehe+.12)*108.)*(1.-kante)*frei;
  rgb += korn(gl_FragCoord.xy)*(.128*decke+.03)*frei;
  float abstand = (spitze-st.x)*runde;
  float schweif = smoothstep(-.06,.06,abstand)*exp(-max(0.,abstand)*.33);
  float kern = strich(st.y,.042,aa)*schweif;
  float lichtpunkt = length(vec2(st.y,abstand));
  rgb += decke*(vec3(1.,.46,.11)*(schweif*exp(-abs(st.y)*7.)*.6+exp(-lichtpunkt*3.))
                 + vec3(1.,.95,.72)*(kern+2.*exp(-lichtpunkt*13.)));
  pixel = vec4(rgb,1.);
}`;function le(e,t,a,i){let c=e.createProgram();for(let[f,r]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,a]]){let n=e.createShader(f);if(e.shaderSource(n,`#version 300 es
precision highp float;
`+r),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(n));e.attachShader(c,n),e.deleteShader(n)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw Error(e.getProgramInfoLog(c));let l=i.map(f=>[f,e.getUniformLocation(c,f)]);return f=>{e.useProgram(c);for(let[r,n]of l){let o=f[r];typeof o=="number"?e.uniform1f(n,o):o.length===16?e.uniformMatrix4fv(n,!1,o):o.length===4?e.uniform4fv(n,o):e.uniform3fv(n,o)}}}function k(e,t){for(let[a,i]of Object.entries(t))e.setAttribute(a,i)}function ge(e){function t(r,n,o){let s=document.createElementNS(e.namespaceURI,n);return k(s,o),r.append(s),s}e.replaceChildren();let a=t(e,"radialGradient",{id:"strecken-schein"});for(let[r,n]of[[0,.97],[.25,.56],[1,0]])t(a,"stop",{offset:r,"stop-color":"#ff7937","stop-opacity":n});let i=D.map(r=>{let n=t(e,"g",{color:r===800?"var(--gold)":"var(--text)"}),o=t(n,"path",{stroke:"currentColor","stroke-opacity":.64,fill:"none"}),s=t(n,"circle",{fill:"currentColor"}),u=t(n,"text",{dy:".35em"});return u.textContent=r+" m",{m:r,gruppe:n,linie:o,punkt:s,zahl:u}}),c=t(e,"g",{}),l=t(c,"circle",{fill:"url(#strecken-schein)"}),f=t(c,"circle",{});return(r,n)=>{let{b:o,h:s,mobil:u}=r;k(e,{viewBox:"0 0 "+o+" "+s,"font-size":r.schriftgrad});for(let{m:w,gruppe:A,linie:m,punkt:j,zahl:X}of i){let d=n>=w/800;if(A.style.display=d?"":"none",!d)continue;let{x:b,y:B,ex:K,ey:C,tx:L,ty:M}=re(w,r),Z=w>=400?`${L+(u?31:40)} ${M}`:`${L} ${M+Math.sign(C-M)*(u?15:19)}`;k(m,{d:`M${b} ${B} L${K} ${C} ${Z}`,"stroke-width":u?1:1.25}),k(j,{cx:b,cy:B,r:u?2.6:3.8}),k(X,{x:L,y:M})}let[h,p]=r.punkt(2*n);k(c,{transform:`translate(${h} ${p})`}),k(l,{r:u?14:23}),k(f,{r:u?3.5:5,fill:n===1?"#ffe4a0":"#fffaf1"})}}function he(e,t){let a=le(e,ie,ce,["auge","ebene","rechts","oben","hub","mobil"]),i=le(e,fe,ue,["bild","auge","hub","laenge","stirn","spitze"]),c=ge(t),l=e.createBuffer(),f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,f);for(let o=0;o<2;o++)e.enableVertexAttribArray(o),e.vertexAttribPointer(o,4,e.FLOAT,!1,32,o*16);let r,n;return(o,s)=>{if(r!==s){let p=se(s);e.bufferData(e.ARRAY_BUFFER,p.daten,e.STATIC_DRAW),e.bufferData(e.ELEMENT_ARRAY_BUFFER,p.indizes,e.STATIC_DRAW),n=p.anzahl,r=s}let u=oe(o,s),h=Math.max(1,o*2);e.clear(e.DEPTH_BUFFER_BIT),e.disable(e.DEPTH_TEST),a({...u,mobil:Number(s)}),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST),i({...u,laenge:h,stirn:T(h),spitze:o*2}),e.drawElements(e.TRIANGLES,n(h),e.UNSIGNED_SHORT,0),c(u,o)}}var V=document.getElementById("strecken"),I=V.querySelector(".strecken-karte"),g=I.querySelector("figure"),x=g.querySelector("canvas"),we=g.querySelector("svg"),Y=document.documentElement,O=matchMedia("(prefers-reduced-motion: reduce)"),me=matchMedia("(max-width: 800px)"),ee=new URLSearchParams(location.search),z=ee.has("p"),ke=z&&ee.get("nurbild")==="1",ye=.5/1e3,y,_,F=0,P=!1,pe=!1,G,H,R,te=!1;function de(){V.classList.toggle("mit-weg",!z&&!O.matches),U()}function U(){R=null,W()}function ze(){let{width:e,height:t}=g.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1),i=Math.round(e*a),c=Math.round(t*a);x.width!==i&&(x.width=i),x.height!==c&&(x.height=c),y.viewport(0,0,x.width,x.height);let l=I.getBoundingClientRect().height,f=Y.clientHeight-l,r=getComputedStyle(V),n=parseFloat(r.getPropertyValue("--weg")),o=parseFloat(r.paddingTop),s=f<0?f:f/2;I.style.setProperty("--halt",s+"px");let u=s+Math.min(60,l*.1),h=s-n*.86;return{start:u,ziel:h,rand:o,neu:!0}}function Me(e){if(z)return S(Number(ee.get("p"))||0);if(O.matches)return 1;let{start:t,ziel:a,rand:i}=R,c=V.getBoundingClientRect().top+i,l=S((t-c)/(t-a)),f=l*(.4+.6*l);if(H==null)return f;let r=f-G;if(Math.abs(r)<25e-5)return f;W();let n=Math.min(48,e-H),o=r*(1-Math.exp(-n/110)),s=n*ye;return G+Math.max(-s,Math.min(s,o))}function W(){P&&_&&!document.hidden&&!F&&(F=requestAnimationFrame(Ee))}function J(){cancelAnimationFrame(F),F=0,H=null}function be(){J(),g.classList.remove("laeuft"),z&&delete Y.dataset.bereit,_=null,R=null}function Q(e){be(),te=!0,console.error(e)}function Ee(e){if(F=0,!(!P||document.hidden||!_||y.isContextLost()))try{R??=ze();let t=Me(e);if(H=e,t===G&&!R.neu&&g.classList.contains("laeuft"))return;if(_(t,me.matches),G=t,R.neu=!1,!g.classList.contains("laeuft")){let a=y.getError();if(a!==y.NO_ERROR)throw Error("WebGL-Fehler "+a);g.classList.add("laeuft")}z&&(Y.dataset.bereit="1")}catch(t){Q(t)}}function N(){if(!(te||document.hidden||!(pe||P)))try{if(y??=x.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power"}),!y)return Q(Error("WebGL 2 ist nicht verf\xFCgbar."));if(y.isContextLost())return;_??=he(y,we),W()}catch(e){Q(e)}}function Re(){ke?Y.classList.add("runden-export"):z&&I.scrollIntoView({block:"center",behavior:"instant"}),de(),x.addEventListener("webglcontextlost",e=>{e.preventDefault(),be()}),x.addEventListener("webglcontextrestored",()=>{te=!1,N()}),document.addEventListener("visibilitychange",()=>{document.hidden?J():N()}),O.addEventListener("change",de),me.addEventListener("change",U),window.addEventListener("resize",U,{passive:!0}),new ResizeObserver(U).observe(I),z||window.addEventListener("scroll",()=>{O.matches||W()},{passive:!0}),new IntersectionObserver(([e])=>{pe=e.isIntersecting,N()},{rootMargin:"240px 0px"}).observe(g),new IntersectionObserver(([e])=>{P=e.isIntersecting,P?N():J()}).observe(g)}"IntersectionObserver"in window&&"ResizeObserver"in window&&Re();})();

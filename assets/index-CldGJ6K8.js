(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={pao:{name:`pão`,article:`o`,pace:4,stages:[`frio`,`morno`,`tostado`,`queimado`],since:0},manteiga:{name:`manteiga`,article:`a`,pace:6,stages:[`fria`,`derretida`,`dourada`,`queimada`],since:0},queijo:{name:`queijo`,article:`o`,pace:4,stages:[`frio`,`derretido`,`com casquinha`,`queimado`],since:0},ovo:{name:`ovo`,article:`o`,pace:4,stages:[`cru`,`mole`,`frito`,`queimado`],since:0},cebola:{name:`cebola`,article:`a`,pace:5,stages:[`crua`,`macia`,`dourada`,`queimada`],since:0},alho:{name:`alho`,article:`o`,pace:3,stages:[`cru`,`macio`,`dourado`,`queimado`],since:0},tomate:{name:`tomate`,article:`o`,pace:5,stages:[`cru`,`macio`,`desmanchado`,`queimado`],since:0},banana:{name:`banana`,article:`a`,pace:4,stages:[`crua`,`macia`,`dourada`,`queimada`],since:0},leite:{name:`leite`,article:`o`,pace:4,stages:[`frio`,`quente`,`quente`,`quente`],liquid:!0,since:0},peixe:{name:`peixe`,article:`o`,pace:5,stages:[`cru`,`cozido`,`frito`,`queimado`],since:2},leite_coco:{name:`leite de coco`,article:`o`,pace:4,stages:[`frio`,`quente`,`quente`,`quente`],liquid:!0,since:2},dende:{name:`dendê`,article:`o`,pace:6,stages:[`frio`,`quente`,`fumegante`,`queimado`],since:2},coentro:{name:`coentro`,article:`o`,pace:2,stages:[`cru`,`murcho`,`escuro`,`queimado`],since:2},limao:{name:`limão`,article:`o`,pace:4,stages:[`cru`,`morno`,`dourado`,`queimado`],since:2},milho:{name:`milho`,article:`o`,pace:5,stages:[`cru`,`macio`,`tostado`,`queimado`],since:3},arroz:{name:`arroz`,article:`o`,pace:4,stages:[`cru`,`macio`,`tostado`,`queimado`],since:3},acucar:{name:`açúcar`,article:`o`,pace:4,stages:[`seco`,`derretido`,`em caramelo`,`queimado`],since:3},canela:{name:`canela`,article:`a`,pace:5,stages:[`em pó`,`morna`,`tostada`,`queimada`],since:3},macarrao:{name:`macarrão`,article:`o`,pace:4,stages:[`cru`,`macio`,`tostado`,`queimado`],since:4},agua:{name:`água`,article:`a`,pace:4,stages:[`fria`,`fervendo`,`fervendo`,`fervendo`],liquid:!0,since:4},feijao:{name:`feijão`,article:`o`,pace:6,stages:[`cru`,`macio`,`refogado`,`queimado`],since:5},farinha:{name:`farinha`,article:`a`,pace:3,stages:[`crua`,`morna`,`tostada`,`queimada`],since:5}},t=Object.keys(e),n=t=>e[t],r=e=>t.filter(t=>n(t).since<=e),i=(e,t)=>n(e).stages[t],a={off:0,low:.75,high:1.8},o=1.99,s=4,c={heat:`off`,items:[]},l=e=>Math.max(0,Math.min(3,Math.floor(e))),u=e=>e.items.some(e=>n(e.id).liquid),d=(e,t)=>e.items.length<5&&!e.items.some(e=>e.id===t),f=(e,t)=>d(e,t)?{...e,items:[...e.items,{id:t,doneness:0}]}:e,p=(e,t)=>e.items.some(e=>e.id===t)?{...e,items:e.items.filter(e=>e.id!==t)}:e,m=e=>({empty:{...e,items:[]},tossed:e.items}),h=(e,t)=>({...e,items:[...t,...e.items.filter(e=>!t.some(({id:t})=>t===e.id))].slice(0,5)}),g=(e,t)=>({...e,heat:t});function _(e,t){let r=a[e.heat];if(r===0||e.items.length===0)return e;let i=u(e);return{...e,items:e.items.map(e=>{let a=i?Math.max(o,e.doneness):s;return{...e,doneness:Math.min(a,e.doneness+t*r/n(e.id).pace)}})}}var v=e=>e.items.map(({id:e,doneness:t})=>({id:e,stage:l(t)}));function y(e,t,n){let r=new GainNode(e.ctx,{gain:t});return n instanceof AudioParam,r.connect(n),r}function b(e,t,n,r,i,a=0){let o=new BiquadFilterNode(e.ctx,{type:t,frequency:n,Q:r,gain:a});return o.connect(i),o}function x(e,t,n){let r=new StereoPannerNode(e.ctx,{pan:t});return r.connect(n),r}function S(e,t,n,...r){let i=new AudioBufferSourceNode(e.ctx,{buffer:t,loop:!0,playbackRate:n});for(let e of r)i.connect(e);i.start(0,e.rng()*t.duration)}function C(e,t,n,r,i){let a=t+n+i;return e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+n),e.exponentialRampToValueAtTime(r*.002,a),e.linearRampToValueAtTime(0,a+.01),a+.01}function w(e,t,{at:n,attack:r=.004,decay:i,level:a,freq:o,slide:s,type:c=`sine`}){let l=new OscillatorNode(e.ctx,{type:c,frequency:o}),u=y(e,0,t);l.connect(u);let d=C(u.gain,n,r,a,i);s&&(l.frequency.setValueAtTime(o,n),l.frequency.exponentialRampToValueAtTime(s,n+r+i)),l.start(n),l.stop(d)}function T(e,t,{at:n,attack:r=.002,decay:i,level:a,freq:o,slide:s,Q:c=.8,type:l=`bandpass`}){let u=new AudioBufferSourceNode(e.ctx,{buffer:e.noise,loop:!0}),d=y(e,0,t),f=b(e,l,o,c,d);u.connect(f);let p=C(d.gain,n,r,a,i);s&&(f.frequency.setValueAtTime(o,n),f.frequency.exponentialRampToValueAtTime(s,n+r+i)),u.start(n,e.rng()*e.noise.duration),u.stop(p)}function E(e,t,n,r,i,a=1){let o=new AudioBufferSourceNode(e.ctx,{buffer:n,playbackRate:a});o.connect(y(e,i,t)),o.start(r)}var D=e=>440*2**((e-69)/12),O=(e,t,n)=>t+(n-t)*e();function k(e,...t){let n=new AudioBuffer({sampleRate:e,numberOfChannels:t.length,length:t[0].length});return t.forEach((e,t)=>n.getChannelData(t).set(e)),n}function A(e,t){let n=t.length>>1,r=new Float32Array(t.length);return r.set(t.subarray(n)),r.set(t.subarray(0,n),t.length-n),k(e,t,r)}function j(e,t){let n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=t()*2-1;return n}function ee(e,t){let n=Math.min(4096,e>>2),r=new Float32Array(e+n),i=0,a=0,o=0;for(let e=0;e<r.length;e++){let n=t()*2-1;i=.99765*i+n*.099046,a=.963*a+n*.2965164,o=.57*o+n*1.0526913,r[e]=(i+a+o+n*.1848)*.2}let s=r.slice(0,e);for(let t=0;t<n;t++){let i=t/n*(Math.PI/2);s[t]=r[t]*Math.sin(i)+r[e+t]*Math.cos(i)}return s}function M(e,t,{at:n,freq:r,amp:i,decay:a,attack:o=3e-4,bend:s=0}){let c=Math.floor(n*t),l=Math.min(e.length,Math.floor(a*7*t)),u=Math.max(1,o*t),d=Math.exp(-1/(a*t));if(s===0){let n=2*Math.PI*r/t,a=2*d*Math.cos(n),o=d*d,s=-i*Math.sin(n)/d,f=0;for(let t=0;t<l;t++){let n=(c+t)%e.length;e[n]=e[n]+f*Math.min(1,t/u);let r=a*f-o*s;s=f,f=r}return}let f=i,p=0,m=2*Math.PI*r/t,h=1+s/(a*t),g=m*(1+Math.max(s,0)*2);for(let t=0;t<l;t++){let n=(c+t)%e.length;e[n]=e[n]+Math.sin(p)*f*Math.min(1,t/u),p+=m,s&&m<g&&(m*=h),f*=d}}function te(e,t,n,{perSecond:r,size:i,ring:a}){let o=new Float32Array(Math.floor(e*t));for(let s=Math.round(r*t);s>0;s--){let r=n()*t,s=i*(.15+.85*n()**3),c=O(n,620,1500)*(1.25-s*.4);for(let[t,i,l]of[[1,1,1],[1.83,.55,.7],[2.91,.4,.45],[4.3,.2,.25]])M(o,e,{at:r,freq:c*t*O(n,.96,1.04),amp:s*i,decay:a*l*O(n,.6,1.3)})}return o}function ne(e,t,n){let r=new Float32Array(Math.floor(e*t)),i=Math.exp(-1/(.0035*e)),a=Math.exp(-1/(.12*e)),o=0,s=.3,c=.3,l=Math.floor(e*.2);for(let t=-l;t<r.length;t++)n()<320/e&&(o+=n()**4*1.6),n()<7/e&&(c=O(n,.14,.42)),o*=i,s=c+(s-c)*a,t>=0&&(r[t]=(n()*2-1)*Math.min(1,s+o));return r}function re(e,t,n,r){let i=new Float32Array(Math.floor(e*t));for(let a=Math.round(n*t);a>0;a--){let n=r();M(i,e,{at:r()*t,freq:O(r,520,900)-n*380,amp:.15+.5*n,decay:O(r,.014,.03)+n*.02,attack:.004,bend:O(r,.15,.5)})}return i}function ie(e,t,n,r){let i=new Float32Array(Math.floor(e*t));for(let a=Math.round(n*t/1.6);a>0;a--){let n=r()*t,a=.12+.88*r()**3;for(let t=r()<.4?3:1;t>0;t--){let t=O(r,1700,5200);M(i,e,{at:n,freq:t,amp:a,decay:O(r,8e-4,.003),attack:5e-5}),M(i,e,{at:n,freq:t*.37,amp:a*.5,decay:.004,attack:1e-4}),n+=O(r,.008,.05)}}return i}function ae(e,t,n,r){let i=new Float32Array(Math.floor(e*t));for(let[a,o,s]of r)M(i,e,{at:0,freq:n*a,amp:o,decay:Math.min(s,t/7),attack:8e-4});return i}function oe(e,t,n,r,{soft:i=.5,ring:a=2.6}={}){let o=Math.round(e/t-.5),s=new Float32Array(Math.floor(e*n)),c=new Float32Array(o),l=0;for(let e=0;e<o;e++)l+=(r()*2-1-l)*(1-i),c[e]=l;let u=Math.max(1,Math.round(o*.2)),d=c.map((e,t)=>e-c[(t+o-u)%o]),f=d.reduce((e,t)=>e+t,0)/o,p=d.reduce((e,t)=>Math.max(e,Math.abs(t-f)),1e-6),m=10**(-3/(t*a)),h=0;for(let e=0;e<s.length;e++){let t=e%o,n=e<o?(d[t]-f)/p:s[e-o];s[e]=e<o?n:m*.5*(n+h),h=n}let g=Math.floor(e*.002),_=Math.floor(e*.05);for(let e=0;e<g;e++)s[e]=s[e]*(e/g);for(let e=0;e<_;e++)s[s.length-1-e]=s[s.length-1-e]*(e/_);return{data:s,freq:e/(o+.5)}}function se(e,t,n){let r=Math.floor(e*t),i=new Float32Array(r),a=0,o=0;for(let s=0;s<r;s++){let c=s/e,l=.55*Math.exp(-c*2.4)+.06;a+=(n()*2-1-a)*l;let u=a*Math.exp(-6.9*c/t)*Math.min(1,c/.012)*(1-s/r);i[s]=u,o+=u*u}let s=1/Math.sqrt(o);return i.map(e=>e*s)}var ce=4.6;function le(e,t){let{ctx:n,rng:r}=e,i=n.sampleRate,a=e=>{let t;return()=>t??=e()},o=a(()=>k(i,ae(i,2.2,1760,[[1,.5,.3],[1.003,.3,.28],[2.01,.42,.2],[2.76,.22,.12],[3.97,.14,.07],[5.4,.08,.03]]))),s=a(()=>k(i,ae(i,.7,1180,[[1,.6,.07],[2.32,.4,.05],[3.71,.25,.03],[5.2,.12,.015]]))),c=new Map,l=(n,a,o,s=t)=>{let l=c.get(n);if(!l){let{data:e,freq:t}=oe(i,D(n),2.4,r,{ring:2.8,soft:.45});l={buffer:k(i,e),freq:t},c.set(n,l)}E(e,s,l.buffer,a,o,D(n)/l.freq)},u=(r,i,a,o)=>{let s=b(e,`lowpass`,500,.5,t);s.frequency.setValueAtTime(500,i),s.frequency.linearRampToValueAtTime(2100,i+a*.45),s.frequency.linearRampToValueAtTime(700,i+a);let c=y(e,0,s);c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(o,i+a*.4),c.gain.linearRampToValueAtTime(0,i+a),r.forEach((t,o)=>{let s=x(e,r.length>1?(o/(r.length-1)-.5)*.9:0,c);for(let e of[-6,5]){let r=new OscillatorNode(n,{type:`sawtooth`,frequency:D(t),detune:e});r.connect(s),r.start(i),r.stop(i+a+.02)}})},d={click(n){w(e,t,{at:n,attack:.001,decay:.035,level:.12,freq:1250,slide:700}),T(e,t,{at:n,attack:.001,decay:.014,level:.08,freq:2600})},page(n){T(e,t,{at:n,attack:.09,decay:.16,level:.12,freq:2200,slide:4800,Q:.7}),T(e,t,{at:n+.17,attack:.03,decay:.16,level:.15,freq:4200,slide:1500,Q:.6}),T(e,t,{at:n+.3,attack:.002,decay:.05,level:.1,freq:700})},match(n){for(let i=0;i<9;i++)T(e,t,{at:n+i*.021+r()*.008,attack:.002,decay:.03,level:.05+i*.014,freq:3e3+i*170,Q:1.1});T(e,t,{at:n+.2,attack:.03,decay:.5,level:.3,freq:2600,slide:500,Q:.5}),T(e,t,{at:n+.23,attack:.07,decay:.6,level:.5,freq:260,slide:130,type:`lowpass`})},drop(n,{fire:r,wet:i}){w(e,t,{at:n,attack:.002,decay:.12,level:.3,freq:190,slide:85}),T(e,t,{at:n,attack:.001,decay:.05,level:.16,freq:850}),E(e,t,s(),n,.03,.48),r>0&&!i&&T(e,t,{at:n+.03,attack:.03,decay:.55,level:.12*r,freq:4800,slide:3400,Q:.5})},splash(n,{fire:i}){T(e,t,{at:n,attack:.012,decay:.32,level:.26,freq:1700,slide:480,Q:.6});for(let i=0;i<6;i++){let a=O(r,320,760);w(e,t,{at:n+.04+i*.05+r()*.03,attack:.005,decay:.08,level:.13-i*.014,freq:a,slide:a*1.7})}i>0&&T(e,t,{at:n+.05,attack:.05,decay:.9,level:.1*i,freq:5200,slide:3e3,Q:.4})},discard(n){T(e,t,{at:n,attack:.03,decay:.16,level:.2,freq:1500,slide:700,Q:.7}),w(e,t,{at:n+.17,attack:.002,decay:.16,level:.26,freq:130,slide:70}),T(e,t,{at:n+.17,attack:.002,decay:.08,level:.14,freq:420})},plate(n){E(e,t,s(),n,.15),w(e,t,{at:n,attack:.002,decay:.09,level:.2,freq:210,slide:140}),E(e,t,s(),n+.085,.055,1.02)},bell(n){[[0,.16],[.105,.09],[.235,.12],[.36,.055],[.52,.06],[.71,.025]].forEach(([i,a])=>{E(e,t,o(),n+i+r()*.012,a,O(r,.996,1.004))})},candle(n){T(e,t,{at:n,attack:.09,decay:.3,level:.3,freq:900,slide:420,Q:.6}),T(e,t,{at:n+.02,attack:.08,decay:.2,level:.05,freq:3600,Q:.6}),w(e,t,{at:n+.24,attack:.05,decay:.7,level:.05,freq:D(64),slide:D(57)})},right(n){l(76,n,.16),l(81,n+.11,.18),w(e,t,{at:n+.11,attack:.01,decay:.7,level:.035,freq:D(93)})},almost(e){l(69,e,.17),l(71,e+.15,.16)},wrong(n){let r=b(e,`lowpass`,620,.6,t);l(52,n,.26,r),l(47,n+.17,.26,r),w(e,t,{at:n,attack:.004,decay:.12,level:.14,freq:120,slide:75})},solved(n,{major:r}){let[i,a,o]=r?[[50,57,62,66],[45,57,61,64,71],[62,66,69,73,76,81,85]]:[[41,57,60,65],[48,55,60,64,74],[60,65,69,72,76,79,84]];u(i,n,2.1,.07),u(a,n+1.35,3.2499999999999996,.08),o.forEach((e,t)=>l(e,n+.12+t*.215,.13+t*.016)),w(e,t,{at:n+1.45,attack:.02,decay:2.4,level:.03,freq:D(o[6]+12)}),l(a[0],n+1.4,.2)},leave(n){[88,83,81,76].forEach((r,i)=>{w(e,t,{at:n+i*.26,attack:.05,decay:1.5,level:.05-i*.006,freq:D(r)})}),T(e,t,{at:n,attack:.5,decay:1.5,level:.09,freq:1800,slide:420,Q:.6})}};return(e,t,n)=>d[e](t,n)}var ue=[`street`,`wash`,`patter`,`taps`],de={street:.14,wash:.085,patter:.15,taps:.13};function fe(e,t){let{ctx:n,rng:r}=e,i=n.sampleRate,a=Object.fromEntries(ue.map(n=>[n,y(e,0,t)]));S(e,A(i,ee(i*7,r)),1,b(e,`lowpass`,620,.4,a.street),b(e,`bandpass`,2600,.5,a.wash));let o=b(e,`peaking`,1300,.9,b(e,`lowpass`,5200,.5,a.patter),4),s=(e,t,n,a)=>A(i,te(i,e,r,{perSecond:t,size:n,ring:a})),c=s(5.3,130,.35,.006);S(e,c,1,o),S(e,c,.79,o),S(e,s(9.1,7,.8,.018),1,b(e,`lowpass`,4200,.5,a.taps));let l=0,u=0,d=n.currentTime,f=0,p=0,m={street:1,wash:1,patter:1,taps:1},h=(e,t)=>{let n=function(e){let t=Math.max(0,Math.min(1,e));return{street:t**1.2,wash:t**1.7,patter:t**1.5,taps:t**.6*(1-.35*t)}}(l);for(let r of ue)a[r].gain.setTargetAtTime(n[r]*de[r]*m[r],e,t)};return{update(n,i){if(u=Math.max(n,u*Math.exp((d-i)/18)),d=i,n!==l&&(l=n,h(i,.7)),l>0&&i>=f){for(let e of ue)m[e]=O(r,.7,1.3);h(i,1.1),f=i+O(r,1.8,4.5)}if(u>.03&&i>=p){if(p>0){let n=O(r,620,1150);w(e,t,{at:i+.02,attack:.003,decay:O(r,.09,.16),level:O(r,.02,.05)*Math.sqrt(u),freq:n,slide:n*1.7})}p=i+O(r,.5,2.2)/Math.sqrt(u)}}}}var pe=120/63,me=pe/8,he=[`radio`,`guitarBass`,`guitarChords`,`percussion`,`bass`,`harmony`,`accordion`,`warmth`],ge=e=>he.slice(0,e+1),_e={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function ve(e){let t=/^([A-G])(#?)(\d)$/.exec(e);if(!t)throw Error(`bad note ${e}`);return _e[t[1]]+ +!!t[2]+12*(Number(t[3])+1)}function ye(e,t){return e.flatMap((e,n)=>{let r=0;return e.split(` `).flatMap(e=>{let[i,a]=e.split(`:`),o=r,s=Number(a);return r+=s,i===`r`?[]:[{bar:n,at:o,dur:s,pitch:ve(i),vel:t}]})})}var be=`A4:2 C5:2 E5:4.E5:1 F5:2 E5:1 C5:4.D5:2 F5:2 A5:4.A5:1 G5:2 F5:1 D5:4.G5:3 F5:1 E5:2 D5:2.E5:6 C5:2.A4:2 C5:2 F5:3 E5:1.E5:1 D5:2 C5:1 B4:4.A4:2 C5:2 E5:4.G5:1 F5:2 E5:1 C#5:4.D5:2 F5:2 A5:4.C6:1 B5:2 A5:1 F5:4.F5:3 E5:1 D5:2 B4:2.G#4:2 B4:2 E5:3 D5:1.C5:1 B4:2 A4:5.r:4 E5:2 F#5:1 G#5:1.A5:6 G#5:1 F#5:1.E5:1 F#5:2 E5:1 C#5:4.F#5:2 A5:2 C#6:4.C#6:1 B5:2 A5:1 F#5:4.D5:2 F#5:2 B5:3 A5:1.G#5:3 F#5:1 E5:2 D5:2.C#5:1 D5:2 E5:1 A5:4.G5:3 F#5:1 E5:4.F#5:2 A5:2 D6:4.D6:1 C6:2 A5:1 F5:4.E5:2 A5:2 C#6:3 B5:1.C#6:1 B5:2 A#5:1 F#5:4.B5:3 A5:1 F#5:2 D5:2.E5:2 F#5:2 G#5:3 B5:1.A5:8.r:4 B4:2 G#4:2`.split(`.`),xe=`r:4 C5:4.B4:4 A4:4.F4:4 A4:4.F4:8.B4:4 D5:4.C5:4 G4:4.A4:8.G#4:4 E4:4.C5:8.G5:1 F5:2 E5:1 C#5:4.A4:4 D5:4.A4:4 F4:4.A4:4 D5:4.B4:4 G#4:4.E4:8.G#4:4 B4:4.C#5:4 E5:4.C#5:4 A4:4.A4:4 F#5:4.C#5:4 A4:4.B4:4 D5:4.B4:4 G#4:4.A4:4 C#5:4.C#5:8.D5:4 F#5:4.D6:1 C6:2 A5:1 F5:4.C#5:4 E5:4.E5:4 C#5:4.D5:4 B4:4.B4:4 D5:4.C#5:8.D5:4 B4:4`.split(`.`),Se={Am:{root:45,fifth:40,upper:[57,60,64]},A7:{root:45,fifth:40,upper:[55,61,64]},Dm:{root:50,fifth:45,upper:[57,62,65]},Dm7:{root:50,fifth:45,upper:[57,60,65]},G7:{root:43,fifth:50,upper:[53,59,62]},C:{root:48,fifth:43,upper:[55,60,64]},F:{root:41,fifth:48,upper:[57,60,65]},E7:{root:40,fifth:47,upper:[56,62,64]},Bm7b5:{root:47,fifth:41,upper:[57,62,65]},A:{root:45,fifth:40,upper:[57,61,64]},"F#m":{root:42,fifth:49,upper:[57,61,66]},"F#7":{root:42,fifth:49,upper:[58,61,64]},Bm7:{root:47,fifth:42,upper:[57,62,66]},D:{root:50,fifth:45,upper:[57,62,66]}},Ce=`Am.Am.Dm.Dm.G7.C.F.E7.Am.A7.Dm.Dm.Bm7b5.E7.Am.E7.A.A.F#m.F#m.Bm7.E7.A.A7.D.Dm7.A.F#7.Bm7.E7.A.E7`.split(`.`),we=e=>Se[Ce[e]],Te=e=>e>=16,N=ye(be,.8),Ee=(e,t,n)=>N.filter(t=>t.bar===e).map(e=>({...e,pitch:e.pitch+t,vel:n})),et=[0,5,11,16,24,30],tt=[1,7,14,17,30],P=[3,11,19,27],nt=e=>Array.from({length:32},(t,n)=>e(n)).flat(),F=nt(e=>{let{root:t,fifth:n}=we(e);return tt.includes(e)?Ee(e,-24,.85):[{bar:e,at:0,dur:3,pitch:t,vel:.8},{bar:e,at:3,dur:3,pitch:n,vel:.55},{bar:e,at:6,dur:2,pitch:t,vel:.6}]}),rt=nt(e=>{let[t,n,r]=we(e).upper;return P.includes(e)?Ee(e,-12,.85):e%2==0?[t,n,r].flatMap(t=>[{bar:e,at:2,dur:3,pitch:t,vel:.6},{bar:e,at:5,dur:3,pitch:t,vel:.45}]):[t,n,r,n].map((t,n)=>({bar:e,at:[2,3,4,6][n],dur:[6,5,4,2][n],pitch:t,vel:.55}))}),it=nt(e=>[...[0,1,2,3,4,5,6,7].map(t=>({bar:e,at:t,dur:1,pitch:`shaker`,vel:[.5,.2,.35,.6,.3,.2,.55,.25][t]})),{bar:e,at:2,dur:2,pitch:`triangleOpen`,vel:.6},{bar:e,at:4,dur:1,pitch:`triangleShort`,vel:.3},{bar:e,at:6,dur:2,pitch:`triangleOpen`,vel:.45}]),at=nt(e=>{let{root:t,fifth:n}=we(e);return[{bar:e,at:0,dur:6,pitch:t,vel:.8},{bar:e,at:6,dur:2,pitch:n,vel:.55}]}),ot=nt(e=>[...we(e).upper.map(t=>({bar:e,at:0,dur:8,pitch:t,vel:.5})),...Ee(e,-12,.6)]),st={radio:et.map(e=>N.filter(t=>t.bar===e).reduce((e,t)=>t.dur>e.dur?t:e)),guitarBass:F,guitarChords:rt,percussion:it,bass:at,harmony:ye(xe,.6),accordion:N,warmth:ot},ct=.6,lt={radio:.04,guitarBass:.17,guitarChords:.16,percussion:.11,bass:.04,harmony:.045,accordion:.058,warmth:.027},ut={radio:.55,guitarBass:-.15,guitarChords:-.3,percussion:.4,bass:0,harmony:.35,accordion:.1,warmth:0},dt={radio:.9,guitarBass:.18,guitarChords:.3,percussion:.35,bass:.05,harmony:.5,accordion:.35,warmth:.45};function ft(e,t,n){let{ctx:r,rng:i}=e,a=r.sampleRate,o=.12,s={},c={};for(let r of he){let i=y(e,o,x(e,ut[r],t));i.connect(y(e,dt[r],n)),s[r]=i,c[r]=y(e,lt[r],i)}let l=(e,t,n)=>new PeriodicWave(r,{real:new Float32Array(e),imag:Float32Array.from({length:e},(e,r)=>r===0?0:(r%2?1:n)/r**t)}),u=l(18,.85,.8),d=l(10,1.5,.7),f=(e,t)=>{let n=new OscillatorNode(r,{frequency:e}),i=new GainNode(r,{gain:t});return n.connect(i),n.start(),i},p=f(4.7,9),m=f(.6,14),h=(t,n,r,i,a,o)=>{let s=y(e,0,t),c=Math.min(a,r*.5);return s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i*.82,n+c),s.gain.linearRampToValueAtTime(i,n+c+(r-c)*.45),s.gain.linearRampToValueAtTime(i*.75,n+r),s.gain.linearRampToValueAtTime(0,n+r+o),{amp:s,end:n+r+o+.01}},g=(e,t,n,i,a,o,s)=>{let c=new OscillatorNode(r,{frequency:t,detune:n,periodicWave:e});s?.connect(c.detune),c.connect(i),c.start(a),c.stop(o),s&&(c.onended=()=>s.disconnect(c.detune))},_=new Map,v=(t,n,o)=>(s,c,l)=>{let u=`${s.pitch}/${n}`,d=_.get(u);if(!d){let{data:e,freq:t}=oe(a,D(s.pitch),2.6,i,{ring:n,soft:o});d={buffer:k(a,e),freq:t},_.set(u,d)}let f=new AudioBufferSourceNode(r,{buffer:d.buffer,playbackRate:D(s.pitch)/d.freq}),p=y(e,s.vel,t);f.connect(p),f.start(c),p.gain.setTargetAtTime(0,c+l*1.15,.09),f.stop(c+l*1.15+.8)},S=t=>b(e,`peaking`,108,1.6,b(e,`peaking`,230,1.4,b(e,`lowpass`,3600,.4,t),3),4),C=b(e,`highpass`,420,.7,b(e,`bandpass`,1050,.9,c.radio)),w=y(e,.8,b(e,`peaking`,1150,1,b(e,`peaking`,2700,1.2,b(e,`lowpass`,4300,.5,c.accordion),3),5)),T=b(e,`lowpass`,2600,.5,c.harmony),A=b(e,`lowpass`,1050,.5,c.warmth),j=b(e,`lowpass`,520,.6,c.bass),ee={shaker:k(a,(()=>{let e=new Float32Array(Math.floor(a*.09));return e.map((t,n)=>{let r=n/e.length;return(i()*2-1)*Math.sin(Math.PI*Math.sqrt(r))**2*(1-r)})})()),triangleShort:k(a,ae(a,.3,3150,[[1,.5,.03],[2.03,.35,.03],[3.12,.2,.02]])),triangleOpen:k(a,ae(a,1.6,3150,[[1,.32,.2],[1.004,.2,.2],[2.03,.3,.16],[3.12,.16,.1]]))},M=b(e,`bandpass`,5600,.7,c.percussion),te={radio(t,n,a){let{amp:o,end:s}=h(C,n,a*1.6,t.vel,.09,.9);g(u,D(t.pitch),0,o,n,s,m);let c=new AudioBufferSourceNode(r,{buffer:e.noise,loop:!0});c.connect(y(e,.05,o)),c.start(n,i()),c.stop(s)},guitarBass:v(S(c.guitarBass),3.2,.72),guitarChords:v(S(c.guitarChords),2.2,.5),percussion(t,n){E(e,t.pitch===`shaker`?M:c.percussion,ee[t.pitch],n,t.pitch===`shaker`?t.vel*1.6:t.vel*.55)},bass(e,t,n){let{amp:r,end:i}=h(j,t,n*.92,e.vel,.025,.09);g(d,D(e.pitch),0,r,t,i)},harmony(t,n,a){let{amp:o,end:s}=h(T,n,a,t.vel,.07,.1),c=y(e,.8,o),l=new OscillatorNode(r,{type:`triangle`,frequency:D(t.pitch)});p.connect(l.detune),l.connect(c),l.start(n),l.stop(s),l.onended=()=>p.disconnect(l.detune);let u=new AudioBufferSourceNode(r,{buffer:e.noise,loop:!0});u.connect(b(e,`bandpass`,D(t.pitch)*2,3,y(e,.12,o))),u.start(n,i()),u.stop(s)},accordion(t,n,r){let{amp:i,end:a}=h(w,n,r,t.vel,.045,.07),o=D(t.pitch);g(u,o,0,y(e,1.3,i),n,a);let s=y(e,.45,i);g(u,o,7,s,n,a),g(u,o,-5,s,n,a),g(d,o/2,2,y(e,.5,i),n,a)},warmth(e,t,n){let{amp:r,end:i}=h(A,t,n,e.vel,.16,.2);g(u,D(e.pitch),5,r,t,i),g(u,D(e.pitch),-5,r,t,i)}},ne=null,re=[],ie=0,se=-1,ce=(e,t,n,r)=>{for(let a of t){if(a.bar!==r)continue;let t=e===`accordion`||e===`warmth`?.004:.011,o=se+a.at*me+i()*t;n({...a,vel:a.vel*O(i,.88,1)},o,a.dur*me)}},le=()=>{let e=ie%32,t=ge(ne);for(let e of he){let n=t.includes(e);n!==re.includes(e)&&s[e].gain.setTargetAtTime(n?1:o,se,n?pe*.7:.4)}re=t,w.gain.setValueAtTime([.72,.88,1,.86][e%4],se),w.gain.linearRampToValueAtTime([.88,1,.86,.72][e%4],se+pe*.999);for(let n of t)n===`percussion`?ce(n,st.percussion,te.percussion,e):ce(n,st[n],te[n],e)};return{faders:c,update(e,t){if((ne=e)!==null)for(se<0&&(se=t+.1);se<t+ct;)se>=t&&le(),ie++,se+=pe},inMajor(e){return se<0||Te(((ie+Math.floor((e-se)/pe))%32+32)%32)}}}var pt={off:0,low:.55,high:1},mt=2.7,ht=(e,t,n)=>Math.max(0,Math.min(1,(e-t)/(n-t)));function gt(e){let t=pt[e.heat],r={flame:t,sizzle:0,dryness:0,bubble:0,crackle:0};if(t===0||e.items.length===0)return r;if(u(e)){let i=Math.max(...e.items.filter(e=>n(e.id).liquid).map(e=>e.doneness));return{...r,bubble:t*ht(i,.25,1.1)}}let i=e.items.length,a=e.items.reduce((e,t)=>e+.45+.55*ht(t.doneness,0,.5),0)/i,o=e.items.reduce((e,t)=>e+ht(t.doneness,2.1,3.1),0)/i,s=e.items.reduce((e,{doneness:t})=>e+(t>2.7?.4+.6*ht(t,mt,3):0),0);return{...r,dryness:o,sizzle:t*(1-Math.exp(-.55*i))*a*(1-.6*o),crackle:Math.sqrt(t)*Math.min(1.3,Math.sqrt(s))}}function _t(e,t){let{ctx:n,rng:r}=e,i=n.sampleRate,a=y(e,0,t),o=b(e,`lowpass`,200,.6,a),s=b(e,`bandpass`,1500,.7,y(e,.07,a)),c=y(e,1,o);S(e,e.noise,6e-4,y(e,.35,c.gain)),S(e,e.noise,.61,c,s);let l=y(e,0,t),u=b(e,`peaking`,3200,.8,l,9),d=b(e,`highpass`,1100,.5,u);S(e,A(i,ne(i,4.7,r)),1,d);let f=y(e,0,t);S(e,k(i,re(i,6.1,17,r)),1,f),S(e,k(i,j(i*2,r)),.5,b(e,`lowpass`,420,.8,y(e,.16,f)));let p=y(e,0,t);S(e,A(i,ie(i,5.9,24,r)),1,b(e,`highpass`,900,.5,p));let m=null;return{update(e,t){if(e===m)return;m=e;let n=gt(e),r=(e,n,r)=>e.setTargetAtTime(n,t,r),i=n.flame===0&&e.items.length>0?.6:.12;r(a.gain,n.flame*.16,.12),r(o.frequency,150+170*n.flame,.15),r(l.gain,n.sizzle*.11,i),r(u.frequency,3e3+3600*n.dryness,.2),r(d.frequency,1e3+2200*n.dryness,.2),r(f.gain,n.bubble*.3,i),r(p.gain,n.crackle*.42,n.crackle?.05:i)}}}var vt={a:[730,1090,2440],e:[530,1840,2480],i:[290,2250,3e3],o:[570,840,2410],u:[310,870,2240]},yt=40,bt={stray:2,vowels:[`a`,`e`,`o`,`i`],formant:1.06,Q:5,tilt:1.1,seconds:.085,attack:.008,ceiling:3e3,breath:.06,level:1},xt={anselmo:{pitch:84,stray:1.5,vowels:[`a`,`o`,`u`,`e`],formant:.86,Q:4,tilt:.9,seconds:.11,attack:.012,ceiling:1900,breath:.12,gravel:.55,level:.94},iracema:{pitch:158,stray:2,vowels:[`o`,`u`,`a`,`o`],formant:.95,Q:3.5,tilt:1.8,seconds:.125,attack:.022,ceiling:1500,breath:.04,level:.64},tito:{...bt,pitch:132},nico:{...bt,pitch:132*2**(4/12)},aurelio:{pitch:148,stray:.7,vowels:[`e`,`i`,`a`,`e`],formant:1.02,Q:9,tilt:.6,seconds:.06,attack:.004,ceiling:3800,breath:.02,level:1.7},osvaldo:{pitch:205,stray:2.5,vowels:[`e`,`a`,`i`,`o`],formant:1.16,Q:6,tilt:1.3,seconds:.1,attack:.012,ceiling:3200,breath:.16,shake:[11,55],level:1.2},voce:{pitch:186,stray:1.2,vowels:[`a`,`e`,`o`,`u`],formant:1.05,Q:2.5,tilt:2,seconds:.12,attack:.025,ceiling:2600,breath:.6,level:1}};function St(e,t){let{ctx:n,rng:r}=e,i=new Map,a=(e,t)=>{let r=i.get(e);if(!r){let a=e=>Float32Array.from({length:yt},(n,r)=>r===0?0:e(Math.PI*r*r/yt)/r**t);r=new PeriodicWave(n,{real:a(Math.cos),imag:a(Math.sin)}),i.set(e,r)}return r},o=null,s=null;return function(i,c){if(i===`narrador`)return;let l=xt[i];o&&o.end>c&&o.cut.gain.setTargetAtTime(0,c,.008);let u=l.vowels.filter(e=>e!==s),d=u[Math.floor(r()*u.length)];s=d;let f=l.pitch*2**(O(r,-l.stray,l.stray)/12),p=l.seconds*O(r,.85,1.2),m=y(e,1,t),h=y(e,0,b(e,`lowpass`,l.ceiling,.5,m)),g=C(h.gain,c,l.attack,l.level*O(r,.8,1),p);o={cut:m,end:g};let _=vt[d].map((t,n)=>{let r=y(e,[1,.6,.22][n],h);return b(e,`bandpass`,t*l.formant,l.Q,r)}),v=y(e,1-l.breath,y(e,.18,h));for(let e of _)v.connect(e);let x=new OscillatorNode(n,{frequency:f,periodicWave:a(i,l.tilt)});x.frequency.setValueAtTime(f*1.05,c),x.frequency.exponentialRampToValueAtTime(f*O(r,.9,1),c+p),x.connect(v),x.start(c),x.stop(g);let S=(t,r,i,a)=>{let o=new OscillatorNode(n,{frequency:t,type:a});o.connect(y(e,r,i)),o.start(c),o.stop(g)};l.shake&&S(l.shake[0],l.shake[1],x.detune,`sine`),l.gravel&&S(f/2,l.gravel,v.gain,`triangle`);let w=new AudioBufferSourceNode(n,{buffer:e.noise,loop:!0}),T=new GainNode(n,{gain:l.breath});w.connect(T);for(let e of _)T.connect(e);w.start(c,r()),w.stop(g)}}var Ct=()=>({pan:c,rain:0,song:null}),wt={rain:.85,stove:1,song:.82,voice:1,effects:1},Tt=.012,Et=.6,en=e=>{let t=Math.abs(e);return t<=Et?e:Math.sign(e)*(Et+.24*Math.tanh((t-Et)/.24))};function tn(e,t=Math.random){let n={ctx:e,rng:t,noise:k(e.sampleRate,j(e.sampleRate*2,t))},r=y(n,0,e.destination),i=new WaveShaperNode(e,{curve:Float32Array.from({length:2049},(e,t)=>en(t/1024-1))});i.connect(r);let a=10**.2475,o=new DynamicsCompressorNode(e,{threshold:-9,ratio:12,knee:0,attack:.002,release:.16});o.connect(y(n,1/a,i));let s=b(n,`highpass`,32,.7,o),l=new ConvolverNode(e,{disableNormalization:!0,buffer:k(e.sampleRate,se(e.sampleRate,1.7,t),se(e.sampleRate,1.7,t))});l.connect(y(n,.7,s));let d=b(n,`highpass`,180,.5,l),f=(e,t)=>{let r=y(n,wt[e],s);return t&&r.connect(y(n,t,d)),r},p={rain:f(`rain`,0),stove:f(`stove`,.08),song:f(`song`,0),voice:f(`voice`,.16),effects:f(`effects`,.3)},m=y(n,wt.song,d),h=fe(n,p.rain),g=_t(n,p.stove),_=ft(n,p.song,m),v=St(n,p.voice),x=le(n,p.effects),S=c;return{buses:p,faders:_.faders,update(t){let n=e.currentTime;S=t.pan,h.update(t.rain,n),g.update(S,n),_.update(t.song,n)},fade(t){r.gain.setTargetAtTime(t,e.currentTime,.02)},syllable:t=>v(t,e.currentTime+Tt),play(t){let n=e.currentTime+Tt;if(t===`solved`)for(let{gain:e}of[p.song,m])e.setTargetAtTime(wt.song*.25,n,.15),e.setTargetAtTime(wt.song,n+ce-1,.9);x(t,n,{fire:gt(S).flame,wet:u(S),major:_.inMajor(n)})}}}var nn=45,rn=160,an=400,on=()=>{let e=Ct(),t=!1,n=null,r=null,i,a,o=-1/0,s=null,c=()=>!t&&!document.hidden,l=()=>{r&&n&&(clearTimeout(a),c()?(o=performance.now(),r.resume().catch(()=>{}),n.fade(1),n.update(e),i??=setInterval(()=>n.update(e),nn)):(n.fade(0),a=setTimeout(()=>{clearInterval(i),i=void 0,r.suspend().catch(()=>{})},rn)))},u=e=>{n?c()&&(r.state===`running`||performance.now()-o<an)&&e(n):s={run:e,at:performance.now()}};return{unlock(){if(n)r.state!==`running`&&l();else if(typeof AudioContext<`u`){try{r=new AudioContext({latencyHint:`interactive`}),n=tn(r)}catch{r=null;return}document.addEventListener(`visibilitychange`,l),l(),s&&performance.now()-s.at<an&&u(s.run),s=null}},setMuted(e){e!==t&&(t=e,l())},play:e=>u(t=>t.play(e)),syllable:e=>u(t=>t.syllable(e)),setPan(t){e.pan=t},setRain(t){e.rain=Math.max(0,Math.min(1,t))},setSong(t){e.song=Math.max(0,Math.min(7,Math.floor(t)))}}},sn=1e3,cn=1001,ln=1002,un=1003,dn=1004,fn=1005,pn=1006,mn=1007,hn=1008,gn=1009,_n=1010,vn=1011,yn=1012,bn=1013,xn=1014,Sn=1015,Cn=1016,wn=1017,Tn=1018,En=1020,er=35902,tr=35899,nr=1021,rr=1022,ir=1023,ar=1026,or=1027,sr=1028,cr=1029,lr=1030,ur=1031,dr=1033,fr=33776,pr=33777,mr=33778,hr=33779,gr=35840,_r=35841,vr=35842,yr=35843,br=36196,xr=37492,Sr=37496,Cr=37488,wr=37489,Tr=37490,Er=37491,ei=37808,ti=37809,ni=37810,ri=37811,ii=37812,ai=37813,oi=37814,si=37815,ci=37816,li=37817,ui=37818,di=37819,fi=37820,pi=37821,mi=36492,hi=36494,gi=36495,_i=36283,vi=36284,yi=36285,bi=36286,xi=2300,Si=2301,Ci=2302,wi=2303,Ti=2400,Ei=2401,ea=2402,ta=3200,na=`srgb`,ra=`srgb-linear`,ia=`linear`,aa=`srgb`,oa=7680,sa=35044,ca=2e3;function la(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ua(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function da(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fa(){let e=da(`canvas`);return e.style.display=`block`,e}var pa={};function ma(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ha(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ga(...e){let t=e.join(` `);t in pa||(pa[t]=!0,I(...e))}function _a(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var va={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ya=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ba=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xa=Math.PI/180,Sa=180/Math.PI;function Ca(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ba[e&255]+ba[e>>8&255]+ba[e>>16&255]+ba[e>>24&255]+`-`+ba[t&255]+ba[t>>8&255]+`-`+ba[t>>16&15|64]+ba[t>>24&255]+`-`+ba[n&63|128]+ba[n>>8&255]+`-`+ba[n>>16&255]+ba[n>>24&255]+ba[r&255]+ba[r>>8&255]+ba[r>>16&255]+ba[r>>24&255]).toLowerCase()}function wa(e,t,n){return Math.max(t,Math.min(n,e))}function Ta(e,t){return(e%t+t)%t}function Ea(e,t,n){return(1-n)*e+n*t}function eo(e){return 2**Math.floor(Math.log2(e))}function to(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function no(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=to(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ro(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=to(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},io=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new z,oo=new io,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ga(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(so.makeScale(e,t)),this}rotate(e){return ga(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return ga(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new B,co=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lo=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),uo=function(){let e={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fo(e.r),e.g=fo(e.g),e.b=fo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=po(e.r),e.g=po(e.g),e.b=po(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ia:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ra]:{primaries:t,whitePoint:r,transfer:ia,toXYZ:co,fromXYZ:lo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:na},outputColorSpaceConfig:{drawingBufferColorSpace:na}},[na]:{primaries:t,whitePoint:r,transfer:aa,toXYZ:co,fromXYZ:lo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:na}}}),e}();function fo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function po(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mo,ho=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mo===void 0&&(mo=da(`canvas`)),mo.width=e.width,mo.height=e.height;let t=mo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=da(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fo(t[e]/255)*255):t[e]=fo(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},go=0,_o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vo(r[t].image)):e.push(vo(r[t]))}else e=vo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ho.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var yo=0,bo=new z,xo=class e extends ya{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cn,i=cn,a=pn,o=hn,s=ir,c=gn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=Ca(),this.name=``,this.source=new _o(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x-=Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case ln:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y-=Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case ln:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xo.DEFAULT_IMAGE=null,xo.DEFAULT_MAPPING=300,xo.DEFAULT_ANISOTROPY=1;var So=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wa(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this.w=wa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this.w=wa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends ya{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new So(0,0,e,t),this.scissorTest=!1,this.viewport=new So(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends xo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eo=class extends xo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},es=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),i=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rs,e,is)}lookAt(e,t,n){let r=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),as.crossVectors(n,ss),as.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),as.crossVectors(n,ss)),as.normalize(),os.crossVectors(ss,as),r[0]=as.x,r[4]=os.x,r[8]=ss.x,r[1]=as.y,r[5]=os.y,r[9]=ss.y,r[2]=as.z,r[6]=os.z,r[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(r[0],r[1],r[2]).length(),o=ts.set(r[4],r[5],r[6]).length(),s=ts.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ns.copy(this);let c=1/a,l=1/o,u=1/s;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=l,ns.elements[5]*=l,ns.elements[6]*=l,ns.elements[8]*=u,ns.elements[9]*=u,ns.elements[10]*=u,t.setFromRotationMatrix(ns),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new z,ns=new es,rs=new z(0,0,0),is=new z(1,1,1),as=new z,os=new z,ss=new z,cs=new es,ls=new io,us=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ls.setFromEuler(this),this.setFromQuaternion(ls,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER=`XYZ`;var ds=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fs=0,ps=new z,ms=new io,hs=new es,gs=new z,_s=new z,vs=new z,ys=new io,bs=new z(1,0,0),xs=new z(0,1,0),Ss=new z(0,0,1),Cs={type:`added`},ws={type:`removed`},Ts={type:`childadded`,child:null},Es={type:`childremoved`,child:null},ec=!0,tc=!0,nc=class e extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fs++}),this.uuid=Ca(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new us,r=new io,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new es},normalMatrix:{value:new B}}),this.matrix=new es,this.matrixWorld=new es,this.matrixAutoUpdate=ec,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(bs,e)}rotateY(e){return this.rotateOnAxis(xs,e)}rotateZ(e){return this.rotateOnAxis(Ss,e)}translateOnAxis(e,t){return ps.copy(e).applyQuaternion(this.quaternion),this.position.add(ps.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bs,e)}translateY(e){return this.translateOnAxis(xs,e)}translateZ(e){return this.translateOnAxis(Ss,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gs.copy(e):gs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(_s,gs,this.up):hs.lookAt(gs,_s,this.up),this.quaternion.setFromRotationMatrix(hs),r&&(hs.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(hs),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cs),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ws),Es.child=e,this.dispatchEvent(Es),Es.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cs),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,vs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,ys,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ga(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ga(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ga(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ga(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tc=e}};nc.DEFAULT_UP=new z(0,1,0);var rc=class extends nc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ic={type:`move`},ac=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ic)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sc={h:0,s:0,l:0},cc={h:0,s:0,l:0};function lc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=na){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,uo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=uo.workingColorSpace){return this.r=e,this.g=t,this.b=n,uo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=uo.workingColorSpace){if(e=Ta(e,1),t=wa(t,0,1),n=wa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lc(i,r,e+1/3),this.g=lc(i,r,e),this.b=lc(i,r,e-1/3)}return uo.colorSpaceToWorking(this,r),this}setStyle(e,t=na){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=na){let n=oc[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=na){return uo.workingToColorSpace(uc.copy(this),e),Math.round(wa(uc.r*255,0,255))*65536+Math.round(wa(uc.g*255,0,255))*256+Math.round(wa(uc.b*255,0,255))}getHexString(e=na){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=uo.workingColorSpace){uo.workingToColorSpace(uc.copy(this),t);let n=uc.r,r=uc.g,i=uc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=uo.workingColorSpace){return uo.workingToColorSpace(uc.copy(this),t),e.r=uc.r,e.g=uc.g,e.b=uc.b,e}getStyle(e=na){uo.workingToColorSpace(uc.copy(this),e);let t=uc.r,n=uc.g,r=uc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sc),this.setHSL(sc.h+e,sc.s+t,sc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sc),e.getHSL(cc),sc.s===0&&(sc.h=cc.h),cc.s===0&&(cc.h=sc.h);let n=Ea(sc.h,cc.h,t),r=Ea(sc.s,cc.s,t),i=Ea(sc.l,cc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uc=new V;V.NAMES=oc;var dc=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},fc=class extends nc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pc=new z,mc=new z,hc=new z,gc=new z,_c=new z,vc=new z,yc=new z,bc=new z,xc=new z,Sc=new z,Cc=new So,wc=new So,Tc=new So,Ec=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pc.subVectors(e,t),r.cross(pc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pc.subVectors(r,t),mc.subVectors(n,t),hc.subVectors(e,t);let a=pc.dot(pc),o=pc.dot(mc),s=pc.dot(hc),c=mc.dot(mc),l=mc.dot(hc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gc)!==null&&gc.x>=0&&gc.y>=0&&gc.x+gc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gc.x),s.addScaledVector(a,gc.y),s.addScaledVector(o,gc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Cc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cc,i.x),a.addScaledVector(wc,i.y),a.addScaledVector(Tc,i.z),a}static isFrontFacing(e,t,n,r){return pc.subVectors(n,t),mc.subVectors(e,t),pc.cross(mc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pc.subVectors(this.c,this.b),mc.subVectors(this.a,this.b),pc.cross(mc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_c.subVectors(r,n),vc.subVectors(i,n),bc.subVectors(e,n);let s=_c.dot(bc),c=vc.dot(bc);if(s<=0&&c<=0)return t.copy(n);xc.subVectors(e,r);let l=_c.dot(xc),u=vc.dot(xc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_c,a);Sc.subVectors(e,i);let f=_c.dot(Sc),p=vc.dot(Sc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_c,a).addScaledVector(vc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},el=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nl):nl.fromBufferAttribute(r,t),nl.applyMatrix4(e.matrixWorld),this.expandByPoint(nl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,nl),nl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),dl.subVectors(this.max,ul),il.subVectors(e.a,ul),al.subVectors(e.b,ul),ol.subVectors(e.c,ul),!hl(ml,il,al,ol,dl)))return!1;sl.subVectors(al,il),cl.subVectors(ol,al),ll.subVectors(il,ol);let t=[0,-sl.z,sl.y,0,-cl.z,cl.y,0,-ll.z,ll.y,sl.z,0,-sl.x,cl.z,0,-cl.x,ll.z,0,-ll.x,-sl.y,sl.x,0,-cl.y,cl.x,0,-ll.y,ll.x,0];return hl(t,il,al,ol,dl)?(fl.crossVectors(sl,cl),t=[fl.x,fl.y,fl.z],hl(t,il,al,ol,dl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tl=[new z,new z,new z,new z,new z,new z,new z,new z],nl=new z,rl=new el,il=new z,al=new z,ol=new z,sl=new z,cl=new z,ll=new z,ul=new z,dl=new z,fl=new z,pl=new z,ml=[1,0,0,0,1,0,0,0,1];function hl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pl.fromArray(e,a);let o=i.x*Math.abs(pl.x)+i.y*Math.abs(pl.y)+i.z*Math.abs(pl.z),s=t.dot(pl),c=n.dot(pl),l=r.dot(pl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gl=new z,_l=new R,vl=0,yl=class extends ya{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e===void 0?void 0:to(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix4(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyNormalMatrix(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.transformDirection(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?no(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ro(e,this.array):Math.round(e*t)}},bl=class extends yl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xl=class extends yl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sl=class extends yl{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cl=new el,wl=new z,Tl=new z,El=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wl.subVectors(e,this.center);let t=wl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wl.copy(e.center).add(Tl)),this.expandByPoint(wl.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eu=0,tu=new es,nu=new nc,ru=new z,iu=new el,au=new el,ou=new z,su=new z,cu=new z,lu=class e extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ca(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(la(e)?xl:bl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tu.makeRotationFromQuaternion(e),this.applyMatrix4(tu),this}rotateX(e){return tu.makeRotationX(e),this.applyMatrix4(tu),this}rotateY(e){return tu.makeRotationY(e),this.applyMatrix4(tu),this}rotateZ(e){return tu.makeRotationZ(e),this.applyMatrix4(tu),this}translate(e,t,n){return tu.makeTranslation(e,t,n),this.applyMatrix4(tu),this}scale(e,t,n){return tu.makeScale(e,t,n),this.applyMatrix4(tu),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ru).negate(),this.translate(ru.x,ru.y,ru.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];iu.setFromBufferAttribute(n),this.morphTargetsRelative?(su.addVectors(this.boundingBox.min,iu.min),cu.addVectors(this.boundingBox.max,iu.max),this.boundingBox.expandByPoint(su),this.boundingBox.expandByPoint(cu)):(this.boundingBox.expandByPoint(iu.min),this.boundingBox.expandByPoint(iu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new El);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(iu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];au.setFromBufferAttribute(n),this.morphTargetsRelative?(su.addVectors(iu.min,au.min),cu.addVectors(iu.max,au.max),iu.expandByPoint(su),iu.expandByPoint(cu)):(iu.expandByPoint(au.min),iu.expandByPoint(au.max))}iu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ou.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ou));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ou.fromBufferAttribute(a,t),o&&(ru.fromBufferAttribute(e,t),ou.add(ru)),r=Math.max(r,n.distanceToSquared(ou))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ou.fromBufferAttribute(e,t),ou.normalize(),e.setXYZ(t,ou.x,ou.y,ou.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yl(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uu=new z,du=new z,fu=new B,pu=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uu.subVectors(n,t).cross(du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(uu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fu.getNormalMatrix(e),r=this.coplanarPoint(uu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mu=0,hu=class extends ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ca(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gu=new z,_u=new z,vu=new z,yu=new z,bu=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gu.copy(this.origin).addScaledVector(this.direction,t),gu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_u.copy(e).add(t).multiplyScalar(.5),vu.copy(t).sub(e).normalize(),yu.copy(this.origin).sub(_u);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vu),o=yu.dot(this.direction),s=-yu.dot(vu),c=yu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_u).addScaledVector(vu,d),f}intersectSphere(e,t){if(e.radius<0)return null;gu.subVectors(e.center,this.origin);let n=gu.dot(this.direction),r=gu.dot(gu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xu=class extends hu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new es,Cu=new bu,wu=new El,Tu=new z,Eu=new z,ed=new z,td=new z,nd=new z,rd=new z,id=new z,ad=new R,od=new R,sd=new R,cd=new So,ld=new So,ud=new z,dd=new z,fd=class extends nc{constructor(e=new lu,t=new xu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ld.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cd.fromBufferAttribute(a[e],t),o?ld.addScaledVector(cd,r):ld.addScaledVector(cd.sub(n),r))}n.add(ld)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(i),Cu.copy(e.ray).recast(e.near),wu.containsPoint(Cu.origin)===!1&&(Cu.intersectSphere(wu,Tu)===null||Cu.origin.distanceToSquared(Tu)>(e.far-e.near)**2)||(Su.copy(i).invert(),Cu.copy(e.ray).applyMatrix4(Su),(n.boundingBox===null||Cu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=md(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=md(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=md(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=md(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dd.copy(s),dd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dd);return c<n.near||c>n.far?null:{distance:c,point:dd.clone(),object:e}}function md(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Eu),e.getVertexAttribute(`position`,c,ed),e.getVertexAttribute(`position`,l,td);let u=pd(e,t,n,r,Eu,ed,td,ud);if(u){let t=new z;Ec.getBarycoord(ud,Eu,ed,td,t),i&&(e.getVertexAttribute(`uv`,s,ad),e.getVertexAttribute(`uv`,c,od),e.getVertexAttribute(`uv`,l,sd),u.uv=new R().addScaledVector(ad,t.x).addScaledVector(od,t.y).addScaledVector(sd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ad),e.getVertexAttribute(`uv1`,c,od),e.getVertexAttribute(`uv1`,l,sd),u.uv1=new R().addScaledVector(ad,t.x).addScaledVector(od,t.y).addScaledVector(sd,t.z)),o&&(e.getVertexAttribute(`normal`,s,nd),e.getVertexAttribute(`normal`,c,rd),e.getVertexAttribute(`normal`,l,id),u.normal=new z().addScaledVector(nd,t.x).addScaledVector(rd,t.y).addScaledVector(id,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};Ec.getNormal(Eu,ed,td,n.normal),u.face=n,u.barycoord=t}return u}var hd=class extends xo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=un,l=un,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=class extends yl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_d=new El,vd=new R(.5,.5),yd=new z,bd=class{constructor(e=new pu,t=new pu,n=new pu,r=new pu,i=new pu,a=new pu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ca,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_d.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_d.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_d)}intersectsSprite(e){return _d.center.set(0,0,0),_d.radius=.7071067811865476+vd.distanceTo(e.center),_d.applyMatrix4(e.matrixWorld),this.intersectsSphere(_d)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yd.x=r.normal.x>0?e.max.x:e.min.x,yd.y=r.normal.y>0?e.max.y:e.min.y,yd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new es,Sd=class e{constructor(){this.coordinateSystem=ca,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bd),n[e].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cd=class extends hu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wd=new es,Td=new bu,Ed=new El,ef=new z,tf=class extends nc{constructor(e=new lu,t=new Cd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ed.copy(n.boundingSphere),Ed.applyMatrix4(r),Ed.radius+=i,e.ray.intersectsSphere(Ed)===!1)return;wd.copy(r).invert(),Td.copy(e.ray).applyMatrix4(wd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ef.fromBufferAttribute(l,n),nf(ef,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ef.fromBufferAttribute(l,a),nf(ef,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nf(e,t,n,r,i,a,o){let s=Td.distanceSqToPoint(e);if(s<n){let n=new z;Td.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var rf=class extends xo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},af=class extends xo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},of=class extends xo{constructor(e,t,n=xn,r,i,a,o=un,s=un,c,l=ar,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sf=class extends of{constructor(e,t=xn,n=301,r,i,a=un,o=un,s,c=ar){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cf=class extends xo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lf=class e extends lu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sl(c,3)),this.setAttribute(`normal`,new Sl(l,3)),this.setAttribute(`uv`,new Sl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uf=class e extends lu{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Sl(o,3)),this.setAttribute(`normal`,new Sl(s,3)),this.setAttribute(`uv`,new Sl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},df=class e extends lu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sl(u,3)),this.setAttribute(`normal`,new Sl(d,3)),this.setAttribute(`uv`,new Sl(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ff=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new es;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wa(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wa(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pf=class extends ff{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mf=class extends pf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function hf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gf=new z,_f=new z,vf=new hf,yf=new hf,bf=new hf,xf=class extends ff{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(_f.subVectors(r[0],r[1]).add(r[0]),c=_f);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(gf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=gf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),yf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),bf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(vf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),yf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),bf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(vf.calc(s),yf.calc(s),bf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function wf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Tf=class extends ff{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wf(e,r.x,i.x,a.x,o.x),wf(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ef=class extends ff{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wf(e,r.x,i.x,a.x,o.x),wf(e,r.y,i.y,a.y,o.y),wf(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ep=class extends ff{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tp=class extends ff{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},np=class extends ff{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Cf(e,r.x,i.x,a.x),Cf(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rp=class extends ff{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Cf(e,r.x,i.x,a.x),Cf(e,r.y,i.y,a.y),Cf(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ip=class extends ff{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Sf(o,s.x,c.x,l.x,u.x),Sf(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},ap=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:xf,CubicBezierCurve:Tf,CubicBezierCurve3:Ef,EllipseCurve:pf,LineCurve:ep,LineCurve3:tp,QuadraticBezierCurve:np,QuadraticBezierCurve3:rp,SplineCurve:ip}),op=class extends ff{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ap[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ap[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sp=class extends op{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ep(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new np(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tf(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ip([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cp=class extends sp{constructor(e){super(e),this.uuid=Ca(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sp().fromJSON(n))}return this}};function lp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=up(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=_p(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fp(a,o,n,s,c,l,0),o}function up(e,t,n,r,i){let a;if(i===mm(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=dm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=dm(i/r|0,e[i],e[i+1],a);return a&&rm(a,a.next)&&(fm(a),a=a.next),a}function dp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rm(n,n.next)||nm(n.prev,n,n.next)===0)){if(fm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Sp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mp(e,r,i,a):pp(e))t.push(c.i,e.i,l.i),fm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hp(dp(e),t),fp(e,t,n,r,i,a,2)):o===2&&gp(e,t,n,r,i,a):fp(dp(e),t,n,r,i,a,1);break}}}function pp(e){let t=e.prev,n=e,r=e.next;if(nm(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&em(i,s,a,c,o,l,m.x,m.y)&&nm(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mp(e,t,n,r){let i=e.prev,a=e,o=e.next;if(nm(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wp(p,m,t,n,r),v=wp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&em(s,u,c,d,l,f,y.x,y.y)&&nm(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&em(s,u,c,d,l,f,b.x,b.y)&&nm(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&em(s,u,c,d,l,f,y.x,y.y)&&nm(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&em(s,u,c,d,l,f,b.x,b.y)&&nm(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rm(r,i)&&im(r,n,n.next,i)&&cm(r,i)&&cm(i,r)&&(t.push(r.i,n.i,i.i),fm(n),fm(n.next),n=e=i),n=n.next}while(n!==e);return dp(n)}function gp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tm(o,e)){let s=um(o,e);o=dp(o,o.next),s=dp(s,s.next),fp(o,t,n,r,i,a,0),fp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _p(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=up(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Tp(o))}i.sort(vp);for(let e=0;e<i.length;e++)n=yp(i[e],n);return n}function vp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yp(e,t){let n=bp(e,t);if(!n)return t;let r=um(n,e);return dp(r,r.next),dp(n,n.next)}function bp(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rm(e,n))return n;do{if(rm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ep(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xp(e,t){return nm(e.prev,e,t.prev)<0&&nm(t.next,e,e.next)<0}function Sp(e,t,n,r){let i=e;do i.z===0&&(i.z=wp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Cp(i)}function Cp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Tp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ep(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function em(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ep(e,t,n,r,i,a,o,s)}function tm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sm(e,t)&&(cm(e,t)&&cm(t,e)&&lm(e,t)&&(nm(e.prev,e,t.prev)||nm(e,t.prev,t))||rm(e,t)&&nm(e.prev,e,e.next)>0&&nm(t.prev,t,t.next)>0)}function nm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rm(e,t){return e.x===t.x&&e.y===t.y}function im(e,t,n,r){let i=om(nm(e,t,n)),a=om(nm(e,t,r)),o=om(nm(n,r,e)),s=om(nm(n,r,t));return!!(i!==a&&o!==s||i===0&&am(e,n,t)||a===0&&am(e,r,t)||o===0&&am(n,e,r)||s===0&&am(n,t,r))}function am(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function om(e){return e>0?1:e<0?-1:0}function sm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&im(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function cm(e,t){return nm(e.prev,e,e.next)<0?nm(e,t,e.next)>=0&&nm(e,e.prev,t)>=0:nm(e,t,e.prev)<0||nm(e,e.next,t)<0}function lm(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function um(e,t){let n=pm(e.i,e.x,e.y),r=pm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function dm(e,t,n,r){let i=pm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var hm=class{static triangulate(e,t,n=2){return lp(e,t,n)}},gm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_m(e),vm(n,e);let a=e.length;t.forEach(_m);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vm(n,t[e]);let o=hm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _m(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ym=class e extends lu{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wa(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Sl(a,3)),this.setAttribute(`uv`,new Sl(o,2)),this.setAttribute(`normal`,new Sl(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},bm=class e extends lu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sl(p,3)),this.setAttribute(`normal`,new Sl(m,3)),this.setAttribute(`uv`,new Sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=class e extends lu{constructor(e=new cp([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Sl(r,3)),this.setAttribute(`normal`,new Sl(i,3)),this.setAttribute(`uv`,new Sl(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;gm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];gm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=gm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sm(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Sm(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Cm=class e extends lu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sl(p,3)),this.setAttribute(`normal`,new Sl(m,3)),this.setAttribute(`uv`,new Sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wm=class e extends lu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sl(c,3)),this.setAttribute(`normal`,new Sl(l,3)),this.setAttribute(`uv`,new Sl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Tm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(eh(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(eh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Em(e){let t={};for(let n=0;n<e.length;n++){let r=Tm(e[n]);for(let e in r)t[e]=r[e]}return t}function eh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function th(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:uo.workingColorSpace}var rh={clone:Tm,merge:Em},ih=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oh=class extends hu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ih,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tm(e.uniforms),this.uniformsGroups=th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new So().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new es().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sh=class extends oh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ch=class extends hu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lh=class extends hu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ta,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends hu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ph=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},mh=class extends ph{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ti,endingEnd:Ti}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ei:i=e,o=2*t-n;break;case ea:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ei:a=e,s=2*n-t;break;case ea:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hh=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gh=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_h=class extends ph{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bh(n,t,g,y,r);i[p]=vh(x,o,_,b,m)}return i}};function vh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dh(t,this.TimeBufferType),this.values=dh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dh(e.times,Array),values:dh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fh(e.settings)&&(n.settings={inTangents:dh(e.settings.inTangents,Array),outTangents:dh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _h(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xi:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case Ci:t=this.InterpolantFactoryMethodSmooth;break;case wi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xi;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return Ci;case this.InterpolantFactoryMethodBezier:return wi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fh(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fh(this.settings)&&(Ch(this.settings.inTangents,e),Ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ua(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ci,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ch(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xh.prototype.ValueTypeName=``,xh.prototype.TimeBufferType=Float32Array,xh.prototype.ValueBufferType=Float32Array,xh.prototype.DefaultInterpolation=Si;var wh=class extends xh{constructor(e,t,n){super(e,t,n)}};wh.prototype.ValueTypeName=`bool`,wh.prototype.ValueBufferType=Array,wh.prototype.DefaultInterpolation=xi,wh.prototype.InterpolantFactoryMethodLinear=void 0,wh.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}};Th.prototype.ValueTypeName=`color`;var Eh=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}};Eh.prototype.ValueTypeName=`number`;var eg=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)io.slerpFlat(i,0,a,c-o,a,c,s);return i}},tg=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new eg(this.times,this.values,this.getValueSize(),e)}};tg.prototype.ValueTypeName=`quaternion`,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends xh{constructor(e,t,n){super(e,t,n)}};ng.prototype.ValueTypeName=`string`,ng.prototype.ValueBufferType=Array,ng.prototype.DefaultInterpolation=xi,ng.prototype.InterpolantFactoryMethodLinear=void 0,ng.prototype.InterpolantFactoryMethodSmooth=void 0;var rg=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`vector`;var ig=class extends nc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ag=class extends ig{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},og=new es,sg=new z,cg=new z,lg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new es,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bd,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new So(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(sg),cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){og.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(og,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(og)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ug=new z,dg=new io,fg=new z,pg=class extends nc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new es,this.projectionMatrix=new es,this.projectionMatrixInverse=new es,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ug,dg,fg),fg.x===1&&fg.y===1&&fg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ug,dg,fg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ug,dg,fg),fg.x===1&&fg.y===1&&fg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ug,dg,fg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mg=new z,hg=new R,gg=new R,_g=class extends pg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mg.x,mg.y).multiplyScalar(-e/mg.z),mg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mg.x,mg.y).multiplyScalar(-e/mg.z)}getViewSize(e,t){return this.getViewBounds(e,hg,gg),t.subVectors(gg,hg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vg=class extends lg{constructor(){super(new _g(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Sa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yg=class extends ig{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.target=new nc,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bg=class extends lg{constructor(){super(new _g(90,1,.5,500)),this.isPointLightShadow=!0}},xg=class extends ig{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sg=class extends pg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cg=class extends lg{constructor(){super(new Sg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wg=class extends ig{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.target=new nc,this.shadow=new Cg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tg=class extends ig{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Eg=class extends lu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},e_=-90,t_=1,n_=class extends nc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _g(e_,t_,e,t);r.layers=this.layers,this.add(r);let i=new _g(e_,t_,e,t);i.layers=this.layers,this.add(i);let a=new _g(e_,t_,e,t);a.layers=this.layers,this.add(a);let o=new _g(e_,t_,e,t);o.layers=this.layers,this.add(o);let s=new _g(e_,t_,e,t);s.layers=this.layers,this.add(s);let c=new _g(e_,t_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},r_=class extends _g{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},i_=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=a_.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function a_(){this._document.hidden===!1&&this.reset()}var o_=RegExp(`[\\[\\]\\.:\\/]`,`g`),s_=`[^\\[\\]\\.:\\/]`,c_=`((?:WC+[\\/:])*)`.replace(`WC`,s_),l_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,s_),u_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,s_),d_=RegExp(`^`+c_+`([^\\[\\]:\\/]+)?`+l_+u_+`$`),f_=[`material`,`materials`,`bones`,`map`],p_=[`__proto__`,`constructor`,`prototype`],m_=class{constructor(e,t,n){let r=n||h_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},h_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(o_,``)}static parseTrackName(e){let t=d_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);f_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(p_.includes(r)||p_.includes(n.objectIndex)||p_.includes(i)||p_.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};h_.Composite=m_,h_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},h_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},h_.prototype.GetterByBindingType=[h_.prototype._getValue_direct,h_.prototype._getValue_array,h_.prototype._getValue_arrayElement,h_.prototype._getValue_toArray],h_.prototype.SetterByBindingTypeAndVersioning=[[h_.prototype._setValue_direct,h_.prototype._setValue_direct_setNeedsUpdate,h_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_array,h_.prototype._setValue_array_setNeedsUpdate,h_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_arrayElement,h_.prototype._setValue_arrayElement_setNeedsUpdate,h_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_fromArray,h_.prototype._setValue_fromArray_setNeedsUpdate,h_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function g_(e,t,n,r){let i=__(r);switch(n){case nr:return e*t;case sr:case cr:return e*t/i.components*i.byteLength;case lr:case ur:return e*t*2/i.components*i.byteLength;case rr:return e*t*3/i.components*i.byteLength;case ir:case dr:return e*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mr:case hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _r:case yr:return Math.max(e,16)*Math.max(t,8)/4;case gr:case vr:return Math.max(e,8)*Math.max(t,8)/2;case br:case xr:case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sr:case Tr:case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ti:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ni:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ii:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ai:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case si:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case li:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ui:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case di:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mi:case hi:case gi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _i:case vi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yi:case bi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function __(e){switch(e){case gn:case _n:return{byteLength:1,components:1};case yn:case vn:case Cn:return{byteLength:2,components:1};case wn:case Tn:return{byteLength:2,components:4};case xn:case bn:case Sn:return{byteLength:4,components:1};case er:case tr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function v_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function y_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var b_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},x_=class extends wo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new lf(5,5,5),i=new oh({name:`CubemapFromEquirect`,uniforms:Tm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pn),new n_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},S_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new n_(1,10,null),this._boxMesh=new fd(new lf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=E_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function C_(e,t,n){return new x_(e,{minFilter:hn,generateMipmaps:t,type:Cn,colorSpace:ra,depthBuffer:n})}function w_(e,t,n){return new oh({name:e,uniforms:t,vertexShader:b_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function T_(e){return w_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function E_(e){return w_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e1=256,t1=256,n1=512,r1=class{constructor(e){this._cubeMapGenerator=new S_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(eo(6/i),16),e1),o=Math.min(2*a,t1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=C_(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(n),t1),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=C_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i1(){return w_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},a1={basic:{uniforms:Em([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:b_.meshbasic_vert,fragmentShader:b_.meshbasic_frag},lambert:{uniforms:Em([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:b_.meshlambert_vert,fragmentShader:b_.meshlambert_frag},phong:{uniforms:Em([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:b_.meshphong_vert,fragmentShader:b_.meshphong_frag},standard:{uniforms:Em([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:b_.meshphysical_vert,fragmentShader:b_.meshphysical_frag},toon:{uniforms:Em([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:b_.meshtoon_vert,fragmentShader:b_.meshtoon_frag},matcap:{uniforms:Em([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:b_.meshmatcap_vert,fragmentShader:b_.meshmatcap_frag},points:{uniforms:Em([H.points,H.fog]),vertexShader:b_.points_vert,fragmentShader:b_.points_frag},dashed:{uniforms:Em([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:b_.linedashed_vert,fragmentShader:b_.linedashed_frag},depth:{uniforms:Em([H.common,H.displacementmap]),vertexShader:b_.depth_vert,fragmentShader:b_.depth_frag},normal:{uniforms:Em([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:b_.meshnormal_vert,fragmentShader:b_.meshnormal_frag},sprite:{uniforms:Em([H.sprite,H.fog]),vertexShader:b_.sprite_vert,fragmentShader:b_.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:b_.background_vert,fragmentShader:b_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:b_.backgroundCube_vert,fragmentShader:b_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:b_.cube_vert,fragmentShader:b_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:b_.equirect_vert,fragmentShader:b_.equirect_frag},distance:{uniforms:Em([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:b_.distance_vert,fragmentShader:b_.distance_frag},shadow:{uniforms:Em([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:b_.shadow_vert,fragmentShader:b_.shadow_frag}};a1.physical={uniforms:Em([a1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:b_.meshphysical_vert,fragmentShader:b_.meshphysical_frag};var o1={r:0,b:0,g:0},s1=new es,c1=new B;c1.set(-1,0,0,0,1,0,0,0,1);function l1(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(o1,nh(e)),n.buffers.color.setClear(o1.r,o1.g,o1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new fd(new lf(1,1,1),new oh({name:`BackgroundCubeMaterial`,uniforms:Tm(a1.backgroundCube.uniforms),vertexShader:a1.backgroundCube.vertexShader,fragmentShader:a1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c1),l.material.toneMapped=uo.getTransfer(i.colorSpace)!==aa,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fd(new bm(2,2),new oh({name:`BackgroundMaterial`,uniforms:Tm(a1.background.uniforms),vertexShader:a1.background.vertexShader,fragmentShader:a1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=uo.getTransfer(i.colorSpace)!==aa,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function d1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pu,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m1=256,h1=3,g1=20,_1=256,v1=16,y1=3,b1=new z,x1=new V,S1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new S_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=b1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(x1));let h=new n_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m1,eo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?m1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=C_(e,!1,!1),n=Math.log2(e)-h1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=C_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=w1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/v1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-y1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function C1(){return w_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w1(){return w_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T1(){return w_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function E1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new x_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new S1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new S1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function e0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ga(`WebGLRenderer: `+e+` extension not supported.`),t}}}function t0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xl:bl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function n0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function r0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function i0(e,t,n){let r=new WeakMap,i=new So;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new To(h,p,m,u);g.type=Sn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function a0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var o0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function s0(e,t,n,r,i,a){let o=new wo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lu;u.setAttribute(`position`,new Sl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sl([0,2,0,0,2,0],2));let d=new sh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fd(u,d),p=new Sg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wo(t,n,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new wo(t,n,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new of(t,n),a===!0&&(l.format=or,l.type=En)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},uo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=o0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var c0=new xo,l0=new of(1,1),u0=new sf(1),d0=new To,f0=new Eo,p0=new rf,m0=[],h0=[],g0=new Float32Array(16),_0=new Float32Array(9),v0=new Float32Array(4);function y0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=m0[i];if(a===void 0&&(a=new Float32Array(i),m0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function b0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function x0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function S0(e,t){let n=h0[t];n===void 0&&(n=new Int32Array(t),h0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function C0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function w0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b0(n,t))return;e.uniform2fv(this.addr,t),x0(n,t)}}function T0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(b0(n,t))return;e.uniform3fv(this.addr,t),x0(n,t)}}function E0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b0(n,t))return;e.uniform4fv(this.addr,t),x0(n,t)}}function ev(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),x0(n,t)}else{if(b0(n,r))return;v0.set(r),e.uniformMatrix2fv(this.addr,!1,v0),x0(n,r)}}function tv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),x0(n,t)}else{if(b0(n,r))return;_0.set(r),e.uniformMatrix3fv(this.addr,!1,_0),x0(n,r)}}function nv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),x0(n,t)}else{if(b0(n,r))return;g0.set(r),e.uniformMatrix4fv(this.addr,!1,g0),x0(n,r)}}function rv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b0(n,t))return;e.uniform2iv(this.addr,t),x0(n,t)}}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b0(n,t))return;e.uniform3iv(this.addr,t),x0(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b0(n,t))return;e.uniform4iv(this.addr,t),x0(n,t)}}function sv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b0(n,t))return;e.uniform2uiv(this.addr,t),x0(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b0(n,t))return;e.uniform3uiv(this.addr,t),x0(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b0(n,t))return;e.uniform4uiv(this.addr,t),x0(n,t)}}function dv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dv(l0):c0,n.setTexture2D(t||a,i)}function pv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||f0,i)}function mv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dv(u0):p0,n.setTextureCube(t||a,i)}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||d0,i)}function gv(e){switch(e){case 5126:return C0;case 35664:return w0;case 35665:return T0;case 35666:return E0;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return rv;case 35667:case 35671:return iv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return sv;case 36294:return cv;case 36295:return lv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return hv}}function _v(e,t){e.uniform1fv(this.addr,t)}function vv(e,t){let n=y0(t,this.size,2);e.uniform2fv(this.addr,n)}function yv(e,t){let n=y0(t,this.size,3);e.uniform3fv(this.addr,n)}function bv(e,t){let n=y0(t,this.size,4);e.uniform4fv(this.addr,n)}function xv(e,t){let n=y0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sv(e,t){let n=y0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cv(e,t){let n=y0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wv(e,t){e.uniform1iv(this.addr,t)}function Tv(e,t){e.uniform2iv(this.addr,t)}function Ev(e,t){e.uniform3iv(this.addr,t)}function ey(e,t){e.uniform4iv(this.addr,t)}function ty(e,t){e.uniform1uiv(this.addr,t)}function ny(e,t){e.uniform2uiv(this.addr,t)}function ry(e,t){e.uniform3uiv(this.addr,t)}function iy(e,t){e.uniform4uiv(this.addr,t)}function ay(e,t,n){let r=this.cache,i=t.length,a=S0(n,i),o;b0(r,a)||(e.uniform1iv(this.addr,a),x0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dv(l0):c0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function oy(e,t,n){let r=this.cache,i=t.length,a=S0(n,i);b0(r,a)||(e.uniform1iv(this.addr,a),x0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||f0,a[e])}function sy(e,t,n){let r=this.cache,i=t.length,a=S0(n,i),o;b0(r,a)||(e.uniform1iv(this.addr,a),x0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dv(u0):p0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cy(e,t,n){let r=this.cache,i=t.length,a=S0(n,i);b0(r,a)||(e.uniform1iv(this.addr,a),x0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||d0,a[e])}function ly(e){switch(e){case 5126:return _v;case 35664:return vv;case 35665:return yv;case 35666:return bv;case 35674:return xv;case 35675:return Sv;case 35676:return Cv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return ry;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return cy}}var uy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},dy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},fy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},py=/(\w+)(\])?(\[|\.)?/g;function my(e,t){e.seq.push(t),e.map[t.id]=t}function hy(e,t,n){let r=e.name,i=r.length;for(py.lastIndex=0;;){let a=py.exec(r),o=py.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){my(n,l===void 0?new uy(s,e,t):new dy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fy(s),my(n,e)),n=e}}}var gy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _y(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vy=37297,yy=0;function by(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xy=new B;function Sy(e){uo._getMatrix(xy,uo.workingColorSpace,e);let t=`mat3( ${xy.elements.map(e=>e.toFixed(4))} )`;switch(uo.getTransfer(e)){case ia:return[t,`LinearTransferOETF`];case aa:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+by(e.getShaderSource(t),r)}return i}var wy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Ty=new z;function Ey(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t2(e){return e!==``}function n2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function a2(e){return e.replace(i2,o2)}function o2(e,t){let n=b_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a2(n)}var s2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c2(e){return e.replace(s2,l2)}function l2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var d2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f2={302:`ENVMAP_MODE_REFRACTION`},p2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t2).join(`
`),p=Ey(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t2).join(`
`)).length>0&&(g+=`
`)):(h=[u2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t2).join(`
`),g=[u2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:b_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wy[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,b_.colorspace_pars_fragment,function(e,t){let n=Sy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(uo.getLuminanceCoefficients(Ty),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ty.x.toFixed(4)}, ${Ty.y.toFixed(4)}, ${Ty.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t2).join(`
`)),o=a2(o),o=n2(o,n),o=r2(o,n),s=a2(s),s=n2(s,n),s=r2(s,n),o=c2(o),s=c2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_y(i,i.VERTEX_SHADER,v),x=_y(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cy(i,b,`vertex`),n=Cy(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gy(i,m),w=e2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h2=0,g2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _2(e),t.set(e,n)),n}},_2=class{constructor(e){this.id=h2++,this.code=e,this.usedTimes=0}};function v2(e,t,n,r,i,a){let o=new ds,s=new g2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=a1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,nt=!!i.specularMap,F=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=xe&&!!i.transmissionMap,at=xe&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:uo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ft.length-1:null,envMapSize:ae?ft[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:nt,specularColorMap:F,specularIntensityMap:rt,transmission:xe,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:F&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&uo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&uo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a1[t];n=rh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b2),r.length>1&&r.sort(t||x2),i.length>1&&i.sort(t||x2)}}}function C2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S2,e.set(t,[i])):n>=r.length?(i=new S2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function T2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E2=0;function e4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t4(e){let t=new w2,n=T2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new es,o=new es;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n4(e){let t=new t4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n4(e),t.set(n,[a])):r>=i.length?(a=new n4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o4=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],s4=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],c4=new es,l4=new z,u4=new z;function d4(e,t,n){let r=new bd,i=new R,a=new R,o=new So,s=new lh,c=new uh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new oh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:i4,fragmentShader:a4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lu;m.setAttribute(`position`,new yl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new fd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wo(i.x,i.y,{format:lr,type:Cn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new of(i.x,i.y,Sn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ar,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un}else l.isPointLight?(d.map=new x_(i.x),d.map.depthTexture=new sf(i.x,xn)):(d.map=new wo(i.x,i.y),d.map.depthTexture=new of(i.x,i.y,xn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ar,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pn,d.map.depthTexture.magFilter=pn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l4.setFromMatrixPosition(l.matrixWorld),e.position.copy(l4),u4.copy(e.position),u4.add(o4[t]),e.up.copy(s4[t]),e.lookAt(u4),e.updateMatrixWorld(),n.makeTranslation(-l4.x,-l4.y,-l4.z),c4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wo(i.x,i.y,{format:lr,type:Cn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f4(e,t){let n=new function(){let t=!1,n=new So,r=null,i=new So(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=va[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new So().fromArray(ne),ae=new So().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):da(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ia:uo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[sn]:e.REPEAT,[cn]:e.CLAMP_TO_EDGE,[ln]:e.MIRRORED_REPEAT},oe={[un]:e.NEAREST,[dn]:e.NEAREST_MIPMAP_NEAREST,[fn]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[mn]:e.LINEAR_MIPMAP_NEAREST,[hn]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ga(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=un,s=s!==1003&&s!==1006&&a.mipmaps.length>0?dn:un),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=uo.getPrimaries(uo.workingColorSpace),r=o.colorSpace===``?null:uo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===or,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=g_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=g_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=uo.getPrimaries(uo.workingColorSpace),r=o.colorSpace===``?null:uo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===or,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(uo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m4(e,t){return{convert:function(n,r=``){let i,a=uo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oh({vertexShader:h4,fragmentShader:g4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fd(new bm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v4=class extends ya{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=null,T=new _g;T.viewport=new So;let E=new _g;E.viewport=new So;let D=[T,E],O=new r_,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?or:ar,a=_.stencil?En:xn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wo(d.textureWidth,d.textureHeight,{format:ir,type:gn,depthTexture:new of(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wo(f.framebufferWidth,f.framebufferHeight,{format:ir,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new v_;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _g,o.layers.enable(n),o.viewport=new So,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},y4=new es,b4=new B;b4.set(-1,0,0,0,1,0,0,0,1);function x4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w4=null;function T4(){return w4===null&&(w4=new hd(C4,16,16,lr,Cn),w4.name=`DFG_LUT`,w4.minFilter=pn,w4.magFilter=pn,w4.wrapS=cn,w4.wrapT=cn,w4.generateMipmaps=!1,w4.needsUpdate=!0),w4}var E4=class{constructor(e={}){let{canvas:t=fa(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([dr,ur,cr]),g=new Set([gn,xn,yn,En,wn,Tn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=na;let j=0,ee=0,M=null,te=-1,ne=null,re=new So,ie=new So,ae=null,oe=new V(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new So(0,0,ce,le),me=new So(0,0,ce,le),he=!1,ge=new bd,_e=new Sd,ve=!1,ye=!1,be=new es,xe=new z,Se=new So,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,nt,F,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Ct,!1),t.addEventListener(`webglcontextrestored`,wt,!1),t.addEventListener(`webglcontextcreationerror`,Tt,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Tt,!1),L(`WebGLRenderer: `+e.message),e}function xt(){et=new e0(N),et.init(),vt=new m4(N,et),tt=new f1(N,et,e,vt),P=new f4(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),nt=new r0(N),F=new y2,rt=new p4(N,et,P,F,tt,vt,nt),it=new E1(T),at=new y_(N),yt=new u1(N,at),ot=new t0(N,at,nt,yt),st=new a0(N,ot,at,yt,nt),ht=new i0(N,tt,rt),ft=new p1(F),ct=new v2(T,it,et,tt,yt,ft),lt=new x4(T,F),ut=new C2,dt=new r4(et),mt=new l1(T,it,P,st,p,s),pt=new d4(T,st,tt),bt=new S4(N,nt,tt,P),gt=new d1(N,et,nt),_t=new n0(N,et,nt),nt.programs=ct.programs,T.capabilities=tt,T.extensions=et,T.properties=F,T.renderLists=ut,T.shadowMap=pt,T.state=P,T.info=nt}m!==1009&&(w=new s0(m,t.width,t.height,o,r,i));let St=new v4(T,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){St.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Tt,!1),w!==null&&w.dispose(),mt.dispose(),ut.dispose(),dt.dispose(),rt.dispose(),F.dispose(),it.dispose(),st.dispose(),ot.dispose(),yt.dispose(),bt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,nn),St.removeEventListener(`sessionend`,rn),an.stop()};function Ct(e){e.preventDefault(),ma(`WebGLRenderer: Context Lost.`),E=!0}function wt(){ma(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;xt(),nt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function Tt(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Et(e){let t=e.target;t.removeEventListener(`dispose`,Et),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ct.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=vn(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=at.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function en(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,fn(e,t,r),e.side=0,e.needsUpdate=!0,fn(e,t,r),e.side=2):fn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=dt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ft.init(this.clippingPlanes,ye))===!0&&ft.setGlobalState(this.clippingPlanes,t),D!==null&&pt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];en(o,n,t,e),r.add(o)}else en(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tn=null;function nn(){an.stop()}function rn(){an.start()}let an=new v_;an.setAnimationLoop(function(e){tn&&tn(e)}),typeof self<`u`&&an.setContext(self),this.setAnimationLoop=function(e){tn=e,St.setAnimationLoop(e),e===null?an.stop():an.start()},St.addEventListener(`sessionstart`,nn),St.addEventListener(`sessionend`,rn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=dt.get(e,C.length),x.init(t),x.state.textureUnits=rt.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,ca,t.reversedDepth),ye=this.localClippingEnabled,ve=ft.init(this.clippingPlanes,ye),b=ut.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&on(e,t,-1/0,T.sortObjects)}on(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&mt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ft.beginShadows();let i=x.state.shadowsArray;if(pt.render(i,e,t),ve===!0&&ft.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)cn(n,r,e,i[t]);we&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];sn(b,e,n,n.viewport)}}else r.length>0&&cn(n,r,e,t),we&&mt.render(e),sn(b,e,t)}M!==null&&ee===0&&(rt.updateMultisampleRenderTarget(M),rt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),yt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],rt.setTextureUnits(x.state.textureUnits),ve===!0&&ft.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function on(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=st.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)on(i[e],t,n,r)}function sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ft.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&ln(i,t,n),a.length>0&&ln(a,t,n),o.length>0&&ln(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wo(1,1,{generateMipmaps:!0,type:e?Cn:gn,minFilter:hn,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:uo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&mt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ft.setGlobalState(T.clippingPlanes,r),ln(e,n,r),rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,un(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ln(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&un(o,t,n,s,l,c)}}function un(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function fn(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Et),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _n(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),_n(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=fn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _n(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:uo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ft.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?pn(r,t,i,s,h):fn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,rt),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,rt),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,rt),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,rt)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,rt),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,rt),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,rt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ht.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=T4()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&bn(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}gy.upload(N,mn(v),j,rt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gy.upload(N,mn(v),j,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,w),bt.bind(n,w)}}return w}function bn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&rt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Sn(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,vt.convert(c),vt.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,vt.convert(u),vt.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _a(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=uo._getDrawingBufferColorSpace(e),t.unpackColorSpace=uo._getUnpackColorSpace()}},e3={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},t3=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},n3=new Sg(-1,1,1,-1,0,1),r3=new class extends lu{constructor(){super(),this.setAttribute(`position`,new Sl([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Sl([0,2,0,0,2,0],2))}},i3=class{constructor(e){this._mesh=new fd(r3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},a3=class extends t3{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof oh?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rh.clone(e.uniforms),this.material=new oh({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new i3(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},o3=class extends t3{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},s3=class extends t3{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},c3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new wo(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new a3(e3),this.copyPass.material.blending=0,this.timer=new i_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}o3!==void 0&&(r instanceof o3?n=!0:r instanceof s3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},l3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},u3=class extends t3{constructor(){super(),this.isOutputPass=!0,this.uniforms=rh.clone(l3.uniforms),this.material=new sh({name:l3.name,uniforms:this.uniforms,vertexShader:l3.vertexShader,fragmentShader:l3.fragmentShader}),this._fsQuad=new i3(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},uo.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},d3=class extends t3{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},f3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},p3=class e extends t3{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wo(i,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new wo(i,a,{type:Cn,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new wo(i,a,{type:Cn,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=f3;this.highPassUniforms=rh.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oh({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rh.clone(e3.uniforms),this.blendMaterial=new oh({uniforms:this.copyUniforms,vertexShader:e3.vertexShader,fragmentShader:e3.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new xu,this._fsQuad=new i3(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new oh({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new oh({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};p3.BlurDirectionX=new R(1,0),p3.BlurDirectionY=new R(0,1);var m3={pan:[0,1,1.15],panRadius:.3,guest:[0,0,-.85],lastStool:[1.75,0,-.85],ownPlate:[1.75,1.05,-.05],shopfrontZ:-2.6},h3=`
float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x), mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x), mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) { return noise(p) * 0.65 + noise(p * 2.3 + 7.1) * 0.35; }
`,g3=`
uniform mat4 uBones[8];
attribute vec2 aBone;
vec3 bend(vec3 p) {
  vec4 q = vec4(p, 1.0);
  return mix((uBones[0] * q).xyz, (uBones[int(aBone.x + 0.5)] * q).xyz, aBone.y);
}
vec3 bendDir(vec3 d) {
  return mix(mat3(uBones[0]) * d, mat3(uBones[int(aBone.x + 0.5)]) * d, aBone.y);
}
`,_3=new So;function v3(e){return e.getCurrentViewport(_3).w}var y3=(e,t,n=0)=>Math.sqrt(e*e+t*t+n*n),b3=new V;function U(e,t=0,n=0){return b3.set(e),{r:b3.r,g:b3.g,b:b3.b,glow:t,paint:n}}function W(e=[0,0,0],t=[0,0,0],n=1){let r=typeof n==`number`?new z(n,n,n):new z(...n);return new es().compose(new z(...e),new io().setFromEuler(new us(...t)),r)}var x3=class{lumps=[];layers=[{lumps:this.lumps}];bone=0;layer(e){return this.lumps=[],this.layers.push({lumps:this.lumps,cell:e}),this}open(e,t,n){let r=this.lumps,i=1;for(let r=3;r<=8;r+=5){let a=n*r,o=a;for(let{lumps:n}of this.layers)this.lumps=n,o=Math.min(o,this.distance(e.x+t.x*a,e.y+t.y*a,e.z+t.z*a,a));i-=.42*(1-o/a)}return this.lumps=r,Math.max(.15,i)}push(e,t,n,r,i){return this.lumps.push({dist:e,cx:t[0],cy:t[1],cz:t[2],reach:n,k:i.k??.02,cut:i.cut??!1,ink:r,bone:this.bone}),this}local(e,t,n){let[r,i,a]=e;if(!t)return(e,t,o)=>n(e-r,t-i,o-a);let[o,s,c,,l,u,d,,f,p,m]=new es().makeRotationFromEuler(new us(...t)).transpose().elements;return(e,t,h)=>{let g=e-r,_=t-i,v=h-a;return n(o*g+l*_+f*v,s*g+u*_+p*v,c*g+d*_+m*v)}}ball(e,t,n,r={}){let[i,a,o]=typeof t==`number`?[t,t,t]:t,s=Math.min(i,a,o),c=i===a&&a===o?(e,t,n)=>y3(e,t,n)-i:(e,t,n)=>{let r=y3(e/i,t/a,n/o),c=y3(e/(i*i),t/(a*a),n/(o*o));return c<1e-6?-s:r*(r-1)/c};return this.push(this.local(e,r.turn,c),e,Math.max(i,a,o),n,r)}limb(e,t,n,r,i,a={}){let[o,s,c]=e,l=t[0]-o,u=t[1]-s,d=t[2]-c,f=l*l+u*u+d*d||1e-9,p=(e,t,i)=>{let a=e-o,p=t-s,m=i-c,h=Math.max(0,Math.min(1,(a*l+p*u+m*d)/f));return y3(a-l*h,p-u*h,m-d*h)-(n+(r-n)*h)},m=[o+l/2,s+u/2,c+d/2];return this.push(p,m,Math.sqrt(f)/2+Math.max(n,r),i,a)}path(e,t,n,r={}){for(let i=1;i<e.length;i++)this.limb(e[i-1],e[i],t[i-1],t[i],n,i===1?r:{...r,k:Math.max(r.k??0,.012)});return this}slab(e,t,n,r,i={}){let[a,o,s]=[t[0]-n,t[1]-n,t[2]-n];return this.push(this.local(e,i.turn,(e,t,r)=>{let i=Math.abs(e)-a,c=Math.abs(t)-o,l=Math.abs(r)-s;return y3(Math.max(i,0),Math.max(c,0),Math.max(l,0))+Math.min(Math.max(i,c,l),0)-n}),e,y3(t[0],t[1],t[2]),r,i)}drum(e,t,n,r,i,a,o={}){let[s,c]=o.wide??[1,1],l=Math.min(s,c);return this.push(this.local(e,o.turn,(e,a,o)=>{let u=Math.max(0,Math.min(1,(a+r)/(2*r))),d=(y3(e/s,o/c)-(t+(n-t)*u))*l+i,f=Math.abs(a)-r+i;return y3(Math.max(d,0),Math.max(f,0))+Math.min(Math.max(d,f),0)-i}),e,y3(Math.max(t,n)*Math.max(s,c),r),a,o)}ring(e,t,n,r,i={}){return this.push(this.local(e,i.turn,(e,r,i)=>y3(y3(e,i)-t,r)-n),e,t+n,r,i)}distance(e,t,n,r=1e3){let i=r;for(let r of this.lumps){let a=y3(e-r.cx,t-r.cy,n-r.cz)-r.reach;if(r.cut){if(a>r.k+Math.max(0,-i))continue;let o=-r.dist(e,t,n),s=r.k>0?Math.max(0,Math.min(1,.5+.5*(o-i)/r.k)):+(o>i);i=i+(o-i)*s+r.k*s*(1-s);continue}if(a>i+r.k)continue;let o=r.dist(e,t,n),s=r.k>0?Math.max(0,Math.min(1,.5+.5*(i-o)/r.k)):+(o<i);i=i+(o-i)*s-r.k*s*(1-s)}return i}sample(e,t,n,r,i){let a=1e3;i.bone=0,i.weight=0;for(let o of this.lumps){if(y3(e-o.cx,t-o.cy,n-o.cz)-o.reach>Math.abs(a)+o.k+r*2)continue;let s=o.cut?-o.dist(e,t,n):o.dist(e,t,n),c=o.cut?s-a:a-s,l=o.k>0?Math.max(0,Math.min(1,.5+.5*c/o.k)):+(c>0);a=a+(s-a)*l+(o.cut?1:-1)*o.k*l*(1-l);let u=Math.max(0,Math.min(1,.5+c/Math.max(o.k*.5,r*1.3)));i.r+=(o.ink.r-i.r)*u,i.g+=(o.ink.g-i.g)*u,i.b+=(o.ink.b-i.b)*u,i.glow+=(o.ink.glow-i.glow)*u,i.paint+=(o.ink.paint-i.paint)*u,o.bone!==0&&l>.01?(o.bone!==i.bone&&(i.weight=0),i.bone=o.bone,i.weight+=(1-i.weight)*l):o.bone===0&&(i.weight*=1-l)}}},S3=class{pos=[];nor=[];col=[];ink=[];bon=[];idx=[];sculpt(e,t,n){let r=new x3;t(r);for(let t of r.layers)r.lumps=t.lumps,t.lumps.length>0&&this.skin(r,t.cell??e,n);return this}add(e,t,n=W(),r=0,i=1){let a=this.pos.length/3,o=e.applyMatrix4(n),s=o.getAttribute(`position`),c=o.getAttribute(`normal`);for(let e=0;e<s.count;e++)this.pos.push(s.getX(e),s.getY(e),s.getZ(e)),this.nor.push(c.getX(e),c.getY(e),c.getZ(e)),this.col.push(t.r,t.g,t.b),this.ink.push(t.glow,t.paint,i),this.bon.push(r,r===0?0:1);let l=n.determinant()<0,u=o.getIndex(),d=u?u.count:s.count;for(let e=0;e<d;e+=3){let t=u?u.getX(e):e,n=u?u.getX(e+1):e+1,r=u?u.getX(e+2):e+2;this.idx.push(a+t,a+(l?r:n),a+(l?n:r))}return this}skin(e,t,n){let r=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9];for(let t of e.lumps)t.cut||[t.cx,t.cy,t.cz].forEach((e,n)=>{r[n]=Math.min(r[n],e-t.reach),i[n]=Math.max(i[n],e+t.reach)});let[a,o,s]=r.map(e=>e-t*2),[c,l,u]=i.map((e,n)=>Math.ceil((e-r[n]+t*4)/t/4)),d=c*4+1,f=l*4+1,p=u*4+1,m=new Float32Array(d*f*p).fill(1e3),h=[],g=[],_=e.lumps,v=t*4*.87,y=v*1.6;for(let n=0;n<u;n++)for(let r=0;r<l;r++)for(let i=0;i<c;i++){let c=a+(i+.5)*4*t,l=o+(r+.5)*4*t,u=s+(n+.5)*4*t;Math.abs(e.distance(c,l,u))>=y||(h.push(i,r,n),g.push(_.filter(e=>y3(c-e.cx,l-e.cy,u-e.cz)-e.reach<y+v+e.k+t*3)))}for(let n=0;n<h.length;n+=3){e.lumps=g[n/3];for(let r=0;r<=4;r++)for(let i=0;i<=4;i++)for(let c=0;c<=4;c++){let l=h[n]*4+c,u=h[n+1]*4+i,p=h[n+2]*4+r,g=l+d*(u+f*p);m[g]===1e3&&(m[g]=e.distance(a+l*t,o+u*t,s+p*t))}}let b=new Int32Array(d*f*p).fill(-1),x=[1,d,d*f],S=[0,1,d,d+1,d*f,d*f+1,d*f+d,d*f+d+1],C=new Float64Array(8),w={r:0,g:0,b:0,glow:0,paint:0,bone:0,weight:0},T=new z,E=new z,D=n?new es().extractRotation(n):void 0,O=t=>{for(let n=0;n<h.length;n+=3){e.lumps=g[n/3];for(let e=0;e<4;e++)for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=h[n]*4+i,o=h[n+1]*4+r,s=h[n+2]*4+e;t(a,o,s,a+d*(o+f*s))}}};O((r,i,c,l)=>{let u=0;for(let e=0;e<8;e++){let t=m[l+S[e]];C[e]=t,t<0&&u++}if(u===0||u===8)return;let d=0,f=0,p=0,h=0;for(let e=0;e<8;e++)for(let t=0;t<3;t++){if(e&1<<t)continue;let n=C[e],r=C[e|1<<t];if(n<0==r<0)continue;let i=n/(n-r);d+=(e&1)+(t===0?i:0),f+=(e>>1&1)+(t===1?i:0),p+=(e>>2&1)+(t===2?i:0),h++}if(h===0)return;T.set(a+(r+d/h)*t,o+(i+f/h)*t,s+(c+p/h)*t);let g=t*.5,_=e.distance(T.x+g,T.y-g,T.z-g),v=e.distance(T.x-g,T.y-g,T.z+g),y=e.distance(T.x-g,T.y+g,T.z-g),x=e.distance(T.x+g,T.y+g,T.z+g);E.set(_-v-y+x,y+x-_-v,v+x-_-y).normalize(),T.addScaledVector(E,-Math.max(-t,Math.min(t,e.distance(T.x,T.y,T.z)))),e.sample(T.x,T.y,T.z,t,w);let O=e.open(T,E,t);n&&D&&(T.applyMatrix4(n),E.applyMatrix4(D)),b[l]=this.pos.length/3,this.pos.push(T.x,T.y,T.z),this.nor.push(E.x,E.y,E.z),this.col.push(w.r,w.g,w.b),this.ink.push(w.glow,w.paint,O),this.bon.push(w.bone,w.weight)}),O((e,t,n,r)=>{let i=[e,t,n],a=m[r]<0;for(let e=0;e<3;e++){if(a===m[r+x[e]]<0)continue;let t=(e+1)%3,n=(e+2)%3;if(i[t]===0||i[n]===0)continue;let o=b[r],s=b[r-x[t]],c=b[r-x[t]-x[n]],l=b[r-x[n]];o<0||s<0||c<0||l<0||(a?this.idx.push(o,s,c,o,c,l):this.idx.push(o,c,s,o,l,c))}}),e.lumps=_}get triangles(){return this.idx.length/3}geometry(){let e=new lu;return e.setAttribute(`position`,new yl(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new yl(new Float32Array(this.nor),3)),e.setAttribute(`aColor`,new yl(new Float32Array(this.col),3)),e.setAttribute(`aInk`,new yl(new Float32Array(this.ink),3)),e.setAttribute(`aBone`,new yl(new Float32Array(this.bon),2)),e.setIndex(new yl(new Uint32Array(this.idx),1)),e}scatter(e,t){let n=C3(t),r=new Float32Array(this.triangles),i=0,a=(e,t)=>this.pos[e*3+t];for(let e=0;e<r.length;e++){let[t,n,o]=[this.idx[e*3],this.idx[e*3+1],this.idx[e*3+2]],s=a(n,0)-a(t,0),c=a(n,1)-a(t,1),l=a(n,2)-a(t,2),u=a(o,0)-a(t,0),d=a(o,1)-a(t,1),f=a(o,2)-a(t,2);i+=Math.sqrt(y3(c*f-l*d,l*u-s*f,s*d-c*u)/2)*.02+y3(c*f-l*d,l*u-s*f,s*d-c*u)/2,r[e]=i}let o=new Float32Array(e*3),s=new Float32Array(e*3),c=new Float32Array(e*2),l=new Float32Array(e*4);for(let t=0;t<e;t++){let e=n()*i,u=0,d=r.length-1;for(;u<d;){let t=u+d>>1;r[t]<e?u=t+1:d=t}let f=n(),p=n();f+p>1&&([f,p]=[1-f,1-p]);let[m,h,g]=[this.idx[u*3],this.idx[u*3+1],this.idx[u*3+2]];for(let e=0;e<3;e++)o[t*3+e]=a(m,e)+(a(h,e)-a(m,e))*f+(a(g,e)-a(m,e))*p,s[t*3+e]=this.col[m*3+e]*(1+this.ink[m*3]);c[t*2]=this.bon[m*2],c[t*2+1]=this.bon[m*2+1];for(let e=0;e<4;e++)l[t*4+e]=n()}let u=new lu;return u.setAttribute(`position`,new yl(o,3)),u.setAttribute(`aColor`,new yl(s,3)),u.setAttribute(`aBone`,new yl(c,2)),u.setAttribute(`aRandom`,new yl(l,4)),u}};function C3(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var w3={torso:0,head:1,right:2,left:3,extra:4,extra2:5},T3=`
attribute vec3 aColor;
attribute vec3 aInk;
uniform float uTime;
uniform float uBreath;
uniform float uPresence;
varying vec3 vRest;
varying vec3 vRestNormal;
varying vec3 vNormalW;
varying vec3 vWorld;
varying vec3 vColor;
varying vec3 vInk;
varying float vLimb;
${g3}
invariant gl_Position;
void main() {
  vRest = position;
  vRestNormal = normal;
  vColor = aColor;
  vInk = aInk;
  vLimb = aBone.y;
  vec3 p = position;
  p += normal * uBreath * smoothstep(0.9, 1.15, p.y) * (1.0 - smoothstep(1.25, 1.42, p.y)) * (1.0 - aBone.y);
  p = bend(p);
  float low = 1.0 - smoothstep(0.45, 1.05, position.y);
  p.x += sin(uTime * 1.1 + position.y * 7.0) * 0.045 * low;
  p.z += cos(uTime * 0.9 + position.y * 6.0) * 0.03 * low;
  float away = 1.0 - uPresence;
  p.x += sin(position.y * 9.0 + uTime * 1.4) * 0.05 * away;
  p.y -= away * away * 0.12;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  vNormalW = mat3(modelMatrix) * bendDir(normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}`,E3=`
uniform float uTime;
uniform float uPresence;
uniform float uAlive;
uniform float uBright;
uniform float uHeat;
uniform float uDawn;
uniform vec3 uHue;
uniform vec4 uEyes;      // half gap, height, radius x, radius y
uniform vec4 uGaze;      // look x, look y, lid open, squint
uniform vec4 uBrow;      // height, half width, thickness, slant
uniform vec4 uMouth;     // height, half width, smile, open
uniform vec3 uIris;
uniform vec3 uBrowColor;
uniform vec3 uMouthColor;
uniform float uCheeks;
uniform float uClarity;
varying vec3 vRest;
varying vec3 vRestNormal;
varying vec3 vNormalW;
varying vec3 vWorld;
varying vec3 vColor;
varying vec3 vInk;
varying float vLimb;
${h3}

// How much of the body has gathered here. Also returns the glowing seam.
vec2 gathered() {
  float n = fbm(vRest * 9.0 + vec3(0.0, -uTime * 0.25, 0.0));
  float f = n * 0.7 + clamp((vRest.y - 0.7) / 1.5, 0.0, 1.0) * 0.65;
  float edge = uPresence * 1.62 - f - 0.08;
  return vec2(smoothstep(0.0, 0.34, edge), smoothstep(-0.12, 0.03, edge) * (1.0 - smoothstep(0.03, 0.2, edge)));
}

float mistLine() {
  float n = fbm(vRest * vec3(7.0, 4.0, 7.0) + vec3(0.0, uTime * 0.35, uTime * 0.1));
  return smoothstep(0.5, 1.08, vRest.y + (n - 0.5) * 0.35);
}

#ifndef DEPTH_ONLY
float line(float d, float w) { float aa = fwidth(d) + 0.0008 + (1.0 - uClarity) * 0.012; return 1.0 - smoothstep(w - aa, w + aa, d); }

vec3 paintFace(vec3 skin, out float shine) {
  shine = 0.0;
  float front = smoothstep(0.1, 0.35, vRestNormal.z) * step(0.5, vInk.y);
  if (front <= 0.0) return skin;
  float side = vRest.x < 0.0 ? -1.0 : 1.0;
  float ax = abs(vRest.x);
  float soft = (1.0 - uClarity);
  vec3 c = skin;

  // Cheeks.
  vec2 ck = (vec2(ax, vRest.y) - vec2(uEyes.x + 0.034, uEyes.y - uEyes.w - 0.036)) / vec2(0.036, 0.024);
  c = mix(c, c * vec3(1.35, 0.72, 0.62) + vec3(0.05, 0.0, 0.0), uCheeks * exp(-dot(ck, ck) * 1.4));

  // Eyes.
  vec2 e = (vRest.xy - vec2(side * uEyes.x, uEyes.y)) / uEyes.zw;
  float er = length(e);
  float ball = line(er - 1.0, 0.0);
  c *= 1.0 - 0.28 * exp(-max(0.0, er - 0.9) * 5.0) * uClarity;
  float arch = 1.0 - 0.45 * e.x * e.x;
  float upper = mix(-0.5, 1.25, uGaze.z) * arch - (1.0 - uGaze.z) * 0.1;
  float lower = -1.2 + uGaze.w * 1.35 * arch;
  float seen = ball * line(e.y - upper, 0.0) * line(lower - e.y, 0.0);
  vec2 ir = (e - uGaze.xy * vec2(0.34, 0.26)) * vec2(1.0, uEyes.w / uEyes.z);
  float id = length(ir);
  vec3 eye = vec3(0.74, 0.71, 0.66) * (0.55 + 0.45 * smoothstep(1.1, 0.1, e.y));
  eye = mix(eye, uIris * (0.55 + 0.9 * smoothstep(0.3, -0.7, ir.y)), line(id, 0.86));
  eye = mix(eye, uIris * 0.12, line(id, 0.52));
  float glint = line(length(ir - vec2(-0.26, 0.34)), 0.19) + 0.55 * line(length(ir - vec2(0.27, -0.3)), 0.1);
  vec3 lid = skin * 0.72;
  c = mix(c, lid, ball * (1.0 - seen) * uClarity);
  c = mix(c, eye, seen * mix(0.55, 1.0, uClarity));
  shine += glint * seen * (0.9 - soft * 0.6);
  // The lash line keeps the eye readable when it is small or shut.
  float shut = max(1.0 - uGaze.z, uGaze.w);
  float rim = uGaze.w > 1.0 - uGaze.z ? lower : upper;
  float lash = line(abs(e.y - min(rim, sqrt(max(0.0, 1.0 - e.x * e.x)) + 0.02)), 0.13 + 0.08 * shut) * step(abs(e.x), 1.08);
  c = mix(c, uBrowColor * 0.35, lash * uClarity * 0.95);

  // Brows.
  float u = (ax - uEyes.x * 1.06) / uBrow.y;
  float by = uBrow.x - uBrow.w * u * uBrow.y - 0.2 * uBrow.y * u * u;
  float bt = uBrow.z * (1.0 - 0.45 * smoothstep(-0.3, 1.0, u));
  c = mix(c, uBrowColor, line(abs(vRest.y - by), bt) * line(abs(u) - 1.0, 0.0) * uClarity);

  // Mouth.
  float m = vRest.x / uMouth.y;
  float my = uMouth.x + uMouth.z * uMouth.y * (0.62 * m * m - 0.2);
  float gape = uMouth.w * uMouth.y * sqrt(max(0.0, 1.0 - m * m));
  float inner = line(abs(vRest.y - my + gape * 0.5) - gape * 0.62, 0.0035) * line(abs(m) - 1.0, 0.0);
  vec3 maw = mix(uMouthColor * 0.22, vec3(0.62, 0.2, 0.17), smoothstep(my - gape * 0.55, my - gape * 1.1, vRest.y) * step(0.12, uMouth.w));
  c = mix(c, uMouth.w > 0.06 ? maw : uMouthColor * 0.4, inner * mix(0.35, 1.0, uClarity));
  return mix(skin, c, front);
}
#endif

void main() {
  vec2 here = gathered();
  float mist = mistLine();
  float solid = here.x * mist;
  #ifdef DEPTH_ONLY
    if (solid < 0.3) discard;
    gl_FragColor = vec4(0.0);
  #else
    if (solid + here.y < 0.01) discard;
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(cameraPosition - vWorld);
    float facing = clamp(dot(n, v), 0.0, 1.0);
    float fres = pow(1.0 - facing, 2.4);
    float shine;
    vec3 base = paintFace(vColor, shine);

    // Pretend lights: the stove from below, the lamp above the counter, the street behind.
    float fire = 0.5 + 0.5 * dot(n, normalize(vec3(0.0, -0.35, 1.0)));
    float lamp = max(0.0, 0.35 + 0.65 * dot(n, normalize(vec3(0.25, 0.8, 0.65))));
    float street = max(0.0, dot(n, normalize(vec3(-0.6, 0.35, -0.8))));
    vec3 lit = vec3(1.0, 0.56, 0.28) * fire * fire * (0.42 + 0.3 * uHeat)
      + vec3(1.0, 0.86, 0.68) * lamp * 0.95
      + uHue * street * 0.5 + uHue * 0.12
      + vec3(1.0, 0.7, 0.5) * uDawn * 0.35;
    float ao = mix(1.0, vInk.z, 0.85);
    vec3 living = base * lit * ao;
    float lum = dot(living, vec3(0.3, 0.59, 0.11));
    vec3 spirit = uHue * (lum * 1.25 + 0.05);
    float drift = fbm(vRest * 5.0 + vec3(uTime * 0.12, -uTime * 0.22, 0.0));
    vec3 color = mix(spirit, living, uAlive) * (0.82 + 0.36 * drift);
    color += vColor * vInk.x * (0.75 + 0.35 * uBright);
    color += uHue * fres * (0.6 + 0.4 * uBright) * mix(0.55, 1.0, ao);
    color += shine;
    color *= mix(0.72, 1.12, uBright);
    // Faces and hands hold together, cloth lets the street through, more so towards the counter.
    float hold = max(max(fres, step(0.5, vInk.y)), max(min(1.0, vInk.x * 2.0), vLimb * 0.55));
    float thin = mix(0.42, 0.8, smoothstep(0.98, 1.38, vRest.y + (drift - 0.5) * 0.2));
    float alpha = mix(thin, 0.95, hold) * mix(0.9, 1.0, uBright);
    alpha *= solid;
    vec3 seam = mix(uHue, vec3(1.0, 0.86, 0.62), 0.4) * here.y * mist * (1.0 - uPresence * uPresence) * (0.12 + 0.75 * fres);
    gl_FragColor = vec4(color * alpha + seam, alpha);
  #endif
}`,e6=`
attribute vec3 aColor;
attribute vec4 aRandom;
uniform float uTime;
uniform float uPresence;
uniform float uPixels;
uniform vec3 uHue;
varying vec4 vTint;
${g3}
void main() {
  // Each mote leaves its own spot on the body a little before or after the others.
  float start = aRandom.x * 0.45 + clamp((position.y - 0.7) / 1.5, 0.0, 1.0) * 0.4;
  float home = smoothstep(start, start + 0.3, uPresence * 1.15);
  float away = 1.0 - home;
  float a = aRandom.y * 6.283 + uTime * (0.5 + aRandom.z) + away * 3.0;
  vec3 p = bend(position);
  p += vec3(cos(a), 0.0, sin(a) * 0.7) * away * (0.1 + 0.28 * aRandom.w);
  p.y += away * (0.15 - 0.55 * aRandom.z) + sin(uTime + aRandom.w * 20.0) * 0.02 * away;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.5, (0.004 + 0.012 * aRandom.w * aRandom.w) * uPixels * projectionMatrix[1][1] * 0.5 / -mv.z);
  float seen = smoothstep(0.0, 0.12, uPresence) * smoothstep(0.02, 0.5, away) * (1.0 - smoothstep(0.75, 1.0, away) * 0.7);
  vTint = vec4(mix(uHue, vec3(1.0, 0.85, 0.6), aRandom.z * 0.6), seen * smoothstep(0.6, 1.0, position.y) * (0.35 + 0.65 * aRandom.y));
}`,t6=`
varying vec4 vTint;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = max(0.0, 1.0 - r);
  gl_FragColor = vec4(vTint.rgb * a * a * vTint.a * 1.6, 0.0);
}`,n6=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),r6={waiting:{alive:.4,bright:.45,smile:.14,brow:0,slant:.1,lid:.8,lean:0,nod:0},hopeful:{alive:.55,bright:.62,smile:.42,brow:.014,slant:.22,lid:.94,lean:.13,nod:.1},sad:{alive:.2,bright:.12,smile:-.62,brow:-.002,slant:.5,lid:.6,lean:.07,nod:.15},happy:{alive:.88,bright:.95,smile:1,brow:.014,slant:.06,lid:1,lean:-.02,nod:-.05}},i6=Object.keys(r6.waiting),a6=class{spec;group=new rc;pose={happy:0,sad:0,hope:0,talk:0,time:0};glance=0;bones=Array.from({length:8},()=>new es);u;roll;mood=`waiting`;now={...r6.waiting};talking=!1;gaze=new R;aim=new R;head=new R;nextLook=.6;nextBlink=1.4;blink=0;offset;step=new es;constructor(e,t){this.spec=e,this.roll=C3(t),this.offset=this.roll()*20;let n=e.face;this.u={uBones:{value:this.bones},uTime:{value:0},uBreath:{value:0},uPresence:{value:1},uAlive:{value:.4},uBright:{value:.4},uHeat:{value:0},uDawn:{value:0},uHue:{value:new V(e.hue)},uEyes:{value:new So(n.eyes[0],n.eyes[1],n.eyeSize[0],n.eyeSize[1])},uGaze:{value:new So(0,0,1,0)},uBrow:{value:new So(n.brow[0],n.brow[1],n.brow[2],0)},uMouth:{value:new So(n.mouth[0],n.mouth[1],0,0)},uIris:{value:new V(n.iris)},uBrowColor:{value:new V(n.browColor)},uMouthColor:{value:new V(n.mouthColor??`#7a2f2a`)},uCheeks:{value:n.cheeks??.5},uClarity:{value:n.clarity??1},uPixels:{value:720}};let r=e.model.geometry(),i={uniforms:this.u,vertexShader:T3,fragmentShader:E3},a=new fd(r,new oh({...i,defines:{DEPTH_ONLY:1},colorWrite:!1}));a.renderOrder=10;let o=new fd(r,new oh({...i,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205})),s=new tf(e.model.scatter(420,t+1),new oh({uniforms:this.u,vertexShader:e6,fragmentShader:t6,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205}));s.onBeforeRender=e=>void(this.u.uPixels.value=v3(e));for(let e of[a,o,s])e.frustumCulled=!1;this.group.add(a,o,s)}setMood(e){e!==this.mood&&(this.mood=e,this.nextLook=.15)}setTalking(e){this.talking=e&&!this.spec.mute}setPresence(e){this.u.uPresence.value=e,this.group.visible=e>.004}look(e){let t=this.spec.calm??0;if(this.nextLook-=e,this.nextLook<=0){let e=this.roll;this.nextLook=(1.1+e()*2.4)*(1+t*2),this.mood===`waiting`?this.aim.set((e()*2-1)*(1-t*.8),(e()*.9-.4)*(1-t*.7)):this.mood===`hopeful`?this.aim.set((e()*2-1)*.2,e()<.75?-.85:.1):this.mood===`sad`?this.aim.set((e()*2-1)*.35,-.8+e()*.3):this.aim.set((e()*2-1)*.25,e()*.2)}this.talking&&this.mood!==`sad`&&this.aim.set(this.aim.x*.3,.08),this.gaze.x=n6(this.gaze.x,this.aim.x,14,e),this.gaze.y=n6(this.gaze.y,this.aim.y,14,e),this.head.x=n6(this.head.x,this.aim.x,2.6,e),this.head.y=n6(this.head.y,this.aim.y,2.6,e),this.nextBlink-=e,this.nextBlink<=0&&(this.nextBlink=.18+(this.roll()<.18?.05:1.8+this.roll()*3.2)*(1+t),this.blink=1),this.blink=Math.max(0,this.blink-e*(t>.5?3:6))}update(e){let{dt:t}=e,{spec:n,now:r,pose:i,u:a,bones:o,step:s}=this,c=e.time+this.offset,l=r6[this.mood];for(let e of i6)r[e]=n6(r[e],l[e],2.4,t);i.happy=n6(i.happy,+(this.mood===`happy`),2,t),i.sad=n6(i.sad,+(this.mood===`sad`),2,t),i.hope=n6(i.hope,+(this.mood===`hopeful`),2,t),i.talk=n6(i.talk,+!!this.talking,9,t),i.time=c,this.look(t);let u=n.calm??0,d=1-u*.75,f=Math.sin(c*(1.5-u*.5)),p=Math.max(0,Math.sin(c*13.1)*.6+Math.sin(c*8.3+1)*.55+.1)*i.talk;a.uTime.value=c,a.uBreath.value=.006+.006*f,a.uAlive.value=r.alive,a.uBright.value=r.bright,a.uHeat.value=n6(a.uHeat.value,e.heat===`high`?1:e.heat===`low`?.5:0,3,t),a.uDawn.value=e.dawn;let m=Math.sin(Math.min(1,this.blink)*Math.PI),h=Math.max(0,r.smile-.55)*2.2;a.uGaze.value.set(this.gaze.x+this.glance*.9,this.gaze.y,r.lid*(1-m),h*(.72+.16*Math.sin(c*.8))),a.uBrow.value.x=n.face.brow[0]+r.brow*d+p*.004+Math.sin(c*.7)*.002,a.uBrow.value.w=r.slant*d+(n.face.browSlant??0)*(1-i.happy*.8-i.sad*.5),a.uMouth.value.y=n.face.mouth[1]*(1+r.smile*.28-p*.22),a.uMouth.value.z=r.smile*(1-u*.45),a.uMouth.value.w=Math.max(p*.75,n.mute?0:h*.32*(1-u));let g=Math.sin(c*.9)*.014*d+f*.004,_=Math.sin(c*.55)*.022*d+i.happy*Math.sin(c*2.1)*.03*d;o[0].makeTranslation(0,g,r.lean*.55*d).multiply(s.makeTranslation(0,.85,0)).multiply(c6(r.lean+i.sad*.05,0,_)).multiply(s.makeTranslation(0,-.85,0));let[v,y,b]=n.neck;o[1].copy(o[0]).multiply(s.makeTranslation(v,y-i.sad*.02,b)).multiply(c6(r.nod*d-(n.chin??0)*(1-i.sad*.8)-this.head.y*.16*d+p*.035,this.head.x*.34+this.glance,-_*.8+Math.sin(c*.43)*.03*d+i.hope*.05)).multiply(s.makeTranslation(-v,-y,-b));for(let e=0;e<2;e++){let[t,r,a]=n.arms[e],l=e===0?1:-1,u=Math.sin(c*1.1+e*2)*.025*d,f=i.talk*(.05+.07*Math.sin(c*2.3+e*1.4))*d;o[2+e].copy(o[0]).multiply(s.makeTranslation(t,r,a)).multiply(c6(u-f-i.happy*.1*d+i.sad*.12,0,l*(u+i.happy*.03))).multiply(s.makeTranslation(-t,-r,-a))}for(let e=4;e<8;e++)o[e].copy(o[0]);n.extra?.(o,i,c)}},o6=new es,s6=new es;function c6(e,t,n){return o6.makeRotationY(t).multiply(s6.makeRotationX(e)).multiply(s6.makeRotationZ(n))}var l6=[0,1.68,0],u6=e=>U(e,0,1);function d6(e,t){let[n,r]=t.chest,i=t.slope??.03;e.ball([0,1.2,0],[n,.24,r],t.cloth,{k:0}),e.ball([0,1.02,t.belly*.55],[n*.98,.24,r+t.belly*.5],t.cloth,{k:.1}),e.limb([-t.shoulder,1.34-i,-.01],[0,1.37,-.01],.078,.08,t.cloth,{k:.08}),e.limb([t.shoulder,1.34-i,-.01],[0,1.37,-.01],.078,.08,t.cloth,{k:.08}),e.limb([0,.95,0],[0,.45,0],n*.92,n*.5,t.cloth,{k:.1})}function f6(e,t,n,r,i,a,o){e.bone=t<0?w3.right:w3.left,e.limb(n[0],n[1],r,r*.9,i,{k:.05}),e.limb(n[1],n[2],r*.9,r*.78,i,{k:.03});let[s,c,l]=n[2],[u,d,f]=n[1],p=Math.hypot(s-u,c-d,l-f),m=(e=>[s+(s-u)/p*e,c+(c-d)/p*e,l+(l-f)/p*e])(.055);e.ball(m,[.046,.05,.044],a,{k:.012}),o?.(m),e.bone=0}function p6(e,t){let[n,r,i]=l6,[a,o,s]=t.size;e.bone=w3.head,e.ball([n,r+.01,i],[a,o,s],t.skin,{k:0});let[c,l]=t.jaw??[a*.8,.1];e.ball([n,r-l,i+.022],[c,o*.52,s*.84],t.skin,{k:.06});let[u,d,f]=t.nose;e.limb([0,r+.012,s-.022],[0,r-d,s+f],u*.55,u,t.noseInk??t.skin,{k:.02});let p=t.ears??.036;for(let n of[-1,1])e.ball([n*(a-.002),r-.012,-.01],[p*.55,p*1.25,p],t.skin,{k:.015});e.limb([0,1.52,-.01],[0,1.4,-.015],.066,.07,t.skin,{k:.04})}function m6(e,t,n,r,i,a=0){let o=new z(...t),s=new z(...n),c=s.clone().sub(o),l=new io().setFromUnitVectors(new z(0,1,0),c.clone().normalize());e.add(new df(r,r,c.length(),7),i,new es().compose(o.add(s).multiplyScalar(.5),l,new z(1,1,1)),a)}var h6=.0105,g6=.018,_6={anselmo:function(){let e=new S3,t=u6(`#c98a5f`),n=U(`#7a4a2c`),r=U(`#4b2d1d`),i=U(`#e6dcc4`),a=U(`#3f4a5c`),o=U(`#4a4644`);e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.27,chest:[.27,.185],belly:.09}),e.layer(),e.path([[0,1.43,.06],[0,1.3,.155],[0,1.1,.232]],[.062,.05,.03],i,{k:.01}),e.layer(),e.limb([-.055,1.42,.09],[-.12,1.2,.2],.04,.026,r,{k:.008}),e.limb([.055,1.42,.09],[.12,1.2,.2],.04,.026,r,{k:.008}),f6(e,-1,[[-.31,1.28,0],[-.36,1.06,.1],[-.25,1.17,.27]],.07,n,t,([n,r,i])=>{for(let a=0;a<3;a++)e.limb([n-.012,r+.03-a*.026,i+.02],[n+.038,r+.024-a*.026,i+.036],.015,.013,t,{k:.008})}),f6(e,1,[[.31,1.28,0],[.37,1.05,.1],[.25,1.02,.29]],.07,n,t)}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.17,.185,.165],jaw:[.15,.1],nose:[.036,.04,.02],noseInk:u6(`#d08a66`)}),e.layer(),e.limb([-.158,1.7,-.02],[-.15,1.61,.03],.022,.014,o,{k:.008}),e.limb([.158,1.7,-.02],[.15,1.61,.03],.022,.014,o,{k:.008}),e.ball([0,1.68,-.06],[.166,.13,.125],o,{k:.008}),e.layer();for(let t of[-1,1])e.path([[t*.008,1.618,.178],[t*.055,1.606,.172],[t*.105,1.572,.135],[t*.128,1.56,.112]],[.024,.028,.017,.007],o,{k:.008});e.layer(),e.ball([0,1.845,-.012],[.196,.072,.19],a,{k:.005}),e.layer(),e.drum([0,1.8,-.005],.17,.176,.028,.01,U(`#2b3342`),{k:.006,turn:[.04,0,0]}),e.layer(),e.ball([0,1.8,.168],[.122,.012,.062],U(`#1f2531`),{k:.004,turn:[.1,0,0]})}),e.add(new lf(.07,.03,.012),U(`#e8b040`,.3),W([0,1.826,.176],[-.1,0,0]),w3.head);let s=U(`#ffb845`,.42),c=W([-.175,1.275,.355],[.1,.25,-.35],1.25),l=(t,n)=>e.add(t,s,c.clone().multiply(n),w3.right);return l(new wm(.026,.0075,8,20),W([0,.075,0])),l(new lf(.013,.085,.009),W([0,.008,0])),l(new lf(.024,.011,.009),W([.016,-.03,0])),l(new lf(.018,.011,.009),W([.013,-.012,0])),l(new wm(.03,.004,6,20),W([.004,.12,0],[0,1.1,0])),{model:e,hue:`#8fd0ea`,neck:[0,1.45,-.01],arms:[[-.31,1.3,0],[.31,1.3,0]],face:{eyes:[.062,1.708],eyeSize:[.026,.031],iris:`#4a2f1c`,brow:[1.752,.038,.0095],browColor:`#3b3634`,mouth:[1.556,.045],cheeks:.7}}},iracema:function(){let e=new S3,t=u6(`#a5683f`),n=U(`#d9cdb2`),r=U(`#2f8f86`),i=U(`#dfe7d2`),a=U(`#d8552f`),o=U(`#f3b14c`),s=U(`#ff7a12`,.5);e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.21,chest:[.235,.17],belly:.07,slope:.06}),e.layer();for(let t of[-1,1])e.path([[t*.04,1.42,-.07],[t*.2,1.33,-.02],[t*.3,1.14,.02],[t*.3,.96,.05]],[.075,.095,.095,.08],r,{k:.04}),e.path([[t*.12,1.4,.03],[t*.105,1.26,.13],[t*-.02,1.1,.2]],[.06,.058,.045],r,{k:.03});e.layer(.012);for(let t of[-1,1])e.path([[t*.078,1.43,.066],[t*.055,1.27,.182],[t*-.05,1.13,.238]],[.018,.018,.016],i,{k:.004})}),e.sculpt(.009,e=>{for(let n of[-1,1]){e.bone=n<0?w3.right:w3.left;let i=n<0?1.15:1.09;e.limb([n*.24,1.06,.1],[n*.115,i,.245],.052,.036,r,{k:0}),e.ball([n*.072,i+.004,.272],[.05,.036,.03],t,{k:.012});for(let r=0;r<4;r++){let a=i+.028-r*.0185,o=[n*-.024+n*Math.abs(r-1.3)*.006,a-.006,.296];e.limb([n*.04,a,.287],o,.0125,.011,t,{k:.004}),e.ball([o[0]-n*.004,o[1]+.001,o[2]+.0075],[.0105,.0085,.007],s,{k:.001})}}}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.16,.175,.16],jaw:[.135,.095],nose:[.034,.045,.012]}),e.layer(),e.ball([0,1.775,-.03],[.185,.135,.186],a,{k:.004}),e.ball([0,1.7,-.07],[.172,.17,.135],a,{k:.02}),e.layer(),e.ring([0,1.768,-.012],.168,.016,o,{k:.006,turn:[-.24,0,0]}),e.layer(),e.ball([.125,1.875,.045],[.045,.036,.036],a,{k:.01}),e.limb([.14,1.89,.04],[.23,1.955,.03],.017,.034,a,{k:.01}),e.limb([.14,1.88,.05],[.255,1.865,.05],.016,.03,o,{k:.01})});let c=U(`#ffb545`,.38);for(let t of[-1,1])e.add(new wm(.046,.0085,10,28),c,W([t*.176,1.585,.02],[0,t*.5,0]),w3.head),e.add(new Cm(.014,10,8),c,W([t*.172,1.638,.012]),w3.head);return{model:e,hue:`#6fdcc0`,neck:[0,1.45,-.01],arms:[[-.24,1.28,0],[.24,1.28,0]],face:{eyes:[.057,1.695],eyeSize:[.025,.028],iris:`#2c1a10`,brow:[1.738,.032,.006],browColor:`#d9d3c8`,mouth:[1.582,.046],mouthColor:`#7d2b26`,cheeks:.55}}},tito:function(){let e=new S3,t=u6(`#dba07c`),n=U(`#c9553f`),r=U(`#39424a`),i=U(`#efe9dc`);return e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.23,chest:[.27,.2],belly:.13,slope:.05}),e.layer(.012);for(let t of[-1,1])e.path([[t*.12,1.39,.09],[t*.125,1.33,.174],[t*.12,1.2,.269],[t*.115,1.08,.317],[t*.11,.95,.324]],[.021,.021,.021,.021,.021],r,{k:.004});e.layer(),f6(e,-1,[[-.28,1.25,0],[-.33,1.06,.13],[-.06,1.1,.3]],.064,n,t),f6(e,1,[[.28,1.25,0],[.33,1.02,.13],[.09,1.045,.32]],.064,n,t)}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.182,.17,.168],jaw:[.172,.085],nose:[.042,.035,.018],noseInk:u6(`#e08a6a`),ears:.044}),e.layer();for(let t of[-1,1])e.ball([t*.17,1.735,-.045],[.05,.055,.07],i,{k:.012}),e.ball([t*.192,1.7,-.02],[.034,.034,.04],i,{k:.012});e.ball([0,1.66,-.13],[.15,.075,.06],i,{k:.015}),e.path([[0,1.846,.02],[.022,1.885,.03],[.055,1.88,.045]],[.008,.007,.004],i,{k:.004})}),{model:e,hue:`#9fdba8`,neck:[0,1.45,-.01],arms:[[-.28,1.27,0],[.28,1.27,0]],face:{eyes:[.062,1.7],eyeSize:[.025,.028],iris:`#33424a`,brow:[1.752,.046,.0145],browColor:`#f2ede2`,browSlant:-.42,mouth:[1.575,.052],cheeks:1}}},nico:function(){let e=new S3,t=u6(`#c98f6d`),n=U(`#3f6d8c`),r=U(`#e9dfc6`),i=U(`#c9ccd2`);return e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.2,chest:[.195,.145],belly:.02,slope:.05}),e.layer(.012);for(let[t,n,i]of[[1.315,.226,.158],[1.235,.222,.172],[1.155,.22,.176]])e.drum([0,t,0],1,1,.014,.008,r,{k:0,wide:[n,i]});e.layer(),f6(e,-1,[[-.245,1.25,0],[-.28,1.04,.1],[-.05,1.09,.235]],.054,n,t),f6(e,1,[[.245,1.25,0],[.28,1,.1],[.08,1.035,.245]],.054,n,t),e.layer(),e.ring([0,1.42,0],.075,.03,r,{k:.012})}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.14,.2,.155],jaw:[.112,.125],nose:[.032,.065,.045],noseInk:u6(`#d98468`),ears:.042}),e.layer();for(let[t,n,r,a]of[[-.11,1.83,-.35,.05],[-.06,1.87,-.16,.055],[0,1.885,.02,.055],[.06,1.87,.2,.055],[.11,1.83,.4,.05]])e.limb([t,n-.02,-.01],[t+r*.16,n+.06,.02],a,.018,i,{k:.012}),e.limb([t,n-.03,-.08],[t+r*.2,n+.034,-.1],a,.02,i,{k:.012});e.ball([0,1.74,-.075],[.142,.13,.1],i,{k:.012}),e.layer(),e.limb([.055,1.93,.02],[.085,1.975,.03],.021,.008,U(`#3a2a22`),{k:.004})}),{model:e,hue:`#a9bff2`,neck:[0,1.45,-.01],arms:[[-.245,1.27,0],[.245,1.27,0]],face:{eyes:[.05,1.725],eyeSize:[.0225,.03],iris:`#5a4128`,brow:[1.782,.036,.0085],browColor:`#aeb2ba`,browSlant:-.36,mouth:[1.565,.036],cheeks:.35}}},aurelio:function(){let e=new S3,t=u6(`#d9a884`),n=U(`#d3cfc6`),r=U(`#a9a9b4`),i=U(`#c5303a`),a=U(`#2a2024`);e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.235,chest:[.215,.155],belly:.05,slope:.02}),e.layer(),e.slab([.035,1.17,.155],[.1,.16,.022],.018,n,{k:.01,turn:[.06,0,0]}),f6(e,-1,[[-.27,1.3,0],[-.35,1.08,.06],[-.31,1.24,.24]],.056,n,t,([n,r,i])=>{e.limb([n,r+.01,i],[n-.02,r+.075,i+.045],.017,.012,t,{k:.01}),e.limb([n+.025,r+.01,i],[n+.018,r+.07,i+.05],.016,.012,t,{k:.01}),e.limb([n-.03,r,i],[n-.062,r+.05,i+.045],.016,.012,t,{k:.01})}),f6(e,1,[[.27,1.3,0],[.33,1.06,.08],[.13,1.15,.2]],.056,n,t,([n,r,i])=>{for(let a=0;a<3;a++)e.limb([n-.01,r+.03-a*.026,i+.012],[n-.066,r+.036-a*.026,i+.004],.0145,.012,t,{k:.008})}),e.layer(),e.ring([0,1.425,.005],.082,.038,i,{k:.01,turn:[.18,0,0]}),e.ball([.01,1.385,.118],[.034,.03,.026],i,{k:.008}),e.limb([0,1.37,.125],[-.055,1.27,.175],.02,.034,i,{k:.008}),e.limb([.02,1.37,.125],[.045,1.29,.178],.02,.03,i,{k:.008})}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.145,.185,.155],jaw:[.115,.115],nose:[.027,.045,.04]}),e.layer();for(let t of[-1,1])e.limb([t*.138,1.75,0],[t*.134,1.64,.035],.022,.008,a,{k:.006}),e.path([[t*.006,1.603,.176],[t*.045,1.598,.17],[t*.085,1.612,.145],[t*.098,1.635,.135]],[.0115,.011,.008,.005],a,{k:.004});e.ball([0,1.72,-.055],[.143,.14,.115],a,{k:.008}),e.path([[0,1.533,.14],[0,1.488,.158],[0,1.418,.185]],[.032,.024,.005],a,{k:.008})}),e.sculpt(.016,e=>{e.bone=w3.head,e.drum([0,1.875,-.01],.15,.152,.06,.012,n,{k:0}),e.drum([0,2.06,-.012],.142,.178,.15,.03,n,{k:.012});for(let t=0;t<11;t++){let r=t/11*Math.PI*2;e.limb([Math.cos(r)*.137,1.95,Math.sin(r)*.137-.01],[Math.cos(r)*.17,2.2,Math.sin(r)*.17-.01],.022,.05,n,{k:.012})}e.ball([.02,2.24,-.01],[.2,.085,.19],n,{k:.05}),e.ring([0,1.938,-.01],.148,.009,r,{k:.004})});for(let t=0;t<3;t++)for(let n of[-.03,.1])e.add(new Cm(.0125,10,8),U(`#d8b056`,.3),W([n,1.265-t*.075,.178+t*.006]));return{model:e,hue:`#a6dfe6`,neck:[0,1.45,-.01],chin:.13,arms:[[-.27,1.32,0],[.27,1.32,0]],face:{eyes:[.053,1.712],eyeSize:[.0235,.027],iris:`#3d4a2c`,brow:[1.768,.036,.0065],browColor:`#2a2024`,browSlant:.12,mouth:[1.566,.034],cheeks:.35}}},osvaldo:function(){let e=new S3,t=u6(`#d8a88a`),n=U(`#a98645`),r=U(`#80612f`),i=U(`#dfe4e2`),a=U(`#f0ece4`);e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.185,chest:[.18,.135],belly:.015,slope:.075}),e.layer(),e.path([[0,1.42,.05],[0,1.31,.118],[0,1.16,.142]],[.055,.042,.018],i,{k:.008}),e.layer(.013);for(let t of[-1,1])e.path([[t*.082,1.415,.04],[t*.07,1.31,.138],[t*.016,1.14,.165],[t*.016,.98,.16]],[.028,.022,.02,.02],r,{k:.005});e.layer(.012),e.limb([-.058,1.432,.062],[-.02,1.372,.135],.024,.016,i,{k:.006}),e.limb([.058,1.432,.062],[.02,1.372,.135],.024,.016,i,{k:.006})}),e.sculpt(.0095,e=>{e.bone=w3.left,e.limb([.225,1.23,0],[.265,1.02,.1],.05,.046,n,{k:0}),e.limb([.265,1.02,.1],[.135,1.13,.235],.046,.038,n,{k:.02}),e.limb([.142,1.123,.228],[.128,1.137,.242],.042,.042,r,{k:.004}),e.ball([.1,1.17,.262],[.034,.042,.024],t,{k:.01}),[[-.03,.062],[-.01,.082],[.012,.084],[.034,.068]].forEach(([n,r],i)=>e.limb([.1+n*.62,1.195,.264],[.1+n*1.15,1.185+r,.27],.0115,.0085,t,{k:i?.003:.006})),e.limb([.075,1.16,.268],[.046,1.186,.286],.013,.01,t,{k:.008}),e.bone=w3.right,e.limb([-.225,1.23,0],[-.255,1.01,.1],.05,.046,n,{k:0}),e.limb([-.255,1.01,.1],[-.09,1.045,.24],.046,.038,n,{k:.02}),e.limb([-.1,1.042,.232],[-.082,1.046,.246],.042,.042,r,{k:.004}),e.ball([-.045,1.06,.268],[.042,.032,.026],t,{k:.01});for(let n=0;n<3;n++)e.limb([-.02,1.078-n*.02,.275],[.03,1.084-n*.021,.283],.0115,.009,t,{k:.004})}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.142,.185,.152],jaw:[.108,.12],nose:[.031,.055,.028],ears:.046}),e.layer();for(let t of[-1,1])e.ball([t*.142,1.71,-.045],[.032,.062,.06],a,{k:.01}),e.limb([t*.14,1.7,0],[t*.138,1.64,.018],.016,.008,a,{k:.006});e.ball([0,1.675,-.11],[.125,.09,.058],a,{k:.012});for(let[t,n]of[[-.03,.05],[0,.06],[.032,.05]])e.path([[-.09+t,1.838,0],[t,1.874-Math.abs(t),.02],[.06+t,1.872-Math.abs(t)-n*.1,.03]],[.006,.0075,.004],a,{k:.004})});let o=U(`#2c2320`);for(let t of[-1,1])e.add(new wm(.053,.0085,10,30),o,W([t*.06,1.7,.17],[0,t*.16,0],[1.06,.94,1]),w3.head),m6(e,[t*.114,1.708,.162],[t*.153,1.712,0],.0055,o,w3.head),e.add(new lf(.03,.0055,.002),U(`#dff2ff`,.75),W([t*.06-.022,1.726,.178],[0,t*.16,.8]),w3.head);e.add(new wm(.018,.006,8,16,Math.PI),o,W([0,1.703,.178],[0,0,0],[.8,.6,1]),w3.head);let s=[.121,1.222,.268];e.add(new wm(.0265,.007,10,26),U(`#ffbf45`,.6),W(s,[Math.PI/2-.45,0,0]),w3.extra);let c=new es;return{model:e,hue:`#cfdcae`,neck:[0,1.44,-.01],arms:[[-.225,1.26,0],[.225,1.26,0]],face:{eyes:[.058,1.698],eyeSize:[.034,.036],iris:`#5b6f7c`,brow:[1.772,.036,.0075],browColor:`#eee9df`,browSlant:.22,mouth:[1.566,.038],cheeks:.55},extra:(e,t,n)=>{let[r,i,a]=s;e[4].copy(e[3]).multiply(c.makeTranslation(r,i+.012*Math.sin(n*1.3),a)).multiply(c.makeRotationZ(.35*Math.sin(n*1.3+.9))).multiply(c.makeRotationX(.25*Math.cos(n*1.1))).multiply(c.makeTranslation(-r,-i,-a))}}},musico:function(){let e=new S3,t=u6(`#a9693f`),n=U(`#efe3c8`),r=U(`#4d5a3a`),i=U(`#e2bb6a`),a=U(`#b8392f`),o=U(`#241812`),s=U(`#b3262c`),c=U(`#f3e6cf`,.12);e.sculpt(g6,e=>{d6(e,{cloth:r,shoulder:.235,chest:[.225,.155],belly:.05,slope:.03}),e.layer(),e.path([[0,1.43,.05],[0,1.33,.128],[0,1.2,.17]],[.066,.05,.02],n,{k:.01}),e.layer(),f6(e,-1,[[-.28,1.28,0],[-.38,1.08,.08],[-.315,1.1,.24]],.062,n,t,([n,r,i])=>{for(let a=0;a<4;a++)e.limb([n+.005,r+.036-a*.024,i+.02],[n+.052,r+.036-a*.026,i+.052],.0135,.012,t,{k:.006})}),f6(e,1,[[.28,1.28,0],[.38,1.08,.08],[.315,1.1,.24]],.062,n,t,([n,r,i])=>{for(let a=0;a<4;a++)e.limb([n-.005,r+.036-a*.024,i+.02],[n-.052,r+.036-a*.026,i+.052],.0135,.012,t,{k:.006})})}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.158,.18,.16],jaw:[.135,.1],nose:[.036,.04,.016]}),e.layer(),e.ball([0,1.71,-.055],[.163,.14,.118],o,{k:.008});for(let t of[-1,1])e.limb([t*.152,1.74,0],[t*.146,1.645,.03],.02,.01,o,{k:.006})}),e.sculpt(.0125,e=>{e.bone=w3.head,e.drum([0,1.875,-.022],.168,.142,.075,.03,i,{k:.02,turn:[-.07,0,.05]}),e.layer(),e.drum([0,1.842,-.021],.171,.166,.02,.006,a,{k:.003,turn:[-.07,0,.05]})});let l=[[.1,.012],[.17,.004],[.24,-.002],[.295,.006],[.318,.018],[.314,.026],[.29,.016],[.24,.01],[.17,.016],[.1,.022]].map(([e,t])=>new R(e,t));e.add(new ym(l,44),i,W([0,1.806,-.02],[-.07,0,.05],[1,1,.93]),w3.head,.9);let u=t=>{let n=t<0?w3.right:w3.left;e.sculpt(.017,e=>{e.bone=n,e.slab([t*.185,1.12,.27],[.05,.155,.085],.018,s,{k:0})}),e.add(new lf(.012,.29,.15),U(`#ffcf70`,.25),W([t*.136,1.12,.27]),n);for(let r=0;r<9;r++){let i=1.235-r*.029;if(t<0)e.add(new lf(.052,.024,.02),c,W([-.172,i,.352]),n),r%7!=2&&r%7!=6&&e.add(new lf(.03,.012,.014),U(`#1c1416`),W([-.184,i-.0145,.362]),n);else for(let t of[.165,.19,.215])e.add(new Cm(.0085,8,6),c,W([t,i,.357]),n)}};u(-1),u(1);for(let t=0;t<9;t++){let n=((t+.5)/9-.5)*.256,r=t%2==0;e.add(new lf(.029444444444444447,r?.29:.262,r?.156:.13),U(r?`#d8433a`:`#5e1217`),W([n,1.12,.27]),w3.extra)}let d=new es;return{model:e,hue:`#ffb591`,neck:[0,1.45,-.01],mute:!0,arms:[[-.28,1.28,0],[.28,1.28,0]],face:{eyes:[.058,1.692],eyeSize:[.027,.032],iris:`#2a1a10`,brow:[1.752,.043,.0115],browColor:`#241812`,browSlant:.12,mouth:[1.578,.062],cheeks:.7},extra:(e,t,n)=>{let r=.012+t.happy*(.034+.034*Math.sin(n*2.1))+(1-t.happy)*.006*Math.sin(n*1.2),i=t.happy*.05*Math.sin(n*1.05);e[2].copy(e[0]).multiply(d.makeTranslation(-r,1,0)).multiply(d.makeRotationZ(i)).multiply(d.makeTranslation(0,-1,0)),e[3].copy(e[0]).multiply(d.makeTranslation(r,1,0)).multiply(d.makeRotationZ(-i)).multiply(d.makeTranslation(0,-1,0)),e[4].copy(e[0]).multiply(d.makeScale(1+r/.128,1,1))}}},voce:function(){let e=new S3,t=u6(`#d9b79c`),n=U(`#6d80ab`),r=U(`#efe2c8`),i=U(`#ffcf8a`,.6);return e.sculpt(g6,e=>{d6(e,{cloth:n,shoulder:.205,chest:[.205,.15],belly:.03,slope:.05}),e.ring([0,1.44,.012],.1,.05,n,{k:.05,turn:[.2,0,0]}),e.layer(.013),e.slab([0,1.17,.158],[.115,.135,.03],.022,r,{k:.006,turn:[-.05,0,0]});for(let t of[-1,1])e.path([[t*.095,1.28,.16],[t*.115,1.375,.105],[t*.115,1.425,.03]],[.02,.02,.02],r,{k:.004});e.slab([0,.99,.172],[.17,.115,.045],.03,r,{k:.02}),e.layer(),f6(e,-1,[[-.25,1.25,0],[-.29,1.03,.08],[-.085,1.045,.235]],.056,n,t),f6(e,1,[[.25,1.25,0],[.29,1.02,.08],[.085,1.02,.25]],.056,n,t)}),e.sculpt(h6,e=>{p6(e,{skin:t,size:[.142,.176,.146],jaw:[.118,.1],nose:[.022,.034,.004],ears:.01}),e.layer(.0075),e.ball([0,1.7,-.03],[.192,.222,.192],n,{k:0}),e.limb([0,1.84,-.07],[.02,1.9,-.17],.12,.045,n,{k:.09}),e.ball([0,1.52,0],[.142,.1,.135],n,{k:.07}),e.ball([0,1.672,.15],[.138,.174,.21],i,{k:.03,cut:!0})}),{model:e,hue:`#f3e3cf`,neck:[0,1.45,-.01],calm:1,arms:[[-.25,1.27,0],[.25,1.27,0]],face:{eyes:[.05,1.69],eyeSize:[.021,.025],iris:`#4a3a30`,brow:[1.735,.028,.004],browColor:`#8a6a52`,mouth:[1.592,.03],mouthColor:`#a0604c`,cheeks:.35,clarity:.42}}}},v6=new Map;function y6(e){let t=v6.get(e);return t||v6.set(e,t=_6[e]()),t}var b6=`
uniform float uTime;
uniform float uGates[8];
attribute vec3 aAt;
attribute vec3 aDrift;
attribute vec4 aSize; // from, to, life, phase
attribute vec4 aTint;
attribute vec4 aMood; // light, gate, swirl, flicker
varying vec2 vUv;
varying vec4 vTint;
varying float vLight;
varying float vSeed;
varying float vAge;
void main() {
  float age = aSize.z > 0.0 ? fract(uTime / aSize.z + aSize.w) : 0.5;
  float turn = aSize.w * 40.0;
  vec3 p = aAt + aDrift * age;
  float wander = aMood.z * (0.25 + age);
  p += vec3(sin(uTime * 0.7 + turn + age * 5.0), 0.0, cos(uTime * 0.6 + turn * 1.7 + age * 4.0)) * wander;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float scale = length(modelMatrix[0].xyz);
  mv.xy += position.xy * mix(aSize.x, aSize.y, age) * scale;
  gl_Position = projectionMatrix * mv;
  float env = aSize.z > 0.0 ? smoothstep(0.0, 0.18, age) * (1.0 - smoothstep(0.45, 1.0, age)) : 1.0;
  float flick = 1.0 - aMood.w * (0.5 + 0.5 * sin(uTime * 11.0 + turn) * sin(uTime * 7.3 + turn * 2.0));
  vTint = vec4(aTint.rgb, aTint.a * env * flick * uGates[int(aMood.y + 0.5)]);
  if (vTint.a < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vUv = position.xy;
  vLight = aMood.x;
  vSeed = turn;
  vAge = age;
}`,x6=`
uniform float uTime;
varying vec2 vUv;
varying vec4 vTint;
varying float vLight;
varying float vSeed;
varying float vAge;
${h3}
void main() {
  float r = length(vUv);
  float soft = max(0.0, 1.0 - r);
  soft *= soft;
  float puff = vLight < 0.5 ? smoothstep(0.25, 0.85, noise(vec3(vUv * 1.6 + vSeed, uTime * 0.25 + vSeed)) + soft * 0.5) : 1.0;
  float a = vTint.a * soft * puff;
  gl_FragColor = vec4(vTint.rgb * a, a * (1.0 - vLight));
}`,S6=new V;function C6(e){let t=new Eg;t.setAttribute(`position`,new yl(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=(n,r,i)=>t.setAttribute(n,new gd(new Float32Array(e.flatMap(e=>[...i(e)])),r));n(`aAt`,3,e=>e.at),n(`aDrift`,3,e=>e.drift??[0,0,0]),n(`aSize`,4,e=>[e.size[0],e.size[1],e.life??0,e.phase??0]),n(`aTint`,4,e=>(S6.set(e.color),[S6.r,S6.g,S6.b,e.alpha])),n(`aMood`,4,e=>[e.light??0,e.gate??0,e.swirl??0,e.flicker??0]),t.instanceCount=e.length;let r=Array(8).fill(1),i={value:0},a=new fd(t,new oh({vertexShader:b6,fragmentShader:x6,uniforms:{uTime:i,uGates:{value:r}},transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205}));return a.frustumCulled=!1,{mesh:a,gates:r,time:i}}var w6={anselmo:11,iracema:23,irmaos:37,aurelio:41,osvaldo:53,musico:67,voce:79},T6={anselmo:`#6fb0d6`,iracema:`#58bfa8`,irmaos:`#8fb6cf`,aurelio:`#86c2cf`,osvaldo:`#b9ab84`,musico:`#c79a74`,voce:`#d9bd95`};function E6(e){let t=C3(w6[e]+500),n=e===`irmaos`?.46:.3,r=[],i=(e,r)=>{let i=t()*Math.PI*2;return[Math.cos(i)*e*n,r,Math.sin(i)*e*.22]};for(let n=0;n<12;n++)r.push({at:i(1,.55+t()*.35),drift:[0,.3+t()*.25,0],size:[.12,.26],color:T6[e],alpha:.16,light:.45,life:5+t()*4,phase:t(),swirl:.06,gate:0});for(let n=0;n<18;n++)r.push({at:i(.9,.8+t()*.5),drift:[0,.5+t()*.7,0],size:[.1,.3],color:T6[e],alpha:.22,light:.4,life:2.6+t()*2,phase:t(),swirl:.12,gate:1});for(let e=0;e<14;e++)r.push({at:i(1.25,1+t()*.4),drift:[0,.6+t()*.5,0],size:[.011,.005],color:`#ffc885`,alpha:.9,light:1,life:3.4+t()*3,phase:t(),swirl:.07,gate:2});return e===`voce`&&r.push({at:[0,1.72,-.2],size:[.62,.62],color:`#ffce8f`,alpha:.3,light:1,gate:3}),r}function eb(e){let t=new rc,n=e===`irmaos`,r=n?[new a6(y6(`tito`),w6.irmaos),new a6(y6(`nico`),w6.irmaos+1)]:[new a6(y6(e),w6[e])],i=C6(E6(e));if(t.add(...r.map(e=>e.group),i.mesh),n)for(let e of r)e.group.scale.setScalar(.87);let a=1,o=0,s=0;return{group:t,update(e){for(let t of r)t.update(e);if(o=r[0].pose.happy,n){s+=(o-s)*(1-Math.exp(-1.6*e.dt));let t=Math.max(0,Math.sin(e.time*.37))**12;for(let e=0;e<2;e++){let n=r[e],i=e===0?-1:1;n.group.position.set(i*(.32-s*.01),e===0?-.02:.07,0),n.group.rotation.y=i*(.5-s*.86),n.glance=i*(.06-s*.18)-i*t*(1-s)*.75}}i.time.value=e.time,i.gates[0]=Math.min(1,a*1.5),i.gates[1]=4*a*(1-a),i.gates[2]=o*a,i.gates[3]=a*(.85+.15*Math.sin(e.time*.9))},setMood:e=>r.forEach(t=>t.setMood(e)),setTalking(t){n?(r[0].setTalking(t===`tito`),r[1].setTalking(t===`nico`)):r[0].setTalking(t===e)},setPresence(e){a=Math.max(0,Math.min(1,e)),r.forEach(e=>e.setPresence(a))}}}var tb=new z;function nb(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;tb.copy(t),tb[r]=0,tb.normalize();let l=.5*o/(o+s),u=1-tb.angleTo(e)/c;return Math.sign(tb[n])===1?u*l:s/(o+s)+l+l*(1-u)}var rb=class e extends lf{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=nb(m,c,`z`,`y`,i,n),f[a+1]=1-nb(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-nb(m,c,`z`,`y`,i,n),f[a+1]=1-nb(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-nb(m,c,`x`,`z`,i,e),f[a+1]=nb(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-nb(m,c,`x`,`z`,i,e),f[a+1]=1-nb(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-nb(m,c,`x`,`y`,i,e),f[a+1]=1-nb(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=nb(m,c,`x`,`y`,i,e),f[a+1]=1-nb(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ib(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ab(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ab(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ab(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?Sn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yl(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ob=e=>Math.max(0,Math.min(1,e)),sb=(e,t,n)=>{let r=ob((n-e)/(t-e));return r*r*(3-2*r)},cb=(e,t,n)=>e+(t-e)*n,lb=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function ub(e){let t=e>>>0;return(e=0,n=1)=>{t=t+0x6d2b79f5>>>0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,e+((r^r>>>14)>>>0)/4294967296*(n-e)}}var db=(e,t,n)=>(Math.sin(e*1.7+n*2.3+.4)+Math.sin(t*2.9-e*1.1+1.3)+Math.sin(n*1.9+t*1.3+2.1))/3,G=(e,t,n,r=.012,i=1)=>new rb(e,t,n,i,Math.min(r,e/2.01,t/2.01,n/2.01)),K=(e,t=24)=>new ym(e.map(([e,t])=>new R(e,t)),t);function fb(e,t,n,r=6){let i=new z(...e),a=new z(...t).sub(i),o=new uf(n,a.length(),2,r);o.applyQuaternion(new io().setFromUnitVectors(new z(0,1,0),a.normalize()));let s=i.add(new z(...t)).multiplyScalar(.5);return o.translate(s.x,s.y,s.z)}var pb=(e,t,n=6)=>e.slice(1).map((r,i)=>fb(e[i],r,t,n));function mb(e,t,n=8,r=28){let i=[0,t(0,0),0],a=[];for(let o=1;o<=n;o++){let s=o/n;for(let n=0;n<r;n++){let c=n/r*Math.PI*2;i.push(Math.cos(c)*e(c)*s,t(s,c),Math.sin(c)*e(c)*s);let l=1+(o-1)*r+n,u=1+(o-1)*r+(n+1)%r;o===1?a.push(0,u,l):a.push(l-r,u-r,u,l-r,u,l)}}let o=new lu;return o.setAttribute(`position`,new yl(new Float32Array(i),3)),o.setAttribute(`uv`,new yl(new Float32Array(i.length/3*2),2)),o.setIndex(a),o.computeVertexNormals(),o}function hb(e,t,n){let r=[],i=[];for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){r.push(...n(o/e-.5,a/t));let s=a*(e+1)+o;o<e&&a<t&&i.push(s,s+1,s+e+1,s+1,s+e+2,s+e+1)}let a=new lu;return a.setAttribute(`position`,new yl(new Float32Array(r),3)),a.setIndex(i),a.computeVertexNormals(),a}function q(e,{at:t=[0,0,0],turn:n=[0,0,0],scale:r=1}={}){let i=typeof r==`number`?new z(r,r,r):new z(...r);return e.applyMatrix4(new es().compose(new z(...t),new io().setFromEuler(new us(...n)),i))}function J(e,t){let{position:n,normal:r}=e.attributes,i=new Float32Array(n.count*3),a=new V,o=new z,s=new z;typeof t==`string`&&a.set(t);for(let e=0;e<n.count;e++)typeof t!=`string`&&t(o.fromBufferAttribute(n,e),a,s.fromBufferAttribute(r,e)),a.toArray(i,e*3);return e.setAttribute(`color`,new yl(i,3)),e}function gb(e,t){let n=e.attributes.position,r=new z;for(let e=0;e<n.count;e++)t(r.fromBufferAttribute(n,e)),n.setXYZ(e,r.x,r.y,r.z);return e.computeVertexNormals(),e}function _b(e){for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,`color`].includes(t)||e.deleteAttribute(t);return e.index||e.setIndex(Array.from({length:e.attributes.position.count},(e,t)=>t)),e.attributes.uv||e.setAttribute(`uv`,new yl(new Float32Array(e.attributes.position.count*2),2)),e.attributes.color||J(e,`#ffffff`),e.clearGroups(),e}function vb(e){let t=ib(e.map(_b));for(let t of e)t.dispose();return t}function yb(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new z),r=n.y>Math.max(n.x,n.z)*1.4,{position:i,normal:a}=e.attributes,o=new Float32Array(i.count*2);for(let e=0;e<i.count;e++){let[n,s,c]=[i.getX(e),i.getY(e),i.getZ(e)],[l,u,d]=[Math.abs(a.getX(e)),Math.abs(a.getY(e)),Math.abs(a.getZ(e))],f=n,p=s;u>l&&u>d?p=c:l>d&&(f=c),o[e*2]=(r?p:f)*t,o[e*2+1]=(r?f:p)*t}e.setAttribute(`uv`,new yl(o,2))}var bb=class{finishes;parts=new Map;constructor(e){this.finishes=e}add(e,t,n=`#ffffff`,r){r&&q(t,r);let{uv:i}=this.finishes[e];i&&yb(t,i),J(t,n);let a=this.parts.get(e);return a?a.push(t):this.parts.set(e,[t]),this}build(e=!0){let t=new rc;for(let[n,r]of this.parts){let{material:i,cast:a=!0,receive:o=!0}=this.finishes[n],s=new fd(vb(r),i);s.name=n,s.castShadow=a&&e,s.receiveShadow=o,s.matrixAutoUpdate=!1,t.add(s)}return this.parts.clear(),t}},xb=(e,t,n,r,i,a,o=10)=>Array.from({length:o+1},(s,c)=>{let l=(i+(a-i)*c/o)*Math.PI/180;return[e+Math.cos(l)*n,t+Math.sin(l)*r]}),Sb=xb(.32,.5,.32,.5,90,450,20),Cb={A:[[[0,0],[.3,1],[.6,0]],[[.11,.36],[.49,.36]]],B:[[[0,0],[0,1],[.28,1],...xb(.28,.76,.24,.24,90,-90,8),[0,.52]],[[.28,.52],...xb(.3,.26,.28,.26,90,-90,8),[0,0]]],C:[xb(.34,.5,.34,.5,50,310,14)],D:[[[0,0],[0,1],[.2,1],...xb(.2,.5,.38,.5,90,-90,12),[0,0]]],E:[[[.5,1],[0,1],[0,0],[.52,0]],[[0,.52],[.42,.52]]],F:[[[.5,1],[0,1],[0,0]],[[0,.52],[.42,.52]]],G:[[...xb(.34,.5,.34,.5,52,350,16),[.67,.46],[.4,.46]]],H:[[[0,0],[0,1]],[[.55,0],[.55,1]],[[0,.52],[.55,.52]]],I:[[[0,0],[0,1]]],J:[[[.4,1],[.4,.25],...xb(.2,.25,.2,.25,0,-170,8)]],L:[[[0,1],[0,0],[.48,0]]],M:[[[0,0],[.04,1],[.36,.3],[.68,1],[.72,0]]],N:[[[0,0],[0,1],[.55,0],[.55,1]]],O:[Sb],P:[[[0,0],[0,1],[.28,1],...xb(.28,.74,.26,.26,90,-90,8),[0,.48]]],Q:[Sb,[[.4,.22],[.66,-.08]]],R:[[[0,0],[0,1],[.28,1],...xb(.28,.74,.26,.26,90,-90,8),[0,.48]],[[.24,.48],[.56,0]]],S:[[...xb(.28,.75,.26,.25,40,270,10),...xb(.28,.25,.28,.25,90,-140,10)]],T:[[[0,1],[.6,1]],[[.3,1],[.3,0]]],U:[[[0,1],[0,.3],...xb(.28,.3,.28,.3,180,360,10),[.56,1]]],V:[[[0,1],[.3,0],[.6,1]]],X:[[[0,0],[.56,1]],[[0,1],[.56,0]]],Z:[[[0,1],[.52,1],[0,0],[.54,0]]],"´":[[[.1,1.12],[.24,1.28]]],"~":[[[.08,1.14],[.2,1.24],[.38,1.14],[.5,1.24]]],"^":[[[.08,1.12],[.25,1.28],[.42,1.12]]],":":[[[.05,.12],[.05,.14]],[[.05,.62],[.05,.64]]],",":[[[.08,.06],[0,-.14]]]},wb={Á:[`A`,`´`],Ã:[`A`,`~`],É:[`E`,`´`],Ê:[`E`,`^`],Ó:[`O`,`´`],Ç:[`C`,`,`]};function Tb(e,t=.26){let n=[],r=0;for(let i of e){let[e,a]=wb[i]??[i],o=Cb[e];if(!o){r+=.42;continue}let s=a?[...o,...Cb[a]]:o;for(let e of s)n.push(e.map(([e,t])=>[e+r,t]));r+=Math.max(...o.flat().map(([e])=>e))+t}return{strokes:n,width:r-t}}function Eb(e,t,{x:n,y:r,size:i,color:a,line:o,shake:s=0,align:c=`center`,glow:l=0}){let{strokes:u,width:d}=Tb(t),f=c===`center`?n-d*i/2:n;e.save(),Object.assign(e,{strokeStyle:a,lineWidth:o,lineCap:`round`,lineJoin:`round`,shadowColor:a,shadowBlur:l}),u.forEach((t,n)=>{e.beginPath(),t.forEach(([t,a],o)=>{let c=Math.sin(n*7.3+o*1.9)*s,l=Math.cos(n*4.1+o*2.7)*s;e.lineTo(f+t*i+c,r-a*i+l)}),e.stroke()}),e.restore()}function e8(e,t,n,r=sn){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new af(i);return a.colorSpace=na,a.wrapS=a.wrapT=r,a.minFilter=hn,a.anisotropy=4,a}var t8=e=>{let t;return()=>t??=e()},n8=t8(()=>{let e=e8(256,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#4a321f`),r.addColorStop(.45,`#5b3f28`),r.addColorStop(.6,`#2b1c13`),r.addColorStop(1,`#120c09`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=(t,n,r,i,a=1)=>{e.save(),e.translate(t,n),e.scale(a,1);let o=e.createRadialGradient(0,0,0,0,0,r);o.addColorStop(0,i),o.addColorStop(1,`transparent`),e.fillStyle=o,e.fillRect(-r,-r,r*2,r*2),e.restore()};i(t*.25,n*.47,26,`#4f7fb5`,1.5),i(t*.75,n*.45,30,`#c99a63`,1.4);for(let e of[.12,.38,.62,.9])i(t*e,n*.2,13,`#ffe7b8`,1.6)});return e.mapping=303,e}),r8=t8(()=>e8(512,512,(e,t,n)=>{let r=ub(11);e.fillStyle=`#dcd2c6`,e.fillRect(0,0,t,n);for(let i=0;i<260;i++){let i=r(0,n),a=r(.03,.2);e.strokeStyle=`rgba(${r()<.3?`255,245,225`:`70,42,24`},${a})`,e.lineWidth=r(.6,3.4),e.beginPath();let o=r(2,9),s=r(0,6);for(let n=0;n<=t;n+=16)e.lineTo(n,i+Math.sin(n*.012+s)*o);e.stroke()}for(let i=0;i<2;i++){let[i,a]=[r(40,t-40),r(40,n-40)];for(let t=5;t>0;t--)e.strokeStyle=`rgba(70,40,22,${.2-t*.03})`,e.lineWidth=2,e.beginPath(),e.ellipse(i,a,t*5.5,t*2.6,0,0,7),e.stroke()}},ln)),i8=t8(()=>e8(512,512,(e,t,n)=>{let r=ub(23),i=t/4;e.fillStyle=`#8d8a80`,e.fillRect(0,0,t,n);for(let t=0;t<4;t++)for(let n=0;n<4;n++){let a=r(214,244),o=e.createLinearGradient(n*i,t*i,n*i+i,t*i+i);o.addColorStop(0,`rgb(${a+8},${a+5},${a-3})`),o.addColorStop(1,`rgb(${a-14},${a-16},${a-24})`),e.fillStyle=o,e.beginPath(),e.roundRect(n*i+3,t*i+3,i-6,i-6,9),e.fill(),e.strokeStyle=`rgba(255,255,250,0.55)`,e.lineWidth=2,e.beginPath(),e.moveTo(n*i+10,t*i+i-14),e.lineTo(n*i+10,t*i+10),e.lineTo(n*i+i-14,t*i+10),e.stroke()}})),a8=t8(()=>e8(512,512,(e,t)=>{let n=t/2;for(let t=0;t<2;t++)for(let r=0;r<2;r++){e.save(),e.translate(r*n+n/2,t*n+n/2),e.fillStyle=`#e2d6bd`,e.fillRect(-n/2,-n/2,n,n),e.beginPath(),e.rect(-n/2,-n/2,n,n),e.clip();for(let t=0;t<4;t++){e.rotate(Math.PI/2);let t=(t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()};t(n/2,n/2,n*.36,`#1f5a5a`),t(n/2,n/2,n*.27,`#e2d6bd`),t(n/2,n/2,n*.17,`#b8432f`)}for(let t=0;t<8;t++)e.rotate(Math.PI/4),e.fillStyle=t%2?`#1f5a5a`:`#b8432f`,e.beginPath(),e.ellipse(0,-n*(t%2?.2:.17),n*.055,n*(t%2?.17:.13),0,0,7),e.fill();e.fillStyle=`#d9a54a`,e.beginPath(),e.arc(0,0,n*.055,0,7),e.fill(),e.restore(),e.strokeStyle=`rgba(60,48,38,0.55)`,e.lineWidth=3,e.strokeRect(r*n,t*n,n,n)}let r=ub(5);for(let n=0;n<900;n++)e.fillStyle=`rgba(40,28,20,${r(.02,.1)})`,e.fillRect(r(0,t),r(0,t),r(1,8),r(1,5))})),o8=t8(()=>e8(512,512,(e,t,n)=>{let r=ub(41);e.fillStyle=`#e6e2dc`,e.fillRect(0,0,t,n);for(let i=0;i<150;i++){let[i,a,o]=[r(0,t),r(0,n),r(20,90)],s=r()<.5?`255,250,240`:`96,88,80`;for(let r of[-t,0,t])for(let t of[-n,0,n]){let n=e.createRadialGradient(i+r,a+t,0,i+r,a+t,o);n.addColorStop(0,`rgba(${s},0.13)`),n.addColorStop(1,`rgba(${s},0)`),e.fillStyle=n,e.fillRect(i+r-o,a+t-o,o*2,o*2)}}for(let i=0;i<46;i++)e.fillStyle=`rgba(70,62,56,${r(.05,.2)})`,e.fillRect(r(0,t),r(0,n),r(1,2.5),r(12,70))})),s8={board:[0,0,640,448],calendar:[648,0,240,340],easel:[0,456,320,480],radio:[648,348,372,236],clock:[328,456,256,256],fiado:[648,592,372,200],frame:[328,720,300,220]},c8=t8(()=>e8(1024,1024,e=>{let t=ub(77),n=(t,n)=>{let[r,i,a,o]=s8[t];e.save(),e.translate(r,i),e.beginPath(),e.rect(0,0,a,o),e.clip(),n(a,o),e.restore()},r=(n,r)=>{e.fillStyle=`#1d2b2a`,e.fillRect(0,0,n,r);for(let i=0;i<60;i++)e.strokeStyle=`rgba(220,230,220,${t(.015,.06)})`,e.lineWidth=t(6,26),e.beginPath(),e.moveTo(t(0,n),t(0,r)),e.quadraticCurveTo(t(0,n),t(0,r),t(0,n),t(0,r)),e.stroke()},i=(t,n,r,i,a=`#efe9da`,o=5)=>Eb(e,t,{x:n,y:r,size:i,color:a,line:o,shake:1.4});n(`board`,(t,n)=>{r(t,n),i(`PRATO DO DIA`,t/2,92,52,`#f0b64a`,7),e.strokeStyle=`#d8573c`,e.lineWidth=5,e.beginPath();for(let n=90;n<t-90;n+=10)e.lineTo(n,124+Math.sin(n*.09)*5);e.stroke(),i(`O QUE VOCÊ`,t/2,216,50),i(`LEMBRAR`,t/2,296,56),e.strokeStyle=`#efe9da`,e.lineWidth=5,e.beginPath(),e.arc(t/2,368,46,0,Math.PI),e.closePath(),e.stroke();for(let n of[-22,0,22]){e.beginPath();for(let r=0;r<9;r++)e.lineTo(t/2+n+Math.sin(r*.9)*5,356-r*4);e.stroke()}i(`CAFÉ`,118,400,30,`#f0b64a`,4),i(`PÃO`,t-118,400,30,`#f0b64a`,4)}),n(`easel`,(t,n)=>{r(t,n),i(`ABERTO`,t/2,108,54,`#f0b64a`,7),i(`ATÉ`,t/2,200,44),i(`CLAREAR`,t/2,284,46),e.strokeStyle=`#d8573c`,e.lineWidth=7,e.beginPath(),e.arc(t/2,388,34,Math.PI,0),e.stroke();for(let n=0;n<7;n++){let r=Math.PI+n*Math.PI/6;e.beginPath(),e.moveTo(t/2+Math.cos(r)*48,388+Math.sin(r)*48),e.lineTo(t/2+Math.cos(r)*68,388+Math.sin(r)*68),e.stroke()}e.beginPath(),e.moveTo(60,398),e.lineTo(t-60,398),e.stroke()}),n(`calendar`,(t,n)=>{e.fillStyle=`#efe6d2`,e.fillRect(0,0,t,n),e.fillStyle=`#c0432e`,e.fillRect(0,0,t,78),Eb(e,`JUNHO`,{x:t/2,y:58,size:38,color:`#f6ead0`,line:7});let[r,i]=[t/7.6,38];for(let t=0;t<30;t++){let n=10+(t+2)%7*r,a=98+Math.floor((t+2)/7)*i;e.fillStyle=(t+2)%7==0?`#c0432e`:`#4a4038`,e.fillRect(n+7,a+6,14,17),t<12&&(e.strokeStyle=`rgba(192,67,46,0.85)`,e.lineWidth=3,e.beginPath(),e.moveTo(n+2,a+1),e.lineTo(n+27,a+28),e.stroke())}e.strokeStyle=`#1f5a5a`,e.lineWidth=4,e.beginPath(),e.arc(24+0*r,98+2*i+14,18,0,7),e.stroke()}),n(`radio`,(t,n)=>{e.fillStyle=`#b8432f`,e.fillRect(0,0,t,n),e.fillStyle=`#5c1d14`,e.beginPath(),e.roundRect(18,22,170,n-44,18),e.fill(),e.fillStyle=`#e8c88c`;for(let t=0;t<11;t++)for(let n=0;n<9;n++)e.beginPath(),e.arc(34+n*17,38+t*16,4.6,0,7),e.fill();e.fillStyle=`#ffd68a`,e.beginPath(),e.roundRect(206,28,146,66,10),e.fill(),e.fillStyle=`#6b3a1c`;for(let t=0;t<12;t++)e.fillRect(218+t*11,40,3,t%3?14:24);e.fillStyle=`#d43c22`,e.fillRect(272,34,5,54);for(let t of[242,316])e.fillStyle=`#3a1510`,e.beginPath(),e.arc(t,158,31,0,7),e.fill(),e.fillStyle=`#ecd9ae`,e.beginPath(),e.arc(t,154,26,0,7),e.fill(),e.fillStyle=`#7a5a34`,e.fillRect(t-3,130,6,20)}),n(`clock`,(t,n)=>{e.fillStyle=`#f0e8d4`,e.fillRect(0,0,t,n),e.translate(t/2,n/2),e.strokeStyle=`#33403f`,e.lineCap=`round`;for(let t=0;t<12;t++)e.lineWidth=t%3?5:10,e.beginPath(),e.moveTo(0,-112),e.lineTo(0,t%3?-98:-88),e.stroke(),e.rotate(Math.PI/6);let r=(t,n,r,i)=>{e.save(),e.rotate(t),e.strokeStyle=i,e.lineWidth=r,e.beginPath(),e.moveTo(0,12),e.lineTo(0,-n),e.stroke(),e.restore()};r(.09,58,12,`#33403f`),r(1.1,84,8,`#33403f`),r(3.6,88,3,`#c0432e`)}),n(`fiado`,(t,n)=>{e.fillStyle=`#f0e6cc`,e.fillRect(0,0,t,n),e.strokeStyle=`#1f5a5a`,e.lineWidth=9,e.strokeRect(13,13,t-26,n-26),Eb(e,`FIADO SÓ`,{x:t/2,y:92,size:42,color:`#b8432f`,line:8}),Eb(e,`AMANHÃ`,{x:t/2,y:166,size:44,color:`#1f5a5a`,line:8})}),n(`frame`,(t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#f3c27a`),r.addColorStop(.5,`#ee8f62`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#fbe6b0`,e.beginPath(),e.arc(200,96,28,0,7),e.fill(),e.fillStyle=`#2f5a58`,e.beginPath(),e.moveTo(0,120),e.quadraticCurveTo(70,40,130,120),e.fill(),e.fillStyle=`#2b7a80`,e.fillRect(0,116,t,60),e.fillStyle=`#e9cf98`,e.fillRect(0,170,t,60),e.fillStyle=`#7a3a24`,e.beginPath(),e.moveTo(90,142),e.lineTo(180,142),e.lineTo(164,160),e.lineTo(104,160),e.fill(),e.fillStyle=`#f4ead2`,e.beginPath(),e.moveTo(136,138),e.lineTo(136,76),e.lineTo(176,138),e.fill()})})),l8=t8(()=>e8(2048,512,(e,t,n)=>{let r=ub(99),i=[`#6d8f8c`,`#a8685a`,`#c2a36b`,`#5d7896`,`#8c7a9a`,`#7c9a72`],a=-20,o=0;for(;a<t;){let t=r(260,380),s=r(30,150);e.fillStyle=i[o%i.length],e.fillRect(a,s,t,n-s),e.fillStyle=`#d8cdb8`,e.fillRect(a,s,t,14),e.fillRect(a,s+26,t,5),e.fillStyle=`rgba(40,34,40,0.45)`,e.fillRect(a,n-70,t,70);let c=Math.floor(t/110);for(let r=0;r<c;r++){let i=r===o%c,l=a+(r+.5)*t/c,[u,d,f]=[32,s+86,i?n-8:n-150];if(e.fillStyle=`#d8cdb8`,e.beginPath(),e.roundRect(l-u-9,d-12,u*2+18,f-d+20,[38,38,2,2]),e.fill(),e.fillStyle=i?`#3f2a22`:`#111a26`,e.beginPath(),e.roundRect(l-u,d,u*2,f-d,[30,30,0,0]),e.fill(),e.strokeStyle=i?`#271812`:`#8f887a`,e.lineWidth=4,e.beginPath(),e.moveTo(l,d),e.lineTo(l,f),!i)for(let t of[.35,.7])e.moveTo(l-u,d+(f-d)*t),e.lineTo(l+u,d+(f-d)*t);e.stroke(),i||(e.fillStyle=`#2f5552`,e.fillRect(l-u-32,d+8,24,f-d-8),e.fillRect(l+u+8,d+8,24,f-d-8))}a+=t,o++}for(let i=0;i<90;i++)e.fillStyle=`rgba(30,30,40,${r(.04,.16)})`,e.fillRect(r(0,t),r(0,n),r(2,8),r(30,160))})),u8=t8(()=>e8(1024,512,(e,t,n)=>{let r=e=>(e+5)/10*t,i=e=>n-e/5*n,a=(t,n,a,o,s)=>{e.fillStyle=s,e.fillRect(r(t),i(o),r(a)-r(t),i(n)-i(o))};a(-5,0,5,5,`#0c1a22`),a(-3,0,3,4,`#143236`);let o=e.createLinearGradient(0,i(2.6),0,i(0));o.addColorStop(0,`#ffd592`),o.addColorStop(.45,`#f0a858`),o.addColorStop(.62,`#8a4f2a`),o.addColorStop(1,`#4a2a1a`),a(-2.3,0,2.3,2.6,o);for(let e of[-1.3,0,1.3])a(e-.16,2,e+.16,2.3,`#fffbe8`);for(let e=0;e<14;e++)a(-2.6+e*.372,2.4,-2.6+(e+1)*.372,2.85,e%2?`#c9b99a`:`#8f2f20`);a(-1.75,2.98,1.75,3.78,`#3c120c`),Eb(e,`FOGO BAIXO`,{x:r(0),y:i(3.2),size:38,color:`#ffb163`,line:8,glow:14})})),d8=`
uniform float uDone;
uniform vec4 uSoft;
uniform vec4 uGold;
uniform vec3 uChar;
uniform vec3 uFeel;
varying vec3 vFood;
varying vec2 vBias;
float foodHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float foodNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(foodHash(i), foodHash(i + vec3(1,0,0)), f.x), mix(foodHash(i + vec3(0,1,0)), foodHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(foodHash(i + vec3(0,0,1)), foodHash(i + vec3(1,0,1)), f.x), mix(foodHash(i + vec3(0,1,1)), foodHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`,f8=`
float patches = foodNoise(vFood * uFeel.z) * 0.65 + foodNoise(vFood * uFeel.z * 2.7 + 7.0) * 0.35;
float softened = 0.35 * smoothstep(0.1, 0.8, uDone) + 0.65 * smoothstep(0.78, 1.03, uDone);
float browned = smoothstep(1.99, 2.04, uDone) * smoothstep(0.0, 1.0, (uDone - 1.97) * 4.0 + 0.25 + (patches - 0.5) * 0.9 + vBias.x * 0.6) * (1.0 - vBias.y);
float charred = smoothstep(0.0, 1.0, (uDone - 2.97) * 3.4 + 0.5 + (0.5 - patches) * 1.1 + vBias.x * 0.5);
float ash = smoothstep(0.66, 0.86, foodNoise(vFood * uFeel.z * 5.0 + 3.0));
diffuseColor.rgb = mix(diffuseColor.rgb, uSoft.rgb, uSoft.a * softened);
diffuseColor.rgb = mix(diffuseColor.rgb, uGold.rgb * (0.62 + 0.76 * patches) * (1.0 - 0.25 * smoothstep(2.3, 2.95, uDone)), uGold.a * browned);
diffuseColor.rgb = mix(diffuseColor.rgb, uChar * (0.5 + 2.2 * patches * patches) + 0.055 * ash, 0.98 * charred);
`;function p8(e){let{soft:t,softCover:n=.75,gold:r,goldCover:i=.92,char:a=`#1a1210`,rough:o=[.6,.35],grain:s=48}=e,c=new ch({vertexColors:!0,roughness:1,envMap:n8(),envMapIntensity:.7});e.clear&&(c.transparent=!0);let l=new V(t),u=new V(r),d={value:0},f={uDone:d,uSoft:{value:new So(l.r,l.g,l.b,n)},uGold:{value:new So(u.r,u.g,u.b,i)},uChar:{value:new V(a)},uFeel:{value:new z(o[0],o[1],s)}};return c.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFood;
varying vec2 vBias;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFood = position;
vBias = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${d8}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${f8}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(mix(uFeel.x, uFeel.y, softened), 0.72, charred);`)},c.customProgramCacheKey=()=>`food`,{material:c,done:d}}function m8(e,t,n=0){let r=e.attributes.position,i=new Float32Array(r.count*2),a=new z;for(let e=0;e<r.count;e++)a.fromBufferAttribute(r,e),i[e*2]=typeof t==`number`?t:t(a),i[e*2+1]=typeof n==`number`?n:n(a);return e.setAttribute(`uv`,new yl(i,2)),e.userData.browns=!0,e}function h8(e,t){let n=e.clone(),r=n.attributes.position,i=new z;for(let e=0;e<r.count;e++)t(i.fromBufferAttribute(r,e)),r.setXYZ(e,i.x,i.y,i.z);return n.computeVertexNormals(),e.morphAttributes.position=[r],e.morphAttributes.normal=[n.attributes.normal],e}var g8=new Map;function _8(e,t){let n=g8.get(e);return n||g8.set(e,n=t()),n}function v8(e,t,n,r){let i=_8(e,()=>{let e=t();for(let t of e)t.userData.browns||m8(t,0);let n=vb(e);return r?h8(n,r):n}),{material:a,done:o}=p8(n),s=new fd(i,a);return s.castShadow=s.receiveShadow=!0,{mesh:s,cook:e=>void(o.value=e)}}function y8(...e){let t=new rc;return t.add(...e),t}function b8(e,t,n){let r=sb(.02,.07,n);e.visible=r<1,e.scale.setScalar(Math.max(.001,1-r)),t&&(t.visible=r>0,t.scale.setScalar(Math.max(.001,r)))}function x8(e,t){let n=-1,r=e=>{Math.abs(e-n)<1e-4||(n=e,t(e))};return r(0),{object:e,setDoneness:r}}var S8=(e,t,n)=>r=>e*(1+t*(Math.sin(r*3+n)*.5+Math.sin(r*5+n*2.3)*.3+Math.sin(r*2-n)*.4)),C8=(e,t,n,r,i=.12)=>m8(J(mb(S8(e,i,n),(e,n)=>t*Math.sqrt(Math.max(0,1-e**5))+.0012*Math.sin(n*4+e*9),9,36),r),t=>Math.hypot(t.x,t.z)/e-.7),w8=(e,t,n,r,i=.05)=>J(mb(S8(e,.08,n),(e,r)=>t*(Math.cos(e*Math.PI)*.5+.5)+i*t*(1-e)*1.5*db(e*26*Math.cos(r),n,e*26*Math.sin(r)),10,32),r);function T8(e,t,n,r,i,a,o=.5){let s=ub(r);return Array.from({length:e},(r,c)=>{let l=Math.sqrt((c+.5)/e),u=c*2.39996+s(-.2,.2),d=n*(Math.cos(l*Math.PI)*.5+.5)+.004;return m8(J(q(i(c),{at:[Math.cos(u)*t*l,d,Math.sin(u)*t*l],turn:[s(-o,o),s(0,6.3),s(-o,o)]}),a(c)),s(-.45,.45))})}var E8=(e,t)=>{let n=new uf(t,e,2,5);return n.rotateZ(Math.PI/2),n},ex,tx=()=>ex??={solid:new ch({vertexColors:!0,roughness:.42,envMap:n8(),envMapIntensity:.7,side:2}),glass:new ch({vertexColors:!0,roughness:.06,envMap:n8(),envMapIntensity:1.5,transparent:!0,opacity:.26,depthWrite:!1}),sheer:new ch({vertexColors:!0,roughness:.08,envMap:n8(),envMapIntensity:1.3,transparent:!0,opacity:.72})};function nx(e,t,n){let r=new fd(_8(e,()=>vb(n())),tx()[t]);return r.castShadow=t===`solid`,r.receiveShadow=!0,t!==`solid`&&(r.renderOrder=2),r}var rx=(e,t,n,r,i=28)=>[J(K([[e*.42,0],[e*.5,.004],[e*.52,.01],[e*.82,t*.42],[e*.97,t*.86],[e,t]],i),n),J(K([[e,t],[e*.985,t+.004],[e*.95,t+.004],[e*.93,t],[e*.8,t*.5],[e*.4,t*.16],[0,t*.12]],i),(e,n)=>void n.set(e.y>t-.002?r:`#d9d0bf`))],ix=(e,t,n,r)=>[K([[0,0],[e*.8,0],[e*.98,t*.14],[e,t*.4],[e*.86,t*.74],[e*.8,t*.8]],26),K([[e*.8,t*.76],[e*.96,t*.72],[e*1.02,t*.82],[e*.95,t*.95],[e*.82,t*.95],[e*.74,t*.82]],26)].map((e,i)=>{let a=e.attributes.position,o=new z;for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e);let t=Math.atan2(o.z,o.x),n=1+.045*Math.sin(t*5+i)+.03*Math.sin(t*9+o.y*40);a.setXYZ(e,o.x*n,o.y,o.z*n)}return e.computeVertexNormals(),J(e,(e,a)=>void a.set(i===0&&e.y>t*.3&&e.y<t*.48?r:n))}),Y=(e,t=18)=>new Cm(e,t,Math.max(8,Math.round(t*.7))),ax=(e,t,n,r,i,a,o=[0,0,0])=>J(q(G(e,t,n,r,3),{at:i,turn:o}),a),ox=`#c17a35`;function sx(e,t,n,r){let i=e.attributes.position,a=new df(1,1,t,n,3,!0).toNonIndexed(),o=a.attributes.position,s=1+(r-1)*n;for(let e=0;e<o.count;e++){let r=Math.atan2(o.getZ(e),o.getX(e)),a=s+(Math.round(r/(Math.PI*2)*n)%n+n)%n;o.setXYZ(e,i.getX(a),o.getY(e)+t/2,i.getZ(a))}return a.computeVertexNormals(),a}function cx(e,t,n=()=>[1,1]){let r=y8(...e);return x8(y8(r,t.mesh),e=>{b8(r,t.mesh,e);let[i,a]=n(e);t.mesh.scale.x*=i,t.mesh.scale.z*=i,t.mesh.scale.y*=a,t.cook(e)})}var lx=(e,t,n,r,i,a)=>{let o=ub(r);return Array.from({length:e},()=>{let e=o(0,6.3),r=t*Math.sqrt(o(.05,1));return J(q(Y(o(...a),9),{at:[Math.cos(e)*r,n,Math.sin(e)*r],scale:[1,.55,1]}),i)})},ux={soft:`#e2dac6`,softCover:.6,gold:`#e2dac6`,rough:[.25,.2]},dx=(e,t)=>{let n=Array.from({length:22},(e,n)=>{let r=n*.45,i=t*(1-n*.031);return[0,Math.sin(r)*i,Math.cos(r)*i]}),r=[],i=[];n.forEach(([,t,n],a)=>{r.push(-e/2,t,n,e/2,t,n),a&&i.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)});let a=new lu;return a.setAttribute(`position`,new Sl(r,3)),a.setIndex(i),a.computeVertexNormals(),a},fx=()=>gb(Y(1,9),e=>void e.set(e.x*.0112,e.y*.0066,e.z*.0074-.0032*e.x*e.x)),px={pao:function(){let e=e=>{let t=gb(Y(1,30),e=>{let t=1-.3*Math.abs(e.x)**2.4;e.set(e.x*.088,Math.max(e.y,0)*.046*t,e.z*.044*t),e.multiplyScalar(1+.03*db(e.x*60,e.y*60,e.z*60))});J(t,(e,t)=>void t.set(e.y<.005?`#e2a75c`:ox).offsetHSL(0,0,.05*db(e.x*90,e.y*90,e.z*90))),m8(t,-.5);let n=mb(e=>1/Math.hypot(Math.cos(e)/.083,Math.sin(e)/.0395),e=>.003*(1-e**6),8,34);if(gb(n,e=>void(e.y+=.0016*db(e.x*260,3,e.z*260))),J(n,(e,t)=>void t.set(`#f0dfba`).offsetHSL(0,0,.03*db(e.x*300,1,e.z*300))),m8(n,e=>.5*Math.hypot(e.x/.083,e.z/.04)-.2),e)return[q(t,{turn:[Math.PI,0,0],at:[0,.042,0]}),q(n,{at:[0,.042,0]})];let r=mb(e=>1/Math.hypot(Math.cos(e)/.058,Math.sin(e)/.0085),e=>.0475-.004*e,4,20);return gb(r,e=>void(e.y-=1.9*e.x*e.x)),J(r,`#f3d79c`),m8(r,.2),[t,q(r,{turn:[0,.1,0]})]},t=v8(`pao`,()=>[...e(!0).map(e=>q(e,{at:[.004,0,.038],turn:[0,.12,0]})),...e(!1).map(e=>q(e,{at:[-.004,.026,-.036],turn:[.62,.12,0]}))],{soft:`#ecc98a`,softCover:.45,gold:`#ad6a22`,goldCover:.88,rough:[.85,.7],grain:42});return x8(t.mesh,t.cook)},manteiga:function(){let e=v8(`manteiga`,()=>[ax(.1,.05,.062,.007,[-.012,.032,0],`#f7dc6c`),ax(.012,.048,.06,.005,[.052,.031,.002],`#fbe78c`,[0,0,-.16]),ax(.012,.048,.06,.005,[.07,.012,.004],`#fbe78c`,[0,.12,-1.36])],{soft:`#f6cc3c`,gold:`#c08022`,rough:[.5,.2]}),t=nx(`manteiga-papel`,`solid`,()=>[J(q(gb(mb(e=>.088/Math.max(Math.abs(Math.cos(e)),Math.abs(Math.sin(e))*1.25)**.85,e=>.003+.014*e**5,8,40),e=>void(e.y+=.003*db(e.x*90,0,e.z*90))),{turn:[0,.08,0]}),(e,t)=>void t.set(Math.abs(Math.sin(e.x*95))>.86?`#4f9aa0`:`#d8dcd6`))]),n=v8(`manteiga-poca`,()=>{let e=ub(4);return[C8(.092,.012,1.4,`#f6cf45`,.16),...Array.from({length:15},()=>{let t=e(0,6.3),n=.078*Math.sqrt(e(.1,1));return m8(J(q(Y(e(.004,.009),9),{at:[Math.cos(t)*n,.011,Math.sin(t)*n],scale:[1,.55,1]}),`#fff0b4`),-.6)})]},{soft:`#f8c22e`,softCover:.7,gold:`#a8661a`,goldCover:.94,rough:[.2,.08],grain:34});return x8(y8(t,e.mesh,n.mesh),r=>{b8(t,n.mesh,r);let i=sb(.1,1.02,r);e.mesh.visible=i<1,e.mesh.scale.set(cb(1,.55,i),Math.max(.01,1-i),cb(1,.7,i));let a=cb(.25,1,sb(.02,1.02,r))*n.mesh.scale.x;n.mesh.scale.set(a,Math.max(.001,n.mesh.scale.y),a),e.cook(r),n.cook(r)})},queijo:function(){let e=e=>{let t=.092;for(let[n,r]of[[Math.PI,.085],[.62,.05],[-.62,.05]]){let i=Math.cos(e-n);i>.01&&(t=Math.min(t,r/i))}return t},t=v8(`queijo`,()=>{let t=mb(e,()=>.062,8,72),n=sx(t,.062,72,8),r=[[-.03,.063,.012,.012],[.028,.063,-.006,.0095],[0,.063,-.03,.007],[.02,.04,.0395,.011],[-.03,.024,.043,.008],[.05,.022,.018,.007]].map(([e,t,n,r])=>m8(J(q(Y(r,14),{at:[e,t,n],scale:t>.06?[1,.12,1]:[.8,1,.25],turn:t>.06?[0,0,0]:[0,.95,0]}),`#c98713`),.2));return[m8(J(t,`#f8c53a`),.1),m8(J(n,(e,t)=>void t.set(e.x<-.075?`#d9822a`:`#f5bb30`)),0),...r].map(e=>q(e,{turn:[0,-.35,0]}))},{soft:`#fbd04c`,softCover:.6,gold:`#c17c26`,goldCover:.9,rough:[.55,.22],grain:36},t=>{let n=Math.atan2(t.z,t.x),r=Math.min(1,Math.hypot(t.x,t.z)/e(n-.35)),i=S8(.09,.2,2.2)(n)*r*(1.04-.1*(t.y/.062));t.set(Math.cos(n)*i,t.y/.062*(.028*(1-r**5)+.006+.003*db(t.x*120,0,t.z*120)),Math.sin(n)*i)});return x8(t.mesh,e=>{t.mesh.morphTargetInfluences[0]=sb(.35,1.06,e),t.cook(e)})},ovo:function(){let e=e=>gb(Y(e,40),e=>void(e.y*=e.y>0?1.42:1.1)),t=nx(`ovo-casca`,`solid`,()=>{let t=ub(8);return[J(q(e(.048),{at:[-.034,.0525,.012],turn:[.1,0,.12]}),(e,n)=>void n.set(`#cf8f5e`).offsetHSL(0,0,.025*db(e.x*40,e.y*30,e.z*40)+(t()<.03?-.07:0))),J(q(e(.045),{at:[.046,.043,-.014],turn:[1.15,.5,-.4]}),(e,t)=>void t.set(`#e9d3b8`).offsetHSL(0,0,.02*db(e.x*50,e.y*50,e.z*50)))]}),n=S8(.088,.2,3.1),r=v8(`ovo-clara`,()=>[m8(J(mb(n,(e,t)=>.013*Math.sqrt(Math.max(0,1-e**6))+.006*sb(.55,.2,e)+.0025*Math.sin(t*6+e*8)*e,12,48),`#dfe3d2`),0,e=>.96-.96*sb(.7,.97,Math.hypot(e.x,e.z)/n(Math.atan2(e.z,e.x))+.05*db(e.x*130,0,e.z*130)))],{soft:`#e4ddcc`,softCover:.97,gold:`#a8641c`,goldCover:.95,rough:[.12,.38],grain:70,clear:!0}),i=v8(`ovo-gema`,()=>[m8(J(q(Y(.031,22),{scale:[1,.72,1],at:[.006,.016,-.004]}),`#ffa312`),0,.6)],{soft:`#ffab1c`,softCover:.6,gold:`#f08c12`,goldCover:.8,rough:[.1,.16]}),a=y8(r.mesh,i.mesh);return x8(y8(t,a),e=>{b8(t,a,e),r.mesh.material.opacity=cb(.34,1,sb(.15,.95,e)),i.mesh.scale.y=cb(1.05,.72,sb(1.5,3.2,e)),r.cook(e),i.cook(e)})},cebola:function(){let e=e=>{let t=Math.atan2(e.z,e.x),n=1-.4*Math.max(0,e.y)**3,r=1+.018*Math.cos(t*11);e.set(e.x*n*r,e.y>.86?e.y+(e.y-.86)*3.4:e.y*.9,e.z*n*r)},t=[`#f3dfe6`,`#c86a96`,`#f1d5de`,`#b9558a`,`#f4e1e6`,`#c46391`,`#f6e8ea`],n=nx(`cebola-crua`,`solid`,()=>{let n=(e,t)=>void t.set(`#8c2a5a`).offsetHSL(0,0,.05*Math.sin(Math.atan2(e.z,e.x)*22)+.03),r=J(gb(Y(1,40),e),(e,t,r)=>(e.y>1?t.set(`#c79a62`):n(e,t),void 0)),i=gb(Y(1,40),t=>{e(t),t.z=Math.min(t.z,0)});J(i,n);let a=mb(e=>{let[t,n]=[Math.cos(e),Math.sin(e)];return .97*(1-.2*Math.max(0,-n)**3)*(Math.abs(n)>.98?1.05:1)*Math.hypot(t,n*.92)},()=>0,14,40);return J(a,(e,n)=>void n.set(t[Math.min(6,Math.floor(Math.hypot(e.x*.98,e.z)*7.2))])),[q(r,{at:[-.03,.045,-.026],scale:.05,turn:[0,0,.18]}),...[i,q(a,{turn:[Math.PI/2,0,0],at:[0,0,.004]})].map(e=>q(q(e,{scale:.046,turn:[-.72,0,0]}),{at:[.036,.034,.036],turn:[0,.35,0]}))]}),r=v8(`cebola`,()=>{let e=ub(15);return Array.from({length:13},(t,n)=>{let r=q(new wm(e(.018,.043),.0046,7,26,n%3?Math.PI*2:4.4),{scale:[1,e(.82,1),2.1],turn:[Math.PI/2+e(-.3,.3),e(-.2,.2),e(0,6)]}),i=n*2.4,a=.046*Math.sqrt(n/13);return m8(J(q(r,{at:[Math.cos(i)*a,.009+(13-n)*.0022,Math.sin(i)*a]}),n%2?`#f0dbe2`:`#c36592`),e(-.35,.35))})},{soft:`#ecd9b4`,softCover:.82,gold:`#ab6c22`,goldCover:.94,rough:[.4,.18],grain:50});return x8(y8(n,r.mesh),e=>{b8(n,r.mesh,e),r.mesh.scale.y*=cb(1.15,.72,sb(.5,2.1,e)),r.cook(e)})},alho:function(){let e=e=>gb(Y(1,16),t=>{let n=t.y*.5+.5,r=1-.62*n**2;t.set(t.x*r*.62*e+.16*e*n*n,t.y*e,t.z*r*.72*e)}),t=nx(`alho-cabeca`,`solid`,()=>{let e=gb(Y(1,44),e=>{let t=Math.atan2(e.z,e.x),n=Math.max(0,e.y),r=(1+.1*Math.abs(Math.cos(t*4))-.06)*(1-.52*n**2.2);e.set(e.x*r,e.y>.84?e.y*.86+(e.y-.84)*4.6:e.y*.86,e.z*r)});return J(e,(e,t)=>{let n=Math.abs(Math.cos(Math.atan2(e.z,e.x)*4));t.set(e.y>.95?`#cdb48a`:`#e9dfcc`).offsetHSL(n<.25?.93:0,n<.25?.05:0,n<.25?-.14:0)}),[q(e,{scale:.056,at:[-.024,.048,-.02],turn:[.05,.3,.12]})]}),n=v8(`alho`,()=>[[.048,.034,.5,1],[.012,.052,2.1,.92],[-.05,.03,3.9,.96],[-.03,-.036,5.2,.9],[.036,-.03,1.3,1.02],[0,0,.2,.9]].map(([t,n,r,i])=>m8(J(q(q(e(.03*i),{turn:[Math.PI/2-.12,0,0]}),{at:[t,.0185*i,n],turn:[0,r,0]}),(e,t)=>void t.set(`#efe3c8`).offsetHSL(0,0,.03*db(e.x*90,e.y*90,e.z*90))),e=>(e.y-.018)*16)),{soft:`#f3dfa6`,softCover:.75,gold:`#c98a2c`,goldCover:.95,rough:[.5,.22],grain:44});return x8(y8(t,n.mesh),e=>{b8(t,n.mesh,e),e<.05&&(n.mesh.visible=!0,n.mesh.scale.setScalar(1),n.mesh.position.set(0,0,0)),n.cook(e)})},tomate:function(){let e=v8(`tomate`,()=>[m8(J(q((e=>gb(Y(e,34),t=>{let n=Math.atan2(t.z,t.x),r=Math.hypot(t.x,t.z)/e;t.y=t.y*.84-(t.y>0?.2*e*Math.exp(-r*r*9):0);let i=1+.035*Math.cos(n*5)*r;t.x*=i,t.z*=i}))(.052),{at:[-.03,.043,-.02]}),`#d92f1c`),0),m8(((e,t,n)=>{let r=gb(Y(.036,24),e=>void(e.y=Math.min(e.y*.9,.004)));return J(r,(e,t)=>{if(e.y<.003)return void t.set(`#cf2c1c`);let n=Math.hypot(e.x,e.z)/.036,r=Math.atan2(e.z,e.x),i=n>.3&&n<.78&&Math.cos(r*3)>-.2;t.set(n>.88?`#d6301e`:i?`#f0a048`:`#ee6650`)}),q(r,{at:[t,.034,n],turn:[.28,e,.12]})})(.4,.045,.03),.1),...Array.from({length:5},(e,t)=>m8(J(q(q(mb(e=>.026/Math.hypot(Math.cos(e)*.75,Math.sin(e)*3.4),e=>.004-.006*e,4,14),{at:[.016,0,0]}),{turn:[0,t*1.2566+.3,0],at:[-.03,.083,-.02]}),`#3f7a2c`),-.2)),m8(J(fb([-.03,.08,-.02],[-.026,.1,-.016],.0042),`#4b7d33`),-.2)],{soft:`#dd4a20`,softCover:.55,gold:`#8f2410`,goldCover:.86,rough:[.18,.16],grain:30},e=>{let t=Math.atan2(e.z,e.x),n=Math.min(1,Math.hypot(e.x,e.z)/.082),r=S8(.092,.17,5)(t)*n,i=.6+.5*Math.abs(db(e.x*95,e.y*30,e.z*95));e.set(Math.cos(t)*r,Math.min(e.y*.42,.036)*i*Math.sqrt(1.05-n*n),Math.sin(t)*r)});return x8(e.mesh,t=>{e.mesh.morphTargetInfluences[0]=.42*sb(.3,1.05,t)+.58*sb(1.55,2.02,t),e.cook(t)})},banana:function(){let e=(e,t)=>void(e.z-=t*(e.x/.09)**2-t*.45),t=v8(`banana`,()=>[0,1].map(t=>{let n=gb(Y(1,34),t=>{let n=t.x*.086,r=(1-Math.abs(t.x)**5*.4)*.0225;t.set(n,Math.min(t.y*r,.004),t.z*r),e(t,.032)});return J(n,(e,t)=>{let n=Math.abs(e.z+.032*(e.x/.09)**2-.0144);t.set(e.y>.003&&n<.0055?`#e3c178`:`#f5e3ac`)}),m8(n,e=>e.y>.002?.15:-.2),q(n,{at:[0,.0215,t?.034:-.02],turn:[0,t?.1:-.06,0]})}),{soft:`#f6d683`,softCover:.7,gold:`#b56d1e`,goldCover:.94,rough:[.5,.16],grain:40}),n=nx(`banana-casca`,`solid`,()=>[0,1].flatMap(t=>{let n=gb(Y(1,34),t=>{let n=Math.atan2(t.z,t.y),r=Math.hypot(t.y,t.z)*(1+.07*Math.cos(n*5))*.0235,i=Math.abs(t.x)>.8?1-(Math.abs(t.x)-.8)*1.6:1;t.set(t.x*.09,Math.cos(n)*r*i,Math.sin(n)*r*i),e(t,.052)});return J(n,(e,t)=>void t.set(e.x>.081?`#4a3418`:e.x<-.08?`#8f9a3c`:`#f2c21f`).offsetHSL(0,0,db(e.x*200,e.y*200,e.z*160)>.62?-.12:0)),[n,J(fb([-.084,0,-.02],[-.1,.004,-.042],.0062),`#8c8a34`)].map(e=>q(e,{at:t?[0,.022,.03]:[-.002,.036,-.012],turn:t?[0,.12,0]:[-.25,-.05,0]}))}));return x8(y8(n,t.mesh),e=>{b8(n,t.mesh,e),t.mesh.scale.y*=cb(1,.8,sb(.8,2.2,e)),t.cook(e)})},leite:function(){let e=nx(`leite`,`solid`,()=>[J(K([[0,.003],[.036,.003],[.039,.01],[.039,.075],[.031,.094],[.0195,.108],[0,.108]],28),`#f1ede2`),J(K([[.021,.128],[.0245,.129],[.0255,.14],[.023,.147],[0,.149]],24),`#c8402b`),J(q(mb(e=>.02/Math.max(Math.abs(Math.cos(e)),Math.abs(Math.sin(e)))**.6,()=>0,5,28),{turn:[Math.PI/2,0,0]}),`#2f7f86`)].map((e,t)=>t===2?gb(q(e,{at:[0,.044,0]}),e=>void(e.z=Math.sqrt(Math.max(0,.0425**2-e.x*e.x)))):e)),t=nx(`leite-vidro`,`glass`,()=>[J(K([[0,0],[.038,0],[.042,.006],[.042,.077],[.034,.098],[.022,.111],[.021,.13],[.024,.133]],28),`#4a5a5c`)]),n=v8(`leite-poca`,()=>[C8(.088,.024,.7,`#f4f0e6`,.1),...lx(16,.07,.0225,3,`#fffdf4`,[.004,.009])],ux);return e.scale.setScalar(.86),t.scale.setScalar(.86),cx([e,t],n)},peixe:function(){let e=v8(`peixe`,()=>{let e=e=>.047*Math.max(.24,Math.sin(Math.min(1,Math.max(0,(e+.098)/.175))**.72*Math.PI)**.72),t=gb(Y(1,44),t=>{let n=t.x*.096;t.set(n,t.y*.026*Math.min(1,e(n)/.034),t.z*e(n)+.004*Math.sin(n*22))});J(t,(e,t)=>{let n=e.z/.045;t.set(e.x<-.058?`#8fa9b4`:n<-.35?`#456f86`:n>.42?`#ecd3cb`:`#a9c3cb`),e.x>-.05&&e.x<.06&&t.offsetHSL(0,0,.05*Math.sin(e.x*420+Math.cos(e.z*300)*1.4)),Math.abs(e.x+.055+9*e.z*e.z)<.0032&&t.set(`#54707c`);for(let n of[-.018,.012,.042])Math.abs(e.x-n-e.z*.45)<.0036&&Math.abs(e.z)<.03&&t.set(`#f1c9bd`)});let n=(e,t=.005)=>{let n=new cp;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t));let r=q(new xm(n),{turn:[Math.PI/2,0,0]}),i=q(r.clone(),{at:[0,t,0]}),a=q(r,{scale:[1,-1,1]}),o=i.index;for(let e=0;e<o.count;e+=3){let t=o.getX(e);o.setX(e,o.getX(e+1)),o.setX(e+1,t)}return i.computeVertexNormals(),[i,a].map(e=>m8(J(e,(e,t)=>void t.set(`#5f8a9c`).offsetHSL(0,0,.05*Math.sin(e.x*260+e.z*420))),.45))};return[m8(t,e=>(Math.abs(e.z)-.03)*12),...n([[.078,0],[.13,-.05],[.117,0],[.128,.05]]).map(e=>q(e,{at:[0,.002,0]})),...n([[-.04,-.036],[-.012,-.066],[.045,-.05],[.055,-.024]]),...n([[-.005,.038],[.02,.062],[.045,.028]]),...n([[-.036,.004],[-.006,.024],[-.01,.002]]).map(e=>q(e,{at:[0,.025,0],turn:[0,0,-.1]})),m8(J(q(Y(.009,14),{at:[-.07,.0165,-.006],scale:[1,.45,1]}),`#f4efdf`),0,1),m8(J(q(Y(.0052,10),{at:[-.0705,.0195,-.006],scale:[1,.4,1]}),`#11151a`),0,1)].map(e=>q(e,{at:[-.008,.024,.003],turn:[0,.32,0],scale:.92}))},{soft:`#efe6d6`,softCover:.8,gold:`#b9782a`,goldCover:.9,rough:[.22,.5],grain:46});return x8(e.mesh,t=>{e.mesh.scale.set(1,cb(1,1.12,sb(.6,1.1,t)),1),e.cook(t)})},leite_coco:function(){let e=nx(`coco`,`solid`,()=>{let e=ub(6),t=[J(gb(K([[0,0],[.022,.001],[.05,.013],[.069,.036],[.075,.062]],40),e=>{let t=1+.02*db(e.x*170,e.y*60,e.z*170);e.x*=t,e.z*=t}),(e,t)=>void t.set(`#6b4226`).offsetHSL(0,0,.07*Math.sin(Math.atan2(e.z,e.x)*37+e.y*60))),J(K([[.075,.062],[.0745,.065],[.071,.066]],40),`#4b2c1a`),J(K([[.071,.066],[.061,.0665],[.058,.063],[.05,.05]],40),`#f6f1e4`),J(q(mb(()=>.0585,(e,t)=>.0015*Math.sin(e*12+t),6,36),{at:[0,.0585,0]}),`#ece7da`)];for(let n=0;n<22;n++){let n=e(0,6.3),r=e(.014,.05),i=.05+.5*(r-.013);t.push(J(fb([Math.cos(n)*i,r,Math.sin(n)*i],[Math.cos(n+.12)*(i+.008),r+e(-.004,.012),Math.sin(n+.12)*(i+.008)],.0012,4),`#8a5a34`))}let n=J(Y(.041,28),(e,t)=>void t.set(`#74492b`).offsetHSL(0,0,.07*Math.sin(Math.atan2(e.z,e.x)*31+e.y*90))),r=[0,1,2].map(e=>J(q(Y(.0068,10),{at:[Math.cos(e*2.09+.5)*.0145,Math.sin(e*2.09+.5)*.0145,.0375],scale:[1,1,.35]}),`#24130b`));return[...t.map(e=>q(e,{scale:.86,at:[-.018,0,.018]})),...[n,...r].map(e=>q(e,{at:[.046,.041,-.04],turn:[-.5,.35,0]}))]}),t=v8(`coco-poca`,()=>[C8(.088,.024,2.9,`#f1ecdf`,.14),...Array.from({length:9},(e,t)=>J(q(G(.021,.0035,.006,.0016),{at:[Math.cos(t*2.4)*.014*Math.sqrt(t+1)*1.3,.0245,Math.sin(t*2.4)*.014*Math.sqrt(t+1)*1.3],turn:[0,t*1.7,.1]}),`#fffdf5`))],{...ux,soft:`#e2d8be`,gold:`#e2d8be`});return cx([e],t)},dende:function(){let e=nx(`dende`,`solid`,()=>[J(K([[0,.003],[.029,.003],[.032,.01],[.032,.06],[.024,.08],[.0125,.094],[.0115,.108],[0,.108]],26),`#e8590c`),J(K([[.0105,.12],[.0125,.132],[.0145,.148],[.0125,.152],[0,.152]],16),`#b98a56`),J(K([[.0352,.022],[.0356,.024],[.0356,.05],[.0352,.052]],26),(e,t)=>void t.set(e.y<.026||e.y>.048?`#1f5a5a`:`#f0e0b4`)),...[[.056,.03],[.044,.056]].map(([e,t],n)=>J(q(Y(.0165,18),{at:[e,.016,t],scale:[1,.92,1.25],turn:[0,n,0]}),(e,t)=>void t.set(e.y>.024?`#3a120c`:`#d8480f`)))].map((e,t)=>t<3?q(e,{at:[-.014,0,-.008]}):e)),t=nx(`dende-vidro`,`glass`,()=>[q(J(K([[0,0],[.031,0],[.035,.006],[.035,.062],[.026,.084],[.0145,.097],[.0135,.122],[.016,.125]],26),`#5a3a24`),{at:[-.014,0,-.008]})]),n=v8(`dende-poca`,()=>[C8(.09,.011,4.2,`#f07410`,.2),...lx(12,.075,.0105,9,`#ffa02c`,[.003,.007])],{soft:`#ff7a08`,softCover:.6,gold:`#8f3408`,goldCover:.92,rough:[.12,.05],grain:26});return e.scale.setScalar(.88),t.scale.setScalar(.88),cx([e,t],n,e=>[cb(.86,1,sb(.05,1,e)),1])},coentro:function(){let e=v8(`coentro`,()=>{let e=ub(31),t=e=>.0165*(.72+.32*Math.abs(Math.cos(e*1.5))+.09*Math.cos(e*9)),n=[];for(let r=0;r<40;r++){let i=e(-.8,.8),a=e(.012,.085),[o,s,c]=[-.004+a*Math.cos(i),.013+e(0,.048)*(1-Math.abs(i)*.45),a*Math.sin(i)*1.15+e(-.008,.008)],l=[`#3f8f2c`,`#55a838`,`#2f7a28`,`#6cba45`][r%4],u=mb(t,(e,t)=>.004*e*Math.sin(t*3)-.004*e*e,3,27);n.push(m8(J(q(u,{at:[o,s,c],turn:[e(-.6,.6),e(0,6.3),e(-.6,.6)],scale:e(.85,1.25)}),(e,t)=>void t.set(l).offsetHSL(0,0,(e.y-.03)*.9)),e(-.4,.4))),r%3==0&&n.push(J(fb([-.05,.012+e(-.004,.006),e(-.012,.012)],[o,s-.002,c],.0021,5),`#7cb04c`))}for(let t=0;t<11;t++)n.push(J(fb([-.092,e(.004,.018),e(-.022,.022)],[-.04,e(.008,.018),e(-.01,.01)],.0026,5),`#86b957`));return n.push(m8(J(q(new wm(.0145,.0034,6,18),{at:[-.044,.0125,0],turn:[0,Math.PI/2,0],scale:[1,.85,1]}),`#c8432c`),-.5)),n.map(e=>q(e,{turn:[0,.5,0]}))},{soft:`#5f7a22`,softCover:.72,gold:`#54441a`,goldCover:.92,rough:[.55,.5],grain:60},e=>{e.y=.002+e.y*.34,e.x*=.94,e.z*=.94});return x8(e.mesh,t=>{e.mesh.morphTargetInfluences[0]=sb(.3,1.1,t),e.cook(t)})},limao:function(){let e=v8(`limao`,()=>{let e=gb(Y(1,32),e=>{let t=Math.max(0,Math.abs(e.x)-.86);e.set(e.x*.05+Math.sign(e.x)*t*.09,e.y*.041,e.z*.041)});J(e,(e,t)=>void t.set(`#5f9e25`).offsetHSL(0,0,.045*db(e.x*260,e.y*260,e.z*260)));let t=J(gb(Y(.042,32),e=>void(e.y=Math.min(e.y,0))),`#5c9a26`),n=mb(()=>.041,e=>.0015*(1-e**4),14,64);return J(n,(e,t)=>{let n=Math.hypot(e.x,e.z)/.041,r=Math.atan2(e.z,e.x),i=Math.abs(Math.sin(r*4))<.17/Math.max(.25,n*1.6);t.set(n>.93?`#6aa52c`:n>.8||n<.1||i?`#eef2c4`:`#b5d652`)}),[m8(q(e,{at:[-.03,.041,-.026],turn:[0,.5,0]}),-.35),...[m8(t,-.35),m8(n,.12)].map(e=>q(e,{at:[.035,.035,.032],turn:[.42,0,-.14]}))]},{soft:`#b9c23c`,softCover:.42,gold:`#a8701e`,goldCover:.84,rough:[.35,.3],grain:40});return x8(e.mesh,e.cook)},milho:function(){let e=v8(`milho`,()=>{let e=[],t=ub(12);for(let n=0;n<17;n++)for(let r=0;r<14;r++){let i=n/16,a=.03*(1-.55*Math.max(0,i-.62)**1.5*3.6)*(i<.06?.93:1),o=(r+n%2*.12)/14*Math.PI*2,s=q(Y(1,7),{scale:[.0056,.0062,.0068]});e.push(m8(J(q(s,{at:[cb(-.07,.078,i),Math.sin(o)*a,Math.cos(o)*a],turn:[-o,0,0]}),[`#f6c524`,`#f3b81a`,`#fad24a`][Math.floor(t(0,3))]),t(-.35,.35)))}return e.push(m8(J(q(Y(1,16),{scale:[.079,.029,.029],at:[.002,0,0]}),`#c98d1c`),0)),e.map(e=>q(e,{at:[.004,.036,0],turn:[0,.42,0]}))},{soft:`#ffd53a`,softCover:.6,gold:`#ab6c1c`,goldCover:.88,rough:[.45,.2],grain:46}),t=nx(`milho-palha`,`solid`,()=>Array.from({length:5},(e,t)=>{let n=-.5+t*1.02,r=mb(e=>1/Math.hypot(Math.cos(e)/.068,Math.sin(e)/.02),()=>0,6,28);return gb(r,e=>{let n=e.x+.068;e.y=-9*e.z*e.z+.24*n*n*9*.35*(t%2?1:.8)}),J(r,(e,n)=>void n.set(t%2?`#7fae45`:`#9cc25a`).offsetHSL(0,0,.05*Math.sin(e.z*700))),q(r,{at:[-.018,.031,0]}),q(r,{turn:[n,0,0]}),q(r,{at:[.004,.036,0],turn:[0,.42,0]})}).concat(J(q(fb([-.082,.034,0],[-.098,.034,0],.009),{turn:[0,.42,0]}),`#8aa04c`)));return x8(y8(t,e.mesh),n=>{b8(t,null,n),e.cook(n)})},arroz:function(){let e=nx(`arroz-saco`,`solid`,()=>{let e=ub(17);return[...ix(.064,.078,`#b99a6b`,`#2f7276`),...Array.from({length:16},()=>{let t=e(.2,1.9),n=e(.072,.09);return J(q(E8(.0095,.0027),{at:[Math.cos(t)*n,.003,Math.sin(t)*n],turn:[0,e(0,6),0]}),`#f2ecdd`)}),J(q(w8(.056,.022,2,`#e6decb`),{at:[0,.07,0]}),`#ded5c0`),...T8(62,.05,.022,3,()=>E8(.0095,.0028),e=>e%3?`#f4efe2`:`#e9e1cf`).map(e=>q(e,{at:[0,.07,0]}))]}),t=v8(`arroz`,()=>[m8(w8(.084,.034,5,`#d9ceb6`,.12),0),...T8(150,.082,.034,8,()=>E8(.0095,.0033),e=>e%3?`#efe8d8`:`#e2d8c2`)],{soft:`#e8e1cc`,softCover:.9,gold:`#b87c2e`,goldCover:.9,rough:[.7,.4],grain:52});return cx([e],t,e=>[cb(.94,1.04,sb(.3,1.1,e)),cb(.75,1.15,sb(.3,1.1,e))*cb(1,.72,sb(1.8,3.1,e))])},acucar:function(){let e=nx(`acucar-pote`,`solid`,()=>[...rx(.058,.064,(e,t)=>void t.set(e.y>.024&&e.y<.032?`#f2e6cc`:`#c23a28`),`#f2e6cc`),J(q(w8(.053,.034,9,`#f0ece2`),{at:[0,.055,0]}),`#f3f0ea`),ax(.027,.027,.027,.004,[.052,.0135,.052],`#f1ede4`,[0,.4,0]),ax(.027,.027,.027,.004,[.02,.0135,.071],`#e9e4da`,[0,-.3,0]),J(fb([.012,.075,-.004],[.04,.112,-.016],.0034),`#c9c4b8`),J(q(Y(.0085,12),{at:[.042,.115,-.017],scale:[1,1.4,.4]}),`#d8d3c8`)]),t=v8(`acucar`,()=>{let e=ub(13);return[m8(w8(.08,.044,6,`#f1eee6`,.1),e=>Math.hypot(e.x,e.z)*7-.4),...Array.from({length:46},()=>{let t=e(0,6.3),n=Math.sqrt(e());return J(q(G(.0046,.0046,.0046,8e-4,1),{at:[Math.cos(t)*n*.078,.044*(Math.cos(n*Math.PI)*.5+.5)+.002,Math.sin(t)*n*.078],turn:[e(0,3),e(0,3),0]}),`#fbfaf6`)})]},{soft:`#f3dc9c`,softCover:.85,gold:`#bd6c0c`,goldCover:.96,rough:[.85,.05],grain:22},e=>{let t=Math.atan2(e.z,e.x),n=Math.min(1,Math.hypot(e.x,e.z)/.084),r=S8(.092,.18,.4)(t)*n;e.set(Math.cos(t)*r,.014*Math.sqrt(Math.max(0,1.02-n**5)),Math.sin(t)*r)}),n=cx([e],t);return x8(n.object,e=>{t.mesh.morphTargetInfluences[0]=sb(.25,1.02,e),n.setDoneness(e)})},canela:function(){let e=v8(`canela`,()=>{let e=[[-.014,.0145,-.034,.1],[.012,.0145,-.008,.02],[0,.036,-.022,.16]].flatMap(([e,t,n,r])=>[J(dx(.15,.0135),(e,t)=>void t.set(`#a5552a`).offsetHSL(0,0,.045*Math.sin(e.z*900+e.x*40))),J(q(Y(1,14),{scale:[.072,.0095,.0095]}),`#6e3216`)].map(i=>m8(q(i,{at:[e,t,n],turn:[0,r,0]}),0))),t=m8(J(q(new wm(.028,.0032,6,26),{at:[.004,.0245,-.021],turn:[0,Math.PI/2+.1,0],scale:[1,.85,1]}),`#d9c49a`),-.2),n=m8(q(w8(.05,.026,7,`#b8662f`,.14),{at:[.028,0,.044],scale:[1.15,1,.82]}),.1);return[...e,t,n]},{soft:`#cc7a34`,softCover:.7,gold:`#6a3413`,goldCover:.92,char:`#120d0c`,rough:[.9,.75],grain:60});return e.mesh.material.side=2,x8(e.mesh,e.cook)},macarrao:function(){let e=nx(`macarrao-pacote`,`solid`,()=>[J(q(gb(G(.112,.054,.05,.012,5),e=>void(e.z+=e.z>0?.004*Math.sin(e.x*130):0)),{at:[0,.027,-.05]}),(e,t)=>void t.set(e.z>-.031?`#e9b43c`:Math.abs(e.x)<.03&&e.y>.04?`#f4e4bd`:`#c23a28`))]),t=v8(`macarrao`,()=>{let e=[];for(let t=0;t<3;t++)for(let n=0;n<9;n++){let r=-.04+n*.01,i=Array.from({length:27},(e,i)=>[-.052+i*.004,.0075+t*.0125+.0026*Math.sin(i*1.4+n*2+t),r+.0056*Math.sin(i*1.05+n%2*.5+t*1.3)]);e.push(...pb(i,.0033,5).map(e=>m8(J(e,(n+t)%3?`#f2cf74`:`#e9bf5a`),t===2?.1:-.15)))}return e},{soft:`#fbe6a4`,softCover:.85,gold:`#b87a28`,goldCover:.92,rough:[.65,.22],grain:44},e=>{let t=Math.atan2(e.z,e.x)+9*Math.hypot(e.x,e.z)+e.y*14,n=Math.max(Math.abs(e.x)/.054,Math.abs(e.z)/.047),r=.09*Math.min(1,n)**.85;e.set(Math.cos(t)*r,e.y*(.72+.35*(1-r/.09))+.007*(1+Math.sin(t*3+r*160)),Math.sin(t)*r)});return x8(y8(e,t.mesh),n=>{b8(e,null,n),t.mesh.position.set(0,0,.022*(1-sb(.02,.4,n))),t.mesh.morphTargetInfluences[0]=sb(.35,1.05,n),t.cook(n)})},agua:function(){let e=nx(`agua`,`sheer`,()=>[J(K([[0,.006],[.04,.006],[.047,.016],[.05,.05],[.044,.082],[0,.082]],28),`#3f9fd0`)]),t=nx(`agua-jarra`,`glass`,()=>[J(K([[0,0],[.044,0],[.051,.012],[.054,.05],[.046,.088],[.041,.112],[.047,.13],[.0495,.132],[.0475,.134],[.039,.112]],30),`#3f7288`),J(q(new wm(.03,.0062,8,20,3.5),{at:[.05,.072,0],turn:[0,0,-1.75]}),`#3f7288`)]),n=nx(`agua-borda`,`solid`,()=>[J(q(new wm(.0475,.0024,6,34),{at:[0,.133,0],turn:[Math.PI/2,0,0]}),`#d6f3ff`),J(q(new wm(.0445,.003,6,34),{at:[0,.004,0],turn:[Math.PI/2,0,0]}),`#8fd0ee`),...[[-.012,.075,.016,.3],[.016,.07,.004,1.1]].map(([e,t,n,r])=>J(q(G(.022,.022,.022,.004),{at:[e,t,n],turn:[r,r,.2]}),`#dff4fb`))]),r=v8(`agua-poca`,()=>[C8(.09,.018,1.1,`#5fb4d8`,.1),...lx(18,.074,.018,21,`#d8f4ff`,[.004,.0095])],{soft:`#8accdf`,softCover:.55,gold:`#8accdf`,rough:[.06,.06],clear:!0});r.mesh.material.opacity=.6;for(let r of[e,n,t])r.scale.setScalar(.86);return cx([e,n,t],r)},feijao:function(){let e=e=>[`#a8623c`,`#b97248`,`#96502f`][e%3],t=nx(`feijao-tigela`,`solid`,()=>[...rx(.074,.05,(e,t)=>void t.set(e.y>.036&&e.y<.043?`#e9dfc8`:`#24686a`),`#e9dfc8`),J(q(w8(.066,.018,3,`#6a3820`),{at:[0,.036,0]}),`#6a3820`),...T8(58,.062,.018,14,fx,e).map(e=>q(e,{at:[0,.038,0]})),...[[.075,.046],[.05,.075]].map(([t,n],r)=>J(q(fx(),{at:[t,.0066,n],turn:[0,r*1.4,0]}),e(r)))]),n=v8(`feijao`,()=>[m8(w8(.084,.03,3,`#6a3820`,.1),-.1),...T8(84,.08,.03,19,fx,e)],{soft:`#6e2c26`,softCover:.86,gold:`#c08030`,goldCover:.86,rough:[.5,.14],grain:46});return cx([t],n,e=>[cb(.95,1.03,sb(.4,1.1,e)),cb(.85,1.1,sb(.4,1.1,e))])},farinha:function(){let e=nx(`farinha-gamela`,`solid`,()=>[...rx(.076,.046,(e,t)=>void t.set(`#8a5530`).offsetHSL(0,0,.05*Math.sin(e.x*60+e.y*330+2*Math.sin(e.z*70))),`#a86f42`).map((e,t)=>q(t?J(e,`#7a4a2a`):e,{scale:[1.12,1,.92]})),J(q(w8(.069,.042,12,`#edd9a4`,.08),{at:[0,.032,0],scale:[1.12,1,.92]}),(e,t)=>void t.set(`#ecd8a2`).offsetHSL(0,0,.03*db(e.x*500,e.y*500,e.z*500))),J(fb([.022,.066,.012],[.088,.1,.03],.005),`#b57c48`),J(q(Y(.02,16),{at:[.012,.064,.01],scale:[1.2,.62,.9],turn:[0,-.3,.4]}),`#b57c48`)]),t=v8(`farinha`,()=>{let e=ub(28);return[m8(w8(.088,.034,12,`#ead7a4`,.14),0),...Array.from({length:90},()=>{let t=e(0,6.3),n=Math.sqrt(e());return m8(J(q(Y(e(.0014,.0034),6),{at:[Math.cos(t)*n*.088,.034*(Math.cos(n*Math.PI)*.5+.5)+.0016,Math.sin(t)*n*.088]}),`#f3e4ba`),e(-.3,.5))})]},{soft:`#f0d589`,softCover:.7,gold:`#ae732a`,goldCover:.92,rough:[.95,.9],grain:64});return cx([e],t)}},mx=e=>px[e](),hx=e=>new ch({vertexColors:!0,envMap:n8(),envMapIntensity:.4,...e}),gx=()=>({wood:{material:hx({map:r8(),roughness:.55}),uv:.9},tile:{material:hx({map:i8(),roughness:.24,envMapIntensity:.55}),uv:1/.6,cast:!1},floor:{material:hx({map:a8(),roughness:.38}),uv:1/.44,cast:!1},plaster:{material:hx({map:o8(),roughness:.94,envMapIntensity:.15}),uv:.42},matte:{material:hx({roughness:.82,envMapIntensity:.25})},gloss:{material:hx({roughness:.26,envMapIntensity:.8})},metal:{material:hx({roughness:.34,metalness:.85,envMapIntensity:1.7})},print:{material:hx({map:c8(),roughness:.7,envMapIntensity:.15}),cast:!1},cloth:{material:hx({roughness:.95,envMapIntensity:.2,side:2})},glass:{material:hx({roughness:.05,envMapIntensity:1.6,transparent:!0,opacity:.2,depthWrite:!1}),cast:!1,receive:!1},glow:{material:new xu({vertexColors:!0}),cast:!1,receive:!1}});function _x(e,t,n){let[r,i,a,o]=s8[e],s=new bm(t,n),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,(r+c.getX(e)*a)/1024,1-(i+(1-c.getY(e))*o)/1024);return s}var vx=(e,t)=>(n,r)=>void r.set(e).multiplyScalar(t),yx=-.02,bx=-.17,xx=-11.2,Sx=`
float hash1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y);
}
`;function Cx(e,t){let n=vb([q(new bm(26,1.75),{turn:[-Math.PI/2,0,0],at:[0,yx,-3.475]}),q(G(26,.2,.16,.03),{at:[0,-.11900000000000001,-4.42]}),q(new bm(26,5.3),{turn:[-Math.PI/2,0,0],at:[0,bx,-7.05]}),q(G(26,.2,.16,.03),{at:[0,-.11900000000000001,-9.6]}),q(new bm(26,1.8),{turn:[-Math.PI/2,0,0],at:[0,yx,-10.45]})].map(e=>J(e,`#ffffff`))),r=new ch({roughness:.5,envMap:n8(),envMapIntensity:0});r.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{uShop:{value:u8()},uHouses:{value:l8()},uLamps:{value:t}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGround;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGround = position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGround;
uniform float uTime, uDawn, uRain;
uniform sampler2D uShop, uHouses;
uniform vec3 uLamps[2];
${Sx}
vec3 mirrored(vec3 p, vec3 dir, float blur) {
  vec3 sky = mix(vec3(0.010, 0.020, 0.042), mix(vec3(0.95, 0.50, 0.34), vec3(0.42, 0.42, 0.52), clamp(dir.y * 1.4, 0.0, 1.0)), uDawn);
  vec3 col = sky;
  if (dir.z > 0.02) {
    vec3 q = p + dir * ((-2.75 - p.z) / dir.z);
    // The mirror world is squeezed, so the sign shows in the puddles nearest the title camera.
    vec2 uv = vec2((q.x + 5.0) / 10.0, q.y * 1.8 / 5.0);
    float inside = smoothstep(1.0, 0.9, uv.y) * smoothstep(0.0, 0.06, uv.x) * smoothstep(1.0, 0.94, uv.x);
    vec3 shop = textureLod(uShop, uv, blur).rgb;
    shop *= mix(1.05, 0.7, uDawn);
    col = mix(sky * 0.6, shop, inside);
  } else if (dir.z < -0.02) {
    vec3 q = p + dir * ((${xx.toFixed(1)} - p.z) / dir.z);
    vec3 row = textureLod(uHouses, vec2(q.x / 18.0 + 0.5, q.y / 4.5), blur).rgb;
    col = mix(row * mix(vec3(0.04, 0.075, 0.13), vec3(0.75, 0.5, 0.42), uDawn), sky, smoothstep(3.8, 4.4, q.y));
  }
  for (int i = 0; i < 2; i++) {
    vec3 to = uLamps[i] - p;
    float along = dot(to, dir);
    vec3 off = to - dir * along;
    float d2 = dot(off, off);
    if (along > 0.0) col += vec3(1.0, 0.50, 0.13) * (3.2 * exp(-d2 * 26.0) + 0.42 * exp(-d2 * 2.6)) * (1.0 - 0.85 * uDawn);
  }
  return col;
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
bool walk = vGround.z > -4.36 || vGround.z < -9.66;
bool kerb = abs(vGround.z + 4.42) < 0.085 || abs(vGround.z + 9.6) < 0.085;
float puddle = smoothstep(0.47, 0.66, noise2(vGround.xz * vec2(0.75, 1.1) + 3.7) * 0.72 + noise2(vGround.xz * 2.6) * 0.28);
vec3 stone;
float rough;
if (kerb) { stone = vec3(0.16, 0.155, 0.15) * (0.8 + 0.4 * noise2(vGround.xz * 9.0)); rough = 0.35; }
else if (walk) {
  // Calçada portuguesa: small cut stones laid in black and white waves.
  vec2 cell = vGround.xz * 15.0;
  vec2 id = floor(cell + 0.32 * vec2(noise2(floor(cell.yy) + 5.0), noise2(floor(cell.xx) + 9.0)));
  vec2 inCell = abs(fract(cell + 0.32 * vec2(noise2(floor(cell.yy) + 5.0), noise2(floor(cell.xx) + 9.0))) - 0.5);
  float grout = smoothstep(0.5, 0.4, max(inCell.x, inCell.y));
  vec2 at = (id + 0.5) / 15.0;
  float wave = fract((at.y + 0.17 * sin(at.x * 3.6)) / 0.58);
  stone = mix(vec3(0.035, 0.038, 0.042), vec3(0.34, 0.32, 0.29), step(0.5, wave)) * (0.72 + 0.5 * hash1(id)) * (0.45 + 0.55 * grout);
  rough = 0.4;
  puddle *= 0.75;
} else {
  float grit = noise2(vGround.xz * 60.0) * 0.6 + noise2(vGround.xz * 23.0) * 0.4;
  stone = vec3(0.028, 0.031, 0.037) * (0.6 + 0.9 * grit);
  rough = 0.5;
}
float wet = mix(0.55, 1.0, uRain);
diffuseColor.rgb = stone * mix(1.0, 0.62, wet * (0.4 + 0.6 * puddle));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(rough + 0.3, 0.5, puddle * wet);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  // Rings where drops land, on the puddles only.
  vec2 lean = vec2(0.0);
  for (int k = 0; k < 2; k++) {
    vec2 g = vGround.xz * (k == 0 ? 3.4 : 5.2) + float(k) * 11.3;
    vec2 id = floor(g);
    vec2 r2 = hash2(id + floor(uTime * 1.1 + hash1(id) ) );
    float age = fract(uTime * 1.1 + hash1(id));
    vec2 d = fract(g) - 0.25 - 0.5 * r2;
    float dist = length(d);
    float ring = sin((dist - age * 0.36) * 70.0) * smoothstep(0.05, 0.0, abs(dist - age * 0.36)) * (1.0 - age) * (1.0 - age);
    lean += normalize(d + 1e-4) * ring;
  }
  lean *= uRain * (0.03 + 0.10 * puddle);
  float still = mix(1.0, 0.16, puddle);
  lean += (vec2(noise2(vGround.xz * 19.0 + uTime * 0.4), noise2(vGround.xz * 21.0 + 40.0 - uTime * 0.3)) - 0.5) * 0.085 * still;
  vec3 view = normalize(vGround - cameraPosition);
  vec3 n = normalize(vec3(lean.x, 1.0, lean.y));
  vec3 bounce = reflect(view, n);
  bounce.y = abs(bounce.y);
  float blur = mix(3.6, 0.6, puddle);
  vec3 seen = vec3(0.0);
  for (int i = 0; i < 5; i++) seen += mirrored(vGround, normalize(bounce + vec3(0.0, (float(i) - 2.0) * 0.085 * still, 0.0)), blur) * (i == 2 ? 0.28 : 0.18);
  float graze = pow(1.0 - clamp(dot(-view, n), 0.0, 1.0), 3.0);
  totalEmissiveRadiance += seen * wet * mix(0.36, 0.95, puddle) * (0.3 + 0.7 * graze) * (walk ? 1.35 : 1.15);
}`)};let i=new fd(n,r);return i.receiveShadow=!0,i}var wx=()=>new bm(1,1);function Tx(e,t,n){let r=new Eg;r.index=e.index,r.setAttribute(`position`,e.attributes.position),r.instanceCount=t;for(let[e,{size:i,fill:a}]of Object.entries(n)){let n=[];for(let e=0;e<t;e++)a(e,n);r.setAttribute(e,new gd(new Float32Array(n),i))}return r}function Ex(e,t){let n=ub(2024),[r,i,a]=[620,46,150],o=new fd(Tx(wx(),r+i+a,{aDrop:{size:4,fill(e,t){e<r?t.push(n(-7.5,7.5),n(-12.5,-3.95),n(),0):e<r+i?t.push(-2.72+(e-r+n(.2,.8))/i*5.44,-3.83,n(),1):t.push(n(-5,5),e%3?n(-9.5,-3.95):n(-3.95,-3.75),n(),2)}}}),new oh({transparent:!0,depthWrite:!1,uniforms:{...e,uLamps:{value:t}},vertexShader:`
attribute vec4 aDrop;
uniform float uTime, uRain, uDawn; uniform vec3 uLamps[2];
varying vec2 vAt; varying vec4 vTint; varying float vKind;
${Sx}
void main() {
  vAt = position.xy; vKind = aDrop.w;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 p; float alpha;
  if (aDrop.w < 0.5) {
    float speed = 0.95 + 0.4 * aDrop.z;
    float t = fract(uTime * speed + aDrop.z * 17.0);
    p = vec3(aDrop.x + 0.35 * t, 6.4 - 6.6 * t, aDrop.y);
    float near = distance(p, cameraPosition);
    alpha = 0.30 * step(aDrop.z, uRain * 1.02) * smoothstep(0.4, 1.6, near);
    p += right * position.x * (0.005 + 0.0011 * near) + vec3(-0.024, 0.5, 0.0) * position.y;
  } else if (aDrop.w < 1.5) {
    float t = fract(uTime * (0.55 + 0.35 * aDrop.z) + aDrop.z * 9.0) * 1.7;
    float fall = max(0.0, t - 0.95);
    p = vec3(aDrop.x, 2.31 - 4.9 * fall * fall * 1.9, aDrop.y);
    alpha = 0.75 * smoothstep(0.02, 0.4, uRain) * step(-0.1, p.y);
    p += right * position.x * 0.012 + vec3(0.0, 0.022 + 0.11 * fall, 0.0) * position.y;
  } else {
    float beat = uTime * 2.1 + aDrop.z * 31.0;
    float t = fract(beat);
    vec2 jump = hash2(aDrop.xy + floor(beat)) - 0.5;
    p = vec3(aDrop.x + jump.x * 2.0, 0.0, aDrop.y + jump.y * (aDrop.y > -3.96 ? 0.1 : 0.9));
    p.y = (p.z > -4.4 ? ${yx.toFixed(2)} : ${bx.toFixed(2)}) + 0.004;
    float size = 0.016 + 0.03 * sqrt(t);
    alpha = 0.22 * (1.0 - t) * uRain;
    p += right * position.x * size * 1.5 + vec3(0.0, (position.y + 0.5) * size * 1.25 * (1.0 - 0.5 * t), 0.0);
  }
  vec3 tint = mix(vec3(0.42, 0.56, 0.74), vec3(1.0, 0.80, 0.68), uDawn);
  for (int i = 0; i < 2; i++) { vec3 d = p - uLamps[i]; tint += vec3(1.5, 0.78, 0.26) * exp(-dot(d, d) * 0.75) * (1.0 - uDawn); }
  // Lit from the open shop.
  tint += vec3(0.85, 0.48, 0.2) * smoothstep(-7.0, -3.6, p.z) * smoothstep(3.4, 0.8, abs(p.x)) * smoothstep(3.4, 1.0, p.y) * (1.0 - 0.8 * uDawn);
  vTint = vec4(tint, alpha);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
varying vec2 vAt; varying vec4 vTint; varying float vKind;
void main() {
  float a;
  if (vKind < 1.5) a = smoothstep(0.5, 0.1, abs(vAt.x)) * smoothstep(0.5, 0.0, abs(vAt.y));
  else {
    // A tiny crown: two arcs leaning out from where the drop hit.
    vec2 q = vec2(abs(vAt.x) * 2.0, vAt.y + 0.5);
    a = smoothstep(0.16, 0.0, abs(q.y - q.x * (1.5 - q.x * 0.9))) * smoothstep(1.0, 0.5, q.x) + 0.6 * smoothstep(0.12, 0.0, q.y) * smoothstep(1.0, 0.2, q.x);
  }
  if (a * vTint.a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a * vTint.a);
}`}));return o.frustumCulled=!1,o.renderOrder=5,o}function e5(e,t,n){let r=new V,i=new fd(Tx(wx(),e.length,{aAt:{size:4,fill:(t,n)=>n.push(...e[t].at.toArray(),e[t].radius)},aColor:{size:4,fill:(t,n)=>n.push(...r.set(e[t].color).multiplyScalar(e[t].power).toArray(),e[t].candle??3)}}),new oh({transparent:!0,depthWrite:!1,blending:2,uniforms:{...t,uCandles:n},vertexShader:`
attribute vec4 aAt; attribute vec4 aColor; uniform float uTime, uDawn; uniform vec3 uCandles;
varying vec2 vAt; varying vec3 vColor;
void main() {
  vAt = position.xy * 2.0;
  float lit = aColor.w > 2.5 ? 1.0 - 0.75 * uDawn : (aColor.w < 0.5 ? uCandles.x : aColor.w < 1.5 ? uCandles.y : uCandles.z) * (0.9 + 0.1 * sin(uTime * 11.0 + aColor.w * 4.0));
  vColor = aColor.rgb * lit;
  vec4 mv = viewMatrix * vec4(aAt.xyz, 1.0);
  mv.xy += position.xy * 2.0 * aAt.w;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`varying vec2 vAt; varying vec3 vColor; void main() { float d = length(vAt); float a = pow(max(0.0, 1.0 - d), 2.4); gl_FragColor = vec4(vColor * a, 1.0); }`}));return i.frustumCulled=!1,i.renderOrder=6,i}var t5=`#e9dcc0`,n5=`#2c6462`,r5=`#b93624`,i5=`#1c2426`;function a5(e){let t=-2.68;for(let n of[-1,1])e.add(`tile`,G(.86,1.05,.18,.006,1),`#e9e6da`,{at:[n*2.73,.51,t]}),e.add(`gloss`,G(.88,.06,.2,.012),`#24686a`,{at:[n*2.73,1.06,t]}),e.add(`plaster`,G(.86,1.75,.16,.006,1),n5,{at:[n*2.73,1.92,t]}),e.add(`plaster`,G(.12,2.75,.24,.02),t5,{at:[n*2.34,1.36,t]}),e.add(`plaster`,G(.2,4.2,.26,.02),t5,{at:[n*3.12,2.08,t]});e.add(`plaster`,G(6.2,1.34,.18,.01,1),n5,{at:[0,3.37,t]}),e.add(`plaster`,G(4.8,.13,.25,.02),t5,{at:[0,2.74,t]}),e.add(`plaster`,G(6.5,.1,.36,.025),t5,{at:[0,4.05,t]}),e.add(`plaster`,G(6.3,.07,.28,.02),`#cbbd9f`,{at:[0,3.96,t]}),e.add(`plaster`,G(2.6,.3,.2,.02),n5,{at:[0,4.22,t]}),e.add(`plaster`,G(2.8,.09,.32,.025),t5,{at:[0,4.4,t]}),e.add(`matte`,q(new df(.11,.11,4.5,16),{turn:[0,0,Math.PI/2]}),`#7d7668`,{at:[0,2.6,-2.5]}),e.add(`gloss`,G(4.6,.05,.42,.006),`#8d8474`,{at:[0,-.012,-2.62]}),o5(e),s5(e),c5(e),u5(e)}function o5(e){let[t,n]=[16,5.5],r=n/t;for(let i=0;i<t;i++){let t=-n/2+(i+.5)*r,a=i%2?`#d6caae`:r5,o=hb(6,8,(e,t)=>[e*r,-.5*t-.055*Math.sin(t*Math.PI)+.012*Math.cos(e*Math.PI),-t*1.05]);e.add(`cloth`,o,a,{at:[t,2.98,-2.76]});let s=hb(6,6,(e,t)=>[e*r,-t*(.13+.07*Math.sqrt(Math.max(0,1-4*e*e))),-.012*Math.sin(t*3)]);e.add(`cloth`,s,a,{at:[t,2.49,-3.812]})}e.add(`metal`,fb([-2.75,2.48,-3.8],[2.75,2.48,-3.8],.014),`#8d8474`);for(let t of[-2.7,2.7])e.add(`metal`,fb([t,2.48,-3.8],[t,2.25,-2.78],.013),`#8d8474`)}function s5(e){e.add(`wood`,G(3.5,.84,.07,.05,4),`#4a1a12`,{at:[0,3.43,-2.8]}),e.add(`gloss`,G(3.4,.74,.05,.045,4),`#2a100c`,{at:[0,3.43,-2.82]});let[t,n]=[.4,.0165],{strokes:r,width:i}=Tb(`FOGO BAIXO`,.27),a=([e,n])=>[-(e-i/2)*t,3.235+n*t,-2.885];for(let t of r){for(let r of pb(t.map(a),n,8))e.add(`glow`,r,vx(`#ff9a3c`,2.6));for(let n of[t[0],t[t.length-1]]){let[t,r]=a(n);e.add(`metal`,fb([t,r,-2.885],[t,r,-2.8299999999999996],.01),`#6a5a48`)}}let[o,s,c]=[1.62,.29,.1],l=[];for(let[e,t,n]of[[o-c,s-c,0],[-o+c,s-c,90],[-o+c,-s+c,180],[o-c,-s+c,270]])for(let r=0;r<=5;r++){let i=(n+r*18)*Math.PI/180;l.push([e+Math.cos(i)*c,3.43+t+Math.sin(i)*c,-2.875])}l.push(l[0]);for(let t of pb(l,.011,7))e.add(`glow`,t,vx(`#ff2c14`,1.7))}function c5(e){e.add(`plaster`,G(5.2,6.4,.3,.02,1),`#46607a`,{at:[-5.85,3.1,-2.66]}),e.add(`plaster`,G(5.3,.14,.5,.03),`#a9a594`,{at:[-5.85,6.3,-2.7]}),e.add(`plaster`,G(5.2,.1,.38,.02),`#a9a594`,{at:[-5.85,3.35,-2.7]}),e.add(`plaster`,G(5.2,.6,.34,.02,1),`#2f4152`,{at:[-5.85,.28,-2.66]});for(let[t,n,r]of[[-4.05,1.75,1.3],[-5.7,1.75,1.3],[-4.05,4.75,1.5],[-5.7,4.75,1.5],[-7.4,4.75,1.5]])l5(e,t,n,r,`#35564f`);e.add(`plaster`,G(5.4,4.9,.3,.02,1),`#7a4a4c`,{at:[5.95,2.35,-2.66]}),e.add(`plaster`,G(5.6,.13,.46,.03),`#b8a88c`,{at:[5.95,4.78,-2.7]}),e.add(`plaster`,G(5.4,.55,.34,.02,1),`#4a2c30`,{at:[5.95,.26,-2.66]}),e.add(`plaster`,G(2.5,2.7,.36,.02),`#b8a88c`,{at:[4.75,1.33,-2.66]});for(let t=0;t<26;t++)e.add(`metal`,q(new df(.05,.05,2.2,8),{turn:[0,0,Math.PI/2],scale:[1,1,.6]}),t%9==4?`#5c6664`:`#717b78`,{at:[4.75,.05+t*.096,-2.84]});e.add(`gloss`,G(1.7,.42,.08,.03),`#2b4a58`,{at:[4.75,3.3,-2.86]}),l5(e,6.9,1.75,1.3,`#4a3a2c`);let t=(t,n,r)=>{for(let i of pb(Array.from({length:17},(e,i)=>{let a=i/16;return[t[0]+(n[0]-t[0])*a,t[1]+(n[1]-t[1])*a-r*4*a*(1-a),t[2]+(n[2]-t[2])*a]}),.009,4))e.add(`matte`,i,`#0c1012`)};t([-9,5.1,-4.2],[9,5.2,-4.2],.55),t([-9,5.35,-4.25],[9,5.4,-4.25],.6),t([-9,4.85,-4.3],[1.6,4.42,-2.8],.3)}function l5(e,t,n,r,i){e.add(`plaster`,G(.92,r+.18,.08,.02),`#a9a594`,{at:[t,n,-2.84]}),e.add(`gloss`,G(.74,r,.06,.01),`#0e1822`,{at:[t,n,-2.86]});for(let a of[-1,1]){e.add(`wood`,G(.36,r,.05,.01),i,{at:[t+a*.185,n,-2.875]});for(let o=0;o<9;o++)e.add(`wood`,G(.27,.028,.03,.006,1),i,{at:[t+a*.185,n-r/2+.12+o*(r-.24)/8,-2.905],turn:[.5,0,0]})}e.add(`plaster`,G(1.04,.07,.2,.02),`#a9a594`,{at:[t,n-r/2-.1,-2.86]})}function u5(e){let t=yx;for(let n of[-1,1])e.add(`wood`,G(.5,.86,.03,.01),`#8a5530`,{at:[-2.28,t+.42,-3.42-n*.12],turn:[n*.26,.24,0]});e.add(`print`,_x(`easel`,.42,.7),`#ffffff`,{at:[-2.2851,t+.425,-3.56],turn:[.26,Math.PI+.24,0]}),d5(e,[2.55,t,-3.12],.17,.3,61),d5(e,[2.9,t,-3.4],.12,.2,62),e.add(`gloss`,G(.42,.26,.32,.02),`#b93624`,{at:[-2.86,t+.13,-3.1],turn:[0,.2,0]});for(let n=0;n<12;n++)e.add(`gloss`,K([[0,0],[.032,0],[.032,.17],[.013,.23],[.013,.28],[0,.28]],10),n%5?`#5a3218`:`#2d5a3a`,{at:[-3+n%4*.093,t+.08,-3.2+Math.floor(n/4)*.093]});g5(e,f5),g5(e,p5,h5),_5(e,[-3.7,bx,-8.55])}function d5(e,[t,n,r],i,a,o){e.add(`matte`,K([[0,0],[i*.7,0],[i*.95,a*.85],[i*1.05,a*.85],[i*1.05,a],[i*.9,a],[i*.85,a*.86],[0,a*.86]],24),`#a85a36`,{at:[t,n,r]});let s=ub(o);for(let o=0;o<26;o++){let c=s(1.6,3.1)*i,l=mb(e=>1/Math.hypot(Math.cos(e)/.5,Math.sin(e)/.13),()=>0,5,18),u=s(.6,1.2);gb(l,e=>{let t=e.x+.5;e.set(t*c*.8,c*u*(t-.62*t*t),e.z*c*1.2)}),e.add(`cloth`,l,[`#2f6b3c`,`#4a8a45`,`#23573a`][o%3],{at:[t,n+a*.9,r],turn:[0,o*2.4,0]})}}var f5=[3.3,yx,-4.15],p5=[1.55,yx,-9.95],m5=2.86,h5=.84;function g5(e,t,n=1){let[r,i,a]=[0,0,0],o={add:(r,i,a,o={})=>e.add(r,q(i,o),a,{at:t,scale:n})};o.add(`gloss`,K([[0,0],[.16,0],[.17,.05],[.12,.09],[.1,.34],[.07,.4],[.05,.46],[.038,1.1],[.055,1.13],[.038,1.17],[.032,2.5],[.07,2.54],[.05,2.6],[.075,2.66],[0,2.66]],16),i5,{at:[r,i,a]}),o.add(`gloss`,fb([r-.2,i+2.4,a],[r+.2,i+2.4,a],.014),i5);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;o.add(`gloss`,fb([r+Math.cos(t)*.085,i+2.66,a+Math.sin(t)*.085],[r+Math.cos(t)*.15,i+3.03,a+Math.sin(t)*.15],.0085),i5)}o.add(`gloss`,K([[.17,3.02],[.18,3.04],[.12,3.13],[.04,3.2],[.03,3.25],[.018,3.31],[0,3.33]],6),i5,{at:[r,i,a]}),o.add(`glow`,K([[0,2.67],[.078,2.68],[.135,3.02],[0,3.02]],6),vx(`#ffb347`,1.25),{at:[r,i,a]}),o.add(`glow`,Y(.055,12),vx(`#ffe0a0`,6),{at:[r,i+m5,a]})}function _5(e,[t,n,r]){let i=(e,i,a)=>[t+e,n+i,r+a],a=`#c9a53a`;e.add(`gloss`,gb(Y(1,30),e=>void e.set(e.x*1.55,Math.max(e.y,-.2)*.62,e.z*.6)),a,{at:i(0,.5,0)}),e.add(`gloss`,gb(Y(1,30),e=>void e.set(e.x*.92+.06,Math.max(e.y,0)*.86,e.z*.56*(1-.2*Math.max(0,e.y)))),(e,i)=>{let[o,s,c]=[e.x-t-.06,e.y-n-.6,Math.abs(e.z-r)],l=s>.34&&s<.68&&(c>.22?Math.abs(o-.03)>.035:Math.abs(o)>.3);i.set(l?`#1a2a36`:a)},{at:i(0,.6,0)});for(let t of[-.95,.98])for(let n of[-.5,.5])e.add(`gloss`,gb(Y(1,20),e=>void e.set(e.x*.42,Math.max(e.y,0)*.42,e.z*.22)),`#a88628`,{at:i(t,.32,n)}),e.add(`matte`,q(new df(.3,.3,.16,20),{turn:[Math.PI/2,0,0]}),`#15171a`,{at:i(t,.3,n*1.12)}),e.add(`metal`,q(new df(.16,.16,.18,16),{turn:[Math.PI/2,0,0]}),`#cfc7b8`,{at:i(t,.3,n*1.12)});for(let t of[-1.6,1.6])e.add(`metal`,fb(i(t,.36,-.55),i(t,.36,.55),.04,8),`#cfc7b8`);e.add(`matte`,G(.44,.15,.17,.02),`#efe3c8`,{at:i(.06,1.5,0)})}function v5(){let e=[G(4,4.5,.24),G(4,4.5,.24),G(4.7,1.8,.24),G(5.5,.03,1.1),G(6,.1,6.4)],t=[{at:[-4.3,2.2,-2.62]},{at:[4.3,2.2,-2.62]},{at:[0,3.6,-2.62]},{at:[0,2.72,-3.3],turn:[-.44,0,0]},{at:[0,3.15,.6]}],n=new fd(vb(e.map((e,n)=>q(e,t[n]))),new xu({colorWrite:!1,depthWrite:!1}));return n.castShadow=!0,n}function y5(){let[e,t,n]=[`#bd8650`,`#ecd0a4`,`#6f4524`],r=(e,t)=>J(e,(e,n)=>void n.set(typeof t==`string`?t:t(e.x,e.y,e.z)).offsetHSL(0,0,.03*db(e.x*80,e.y*80,e.z*80))),i=(e,t,n,i)=>r(fb(e,t,n,10),i),a=new fd(vb([r(q(Y(1,26),{at:[.05,.115,.03],scale:[.23,.118,.135],turn:[0,-.12,.05]}),(n,r)=>r<.06?t:e),r(q(Y(.118,20),{at:[.19,.105,-.015],scale:[1,.92,1]}),e),r(q(Y(.1,18),{at:[-.1,.112,0],scale:[1,1,1]}),(n,r,i)=>i<-.05&&r<.12?t:e),r(q(Y(.086,24),{at:[-.17,.108,-.125],scale:[1.04,.9,1]}),(n,r,i)=>i<-.17&&r<.115?t:e),r(q(new uf(.041,.045,4,14),{turn:[Math.PI/2-.12,0,0],at:[-.17,.077,-.212]}),t),r(q(Y(.0185,12),{at:[-.17,.095,-.272],scale:[1.25,.9,.8]}),`#1f1512`),...[-1,1].flatMap(e=>[r(q(gb(Y(1,16),e=>void e.set(e.x*.034,e.y*.058,e.z*.014)),{at:[-.17+e*.082,.132,-.105],turn:[.1,e*.5,e*.62]}),n),J(q(new wm(.0135,.0034,6,12,Math.PI),{at:[-.17+e*.036,.121,-.2],turn:[.35,e*-.35,Math.PI]}),`#1f1512`),i([-.17+e*.055,.03,-.09],[-.17+e*.062,.026,-.225],.027,t)]),i([.17,.035,-.1],[.06,.03,-.15],.03,e),...pb([[.29,.06,.02],[.31,.045,-.08],[.25,.038,-.165],[.15,.034,-.195]],.0225,8).map(n=>r(n,n=>n<.19?t:e))]),new ch({vertexColors:!0,roughness:.95}));return a.castShadow=a.receiveShadow=!0,a.position.set(1.22,yx,-3.3),a.rotation.y=.5,a}var[b5,x5,S5]=m3.pan,C5=m3.panRadius,w5=[[.31,1.05,.2],[.44,1.05,.08],[.57,1.05,.21]],T5=[.12,.155,.095];function E5(e){let t=[b5,x5,S5];e.add(`metal`,K([[0,-.016],[C5-.036,-.016],[C5-.014,-.008],[C5+.024,.066],[C5+.032,.074]],56),`#4a4a4c`,{at:t}),e.add(`metal`,K([[C5+.032,.074],[C5+.03,.082],[C5+.022,.082],[C5+.016,.076]],56),`#a09a92`,{at:t}),e.add(`gloss`,K([[C5+.016,.076],[C5+.004,.05],[C5-.012,.01],[C5-.026,.001],[C5*.5,3e-4],[0,0]],56),(e,t)=>{let n=Math.hypot(e.x-b5,e.z-S5);t.set(n>C5-.02?`#43474a`:`#3b3f42`).offsetHSL(0,0,.018*Math.sin(n*260))},{at:t});for(let n of pb([[.3,.055,.1],[.38,.072,.128],[.44,.082,.148]],.0125,8))e.add(`metal`,n,`#4a4a4c`,{at:t});e.add(`wood`,gb(G(.27,.027,.038,.013,4),e=>void(e.z*=1+e.x*.9)),`#7a4524`,{at:[b5+.56,x5+.103,S5+.188],turn:[0,-.32,.12]}),e.add(`metal`,q(new wm(.045,.0085,8,18,Math.PI),{turn:[Math.PI/2,0,Math.PI/2]}),`#4a4a4c`,{at:[b5-C5-.022,x5+.06,S5-.02]})}function e7(e){w5.forEach(([t,n,r],i)=>{let a=T5[i];e.add(`gloss`,K([[0,0],[.035,0],[.052,.011],[.054,.014],[.034,.006],[0,.005]],26),[`#efe3c8`,`#24686a`,`#c23a28`][i],{at:[t,n,r]});let o=ub(80+i),s=K([[.027,.004],[.0245,.012],[.0235,a*.5],[.0235,a-.005],[.021,a],[.012,a-.004],[0,a-.005]],18);e.add(`matte`,s,(e,t)=>void t.set(`#f3dfb4`).lerp(t7,Math.max(0,(e.y-n-a+.05)*12)),{at:[t,n,r]});for(let i=0;i<6;i++){let i=o(0,6.3),s=o(.02,a*.62);for(let o of pb([[Math.cos(i)*.0225,a-.004,Math.sin(i)*.0225],[Math.cos(i)*.0245,a-s,Math.sin(i)*.0245]],.0045,6))e.add(`matte`,o,`#f0d9a8`,{at:[t,n,r]})}for(let i of pb([[0,a-.005,0],[.001,a+.012,0]],.0016,4))e.add(`matte`,i,`#1e1512`,{at:[t,n,r]})})}var t7=new V(`#ffb25e`),n7=()=>K([[.02,0],[.36,.08],[.5,.24],[.42,.46],[.24,.72],[.09,.9],[0,1]],10);function r7(e,t){let n=ub(6),r=new fd(Tx(n7(),30,{aJet:{size:3,fill:(e,t)=>t.push(e/30*Math.PI*2+n(-.05,.05),n(),n(.8,1.15))}}),new oh({transparent:!0,depthWrite:!1,blending:2,uniforms:{...e,uForce:t},vertexShader:`
attribute vec3 aJet; uniform float uTime, uForce; varying float vUp; varying float vSeed;
void main() {
  float t = position.y;
  float lick = 0.82 + 0.18 * sin(uTime * (13.0 + aJet.y * 9.0) + aJet.y * 40.0) + 0.1 * sin(uTime * 31.0 + aJet.y * 90.0);
  float h = uForce * aJet.z * lick;
  float c = cos(aJet.x), s = sin(aJet.x);
  // Out from under the pan first, then up its side.
  float reach = 0.185 + (0.06 + 0.12 * h) * (1.0 - pow(1.0 - t, 1.8));
  float rise = 0.925 + 0.03 * t + 0.115 * h * t * t;
  float wide = 0.036 * (0.55 + 0.6 * h);
  vec3 p = vec3(${b5.toFixed(2)} + c * reach, rise, ${S5.toFixed(2)} + s * reach);
  p += vec3(-s, 0.0, c) * (position.x * wide + 0.012 * t * sin(uTime * 9.0 + aJet.y * 50.0));
  p += vec3(c * 0.4, 0.85, s * 0.4) * position.z * wide * 0.75;
  vUp = t; vSeed = aJet.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
uniform float uForce, uTime; varying float vUp; varying float vSeed;
void main() {
  float orange = smoothstep(0.38, 0.78, vUp + 0.16 * sin(uTime * 17.0 + vSeed * 60.0) * uForce + 0.22 * (uForce - 0.6));
  vec3 col = mix(vec3(0.05, 0.30, 1.55), vec3(1.9, 0.62, 0.10), orange);
  col += vec3(0.25, 0.5, 0.6) * smoothstep(0.2, 0.0, vUp);
  gl_FragColor = vec4(col * smoothstep(0.0, 0.25, uForce) * (1.0 - 0.75 * smoothstep(0.7, 1.0, vUp)) * 0.75, 1.0);
}`}));return r.frustumCulled=!1,r.renderOrder=3,r}function i7(e,t){let n=new fd(Tx(n7(),3,{aWick:{size:4,fill:(e,t)=>t.push(w5[e][0],w5[e][1]+T5[e]+.002,w5[e][2],e)}}),new oh({transparent:!0,uniforms:{...e,uLit:t},vertexShader:`
attribute vec4 aWick; uniform float uTime; uniform vec3 uLit; varying float vUp; varying float vOn;
void main() {
  vOn = aWick.w < 0.5 ? uLit.x : aWick.w < 1.5 ? uLit.y : uLit.z;
  float s = aWick.w * 2.7;
  float tall = 0.062 * vOn * (1.0 + 0.09 * sin(uTime * 9.0 + s) + 0.06 * sin(uTime * 23.0 + s * 3.0));
  float lean = position.y * position.y * 0.008 * (sin(uTime * 2.1 + s) + 0.5 * sin(uTime * 5.3 + s));
  vUp = position.y;
  vec3 p = aWick.xyz + vec3(position.x * 0.021 * vOn + lean, position.y * tall, position.z * 0.021 * vOn);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
varying float vUp; varying float vOn;
void main() {
  if (vOn < 0.02) discard;
  vec3 col = mix(vec3(0.35, 0.45, 1.3), vec3(3.4, 1.75, 0.55), smoothstep(0.02, 0.24, vUp));
  col = mix(col, vec3(3.0, 1.05, 0.2), smoothstep(0.6, 1.0, vUp));
  gl_FragColor = vec4(col, 0.95);
}`}));return n.frustumCulled=!1,n.renderOrder=4,n}var a7=e=>new z(w5[e][0],w5[e][1]+T5[e]+.03,w5[e][2]);function o7(e){let[t,n,r]=[{value:0},{value:0},{value:1}],i=new ch({roughness:.3,transparent:!0,envMap:n8(),envMapIntensity:.35});i.onBeforeCompile=i=>{Object.assign(i.uniforms,e,{uFill:t,uBoil:n,uBody:r}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime, uFill, uBoil; varying vec2 vPool;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPool = position.xz;
transformed.xz *= mix(0.55, 1.0, uFill);
transformed.y = -0.006 + 0.027 * uFill + uBoil * 0.0022 * (sin(position.x * 41.0 + uTime * 6.0) + sin(position.z * 37.0 - uTime * 7.3)) * (1.0 - length(position.xz) * 3.2);`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime, uFill, uBoil, uBody; varying vec2 vPool;
vec2 poolHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// x: rim of a bubble, y: its shine, z: how much foam
vec3 bubbles(vec2 at, float scale, float pace) {
  vec2 g = at * scale, id = floor(g);
  vec3 sum = vec3(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 cell = id + vec2(x, y);
    vec2 h = poolHash(cell);
    float beat = uTime * pace * (0.6 + h.y) + h.x * 9.0;
    float age = fract(beat);
    vec2 mid = cell + 0.5 + 0.32 * (poolHash(cell + floor(beat)) - 0.5);
    float r = 0.44 * smoothstep(0.0, 0.75, age) * step(age, 0.94) * step(h.x, uBoil * 1.05);
    vec2 d = g - mid;
    float dist = length(d);
    sum.x = max(sum.x, smoothstep(0.09, 0.0, abs(dist - r)) * step(0.05, r));
    sum.y = max(sum.y, smoothstep(0.1, 0.0, length(d + r * 0.42)) * step(0.12, r));
    sum.z = max(sum.z, smoothstep(r, r * 0.3, dist) * step(0.05, r));
  }
  return sum;
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float reach = length(vPool) / ${(C5-.012).toFixed(3)};
  vec3 big = bubbles(vPool, 17.0, 1.1), small = bubbles(vPool + 3.1, 34.0, 1.7);
  float rim = max(big.x, small.x * 0.7);
  float foam = smoothstep(0.86, 0.97, reach + 0.05 * sin(atan(vPool.y, vPool.x) * 23.0 + uTime * 0.6)) * (0.25 + 0.75 * uBoil);
  float swirl = 0.5 + 0.5 * sin(reach * 9.0 + atan(vPool.y, vPool.x) * 2.0 + uTime * 0.35);
  vec3 pale = mix(diffuseColor.rgb, vec3(0.62, 0.59, 0.52), 0.45);
  diffuseColor.rgb *= 0.88 + 0.14 * swirl;
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, max(rim * 0.85, foam * 0.8));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.8, big.z * 0.35);
  diffuseColor.rgb += 0.1 * max(big.y, small.y);
  diffuseColor.a = smoothstep(0.0, 0.35, uFill) * max(uBody, max(rim * 0.7, foam * 0.75));
}`)};let a=new fd(mb(()=>C5-.012,()=>0,14,48),i);return a.position.set(b5,x5,S5),a.receiveShadow=!0,a.renderOrder=1,{mesh:a,color:i.color,fill:t,boil:n,body:r}}function s7(e){let t=ub(88),n={value:new z(0,0,.5)},r={value:new z},i=[-.53,1.18,1.17],[a,o,s,c]=[18,14,8,12],l=new fd(Tx(new bm(1,1),a+o+s+c,{aFrom:{size:4,fill(e,n){if(e<a+o){let r=t(0,6.3),i=C5*.75*Math.sqrt(t());n.push(b5+Math.cos(r)*i,x5+.05,S5+Math.sin(r)*i,e<a?0:1)}else if(e<a+o+s)n.push(...i,2);else{let t=e%3;n.push(...a7(t).toArray(),3+t)}}},aSeed:{size:2,fill:(e,n)=>n.push(e<a?e/a:e<a+o?(e-a)/o:e<a+o+s?(e-a-o)/s:e/c,t())}}),new oh({transparent:!0,depthWrite:!1,uniforms:{...e,uFlow:n,uWisps:r},vertexShader:`
attribute vec4 aFrom; attribute vec2 aSeed; uniform float uTime; uniform vec3 uFlow, uWisps;
varying vec2 vAt; varying vec4 vTint; varying float vSeed;
void main() {
  float kind = aFrom.w;
  float slow = kind < 0.5 ? 0.20 : kind < 1.5 ? 0.30 : kind < 2.5 ? 0.28 : 0.42;
  float t = fract(uTime * slow * (0.8 + 0.4 * aSeed.y) + aSeed.x);
  float amount = kind < 0.5 ? uFlow.x : kind < 1.5 ? uFlow.y : kind < 2.5 ? uFlow.z : kind < 3.5 ? uWisps.x : kind < 4.5 ? uWisps.y : uWisps.z;
  float climb = kind < 0.5 ? 0.62 : kind < 1.5 ? 1.0 : 0.3;
  float size = kind < 0.5 ? mix(0.09, 0.30, t) : kind < 1.5 ? mix(0.09, 0.42, t) : kind < 2.5 ? mix(0.025, 0.12, t) : mix(0.012, 0.05, t);
  vec3 p = aFrom.xyz;
  p.y += climb * t;
  p.x += (0.05 * sin(uTime * 0.7 + aSeed.y * 20.0 + t * 4.0) + 0.05 * t * sin(aSeed.y * 40.0)) * climb;
  p.z -= 0.10 * t * climb;
  float fade = smoothstep(0.0, 0.18, t) * smoothstep(1.0, 0.35, t);
  vec3 tint = kind > 0.5 && kind < 1.5 ? mix(vec3(0.075, 0.066, 0.062), vec3(0.17, 0.155, 0.15), t) : vec3(0.74, 0.62, 0.50);
  float thick = kind < 0.5 ? 0.24 : kind < 1.5 ? 1.15 : kind < 2.5 ? 0.30 : 0.55;
  vTint = vec4(tint, thick * fade * amount);
  float a = aSeed.y * 6.28 + t * 1.3;
  vAt = position.xy * 2.0; vSeed = aSeed.y;
  vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * position.xy * size;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  // Never sit on the lens.
  vTint.a *= smoothstep(0.25, 0.7, -mv.z);
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
varying vec2 vAt; varying vec4 vTint; varying float vSeed;
void main() {
  float d = length(vAt * vec2(1.0, 1.15) + 0.1 * vec2(sin(vAt.y * 3.0 + vSeed * 30.0), cos(vAt.x * 3.3 + vSeed * 17.0)));
  float a = pow(max(0.0, 1.0 - d), 1.6) * vTint.a;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vTint.rgb, a);
}`}));return l.frustumCulled=!1,l.renderOrder=7,{mesh:l,flow:n,wisps:r}}var c7=`#efe3c8`,l7=`#24686a`,u7=`#1d4a4c`,d7=`#c23a28`,f7=`#d99a3f`,p7=`#a06a3c`,m7=`#6e4326`,h7=`#b5643c`;function g7(e){e.add(`floor`,G(5.8,.1,6.4,.001,1),`#f2ead8`,{at:[0,-.05,.6]});for(let t of[-1,1])e.add(`tile`,G(.1,1.35,6.4,.002,1),`#f3eee2`,{at:[t*2.9,.675,.6]}),e.add(`gloss`,G(.12,.05,6.4,.01),l7,{at:[t*2.9,1.37,.6]}),e.add(`plaster`,G(.1,1.7,6.4,.002,1),`#e8cd9a`,{at:[t*2.9,2.2,.6]});e.add(`tile`,G(5.8,2.24,.1,.002,1),`#f6f1e6`,{at:[0,1.12,3.75]}),e.add(`gloss`,G(5.8,.1,.02,.004),c7,{at:[0,2.28,3.695]});for(let t=0;t<48;t++)e.add(`gloss`,G(.068,.068,.012,.004,1),t%2?l7:d7,{at:[-2.8+t*.12,2.28,3.684],turn:[0,0,Math.PI/4]});e.add(`plaster`,G(5.8,.75,.1,.002,1),`#2e7270`,{at:[0,2.68,3.75]}),e.add(`wood`,G(5.8,.06,6.4,.002,1),`#6d4830`,{at:[0,3.06,.6]});for(let t=-2;t<3.7;t+=1.05)e.add(`wood`,G(5.7,.13,.12,.015),`#5a3822`,{at:[0,2.97,t]})}function _7(e){e.add(`wood`,G(5.3,.065,.66,.026,3),`#b0713c`,{at:[0,1.0175,.05]}),e.add(`tile`,G(5.2,.8,.06,.004,1),`#66aea6`,{at:[0,.55,-.17]}),e.add(`gloss`,G(5.2,.05,.075,.012),c7,{at:[0,.965,-.17]}),e.add(`gloss`,G(5.2,.16,.08,.01),u7,{at:[0,.08,-.17]}),e.add(`wood`,G(5.2,.92,.04,.006),m7,{at:[0,.5,.3]}),e.add(`metal`,fb([-2.55,.2,-.38],[2.55,.2,-.38],.02,10),`#d8a55a`);for(let t of[-2.2,-.75,.75,2.2])e.add(`metal`,fb([t,.2,-.38],[t,.2,-.17],.014),`#d8a55a`);for(let t of[-1.75,-.88,m3.guest[0],.88,m3.lastStool[0]]){let n=m3.guest[2];e.add(`gloss`,K([[0,.66],[.16,.66],[.178,.68],[.18,.71],[.165,.738],[.09,.75],[0,.752]],28),d7,{at:[t,0,n]}),e.add(`metal`,q(new wm(.176,.011,8,30),{turn:[Math.PI/2,0,0]}),`#e8dcc4`,{at:[t,.672,n]}),e.add(`metal`,K([[.03,.03],[.03,.66]],14),`#d9d0bf`,{at:[t,0,n]}),e.add(`metal`,K([[0,0],[.17,0],[.175,.012],[.06,.04],[.03,.06]],24),`#bfb6a4`,{at:[t,0,n]}),e.add(`metal`,q(new wm(.13,.009,6,24),{turn:[Math.PI/2,0,0]}),`#d9d0bf`,{at:[t,.24,n]}),e.add(`metal`,fb([t-.13,.24,n],[t+.13,.24,n],.007),`#d9d0bf`)}v7(e,-1.78),y7(e,-1.02,.12);let t=1.05;e.add(`metal`,G(.13,.095,.075,.01),`#cfc7b8`,{at:[.94,1.1,.13],turn:[0,-.2,0]}),e.add(`matte`,G(.115,.03,.05,.004),`#f5f0e4`,{at:[.94,1.155,.13],turn:[0,-.2,.03]}),b7(e,[1.12,t,.17],`#b3221a`,`#efe3c8`,.62),b7(e,[1.21,t,.09],`#c98a1e`,`#2d6a3a`,.55),e.add(`gloss`,K([[0,0],[.026,0],[.029,.01],[.022,.055],[0,.055]],16),c7,{at:[1.05,t,.02]});for(let t=0;t<9;t++)e.add(`wood`,fb([1.05+Math.cos(t*2.4)*.008,1.09,.02+Math.sin(t*2.4)*.008],[1.05+Math.cos(t*2.4)*.018,1.1380000000000001,.02+Math.sin(t*2.4)*.018],.0014,4),`#e0bd84`);for(let t=0;t<9;t++)e.add(`cloth`,q(G(.04,.008,.24,.003),{at:[-.16+t*.04,0,0]}),t%2?`#c94a34`:`#eadfc6`,{at:[-.52,1.055,.16],turn:[0,.12,0]});for(let[t,n]of[[-.09,.02],[.02,.05],[.09,-.04]])e.add(`gloss`,K([[.04,0],[.041,.004],[.034,.05],[.022,.062],[0,.063]],20),c7,{at:[-.52+t,1.06,.16+n]}),e.add(`gloss`,q(new wm(.0405,.0022,6,22),{turn:[Math.PI/2,0,0]}),l7,{at:[-.52+t,1.066,.16+n]})}function v7(e,t){let[n,r,i,a]=[1.05,.62,.36,.34];e.add(`metal`,G(r,.05,a,.012),`#d6cbb5`,{at:[t,n+.025,.06]}),e.add(`metal`,G(r,.035,a,.012),`#d6cbb5`,{at:[t,n+i,.06]});for(let o of[-1,1])for(let s of[-1,1])e.add(`metal`,G(.016,i,.016,.004),`#cfc3ab`,{at:[t+o*(r/2-.012),n+i/2,.06+s*(a/2-.012)]});e.add(`glass`,G(r-.02,i-.06,a-.02,.004,1),`#b9d6d2`,{at:[t,n+i/2,.06]}),e.add(`metal`,G(r-.04,.008,a-.05,.003),`#bcb29c`,{at:[t,n+.19,.06]}),e.add(`glow`,G(r-.12,.012,.03,.005),vx(`#ffc470`,1.5),{at:[t,n+i-.026,.06]});let o=ub(3),s=()=>K([[0,0],[.024,.002],[.034,.016],[.031,.034],[.017,.054],[.006,.07],[0,.073]],14);for(let[r,i]of[[.055,10],[.197,8]])for(let a=0;a<i;a++){let c=a%2,l=[`#c98232`,`#b9702a`,`#d6943f`][a%3],u=[t-.235+Math.floor(a/2)*(.47/(i/2-1)),n+r,0+c*.12];r>.1?e.add(`matte`,gb(Y(.036,14),e=>void(e.y=Math.max(e.y*.72,-.012))),(e,t)=>void t.set(`#d9a24e`).offsetHSL(0,0,.05*db(e.x*90,e.y*90,e.z*90)),{at:[u[0],u[1]+.012,u[2]]}):e.add(`matte`,s(),l,{at:u,turn:[o(-.12,.12),o(0,6),o(-.12,.12)],scale:o(.92,1.1)})}}function y7(e,t,n){let r=1.05;e.add(`gloss`,K([[0,0],[.07,0],[.075,.008],[.02,.03],[.02,.07],[.15,.082],[.156,.09],[.15,.094],[0,.092]],34),c7,{at:[t,r,n]});let i=new df(.11,.114,.075,34,1,!1,.75,Math.PI*2-.75);e.add(`matte`,i,(e,t)=>void t.set(e.y>1.214?`#a8622a`:`#e8b84e`),{at:[t,1.181,n]});for(let r of[0,.75])e.add(`matte`,G(.11,.074,.003,.001,1),`#f0c860`,{at:[t+Math.sin(r)*.055,1.181,n+Math.cos(r)*.055],turn:[0,r-Math.PI/2,0]});e.add(`glass`,K([[.14,.094],[.142,.17],[.128,.225],[.08,.262],[.012,.274]],34),`#c4dedb`,{at:[t,r,n]}),e.add(`gloss`,Y(.017,14),d7,{at:[t,1.338,n]})}function b7(e,t,n,r,i){e.add(`gloss`,K([[0,0],[.038,0],[.042,.008],[.042,.13],[.03,.17],[.014,.195],[.013,.235]],18),n,{at:t,scale:i}),e.add(`gloss`,K([[.0175,.225],[.0175,.262],[.012,.27],[0,.27]],14),r,{at:t,scale:i}),e.add(`matte`,K([[.0428,.04],[.0432,.044],[.0432,.1],[.0428,.104]],18),c7,{at:t,scale:i})}function x7(e){let[t,n]=[-.26,1.46];e.add(`gloss`,G(n,.8,.9,.03,3),`#d9cdb2`,{at:[t,.46,1.18]}),e.add(`gloss`,G(n-.1,.07,.8,.01),`#3a2c24`,{at:[t,.045,1.18]});let r=new cp,[i,a,o,s,c]=[t-n/2-.01,t+n/2+.01,.715,1.66,.04];r.moveTo(i+c,o).lineTo(a-c,o).quadraticCurveTo(a,o,a,o+c).lineTo(a,s-c).quadraticCurveTo(a,s,a-c,s).lineTo(i+c,s).quadraticCurveTo(i,s,i,s-c).lineTo(i,o+c).quadraticCurveTo(i,o,i+c,o);let l=[[m3.pan[0],m3.pan[2],.385],[-.69,1.12,.2]];for(let[e,t,n]of l)r.holes.push(new cp().absarc(e,t,n,0,Math.PI*2,!0));let u=q(q(new xm(r,40),{scale:[1,-1,1]}),{turn:[-Math.PI/2,0,0]}),d=u.index;for(let e=0;e<d.count;e+=3){let t=d.getX(e);d.setX(e,d.getX(e+1)),d.setX(e+1,t)}u.computeVertexNormals(),e.add(`gloss`,u,`#c6b99a`,{at:[0,.95,0]}),e.add(`gloss`,G(a-i,.05,.02,.008),`#c6b99a`,{at:[t,.925,s-.004]}),e.add(`gloss`,G(a-i,.05,.02,.008),`#c6b99a`,{at:[t,.925,o+.004]});for(let[t,n,r]of l){e.add(`gloss`,K([[r+.014,0],[r+.006,.004],[r,0],[r*.97,-.02],[r*.8,-.05],[0,-.05]],44),(e,t)=>void t.set(e.y>.948?`#cdbf9f`:`#221d1b`),{at:[t,.95,n]}),e.add(`metal`,K([[0,0],[r*.56,0],[r*.6,.012],[r*.55,.026],[r*.3,.03],[0,.03]],30),`#8d8478`,{at:[t,.9,n]});for(let i=0;i<6;i++){let a=i/6*Math.PI*2+.26,[o,s]=[Math.cos(a),Math.sin(a)];e.add(`metal`,G(r*.72,.016,.014,.004),`#2b2826`,{at:[t+o*r*.68,.966,n+s*r*.68],turn:[0,-a,0]}),e.add(`metal`,G(.014,.022,.014,.003),`#2b2826`,{at:[t+o*r*1.02,.96,n+s*r*1.02],turn:[0,-a,0]})}}for(let n=0;n<5;n++)e.add(`gloss`,q(new df(.03,.034,.035,18),{turn:[Math.PI/2,0,0]}),d7,{at:[t-.5+n*.25,.83,1.65]});let[f,p]=[-.69,1.12];e.add(`gloss`,K([[0,.98],[.1,.98],[.108,.99],[.1,1.08],[.076,1.17],[.072,1.18]],28),d7,{at:[f,0,p]}),e.add(`gloss`,K([[.074,1.18],[.076,1.187],[.05,1.205],[.012,1.214],[.01,1.224],[.016,1.236],[0,1.244]],24),(e,t)=>void t.set(e.y>1.216?`#2b1d18`:c7),{at:[f,0,p]}),e.add(`gloss`,q(new wm(.1015,.0035,6,30),{turn:[Math.PI/2,0,0]}),c7,{at:[f,1.075,p]});for(let t of pb([[f+.088,1.04,p+.02],[f+.13,1.085,p+.04],[f+.15,1.15,p+.048],[f+.168,1.166,p+.054]],.0135,8))e.add(`gloss`,t,d7);for(let t of pb([[f-.07,1.15,p-.01],[f-.13,1.16,p-.02],[f-.155,1.11,p-.025],[f-.13,1.04,p-.02],[f-.096,1.03,p-.01]],.0085,8))e.add(`gloss`,t,`#2b1d18`)}function S7(e){for(let[t,n]of[[-2.8,-1.01],[.49,2.8]]){let[r,i]=[(t+n)/2,n-t];e.add(`wood`,G(i,.05,.92,.014,3),`#c08a54`,{at:[r,.93,1.18]}),e.add(`gloss`,G(i-.04,.82,.84,.01),u7,{at:[r,.48,1.18]})}let t=.955;e.add(`wood`,G(.42,.026,.28,.012,3),`#d8a468`,{at:[.92,.968,1.2],turn:[0,.16,0]}),e.add(`metal`,gb(G(.2,.003,.034,.001,1),e=>void(e.z+=e.x>.05?(e.x-.05)*.12:0)),`#e2ddd2`,{at:[.86,.984,1.29],turn:[0,.35,0]}),e.add(`wood`,G(.105,.017,.024,.007),`#4a2a1a`,{at:[.72,.989,1.34],turn:[0,.35,0]});for(let[t,n,r]of[[.99,1.13,.037],[1.05,1.2,.034]]){e.add(`gloss`,gb(Y(r,20),e=>void(e.y*=.84)),`#d23420`,{at:[t,.981+r*.8,n]});for(let i=0;i<5;i++)e.add(`matte`,G(r*.6,.002,r*.16,8e-4,1),`#4c8434`,{at:[t+Math.cos(i*1.257)*r*.3,.981+r*1.58,n+Math.sin(i*1.257)*r*.3],turn:[0,-i*1.257,0]})}for(let t=0;t<9;t++)e.add(`matte`,Y(.006,7),t%2?`#5fa63c`:`#3f8a30`,{at:[.84+.05*Math.sin(t*2.1),.983,1.16+.035*Math.cos(t*3.3)],scale:[1,.35,1.5]});for(let n of rx(.13,.075,l7,c7))e.add(`gloss`,n,(e,t)=>void t.set(e.y>1.021?c7:l7),{at:[1.4,t,1.2]});for(let[n,r,i]of[[-.05,.05,.02],[.04,.052,.045],[.03,.055,-.045],[-.03,.055,-.055],[0,.098,0]])e.add(`gloss`,gb(Y(.037,18),e=>void(e.x*=1.16)),`#5d9a2a`,{at:[1.4+n,t+r,1.2+i],turn:[0,n*40,i*8]});e.add(`gloss`,K([[0,0],[.055,0],[.057,.004],[.057,.13],[.054,.132],[.05,.128],[.05,.02]],22),(e,t)=>void t.set(e.y>1&&e.y<1.045?c7:d7),{at:[.66,t,.92]});for(let[n,r,i,a]of[[-.02,0,.29,`#c79257`],[.022,.012,.27,`#a86c3a`],[.002,-.022,.31,`#d8a468`]])e.add(`wood`,fb([.66+n*.5,.975,.92+r],[.66+n*2.2,t+i,.92+r*2],.0065),a),e.add(`wood`,Y(.024,12),a,{at:[.66+n*2.35,t+i+.015,.92+r*2.1],scale:[1,1.4,.45]});b7(e,[.8,t,.88],`#b98a1c`,`#2d6a3a`,1.05),e.add(`gloss`,K([[0,0],[.06,0],[.064,.01],[.06,.09],[.045,.1],[0,.1]],24),`#c9c0ac`,{at:[1.12,t,.9]}),e.add(`wood`,K([[.052,.098],[.052,.112],[.01,.116],[.013,.13],[0,.134]],20),p7,{at:[1.12,t,.9]}),C7(e,[-1.42,t,1.2]);for(let n=0;n<5;n++)for(let r of rx(.092,.055,c7,l7))e.add(`gloss`,r,(e,r)=>void r.set(e.y>t+n*.021+.047?l7:`#e8dcc2`),{at:[-1.92,t+n*.021,1.12],turn:[0,n,0]});for(let t=0;t<7;t++)e.add(`cloth`,q(G(.029,.026,.15,.008,2),{at:[-.087+t*.029,0,0]}),t%3==1?`#24686a`:`#eadfc6`,{at:[-1.13,.968,.92],turn:[0,.2,0]})}function C7(e,[t,n,r]){for(let i=0;i<6;i++)e.add(`wood`,q(new wm(.135+i*.008,.0085,6,30),{turn:[Math.PI/2,0,0],scale:[1.25,1,.9]}),i%2?`#c08a4c`:`#a87238`,{at:[t,n+.01+i*.014,r]});e.add(`wood`,mb(()=>.17,()=>0,3,24),`#8a5a2e`,{at:[t,n+.012,r],scale:[1.1,1,.8]}),e.add(`cloth`,mb(e=>.2+.024*Math.sin(e*6),(e,t)=>.012+.1*e*e-.09*Math.max(0,e-.8)*3+.006*Math.sin(t*6),8,40),(e,t)=>void t.set(Math.abs(Math.sin(e.x*48))>.86||Math.abs(Math.sin(e.z*48))>.86?`#d9573f`:`#f3ead6`),{at:[t,n+.012,r],scale:[1.04,1,.78]});for(let[i,a,o,s,c]of[[-.075,.07,-.03,.5,`#c98a45`],[.055,.072,-.045,-.3,`#d6994e`],[.075,.07,.04,.35,`#bf7c38`],[-.06,.074,.05,-.2,`#d39248`],[0,.11,0,.12,`#cb8c44`]])e.add(`matte`,gb(Y(1,22),e=>{let t=1-.3*Math.abs(e.x)**2.4;e.set(e.x*.082,e.y*.036*t,e.z*.04*t)}),(e,l)=>void l.set(Math.abs(e.z-r-o+(e.x-t-i)*Math.sin(s))<.007&&e.y>n+a+.026?`#f2d8a2`:c),{at:[t+i,n+a,r+o],turn:[0,s,0]})}function w7(e){let[t,n]=[.92,3.42];e.add(`gloss`,G(4.35,.055,.6,.014,3),`#e9dfc9`,{at:[-.68,t-.0275,n]}),e.add(`cloth`,G(2,.76,.02,.004,1),u7,{at:[-1.8,.46,n-.2]});for(let t=0;t<52;t++){let r=-2.8+t*.0385;e.add(`cloth`,K([[.024,.1],[.021,.5],[.017,.82]],8),t%2?d7:`#f0e4cb`,{at:[r,0,n-.245],scale:[1,1,.8]})}e.add(`metal`,fb([-2.82,.83,n-.25],[-.8,.83,n-.25],.007),`#d8a55a`);for(let t=0;t<4;t++){let r=-.51+t*.555;e.add(`gloss`,G(.54,.76,.05,.012),`#3f8583`,{at:[r,.46,n-.25]}),e.add(`gloss`,G(.4,.6,.02,.01),`#357573`,{at:[r,.46,n-.275]}),e.add(`metal`,Y(.017,12),`#e0b060`,{at:[r+(t%2?.21:-.21),.62,n-.295]})}T7(e,[1.08,t,n-.02]),E7(e,[.42,t,n-.04]),e9(e,[-.18,t,n-.02]),t9(e,[-.82,t,n]);for(let n of pb([[-1.62,t,3.62],[-1.62,t+.24,3.62],[-1.62,t+.29,3.57],[-1.62,t+.28,3.46],[-1.62,t+.23,3.43]],.013,8))e.add(`metal`,n,`#d9d0bf`);e.add(`gloss`,G(.5,.012,.36,.006),`#9c9484`,{at:[-1.62,t+.002,3.36]}),n9(e,[-2.42,t,n]);for(let[t,n,r]of[[1.52,-1.05,1.32],[1.92,-1.05,1.32]]){e.add(`wood`,G(r-n,.032,.2,.008,3),`#a56c3b`,{at:[(n+r)/2,t,3.59]});for(let i of[n+.14,(n+r)/2,r-.14])e.add(`metal`,fb([i,t-.018,3.52],[i,t-.13,3.68],.007),`#3a3330`),e.add(`metal`,fb([i,t-.018,3.68],[i,t-.14,3.68],.007),`#3a3330`)}r9(e,1.536),i9(e,1.936);for(let t=0;t<6;t++){let n=.98-t*.2,r=[d7,c7,l7,f7,c7,d7][t];e.add(`gloss`,K([[0,0],[.034,0],[.038,.006],[.038,.07],[.036,.073],[.034,.07]],20),r,{at:[n,1.37,3.54],turn:[.22,0,.3]}),e.add(`gloss`,new wm(.022,.0055,6,16),r,{at:[n-.034,1.418,3.54],turn:[0,0,.3]}),e.add(`metal`,fb([n-.03,1.44,3.54],[n-.028,1.51,3.54],.0035),`#d8a55a`)}a9(e,1.93);let r=(t,n,r=0)=>e.add(`print`,t,`#ffffff`,{at:n,turn:[0,Math.PI,r]});r(_x(`board`,.94,.655),[.42,2.6,3.675],.012);for(let[t,n,r,i]of[[1.02,.045,.42,2.945],[1.02,.045,.42,2.255],[.045,.7,-.075,2.6],[.045,.7,.915,2.6]])e.add(`wood`,G(t,n,.035,.008),p7,{at:[r,i,3.675]});r(_x(`calendar`,.26,.37),[-1.34,1.72,3.69],-.03),r(_x(`fiado`,.5,.27),[-2.12,2.6,3.685],.02),r(_x(`clock`,.27,.27),[-.62,2.64,3.655]),e.add(`gloss`,q(new wm(.15,.028,10,36),{}),d7,{at:[-.62,2.64,3.665]}),e.add(`gloss`,G(.32,.32,.012,.004),`#2e7270`,{at:[-.62,2.64,3.69]});let i=new cp().absarc(0,0,.21,0,Math.PI*2,!1);i.holes.push(new cp().absarc(0,0,.134,0,Math.PI*2,!0)),e.add(`plaster`,new xm(i,30),`#2e7270`,{at:[-.62,2.64,3.652],turn:[0,Math.PI,0]}),o9(e)}function T7(e,[t,n,r]){e.add(`wood`,G(.3,.05,.28,.01),m7,{at:[t,n+.025,r]}),e.add(`matte`,K([[0,.05],[.115,.05],[.128,.065],[.137,.16],[.132,.27],[.138,.28],[.138,.295],[.126,.3],[.136,.4],[.13,.5],[.136,.508],[.136,.522],[.12,.53],[.09,.556],[.03,.57],[.026,.58],[.034,.6],[.02,.612],[0,.614]],36),(e,t)=>void t.set(h7).offsetHSL(0,0,.03*Math.sin(e.y*210)+.02*Math.sin(e.x*60)),{at:[t,n,r]}),e.add(`gloss`,q(new wm(.1385,.004,6,36),{turn:[Math.PI/2,0,0]}),c7,{at:[t,n+.21,r]}),e.add(`metal`,fb([t,n+.105,r-.13],[t,n+.105,r-.185],.011,8),`#e0b060`),e.add(`metal`,fb([t,n+.108,r-.178],[t,n+.075,r-.182],.009,8),`#e0b060`),e.add(`metal`,fb([t-.024,n+.13,r-.165],[t+.024,n+.13,r-.165],.006,8),`#e0b060`),e.add(`gloss`,K([[0,0],[.027,0],[.034,.075],[.031,.075],[.025,.008]],18),`#9cc3c0`,{at:[t+.02,n,r-.23]}),e.add(`cloth`,mb(e=>.09+.008*Math.cos(e*10),e=>.563-.035*e*e,5,60),`#f4ecd9`,{at:[t,n+.002,r]})}function E7(e,[t,n,r]){e.add(`gloss`,G(.4,.25,.14,.04,4),`#a83a26`,{at:[t,n+.135,r]}),e.add(`print`,_x(`radio`,.35,.21),`#ffffff`,{at:[t,n+.137,r-.0715],turn:[0,Math.PI,0]}),e.add(`glow`,G(.128,.046,.002,.001,1),vx(`#ffb04a`,.55),{at:[t-.0865,n+.186,r-.0712]});for(let i of[-.14,.14])e.add(`metal`,G(.05,.012,.09,.004),`#e0b060`,{at:[t+i,n+.006,r]});e.add(`metal`,fb([t-.16,n+.255,r+.04],[t-.3,n+.62,r+.07],.0035),`#e8e0d0`),e.add(`metal`,Y(.007,8),`#e8e0d0`,{at:[t-.3,n+.62,r+.07]})}function e9(e,[t,n,r]){for(let i of[-.085,.085])e.add(`wood`,fb([t+i,n+.01,r],[t+i,n+.3,r],.008),p7);e.add(`wood`,G(.21,.018,.13,.006),p7,{at:[t,n+.01,r]}),e.add(`wood`,G(.2,.016,.03,.005),p7,{at:[t,n+.3,r]}),e.add(`metal`,q(new wm(.056,.004,6,26),{turn:[Math.PI/2,0,0]}),`#d9d0bf`,{at:[t,n+.29,r-.03]}),e.add(`cloth`,K([[0,.13],[.012,.135],[.035,.2],[.055,.29]],20),(e,t)=>void t.set(`#6b4024`).lerp(t.clone().set(`#e9d6b0`),Math.min(1,Math.max(0,(e.y-n-.15)*9))),{at:[t,n,r-.03]}),e.add(`gloss`,K([[0,.02],[.045,.02],[.05,.03],[.044,.1],[.036,.115]],22),c7,{at:[t,n,r-.03]})}function t9(e,[t,n,r]){for(let i of[-.11,.11])for(let a of[.03,.12])e.add(`metal`,fb([t-.2,n+a,r+i],[t+.2,n+a,r+i],.005),`#d9d0bf`);for(let i=0;i<9;i++)for(let a of pb([[t-.18+i*.045,n+.12,r-.11],[t-.18+i*.045,n+.03,r-.11],[t-.18+i*.045,n+.03,r+.11],[t-.18+i*.045,n+.12,r+.11]],.0035,5))e.add(`metal`,a,`#d9d0bf`);for(let i=0;i<4;i++)e.add(`gloss`,q(K([[0,0],[.07,.002],[.105,.016],[.107,.019],[.07,.008],[0,.006]],28),{turn:[0,0,1.45]}),i%2?`#dfeae4`:c7,{at:[t+.03+i*.045,n+.13,r]});for(let i of rx(.085,.06,c7,l7))e.add(`gloss`,i,(e,t)=>void t.set(e.y<n+.045?l7:c7),{at:[t-.12,n+.095,r],turn:[Math.PI,0,0]})}function n9(e,[t,n,r]){e.add(`matte`,K([[0,0],[.075,0],[.095,.13],[.1,.13],[.1,.155],[.088,.155],[.085,.13],[0,.13]],26),h7,{at:[t,n,r]});let i=ub(44);for(let a=0;a<10;a++){let o=i(.28,.56),s=mb(e=>1/Math.hypot(Math.cos(e)/.5,Math.sin(e)/.036),()=>0,6,24);gb(s,e=>void e.set(e.z,(e.x+.5)*o,8*e.z*e.z+.09*(e.x+.5)**2));let c=a*2.4;e.add(`cloth`,s,(e,t)=>{let n=Math.sin(e.y*95+a);t.set(n>.35?`#7fa06a`:`#3d6b4a`)},{at:[t+Math.cos(c)*.035,n+.12,r+Math.sin(c)*.035],turn:[i(-.12,.12),c,i(-.16,.16)]})}}function r9(e,t){[`#6e2c26`,`#f0e8d4`,`#c9742f`,`#e0b04a`,`#3a221a`,`#b8c06a`,`#d9a066`,`#8a3a1e`].forEach((n,r)=>{let i=1.18-r*.29,[a,o]=r%3==1?[.075,.2]:r%3==2?[.066,.15]:[.07,.24];e.add(`gloss`,K([[0,.004],[a*.94,.004],[a*.96,.02],[a*.96,o*(.55+r%4*.1)],[a*.5,o*(.6+r%4*.1)],[0,o*(.62+r%4*.1)]],22),(e,t)=>void t.set(n).offsetHSL(0,0,.07*db(e.x*260,e.y*300,e.z*260)),{at:[i,t,3.58]}),e.add(`glass`,K([[a*.96,0],[a,.012],[a,o*.86],[a*.82,o*.96],[a*.82,o]],22),`#cfe4e0`,{at:[i,t,3.58]}),r%2?e.add(`wood`,K([[0,o],[a*.86,o],[a*.86,o+.028],[0,o+.03]],20),`#c79257`,{at:[i,t,3.58]}):e.add(`cloth`,mb(e=>a*(1.16+.07*Math.cos(e*9)),e=>o+.012-.036*e**4,6,36),(e,t)=>void t.set(Math.abs(Math.sin(e.x*130))>.75?`#f3ead6`:r%4?d7:l7),{at:[i,t,3.58]}),e.add(`matte`,gb(G(a*1.1,.05,.002,8e-4,3),e=>void(e.z=-Math.sqrt(Math.max(0,(a+.0025)**2-e.x*e.x)))),`#f1e6ca`,{at:[i,t+o*.4,3.58]})})}function i9(e,t){for(let[n,r]of[.88,.68,.5].entries()){let[i,a]=[.075-n*.008,.2-n*.035];e.add(`gloss`,K([[0,0],[i,0],[i,a],[i*1.05,a],[i*1.05,a+.02],[i*.9,a+.032],[0,a+.034]],24),(e,r)=>void r.set(e.y>t+a-.002?`#c9a45c`:e.y>t+a*.3&&e.y<t+a*.7?c7:[d7,l7,f7][n]),{at:[r,t,3.58]})}for(let n=0;n<6;n++)e.add(`gloss`,K([[0,0],[.06,0],[.1,.012],[.102,.015],[.06,.007],[0,.007]],28),n%2?`#dfe8e0`:c7,{at:[.2,t+n*.011,3.58]});for(let[n,r]of[[-.045,0],[.045,0],[0,.062]])e.add(`gloss`,K([[0,0],[.026,0],[.04,.055],[.037,.055],[.024,.008]],18),r?d7:c7,{at:[-.12+n,t+r,3.57]});e.add(`matte`,gb(Y(.085,26),e=>void(e.y=e.y*.95+.07)),`#8c4a2c`,{at:[-.42,t,3.58]}),e.add(`matte`,K([[.05,.13],[.034,.16],[.045,.185],[.04,.186]],22),`#8c4a2c`,{at:[-.42,t,3.58]});for(let n of rx(.09,.06,f7,c7))e.add(`gloss`,n,(e,n)=>void n.set(e.y>t+.053?c7:f7),{at:[-.72,t,3.58]});e.add(`gloss`,K([[0,0],[.06,0],[.078,.1],[.072,.1],[.055,.02]],22),c7,{at:[1.18,t,3.57]});let n=ub(9),r=()=>mb(e=>.034*(1-.26*Math.cos(e)+.1*Math.cos(2*e)),e=>.006*(1-e*e),4,14);for(let i=0;i<7;i++){let a=[.95,.35,.7,.25,.55,.18,.42][i],o=1.18+n(-.05,.08),s=n(-.1,.14),c=[o,t+.1,3.52];for(let l=1;l<=Math.ceil(a/.07);l++){let a=l*.07,u=[o+s*a+.02*Math.sin(a*9+i),t+.12-Math.max(0,a-.06),3.47-.03*Math.sin(a*4+i)];e.add(`matte`,fb(c,u,.0025,4),`#5c8a44`),e.add(`cloth`,r(),[`#4f9147`,`#6cab52`,`#3d7d42`][(l+i)%3],{at:[u[0]+(l%2?.028:-.028),u[1],u[2]-.01],turn:[-1.2+n(-.3,.3),n(-.6,.6),l%2?.7:-.7],scale:n(.8,1.25)}),c=u}}}function a9(e,t){let n=3.36;e.add(`gloss`,G(.74,1.5,.62,.1,5),`#8fbcae`,{at:[t,.83,n]}),e.add(`gloss`,G(.7,.4,.05,.05,4),`#9ac7b8`,{at:[t,1.33,3.05]}),e.add(`gloss`,G(.7,.98,.05,.05,4),`#9ac7b8`,{at:[t,.62,3.05]});for(let[n,r]of[[1.28,.16],[.92,.24]])e.add(`metal`,fb([t-.26,n-r/2,2.995],[t-.26,n+r/2,2.995],.013,8),`#e8dcc4`);e.add(`metal`,G(.2,.035,.012,.005),`#e0b060`,{at:[t+.16,1.43,3.02]}),e.add(`print`,_x(`frame`,.17,.125),`#ffffff`,{at:[t+.08,.86,3.0225],turn:[0,Math.PI,.06]});for(let[n,r,i]of[[.08,.915,d7],[.26,.98,f7],[.2,.74,l7],[-.05,1.24,d7]])e.add(`gloss`,Y(.016,10),i,{at:[t+n,r,3.02],scale:[1,1,.5]});let r=[t-.12,1.58,3.28];e.add(`gloss`,gb(Y(.085,24),e=>void e.set(e.x*(1-e.y*2.4)*.86,e.y*1.3+.1,e.z*(1-e.y*2.4)*.82)),(e,t)=>{let[n,i]=[e.x-r[0],e.y-r[1]];t.set(e.z<r[2]-.02&&Math.abs(n)<.052-i*.1&&i<.15?`#f3ecdc`:`#1f2a30`)},{at:r}),e.add(`gloss`,Y(.046,20),(e,t)=>void t.set(e.z<r[2]-.028&&Math.abs(e.x-r[0])>.006&&Math.abs(e.x-r[0])<.032&&e.y<1.812?`#f3ecdc`:`#1f2a30`),{at:[r[0],1.7950000000000002,r[2]]});for(let t of[-1,1])e.add(`gloss`,Y(.0062,8),`#14181a`,{at:[r[0]+t*.017,1.802,r[2]-.044]}),e.add(`gloss`,Y(.03,12),f7,{at:[r[0]+t*.034,1.588,r[2]-.045],scale:[1,.35,1.3]}),e.add(`gloss`,Y(.05,14),`#1f2a30`,{at:[r[0]+t*.078,1.685,r[2]],scale:[.26,1.05,.6],turn:[0,0,t*.32]});e.add(`gloss`,Y(.013,10),f7,{at:[r[0],1.786,r[2]-.05],scale:[1,.6,1.9]}),e.add(`cloth`,q(new wm(.041,.012,8,22),{turn:[Math.PI/2,0,0]}),d7,{at:[r[0],1.758,r[2]]}),e.add(`cloth`,G(.02,.055,.008,.003),d7,{at:[r[0]+.02,1.73,r[2]-.05],turn:[.2,0,.15]}),e.add(`wood`,G(.24,.1,.24,.01),`#a87242`,{at:[t+.18,1.6300000000000001,n]});for(let n=0;n<4;n++)e.add(`gloss`,gb(Y(1,18),e=>void e.set(e.x*.09,e.y*.02+3.2*(e.x*.09)**2,e.z*.02)),`#eec02c`,{at:[t+.18,1.7000000000000002,3.29+n*.04],turn:[.3-n*.2,0,0]})}function o9(e){let t=2.02;e.add(`metal`,fb([-2.72,t,3.6],[-1.58,t,3.6],.011,8),`#d8a55a`);for(let n of[-2.66,-1.64])e.add(`metal`,fb([n,t,3.6],[n,t,3.69],.009),`#d8a55a`);let n=(n,r,i,a,o)=>{let s=t-a-r-.03;e.add(`metal`,q(K([[0,0],[r*.82,0],[r,i],[r*.97,i],[r*.79,.008],[0,.008]],30),{turn:[Math.PI/2,0,0]}),o,{at:[n,s,3.66-i]}),e.add(`metal`,G(.022,a+.03,.01,.004),o,{at:[n,s+r+a/2,3.65]}),e.add(`metal`,q(new wm(.014,.003,5,14),{}),`#d8a55a`,{at:[n,2.008,3.62]})};n(-2.54,.12,.05,.13,`#d98a5a`),n(-2.26,.095,.05,.12,`#cfc6b4`),n(-2.03,.075,.045,.11,`#d98a5a`);for(let[t,n]of[[-1.88,`#cfc6b4`],[-1.79,`#d8a55a`]])e.add(`metal`,fb([t,2,3.62],[t,1.75,3.62],.005),n),e.add(`metal`,Y(.032,14),n,{at:[t,1.72,3.61],scale:[1,1,.5]});let r=ub(52);for(let t=0;t<11;t++)e.add(`matte`,gb(Y(.028,14),e=>void(e.y=e.y>.018?e.y*1.5:e.y)),t%3?`#efe4d0`:`#dcc3bb`,{at:[-1.65+r(-.03,.03),1.96-t*.034,3.6+r(-.02,.01)],turn:[r(-.8,.8),0,r(-1.2,1.2)]})}function s9(e){for(let[t,n]of c9)e.add(`matte`,fb([t,n+.13,.05],[t,2.98,.05],.006),`#2a211c`),e.add(`gloss`,K([[.185,0],[.18,.02],[.13,.085],[.05,.12],[.035,.15],[0,.155]],30),d7,{at:[t,n,.05]}),e.add(`glow`,K([[.04,.108],[.12,.076],[.17,.016],[.183,0]],30),vx(`#ffdca6`,.42),{at:[t,n,.05]}),e.add(`glow`,Y(.042,16),vx(`#ffd08a`,3),{at:[t,n+.035,.05]});let t=[d7,c7,l7,f7];for(let[n,r,i,a]of[[-1.45,2.86,.26,0],[-2.2,2.9,.3,2]]){let o=e=>[-2.82+e*5.64,r-i*Math.sin(e*Math.PI),n+.05*Math.sin(e*9)];for(let t of pb(Array.from({length:25},(e,t)=>o(t/24)),.003,4))e.add(`cloth`,t,`#e8dcc2`);for(let n=0;n<25;n++){let[r,i,s]=o((n+.5)/25),c=new cp;c.moveTo(-.062,0).lineTo(.062,0).lineTo(.062,-.15).lineTo(0,-.105).lineTo(-.062,-.15),e.add(`cloth`,new xm(c),t[(n+a)%4],{at:[r,i,s],turn:[.12*Math.sin(n*2.1),.2*Math.sin(n*1.3),.05*Math.sin(n)]})}}l9(e,[2.45,2.42,2.5]),l9(e,[-2.35,2.5,-1.2]);for(let[t,n,r,i]of[[1,1.35,1.95,.02],[-1,.6,1.9,-.02],[1,-.75,1.95,0]]){e.add(`print`,_x(`frame`,.52,.38),`#ffffff`,{at:[t*2.838,r,n],turn:[0,-t*Math.PI/2,i]});for(let[i,a,o,s]of[[.035,.45,.275,0],[.035,.45,-.275,0],[.55,.035,0,.207],[.55,.035,0,-.207]])e.add(`wood`,G(.03,a,i,.006),f7,{at:[t*2.838,r+s,n+o]})}}var c9=[[-1.3,2.17],[0,2.4],[1.3,2.17]];function l9(e,[t,n,r]){e.add(`matte`,K([[0,-.1],[.07,-.1],[.11,0],[.1,.01],[0,0]],22),h7,{at:[t,n,r]});for(let i=0;i<3;i++)e.add(`cloth`,fb([t+Math.cos(i*2.09)*.1,n,r+Math.sin(i*2.09)*.1],[t,2.98,r],.004,4),`#d9c49a`);let i=ub(Math.round(r*100)+700);for(let a=0;a<34;a++){let o=i(.22,.44),s=i(.05,.2),c=hb(2,13,(e,t)=>[t*o,s*Math.sin(t*2.2)-t*t*o*1.15-Math.abs(e)*.03,e*.1*Math.sin(Math.min(1,t*1.1+.08)*Math.PI)**.6*(Math.round(t*13)%2?1:.55)]);e.add(`cloth`,c,[`#4f8f45`,`#3a7440`,`#6aa850`][a%3],{at:[t,n+.01,r],turn:[0,a*2.4,0]})}}var u9=`#ffb066`,d9={leite:{color:new V(`#cdc4b0`),body:.93},leite_coco:{color:new V(`#d2c6a6`),body:.95},agua:{color:new V(`#4d8fa8`),body:.42}},f9={dende:[new V(`#e07412`),.7],tomate:[new V(`#d4482a`),.4],feijao:[new V(`#6e3426`),.5],canela:[new V(`#a5683a`),.18],manteiga:[new V(`#f2cf5c`),.22],ovo:[new V(`#f5cf6a`),.2],macarrao:[new V(`#ead9a4`),.35]};function p9(){let e=new rc,t=new rc;t.position.set(...m3.pan);let r={uTime:{value:0},uDawn:{value:0},uRain:{value:1}},i=new z(f5[0],f5[1]+m5,f5[2]),a=new z(p5[0],p5[1]+m5*h5,p5[2]),o=gx(),s=new bb(o);(function(e){_7(e),x7(e),S7(e)})(s),E5(s),e7(s);let c=new bb(o);(function(e){g7(e),w7(e),s9(e)})(c),a5(c);let l=y5(),u={value:new z(1,1,1)},d={value:0},f=r7(r,d),p=o7(r),m=s7(r),h=[...c9.map(([e,t])=>({at:new z(e,t+.02,.05),radius:.55,color:u9,power:.12})),...[0,1,2].map(e=>({at:a7(e),radius:.2,color:`#ff9d45`,power:.34,candle:e})),{at:i,radius:1.2,color:`#ffa040`,power:.3},{at:a,radius:1.5,color:`#ffa040`,power:.42},{at:new z(0,3.43,-3),radius:2.1,color:`#ff5024`,power:.06}];e.add(function(e){let t=new oh({side:1,depthWrite:!1,uniforms:{...e},vertexShader:`varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec3 vDir; uniform float uTime, uDawn, uRain;
${Sx}
void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  vec2 drift = dir.xz / (dir.y + 0.25) * 2.2 + uTime * 0.012;
  float cloud = noise2(drift) * 0.55 + noise2(drift * 2.3 + 4.0) * 0.3 + noise2(drift * 5.1) * 0.15;
  vec3 night = mix(vec3(0.020, 0.044, 0.078), vec3(0.004, 0.008, 0.020), smoothstep(0.0, 0.6, up));
  night += vec3(0.022, 0.030, 0.042) * smoothstep(0.42, 0.75, cloud) * (0.5 + uRain * 0.5);
  vec3 morning = mix(vec3(1.0, 0.62, 0.36), vec3(0.86, 0.42, 0.38), smoothstep(0.0, 0.22, up));
  morning = mix(morning, vec3(0.30, 0.38, 0.52), smoothstep(0.16, 0.7, up));
  morning += vec3(0.24, 0.12, 0.07) * smoothstep(0.5, 0.75, cloud) * (1.0 - uRain * 0.6);
  // The sun comes up behind the houses across the street.
  morning += vec3(0.65, 0.34, 0.14) * pow(max(dot(dir, normalize(vec3(-0.25, 0.16, -1.0))), 0.0), 14.0);
  gl_FragColor = vec4(mix(night, morning * 0.8, uDawn), 1.0);
}`}),n=new fd(new Cm(40,24,16),t);return n.matrixAutoUpdate=!1,n.renderOrder=-1,n}(r),function(e,t){let n=new oh({uniforms:{...e,uHouses:{value:l8()},uLamp:{value:t}},vertexShader:`varying vec2 vUv; varying vec3 vAt; void main() { vUv = uv; vAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec2 vUv; varying vec3 vAt;
uniform sampler2D uHouses; uniform float uDawn, uRain; uniform vec3 uLamp;
void main() {
  vec3 paint = texture2D(uHouses, vUv).rgb;
  float d = distance(vAt, uLamp);
  vec3 light = mix(vec3(0.075, 0.15, 0.27), vec3(1.02, 0.66, 0.50), uDawn) * (0.7 + 0.3 * vUv.y);
  light += vec3(1.0, 0.56, 0.20) * 1.9 / (1.0 + 2.6 * d * d) * (1.0 - 0.8 * uDawn);
  vec3 air = mix(vec3(0.010, 0.030, 0.062), vec3(0.80, 0.42, 0.27), uDawn);
  gl_FragColor = vec4(mix(paint * light, air, mix(0.12, 0.38, uRain)), 1.0);
}`}),r=new fd(q(new bm(18,4.5),{at:[0,2.23,xx]}),n);return r.matrixAutoUpdate=!1,r}(r,a),Cx(r,[i,a]),s.build(),c.build(!1),v5(),l,t,p.mesh,f,i7(r,u),Ex(r,[i,a]),e5(h,r,u),m.mesh);let g=new yg(`#ffdfba`,1,0,1.12,.75);g.position.set(-.45,2.88,.95),g.target.position.set(.08,.9,.35),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.camera.near=.4,g.shadow.camera.far=6,g.shadow.bias=-6e-4,g.shadow.normalBias=.012;let _=new yg(u9,1,0,.85,.55);_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.bias=-8e-4,_.shadow.autoUpdate=!1;let v=null,y=e=>{e!==v&&(v=e,e?_.position.set(-9,4.3,-24):_.position.set(0,2.5,-2.5),e?_.target.position.set(.4,.9,.9):_.target.position.set(0,0,-5),_.angle=e?.26:1,_.color.set(e?`#ffb98a`:u9),_.shadow.camera.far=e?34:9,_.shadow.normalBias=e?.09:.02,_.shadow.camera.near=e?14:.6,_.target.updateMatrixWorld(),_.shadow.needsUpdate=!0)},b=new xg(`#ffc894`,1,0,2);b.position.set(.1,2.5,2.6);let x=new xg(`#ffae62`,1,7,2);x.position.set(0,1.95,-2.75);let S=new xg(`#ffb668`,1,8,2);S.position.copy(i).add(new z(.1,-.2,-.45));let C=new xg(`#ff8a3a`,0,1.6,2);C.position.set(m3.pan[0],1.42,m3.pan[2]+.4);let w=new xg(`#5d92d6`,1,11,1.6);w.position.set(-3.6,5.2,-7.4),e.add(g,g.target,_,_.target,b,x,S,C,w);let T={heat:`off`,items:[]},E=0,D={fill:0,body:1,steam:0,smoke:0},O=new V(`#ffffff`),k=``,A=null;return{group:e,pan:t,update:({time:e,dt:t,heat:n,dawn:i,rain:a,candles:o})=>{r.uTime.value=e,r.uDawn.value=i,r.uRain.value=a;let s=n===`high`?1:n===`low`?.5:0;d.value=lb(d.value,s,7,t),f.visible=d.value>.01,E=lb(E,s>0?.55+.45*s:0,s>0?.9:.35,t);let c=1+.09*Math.sin(e*13.1)+.06*Math.sin(e*29.7+1.3)+.05*Math.sin(e*7.3);C.intensity=d.value*.2*c,u.value.x=lb(u.value.x,+(o>0),5,t),u.value.y=lb(u.value.y,+(o>1),5,t),u.value.z=lb(u.value.z,+(o>2),5,t);let h=m.wisps.value;h.x=m9(h.x,o>0,u.value.x,t),h.y=m9(h.y,o>1,u.value.y,t),h.z=m9(h.z,o>2,u.value.z,t),g.intensity=cb(7.6,5,i)*(1+.006*Math.sin(e*21)),b.intensity=cb(8.6,3.4,i),x.intensity=cb(5.4,.6,i),w.intensity=17*(1-i),S.intensity=5*(1-sb(.35,.85,i)),y(i>.5),v&&(_.shadow.needsUpdate=!0),_.intensity=v?1900*sb(.5,1,i):15*(1-sb(.15,.5,i)),p.fill.value=lb(p.fill.value,D.fill,4,t),p.mesh.visible=p.fill.value>.02,p.body.value=lb(p.body.value,D.body,3,t),p.color.lerp(O,1-Math.exp(-2.5*t)),p.boil.value=lb(p.boil.value,D.fill*(n===`high`?1:n===`low`?.45:0),1.6,t);let T=m.flow.value;T.x=lb(T.x,D.steam*E,1.6,t),T.y=lb(T.y,D.smoke*(.35+.65*E),1.8,t);let k=Math.sin(e*1.35);l.scale.set(1+.006*k,1+.022*k,1+.008*k)},setPan:e=>{T=e,D.fill=D.steam=D.smoke=0;let t=0,r=0;for(let{id:e,doneness:i}of T.items){let a=d9[e];a&&n(e).liquid&&(D.fill=Math.max(D.fill,sb(.02,.1,i)),++t===1?O.copy(a.color):O.lerp(a.color,1/t),r=Math.max(r,a.body)),D.steam=Math.max(D.steam,.65*sb(.15,.9,i)),D.smoke=Math.max(D.smoke,sb(2.78,3.4,i))}if(t>0){D.steam=Math.max(D.steam,D.fill);for(let{id:e,doneness:t}of T.items){let n=f9[e];if(!n)continue;let i=n[1]*sb(.04,.9,t);O.lerp(n[0],i),r=Math.max(r,cb(r,.9,i))}D.body=r}},setOwnDish:t=>{let n=t?t.map(({id:e,stage:t})=>`${e}${t}`).join()||`empty`:``;n!==k&&(k=n,A&&=(e.remove(A),A.traverse(e=>{if(e instanceof fd){e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}}),null),t&&(A=h9(t),e.add(A)))}}}var m9=(e,t,n,r)=>t?lb(e,0,6,r):n>.08?1:lb(e,0,.45,r);function h9(e){let t=new rc;t.position.set(...m3.ownPlate);let n=gx(),r=new bb(n),[i,a]=[.145,.068];for(let e of rx(i,a,`#efe3c8`,`#c23a28`,40))r.add(`gloss`,e,(e,t)=>void t.set(e.y>a-.004?`#c23a28`:e.y>a*.62&&e.y<a*.74&&Math.hypot(e.x,e.z)>i*.88?`#24686a`:`#efe3c8`),{at:[0,.012,0]});r.add(`gloss`,K([[0,0],[.12,0],[.17,.012],[.172,.016],[.12,.007],[0,.006]],40),`#dfe8e0`),r.add(`metal`,q(K([[0,-.03],[.018,-.012],[.02,.006],[.012,.024],[0,.03]],14),{turn:[Math.PI/2,0,0],scale:[1,.3,1]}),`#d9d0bf`,{at:[.225,.008,.03]}),r.add(`metal`,K([[0,0],[.004,.002],[.006,.14],[0,.142]],8),`#d9d0bf`,{at:[.225,.008,.01],turn:[-Math.PI/2,0,0]}),t.add(r.build());let o=e.find(({id:e})=>d9[e]),s=e.length;if(e.forEach(({id:e,stage:n},r)=>{let i=mx(e);i.setDoneness(n===0?.12:n+.5);let a=r*2.4+.6,c=s===1?0:.05;i.object.position.set(Math.cos(a)*c,.036+(o?.006:0)+r*.004,Math.sin(a)*c),i.object.rotation.y=r*1.7,i.object.scale.multiplyScalar(s===1?.95:.66),t.add(i.object)}),o){let e=d9[o.id].color,r=new bb(n);r.add(`gloss`,K([[i*.82,.05],[i*.4,.051],[0,.0515]],36),`#${e.getHexString()}`),t.add(r.build())}return t}var g9={ground:5,life:6,always:7},_9=`
attribute vec3 aColor;
attribute vec3 aInk;
uniform float uShown;
uniform float uTime;
uniform vec3 uEye;
varying vec3 vRest;
varying vec3 vAt;
varying vec3 vNormalL;
varying vec3 vView;
varying vec3 vColor;
varying vec3 vInk;
${g3}
void main() {
  vRest = position;
  vColor = aColor;
  vInk = aInk;
  vec3 p = bend(position);
  // Still loose while it condenses.
  float loose = 1.0 - smoothstep(0.55, 1.0, uShown);
  p += vec3(sin(uTime * 5.0 + position.y * 30.0), cos(uTime * 4.3 + position.x * 26.0), 0.0) * 0.006 * loose;
  vAt = p;
  vNormalL = bendDir(normal);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = uEye - p;
  gl_Position = projectionMatrix * mv;
}`,v9=`
uniform float uShown;
uniform float uTime;
uniform float uLife;
uniform float uRim;
varying vec3 vRest;
varying vec3 vAt;
varying vec3 vNormalL;
varying vec3 vView;
varying vec3 vColor;
varying vec3 vInk;
${h3}

uniform vec3 uGlowAt[6];
uniform vec3 uGlowColor[6];
uniform float uGlowReach[6];
uniform vec3 uSky;
uniform vec3 uEarth;
vec3 lightAt(vec3 at, vec3 n, vec3 v) {
  // The last term follows the eye, so a face in front of a lamp never goes black.
  vec3 sum = mix(uEarth, uSky, n.y * 0.5 + 0.5) * 1.15 + vec3(1.0, 0.84, 0.7) * 0.34 * max(0.0, dot(n, v));
  for (int i = 0; i < 6; i++) {
    vec3 d = uGlowAt[i] - at;
    float q = dot(d, d) / (uGlowReach[i] * uGlowReach[i]);
    float wrap = max(0.0, dot(n, d) / (length(d) + 0.001) * 0.72 + 0.28);
    sum += uGlowColor[i] * wrap / (1.0 + q * 3.0 + q * q * 3.0);
  }
  return sum;
}

void main() {
  float s = smoothstep(0.42, 0.98, uShown);
  float n = fbm(vRest * 16.0 + vec3(0.0, -uTime * 0.3, 0.0));
  float rim = length(vRest.xz) + (fbm(vec3(vRest.xz * 14.0, uTime * 0.12)) - 0.5) * 0.12;
  float edge = s * 1.75 - n * 0.75 - clamp(vRest.y + 0.25, 0.0, 0.7) * 0.9;
  float a = smoothstep(0.0, 0.14, edge) * (1.0 - smoothstep(0.385, 0.45, rim) * uRim);
  if (a < 0.02) discard;
  vec3 nl = normalize(vNormalL);
  vec3 v = normalize(vView);
  vec3 light = lightAt(vAt, nl, v) * vInk.z;
  vec3 color = vColor * light;
  float fres = pow(1.0 - clamp(dot(nl, v), 0.0, 1.0), 3.0);

  // Water: carries the lights as broken vertical streaks.
  if (vInk.y > 0.5) {
    float wave = noise(vec3(vRest.x * 26.0, vRest.z * 90.0 + uTime * 0.7, uTime * 0.5));
    float wide = noise(vec3(vRest.x * 9.0 - uTime * 0.2, vRest.z * 34.0, uTime * 0.3));
    float glitter = smoothstep(0.5, 0.78, wave * 0.65 + wide * 0.45);
    vec3 streaks = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float dx = vRest.x - uGlowAt[i].x + (wide - 0.5) * 0.08;
      float away = max(0.0, vRest.z - uGlowAt[i].z);
      streaks += uGlowColor[i] * exp(-dx * dx / (0.0035 + away * 0.02)) * exp(-away * 1.6) * step(uGlowAt[i].z, vRest.z);
    }
    color = vColor * (light * 0.55) + streaks * (0.06 + 0.5 * glitter * vInk.y);
  }

  color += light * fres * 0.16;
  float pulse = 0.88 + 0.12 * sin(uTime * 1.7 + vRest.x * 30.0 + vRest.y * 17.0);
  color += vColor * vInk.x * pulse * (0.62 + 0.38 * uLife);
  color += vec3(1.0, 0.72, 0.42) * (1.0 - smoothstep(0.0, 0.3, edge)) * (1.0 - smoothstep(0.93, 1.0, uShown)) * 0.55;
  color *= mix(0.75, 1.0, s) * (1.0 + 0.1 * uLife);
  gl_FragColor = vec4(color * a, a);
}`,y9=`
attribute vec3 aColor;
attribute vec3 aInk;
uniform float uShown;
uniform float uTime;
uniform vec3 uEye;
varying vec3 vRest;
varying vec3 vNormalL;
varying vec3 vView;
varying vec3 vTint;
${g3}
void main() {
  vRest = position;
  vec3 p = bend(position);
  float id = float(gl_InstanceID);
  float a = id * 2.094 + uTime * 1.3;
  float loose = 1.0 - smoothstep(0.35, 0.95, uShown) * 0.8;
  p += vec3(cos(a), sin(a * 1.31) * 0.8, sin(a) * 0.5) * 0.014 * loose;
  p += vec3(sin(uTime * 23.0 + id * 9.0), cos(uTime * 19.0 + id * 5.0), 0.0) * 0.0022 * loose;
  p += (normal + vec3(0.0, 0.4, 0.0)) * sin(position.y * 24.0 - uTime * 2.2 + id) * 0.006 * loose;
  vTint = aColor * (0.6 + aInk.x);
  vNormalL = bendDir(normal);
  vView = uEye - p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,b9=`
uniform float uShown;
uniform float uTime;
uniform float uRim;
varying vec3 vRest;
varying vec3 vNormalL;
varying vec3 vView;
varying vec3 vTint;
${h3}
void main() {
  float n = fbm(vRest * 11.0 + vec3(uTime * 0.2, -uTime * 0.5, 0.0));
  float in_ = smoothstep(0.06, 0.4, uShown) * (1.0 - smoothstep(0.62, 0.97, uShown));
  float rim = 1.0 - smoothstep(0.3, 0.46, length(vRest.xz)) * uRim;
  float fres = 1.0 - abs(dot(normalize(vNormalL), normalize(vView)));
  vec3 pale = mix(vec3(0.62, 0.74, 0.9), vTint * 1.5 + 0.12, 0.55);
  float a = in_ * rim * smoothstep(0.25, 0.7, n) * (0.1 + 0.24 * fres * fres);
  gl_FragColor = vec4(min(pale, vec3(0.85)) * a, a * 0.75);
}`,x9=`
attribute vec3 aColor;
attribute vec4 aRandom;
uniform float uShown;
uniform float uTime;
uniform float uLife;
uniform float uPixels;
uniform float uPhase;
uniform float uCrowd;
varying vec4 vTint;
${g3}
void main() {
  float a = aRandom.x * 6.2832 + uTime * (0.16 + 0.2 * aRandom.y) + uPhase;
  float r = 0.06 + 0.3 * sqrt(aRandom.z);
  vec3 swirl = vec3(cos(a) * r, (aRandom.w - 0.5) * 0.36 * (1.2 - r * 2.0) + sin(a * 2.0 + uTime * 0.4) * 0.03, sin(a) * r * 0.8);
  float gather = smoothstep(aRandom.w * 0.16, 0.18 + aRandom.w * 0.2, uShown);
  float loose = 1.0 - smoothstep(0.4, 0.9, uShown);
  vec3 home = bend(position);
  home += vec3(sin(uTime * 3.1 + aRandom.x * 40.0), cos(uTime * 2.7 + aRandom.y * 40.0), sin(uTime * 2.3 + aRandom.z * 40.0)) * (0.003 + 0.012 * loose);
  // A few grains keep leaving the finished piece as sparks.
  float spark = step(0.978, aRandom.y);
  float up = fract(uTime * (0.1 + 0.1 * aRandom.z) + aRandom.x);
  float done = smoothstep(0.85, 1.0, uShown);
  home += vec3(sin(up * 7.0 + aRandom.x * 9.0) * 0.03, up * 0.22, 0.0) * spark * done;
  vec3 p = mix(swirl, home, gather);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float scale = length(modelMatrix[0].xyz);
  float big = mix(0.006, 0.011, gather * loose) * (0.5 + aRandom.y * aRandom.y);
  big = mix(big, 0.0065, done);
  float wide = big * scale * uPixels * projectionMatrix[1][1] / -mv.z;
  gl_PointSize = max(1.5, wide);
  // Fewer and fainter where a neighbour is already clear.
  float hint = 0.12 * step(0.55, aRandom.z) * (1.0 - 0.6 * uCrowd);
  float ghost = 0.1;
  float end = spark * sin(up * 3.1416) * (0.35 + 0.9 * uLife);
  float alpha = mix(mix(hint, ghost, gather), end, smoothstep(0.55, 0.98, uShown));
  vec3 pale = vec3(0.66, 0.74, 0.86);
  vTint = vec4(mix(pale, mix(aColor * 1.3 + 0.06, vec3(1.0, 0.74, 0.38), done), gather), alpha * min(1.0, wide * wide / 2.25));
}`,S9=`
varying vec4 vTint;
void main() {
  float a = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vTint.rgb * a * a * vTint.a, 0.0);
}`,C9={transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205},w9=class{piece;shown=0;goal=0;wait=0;bones=Array.from({length:8},()=>new es);u;solid;echo;dust;constructor(e,t,n,r,i=0){this.piece=e;let a=new S3;e.build(a),this.u={...t,uBones:{value:this.bones},uShown:{value:0},uRim:{value:i},uPhase:{value:n*1.9},uPixels:{value:720}};let o=a.geometry();this.solid=new fd(o,new oh({uniforms:this.u,vertexShader:_9,fragmentShader:v9,...C9})),this.echo=new fd(T9(o,3),new oh({uniforms:this.u,vertexShader:y9,fragmentShader:b9,depthWrite:!1,...C9})),this.dust=new tf(a.scatter(r,n),new oh({uniforms:this.u,vertexShader:x9,fragmentShader:S9,depthWrite:!1,...C9})),this.dust.onBeforeRender=e=>this.measure(e);for(let e of[this.solid,this.echo,this.dust])e.frustumCulled=!1}measure(e){this.u.uPixels.value=v3(e)}aim(e,t){e!==this.goal&&(this.goal=e,this.wait=t)}update(e,t,n){if(this.wait>0)this.wait-=e;else{let t=(this.goal>this.shown?.42:.7)*e,n=this.goal-this.shown;this.shown+=Math.abs(n)<=t?n:Math.sign(n)*t}this.u.uShown.value=this.shown,this.solid.visible=this.shown>.42,this.echo.visible=this.shown>.05&&this.shown<.98,this.piece.move?.(this.bones,t,n)}};function T9(e,t){let n=new Eg;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setIndex(e.index),n.instanceCount=t,n}var E9=class{scene;group=new rc;inner=new rc;parts;ground;vapor;shared;tints;life=0;alive=!1;constructor(e){this.scene=e;let{glows:t}=e;this.tints=t.map(e=>new V(e.color)),this.shared={uTime:{value:0},uLife:{value:0},uCrowd:{value:0},uEye:{value:new z},uSky:{value:new V(e.sky)},uEarth:{value:new V(e.earth)},uGlowAt:{value:Array.from({length:6},(e,n)=>new z(...t[n]?.at??[0,0,0]))},uGlowColor:{value:Array.from({length:6},()=>new V(0,0,0))},uGlowReach:{value:Array.from({length:6},(e,n)=>t[n]?.reach??1)}},this.ground=new w9(e.ground,this.shared,90,500,1),this.parts=e.pieces.map((e,t)=>new w9(e,this.shared,7+t*13,760)),this.ground.dust.onBeforeRender=(e,t,n)=>{this.ground.measure(e),this.inner.worldToLocal(this.shared.uEye.value.setFromMatrixPosition(n.matrixWorld))};let n=[...(e.ground.wisps??[]).map(e=>({...e,gate:e.gate??g9.ground}))];e.pieces.forEach((e,t)=>n.push(...(e.wisps??[]).map(e=>({...e,gate:e.gate??t}))));for(let e=0;e<16;e++){let t=e/16*Math.PI*2;n.push({at:[Math.cos(t)*.36,-.27+.03*Math.sin(e*5),Math.sin(t)*.32],drift:[Math.cos(t)*-.05,.1,0],size:[.07,.13],color:`#8d9cb8`,alpha:.15,light:.35,life:6+e%5,phase:e*.37%1,swirl:.05,gate:g9.always})}for(let t=0;t<26;t++){let r=t*2.4,i=.1+.3*(t*.618%1);n.push({at:[Math.cos(r)*i,-.18+.1*(t*.27%1),Math.sin(r)*i],drift:[.02,.42,0],size:[.009,.004],color:e.sparks,alpha:1,light:1,life:3.5+t%7*.5,phase:t*.71%1,swirl:.05,gate:g9.life})}this.vapor=C6(n);let r=[...[this.ground,...this.parts].flatMap(e=>[e.solid,e.echo,e.dust]),this.vapor.mesh];for(let e of r)e.geometry.boundingSphere=new El(new z,.6);this.inner.add(...r),this.group.add(this.inner)}reveal(e){this.parts.forEach((t,n)=>t.aim(e[n]??0,n*.45))}update(e){let{dt:t}=e,n=e.time,r=0,i=1;for(let e of this.parts)r=Math.max(r,e.shown),i=Math.min(i,e.shown);i>.985&&(this.alive=!0),this.life+=(+!!this.alive-this.life)*(1-Math.exp(-.7*t)),this.ground.aim(r,0),this.ground.update(t,n,this.life),this.vapor.gates[g9.ground]=eS(this.ground.shown),this.vapor.gates[g9.life]=this.life;for(let e=0;e<this.parts.length;e++){let r=this.parts[e];r.update(t,n,this.life),this.vapor.gates[e]=eS(r.shown)}this.vapor.time.value=n,this.shared.uTime.value=n,this.shared.uCrowd.value=r,this.shared.uLife.value=this.life;for(let e=0;e<this.scene.glows.length;e++){let t=this.scene.glows[e],r=eS((this.parts[t.piece]??this.ground).shown),i=1-(t.flicker??0)*(.5+.5*Math.sin(n*9.1+e)*Math.sin(n*6.3+e*2));this.shared.uGlowColor.value[e].copy(this.tints[e]).multiplyScalar(t.power*r*i*(1+this.life*(t.bloom??.25)))}this.inner.rotation.set(.27+Math.sin(n*.31)*.02,Math.sin(n*.23)*.2,0),this.inner.position.y=.012+Math.sin(n*.6)*.008}},eS=e=>{let t=Math.max(0,Math.min(1,(e-.5)/.5));return t*t*(3-2*t)},X=-.2,Z=(e,t,n,r,i=[0,0,0],a=0)=>void e.add(new lf(...n),r,W(t,i),a),tS=(e,t,n,r,i,a,o=[0,0,0],s=0)=>void e.add(new df(r,n,i,20),a,W(t,o),s),nS=(e,t,n,r,i=0)=>void e.add(new Cm(1,14,10),r,W(t,[0,0,0],n),i),rS=(e,t,n,r,i,a=[0,0,0],o=0)=>void e.add(new wm(n,r,8,26),i,W(t,a),o);function iS(e,t,n,r,i,a=.0018,o=10,s=0){let c=[];for(let e=0;e<=o;e++){let i=e/o;c.push([t[0]+(n[0]-t[0])*i,t[1]+(n[1]-t[1])*i-r*4*i*(1-i),t[2]+(n[2]-t[2])*i])}for(let t=1;t<c.length;t++)m6(e,c[t-1],c[t],a,i,s);return c}var aS={A:[[0,0,.5,1,1,0],[.2,.36,.8,.36]],Á:[[0,0,.5,1,1,0],[.2,.36,.8,.36],[.45,1.16,.75,1.36]],B:[[0,0,0,1,.75,1,.9,.78,.75,.54,0,.54],[.75,.54,1,.28,.8,0,0,0]],C:[[1,.85,.7,1,.25,1,0,.7,0,.3,.25,0,.7,0,1,.15]],D:[[0,0,0,1,.6,1,1,.7,1,.3,.6,0,0,0]],E:[[1,1,0,1,0,0,1,0],[0,.5,.75,.5]],É:[[1,1,0,1,0,0,1,0],[0,.5,.75,.5],[.4,1.16,.7,1.36]],F:[[1,1,0,1,0,0],[0,.5,.75,.5]],G:[[1,.85,.7,1,.25,1,0,.7,0,.3,.25,0,.75,0,1,.2,1,.46,.6,.46]],I:[[.5,0,.5,1]],O:[[.3,0,0,.3,0,.7,.3,1,.7,1,1,.7,1,.3,.7,0,.3,0]],R:[[0,0,0,1,.75,1,1,.76,.75,.5,0,.5],[.5,.5,1,0]],T:[[0,1,1,1],[.5,1,.5,0]],V:[[0,1,.5,0,1,1]],X:[[0,0,1,1],[0,1,1,0]],9:[[.95,.6,.7,.45,.3,.45,.05,.65,.05,.85,.3,1,.7,1,.95,.85,.95,.4,.6,0]]};function oS(e,t,n,r,i,a=.0035,o=[0,0,0],s=0){let c=r*.62,l=r*.36,u=[...t].map(e=>e===`I`?c*.35:c),d=-(u.reduce((e,t)=>e+t,0)+l*(t.length-1))/2,f=W(n,o);[...t].forEach((t,n)=>{let o=u[n];for(let n of aS[t]??[])for(let c=2;c<n.length;c+=2){let l=e=>d+(t===`I`?o/2:e*o),u=l(n[c-2]),p=(n[c-1]-.5)*r,m=l(n[c]),h=(n[c+1]-.5)*r,g=Math.hypot(m-u,h-p),_=W([(u+m)/2,(p+h)/2,0],[0,0,Math.atan2(h-p,m-u)]);e.add(new lf(g+a*1.6,a*2,a*2),i,f.clone().multiply(_),s)}d+=o+l})}function sS(e,t){let n=U(t.skin,.06),r=U(t.top,.03),i=U(t.low,.02),a=W(t.at,[0,t.yaw??0,0],t.size??1),o=t.bone??0,s=t.headBone??o,c=t.sit?.012:.075,l=[0,c+.118,.002];e.sculpt(.0062,e=>{e.bone=o,e.limb([0,c+.012,0],[0,c+.06,0],.031,.026,r,{k:0}),t.skirt&&e.drum([0,c*.55+.012,.004],t.sit?.045:.05,.028,c*.5+.018,.01,i,{k:.008});for(let a of[-1,1]){t.sit?e.path([[a*.016,c,.005],[a*.02,c+.002,.052],[a*.021,c-.052,.058]],[.017,.015,.011],i,{k:.006}):t.skirt||e.limb([a*.016,c,0],[a*.02,.012,.004],.018,.013,i,{k:.008});let s=t.hands[a<0?0:1];e.bone=a>0&&t.armBone?t.armBone:o;let l=[a*.029,c+.063,0],u=[(l[0]+s[0])/2+a*.012,(l[1]+s[1])/2-.012,(l[2]+s[2])/2-.004];e.path([l,u,s],[.0135,.012,.0105],r,{k:.008}),e.ball(s,.0125,n,{k:.003}),e.bone=o}e.layer(.0052),e.bone=s,e.limb([0,c+.07,0],[0,c+.09,0],.012,.012,n,{k:0}),e.ball(l,[.034,.036,.033],n,{k:.006}),e.ball([0,l[1]-.004,.034],.0065,n,{k:.005}),e.layer(.0052),t.hair(e,l)},a);let u=U(`#1d1512`),d=t.face??`smile`,f=(e,t=[0,0,0],n=1)=>a.clone().multiply(W([e[0],l[1]+e[1],e[2]],t,n));for(let t of[-1,1])d===`laugh`?e.add(new wm(.0055,.0017,6,10,Math.PI),u,f([t*.0125,.003,.0318]),s):e.add(new Cm(1,8,8),u,f([t*.0125,.005,.0312],[0,0,0],[.0036,.0048,.0028]),s),e.add(new Cm(1,8,6),U(`#e07a5c`,.05),f([t*.0205,-.007,.0262],[0,t*.7,0],[.006,.0042,.0018]),s);d===`laugh`?e.add(new Cm(1,10,8),U(`#8a2b26`),f([0,-.0145,.0292],[.2,0,0],[.0085,.0068,.0035]),s):e.add(new wm(d===`smile`?.008:.012,.0015,6,10,d===`smile`?Math.PI*.9:Math.PI*.4),u,f([0,d===`smile`?-.0095:-.0045,.0305],[.15,0,Math.PI+(d===`smile`?.157:.94)]),s);let p=[l[0],l[1],l[2]],m=a.elements;return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]}var cS=new es;function lS(e,t,n,r,i,a=0,o=0,s=0){e.makeTranslation(t[0]+a,t[1]+o,t[2]+s),r&&e.multiply(cS.makeRotationY(r)),n&&e.multiply(cS.makeRotationX(n)),i&&e.multiply(cS.makeRotationZ(i)),e.multiply(cS.makeTranslation(-t[0],-t[1],-t[2]))}var uS=(e,t,n=.47,r=X)=>void e.add(new df(n,n,.004,56),t,W([0,r-.002,0])),dS=e=>(t,[n,r,i])=>void t.ball([n,r+.013,i-.008],[.0355,.031,.0335],U(e),{k:0}),fS=e=>(t,n)=>{dS(e)(t,n),t.ball([n[0],n[1]+.034,n[2]-.024],.016,U(e),{k:.006})},pS=e=>(t,n)=>{dS(e)(t,n);for(let r of[-1,1])t.limb([r*.027,n[1]+.004,-.014],[r*.031,n[1]-.046,-.01],.015,.011,U(e),{k:.01});t.limb([0,n[1],-.026],[0,n[1]-.048,-.022],.021,.015,U(e),{k:.012})},mS=(e,t)=>{e.ball([t[0],t[1]+.021,t[2]-.002],[.062,.0065,.058],U(`#e2bb6a`),{k:0}),e.drum([t[0],t[1]+.036,t[2]-.002],.031,.026,.015,.006,U(`#e2bb6a`),{k:.005})},hS=(e,t=`#cfd6e2`,n=.22,r=5,i=.17)=>Array.from({length:r},(a,o)=>({at:e,drift:[.012,i,0],size:[.012,.045],color:t,alpha:n,light:.25,life:3.2+o%3*.5,phase:o/r,swirl:.012})),gS=(e,t,n,r,i=0)=>({at:e,size:[t,t],color:n,alpha:r,light:1,flicker:i});function _S(){let e=U(`#b9bfc6`),t=U(`#ffd48a`,.62);return{sky:`#3f5080`,earth:`#3a2a30`,sparks:`#ffca78`,ground:{build:e=>{uS(e,U(`#3d4657`,0,.75)),Z(e,[.1,X+.004,.13],[.52,.012,.24],U(`#6d655f`))}},pieces:[{build(n){n.sculpt(.0125,e=>{e.slab([-.06,-.075,-.2],[.265,.1,.062],.024,U(`#3f7f9c`),{k:0}),e.layer(),e.slab([-.06,-.125,-.2],[.269,.018,.066],.008,U(`#efe4c9`),{k:0})});for(let e=0;e<5;e++)Z(n,[-.262+e*.088,-.045,-.139],[.07,.066,.008],t);Z(n,[.168,-.075,-.139],[.05,.13,.008],U(`#ffdf9c`,.42));for(let e of[-.22,.09])for(let[t,r]of[[.036,`#16181d`],[.016,`#9aa3ab`]])tS(n,[e,-.17,-.143+(t<.02?.006:0)],t,t,.02,U(r),[Math.PI/2,0,0]);nS(n,[.206,-.12,-.17],[.01,.014,.014],U(`#fff0c0`,1.1)),Z(n,[.17,-.152,.075],[.3,.095,.075],U(`#a8432f`));for(let e=0;e<6;e++)Z(n,[.045+e*.05,-.152,.114],[.004,.095,.004],U(`#d6764f`));Z(n,[.17,-.1,.078],[.32,.013,.1],e),tS(n,[.27,-.09,.09],.02,.02,.004,U(`#f1ece0`)),tS(n,[.27,-.077,.09],.011,.014,.024,U(`#f1ece0`)),tS(n,[.21,-.091,.09],.034,.036,.005,U(`#f1ece0`)),n.sculpt(.005,e=>e.ball([.21,-.078,.09],[.028,.013,.017],U(`#d99a4e`,.12),{k:0}))},wisps:[...hS([.27,-.06,.09],`#dfe3ea`,.25,5,.13),gS([.21,-.12,-.16],.09,`#ffd592`,.5),...hS([-.34,-.17,-.2],`#9aa6b8`,.2,4,.07)]},{build(t){m6(t,[.31,X,.03],[.31,.2,.03],.006,e),m6(t,[.05,X,.03],[.05,.2,.03],.006,e),Z(t,[.18,.165,.03],[.3,.1,.022],U(`#2b1d1a`)),Z(t,[.18,.165,.043],[.286,.086,.004],U(`#7c2a1c`,.12)),oS(t,`CAFÉ`,[.18,.158,.05],.05,U(`#ffc15a`,1.25),.004),t.sculpt(.0095,e=>{e.slab([-.23,-.15,.09],[.125,.027,.056],.018,U(`#f0b32e`,.04),{k:0}),e.slab([-.245,-.1,.09],[.07,.036,.047],.018,U(`#f0b32e`,.04),{k:.014})});for(let e of[-.31,-.155])for(let n of[.045,.14])tS(t,[e,-.175,n],.024,.024,.018,U(`#15161a`),[Math.PI/2,0,0]);Z(t,[-.245,-.094,.137],[.1,.036,.004],U(`#22303a`)),Z(t,[-.245,-.057,.09],[.05,.018,.022],U(`#fff0bd`,.9)),rS(t,[-.207,-.096,.142],.0135,.0028,U(`#ffd56e`,1.3),[0,.35,0]),nS(t,[-.106,-.145,.125],.0095,U(`#fff2c8`,1.2)),nS(t,[-.106,-.145,.06],.0095,U(`#fff2c8`,1.2))},wisps:[gS([.18,.16,.07],.2,`#ff9d3c`,.3),gS([-.1,-.145,.125],.06,`#ffe0a0`,.6),gS([-.207,-.096,.15],.035,`#ffcf6a`,.55)]},{build(t){tS(t,[.09,-.145,.19],.005,.005,.11,e),tS(t,[.09,X+.004,.19],.03,.028,.008,e),tS(t,[.09,-.09,.19],.03,.032,.014,U(`#c23f38`)),sS(t,{at:[.09,-.083,.19],yaw:-.35,sit:!0,skin:`#c98a5f`,top:`#f3c64a`,low:`#d9593f`,skirt:!0,face:`laugh`,bone:1,headBone:1,hands:[[-.03,.05,.045],[.018,.082,.042]],hair:(e,t)=>{dS(`#3a2418`)(e,t);for(let n of[-1,1])e.ball([n*.041,t[1]+.017,-.008],.0165,U(`#3a2418`),{k:.004}),e.ball([n*.032,t[1]+.016,-.006],.0065,U(`#ff6f5a`,.3),{k:.001})}});let n=sS(t,{at:[-.055,X,.17],yaw:.5,size:1.22,skin:`#c98a5f`,top:`#7a4a2c`,low:`#39424f`,bone:2,hands:[[-.028,.115,.05],[.03,.115,.06]],armBone:3,face:`laugh`,hair:(e,t)=>{e.ball([0,t[1]+.024,-.002],[.04,.015,.038],U(`#3f4a5c`),{k:0}),e.ball([0,t[1]+.014,.034],[.024,.004,.016],U(`#1f2531`),{k:.002}),e.limb([-.013,t[1]-.009,.034],[.013,t[1]-.009,.034],.006,.006,U(`#4a4644`),{k:.002})}});iS(t,[n[0]+.02,n[1]-.022,n[2]+.036],[.035,-.075,.235],.016,U(`#ffd76a`,.95),.0032,8,4),t.sculpt(.005,e=>{e.bone=3,e.ball([.036,-.078,.236],[.021,.0105,.014],U(`#d99a4e`,.15),{k:0})})},move(e,t,n){let r=Math.sin(t*9)*(.4+.6*Math.max(0,Math.sin(t*.8)));lS(e[1],[.09,-.083,.19],-.05+r*.05*n,0,.06*Math.sin(t*1.3)*n,0,Math.abs(r)*.003*n),lS(e[2],[-.055,X,.17],0,0,.02*Math.sin(t*1.1)*n);let i=(.5+.5*Math.sin(t*1.1))*.016*n;e[3].makeTranslation(i,-i*.6,i*.3),e[4].makeTranslation(i*.5,-i*.3,0)},wisps:[gS([.03,-.05,.24],.08,`#ffc95e`,.28)]}],glows:[{at:[.18,.13,.13],color:`#ff9a42`,power:1.5,reach:.3,piece:1},{at:[-.06,-.03,-.09],color:`#ffc776`,power:1.1,reach:.22,piece:0},{at:[-.07,-.12,.13],color:`#ffe2a2`,power:.8,reach:.14,piece:1},{at:[.02,.02,.36],color:`#ffc98a`,power:1.1,reach:.24,piece:2},{at:[-.3,.35,-.3],color:`#6f8ad8`,power:.8,reach:.6,piece:-1}]}}function vS(){let e=U(`#8c5c3a`);return{sky:`#7a5688`,earth:`#6a3c34`,sparks:`#ffb35c`,ground:{build(e){uS(e,U(`#5f5a7c`,0,1)),e.sculpt(.0125,e=>{e.ball([.24,X-.012,.13],[.2,.028,.24],U(`#c08a58`),{k:0}),e.ball([.09,X-.012,.27],[.2,.022,.12],U(`#c08a58`),{k:.03})})}},pieces:[{build(t){t.sculpt(.0075,e=>{e.bone=1,e.ball([-.15,-.165,0],[.15,.052,.052],U(`#2f7f86`),{k:0}),e.ball([-.15,-.135,0],[.135,.05,.042],U(`#a8714a`),{k:.006,cut:!0}),e.slab([-.15,-.105,0],[.2,.035,.1],.004,U(`#e8dcc0`),{k:.004,cut:!0})}),Z(t,[-.21,-.15,0],[.02,.008,.085],e,[0,0,0],1),sS(t,{at:[-.14,-.175,0],yaw:.75,size:.95,skin:`#7d4a2e`,top:`#e9e2cf`,low:`#46566a`,bone:1,armBone:2,hands:[[-.045,.08,.03],[.05,.2,.02]],hair:dS(`#1f1512`)}),t.sculpt(.0055,e=>{e.bone=2,e.ball([-.092,.026,0],[.042,.006,.04],U(`#e2bb6a`),{k:0,turn:[0,0,.5]}),e.ball([-.096,.036,0],[.021,.016,.02],U(`#e2bb6a`),{k:.004})});for(let[e,n,r]of[[-.245,0,.3],[-.228,.018,-.2],[-.258,-.016,.1]])t.sculpt(.0052,t=>{t.bone=1,t.ball([e,-.128,n],[.026,.011,.008],U(`#b9d4dc`,.25),{k:0,turn:[0,0,r]}),t.ball([e-.027,-.128-r*.02,n],[.008,.012,.004],U(`#8fb6c4`,.2),{k:.006})})},move(e,t,n){let r=Math.sin(t*1.1)*.05;lS(e[1],[-.15,-.18,0],0,0,r,.045*n,Math.sin(t*1.4)*.004),lS(e[2],[-.112,-.05,0],0,0,r+n*.28*Math.sin(t*3.2),.045*n,Math.sin(t*1.4)*.004)}},{build(e){let t=(t,n,r,i,a)=>{let o=[t+i,X+r,n];e.sculpt(.0085,e=>{e.path([[t,X-.005,n],[t+i*.3,X+r*.5,n],o],[.016,.011,.009],U(`#8b6b4c`),{k:0}),e.bone=a,e.layer(.0075);for(let t=0;t<7;t++){let r=t/7*Math.PI*2+.3,i=.115;e.path([o,[o[0]+Math.cos(r)*i*.5,o[1]+.028,n+Math.sin(r)*i*.45],[o[0]+Math.cos(r)*i,o[1]-.026,n+Math.sin(r)*i*.9]],[.008,.0125,.003],U(`#6fc060`,.16),{k:.004})}e.layer(.0075);for(let t=0;t<3;t++)e.ball([o[0]+Math.cos(t*2.1)*.014,o[1]-.012,n+.006+Math.sin(t*2.1)*.012],.0125,U(`#efe6d2`,.18),{k:.002})})};t(.31,-.08,.43,-.06,1),t(.35,0,.3,0,2);for(let t=0;t<3;t++)nS(e,[.255+Math.cos(t*2.1)*.03,X+.02,.1+Math.sin(t*2.1)*.026],[.016,.014,.016],U(`#57504c`));e.sculpt(.0065,e=>{e.ball([.255,X+.056,.1],[.042,.032,.042],U(`#5c3a2c`),{k:0}),e.slab([.255,X+.092,.1],[.06,.018,.06],.002,U(`#fff3dc`,.3),{k:.003,cut:!0})}),tS(e,[.255,X+.075,.1],.034,.034,.004,U(`#fff3dc`,.4))},move(e,t){lS(e[1],[.25,.23,-.08],.03*Math.sin(t*.9),0,.05*Math.sin(t*.7)),lS(e[2],[.35,.1,0],.03*Math.sin(t*1.1+1),0,.05*Math.sin(t*.8+2))},wisps:[...hS([.255,-.11,.1],`#fff1dc`,.28,6,.2),{...gS([.255,-.185,.115],.045,`#ff8a3a`,.9,.35)}]},{build(e){e.add(new Cm(.105,32,20),U(`#ff8a2a`,.95),W([-.06,-.06,-.33],[0,0,0],[1,1,.2])),e.sculpt(.0095,e=>{for(let[t,n,r,i]of[[-.24,.06,.09,.012],[.09,.1,.11,.013],[-.1,.16,.12,.011],[.17,.02,.07,.009],[-.26,-.03,.06,.008]])e.ball([t,n,-.3],[r,i,.016],U(`#ff9a5e`,.42),{k:.004});e.layer(.012);for(let[t,n,r]of[[-.27,.1,.035],[-.14,.09,.02],[.12,.12,.028],[.24,.08,.04]])e.ball([t,-.185,-.3],[n,r,.03],U(`#5b3550`),{k:.02})});for(let[t,n]of[[-.17,.21],[-.13,.225],[-.2,.235]])for(let r of[-1,1])Z(e,[t+r*.007,n,-.26],[.017,.002,.004],U(`#4a2b3c`),[0,0,r*.42],1)},move(e,t,n){e[1].makeTranslation(t*.012%.2*n,Math.sin(t*.9)*.006,0)},wisps:[gS([-.06,-.05,-.31],.32,`#ff7a2c`,.42),gS([-.06,-.05,-.31],.15,`#ffb35a`,.4)]},{build(t){Z(t,[.09,-.118,.2],[.17,.01,.1],U(`#e8dcc4`)),Z(t,[.09,-.131,.2],[.176,.02,.106],U(`#c2503a`));for(let n of[.02,.16])for(let r of[.165,.235])m6(t,[n,X,r],[n,-.13,r],.005,e);for(let e of[.045,.135]){tS(t,[e,-.109,.205],.022,.029,.008,U(`#f6efe0`,.1)),tS(t,[e,-.103,.205],.022,.022,.003,U(`#ff9a3c`,.45));for(let n=0;n<6;n++)nS(t,[e+Math.cos(n*2.4)*.011,-.0995,.205+Math.sin(n*2.4)*.011],[.0052,.0028,.0042],U(`#7fdc56`,.5))}Z(t,[.205,-.165,.2],[.05,.07,.05],e),sS(t,{at:[.205,-.128,.2],yaw:-.95,sit:!0,size:1.02,skin:`#8f5636`,top:`#2f8f86`,low:`#e9dcc2`,skirt:!0,bone:1,hands:[[-.02,.028,.055],[.022,.03,.055]],hair:(e,t)=>{e.ball([0,t[1]+.013,-.007],[.0375,.033,.036],U(`#e05a30`),{k:0}),e.limb([.026,t[1]+.034,.004],[.045,t[1]+.05,.002],.006,.009,U(`#f3b14c`),{k:.003});for(let n of[-1,1])e.ball([n*.036,t[1]-.018,.004],.0068,U(`#ffc75e`,.5),{k:.001})}}),Z(t,[-.02,-.158,.235],[.045,.01,.045],e,[0,.5,0]);for(let[n,r]of[[-.036,.222],[-.004,.22],[-.02,.252]])m6(t,[n,X,r],[n,-.16,r],.004,e)},move(e,t,n){lS(e[1],[.205,-.128,.2],.03*Math.sin(t*.8),-.12*n,.02*Math.sin(t*1.1))},wisps:[...hS([.045,-.095,.205],`#fff1dc`,.2,4,.1),...hS([.135,-.095,.205],`#fff1dc`,.2,4,.1)]}],glows:[{at:[-.06,-.02,-.24],color:`#ff7d30`,power:1.9,reach:.42,piece:2,bloom:.35},{at:[.255,-.15,.16],color:`#ff9a4a`,power:.9,reach:.13,piece:1,flicker:.3},{at:[.05,.05,.42],color:`#ffc08a`,power:1.25,reach:.3,piece:3},{at:[-.2,.1,.3],color:`#c98bd0`,power:.8,reach:.4,piece:0}]}}function yS(){let e=U(`#6d4228`);return{sky:`#3a4880`,earth:`#4a2a34`,sparks:`#ffa544`,ground:{build(e){uS(e,U(`#8a5f42`)),e.sculpt(.0125,e=>{for(let[t,n,r]of[[-.3,.16,.05],[.33,.12,.045],[-.26,-.24,.07]])e.ball([t,X,n],[r,r*.42,r],U(`#4d7048`),{k:0})})}},pieces:[{build(e){e.sculpt(.0065,e=>{e.drum([0,X+.026,.25],.045,.066,.026,.006,U(`#b8c4cc`),{k:0}),e.ball([0,X+.062,.25],[.056,.024,.056],U(`#8b949c`),{k:.003,cut:!0})});for(let t=0;t<34;t++){let n=t*2.4,r=.0085*Math.sqrt(t);nS(e,[Math.cos(n)*r,X+.049-r*.08,.25+Math.sin(n)*r],[.0068,.0055,.006],U(`#ffcf3e`,.4))}let t=(t,n,r)=>e.sculpt(.0052,e=>{e.bone=r,e.ball(t,[.009,.026,.009],U(`#ffcf3e`,.3),{k:0,turn:n}),e.limb([t[0],t[1]-.014,t[2]],[t[0],t[1]-.034,t[2]],.009,.004,U(`#8fbf5a`),{k:.004})}),n=U(`#8a5a38`);Z(e,[-.13,X+.024,.2],[.065,.05,.06],n,[0,.5,0]),Z(e,[.13,X+.024,.2],[.065,.05,.06],n,[0,-.5,0]),sS(e,{at:[-.13,X+.058,.2],yaw:.75,sit:!0,size:.98,skin:`#dba07c`,top:`#d2553c`,low:`#4a5a72`,bone:1,face:`laugh`,hands:[[0,.05,.06],[.028,.045,.062]],hair:dS(`#5a3420`)}),sS(e,{at:[.115,X+.058,.22],yaw:-.75,sit:!0,size:.98,skin:`#c98f6d`,top:`#4a86ae`,low:`#6b5a48`,bone:2,face:`laugh`,hands:[[-.028,.045,.062],[0,.05,.06]],hair:(e,t)=>{dS(`#2c1d16`)(e,t);for(let n=0;n<5;n++)e.limb([-.022+n*.011,t[1]+.032,0],[-.03+n*.015,t[1]+.054,.002],.009,.004,U(`#2c1d16`),{k:.004})}}),t([-.075,X+.115,.245],[0,0,.5],1),t([.075,X+.115,.245],[0,0,-.5],2)},move(e,t,n){lS(e[1],[-.13,X+.05,.2],.05*Math.sin(t*5)*n,.12*n*Math.sin(t*.7),.04*Math.sin(t*2.1)),lS(e[2],[.13,X+.05,.2],.05*Math.sin(t*5+2)*n,.12*n*Math.sin(t*.7+.6),.04*Math.sin(t*2.3+1))}},{build(e){Z(e,[.22,-.095,-.15],[.2,.21,.13],U(`#e6dccb`)),Z(e,[.22,-.195,-.083],[.202,.025,.004],U(`#3c78a8`));for(let t of[-1,1])Z(e,[.22+t*.06,.042,-.15],[.142,.012,.17],U(`#b05334`),[0,0,t*-.5]);Z(e,[.175,-.12,-.082],[.062,.135,.005],U(`#ffd9a0`,.5)),Z(e,[.268,-.085,-.082],[.05,.05,.005],U(`#ffd9a0`,.6)),Z(e,[.268,-.085,-.078],[.004,.05,.004],U(`#3c78a8`)),sS(e,{at:[.272,X,.05],yaw:-.45,size:1.28,skin:`#c78c68`,top:`#efe6d6`,low:`#5f8f86`,skirt:!0,bone:1,hands:[[-.022,.128,.056],[.022,.128,.056]],hair:fS(`#3a2820`)});let t=[.24,X+.172,.122];tS(e,t,.0165,.018,.036,U(`#f7f2e6`,.22),[0,0,0],1),rS(e,[t[0]-.021,t[1],t[2]],.0095,.003,U(`#f7f2e6`,.22),[0,0,0],1),tS(e,[t[0],t[1]+.0185,t[2]],.015,.015,.002,U(`#fff7e4`,.6),[0,0,0],1)},move:(e,t,n)=>lS(e[1],[.272,X,.05],0,0,.018*Math.sin(t*1.2),0,.002*Math.sin(t*2)*n),wisps:hS([.24,0,.122],`#fff6e6`,.34,6,.16)},{build(t){for(let n=0;n<4;n++){let r=X+.012+n*.022;for(let i of[-1,1]){let a=.075-n*.011;n%2?m6(t,[-.06-a,r,0+i*a*.6],[-.06+a,r,0+i*a*.6],.0105,e):m6(t,[-.06+i*a*.6,r,-a],[-.06+i*a*.6,r,a],.0105,e)}}nS(t,[-.06,X+.03,0],[.036,.026,.036],U(`#ff7a22`,1.2))},wisps:[...Array.from({length:24},(e,t)=>({at:[-.06+Math.cos(t*2.4)*.026,-.14,Math.sin(t*2.4)*.024],drift:[Math.cos(t*2.4)*-.018,.19+t%3*.05,0],size:[.072,.016],color:[`#ff6a1c`,`#ff9a34`,`#ffc65a`][t%3],alpha:.62,light:.9,life:.8+t%4*.16,phase:t*.37%1,swirl:.008})),...Array.from({length:14},(e,t)=>({at:[-.06,-.08,0],drift:[Math.cos(t*1.9)*.1,.34+t%3*.08,Math.sin(t*1.9)*.08],size:[.007,.003],color:`#ffb24a`,alpha:1,light:1,life:2+t%5*.4,phase:t*.61%1,swirl:.03})),gS([-.06,-.08,.02],.24,`#ff7a2a`,.42,.25)]},{build(t){let n=[`#e8503a`,`#ffc843`,`#4fae7a`,`#4a8fd0`,`#f08fb0`].map(e=>U(e,.2));m6(t,[-.34,X,-.08],[-.34,.235,-.08],.0065,e),m6(t,[.35,X,-.08],[.35,.225,-.08],.0065,e);let r=(e,r,i,a,o)=>iS(t,e,r,i,U(`#d8c8a4`),.0016,a,o).slice(1,-1).forEach((e,r)=>{let i=n[r%n.length];Z(t,[e[0],e[1]-.0165,e[2]],[.028,.026,.002],i,[0,0,0],o);for(let n of[-1,1])t.add(new df(1e-4,.0098,.014,3),i,W([e[0]+n*.0085,e[1]-.0345,e[2]],[Math.PI,0,0],[.8,1,.12]),o)});r([-.34,.225,-.08],[.35,.215,-.08],.05,16,1),r([-.34,.225,-.08],[.22,.09,-.2],.035,13,2),t.sculpt(.0085,e=>{e.bone=3,e.ball([.09,.31,-.14],[.042,.048,.042],U(`#ff9a4a`,.75),{k:0}),e.limb([.09,.27,-.14],[.09,.25,-.14],.024,.013,U(`#ffd27a`,.95),{k:.016})})},move(e,t,n){lS(e[1],[0,.21,-.03],.16*Math.sin(t*1.7),0,0),lS(e[2],[-.06,.15,-.14],.16*Math.sin(t*1.5+1),0,0),e[3].makeTranslation(.02*Math.sin(t*.4),.05*n+.012*Math.sin(t*.7),0)},wisps:[gS([.09,.3,-.13],.11,`#ff9a4a`,.4,.15),...Array.from({length:16},(e,t)=>({at:[.24+Math.cos(t*2.4)*.03,.09,.125+Math.sin(t*2.4)*.02],drift:[0,-.1,0],size:[.0052,.0052],color:`#c4703a`,alpha:.95,light:.3,life:1.8+t%4*.3,phase:t*.41%1,swirl:.008})),...Array.from({length:16},(e,t)=>({at:[Math.cos(t*2.39)*.09*Math.sqrt(t*.9),.33-.012*(t*5%9),-.22],size:[.006,.006],color:`#cfe0ff`,alpha:.9,light:1,flicker:.5,phase:t*.13}))]}],glows:[{at:[-.06,-.07,.05],color:`#ff8432`,power:2.3,reach:.27,piece:2,flicker:.28},{at:[.2,-.02,.17],color:`#ffd9a0`,power:1,reach:.17,piece:1},{at:[0,.03,.42],color:`#ffc489`,power:1,reach:.25,piece:0},{at:[.05,.28,.06],color:`#ffb877`,power:1,reach:.3,piece:3},{at:[-.3,.35,-.25],color:`#6f86dc`,power:.7,reach:.6,piece:-1}]}}function bS(){let e=U(`#8a5a3a`),t=U(`#4b4f5a`);return{sky:`#3b4670`,earth:`#33211d`,sparks:`#ffc56a`,ground:{build(e){for(let t=0;t<9;t++)Z(e,[-.32+t*.08,X-.008,0],[.077,.016,.52],U(t%2?`#7a5038`:`#6d4631`));e.sculpt(.01,e=>e.ball([.01,X,.13],[.14,.006,.08],U(`#a3453a`),{k:0}));let t=U(`#7f8a78`);for(let[n,r]of[[-.29,.14],[.14,.32]])Z(e,[n,0,-.24],[r,.4,.014],t);Z(e,[-.12,-.11,-.24],[.2,.18,.014],t),Z(e,[-.12,.185,-.24],[.2,.03,.014],t)}},pieces:[{build(e){e.sculpt(.0105,e=>{e.slab([-.17,-.13,.06],[.155,.022,.085],.016,U(`#ece3d2`),{k:0}),e.layer(),e.slab([-.13,-.119,.062],[.118,.022,.09],.016,U(`#5b7f9e`),{k:0}),e.layer(),e.slab([-.285,-.095,.06],[.034,.018,.06],.016,U(`#fff8ea`),{k:0,turn:[0,0,.25]})});for(let n of[-.33,-.015]){for(let r of[-.02,.14])m6(e,[n,X,r],[n,n<-.1?-.02:-.08,r],.0055,t);m6(e,[n,n<-.1?-.025:-.085,-.02],[n,n<-.1?-.025:-.085,.14],.0055,t)}sS(e,{at:[-.13,-.1,.13],yaw:.25,sit:!0,size:1.12,skin:`#d9a884`,top:`#e9e4d8`,low:`#5a4a44`,bone:1,armBone:2,hands:[[-.026,.03,.056],[.014,.088,.05]],hair:(e,t)=>{dS(`#2a2024`)(e,t),e.ball([.012,t[1]+.034,.012],[.024,.012,.016],U(`#2a2024`),{k:.008})}}),tS(e,[-.116,-.071,.19],.026,.038,.012,U(`#f6efe0`,.1),[0,0,0],1);for(let t=0;t<9;t++)rS(e,[-.116+Math.cos(t*2.4)*.011,-.063+t%3*.003,.19+Math.sin(t*2.4)*.011],.0135,.0026,U(`#ffd672`,.38),[Math.PI/2+.3*Math.sin(t*3),.3*Math.cos(t*5),0],1);m6(e,[-.103,-.005,.187],[-.112,-.06,.19],.0022,U(`#ffe6a6`,.4),2)},move(e,t,n){lS(e[1],[-.13,-.1,.13],.03*Math.sin(t*1.1),0,.02*Math.sin(t*.8)),lS(e[2],[-.13,-.03,.13],.03*Math.sin(t*1.1)-.16*n*Math.max(0,Math.sin(t*1.6)),0,.02*Math.sin(t*.8))},wisps:hS([-.116,-.055,.19],`#fff1dc`,.22,5,.12)},{build(e){let n=U(`#e9e0cc`);Z(e,[-.12,.075,-.231],[.17,.18,.006],U(`#5d8fd6`,.32));for(let t of[-.018,.168])Z(e,[-.12,t,-.222],[.196,.013,.026],n);for(let t of[-.212,-.12,-.028])Z(e,[t,.075,-.222],[.011,.19,.02],n);((t,r,i)=>{let a=(e,n)=>[t[0]+Math.cos(r)*e,t[1]+n,t[2]-Math.sin(r)*e];for(let t of[-.08,0,.08])Z(e,a(.042,t),[.084,.009,.008],n,[0,r,0],i);for(let t of[.004,.08])Z(e,a(t,0),[.009,.168,.008],n,[0,r,0],i)})([-.208,.075,-.205],-.95,1),e.sculpt(.0085,e=>{e.bone=2;for(let t=0;t<5;t++){let n=-.052+t*.0155;e.path([[n,.178,-.2],[n*.75-.004,.08,-.192+t%2*.006],[n*1.25-.012,-.022,-.18+t%2*.008]],[.0068,.0062,.0088],U(t%2?`#e9c89a`:`#f3dcb6`,.05),{k:.004})}}),m6(e,[-.235,.182,-.2],[.02,.182,-.2],.0035,t),Z(e,[-.12,-.03,-.2],[.2,.01,.045],n)},move(e,t,n){lS(e[1],[-.208,.075,-.205],0,.16*Math.sin(t*1.3)*(.5+n*.5),0),lS(e[2],[-.015,.175,-.2],-.12-.16*Math.max(0,Math.sin(t*1.3+.6)),0,.07*Math.sin(t*1.1))},wisps:[...Array.from({length:22},(e,t)=>({at:[-.2+t*.618%1*.17,.165,-.222+t%4*.012],drift:[.025,-.19-t%4*.02,t%4*.02],size:[.004,.005],color:`#a9cbff`,alpha:.9,light:.8,life:.55+t%5*.07,phase:t*.37%1})),gS([-.12,.08,-.19],.16,`#5f92e0`,.3)]},{build(t){Z(t,[.09,-.15,.03],[.12,.1,.1],e),Z(t,[.09,-.098,.03],[.13,.008,.11],U(`#a8744c`)),Z(t,[.09,-.13,.081],[.09,.03,.004],U(`#9a6844`)),nS(t,[.09,-.13,.086],.005,U(`#d8b056`,.2)),tS(t,[.09,-.084,.03],.04,.036,.022,U(`#c9c3b6`)),rS(t,[.09,-.072,.03],.029,.0038,U(`#ff5a1f`,1.4),[Math.PI/2,0,0]),t.sculpt(.006,e=>{e.drum([.09,-.042,.03],.034,.038,.024,.005,U(`#8f98a3`),{k:0}),e.drum([.09,-.028,.03],.031,.034,.022,.003,U(`#6a727c`),{k:.002,cut:!0}),e.limb([.126,-.03,.036],[.19,-.022,.05],.0058,.0065,U(`#2b2623`),{k:.004})}),t.sculpt(.0052,e=>{e.ball([.09,-.027,.03],[.031,.0065,.031],U(`#fffaf0`,.35),{k:0}),e.layer(),e.ball([.094,-.021,.036],[.0145,.0115,.0145],U(`#ffae1c`,.85),{k:0})});for(let e of[-1,1])nS(t,[.03+e*.011,-.0835,.066],[.0088,.0115,.0088],U(`#f0dcc4`))},wisps:[...hS([.09,-.015,.03],`#fff1dc`,.3,7,.22),gS([.09,-.03,.05],.12,`#ff9a3a`,.42,.12)]},{build(n){Z(n,[.265,-.1,.08],[.16,.01,.13],e);for(let t of[.2,.335])for(let r of[.03,.135])m6(n,[t,X,r],[t,-.1,r],.0055,e);for(let e of[-1,1])Z(n,[.24+e*.027,-.0885,.1],[.054,.005,.072],U(`#fbf3df`,.22),[0,.12,e*.12]);for(let e of[-1,1])for(let t=0;t<5;t++)Z(n,[.24+e*.027,-.085,.076+t*.012],[.036-t%2*.01,.002,.0022],U(`#5a4636`),[0,.12,e*.12]);m6(n,[.272,-.082,.13],[.296,-.068,.094],.0026,U(`#d8503a`,.1)),n.sculpt(.0058,e=>{e.ball([.315,-.09,.115],[.03,.006,.026],U(`#e9eef4`),{k:0}),e.layer(),e.slab([.315,-.078,.113],[.019,.0095,.013],.003,U(`#ffcb45`,.45),{k:0,turn:[0,.4,0]})}),m6(n,[.31,-.095,.045],[.31,-.015,.045],.0042,t),tS(n,[.31,-.093,.045],.02,.018,.007,t),n.add(new df(.017,.037,.042,18,1),U(`#ffb65a`,.85),W([.31,.005,.045])),Z(n,[.2,-.03,-.222],[.125,.32,.014],U(`#7d4a34`));for(let e of[-.11,.04])Z(n,[.2,e,-.214],[.085,.11,.004],U(`#935b40`));oS(n,`9`,[.2,.055,-.209],.042,U(`#ffcf6a`,.85),.0036),nS(n,[.15,-.05,-.208],.0075,U(`#ffcf6a`,.4))},wisps:[gS([.31,0,.05],.15,`#ffa64e`,.45)]}],glows:[{at:[.09,0,.1],color:`#ff9540`,power:1.6,reach:.2,piece:2,flicker:.12},{at:[.3,0,.1],color:`#ffb866`,power:1.6,reach:.22,piece:3},{at:[-.12,.08,-.13],color:`#6fa0f0`,power:1.3,reach:.22,piece:1},{at:[-.09,.07,.36],color:`#ffd0a0`,power:1.2,reach:.25,piece:0}]}}function xS(){let e=U(`#d9e2d6`),t=U(`#97643e`);return{sky:`#4a5268`,earth:`#3a2620`,sparks:`#ffcc74`,ground:{build(t){for(let e=0;e<9;e++)for(let n=0;n<7;n++){let r=-.32+e*.08,i=-.21+n*.08;Math.hypot(r,i)<.41&&Z(t,[r,X-.008,i],[.078,.016,.078],(e+n)%2?U(`#b98a6a`):U(`#e2d5bd`))}let n=U(`#c9b98a`);for(let[e,r]of[[-.29,.13],[.15,.32]])Z(t,[e,0,-.25],[r,.4,.014],n);Z(t,[-.12,-.13,-.25],[.21,.14,.014],n),Z(t,[-.12,.18,-.25],[.21,.04,.014],n);for(let n=0;n<4;n++)for(let r=0;r<2;r++)Z(t,[.095+n*.056,.005+r*.056,-.241],[.053,.053,.004],e)}},pieces:[{build(e){e.sculpt(.0105,e=>e.slab([.2,-.125,-.06],[.1,.075,.075],.014,U(`#e9e4d6`),{k:0})),Z(e,[.2,-.135,.017],[.14,.075,.005],U(`#3a3f48`)),Z(e,[.2,-.09,.024],[.14,.006,.006],U(`#b9bfc6`));for(let t=0;t<4;t++)tS(e,[.14+t*.04,-.068,.019],.0075,.0075,.012,U(`#b2392e`),[Math.PI/2,0,0]);for(let t of[.15,.25])rS(e,[t,-.047,-.055],.026,.004,U(`#33363d`),[Math.PI/2,0,0]);rS(e,[.15,-.043,-.055],.02,.003,U(`#ff7a2a`,1.3),[Math.PI/2,0,0]),e.sculpt(.007,e=>{e.drum([.15,-.005,-.055],.043,.046,.034,.008,U(`#9aa4ae`),{k:0}),e.drum([.15,-.031,-.055],.0445,.0455,.011,.005,U(`#241a18`),{k:.006});for(let t of[-1,1])e.limb([.15+t*.045,.012,-.055],[.15+t*.06,.012,-.055],.0055,.0055,U(`#2b2623`),{k:.004});e.layer(),e.bone=1,e.ball([.15,.032,-.055],[.047,.012,.047],U(`#aab4be`),{k:0}),e.ball([.15,.05,-.055],.0085,U(`#2b2623`),{k:.004})});for(let t=0;t<12;t++)nS(e,[.15+Math.cos(t*2.4)*.042,.027,-.055+Math.sin(t*2.4)*.042],[.005,.0035,.004],U(t%3?`#1d1614`:`#efe6d2`))},move:(e,t)=>lS(e[1],[.19,.03,-.055],0,0,-.1-.07*Math.abs(Math.sin(t*7))*(.5+.5*Math.sin(t*1.3))),wisps:Array.from({length:20},(e,t)=>({at:[.14,.035,-.04],drift:[-.05+t%3*.03,.3,.02],size:[.032,.085],color:t%3?`#4c464e`:`#a8a0a4`,alpha:1,light:0,life:3+t%4*.35,phase:t/20,swirl:.022}))},{build(e){let t=U(`#4f8f7c`);Z(e,[-.12,.05,-.241],[.19,.2,.006],U(`#ffb655`,.28));for(let n of[-.055,.155])Z(e,[-.12,n,-.228],[.22,.014,.03],t);for(let n of[-.222,-.018])Z(e,[n,.05,-.228],[.014,.21,.026],t);for(let t of[-1,1])Z(e,[-.12+t*.145,.05,-.205],[.082,.19,.009],U(`#5fa58f`),[0,t*-.55,0]);e.sculpt(.0085,e=>{e.bone=2,e.ball([-.165,.035,-.234],[.022,.026,.006],U(`#a35a34`,.1),{k:0}),e.ball([-.165,-.015,-.234],[.036,.036,.006],U(`#a35a34`,.1),{k:.012}),e.ball([-.165,.062,-.234],[.013,.012,.006],U(`#a35a34`,.1),{k:.006})});for(let t of[-.2,-.042]){tS(e,[t,-.036,-.205],.0125,.0165,.024,U(`#c0603c`));for(let n=0;n<5;n++)nS(e,[t+Math.cos(n*2.4)*.012,-.013+n%2*.009,-.205+Math.sin(n*2.4)*.009],.0088,n%2?U(`#f06a7a`,.2):U(`#5da55a`))}sS(e,{at:[-.055,X,-.13],yaw:-1.25,size:1.3,skin:`#cf9a78`,top:`#e58a5a`,low:`#f1e6cf`,skirt:!0,face:`laugh`,bone:1,armBone:3,hands:[[-.028,.115,.05],[.03,.17,.052]],hair:fS(`#6a4a3a`)});for(let t=0;t<7;t++)nS(e,[.078+t%2*.013,.135-t*.018,-.225],[.0115,.0125,.0105],U(`#ffd98a`,.45));m6(e,[.084,.17,-.226],[.084,.12,-.226],.003,U(`#c9a45e`))},move(e,t,n){let r=Math.sin(t*2.6);lS(e[1],[-.055,X,-.13],0,-.1*n*Math.max(0,Math.sin(t*.45)),.022*Math.sin(t*1.3)),lS(e[2],[-.165,-.05,-.23],0,0,.06*Math.sin(t*1.9+1)),lS(e[3],[-.055,.02,-.13],0,-.1*n*Math.max(0,Math.sin(t*.45)),.022*Math.sin(t*1.3)+r*.14*(.4+.6*n))},wisps:[gS([-.12,.05,-.2],.24,`#ffa540`,.26)]},{build(e){tS(e,[-.03,-.112,.17],.115,.115,.01,U(`#f0e4cc`)),e.add(new df(.117,.123,.03,26,1,!0),U(`#cf5d4a`),W([-.03,-.128,.17])),m6(e,[-.03,X,.17],[-.03,-.12,.17],.011,t);for(let[t,n]of[[-.082,!0],[.03,!0]])tS(e,[t,-.103,.185],.026,.034,.007,U(`#f8f3e8`,.1)),n&&e.sculpt(.0052,e=>{for(let n=0;n<5;n++)e.ball([t+Math.cos(n*1.26)*.011,-.099,.187+Math.sin(n*1.26)*.01],[.0115,.0042,.0105],U(`#fffaf0`,.3),{k:.004});e.layer(),e.ball([t+.002,-.0945,.188],[.0098,.0072,.0098],U(`#ffae1c`,.85),{k:0})});for(let[n,r]of[[-.205,.95],[.145,-.95]]){Z(e,[n,-.143,.14],[.055,.01,.055],t,[0,r,0]);for(let[r,i]of[[-.02,-.02],[.02,-.02],[-.02,.02],[.02,.02]])m6(e,[n+r,X,.14+i],[n+r,-.143,.14+i],.004,t);let i=[n-Math.sin(r)*.027,-.095,.14-Math.cos(r)*.027];Z(e,i,[.052,.022,.007],t,[0,r,0]);for(let n of[-1,1])m6(e,[i[0]+n*Math.cos(r)*.022,-.143,i[2]-n*Math.sin(r)*.022],[i[0]+n*Math.cos(r)*.022,-.085,i[2]-n*Math.sin(r)*.022],.0038,t)}sS(e,{at:[-.205,-.132,.14],yaw:.95,sit:!0,size:1.12,skin:`#d8a88a`,top:`#b8924c`,low:`#4d5668`,bone:1,armBone:2,face:`calm`,hands:[[-.016,.036,.058],[.02,.06,.058]],hair:(e,t)=>{for(let n of[-1,1])e.ball([n*.031,t[1]+.004,-.008],[.009,.017,.017],U(`#4a3a32`),{k:0});e.ball([0,t[1]+.004,-.02],[.03,.024,.018],U(`#4a3a32`),{k:.004})}})},move(e,t,n){lS(e[1],[-.205,-.13,.14],.02*Math.sin(t*.9),.2*n*Math.max(0,Math.sin(t*.45)),0),lS(e[2],[-.205,-.06,.14],.02*Math.sin(t*.9)-.1*n*Math.max(0,Math.sin(t*4)),.2*n*Math.max(0,Math.sin(t*.45)),0)},wisps:[...hS([-.082,-.09,.187],`#fff1dc`,.2,4,.09),...hS([.03,-.09,.187],`#fff1dc`,.2,4,.09)]}],glows:[{at:[-.15,.06,-.16],color:`#ffb048`,power:1.35,reach:.27,piece:1,bloom:.3},{at:[.15,-.03,.04],color:`#ff7c34`,power:1.1,reach:.14,piece:0,flicker:.25},{at:[-.04,.1,.34],color:`#ffd4a0`,power:1.35,reach:.3,piece:2},{at:[.25,.25,.1],color:`#bcd0e8`,power:.7,reach:.4,piece:-1}]}}function SS(){let e={build(e){let t=U(`#93603c`);Z(e,[.17,-.142,-.03],[.24,.115,.1],U(`#3f8a7c`));for(let t=0;t<6;t++)Z(e,[.07+t*.04,-.142,.021],[.004,.112,.004],U(`#64b09c`));Z(e,[.17,-.08,-.025],[.26,.012,.125],t);for(let n of[.052,.288])for(let r of[-.08,.03])m6(e,[n,-.08,r],[n,r>0?.075:.115,r],.0048,t);for(let t=0;t<8;t++){let n=.05+t*.0343,r=t%2?U(`#f4ead6`,.06):U(`#e0533c`,.08);Z(e,[n,.1,-.022],[.034,.007,.15],r,[.32,0,0]),e.add(new df(.017,.017,.007,14,1,!1,0,Math.PI),r,W([n,.076,.05],[Math.PI/2,Math.PI/2,0]))}let n=U(`#ffcf3c`,.32);for(let[t,r,i]of[[.09,-.02,5],[.235,-.03,6]])for(let a=0;a<i;a++)e.sculpt(.0056,e=>{let o=(a-(i-1)/2)*.0125;e.path([[t+o-.004,-.066,r+.03],[t+o,-.058,r],[t+o*.4,-.036,r-.02]],[.0045,.0082,.0042],n,{k:0})});tS(e,[.165,-.069,0],.03,.032,.01,U(`#2c2a2e`));for(let t=0;t<3;t++)e.sculpt(.0052,e=>e.path([[.15+t*.013,-.063,-.014],[.153+t*.013,-.06,.002],[.15+t*.013,-.063,.017]],[.004,.006,.004],U(`#ffb52e`,.6),{k:0}))},wisps:hS([.165,-.06,0],`#ffe6c4`,.26,6,.13)},t=[];return{sky:`#4c4680`,earth:`#4a2c38`,sparks:`#ffc060`,ground:{build(e){uS(e,U(`#7c6a72`,0,.55));for(let t=1;t<5;t++)e.add(new wm(t*.088,.0022,4,40),U(`#5d4d5c`),W([0,X+5e-4,0],[Math.PI/2,0,0]));e.sculpt(.0115,e=>{for(let[t,n,r]of[[-.28,-.2,.06],[-.2,-.26,.05]])e.limb([t,X,n],[t,X+.12,n],.01,.009,U(`#5a4038`),{k:0}),e.ball([t,X+.17,n],r,U(`#3f6b52`),{k:.01}),e.ball([t+.025,X+.2,n],r*.7,U(`#4a7a5c`),{k:.01})})}},pieces:[e,{build(e){let n=U(`#4a4f5e`),r=[[-.33,.19,-.1],[0,.29,-.2],[.34,.19,-.06],[.24,.12,.22],[-.27,.13,.17]];for(let t of r.slice(0,3))m6(e,[t[0],X,t[2]],t,.0055,n);let i=(r,i,a,o)=>iS(e,r,i,a,n,.0014,o).slice(1,-1).forEach(n=>{nS(e,[n[0],n[1]-.01,n[2]],[.0078,.0095,.0078],U(`#ffc25e`,1.25)),t.push([n[0],n[1]-.01,n[2]])});i(r[0],r[1],.03,8),i(r[1],r[2],.03,8),e.sculpt(.0085,e=>e.ball([0,.31,-.2],.022,U(`#ffb648`,1),{k:0})),tS(e,[0,.287,-.2],.014,.02,.012,n)},get wisps(){return[...t.map((e,t)=>({...gS(e,.042,`#ffa93e`,.62,.12),phase:t*.17})),gS([0,.31,-.19],.17,`#ffb04a`,.5)]}},{build(e){Z(e,[-.17,-.162,.1],[.12,.012,.05],U(`#a06a42`),[0,.4,0]);for(let t of[-1,1])Z(e,[-.17+t*.043,-.182,.1-t*.018],[.01,.034,.04],U(`#4a4f5e`),[0,.4,0]);let t=[-.165,-.142,.1];sS(e,{at:t,yaw:.45,sit:!0,size:1.2,skin:`#a9693f`,top:`#efe3c8`,low:`#4d5a3a`,bone:1,hands:[[-.046,.045,.045],[.046,.045,.045]],hair:(e,t)=>{dS(`#241812`)(e,t),mS(e,t)}});let n=W(t,[0,.45,0],1.2),r=(t,r,i,a,o=.062)=>e.add(new lf(r,o,.034),i,n.clone().multiply(W([t,.045,.047])),a);r(-.034,.018,U(`#c4303a`,.08),2),r(.034,.018,U(`#c4303a`,.08),3);for(let e=0;e<5;e++)r(-.02+e*.01,.0098,e%2?U(`#6a1a1c`):U(`#f0644e`,.12),1,e%2?.05:.058);for(let t=0;t<5;t++)e.add(new lf(.012,.006,.004),U(`#fff4de`,.25),n.clone().multiply(W([-.034,.066-t*.0105,.066])),2)},move(e,t,n){let r=Math.sin(t*3.4);lS(e[1],[-.165,-.142,.1],0,0,.05*Math.sin(t*1.7)*(.3+.7*n),0,.003*Math.abs(r)*n);let i=(.003+.0055*(.5+.5*Math.sin(t*1.7)))*(.3+.7*n);lS(e[2],[-.165,-.142,.1],0,0,.05*Math.sin(t*1.7)*(.3+.7*n),-i*.9,0,i*.44),lS(e[3],[-.165,-.142,.1],0,0,.05*Math.sin(t*1.7)*(.3+.7*n),i*.9,0,-i*.44)},wisps:Array.from({length:12},(e,t)=>({at:[-.14,-.05,.16],drift:[.1+t%3*.05,.2+t%4*.03,0],size:[.013,.004],color:[`#ffcf6a`,`#ff9a6a`,`#ffe6b0`][t%3],alpha:1,light:1,life:2.8+t%4*.3,phase:t/12,swirl:.03}))},{build(e){sS(e,{at:[.055,X,.13],yaw:-.5,size:1.22,skin:`#b87a52`,top:`#f4d9b0`,low:`#d8483c`,skirt:!0,bone:1,armBone:2,hands:[[-.03,.12,.048],[.026,.115,.05]],hair:(e,t)=>{pS(`#2a1a14`)(e,t),e.ball([.03,t[1]+.02,.012],.0095,U(`#ff7a5a`,.4),{k:.002})}}),e.add(new df(.0145,.002,.036,12),U(`#f6ecd6`,.2),W([0,X+.163,.193],[.2,0,.1]),1);for(let t=0;t<3;t++)nS(e,[-.006+t*.006,X+.184,.194],[.0055,.0095,.0055],U(`#d98a34`,.5),1)},move(e,t,n){let r=Math.sin(t*1.7);lS(e[1],[.055,X,.13],0,.3*n*Math.sin(t*.85),.05*r*(.3+.7*n)),e[2].copy(e[1])},wisps:Array.from({length:10},(e,t)=>({at:[0+Math.cos(t*2.4)*.018,.02,.193+Math.sin(t*2.4)*.012],drift:[0,-.045,0],size:[.0044,.0044],color:`#d98a4a`,alpha:.9,light:.4,life:1.6+t%3*.3,phase:t/10,swirl:.006}))}],glows:[{at:[0,.2,-.08],color:`#ffab48`,power:1.9,reach:.36,piece:1,bloom:.35},{at:[.17,0,.06],color:`#ffc26a`,power:1.2,reach:.18,piece:0},{at:[-.14,.03,.28],color:`#ffb58a`,power:1.2,reach:.22,piece:2},{at:[.05,.05,.32],color:`#ffd2a0`,power:1.1,reach:.22,piece:3}]}}function CS(e){let t=U(`#4a5570`),n=[{build(e){Z(e,[-.06,-.035,0],[.3,.17,.006],U(`#ffb65a`,.42));for(let t of[-.16,-.06,.04])Z(e,[t,-.035,.048],[.006,.17,.006],U(`#6a4530`));for(let t of[-.12,.05])Z(e,[-.06,t,.048],[.31,.009,.009],U(`#6a4530`));Z(e,[-.06,-.095,.02],[.28,.012,.03],U(`#c47a45`,.1));for(let t=0;t<3;t++){let n=-.15+t*.09;m6(e,[n,.05,.02],[n,.012,.02],.0014,U(`#2a2024`)),e.add(new df(.005,.0155,.014,14),U(`#ffcf80`,1.1),W([n,.006,.02]))}for(let t=0;t<6;t++)tS(e,[-.18+t*.045,.03-t%2*.004,.006],.007,.006,.02+t%3*.005,U([`#d8643c`,`#6aa07a`,`#e8c46a`][t%3],.12))},wisps:[gS([-.06,-.03,.07],.24,`#ff9e42`,.34)],glows:[{at:[-.06,-.05,.13],color:`#ffa04a`,power:1.9,reach:.24}]},{build(e){Z(e,[-.02,.125,.066],[.37,.072,.014],U(`#2a1c22`));for(let t of[.092,.158])Z(e,[-.02,t,.074],[.366,.0036,.004],U(`#ff6a4a`,.95));oS(e,`FOGO BAIXO`,[-.02,.125,.076],.036,U(`#ffbe5c`,1.3),.0028)},wisps:[gS([-.02,.125,.09],.2,`#ff7a3a`,.36)],glows:[{at:[-.02,.12,.17],color:`#ff7f42`,power:1.3,reach:.22}]},{build(e){tS(e,[.14,.19,-.07],.018,.018,.1,U(`#8c8f9c`)),e.add(new df(.004,.028,.016,16),U(`#8c8f9c`),W([.14,.252,-.07])),rS(e,[.14,.238,-.07],.018,.0028,U(`#ff9a4a`,.6),[Math.PI/2,0,0])},wisps:Array.from({length:12},(e,t)=>({at:[.14,.255,-.07],drift:[.07,.2,0],size:[.018,.06],color:`#ffd9b4`,alpha:.34,light:.3,life:3.6+t%4*.4,phase:t/12,swirl:.02})),glows:[{at:[.14,.27,0],color:`#ffb988`,power:.6,reach:.12}]},{build(e){let t=U(`#c3c8d0`);Z(e,[-.2,-.105,.17],[.12,.011,.05],U(`#c47a45`,.08)),m6(e,[-.245,X,.17],[-.245,-.11,.17],.005,t),m6(e,[-.155,X,.17],[-.155,-.11,.17],.005,t),tS(e,[-.2,-.096,.17],.017,.023,.007,U(`#f8f1e2`,.3)),nS(e,[-.2,-.09,.17],[.014,.0065,.014],U(`#ffc45c`,.75)),tS(e,[-.2,-.165,.245],.0045,.0045,.07,t),tS(e,[-.2,X+.004,.245],.024,.022,.007,t),tS(e,[-.2,-.127,.245],.025,.027,.013,U(`#d2473c`,.12))},wisps:[...hS([-.2,-.08,.17],`#fff1dc`,.36,6,.13),gS([-.2,-.08,.18],.1,`#ffbe70`,.4)],glows:[{at:[-.2,-.02,.24],color:`#ffc98a`,power:1.2,reach:.14}]},{build(e){Z(e,[.165,-.075,.046],[.082,.235,.006],U(`#ffc070`,.42));for(let t of[.12,.21])Z(e,[t,-.075,.052],[.01,.25,.014],U(`#6a4530`));Z(e,[.165,.047,.052],[.1,.01,.014],U(`#6a4530`));let t=-1.05,n=Math.cos(t),r=-Math.sin(t);Z(e,[.21+n*.04,-.075,.055+r*.04],[.08,.235,.008],U(`#8d5236`),[0,t,0],1),Z(e,[.21+n*.04,-.03,.055+r*.04],[.05,.09,.011],U(`#ffcf8a`,.55),[0,t,0],1),Z(e,[.165,X+.0065,.13],[.085,.003,.14],U(`#ffb45a`,.5)),nS(e,[.165,.03,.065],[.008,.009,.008],U(`#ffd76a`,.9))},move:(e,t)=>lS(e[1],[.21,0,.055],0,.06*Math.sin(t*.8),0),wisps:[gS([.165,-.07,.08],.17,`#ffb050`,.3)],glows:[{at:[.165,-.09,.17],color:`#ffb85c`,power:1.4,reach:.2}]}],r=Math.max(1,Math.min(5,e)),i=e=>Math.min(r-1,Math.floor(e*r/5)),a=Array.from({length:r},(e,t)=>{let r=n.filter((e,n)=>i(n)===t);return{build:e=>r.forEach(t=>t.build(e)),wisps:r.flatMap(e=>e.wisps??[]),move:(e,t,n)=>{for(let i of r)i.move?.(e,t,n)}}});return{sky:`#38466e`,earth:`#241f30`,sparks:`#ffc987`,ground:{build(e){uS(e,U(`#4a536c`,0,.9)),Z(e,[0,X+0,0],[.56,.012,.36],U(`#6a6c7c`)),Z(e,[0,-.02,-.12],[.5,.36,.012],t);for(let n of[-.244,.244])Z(e,[n,-.02,-.035],[.012,.36,.17],t);Z(e,[0,.075,.04],[.5,.045,.016],t),Z(e,[-.06,-.16,.045],[.32,.075,.012],U(`#7d4436`)),Z(e,[-.232,-.03,.045],[.03,.2,.012],t),Z(e,[.108,-.06,.045],[.016,.26,.012],t),Z(e,[.232,-.06,.045],[.034,.26,.012],t),Z(e,[0,.165,-.035],[.53,.013,.2],U(`#39415a`),[.06,0,0])},wisps:Array.from({length:60},(e,t)=>{let n=t*2.4,r=.05+.37*Math.sqrt(t*.618%1);return{at:[Math.cos(n)*r,.36-r*.25,Math.abs(Math.sin(n))*r+.06],drift:[-.02,-.55+r*.25,0],size:[.0034,.0034],color:`#a9c2f0`,alpha:.75,light:.8,life:.55+t%7*.05,phase:t*.37%1}})},pieces:a,glows:[...n.flatMap((e,t)=>e.glows.map(e=>({...e,piece:i(t)}))),{at:[-.25,.35,.3],color:`#7f98e0`,power:.8,reach:.5,piece:-1}]}}function wS(e,t){switch(e){case`anselmo`:return _S();case`iracema`:return vS();case`irmaos`:return yS();case`aurelio`:return bS();case`osvaldo`:return xS();case`musico`:return SS();case`voce`:return CS(t)}}var TS=(e,t,n,r)=>({eye:new z(...e),look:new z(...t),fov:n,tall:r}),ES={title:TS([-1.6,1.7,-9.2],[.2,1.5,-2.4],42,28),kitchen:TS([0,2.02,2.55],[0,1.12,.2],54,14),guest:TS([0,1.72,1.9],[0,1.4,-.85],44,14),memory:TS([-.3,1.75,2.25],[-.42,1.56,.1],42,0),stool:TS([1.75,1.62,-1.35],[.9,1.3,2.2],54,18)},eC=TS([1.2,1.72,1.9],[1.62,1.4,-.85],44,14),tC=TS([.42,2.02,2.55],[.38,1.12,.2],54,24),nC={at:new z(-1,1.7,.2),scale:1},rC=TS([1.25,1.75,2.2],[1.2,1.58,.1],42,0),iC={at:new z(0,1.82,.45),scale:.95},aC=TS([0,1.75,2.2],[0,1.62,.3],40,14),oC=.3,sC={at:new z(-.3,2.05,.1),scale:.36},cC={at:new z(-.78,1.72,.1),scale:.5},lC=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),uC=.04,dC=new V(`#0a1020`),fC=new V(`#e9a77c`);function pC(e){let t=new E4({canvas:e,antialias:!1,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=1;let n=new fc;n.background=dC.clone();let r=new dc(dC.getHex(),.06);n.fog=r;let i=new ag(`#5b78b0`,`#2a1a12`,.5);n.add(i);let a=new _g(45,1,.05,60),o=new c3(t,new wo(1,1,{type:Cn,samples:4})),s=new p3(new R(1,1),.55,.6,.82);o.addPass(new d3(n,a)),o.addPass(s),o.addPass(new u3);let l=p9();n.add(l.group);let u=c,d=new Map,f=null,p=null,m=[],h=null,g=`waiting`,_=`title`,v={dawn:0,rain:1,candles:3},y={dawn:0,rain:1},b=ES.title.eye.clone(),x=ES.title.look.clone(),S=ES.title.fov,C=new R,w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=e=>C.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),E=Math.min(devicePixelRatio,2),D=()=>{let{clientWidth:n,clientHeight:r}=e;n!==0&&r!==0&&(t.setPixelRatio(E),t.setSize(n,r,!1),o.setPixelRatio(E),o.setSize(n,r),a.aspect=n/r)},O=new ResizeObserver(D);O.observe(e),addEventListener(`pointermove`,T);let k=(e,t)=>{if(e===0&&t!==2)return[0,0];let n=t===2?2:t-1,r=(t===2?e:e-1)/n*Math.PI*2+.5,i=m3.panRadius*(t===2?.4:.58);return[Math.cos(r)*i,Math.sin(r)*i]},A=(e,t)=>{u.items.forEach((n,r)=>{let i=d.get(n.id);if(!i)return;i.age+=e;let{object:a}=i.model,[o,s]=k(r,u.items.length);a.position.x=lC(a.position.x,o,8,e),a.position.z=lC(a.position.z,s,8,e);let c=Math.max(0,1-i.age/.32),l=u.heat===`off`||w?0:Math.abs(Math.sin(t*19+r*2.1))*(u.heat===`high`?.006:.0025);a.position.y=c*c*.55+l,i.model.setDoneness(n.doneness)})},j=0,ee=e=>{(j=e>uC?j+e:Math.max(0,j-e*2))<1.5||(j=0,E>1?(E=Math.max(1,E-.5),D()):s.enabled?s.enabled=!1:E>.6&&(E=.6,D()))},M=performance.now(),te=0;return t.setAnimationLoop(e=>{let t=Math.max(0,e-M)/1e3;M=e;let s=Math.min(t,.1);t<.5&&ee(t),te+=s,y.dawn=lC(y.dawn,v.dawn,.8,s),y.rain=lC(y.rain,v.rain,.8,s);let c={time:te,dt:s,heat:u.heat,dawn:y.dawn,rain:y.rain,candles:v.candles};n.background.lerpColors(dC,fC,y.dawn),r.color.copy(n.background),r.density=.06-y.dawn*.035,i.intensity=.5+y.dawn*1.6;let d=a.aspect<.8;l.update(c),A(s,te),f&&(f.presence=lC(f.presence,_===`memory`&&d?oC:1,1.6,s),f.body.setPresence(f.presence),f.body.update(c));for(let e of[...m])e.presence=lC(e.presence,-.05,1.4,s),e.body.setPresence(Math.max(0,e.presence)),e.body.update(c),e.presence<=0&&(m.splice(m.indexOf(e),1),mC(e.body.group));let p=f?.id===`voce`;if(h){let e=_===`memory`?d?iC:nC:d?sC:cC,t=p?_===`guest`?d?1.62:1.3:_===`memory`&&!d?1.35:0:0,{group:n}=h.body;n.position.x=lC(n.position.x,e.at.x+t,3,s),n.position.y=lC(n.position.y,e.at.y,3,s),n.position.z=lC(n.position.z,e.at.z,3,s),n.scale.setScalar(lC(n.scale.x,e.scale,3,s)),n.visible=_!==`title`&&_!==`stool`,h.body.update(c)}let g=Math.max(0,Math.min(1,(1.25-a.aspect)/.75)),T=_===`memory`&&d?aC:p&&_===`guest`?eC:p&&_===`kitchen`&&g>0?tC:p&&_===`memory`?rC:ES[_],E=w?30:2.2;b.set(lC(b.x,T.eye.x,E,s),lC(b.y,T.eye.y,E,s),lC(b.z,T.eye.z,E,s)),x.set(lC(x.x,T.look.x,E,s),lC(x.y,T.look.y,E,s),lC(x.z,T.look.z,E,s)),S=lC(S,T.fov+T.tall*g,E,s);let D=+!w;a.fov=S,a.position.set(b.x+D*(C.x*.06+Math.sin(te*.31)*.012),b.y+D*(-C.y*.03+Math.sin(te*.43)*.01),b.z),a.lookAt(x),a.updateProjectionMatrix(),o.render(s)}),{setPan(e){u=e;for(let{id:t}of e.items){if(d.has(t))continue;let n=mx(t),[r,i]=k(d.size,e.items.length);n.object.position.set(r,.5,i),l.pan.add(n.object),d.set(t,{model:n,age:0})}for(let[t,{model:n}]of d)e.items.some(e=>e.id===t)||(d.delete(t),mC(n.object));l.setPan(e)},setGuest(e){if(f?.id===e||!f&&e===null||(f&&m.push(f),f=null,e===null))return;p&&p.id!==e&&mC(p.body.group);let t=p?.id===e?p.body:eb(e);p=null;let[r,i,a]=e===`voce`?m3.lastStool:m3.guest;t.group.position.set(r,i,a),t.setMood(g),t.setPresence(0),n.add(t.group),f={id:e,body:t,presence:0}},prepare(e){p&&mC(p.body.group);let r=eb(e);p={id:e,body:r},n.add(r.group),t.setRenderTarget(o.renderTarget1),t.compile(n,a),t.setRenderTarget(null),r.group.removeFromParent()},setMood(e){g=e,f?.body.setMood(e)},setTalking:e=>f?.body.setTalking(e),setMemory(e,t,r){let i=e?`${e}:${t.join()}`:``;h&&h.key!==i&&(mC(h.body.group),h=null),e&&(h||(h={key:i,body:function(e,t){let n=new E9(wS(e,t.length));return{group:n.group,update:e=>n.update(e),setReveal:e=>n.reveal(t.map(t=>e[t]??0))}}(e,t)},h.body.group.position.copy(cC.at),h.body.group.scale.setScalar(cC.scale),n.add(h.body.group)),h.body.setReveal(r))},setNight({candles:e,dawn:t,rain:n,ownDish:r}){Object.assign(v,{candles:e,dawn:t,rain:n}),l.setOwnDish(r)},setView:e=>void(_=e),icons:()=>hC(t),dispose(){t.setAnimationLoop(null),O.disconnect(),removeEventListener(`pointermove`,T),o.dispose(),t.dispose()}}}function mC(e){e.removeFromParent(),e.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose();for(let e of[n??[]].flat())e.dispose()})}function hC(e){let n=new fc,r=new wg(`#fff1dc`,3);r.position.set(1,2,1.5),n.add(r,new Tg(`#b9c4e6`,1.6));let i=new _g(30,1,.01,5);i.position.set(0,.34,.36),i.lookAt(0,.02,0);let a=document.createElement(`canvas`);a.width=a.height=128;let o=new wo(128,128,{samples:4}),s=new Uint8Array(65536),c=e=>Math.round(255*Math.min(1,(e/255)**(1/2.2))),l={};for(let r of t){let{object:t,setDoneness:u}=mx(r);u(0),n.add(t),e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(n,i),e.readRenderTargetPixels(o,0,0,128,128,s);let d=a.getContext(`2d`),f=d.createImageData(128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=((127-e)*128+t)*4,r=(e*128+t)*4;for(let e=0;e<3;e++)f.data[r+e]=c(s[n+e]);f.data[r+3]=s[n+3]}d.putImageData(f,0,0),l[r]=a.toDataURL(),mC(t)}return e.setRenderTarget(null),o.dispose(),l}function gC(e,t){let n=t.map(({id:t,stage:n})=>{let r=e.find(e=>e.id===t);return{id:t,stage:n,verdict:r?function(e,t){return e.includes(t)?`certo`:t<Math.min(...e)?`mais`:`menos`}(r.stages,n):`sobra`}}),r=e.filter(e=>!t.some(t=>t.id===e.id)).map(e=>e.id);return{dish:t,verdicts:n,missing:r,solved:r.length===0&&n.every(e=>e.verdict===`certo`)}}function _C(e,t){let n={};for(let{id:r}of e){let e=t?.verdicts.find(e=>e.id===r)?.verdict;n[r]=e===`certo`?1:e?.4:0}return n}var vC=e=>e.map(({id:e})=>({id:e,stages:[0,1,2,3]})),yC=e=>t=>({who:e,text:t}),Q=yC(`narrador`),bC=yC(`anselmo`),xC=yC(`iracema`),SC=yC(`tito`),CC=yC(`nico`),wC=yC(`aurelio`),TC=yC(`osvaldo`),EC=yC(`voce`),ew={narrador:``,anselmo:`Seu Anselmo`,iracema:`Dona Iracema`,tito:`Tito`,nico:`Nico`,aurelio:`Chef Aurélio`,osvaldo:`Seu Osvaldo`,voce:`Quem está no banco`},tw=[{guest:null,name:`Ninguém`,title:`Antes da chuva passar`,arrival:[Q(`Meia-noite e pouco. A chuva apertou e a rua sumiu.`),Q(`Quando chove assim, demora até alguém aparecer.`),Q(`Faz alguma coisa pra você. Do jeito que você gosta. Ninguém está olhando.`)],topics:[],recipe:[],reactions:{certo:Q(``),mais:Q(``),menos:Q(``),sobra:Q(``)},hints:{},solved:[Q(`Você põe o prato na ponta do balcão, pra esfriar um pouco.`),Q(`Aí toca o sino da porta.`)],dawn:[],memory:``},{guest:`anselmo`,name:`Seu Anselmo`,title:`O taxista`,arrival:[bC(`Boa noite. Ainda está servindo?`),bC(`Rodei a cidade inteira e só aqui tem luz.`),bC(`Engraçado. Não lembro onde parei o carro.`),Q(`A água da chuva não molhou o casaco dele.`),bC(`Queria uma coisa que eu comia. O nome não me vem.`)],topics:[{id:`onde`,label:`Onde você comia isso?`,lines:[bC(`No balcão da rodoviária, às cinco da manhã, na troca de turno.`),bC(`De pé, com a chave do carro na mão. Pão, café e rua.`)]},{id:`como`,label:`Como tinha que ser?`,lines:[bC(`Tinha que chiar na chapa. Se viesse branco, eu mandava voltar.`),bC(`E o dedo ficava brilhando. Eu limpava no volante.`)]},{id:`filha`,label:`Você comia sozinho?`,lines:[bC(`Às vezes a Renata ia junto. Minha filha.`),bC(`Eu mordia e puxava, e vinha aquele fio comprido. Ela ria de dobrar.`)]}],recipe:[{id:`pao`,stages:[2]},{id:`manteiga`,stages:[1,2]},{id:`queijo`,stages:[1]}],reactions:{certo:bC(`{O}, sim. Assim mesmo.`),mais:bC(`{O} estava lá. Mas passava mais tempo na chapa.`),menos:bC(`{O} estava lá. Mas com menos fogo.`),sobra:bC(`Não. {O} não tinha, não.`)},hints:{pao:bC(`Falta o principal. O que se segura com a mão.`),manteiga:bC(`Está seco. O meu deixava o dedo brilhando.`),queijo:bC(`E o fio? A Renata ria era do fio.`)},solved:[bC(`É esse. Cinco da manhã, é esse.`),bC(`A Renata subia no banquinho e pedia igual ao meu.`),bC(`Eu estava indo buscar ela, naquela noite. Chovia assim.`),bC(`Ela ligou, não ligou? Disse que tinha pegado o ônibus. Que já estava em casa.`),bC(`Então está bom. Então dá pra ir.`),Q(`A chave do carro ficou no balcão. Quando você olha de novo, é só um molhado redondo.`)],dawn:[bC(`Está clareando. Eu perco o ponto quando clareia.`),bC(`Amanhã eu passo de novo. Eu sempre passo.`)],memory:`Rodoviária, cinco da manhã`},{guest:`iracema`,name:`Dona Iracema`,title:`A panela para dois`,arrival:[xC(`Isso aí fora é chuva? Chuva de verdade entra no barco.`),xC(`Me dá licença que eu vou sentar. Andei muito, e era tudo água.`),xC(`Eu fazia uma panela toda tarde. A mão ainda lembra. A cabeça é que não.`),Q(`Ela cheira a maré baixa. O banco range como se fosse madeira de cais.`)],topics:[{id:`panela`,label:`O que ia na panela?`,lines:[xC(`O que ele trouxesse da água, de manhã. Uns grandes, uns miúdos.`),xC(`Nunca fritei. Isso cozinha quieto, dentro do molho branco.`)]},{id:`cor`,label:`Que cor tinha?`,lines:[xC(`Cor de fim de tarde. Manchava o pano, manchava a mão.`),xC(`Olha aqui. Tantos anos, e ainda não saiu da unha.`)]},{id:`fim`,label:`E por cima?`,lines:[xC(`O verde. Mas só depois de apagar o fogo, na hora de servir.`),xC(`Quem cozinha o verde não merece o verde.`)]}],recipe:[{id:`peixe`,stages:[1]},{id:`leite_coco`,stages:[1]},{id:`dende`,stages:[0,1]},{id:`coentro`,stages:[0]}],reactions:{certo:xC(`{O}. Isso. Desse jeitinho.`),mais:xC(`{O} tem que estar, mas pede mais fogo.`),menos:xC(`{O} tem que estar. Mas sofreu no fogo.`),sobra:xC(`{O}? Na minha panela, não.`)},hints:{peixe:xC(`E o que ele trouxe da água? Cadê?`),leite_coco:xC(`Falta o molho branco. Branco de coqueiro, não de vaca.`),dende:xC(`Está pálido. Falta o fim de tarde.`),coentro:{...xC(`E o verde por cima? Eu falei do verde.`),unasked:{topic:`fim`,text:`E o verde por cima? Faltou o verde.`}}},solved:[xC(`Ah. Olha a cor disso.`),xC(`Um dia o Jonas saiu cedo e a água não devolveu.`),xC(`E eu continuei fazendo a panela pra dois. Nunca aprendi a fazer pra um.`),xC(`Põe outro prato, faz favor.`),Q(`Você põe. Na chuva, do outro lado da rua, tem um homem encharcado, de chapéu na mão.`),xC(`Atrasado. Sempre atrasado.`)],dawn:[xC(`A maré virou. Tenho que ir com ela.`),xC(`Deixa a panela de molho. Eu volto.`)],memory:`Fim de tarde na beira do rio`},{guest:`irmaos`,name:`Tito e Nico`,title:`Dois lados da mesma caneca`,arrival:[SC(`Boa noite. Um pra mim e um pra ele, em mesas separadas.`),CC(`Só tem balcão, Tito.`),SC(`Então em pontas separadas.`),CC(`A gente quer o doce da mãe. Ele lembra errado.`),SC(`Eu lembro certo. Ele é que nunca prestou atenção.`),Q(`Os dois são velhos. Os dois sentam balançando as pernas.`)],topics:[{id:`doce`,label:`Que doce era?`,lines:[SC(`Arroz-doce. Branco, de caneca, com canela por cima.`),CC(`Arroz-doce era o da vizinha. O da mãe era de milho. E não tinha canela, tinha limão.`)]},{id:`quando`,label:`Quando ela fazia?`,lines:[CC(`Em junho. Com a fogueira acesa.`),SC(`Fogueira tinha. Eu queimei o cabelo dele.`),CC(`E a gente passava a tarde debulhando na bacia. Debulhando, Tito. Arroz não se debulha.`),SC(`...Tinha a bacia.`)]},{id:`espirro`,label:`Como vinha a caneca?`,lines:[SC(`Quente, de soprar. Leite até a boca. Doce de doer o dente.`),CC(`Com um pó marrom em cima, que me fazia espirrar.`),SC(`Um pó marrom.`),CC(`...Fica quieto, Tito.`)]}],recipe:[{id:`milho`,stages:[1]},{id:`leite`,stages:[1]},{id:`acucar`,stages:[0,1]},{id:`canela`,stages:[0]}],reactions:{certo:SC(`{O}. Até ele concorda.`),mais:CC(`{O} era mais do fogo. A mãe não tinha pressa.`),menos:CC(`{O} não passava tanto no fogo assim.`),sobra:SC(`{O}? Nisso a gente concorda: não tinha.`)},right:{milho:CC(`{O}. Até ele concorda.`)},hints:{milho:CC(`Falta o da bacia. Uma tarde inteira debulhando, e você esquece.`),leite:SC(`Está seco. Era de caneca. Caneca é pra coisa que derrama.`),acucar:SC(`Doce. A gente pediu um doce.`),canela:CC(`Eu não espirrei. Está faltando alguma coisa.`)},solved:[CC(`...Atchim.`),SC(`Saúde.`),Q(`É a primeira coisa gentil que um diz ao outro em trinta anos.`),CC(`Vinte e nove.`),SC(`A gente brigou por quê?`),CC(`Não lembro. Você lembra?`),SC(`Lembro. Mas posso estar lembrando errado.`),Q(`Eles saem dividindo o mesmo guarda-chuva, que nenhum dos dois trouxe.`)],dawn:[SC(`Clareou. Culpa dele, que fala demais.`),CC(`A gente volta amanhã. Em horários separados.`),SC(`No mesmo horário. Só não juntos.`)],memory:`Junho, a fogueira no quintal`},{guest:`aurelio`,name:`Chef Aurélio`,title:`O menu degustação`,arrival:[wC(`Aurélio Vasconcelos. Pode ficar à vontade com o susto.`),wC(`Três restaurantes. Duas estrelas. Um livro de capa dura.`),wC(`Quero o prato da minha vida. O peixe, naturalmente. Com redução de leite de coco.`),Q(`Ele diz isso olhando para o macarrão na prateleira.`)],topics:[{id:`tecnica`,label:`Qual é a técnica?`,lines:[wC(`Complexa. Água fervendo. Três minutos.`),wC(`Quer dizer. Três dias. Eu disse três dias.`)]},{id:`lugar`,label:`Onde você cozinhava?`,lines:[wC(`Num ateliê intimista. Um fogareiro só, ao lado da cama.`),wC(`Pensão da Dona Cida, quarto nove. Isso não vai para a entrevista.`)]},{id:`final`,label:`Como você finalizava?`,lines:[wC(`Uma gema, partida ali dentro, ainda mole. Isso é verdade. Isso eu fazia bem.`),wC(`E uma fatia daquilo que eu escondia no guardanapo, no café da pensão. Derretia em cima.`)]}],recipe:[{id:`macarrao`,stages:[1]},{id:`agua`,stages:[1]},{id:`ovo`,stages:[1]},{id:`queijo`,stages:[1]}],reactions:{certo:wC(`{O}. Correto. Não comente com ninguém.`),mais:wC(`{O} está sem ponto. Precisa de fogo.`),menos:wC(`{O} passou do ponto. Eu demitiria alguém.`),sobra:wC(`{O}? Eu disse isso? Eu digo muita coisa. Tira.`)},hints:{macarrao:wC(`Falta... a massa. Artesanal. De pacote.`),agua:{...wC(`Isso está seco. Três minutos na água, eu disse. Dias.`),unasked:{topic:`tecnica`,text:`Isso está seco. São três minutos na água. Quer dizer. Dias.`}},ovo:wC(`A gema. Sem a gema era só jantar.`),queijo:wC(`E o contrabando do guardanapo?`)},solved:[wC(`...`),wC(`Quarto nove. A janela não fechava. Eu comia com o prato no colo, em cima do caderno.`),wC(`Eu inventava cardápios naquele caderno. Nenhum era tão bom quanto a fome que eu tinha.`),wC(`Me perguntaram a vida toda qual era o meu prato. Eu sempre menti.`),wC(`Está perfeito. Pode escrever isso. Assinado e tudo.`),Q(`Ele lava a própria tigela antes de sair. Deixa ela virada no escorredor.`)],dawn:[wC(`A cozinha fecha. Conheço o horário melhor que ninguém.`),wC(`Reserve para amanhã. Mesa para um.`)],memory:`Pensão da Dona Cida, quarto nove`},{guest:`osvaldo`,name:`Seu Osvaldo`,title:`Do jeito errado`,arrival:[TC(`Boa noite. Vou pedir uma coisa e você vai achar que eu estou caduco.`),TC(`Quero o almoço da Lourdes. Minha mulher.`),TC(`A Lourdes cozinhava mal, coitada. Quarenta anos.`),Q(`Ele ajeita a aliança. Ela atravessa o dedo e volta.`)],topics:[{id:`janela`,label:`Cozinhava mal como?`,lines:[TC(`Punha a panela no fogo e ia conversar na janela com a vizinha.`),TC(`Quando sentia o cheiro, já era. O arroz preto, grudado no fundo.`)]},{id:`alho`,label:`E salvava alguma coisa?`,lines:[TC(`O alho. O alho ela punha por último e ficava douradinho. Um milagre.`),TC(`Aí fritava um ovo, bem frito, pra me pedir desculpa.`)]},{id:`reclamar`,label:`Você reclamava?`,lines:[TC(`Todo dia. Todo santo dia.`),TC(`Depois que ela se foi, eu aprendi a fazer direito. Soltinho, branquinho.`),TC(`Nunca mais tive fome.`)]}],recipe:[{id:`arroz`,stages:[3]},{id:`alho`,stages:[2]},{id:`ovo`,stages:[2]}],reactions:{certo:TC(`{O}. Igual ao dela.`),mais:TC(`{O} está certo demais. Esquece um pouco no fogo. Vai na janela.`),menos:TC(`{O}, não. Isso ela não deixava queimar.`),sobra:TC(`{O} ela não punha. Dava trabalho.`)},hints:{arroz:TC(`E o arroz? O pretinho, do fundo da panela.`),alho:TC(`Falta o milagre. O douradinho.`),ovo:TC(`Falta a desculpa. Ela sempre fritava uma desculpa.`)},solved:[TC(`Está horrível.`),TC(`Está igualzinho.`),Q(`Ele raspa o fundo com a colher. Faz aquele barulho. Fecha os olhos por causa do barulho.`),TC(`Eu reclamava pra ela vir da janela, sabe? Era só isso. Pra ela vir sentar.`),Q(`Lá fora, numa janela que não existia ontem, acende uma luz.`),TC(`Lourdes! O arroz!`)],dawn:[TC(`Já é dia. Ela levanta cedo.`),TC(`Amanhã você tenta de novo. E queima sem dó.`)],memory:`A janela da vizinha`},{guest:`musico`,name:`O homem do acordeão`,title:`Sem palavras`,arrival:[Q(`Este não diz boa noite. Põe o acordeão no colo e sorri com o corpo todo.`),Q(`Abre a boca. Não sai nada. Ele dá de ombros, como quem já se acostumou.`),Q(`Você vai ter que perguntar de outro jeito.`)],topics:[{id:`maos`,label:`Mostrar as mãos vazias`,lines:[Q(`Ele descasca alguma coisa invisível, em três tiras, de cima para baixo.`),Q(`Depois desenha no ar um sorriso, deitado. Dá uma mordida nele.`)]},{id:`fogo`,label:`Apontar para o fogo`,lines:[Q(`Ele aponta para o poste lá fora, para a luz cor de mel. Depois para a panela. Assim. Dessa cor.`),Q(`Esfrega os dedos, deixando cair uns grãos. Aí puxa os dedos, devagar, como se grudassem.`)]},{id:`nariz`,label:`Tocar o próprio nariz`,lines:[Q(`Ele salpica um pó sobre a mão, cheira e segura um espirro. Já teve isso aqui no balcão.`),Q(`Por último, desliza um dedo no outro. Escorrega. Ele ri sem som.`)]}],recipe:[{id:`banana`,stages:[2]},{id:`acucar`,stages:[2]},{id:`manteiga`,stages:[1,2]},{id:`canela`,stages:[0,1]}],reactions:{certo:Q(`Ele prova {o} e dedilha um acorde inteiro no ar, sem som.`),mais:Q(`Para {o}, ele sopra uma brasa que não existe. Mais fogo.`),menos:Q(`Para {o}, ele abana a mão, com cara de fumaça. Fogo demais.`),sobra:Q(`Ele separa {o} na beira da tigela, com muita educação.`)},hints:{banana:{...Q(`Ele desenha de novo o sorriso no ar. Aponta. Era o mais importante.`),unasked:{topic:`maos`,text:`Ele desenha um sorriso no ar, deitado. Aponta. Era o mais importante.`}},acucar:Q(`Ele esfrega os dedos e puxa. Nada gruda. Ele faz que não.`),manteiga:Q(`Ele tenta escorregar um dedo no outro. Prende. Ele faz que não.`),canela:Q(`Ele cheira a tigela, espera o espirro. O espirro não vem.`)},solved:[Q(`Ele come de olhos fechados. O pé começa a bater.`),Q(`Uma praça. Uma barraca. Uma moça que vendia aquilo num papel e pedia sempre a mesma música.`),Q(`Ele nunca teve coragem de falar com ela. Tocou, todo sábado, durante um ano.`),Q(`Agora ele abre o acordeão. A música sai. Era o som que tinha ficado preso.`),Q(`Você já conhecia essa. Está tocando aqui desde a primeira noite, um pedaço de cada vez.`)],dawn:[Q(`Ele olha o céu clarear e fecha o acordeão com cuidado, como quem cobre um bicho.`),Q(`Aponta para o banco. Aponta para amanhã.`)],memory:`Sábado, na praça`},{guest:`voce`,name:`O último banco`,title:`Quando a chuva passa`,arrival:[Q(`Parou de chover.`),Q(`O sino não tocou. Mas tem alguém no último banco, na frente do prato que você deixou esfriando.`),Q(`Você não viu entrar. Você não lembra de ter visto ninguém sair, também.`),EC(`Boa noite.`),Q(`Você conhece essa voz. É esquisito ouvir ela de fora.`),EC(`Faz pra mim aquele. O primeiro.`)],topics:[{id:`nome`,label:`Qual era o nome?`,lines:[EC(`"{prato}".`),{...EC(`Você que deu.`),unnamed:`Foi o que ficou.`}]},{id:`quando`,label:`Quando foi isso?`,lines:[EC(`Na noite da chuva. Você disse que ia só esperar esfriar.`),EC(`Aí chegou gente. E sempre chega gente.`)]},{id:`quem`,label:`Quem é você?`,lines:[{...EC(`Alguém que cuidou de todo mundo e esqueceu de jantar.`),unserved:`Alguém que cozinhou pra todo mundo e esqueceu de jantar.`},EC(`Com as mesmas coisas. O ponto não precisa ser igualzinho, eu também não lembro direito. Só faz.`)]}],recipe:[],reactions:{certo:EC(`{O}. Você lembrou.`),mais:EC(`{O} tinha. Só ficava mais no fogo.`),menos:EC(`{O} tinha. Só não ficava tanto no fogo.`),sobra:{...EC(`{O}, não. Isso era de outra pessoa. Você guardou o prato de todo mundo.`),unserved:`{O}, não. Isso era de outra pessoa.`}},hints:{},solved:[EC(`Agora senta.`),Q(`Você dá a volta no balcão. Nunca tinha visto o lugar deste lado. É bonito, daqui.`),{...Q(`O prato está quente. Não precisa esperar esfriar.`),cold:`O prato está frio, do jeito que você fez. Não precisa esperar mais.`},EC(`Come.`),Q(`Você come.`)],dawn:[],memory:`{prato}`}],nw=tw.length-1,rw=[`De manhã, o vizinho achou a porta aberta e o fogão ainda morno.`,`No balcão, uma tigela vazia, limpa até o fundo.`,`Dizem que em noite de chuva, se você andar o bastante, ainda tem uma luz acesa.`,`E que agora tem dois pratos servidos. Um deles é "{prato}".`],iw=`Tem gente que ainda espera no balcão. O caderno sabe quem.`,aw=`Coisa de madrugada`,ow=()=>({v:1,...sw(0),own:null,freed:[],reached:0}),sw=e=>({night:e,phase:`arrival`,candles:3,asked:[],tastings:[],pan:c});function cw(e){return e.night===nw?vC(e.own?.dish??[]):tw[e.night]?.recipe??[]}var lw=e=>e.tastings.at(-1),uw=(e,t)=>e.own!==null&&t>=1&&t<=e.reached;function dw(e,t){switch(t.type){case`begin`:return e.phase===`arrival`?{...e,phase:`kitchen`}:e;case`ask`:return e.phase===`kitchen`&&!e.asked.includes(t.topic)?{...e,asked:[...e.asked,t.topic]}:e;case`pan`:return e.phase===`kitchen`&&e.pan!==t.pan?{...e,pan:t.pan}:e;case`serve`:{if(e.phase!==`kitchen`||t.dish.length===0)return e;if(e.night===0)return t.dish.length<2?e:{...e,phase:`naming`,pan:c,own:{dish:t.dish,name:aw}};let n=gC(cw(e),t.dish);return{...e,phase:`tasting`,pan:c,candles:n.solved||e.night===nw?e.candles:e.candles-1,tastings:[...e.tastings,n]}}case`draft`:return e.phase===`naming`&&e.own?{...e,own:{...e.own,name:t.name.slice(0,40)||`Coisa de madrugada`}}:e;case`name`:return e.phase===`naming`&&e.own?{...e,phase:`farewell`,own:{...e.own,name:t.name.trim().slice(0,40)||`Coisa de madrugada`}}:e;case`swallow`:return e.phase===`tasting`?lw(e)?.solved?{...e,phase:`farewell`,freed:[...new Set([...e.freed,e.night])]}:{...e,phase:e.candles>0?`kitchen`:`dawn`}:e;case`retry`:return e.phase===`dawn`?{...e,...sw(e.night),phase:`kitchen`,asked:e.asked,tastings:e.tastings}:e;case`next`:return e.phase!==`farewell`&&e.phase!==`dawn`?e:e.night===nw?{...e,phase:`ending`}:{...e,...sw(e.night+1),reached:Math.max(e.reached,e.night+1)};case`visit`:return uw(e,t.night)?{...e,...sw(t.night)}:e}}var fw=e=>e.charAt(0).toUpperCase()+e.slice(1);function pw(e,t){let{ingredient:r,dish:i}=t,a=r?`${n(r).article} ${n(r).name}`:``;return e.replaceAll(`{o}`,a).replaceAll(`{O}`,fw(a)).replaceAll(`{prato}`,i??``)}function mw(e,t){return e.cold!==void 0&&(lw(t)?.dish??[]).every(e=>e.stage===0)?e.cold:e.unserved!==void 0&&tw.some((e,n)=>n>=1&&n<nw&&!t.freed.includes(n))?e.unserved:e.unnamed!==void 0&&t.own?.name===`Coisa de madrugada`?e.unnamed:e.unasked!==void 0&&!t.asked.includes(e.unasked.topic)?e.unasked.text:e.text}var hw=(e,{id:t,verdict:n})=>(n===`certo`?e.right?.[t]:void 0)??e.reactions[n],gw=e=>/^(O|A|Os|As) /.test(e)?`d${e.charAt(0).toLowerCase()}${e.slice(1)}`:`de ${e}`,_w={certo:`certo`,mais:`mais fogo`,menos:`menos fogo`,sobra:`não tinha`},vw=({id:e,stage:t})=>`${n(e).name} ${i(e,t)}`,yw=e=>e.map(vw).join(`, `),bw=({missing:e})=>e.length===0?`Não faltou nada.`:e.length===1?`Faltou uma coisa.`:`Faltaram ${e.length} coisas.`,xw=[`Nenhuma vela acesa`,`Uma vela acesa`,`Duas velas acesas`,`Três velas acesas`],Sw=e=>xw[e]??``,Cw=e=>e===0?`A última vela se apagou.`:`Uma vela se apagou. ${e===1?`Resta uma`:`Restam duas`}.`,ww=e=>e.night===1&&e.phase===`kitchen`&&e.tastings.length===0?`Cada tigela errada apaga uma vela. Sem velas, amanhece.`:``,Tw=e=>tw.map((e,t)=>t).filter(t=>t>=1&&t<=e.reached&&!e.freed.includes(t));function Ew(e){let t=tw[e.night],n=new Set,r;for(let{missing:t}of e.tastings)(r=t.find(e=>!n.has(e))??t[0])&&n.add(r);if(!r)return null;let i=t.hints[r];return i?{who:i.who,text:mw(i,e)}:e.night===nw?{who:`voce`,text:`Ainda falta coisa. Olha no caderno. Você anotou.`}:null}var eT=`O fogo esperou. Volta no primeiro toque.`,tT=`Panela cheia. Tira algo para abrir espaço.`;function nT(e,t){let{items:n,heat:r}=t;return e.night===0?n.length===0?{text:`Escolhe alguma coisa e põe na panela.`,at:`shelf`}:r===`off`&&n.every(e=>e.doneness===0)?{text:`Agora acende o fogo. O baixo é mais calmo.`,at:`fire`}:n.length<2?{text:`Põe mais uma coisa. Com duas já dá um prato.`,at:`shelf`}:n.some(e=>e.doneness>=1)?{text:`Quando estiver do seu gosto, é só servir.`,at:`serve`}:{text:`Espera um pouco. Cada coisa tem seu tempo.`}:e.night===1&&n.length===0&&e.asked.length===0&&e.tastings.length===0?{text:`Pergunta antes. A receita está na conversa.`,at:`topics`}:e.night<=2&&n.some(e=>l(e.doneness)===3)?{text:`Queimou? Escolhe abaixo para tirar da panela.`}:n.length===5?{text:tT}:null}var rT=1.4;function iT(e,t){let r=a[e.heat]||a.low,i=l(t.doneness);return i===3||e.heat===`off`&&i===2||u(e)&&i>=1?null:(i+1-t.doneness)*n(t.id).pace/r<=rT?i+1:null}var aT=e=>i(e.id,l(e.doneness)),oT=e=>e.replace(`desmanchado`,`desman­chado`).replace(`fumegante`,`fume­gante`).replace(`casquinha`,`casqui­nha`);function sT(e,t){let n=iT(e,t);return n===null?``:lT(t.id,n)}var cT=(e,t)=>t.items.flatMap(t=>{let r=e.items.find(({id:e})=>e===t.id);return r&&aT(r)!==aT(t)?[`${n(t.id).name}: ${aT(t)}`]:[]}),lT=(e,t)=>t===3?`vai queimar!`:`quase ${i(e,t)}`;function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))typeof n==`function`?r.addEventListener(e.slice(2),n):n!==!1&&n!=null&&r.setAttribute(e,n===!0?``:String(n));return r.append(...n.filter(e=>e!==null&&e!==!1&&e!==void 0)),r}function uT(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}var dT=(e,t)=>{e.textContent!==t&&(e.textContent=t)},fT=e=>e.night>0,pT={certo:`✓`,mais:`↑`,menos:`↓`,sobra:`✕`},mT=(e,t)=>$(`li`,{class:`bowl`},$(`h4`,{},`Tigela ${t+1}`),$(`ul`,{},...e.verdicts.map(e=>$(`li`,{"data-verdict":e.verdict},$(`span`,{},vw(e)),$(`strong`,{},$(`span`,{"aria-hidden":`true`},`${pT[e.verdict]} `),_w[e.verdict])))),$(`p`,{class:`missing`},bw(e)));function hT(e){let t=tw[e.night],n=t.topics.filter(t=>e.asked.includes(t.id)),r=new Set(t.topics.flatMap(e=>e.lines.map(e=>e.who))).size>1;return $(`section`,{},$(`h3`,{},t.name),n.length===0&&e.tastings.length===0&&$(`p`,{class:`blank`},`Nada anotado ainda. Pergunta alguma coisa.`),...n.map(t=>$(`div`,{class:`answer`},$(`h4`,{},t.label),...t.lines.map(t=>$(`p`,{},r&&$(`b`,{},`${ew[t.who]}: `),pw(mw(t,e),{dish:e.own?.name}))))),e.tastings.length>0&&$(`ol`,{class:`bowls`},...e.tastings.map(mT)))}function gT(e){let t=e.freed.includes(nw);return!e.own||!t&&e.night!==nw?``:$(`section`,{class:`own`},$(`h3`,{},`O seu prato`),$(`p`,{class:`dish-name`},`“${e.own.name}”`),(t||e.tastings.length>0)&&$(`p`,{},yw(e.own.dish)))}function _T(e){let t=$(`div`,{class:`page`}),n=()=>r.close(),r=$(`dialog`,{class:`notebook`,"aria-label":`Caderno`,onclose:e.closed,onclick:e=>e.target===r&&n()},t),i=(t,r)=>{let i=t.firstElementChild,a=$(`button`,{class:`small`,type:`button`,onclick:()=>{n(),e.visit(r)}},`Voltar`);t.replaceChildren($(`p`,{},`Voltar para a noite ${gw(tw[r].name)}? A noite de agora recomeça depois.`),$(`div`,{class:`pair`},a,$(`button`,{class:`small plain`,type:`button`,onclick:()=>{t.replaceChildren(i),i.focus()}},`Deixa`))),a.focus()},a=e=>tw.map((e,t)=>({night:e,i:t})).filter(({i:t})=>uw(e,t)).map(({night:t,i:n})=>{let r=e.freed.includes(n)?`foi em paz`:n===e.night?`é esta noite`:`ainda espera`,a=$(`li`,{});return a.append($(`button`,{class:`night`,type:`button`,"data-night":n,onclick:()=>i(a,n)},$(`span`,{},$(`b`,{},t.name),$(`small`,{},t.title)),$(`em`,{},r))),a});return{el:r,open(i){let o=a(i);t.replaceChildren($(`header`,{},$(`h2`,{},`Caderno`),$(`button`,{class:`small plain close`,type:`button`,onclick:n},`Fechar`)),i.night>0&&i.phase!==`ending`?hT(i):``,gT(i),o.length>0?$(`section`,{},$(`h3`,{},`Quem passou por aqui`),$(`ul`,{class:`nights`},...o)):``,$(`footer`,{},i.freed.includes(nw)&&$(`button`,{class:`small plain`,type:`button`,onclick:()=>{n(),e.replayEnding()}},`Rever o fim`),$(`button`,{class:`small plain`,type:`button`,onclick:()=>{n(),e.leave()}},`Ir para a entrada`))),e.opened(),r.showModal(),t.scrollTop=0}}}function vT(e,t,...r){let i=[...e.freed].filter(e=>e!==nw).sort((e,t)=>e-t);return $(`section`,{class:`card menu`,"aria-label":`Pratos servidos`},$(`h2`,{tabindex:-1},`Servidos no balcão`),$(`ul`,{},...i.map(t=>$(`li`,{},$(`b`,{},tw[t].name),$(`span`,{},cw({...e,night:t}).map(e=>n(e.id).name).join(`, `)))),$(`li`,{class:`mine`},$(`b`,{},`Você`),$(`span`,{},`“${e.own?.name??``}”`))),t.length>0&&$(`p`,{},`Ainda no balcão: ${t.map(e=>tw[e].name).join(`, `)}.`),$(`div`,{class:`pair`},...r))}function yT(e,t){let n=$(`nav`,{class:`choices`,"aria-label":`Entrada`}),r=(e,t,n=`chalk`)=>$(`button`,{class:n,type:`button`,onclick:t},e),i=()=>{if(!e)return n.replaceChildren(r(`Começar`,t.begin,`tag`));let i=e.freed.includes(nw),o=e.phase===`ending`||i&&e.phase===`arrival`&&e.freed.includes(e.night);n.replaceChildren(...[!o&&r(`Continuar`,t.resume,`tag`),i&&r(`Rever o fim`,t.replayEnding,o?`tag`:`chalk`),fT(e)&&r(`Caderno`,t.notebook),r(`Começar de novo`,a)].filter(e=>e!==!1))},a=()=>{let e=r(`Não, deixa como está`,()=>{i(),n.querySelector(`button`)?.focus()},`tag`);n.replaceChildren($(`p`,{},`Começar de novo apaga o caderno inteiro.`),e,r(`Apagar e começar`,t.restart)),t.swapped(),e.focus()};return i(),$(`section`,{class:`title`},$(`h1`,{class:`unseen`},`Fogo Baixo`),$(`p`,{class:`invite`},`Está chovendo. Entra, que o fogo está aceso.`),n)}function bT(e,t,n){let r=$(`input`,{id:`dish`,type:`text`,maxlength:40,placeholder:aw,autocomplete:`off`,enterkeyhint:`done`,oninput:()=>t(r.value)});return e.own&&e.own.name!==`Coisa de madrugada`&&(r.value=e.own.name),$(`form`,{class:`card naming`,onsubmit:e=>{e.preventDefault(),n(r.value)}},$(`label`,{for:`dish`},`Que nome você dá pra isso?`),$(`p`,{},yw(e.own?.dish??[])),r,$(`button`,{class:`tag`,type:`submit`},`Fica esse`))}var xT=`fogo-baixo/v1`,ST=[`arrival`,`kitchen`,`naming`,`tasting`,`farewell`,`dawn`,`ending`],CT=t=>Array.isArray(t)&&t.every(t=>t&&typeof t.id==`string`&&t.id in e&&[0,1,2,3].includes(t.stage)),wT=t=>!!t&&Object.hasOwn(a,t.heat)&&Array.isArray(t.items)&&t.items.length<=5&&t.items.every(t=>t&&Object.hasOwn(e,t.id)&&Number.isFinite(t.doneness)&&t.doneness>=0)&&new Set(t.items.map(e=>e.id)).size===t.items.length;function TT(e){return!!e&&e.v===1&&Number.isInteger(e.night)&&e.night>=0&&e.night<=nw&&ST.includes(e.phase)&&Number.isInteger(e.reached)&&e.reached>=e.night&&e.reached<=nw&&Number.isInteger(e.candles)&&Array.isArray(e.asked)&&Array.isArray(e.freed)&&Array.isArray(e.tastings)&&e.tastings.every(e=>e&&CT(e.dish)&&CT(e.verdicts)&&Array.isArray(e.missing))&&(e.own===null?e.night===0:CT(e.own?.dish)&&typeof e.own.name==`string`)}function ET(e=()=>localStorage){try{let t=JSON.parse(e().getItem(xT)??`null`);return TT(t)?{...t,pan:wT(t.pan)?t.pan:c}:null}catch{return null}}function eE(e,t=()=>localStorage){try{t().setItem(xT,JSON.stringify(e))}catch{}}var tE=.1;function nE(e){let t=[],n=new Set,r=performance.now(),i=o=>{let s=Math.max(0,Math.min((o-r)/1e3,tE))*a.speed;if(r=o,requestAnimationFrame(i),!e()){for(let e of t)e(s);for(let e of n)e.left-=s,e.left>0||(n.delete(e),e.done())}};requestAnimationFrame(i);let a={speed:1,onTick:e=>void t.push(e),wait:(e,t)=>new Promise((r,i)=>{t.throwIfAborted();let a={left:e,done:r};n.add(a),t.addEventListener(`abort`,()=>{n.delete(a),i(t.reason)},{once:!0})})};return a}var rE=e=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,iE=rE(`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9c1.3 1.6 1.3 4.4 0 6M18.3 6.8c2.6 3 2.6 7.4 0 10.4"/>`),aE=rE(`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.5 5 5m0-5-5 5"/>`),oE=rE(`<path d="M6 3.5h12v17H6zM9.5 3.5v17M12.5 8h3M12.5 11.5h3M4 7h3M4 12h3M4 17h3"/>`),sE=rE(`<path d="m7 7 10 10M17 7 7 17"/>`),cE=rE(`<path d="m5 13 4.5 4.5L19.5 6"/>`),lE=rE(`<path d="m6 9.5 6 6 6-6"/>`),uE=e=>`<svg class="flame" viewBox="0 0 32 24" aria-hidden="true">${e}</svg>`,dE=(e,t)=>`<path transform="translate(${e} 22) scale(${t})" d="M0 0c-5 0-7-4-5-8 1 1.5 2 2 3 2-1-4 1-8 4-10 0 4 5 6 5 11 0 3-3 5-7 5z"/>`,fE={off:uE(`<path class="unlit" d="M9 21h14M16 21v-5"/>`),low:uE(dE(15.5,.8)),high:uE(dE(7,.85)+dE(15.5,1.25)+dE(24.5,.85))},pE=`<svg class="candle" viewBox="0 0 14 30" aria-hidden="true"><path class="fire" d="M7 1c3 4 3.5 5.5 3.5 7a3.5 3.5 0 0 1-7 0C3.5 6.5 5 5 7 1z"/><path class="wick" d="M7 10v4"/><path class="smoke" d="M7 11c-3-3 3-4 0-8"/><rect class="wax" x="2.5" y="14" width="9" height="15" rx="1.5"/></svg>`,mE=`fogo-baixo/mudo`;function hE(e){let t=$(`span`,{class:`night-title`}),n=$(`span`,{class:`candles`,role:`img`},...Array.from({length:3},()=>uT(pE))),r=$(`p`,{class:`candle-rule`}),i=$(`button`,{class:`corner`,type:`button`,"aria-label":`Caderno`,onclick:e.notebook},uT(oE),$(`span`,{},`Caderno`)),a=$(`button`,{class:`corner`,type:`button`,onclick:e.mute});return{el:$(`header`,{class:`hud`},$(`div`,{class:`tonight`},t,n,r),$(`div`,{class:`corners`},i,a)),draw(e,a,o){dT(t,tw[e.night].title),dT(r,ww(e)),n.hidden=e.night===0,n.setAttribute(`aria-label`,Sw(a)),[...n.children].forEach((e,t)=>e.toggleAttribute(`data-out`,t>=a)),i.hidden=!o},drawSound(e){a.replaceChildren(uT(e?aE:iE)),a.setAttribute(`aria-label`,e?`Ligar o som`:`Desligar o som`)}}}var gE={1:`off`,2:`low`,3:`high`};function _E({key:e,ctrlKey:t,metaKey:n,altKey:r,repeat:i}){return t||n||r||i?null:e.toLowerCase()===`s`?`serve`:gE[e]??null}function vE(e,t,n,r){let i={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n,Home:-e,End:r-1-e}[t];if(i===void 0)return null;let a=e+i;return a<0||a>=r?e:a}function yE(e,t){let n=Array.from({length:5},(n,r)=>t.find(t=>t===e[r])??null);for(let e of t)n.includes(e)||(n[n.indexOf(null)]=e);return n}var bE=[[`off`,`apagado`,`1`],[`low`,`baixo`,`2`],[`high`,`alto`,`3`]],xE=e=>$(`kbd`,{"aria-hidden":`true`},e),SE=27,CE=2*Math.PI*SE,wE=CE/4-5,TE=450,EE=8e3,eD=()=>uT(`<svg class="ring" viewBox="0 0 64 64" aria-hidden="true">${[0,1,2,3].map(e=>[`track`,`fill`].map(t=>`<circle class="${t} s${e}" cx="32" cy="32" r="${SE}" stroke-dasharray="${t===`track`?wE:0} ${CE}" transform="rotate(${-90+e*90+5} 32 32)"/>`).join(``)).join(``)}</svg>`);function tD(e,t,r){let i=eD(),a=[...i.querySelectorAll(`.fill`)],o=$(`span`,{class:`state`}),s=$(`span`,{class:`warn`}),c=$(`li`,{class:`slot`},$(`button`,{type:`button`,onclick:r},$(`span`,{class:`unseen`},`Tirar da panela: `),$(`span`,{class:`dial`},i,$(`img`,{src:t,alt:``}),uT(sE)),$(`span`,{class:`what`},n(e).name),o,s));return{el:c,draw(e,t,n){let r=l(e.doneness);a.forEach((t,n)=>t.setAttribute(`stroke-dasharray`,`${Math.max(0,Math.min(1,e.doneness-n))*wE} ${CE}`)),c.dataset.stage=String(r),t===null?delete c.dataset.soon:c.dataset.soon=String(t),dT(o,oT(aT(e))),dT(s,oT(n))}}}function nD(e,t,i,a,o){let s,l=c,y=new Map,b=yE([],[]),x=new Map,S=!1,C=()=>S?g(l,`off`):l,w=()=>{e.setPan(C()),t.setPan(C())},T=$(`div`,{class:`questions`,role:`group`,"aria-label":`Perguntar`}),E=$(`button`,{class:`asking`,type:`button`,"aria-expanded":`false`,onclick:()=>O(!D.hasAttribute(`data-open`))},`Perguntar`),D=$(`div`,{class:`topics`},T,E),O=e=>{D.toggleAttribute(`data-open`,e),E.setAttribute(`aria-expanded`,String(e))},k=$(`p`,{class:`pan-note`,role:`status`}),A=$(`ol`,{class:`slots`,"aria-label":`Na panela`}),j=$(`div`,{class:`shelf`,role:`group`,"aria-label":`Prateleira`}),ee=$(`button`,{class:`more`,type:`button`,tabindex:-1,hidden:!0,onclick:()=>be()}),M=$(`fieldset`,{class:`fire`},$(`legend`,{},`Fogo`),...bE.map(([e,t,n])=>$(`label`,{"data-heat":e},$(`input`,{type:`radio`,name:`fogo`,value:e,"aria-keyshortcuts":n,onchange:()=>ce(e)}),uT(fE[e]),$(`span`,{},t),xE(n)))),te=$(`button`,{class:`quiet discard`,type:`button`,onclick:()=>ge()},`Jogar fora`),ne=$(`button`,{class:`tag serve`,type:`button`,"aria-keyshortcuts":`S`,onclick:()=>_e()},`Servir`,xE(`S`)),re=$(`section`,{class:`kitchen`,"aria-label":`Cozinha`,hidden:!0},$(`div`,{class:`counter`},D,$(`div`,{class:`shelf-box`},j,ee),$(`div`,{class:`pan`},k,A),$(`div`,{class:`controls`},te,M,ne))),ie=()=>{S&&(S=!1,w(),N())};re.addEventListener(`click`,ie,!0);let ae=()=>l.items.length>=(s.night===0?2:1),oe=e=>{e!==l&&(l=e,w(),N())},se=e=>{oe(e),o.cooked(l)},ce=e=>{e!==l.heat&&(t.play(l.heat===`off`?`match`:`click`),se(g(l,e)))},le=0,ue=e=>{let r=p(l,e);if(r===l)return;t.play(`discard`),a(`${n(e).name} saiu da panela.`);let i=y.get(e)?.el.contains(document.activeElement);se(r),i&&j.querySelector(`[data-id="${e}"]`)?.focus({preventScroll:!0})},de=0,fe=()=>{t.play(`almost`),a(tT),clearTimeout(de),de=window.setTimeout(()=>{de=0,we()},2500),we(),matchMedia(`(prefers-reduced-motion: reduce)`).matches||A.animate({translate:[`0`,`-5px`,`5px`,`-3px`,`0`]},300)},pe=e=>{let r=performance.now();if(l.items.some(t=>t.id===e))r-le>TE&&ue(e);else{if(!d(l,e))return fe();le=r,t.play(n(e).liquid?`splash`:`drop`),se(f(l,e))}},me=null,he=()=>{me&&clearTimeout(me.timer),me=null},ge=()=>{if(me){if(performance.now()-me.at<TE)return;let{items:e}=me;return he(),t.play(`drop`),a(`A comida voltou para a panela.`),se(h(l,e))}if(l.items.length===0)return;t.play(`discard`),a(`Panela vazia. O mesmo botão desfaz, por alguns segundos.`);let{empty:e,tossed:n}=m(l),r=window.setTimeout(()=>{he(),N()},EE);me={items:n,at:performance.now(),timer:r},se(e)},_e=()=>{ae()&&(t.play(`plate`),o.serve(v(l)))},ve=()=>j.scrollTop+j.clientHeight>=j.scrollHeight-2,ye=()=>{j.clientHeight!==0&&(ee.hidden=!0,ee.hidden=j.scrollHeight<=j.clientHeight+2,dT(ee,ve()?`▲ Voltar ao começo`:`▼ Mais ingredientes`),j.toggleAttribute(`data-more`,!ee.hidden&&!ve()))},be=()=>j.scrollTo({top:ve()?0:j.scrollTop+j.clientHeight*.8});j.addEventListener(`scroll`,ye),new ResizeObserver(()=>requestAnimationFrame(ye)).observe(re);let xe=()=>[...j.querySelectorAll(`[data-id]`)],Se=e=>{for(let t of xe())t.tabIndex=t===e?0:-1};j.addEventListener(`focusin`,e=>Se(e.target.closest(`[data-id]`))),j.addEventListener(`keydown`,e=>{let t=xe(),n=t.filter(e=>e.offsetTop===t[0].offsetTop).length,r=vE(t.indexOf(document.activeElement),e.key,n,t.length);r!==null&&(e.preventDefault(),t[r].focus())});let Ce=()=>j.querySelector(`[tabindex="0"]`)?.focus({preventScroll:!0}),we=()=>{let e=de!==0&&l.items.length===5,t=S||e?``:function(e){let t=e.items.find(e=>n(e.id).liquid);return t?`Com ${n(t.id).name}, nada doura.${e.items.length===5?` Panela cheia.`:``}`:``}(l),r=e?{text:tT}:S?{text:eT}:nT(s,l);dT(k,t||r?.text||``),k.toggleAttribute(`data-wet`,t!==``),k.toggleAttribute(`data-refused`,e),r?.at?re.dataset.look=r.at:delete re.dataset.look},Te=()=>{for(let e of l.items){let r=C().heat===`off`?null:iT(l,e);y.get(e.id)?.draw(e,r,sT(l,e)),r!==null&&x.get(e.id)!==r&&(x.set(e.id,r),t.play(r===3?`almost`:`click`),a(`${n(e.id).name}: ${lT(e.id,r)}`))}},N=()=>{let e=new Map(l.items.map(({id:e})=>[e,y.get(e)??tD(e,i[e],()=>ue(e))]));if(e.size!==y.size||[...e.keys()].some(e=>!y.has(e))){y=e;for(let t of x.keys())e.has(t)||x.delete(t);b=yE(b,[...e.keys()]),A.replaceChildren(...b.flatMap((t,n)=>{if(!t)return[];let r=e.get(t).el;return r.style.gridColumn=String(n+1),[r]}))}A.toggleAttribute(`data-wet`,u(l)),re.toggleAttribute(`data-cooking`,l.items.length>0);for(let e of j.querySelectorAll(`[data-id]`)){let t=e.dataset.id,n=l.items.some(e=>e.id===t);e.toggleAttribute(`data-inside`,n),e.setAttribute(`aria-disabled`,String(!n&&!d(l,t)))}for(let e of M.querySelectorAll(`input`))e.checked=e.value===l.heat;dT(te,me?`Desfazer`:`Jogar fora`),te.toggleAttribute(`data-undo`,me!==null),te.setAttribute(`aria-disabled`,String(!me&&l.items.length===0)),ne.setAttribute(`aria-disabled`,String(!ae())),Te(),we()},Ee=()=>{D.hidden=tw[s.night].topics.length===0,O(!1),T.replaceChildren(...tw[s.night].topics.map(({id:e,label:t})=>{let n=s.asked.includes(e);return $(`button`,{class:`question`,type:`button`,"data-topic":e,"data-asked":n,onclick:()=>o.ask(e)},t,n&&uT(cE),n&&$(`span`,{class:`unseen`},` (já perguntado)`))}))},et=0,tt=0;return{el:re,get pan(){return l},open(e){s=e,l=s.pan,S=l.heat!==`off`&&l.items.length>0,x.clear(),he(),w();let{scrollTop:t}=j,a=j.querySelector(`[tabindex="0"]`)?.dataset.id;j.replaceChildren(...r(s.night).map(e=>{let t=s.night>0&&n(e).since===s.night;return $(`button`,{class:`item`,type:`button`,"data-id":e,"data-fresh":t,onclick:()=>pe(e)},$(`img`,{src:i[e],alt:``}),$(`span`,{},n(e).name),$(`em`,{},`na panela`),t&&$(`span`,{class:`unseen`},` (chegou hoje)`))})),Se(xe().find(e=>e.dataset.id===a)??xe()[0]),j.scrollTop=t,Ee(),N()},refresh(e){s=e,Ee(),we()},empty(){he(),oe(c)},hush:e=>t.setPan(e?g(l,`off`):C()),tick(n){if(S)return;let r=_(l,n);if(r===l)return;let i=cT(l,r);i.length>0&&a(`${i.join(`. `)}.`),l=r,e.setPan(l),(et+=n)>.15&&(et=0,t.setPan(l)),(tt+=n)>1&&(tt=0,o.cooked(l)),Te(),we()},focus:Ce,key(e){let t=_E(e);return e.key===`Escape`&&D.hasAttribute(`data-open`)?(O(!1),E.focus(),!0):t?(ie(),t===`serve`?_e():ce(t),!0):!1},focusTopic(e){let t=T.querySelector(`[data-topic="${e}"]`);(t?.offsetParent?t:E).focus({preventScroll:!0})}}}var rD=40,iD={".":.24,"!":.24,"?":.24,",":.1,":":.14};function aD(e,t,n,r){let i=$(`p`,{class:`speaker`}),a=$(`span`),o=$(`span`,{class:`untyped`}),s=$(`p`,{class:`margin-note`}),c=$(`button`,{class:`next`,type:`button`,"aria-label":`Continuar`},uT(lE)),l=$(`section`,{class:`talk`,"aria-label":`Conversa`,hidden:!0,onclick:()=>m()},$(`div`,{class:`slip`},i,$(`p`,{class:`line`,"aria-hidden":`true`},a,o),s,c)),u=null,d=()=>{if(!u)return;let{line:t,shown:n}=u;dT(a,t.text.slice(0,n)),dT(o,t.text.slice(n));let r=n>=t.text.length;l.toggleAttribute(`data-complete`,r),r&&e.setTalking(null)},f=()=>{u=null,l.hidden=!0,e.setTalking(null)},p=(t,a)=>{u={line:t,shown:r()?t.text.length:0,budget:0,done:a},l.hidden=!1,l.dataset.who=t.who,dT(i,ew[t.who]),dT(s,t.note??``),t.cue?.(),n([ew[t.who]&&`${ew[t.who]}:`,t.text,t.note].filter(Boolean).join(` `)),e.setTalking(t.who===`narrador`?null:t.who),d(),c.focus({preventScroll:!0})},m=()=>{u&&(u.shown<u.line.text.length?(u.shown=u.line.text.length,d()):(t.play(`page`),u.done()))};return{el:l,get active(){return u!==null},advance:m,async say(e,t){for(let n of e)await new Promise((e,r)=>{t.throwIfAborted(),t.addEventListener(`abort`,()=>{f(),r(t.reason)},{once:!0}),p(n,e)});f()},tick(e){if(!u||u.shown>=u.line.text.length)return;let{line:n}=u;for(u.budget+=e;u.budget>0&&u.shown<n.text.length;){let e=n.text[u.shown++];u.budget-=1/rD+(iD[e]??0),u.shown%3==1&&/\p{L}/u.test(e)&&t.syllable(n.who)}d()}}}function oD(){let e=null,t=t=>e!==null&&t-e<700;return{arm:t=>void(e=t),waiting:t,swallows(n){let r=t(n);return e=r?n:null,r}}}var sD=tw.findIndex(e=>e.guest===`musico`),cD=6,lD=`Você dá a volta no balcão`,uD={certo:`right`,mais:`almost`,menos:`almost`,sobra:`wrong`},dD=document.querySelector(`#ui`);await new Promise(e=>requestAnimationFrame(()=>setTimeout(e)));var fD=function(){try{return pC(document.querySelector(`#stage`))}catch(e){return console.warn(e),null}}();if(fD){let e=function(e,t,n,r){let i=nE(()=>v.el.open),a=matchMedia(`(prefers-reduced-motion: reduce)`),o=ET(),s=o??ow(),c=o!==null,l=function(){try{return localStorage.getItem(mE)===`1`}catch{return!1}}(),u=new AbortController,d=oD(),f=()=>d.arm(performance.now()),p=$(`div`,{class:`unseen`,"aria-live":`polite`}),m=e=>{let t=$(`p`,{},e);p.append(t),setTimeout(()=>t.remove(),5e3)},h=aD(t,n,m,()=>a.matches),g=nD(t,n,r,m,{serve:e=>x({type:`serve`,dish:e}),ask:e=>C(ne(e)),cooked:e=>b(dw(s,{type:`pan`,pan:e}))}),_=hE({notebook:()=>v.open(s),mute:function(){l=!l,function(e){try{localStorage.setItem(mE,e?`1`:`0`)}catch{}}(l),n.setMuted(l),_.drawSound(l)}}),v=_T({opened(){n.play(`page`),g.hush(!0)},closed:()=>g.hush(g.el.hidden!==!1),visit(e){s.phase===`tasting`&&lw(s)?.solved&&b(dw(s,{type:`swallow`})),s.phase===`farewell`&&b(dw(s,{type:`next`})),x({type:`visit`,night:e})},replayEnding:()=>C(ce),leave:()=>C(j)}),y=$(`div`,{class:`desk`});e.replaceChildren(_.el,y,g.el,h.el,p,v.el),e.addEventListener(`click`,e=>{e.target.closest(`.kitchen, .card, .title`)&&d.swallows(performance.now())&&(e.preventDefault(),e.stopPropagation())},!0);let b=e=>{e!==s&&(s=e,eE(s))};function x(e){let t=s,n=dw(t,e);n!==t&&(b(n),e.type===`visit`||n.phase!==t.phase||n.night!==t.night)&&C(le[n.phase])}let S=()=>{g.el.hidden||b(dw(s,{type:`pan`,pan:g.pan}))};function C(e){S(),u.abort(),u=new AbortController;let{signal:t}=u;y.replaceChildren(),Promise.resolve(e(t)).catch(e=>{if(!t.aborted)throw e})}let w=(e,n)=>{document.body.dataset.layout=e,g.el.hidden=e!==`kitchen`,g.hush(g.el.hidden!==!1),T(),t.setView(n)},T=()=>{let{offsetHeight:e}=g.el.querySelector(`.counter`);e>0&&document.body.style.setProperty(`--counter`,`${e}px`)},E=()=>s.freed.includes(nw),D=()=>tw[s.night].guest,O=(e={})=>{let r=s.night===nw?0:1,i=s.phase===`naming`||E()&&s.night!==nw?null:s.own?.dish??null,a={candles:s.candles,dawn:0,rain:r,ownDish:i,...e};t.setNight(a),n.setRain(a.rain),n.setSong(s.phase===`farewell`&&s.night===sD?cD:s.freed.length),_.draw(s,a.candles,fT(s))},k=(e=lw(s))=>{let n=cw(s);t.setMemory(D(),n.map(e=>e.id),_C(n,e))},A=async(e,t,n,r)=>{let a=new AbortController,o=$(`div`,{class:`caption`,onclick:()=>a.abort()},e?$(`p`,{},e):null,$(`h2`,{},t));y.replaceChildren(o),m([e,t].filter(Boolean).join(`. `)),r.addEventListener(`abort`,()=>a.abort(),{once:!0}),await i.wait(n,a.signal).catch(()=>r.throwIfAborted()),o.remove()},j=()=>{w(`title`,`title`),t.setGuest(null),t.setMemory(null,[],{}),O({rain:1,candles:3}),g.empty();let e=yT(c?s:null,{begin:()=>C(le[s.phase]),resume:()=>C(le[s.phase]),restart(){b(ow()),C(le[s.phase])},notebook:()=>v.open(s),replayEnding:()=>C(ce),swapped:f});y.replaceChildren(e),e.querySelector(`button`)?.focus({preventScroll:!0})},ee=async e=>{c=!0,eE(s);let r=tw[s.night],a=s.night===nw;w(`scene`,s.night===0||a?`kitchen`:`guest`),g.empty(),t.setGuest(null),t.setMemory(null,[],{}),t.setMood(`waiting`),O(),r.guest&&t.prepare(r.guest),await A(s.night===0?`Meia-noite`:r.name,r.title,2.6,e);let o=()=>{t.setGuest(r.guest),t.setView(`guest`)};r.guest&&!a&&(n.play(`bell`),o(),await i.wait(1.1,e)),await h.say(r.arrival.map((e,t)=>a&&t===1?{...e,cue:o}:e),e),x({type:`begin`})},M=()=>{g.open(s),te(),g.focus()},te=()=>{t.setGuest(D()),t.setMood(`waiting`),O(),s.tastings.length>0?k():t.setMemory(null,[],{}),w(`kitchen`,`kitchen`),f()},ne=e=>async t=>{let n=tw[s.night].topics.find(t=>t.id===e);w(`scene`,`guest`),await h.say(n.lines.map(e=>({...e,text:pw(mw(e,s),{dish:s.own?.name})})),t),x({type:`ask`,topic:e}),g.refresh(s),te(),g.focusTopic(e)},re=()=>{w(`scene`,`kitchen`),O();let e=bT(s,e=>x({type:`draft`,name:e}),e=>{n.play(`page`),x({type:`name`,name:e})});y.replaceChildren(e),f(),e.querySelector(`input`).focus()},ie=async e=>{let r=lw(s),a=tw[s.night],o=r.solved||s.night===nw?s.candles:s.candles+1;O({candles:o}),t.setGuest(D()),t.setMood(`hopeful`),k(s.tastings.at(-2)),w(`scene`,`memory`),g.empty(),await i.wait(.9,e),k(),await i.wait(1.3,e);let c=r.verdicts.map(e=>{let r=hw(a,e);return{who:r.who,text:pw(mw(r,s),{ingredient:e.id}),note:`${vw(e)}: ${_w[e.verdict]}`,cue(){n.play(uD[e.verdict]),t.setMood(e.verdict===`certo`?`hopeful`:`sad`)}}}),l=r.solved?null:Ew(s);await h.say(l?[...c,l]:c,e),r.solved||(w(`scene`,`kitchen`),await i.wait(.5,e),o>s.candles&&(n.play(`candle`),O(),await A(``,Cw(s.candles),2,e))),x({type:`swallow`})},ae=async e=>{let r=tw[s.night];if(s.night===0)return w(`scene`,`kitchen`),g.empty(),O(),await h.say(r.solved,e),x({type:`next`});let a=s.night===nw,o=a?{ownDish:lw(s)?.dish??null}:{};t.setGuest(D()),t.setMood(`happy`),k(),O(o),w(`scene`,`guest`),n.play(`solved`);let c=a?{[lD](){t.setView(`stool`),t.setGuest(null),t.setMemory(null,[],{}),O({...o,dawn:.55})},"Você come.":()=>O({...o,dawn:1})}:{};if(await h.say(r.solved.map(e=>({...e,text:mw(e,s),cue:Object.entries(c).find(([t])=>e.text.startsWith(t))?.[1]})),e),a||t.setView(`memory`),await A(a?``:r.name,pw(r.memory,{dish:s.own?.name}),3.6,e),t.setMemory(null,[],{}),t.setGuest(null),a)return x({type:`next`});n.play(`leave`),t.setView(`kitchen`),await i.wait(2,e),oe()},oe=()=>{let{phase:e,reached:t}=s;if(s.night===t)return x({type:`next`});if(!E())return x({type:`visit`,night:t});b(dw(s,{type:`next`})),C(e===`farewell`?ce:j)},se=async e=>{t.setGuest(D()),t.setMood(`sad`),O({dawn:1,rain:.3}),w(`scene`,`guest`),await h.say(tw[s.night].dawn,e),t.setGuest(null),t.setMemory(null,[],{}),n.play(`leave`);let r=function(e,t){return $(`section`,{class:`card choice`,"aria-label":e},...t.map(([e,t],n)=>$(`button`,{class:n===0?`tag`:`small plain`,type:`button`,onclick:t},e)))}(`E agora?`,[[`Esperar voltar`,()=>{n.play(`bell`),x({type:`retry`})}],[`Seguir para a próxima noite`,oe]]);y.replaceChildren(r),f(),r.querySelector(`button`).focus()},ce=async e=>{w(`ending`,`title`),t.setGuest(null),t.setMemory(null,[],{}),O({dawn:1,rain:0,ownDish:null}),await i.wait(1.6,e);let n=Tw(s),r=n.length>0?[...rw,iw]:rw;await h.say(r.map(e=>({who:`narrador`,text:pw(e,{dish:s.own?.name??`Coisa de madrugada`})})),e);let a=vT(s,n,$(`button`,{class:`tag`,type:`button`,onclick:()=>C(j)},`Voltar para a entrada`),$(`button`,{class:`small plain`,type:`button`,onclick:()=>v.open(s)},`Abrir o caderno`));y.replaceChildren(a),f(),a.querySelector(`h2`).focus({preventScroll:!0})},le={arrival:ee,kitchen:M,naming:re,tasting:ie,farewell:ae,dawn:se,ending:ce};i.onTick(e=>{h.tick(e),g.el.hidden||g.tick(e)});let ue=()=>n.unlock();for(let e of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,ue);return addEventListener(`pointerdown`,()=>document.body.toggleAttribute(`data-finger`,!0),!0),addEventListener(`keydown`,()=>document.body.removeAttribute(`data-finger`),!0),addEventListener(`keydown`,e=>{if(!g.el.hidden&&!v.el.open&&!d.waiting(performance.now())&&g.key(e))return e.preventDefault();if(!(e.key!==`Enter`&&e.key!==` `||v.el.open)&&(h.active||y.querySelector(`.caption`))){if(e.repeat)return e.preventDefault();e.target.closest(`button`)||(e.preventDefault(),h.active?h.advance():y.querySelector(`.caption`)?.click())}}),new ResizeObserver(()=>requestAnimationFrame(T)).observe(g.el.querySelector(`.counter`)),addEventListener(`pagehide`,S),document.addEventListener(`visibilitychange`,()=>document.hidden&&S()),n.setMuted(l),_.drawSound(l),C(j),{get game(){return s},get pan(){return g.pan},get busy(){return d.waiting(performance.now())||g.el.hidden&&y.querySelector(`button, input`)===null},send:x,speed:e=>void(i.speed=e)}}(dD,fD,on(),fD.icons());new URLSearchParams(location.search).get(`test`)===`1`&&Object.assign(window,{fogo:e})}else document.body.dataset.layout=`sorry`,dD.replaceChildren($(`section`,{class:`card sorry`,role:`alert`},$(`h1`,{},`Fogo Baixo`),$(`p`,{},`A cozinha não conseguiu acender as luzes neste navegador.`),$(`p`,{},`O jogo precisa de WebGL. Tenta atualizar o navegador, ligar a aceleração gráfica ou abrir em outro aparelho.`)));
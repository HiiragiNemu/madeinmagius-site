var ri={green:["#a4ffb2","#011209",5701605],amber:["#ffcd55","#211216",16749635],paper:["#fff4d8","#100d08",16770743],cyan:["#89edff","#01101b",4898047],rose:["#ff9982","#160608",16737857]},Kl=["pixel","sans","serif","mono"],jl=[42,48,54,60,66,72,78,84],om=["#6e4933","#a49d83","#323334","#946a42","#3e5257","#82372c"],Ai={size:{center:[252,321,52],radius:31,choices:jl},font:{center:[232,247,45],radius:17,choices:Kl},phosphor:{center:[272,247,45],radius:17,choices:Object.keys(ri)},color:{center:[252,419,34],radius:32,choices:om},power:{center:[237,65,41],radius:19}},ah=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t%n.length+n.length)%n.length];function lh(n,e){let t=Ai[n].choices;return 2.26-4.52*Math.max(0,t.indexOf(e))/(t.length-1)}function ch(n,e,t,i){let s=null,r="",o=-1/0,a=x=>e(x.clientX,x.clientY);function l(x){r!==x&&(r=x,n.style.cursor=x?["power","color","extension","deckPlay"].includes(x)?"pointer":"grab":"",x&&!document.body.classList.contains("cinema")?n.title=i(x):n.removeAttribute("title"))}function c(x){if(s||!x.isPrimary||x.button!==0)return;let g=a(x);g&&(s={id:x.pointerId,x:x.clientX,y:x.clientY,key:x.shiftKey&&g==="phosphor"?"color":g,moved:!1},x.preventDefault(),n.setPointerCapture(x.pointerId),n.style.cursor="grabbing")}function u(x){if(!s){x.pointerType!=="touch"&&l(a(x));return}if(x.pointerId!==s.id)return;let g=x.clientX-s.x-(x.clientY-s.y);Math.abs(g)<14||(s.moved=!0,s.x=x.clientX,s.y=x.clientY,["power","extension","deckPlay"].includes(s.key)||t(s.key,Math.sign(g)))}function h(x){if(!s||x.pointerId!==s.id)return;let g=s;s=null,n.style.cursor="",r="",!g.moved&&x.type==="pointerup"&&t(g.key,x.shiftKey?-1:1)}function d(x){let g=a(x),p=x.deltaY||x.deltaX;!g||["power","extension","deckPlay"].includes(g)||!p||x.ctrlKey||(x.preventDefault(),!(x.timeStamp-o<85)&&(o=x.timeStamp,t(x.shiftKey&&g==="phosphor"?"color":g,-Math.sign(p))))}let f=new AbortController,m=(x,g)=>n.addEventListener(x,g,{signal:f.signal,passive:!1});return m("pointerdown",c),m("pointermove",u),m("pointerup",h),m("pointercancel",h),m("lostpointercapture",h),m("pointerleave",()=>{s||l("")}),m("wheel",d),()=>f.abort()}var Do={night:[7511763,5421783,.12,.48,7430236,0],blueHour:[6524415,8633087,.64,2.4,5395856,.36],dawn:[16770753,16763779,.82,3.8,9528403,1.37],noon:[14937599,15597311,1.17,4.5,10918019,1.65],sunset:[16746574,16742710,.44,3.45,9458529,1.74],emerald:[2293657,1638278,.51,3.1,2512976,.97],violet:[11750399,13119231,.55,2.87,10047400,.92],red:[16721713,16718101,.55,3.05,8727876,1.12]},oi=Object.keys(Do),Ns=n=>n==="noon"||n==="dawn",uh=n=>Object.hasOwn(Do,n)?Do[n]:Do.night;var Ql={soft:[22,24,5,12,22,12,23],classic:[51,70,12,59,61,40,44],worn:[79,92,76,80,74,87,86]},Fs=["scan","curve","sync","fringe","bloom","grain","shade"],hh=n=>Object.fromEntries(Fs.map((e,t)=>[e,Ql[n][t]])),dh={editorCRT:!0,tubeCRT:!0,...hh("classic")},wr=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;function Uo(n,e){return Object.fromEntries(Fs.map(t=>[t,n[e]?wr(n[t])/100:0]))}function am(n,e,t,i,s,r){let o=Math.max(Math.abs(n),Math.abs(e)),a=Math.min(1,Math.min(s,r)/650),l=Math.floor((e+1)*Math.min(460,r*.42)),c=Math.sin(l*13.85+.9)*.54+Math.sin(l*.085)*.63+Math.sin(e*12)*.85;return[t*n*(e*e+.15*n*n)*Math.min(10,s*.013)+c*i*(1.55+o*.6)*a,t*e*(n*n+.15*e*e)*Math.min(11,r*.014)]}function lm(n,e,t,i){let s=document.createElement("canvas");s.width=208,s.height=i?Math.min(880,Math.max(192,Math.round(e))):164;let r=s.getContext("2d"),o=r.createImageData(s.width,s.height);for(let a=0,l=0;a<s.height;a++){let c=a*2/(s.height-1)-1;for(let u=0;u<s.width;u++,l+=4){let[h,d]=am(u*2/(s.width-1)-1,c,t,i,n,e);o.data[l]=128+h*8,o.data[l+1]=128+d*8,o.data[l+3]=255}}return r.putImageData(o,0,0),s.toDataURL()}function cm(){let n=document.createElement("canvas");n.width=n.height=160;let e=n.getContext("2d"),t=e.createImageData(160,160),i=341;for(let s=0;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]=t.data[s+1]=t.data[s+2]=i>>>24,t.data[s+3]=255;return e.putImageData(t,0,0),n.toDataURL()}function fh(n,e,t,i){let s=v=>document.getElementById(v),r=s("tube-shell"),o=s("tube-ui"),a=s("optics"),l=(v,y)=>o.style.setProperty("--tube-"+v,y),c=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,h=0,d="",f;function m(){h=0;let v=o.clientWidth,y=o.clientHeight,{curve:C,sync:A}=Uo(n,"editorCRT");if(!v||!y||!u||!(C||A)){o.style.removeProperty("filter");return}let R=[v,y,C,A].join("/");d!==R&&(d=R,s("tube-map").setAttribute("href",lm(v,y,C,A))),o.style.filter='url("#tube-lens")'}function x(){h||(h=requestAnimationFrame(m))}function g(){let v=Uo(n,"editorCRT");if(u=!s("studio").hidden&&Object.values(v).some(Boolean),r.classList.toggle("tube-on",u),s("crt").setAttribute("aria-pressed",String(s("studio").hidden?n.tubeCRT&&Fs.some(C=>wr(n[C])>0):u)),s("crt").title=i("optics"),!u){o.style.removeProperty("filter");return}f||(f=cm());let y=document.documentElement.dataset.theme==="paper";l("grain-map",'url("'+f+'")'),l("fringe",v.fringe*1.95+"px"),l("red","rgba(255,66,21,"+v.fringe*.97+")"),l("blue","rgba(0,204,255,"+v.fringe*.97+")"),l("glow",v.bloom*10+"px"),l("beam","color-mix(in srgb, currentColor "+(y?17:63)*v.bloom+"%, transparent)"),l("grain",v.grain*(y?.083:.102)),l("scan",v.scan*(y?.26:.42)),l("shade",v.shade*(y?.65:1)),l("curve",v.curve),l("edge",Math.round(v.curve*32)+"px"),l("roll",c.matches||n.steady?0:v.sync*.085),o.classList.toggle("tube-still",c.matches||n.steady||!v.sync),x()}function p(){let v=s("optics-controls");v.replaceChildren();let y=(O,U,H)=>{let Y=document.createElement(U);return O.append(Y),H&&(Y.textContent=H),Y};function C(){e(),g(),t(),L()}let A=y(v,"div");A.className="tube-targets";for(let O of["editorCRT","tubeCRT"]){let U=y(A,"label",i(O)),H=y(U,"input");H.type="checkbox",H.id="opt-"+O,H.onchange=()=>{n[O]=H.checked,C()}}let R=y(v,"label",i("animation")),P=y(R,"input");P.type="checkbox",P.id="opt-live",P.onchange=()=>{n.steady=!P.checked,C()};let M=y(v,"div");M.className="tube-bank";for(let O of["bypass",...Object.keys(Ql)]){let U=y(M,"button",i(O));U.dataset.profile=O,U.onclick=()=>{O==="bypass"?n.editorCRT=n.tubeCRT=!1:(Object.assign(n,hh(O)),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0),C()}}for(let O of Fs){let U=y(v,"label",i(O));U.className="tube-slider";let H=y(U,"input");H.type="range",H.min=0,H.max=100,H.id="opt-"+O,H.setAttribute("aria-label",i(O));let Y=y(U,"output");Y.id="value-"+O,Y.setAttribute("for",H.id),H.oninput=()=>{n[O]=wr(H.valueAsNumber),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0,C()}}let S=y(v,"p",i("opticsNote"));S.className="tube-tip";function L(){P.checked=!n.steady,S.textContent=i(n.steady?"pausedBeam":"opticsNote");let O=!n.editorCRT&&!n.tubeCRT;for(let U of["editorCRT","tubeCRT"])s("opt-"+U).checked=n[U];for(let U of M.children){let H=U.dataset.profile,Y=H==="bypass"?O:n[s("studio").hidden?"tubeCRT":"editorCRT"]&&Fs.every((K,z)=>n[K]===Ql[H][z]);U.setAttribute("aria-pressed",String(Y))}for(let U of Fs)s("opt-"+U).value=wr(n[U]),s("value-"+U).textContent=wr(n[U])+"%"}L(),a.showModal()}let b=new ResizeObserver(()=>{u&&x()});return b.observe(o),c.addEventListener("change",g),{open:p,render:g,dispose(){b.disconnect(),c.removeEventListener("change",g),h&&cancelAnimationFrame(h)}}}var In={"zh-Hans":"简体中文",ja:"日本語",en:"English"},Os=["storm","rain","clear","thunder","lampOff","lampOn","lamp","powerCycle","red","phone","clockSlip","footsteps","apparition","wrongLine","signal","knock","blackout","reboot","loading","violet","emerald","blueHour","night","dawn","noon","sunset"],Ki=["quiet","storm","rain","clear","thunder","powerCycle","clockSlip","footsteps","apparition","wrongLine","knock","signal","phone","lamp","dawn","blackout","lampOff","lampOn","reboot","loading",...oi.filter(n=>n!=="dawn")],No=n=>/^zh(?:-|$)/i.test(n)?"zh-Hans":/^ja(?:-|$)/i.test(n)?"ja":"en",Fo=(n,e,t="zh-Hans")=>n?.[e]||n?.[t]||n?.en||Object.values(n||{}).find(Boolean)||"",Rn=n=>n.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)).replace(/[\s。．、.!！?？“”「」]+/gu,""),Ht=(n,e)=>n.nodes.find(t=>t.id===e);function Ci(n){let e=(a,l)=>{if(!a)throw new Error(l)},t=(a,l)=>typeof a=="string"&&a.length<=l&&!!a.trim(),i=a=>t(a,40)&&/^[a-z][a-z0-9_-]*$/i.test(a),s=(a,l)=>{e(a&&typeof a=="object"&&!Array.isArray(a)&&Object.hasOwn(a,n.base)&&Object.keys(a).length<=24,"text");for(let[c,u]of Object.entries(a))e(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(c)&&t(u,l),"text")};e(n?.version===1&&typeof n.base=="string"&&Array.isArray(n.nodes)&&n.nodes.length>0&&n.nodes.length<=500,"format"),s(n.title,96);let r=new Set;for(let a of n.nodes)e(i(a?.id)&&!r.has(a.id),"id"),r.add(a.id);e(r.has(n.start),"start");for(let a of n.nodes){s(a.text,1200),e(Array.isArray(a.choices)&&a.choices.length<=24,"choices"),e(Ki.includes(a.fx),"fx");let l=new Map,c=new Set;for(let u of a.choices){e(i(u?.id)&&!c.has(u.id)&&r.has(u.to),"link"),c.add(u.id),s(u.words,256);for(let h of Object.values(u.words))for(let d of h.split("|")){let f=Rn(d);e(f&&(!l.has(f)||l.get(f)===u.id),"ambiguous"),l.set(f,u.id)}}}let o=new Set([n.start]);for(let a of o)for(let l of Ht(n,a).choices)o.add(l.to);return e(o.size===r.size,"unreachable"),n}function Bs(n,e,t){let i=Rn(t);return Ht(n,e)?.choices.find(s=>Object.values(s.words).some(r=>r.split("|").some(o=>Rn(o)===i)))}function ks(n,e,t){if(!t||t.turn!==e.turn||t.from!==e.node)return null;let i=Ht(n,t.from)?.choices.find(s=>s.id===t.edge);return i?{node:i.to,turn:e.turn+1}:null}function ph(n,e){let t=!1,i=-1/0;return n.addEventListener("compositionstart",()=>{t=!0}),n.addEventListener("compositionend",()=>{t=!1,i=performance.now()}),n.addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||s.keyCode===229||t||(s.preventDefault(),!s.repeat&&performance.now()-i>75&&e())}),()=>!t&&performance.now()-i>75}var xh=n=>new Map(n.flatMap(e=>{let t=e.split("|").map(Rn);return t.map(i=>[i,t[0]])})),tc=xh(["查看|看|看看|看一看|瞧|瞧瞧|瞅瞅|察看|观察|检查|检视|细看|查验|调查|查","打开|开启|开|开开","关闭|关|关上|关掉","拆|拆开","读|阅读|读读|念|翻阅","拿起|拿|拾起|捡起|拾取|捡","取出|拿出","放下","放回","敲|敲击|敲敲|叩|叩击|敲响","接听|接|接起|接通|接起来","等待|等|等等|等候","回答|答复|回应|回复","说出|说|报上|报出|告诉","给|递给|交给","递|交出|递出","保持","进入|走进|进","离开|走出|退出","去|前往|走向","走|移动","转身|回头","推|推开","拉|拉开","按|按下","点亮|点燃","听|听听|倾听","搜查|搜索|搜寻","使用|用","寻找|找|找找","放弃","返回|回去","坐下","站起|站起来","躲|躲进","触摸|摸|触碰","向左|往左","向右|往右","向前|往前","丢弃|扔掉|丢掉"]),yh=[...tc.keys()].sort((n,e)=>e.length-n.length).join("|"),um=new RegExp("^("+yh+")(.*)$"),hm=new RegExp("^(?:把|将)?(.+?)("+yh+")$"),ec=n=>n.replace(/^(?:这|那)(?:[封个扇本把张台盏只件支枚串])?/,"").replace(/^(?:我的|上面的|个)/,""),mh=xh(["拆信|拆信封|拆信件|拆信看看|拆信封看看|打开信看看|打开信封看看","读信|读书信|查看信|查看信件|读信件|读信封|读信的内容|查看信的内容","查看邮戳|查看信上的邮戳|查看信封上的邮戳|查看邮章","敲桌子|敲桌|敲桌面|敲桌板","回应|回敲|敲回去","接听|接听电话|接听电话筒|接听来电|拿起电话|拿起电话筒|拿起听筒|接听起来","等待|等一等|等一会|等一会儿|等会儿|等会|等片刻|等着","等待到天亮|等待天亮|等待到早上|等待到明天早上","递信|给他信|给他信封|把信给他|把信递给他|把信交给他|递信封|交信|交出信封","沉默|保持沉默|保持安静|安静|闭嘴|闭口|一言不发|一声不吭","说出名字|说出姓名|说出自己的名字|说出他我的名字|说出对方我的名字|自报姓名|报名字|报姓名","手紙を開ける|手紙を開く|手紙をあける|手紙開ける|てがみをあける|手紙を開けて|手紙を開けます","読む|手紙を読む|手紙をよむ|てがみをよむ","消印を見る|消印をみる|消印を確認する|消印を調べる","電話に出る|電話をとる|電話を取る|電話にでる|電話に出て|電話に出ます","黙る|黙っている|黙っておく","名乗る|名前を言う|名前を教える","answer phone|take call|answer call|pick up phone","inspect stamp|check stamp|examine stamp|look at stamp","check postmark|inspect postmark|look at postmark|examine postmark","stay silent|keep quiet|stay quiet|remain silent","give name|say my name|tell my name","open envelope|open up envelope","open letter|open up letter"]),vh=new Map(Object.entries({柴信:"拆信",拆心:"拆信",拆新:"拆信",拆芯:"拆信",信风:"信封",信峰:"信封",邮搓:"邮戳",邮错:"邮戳",邮撮:"邮戳",邮绰:"邮戳",油戳:"邮戳",游戳:"邮戳",电化:"电话",电画:"电话",点话:"电话",电花:"电话",沉墨:"沉默",陈默:"沉默",沉寞:"沉默",名子:"名字",桌字:"桌子",开们:"开门",关们:"关门",开登:"开灯",关登:"关灯"})),dm=new RegExp([...vh.keys()].sort((n,e)=>e.length-n.length).join("|")),_h=/口令|密码|暗号|谜底|谜题|谜语|答案|暗証|合言葉|パスワード|ぱすわーど|謎解き|正解|\b(?:pin|passcode|password|code|riddle|puzzle|solution)\b/i,fm=/[\p{N}零〇一二两三四五六七八九十百千万]|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|twice)\b/u,pm=/不|没|勿|别|禁止|拒绝|然后|接着|之后|还是|或者|并且|再|ない|ません|せず|そして|または|\b(?:not|never|no|dont|without|and|then|or|but)\b/u,mm=/^(?:answer|ask|call|check|climb|close|deliver|enter|examine|follow|get|give|go|grab|hand|hide|ignore|inspect|keep|knock|leave|light|listen|lock|look|move|open|pick|press|pull|push|read|return|run|say|search|silence|speak|stay|stop|switch|take|tell|turn|unlock|use|wait|walk|write)\b/,gm=/(?:見る|みる|調べる|開ける|あける|切る|する|聞く|たたく|渡す|わたす|まつ|待つ|でる|取る|だまる|なのる|行く|入る|閉める|出る)$/;function gh(n){let e=n.normalize("NFKC").toLowerCase().trim().replace(/[.!?。！？]+$/u,"").trim();if(!e||e.length>48||_h.test(e)||!/^[\p{L}\p{M} 　]+$/u.test(e))return;e=e.replace(/^(?:please |i want to |could you |can you )/,"").replace(/\b(?:the|an|a) /g,"").replace(/^(?:请|麻烦)?(?:帮我|我想要|我想|我要|让我|我)?(?:先|试着)?/,"").replace(/^等一会/,"等会").replace(/(?:一下子|一下|一看|一等)/,"").replace(/(?:吧|呀|啊|啦|呢|了)$/,"");let t=Rn(e);if(!t)return;if(/^(?:不接|不接听)(?:电话|来电)?$/.test(t))return{key:t,intent:"不接",negative:!0};if(/^(?:不说话|不出声|一言不发|一声不吭)$/.test(t))return{key:t,intent:"沉默",negative:!0};if(fm.test(e)||pm.test(e))return;let i=t.replace(dm,c=>vh.get(c)),s=i.replace(/^(?:把|将)(.+)$/,(c,u)=>"把"+ec(u)).replace(/(拆开|打开)看看$/,"$1"),r=s,o=um.exec(s),a=!o&&hm.exec(s);o&&(r=tc.get(o[1])+ec(o[2].replace(/^下(?=.)/,""))),a&&(r=tc.get(a[2])+ec(a[1]));let l=mh.get(r)||mh.get(s)||(o||a||mm.test(e)||gm.test(i)?r:null);return{key:t,intent:l,typo:i!==t}}function xm(n,e){if(n===e||Math.min(n.length,e.length)<4||Math.abs(n.length-e.length)>1)return!1;if(n.length===e.length&&/^[ぁ-ゖ]+$/.test(n+e)){let i=s=>s.normalize("NFD").replace(/[\u3099\u309a]/g,"");return i(n)===i(e)&&[...n].filter((s,r)=>e[r]!==s).length===1}if(!/^[a-z]+$/.test(n+e))return!1;n.length>e.length&&([n,e]=[e,n]);let t=0;for(;t<n.length&&n[t]===e[t];)t++;return n.length!==e.length?n.slice(t)===e.slice(t+1):n[t]===e[t+1]&&n[t+1]===e[t]&&n.slice(t+2)===e.slice(t+2)}function ym(n,e){if(n.key.length>1&&n.intent===e.intent)return n.typo?"near":"alias";if(!(n.negative||e.negative||n.typo)){if(e.key.startsWith(n.key)){let t=/^[a-z]+$/.test(n.key),i=t?3:/^[拆读敲接等看]$/.test(n.key)?1:2;if(n.key.length>=i&&e.key.length-n.key.length<=(t?10:4))return"prefix"}if(xm(n.key,e.key))return"near"}}function bh(n,e,t,i){if(typeof t!="string"||t.length>256)return[];let s=Ht(n,e);if(!s?.choices.length||Object.values(s.text||{}).some(a=>_h.test(a)))return[];let r=gh(t);if(!r||Bs(n,e,t))return[];let o=[];for(let a of s.choices){let l=Object.hasOwn(a.words,i)?i:i?No(i):n.base,c,u;for(let[h,d]of Object.entries(a.words))for(let f of d.split("|")){let m=f.trim(),x=gh(m);if(!x?.intent||x.typo||m.length>(/^[a-z ]+$/i.test(m)?24:10))continue;h===l&&(!u||r.negative&&x.negative&&r.intent===x.intent)&&(u=m);let g=ym(r,x);if(!g)continue;let p=g==="alias"?3:g==="near"?2:r.key.length/x.key.length;(!c||p>c.score)&&(c={score:p,edge:a.id,word:m,reason:g})}c&&o.push({...c,word:u||c.word})}return o.sort((a,l)=>l.score-a.score),o.slice(0,3).filter(a=>a.reason===o[0].reason).map(({edge:a,word:l,reason:c})=>({edge:a,word:l,reason:c}))}function Mh({field:n,container:e,context:t,ready:i,paint:s,caption:r}){let o=[],a,l;function c(){clearTimeout(l),o=[],a=null,e.hidden=!0,e.replaceChildren()}function u(){if(!a||n.disabled||!i()||n.value!==a.query)return!1;let{book:f,node:m,turn:x,locale:g,enabled:p}=t();return p&&f===a.book&&x===a.turn&&m===a.node&&g===a.locale}function h(f){if(!u())return c(),!1;let m=o[f];return!m||Bs(a.book,a.node,m.word)?.id!==m.edge?!1:(n.value=m.word,c(),s(),n.focus({preventScroll:!0}),!0)}function d(){if(c(),n.disabled||!n.value||!i())return!1;let f=t();if(!f.enabled||(o=bh(f.book,f.node,n.value,f.locale),!o.length))return!1;a={...f,query:n.value};let m=e.ownerDocument.createElement("span");return m.textContent=r(),e.append(m),o.forEach(({word:x},g)=>{let p=e.ownerDocument.createElement("button");p.type="button",p.textContent=x,p.lang=f.locale,p.onclick=()=>h(g),e.append(p)}),e.hidden=!1,!0}return n.addEventListener("keydown",f=>{if(!(f.isComposing||f.keyCode===229||!i())){if(f.key==="Escape"){c();return}f.key!=="Tab"||f.shiftKey||f.ctrlKey||f.altKey||f.metaKey||f.repeat||n.selectionStart!==n.value.length||n.selectionEnd!==n.value.length||o.length===1&&h(0)&&f.preventDefault()}}),n.addEventListener("compositionstart",c),n.addEventListener("compositionend",()=>{c(),l=setTimeout(d,100)}),n.addEventListener("input",()=>{c(),i()?d():l=setTimeout(d,100)}),{refresh:d,clear:c}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jh=0,Vc=1,Qh=2;var Hc=1,Na=2,Zn=3,fi=0,Bt=1,Jn=2,_i=0,ss=1,po=2,Gc=3,Wc=4,ed=5,Oi=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,la=204,ca=205,cd=206,ud=207,hd=208,dd=209,fd=210,pd=211,md=212,gd=213,xd=214,Fa=0,Oa=1,Ba=2,rs=3,ka=4,za=5,Va=6,Ha=7,Ga=0,yd=1,vd=2,bi=0,_d=1,bd=2,Md=3,Sd=4,wd=5,Td=6,Ed=7;var Xc=300,ms=301,gs=302,Wa=303,Xa=304,mo=306,os=1e3,Fi=1001,ua=1002,an=1003,Ad=1004;var go=1005;var Ot=1006,qa=1007;var $n=1008;var xn=1009,qc=1010,Yc=1011,dr=1012,Ya=1013,Vi=1014,On=1015,Hi=1016,Za=1017,Ja=1018,fr=1020,Zc=35902,Jc=35899,$c=1021,Kc=1022,Sn=1023,tr=1026,pr=1027,$a=1028,Ka=1029,jc=1030,ja=1031;var Qa=1033,xo=33776,yo=33777,vo=33778,_o=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,ul=37811,hl=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,yl=37819,vl=37820,_l=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,Tl=36284,El=36285,Al=36286;var Or=2300,ha=2301,aa=2302,Cc=2400,Rc=2401,Ic=2402;var Cd=3200,Rd=3201;var Cl=0,Id=1,Bn="",Ft="srgb",as="srgb-linear",Br="linear",lt="srgb";var ns=7680;var Pc=519,Pd=512,Ld=513,Dd=514,Qc=515,Ud=516,Nd=517,Fd=518,Od=519,Lc=35044,eu=35048;var tu="300 es",Un=2e3,kr=2001;var pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,Dr=Math.PI/180,ls=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function nu(n,e){return(n%e+e)%e}function vm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _m(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function bm(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function Mm(n,e=1){return e-Math.abs(nu(n,e*2)-e)}function Sm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Em(n,e){return n+Math.random()*(e-n)}function Am(n){return n*(.5-Math.random())}function Cm(n){n!==void 0&&(Sh=n);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(n){return n*Dr}function Im(n){return n*ls}function Pm(n){return(n&n-1)===0&&n!==0}function Lm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Um(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rl={DEG2RAD:Dr,RAD2DEG:ls,generateUUID:xs,clamp:Ke,euclideanModulo:nu,mapLinear:vm,inverseLerp:_m,lerp:Ur,damp:bm,pingpong:Mm,smoothstep:Sm,smootherstep:wm,randInt:Tm,randFloat:Em,randFloatSpread:Am,seededRandom:Cm,degToRad:Rm,radToDeg:Im,isPowerOfTwo:Pm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Um,normalize:jt,denormalize:Qs},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,p*b);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}let y=a*b;if(l=l*g+d*y,c=c*g+f*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new D,wh=new Mn,Ze=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],v=s[4],y=s[7],C=s[2],A=s[5],R=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*g+a*v+l*A,r[6]=o*p+a*y+l*R,r[1]=c*x+u*b+h*C,r[4]=c*g+u*v+h*A,r[7]=c*p+u*y+h*R,r[2]=d*x+f*b+m*C,r[5]=d*g+f*v+m*A,r[8]=d*p+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Ze;function iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=zr("canvas");return n.style.display="block",n}var Th={};function nr(n){n in Th||(Th[n]=!0,console.warn(n))}function kd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Eh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:Br,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var st=Nm();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=zr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Om=0,rc=new D,Qt=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=Ot,o=$n,a=Sn,l=xn,c=n.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=xs(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Xc;Qt.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,C=(p+1)/2,A=(u+d)/4,R=(h+x)/4,P=(m+g)/4;return v>y&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=R/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=P/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Qt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vr=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Bo.subVectors(this.max,Tr),Vs.subVectors(e.a,Tr),Hs.subVectors(e.b,Tr),Gs.subVectors(e.c,Tr),Ri.subVectors(Hs,Vs),Ii.subVectors(Gs,Hs),ji.subVectors(Vs,Gs);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return!oc(t,Vs,Hs,Gs,Bo)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Vs,Hs,Gs,Bo))?!1:(ko.crossVectors(Ri,Ii),t=[ko.x,ko.y,ko.z],oc(t,Vs,Hs,Gs,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,Oo=new Xn,Vs=new D,Hs=new D,Gs=new D,Ri=new D,Ii=new D,ji=new D,Tr=new D,Bo=new D,ko=new D,Qi=new D;function oc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qi.fromArray(n,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),u=i.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bm=new Xn,Er=new D,ac=new D,mi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(ac)),this.expandByPoint(Er.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},li=new D,lc=new D,zo=new D,Pi=new D,cc=new D,Vo=new D,uc=new D,Hr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lc.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=Pi.dot(this.direction),l=-Pi.dot(zo),c=Pi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lc).addScaledVector(zo,d),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,r){cc.subVectors(t,e),Vo.subVectors(i,e),uc.crossVectors(cc,Vo);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);let l=a*this.direction.dot(Vo.crossVectors(Pi,Vo));if(l<0)return null;let c=a*this.direction.dot(cc.cross(Pi));if(c<0||l+c>o)return null;let u=-a*Pi.dot(uc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,zm)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Li.crossVectors(i,fn),Li.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Li.crossVectors(i,fn)),Li.normalize(),Ho.crossVectors(fn,Li),s[0]=Li.x,s[4]=Ho.x,s[8]=fn.x,s[1]=Li.y,s[5]=Ho.y,s[9]=fn.y,s[2]=Li.z,s[6]=Ho.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],v=i[7],y=i[11],C=i[15],A=s[0],R=s[4],P=s[8],M=s[12],S=s[1],L=s[5],O=s[9],U=s[13],H=s[2],Y=s[6],K=s[10],z=s[14],B=s[3],ie=s[7],le=s[11],he=s[15];return r[0]=o*A+a*S+l*H+c*B,r[4]=o*R+a*L+l*Y+c*ie,r[8]=o*P+a*O+l*K+c*le,r[12]=o*M+a*U+l*z+c*he,r[1]=u*A+h*S+d*H+f*B,r[5]=u*R+h*L+d*Y+f*ie,r[9]=u*P+h*O+d*K+f*le,r[13]=u*M+h*U+d*z+f*he,r[2]=m*A+x*S+g*H+p*B,r[6]=m*R+x*L+g*Y+p*ie,r[10]=m*P+x*O+g*K+p*le,r[14]=m*M+x*U+g*z+p*he,r[3]=b*A+v*S+y*H+C*B,r[7]=b*R+v*L+y*Y+C*ie,r[11]=b*P+v*O+y*K+C*le,r[15]=b*M+v*U+y*z+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,v=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,y=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,C=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,A=t*b+i*v+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=b*R,e[1]=(x*d*r-h*g*r-x*s*f+i*g*f+h*s*p-i*d*p)*R,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*R,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*R,e[4]=v*R,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*R,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=y*R,e[9]=(m*h*r-u*x*r-m*i*f+t*x*f+u*i*p-t*h*p)*R,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*R,e[12]=C*R,e[13]=(u*x*s-m*h*s+m*i*d-t*x*d-u*i*g+t*h*g)*R,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=l*c,v=l*u,y=l*h,C=i.x,A=i.y,R=i.z;return s[0]=(1-(x+p))*C,s[1]=(f+y)*C,s[2]=(m-v)*C,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+v)*R,s[9]=(g-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let c=1/r,u=1/o,h=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Un,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Un)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===kr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Un,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Un)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===kr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new D,Ln=new tt,km=new D(0,0,0),zm=new D(1,1,1),Li=new D,Ho=new D,fn=new D,Ch=new tt,Rh=new Mn,ln=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,Ih=new D,Xs=new Mn,ci=new tt,Go=new D,Ar=new D,Hm=new D,Gm=new Mn,Ph=new D(1,0,0),Lh=new D(0,1,0),Dh=new D(0,0,1),Uh={type:"added"},Wm={type:"removed"},qs={type:"childadded",child:null},hc={type:"childremoved",child:null},wt=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ln,i=new Mn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Go.copy(e):Go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ar,Go,this.up):ci.lookAt(Go,Ar,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(ci),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};wt.DEFAULT_UP=new D(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new D,ui=new D,dc=new D,hi=new D,Ys=new D,Zs=new D,Nh=new D,fc=new D,pc=new D,mc=new D,gc=new at,xc=new at,yc=new at,Ni=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),ui.subVectors(i,t),dc.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(ui),l=Dn.dot(dc),c=ui.dot(ui),u=ui.dot(dc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return gc.setScalar(0),xc.setScalar(0),yc.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ui.subVectors(e,t),Dn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Dn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,i),Zs.subVectors(r,i),fc.subVectors(e,i);let l=Ys.dot(fc),c=Zs.dot(fc);if(l<=0&&c<=0)return t.copy(i);pc.subVectors(e,s);let u=Ys.dot(pc),h=Zs.dot(pc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ys,o);mc.subVectors(e,r);let f=Ys.dot(mc),m=Zs.dot(mc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Zs,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Nh.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Nh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=nu(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=vc(o,r,e+1/3),this.g=vc(o,r,e),this.b=vc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return st.workingToColorSpace(Wt.copy(this),e),Math.round(Ke(Wt.r*255,0,255))*65536+Math.round(Ke(Wt.g*255,0,255))*256+Math.round(Ke(Wt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ft){st.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,s=Wt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Wo);let i=Ur(Di.h,Wo.h,t),s=Ur(Di.s,Wo.s,t),r=Ur(Di.l,Wo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ge;Ge.NAMES=zd;var Xm=0,qn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ss,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==la&&(i.blendSrc=this.blendSrc),this.blendDst!==ca&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new D,Xo=new pe,qm=0,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var Xr=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qr=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ym=0,bn=new tt,_c=new wt,Js=new D,pn=new Xn,Cr=new Xn,Lt=new D,xt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,i){return bn.makeTranslation(e,t,i),this.applyMatrix4(bn),this}scale(e,t,i){return bn.makeScale(e,t,i),this.applyMatrix4(bn),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(pn.min,Cr.min),pn.expandByPoint(Lt),Lt.addVectors(pn.max,Cr.max),pn.expandByPoint(Lt)):(pn.expandByPoint(Cr.min),pn.expandByPoint(Cr.max))}pn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Lt.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),Lt.add(Js)),s=Math.max(s,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,u=new D,h=new D,d=new pe,f=new pe,m=new pe,x=new D,g=new D;function p(P,M,S){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),a[P].add(x),a[M].add(x),a[S].add(x),l[P].add(g),l[M].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,M=b.length;P<M;++P){let S=b[P],L=S.start,O=S.count;for(let U=L,H=L+O;U<H;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new D,y=new D,C=new D,A=new D;function R(P){C.fromBufferAttribute(s,P),A.copy(C);let M=a[P];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(A,M);let L=y.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,M=b.length;P<M;++P){let S=b[P],L=S.start,O=S.count;for(let U=L,H=L+O;U<H;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Ut(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new tt,es=new Hr,qo=new mi,Oh=new D,Yo=new D,Zo=new D,Jo=new D,bc=new D,$o=new D,Bh=new D,Ko=new D,Je=class extends wt{constructor(e=new xt,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(bc.fromBufferAttribute(h,e),o?$o.addScaledVector(bc,u):$o.addScaledVector(bc.sub(t),u))}t.add($o)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(qo.containsPoint(es.origin)===!1&&(es.intersectSphere(qo,Oh)===null||es.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),es.copy(e.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,C=v;y<C;y+=3){let A=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=jo(this,p,e,i,c,u,h,A,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=jo(this,o,e,i,c,u,h,b,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,C=v;y<C;y+=3){let A=y,R=y+1,P=y+2;s=jo(this,p,e,i,c,u,h,A,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,v=g+1,y=g+2;s=jo(this,o,e,i,c,u,h,b,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zm(n,e,t,i,s,r,o,a){let l;if(e.side===Bt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===fi,a),l===null)return null;Ko.copy(a),Ko.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:n}}function jo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Yo),n.getVertexPosition(l,Zo),n.getVertexPosition(c,Jo);let u=Zm(n,e,t,i,Yo,Zo,Jo,Bh);if(u){let h=new D;Ni.getBarycoord(Bh,Yo,Zo,Jo,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,l,c,h,new pe)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,l,c,h,new pe)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ni.getNormal(Yo,Zo,Jo,d.normal),u.face=d,u.barycoord=h}return u}var Nt=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function m(x,g,p,b,v,y,C,A,R,P,M){let S=y/R,L=C/P,O=y/2,U=C/2,H=A/2,Y=R+1,K=P+1,z=0,B=0,ie=new D;for(let le=0;le<K;le++){let he=le*L-U;for(let ye=0;ye<Y;ye++){let Be=ye*S-O;ie[x]=Be*b,ie[g]=he*v,ie[p]=H,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(ye/R),h.push(1-le/P),z+=1}}for(let le=0;le<P;le++)for(let he=0;he<R;he++){let ye=d+he+Y*le,Be=d+he+Y*(le+1),Ee=d+(he+1)+Y*(le+1),_e=d+(he+1)+Y*le;l.push(ye,Be,_e),l.push(Be,Ee,_e),B+=6}a.addGroup(f,B,M),f+=B,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let s in i)e[s]=i[s]}return e}function Jm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function su(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Vd={clone:ys,merge:Xt},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Yr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new D,kh=new pe,zh=new pe,Dt=class extends Yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,kh,zh),t.subVectors(zh,kh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Ks=1,ma=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt($s,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Dt($s,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Dt($s,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Dt($s,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Dt($s,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Dt($s,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Zr=class extends Qt{constructor(e=[],t=ms,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:_i});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Ot),new ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},on=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var cs=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bi=class extends Qt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=an,u=an,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new tt,Vh=new tt,Qo=[],Hh=new Xn,Qm=new tt,Rr=new Je,Ir=new mi,Jr=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),Hh.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),Ir.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Vh.multiplyMatrices(i,js),Rr.matrixWorld=Vh,Rr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,$a,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mc=new D,e0=new D,t0=new Ze,Wn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mc.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new mi,n0=new pe(.5,.5),ea=new D,or=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],v=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,p-m,C-b).normalize(),s[1].setComponents(c+o,f+u,p+m,C+b).normalize(),s[2].setComponents(c+a,f+h,p+x,C+v).normalize(),s[3].setComponents(c-a,f-h,p-x,C-v).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,C-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,C-y).normalize(),t===Un)s[5].setComponents(c+l,f+d,p+g,C+y).normalize();else if(t===kr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=n0.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xa=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gh=new tt,Dc=new Hr,ta=new mi,na=new D,$r=class extends wt{constructor(e=new xt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;Gh.copy(s).invert(),Dc.copy(e.ray).applyMatrix4(Gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);na.fromBufferAttribute(h,g),Wh(na,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)na.fromBufferAttribute(h,m),Wh(na,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wh(n,e,t,i,s,r,o){let a=Dc.distanceSqToPoint(n);if(a<t){let l=new D;Dc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends Qt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends Qt{constructor(e,t,i=Vi,s,r,o,a=an,l=an,c,u=tr,h=1){if(u!==tr&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ar=class extends mn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ia=new D,Sc=new ru,wc=new ru,Tc=new ru,Yn=class extends mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Sc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),wc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Tc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),wc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Tc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Sc.calc(l),wc.calc(l),Tc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function i0(n,e){let t=1-n;return t*t*e}function s0(n,e){return 2*(1-n)*n*e}function r0(n,e){return n*n*e}function Nr(n,e,t,i){return i0(n,e)+s0(n,t)+r0(n,i)}function o0(n,e){let t=1-n;return t*t*t*e}function a0(n,e){let t=1-n;return 3*t*t*n*e}function l0(n,e){return 3*(1-n)*n*n*e}function c0(n,e){return n*n*n*e}function Fr(n,e,t,i,s){return o0(n,e)+a0(n,t)+l0(n,i)+c0(n,s)}var jr=class extends mn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends mn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y),Fr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends mn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends mn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends mn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Xh(a,l.x,c.x,u.x,h.x),Xh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:Yn,CubicBezierCurve:jr,CubicBezierCurve3:va,EllipseCurve:ar,LineCurve:Qr,LineCurve3:_a,QuadraticBezierCurve:eo,QuadraticBezierCurve3:to,SplineCurve:no}),Ma=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},hs=class extends Ma{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new eo(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new jr(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new ar(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lr=class extends hs{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new hs().fromJSON(s))}return this}};function u0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Hd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=m0(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return io(r,o,t,a,l,c,0),o}function Hd(n,e,t,i,s){let r;if(s===E0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=qh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=qh(o/i|0,n[o],n[o+1],r);return r&&cr(r,r.next)&&(ro(r),r=r.next),r}function ds(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(cr(t,t.next)||gt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function io(n,e,t,i,s,r,o){if(!n)return;!o&&r&&_0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?d0(n,i,s,r):h0(n)){e.push(l.i,n.i,c.i),ro(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f0(ds(n),e),io(n,e,t,i,s,r,2)):o===2&&p0(n,e,t,i,s,r):io(ds(n),e,t,i,s,r,1);break}}}function h0(n){let e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Lr(s,a,r,l,o,c,m.x,m.y)&&gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function d0(n,e,t,i){let s=n.prev,r=n,o=n.next;if(gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=Uc(f,m,e,t,i),b=Uc(x,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Lr(a,u,l,h,c,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Lr(a,u,l,h,c,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Lr(a,u,l,h,c,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Lr(a,u,l,h,c,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!cr(i,s)&&Wd(i,t,t.next,s)&&so(i,s)&&so(s,i)&&(e.push(i.i,t.i,s.i),ro(t),ro(t.next),t=n=s),t=t.next}while(t!==n);return ds(t)}function p0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let l=Xd(o,a);o=ds(o,o.next),l=ds(l,l.next),io(o,e,t,i,s,r,0),io(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function m0(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Hd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(M0(c))}s.sort(g0);for(let r=0;r<s.length;r++)t=x0(s[r],t);return t}function g0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function x0(n,e){let t=y0(n,e);if(!t)return e;let i=Xd(t,n);return ds(i,i.next),ds(t,t.next)}function y0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(cr(n,t))return t;do{if(cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);so(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&v0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function v0(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function _0(n,e,t,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Uc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function M0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gd(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Lr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Gd(n,e,t,i,s,r,o,a)}function S0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w0(n,e)&&(so(n,e)&&so(e,n)&&T0(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||cr(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function cr(n,e){return n.x===e.x&&n.y===e.y}function Wd(n,e,t,i){let s=ra(gt(n,e,t)),r=ra(gt(n,e,i)),o=ra(gt(t,i,n)),a=ra(gt(t,i,e));return!!(s!==r&&o!==a||s===0&&sa(n,t,e)||r===0&&sa(n,i,e)||o===0&&sa(t,n,i)||a===0&&sa(t,e,i))}function sa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ra(n){return n>0?1:n<0?-1:0}function w0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Wd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function so(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function T0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Xd(n,e){let t=Nc(n.i,n.x,n.y),i=Nc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function qh(n,e,t,i){let s=Nc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fc=class{static triangulate(e,t,i=2){return u0(e,t,i)}},is=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Yh(e),Zh(i,e);let o=e.length;t.forEach(Yh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zh(i,t[l]);let a=Fc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oo=class n extends xt{constructor(e=new lr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:A0,v,y=!1,C,A,R,P;p&&(v=p.getSpacedPoints(u),y=!0,d=!1,C=p.computeFrenetFrames(u,!1),A=new D,R=new D,P=new D),d||(g=0,f=0,m=0,x=0);let M=a.extractPoints(c),S=M.shape,L=M.holes;if(!is.isClockWise(S)){S=S.reverse();for(let W=0,k=L.length;W<k;W++){let q=L[W];is.isClockWise(q)&&(L[W]=q.reverse())}}function U(W){let q=10000000000000001e-36,N=W[0];for(let $=1;$<=W.length;$++){let j=$%W.length,re=W[j],we=re.x-N.x,Re=re.y-N.y,T=we*we+Re*Re,_=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(N.x),Math.abs(N.y)),V=q*_*_;if(T<=V){W.splice(j,1),$--;continue}N=re}}U(S),L.forEach(U);let H=L.length,Y=S;for(let W=0;W<H;W++){let k=L[W];S=S.concat(k)}function K(W,k,q){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(k,q)}let z=S.length;function B(W,k,q){let N,$,j,re=W.x-k.x,we=W.y-k.y,Re=q.x-W.x,T=q.y-W.y,_=re*re+we*we,V=re*T-we*Re;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(_),ae=Math.sqrt(Re*Re+T*T),se=k.x-we/Q,Te=k.y+re/Q,fe=q.x-T/ae,Ie=q.y+Re/ae,Pe=((fe-se)*T-(Ie-Te)*Re)/(re*T-we*Re);N=se+re*Pe-W.x,$=Te+we*Pe-W.y;let de=N*N+$*$;if(de<=2)return new pe(N,$);j=Math.sqrt(de/2)}else{let Q=!1;re>Number.EPSILON?Re>Number.EPSILON&&(Q=!0):re<-Number.EPSILON?Re<-Number.EPSILON&&(Q=!0):Math.sign(we)===Math.sign(T)&&(Q=!0),Q?(N=-we,$=re,j=Math.sqrt(_)):(N=re,$=we,j=Math.sqrt(_/2))}return new pe(N/j,$/j)}let ie=[];for(let W=0,k=Y.length,q=k-1,N=W+1;W<k;W++,q++,N++)q===k&&(q=0),N===k&&(N=0),ie[W]=B(Y[W],Y[q],Y[N]);let le=[],he,ye=ie.concat();for(let W=0,k=H;W<k;W++){let q=L[W];he=[];for(let N=0,$=q.length,j=$-1,re=N+1;N<$;N++,j++,re++)j===$&&(j=0),re===$&&(re=0),he[N]=B(q[N],q[j],q[re]);le.push(he),ye=ye.concat(he)}let Be;if(g===0)Be=is.triangulateShape(Y,L);else{let W=[],k=[];for(let q=0;q<g;q++){let N=q/g,$=f*Math.cos(N*Math.PI/2),j=m*Math.sin(N*Math.PI/2)+x;for(let re=0,we=Y.length;re<we;re++){let Re=K(Y[re],ie[re],j);ee(Re.x,Re.y,-$),N===0&&W.push(Re)}for(let re=0,we=H;re<we;re++){let Re=L[re];he=le[re];let T=[];for(let _=0,V=Re.length;_<V;_++){let Q=K(Re[_],he[_],j);ee(Q.x,Q.y,-$),N===0&&T.push(Q)}N===0&&k.push(T)}}Be=is.triangulateShape(W,k)}let Ee=Be.length,_e=m+x;for(let W=0;W<z;W++){let k=d?K(S[W],ye[W],_e):S[W];y?(R.copy(C.normals[0]).multiplyScalar(k.x),A.copy(C.binormals[0]).multiplyScalar(k.y),P.copy(v[0]).add(R).add(A),ee(P.x,P.y,P.z)):ee(k.x,k.y,0)}for(let W=1;W<=u;W++)for(let k=0;k<z;k++){let q=d?K(S[k],ye[k],_e):S[k];y?(R.copy(C.normals[W]).multiplyScalar(q.x),A.copy(C.binormals[W]).multiplyScalar(q.y),P.copy(v[W]).add(R).add(A),ee(P.x,P.y,P.z)):ee(q.x,q.y,h/u*W)}for(let W=g-1;W>=0;W--){let k=W/g,q=f*Math.cos(k*Math.PI/2),N=m*Math.sin(k*Math.PI/2)+x;for(let $=0,j=Y.length;$<j;$++){let re=K(Y[$],ie[$],N);ee(re.x,re.y,h+q)}for(let $=0,j=L.length;$<j;$++){let re=L[$];he=le[$];for(let we=0,Re=re.length;we<Re;we++){let T=K(re[we],he[we],N);y?ee(T.x,T.y+v[u-1].y,v[u-1].x+q):ee(T.x,T.y,h+q)}}}Z(),I();function Z(){let W=s.length/3;if(d){let k=0,q=z*k;for(let N=0;N<Ee;N++){let $=Be[N];ce($[2]+q,$[1]+q,$[0]+q)}k=u+g*2,q=z*k;for(let N=0;N<Ee;N++){let $=Be[N];ce($[0]+q,$[1]+q,$[2]+q)}}else{for(let k=0;k<Ee;k++){let q=Be[k];ce(q[2],q[1],q[0])}for(let k=0;k<Ee;k++){let q=Be[k];ce(q[0]+z*u,q[1]+z*u,q[2]+z*u)}}i.addGroup(W,s.length/3-W,0)}function I(){let W=s.length/3,k=0;J(Y,k),k+=Y.length;for(let q=0,N=L.length;q<N;q++){let $=L[q];J($,k),k+=$.length}i.addGroup(W,s.length/3-W,1)}function J(W,k){let q=W.length;for(;--q>=0;){let N=q,$=q-1;$<0&&($=W.length-1);for(let j=0,re=u+g*2;j<re;j++){let we=z*j,Re=z*(j+1),T=k+N+we,_=k+$+we,V=k+$+Re,Q=k+N+Re;Le(T,_,V,Q)}}}function ee(W,k,q){l.push(W),l.push(k),l.push(q)}function ce(W,k,q){ze(W),ze(k),ze(q);let N=s.length/3,$=b.generateTopUV(i,s,N-3,N-2,N-1);E($[0]),E($[1]),E($[2])}function Le(W,k,q,N){ze(W),ze(k),ze(N),ze(k),ze(q),ze(N);let $=s.length/3,j=b.generateSideWallUV(i,s,$-6,$-3,$-2,$-1);E(j[0]),E(j[1]),E(j[3]),E(j[1]),E(j[2]),E(j[3])}function ze(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function E(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return C0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ba[s.type]().fromJSON(s)),new n(i,e.options)}},A0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new pe(r,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-h),new pe(d,1-m),new pe(x,1-p)]:[new pe(a,1-l),new pe(u,1-h),new pe(f,1-m),new pe(g,1-p)]}};function C0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Nn=class n extends xt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,d=new pe,f=new D,m=new D,x=new D,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let v=i+b*u*s,y=Math.sin(v),C=Math.cos(v);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*y,h.y=e[A].y,h.z=e[A].x*C,o.push(h.x,h.y,h.z),d.x=b/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=l[3*A+0]*y,P=l[3*A+1],M=l[3*A+0]*C;c.push(R,P,M)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let y=v+b*e.length,C=y,A=y+e.length,R=y+e.length+1,P=y+1;r.push(C,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Et=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*d-o;for(let v=0;v<c;v++){let y=v*h-r;m.push(y,-b,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,y=b+c*(p+1),C=b+1+c*(p+1),A=b+1+c*p;f.push(v,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ao=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let A=C/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(A+y,1-v),b.push(c++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let v=u[p][b+1],y=u[p][b],C=u[p+1][b],A=u[p+1][b+1];(p!==0||o>0)&&f.push(v,y,A),(p!==i-1||l<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lo=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xi=class n extends xt{constructor(e=new to(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new pe,u=new D,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),b(),p()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],C=o.binormals[v];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,P=Math.sin(R),M=-Math.cos(R);l.x=M*y.x+P*C.x,l.y=M*y.y+P*C.y,l.z=M*y.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let C=(s+1)*(v-1)+(y-1),A=(s+1)*v+(y-1),R=(s+1)*v+y,P=(s+1)*(v-1)+y;m.push(C,A,P),m.push(A,R,P)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yt=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ur=class extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var co=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function R0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=e,a=2*t-i;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:o=e,l=2*i-t;break;case Ic:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+b*o[c+C]+v*o[l+C]+y*o[h+C];return r}},Ea=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Aa=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&R0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ha;var ki=class extends gn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Or;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends gn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Or;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qd=new La,Da=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ho=class extends ps{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ec=new tt,Jh=new D,$h=new D,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oc=class extends fo{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},hr=class extends ps{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kh=new tt,Pr=new D,Ac=new D,Bc=class extends fo{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Pr),Ac.copy(i.position),Ac.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ac),i.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,i.coordinateSystem,i.reversedDepth)}},Fn=class extends ps{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yi=class extends Yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends fo{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ua=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ou="\\[\\]\\.:\\/",I0=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",P0="[^"+ou.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",au),D0=/(WCOD+)?/.source.replace("WCOD",P0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),F0=new RegExp("^"+L0+D0+U0+N0+"$"),O0=["material","materials","bones","map"],zc=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(e){let t=F0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=zc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);function lu(n,e,t,i){let s=B0(i);switch(t){case $c:return n*e;case $a:return n*e/s.components*s.byteLength;case Ka:return n*e/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case ja:return n*e*2/s.components*s.byteLength;case Kc:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case Qa:return n*e*4/s.components*s.byteLength;case xo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(n){switch(n){case xn:case qc:return{byteLength:1,components:1};case dr:case Yc:case Hi:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Vi:case Ya:case On:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function X0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Bg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ix=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,e1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,d1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f1=`#define PHONG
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
}`,p1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,v1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,M1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:ug,color_fragment:hg,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:yg,displacementmap_vertex:vg,emissivemap_fragment:_g,emissivemap_pars_fragment:bg,colorspace_fragment:Mg,colorspace_pars_fragment:Sg,envmap_fragment:wg,envmap_common_pars_fragment:Tg,envmap_pars_fragment:Eg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Bg,envmap_vertex:Cg,fog_vertex:Rg,fog_pars_vertex:Ig,fog_fragment:Pg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Ug,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:kg,lights_toon_pars_fragment:zg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:ux,normal_pars_fragment:hx,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:vx,packing:_x,premultiplied_alpha_fragment:bx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Cx,shadowmap_vertex:Rx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Ux,specularmap_fragment:Nx,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:kx,transmission_pars_fragment:zx,uv_pars_fragment:Vx,uv_pars_vertex:Hx,uv_vertex:Gx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:$x,depth_vert:Kx,depth_frag:jx,distanceRGBA_vert:Qx,distanceRGBA_frag:e1,equirect_vert:t1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:o1,meshlambert_vert:a1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:u1,meshnormal_vert:h1,meshnormal_frag:d1,meshphong_vert:f1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:v1,points_frag:_1,shadow_vert:b1,shadow_frag:M1,sprite_vert:S1,sprite_frag:w1},Se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Kn={basic:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Xt([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Xt([Se.lights,Se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Kn.physical={uniforms:Xt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Il={r:0,b:0,g:0},vs=new ln,T1=new tt;function E1(n,e,t,i,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,C=m(v);C===null?p(a,l):C&&C.isColor&&(p(C,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let C=m(y);C&&(C.isCubeTexture||C.mapping===mo)?(u===void 0&&(u=new Je(new Nt(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:ys(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(vs)),u.material.toneMapped=st.getTransfer(C.colorSpace)!==lt,(h!==C||d!==C.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Je(new Et(2,2),new Tt({name:"BackgroundMaterial",uniforms:ys(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Il,su(n)),i.buffers.color.setClear(Il.r,Il.g,Il.b,y,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:b}}function A1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,L,O,U,H){let Y=!1,K=h(U,O,L);r!==K&&(r=K,c(r.object)),Y=f(S,U,O,H),Y&&m(S,U,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(S,L,O,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,O){let U=O.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let Y=H[L.id];Y===void 0&&(Y={},H[L.id]=Y);let K=Y[U];return K===void 0&&(K=d(l()),Y[U]=K),K}function d(S){let L=[],O=[],U=[];for(let H=0;H<t;H++)L[H]=0,O[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,L,O,U){let H=r.attributes,Y=L.attributes,K=0,z=O.getAttributes();for(let B in z)if(z[B].location>=0){let le=H[B],he=Y[B];if(he===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;K++}return r.attributesNum!==K||r.index!==U}function m(S,L,O,U){let H={},Y=L.attributes,K=0,z=O.getAttributes();for(let B in z)if(z[B].location>=0){let le=Y[B];le===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(le=S.instanceColor));let he={};he.attribute=le,le&&le.data&&(he.data=le.data),H[B]=he,K++}r.attributes=H,r.attributesNum=K,r.index=U}function x(){let S=r.newAttributes;for(let L=0,O=S.length;L<O;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){let O=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;O[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),H[S]!==L&&(n.vertexAttribDivisor(S,L),H[S]=L)}function b(){let S=r.newAttributes,L=r.enabledAttributes;for(let O=0,U=L.length;O<U;O++)L[O]!==S[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function v(S,L,O,U,H,Y,K){K===!0?n.vertexAttribIPointer(S,L,O,H,Y):n.vertexAttribPointer(S,L,O,U,H,Y)}function y(S,L,O,U){x();let H=U.attributes,Y=O.getAttributes(),K=L.defaultAttributeValues;for(let z in Y){let B=Y[z];if(B.location>=0){let ie=H[z];if(ie===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let le=ie.normalized,he=ie.itemSize,ye=e.get(ie);if(ye===void 0)continue;let Be=ye.buffer,Ee=ye.type,_e=ye.bytesPerElement,Z=Ee===n.INT||Ee===n.UNSIGNED_INT||ie.gpuType===Ya;if(ie.isInterleavedBufferAttribute){let I=ie.data,J=I.stride,ee=ie.offset;if(I.isInstancedInterleavedBuffer){for(let ce=0;ce<B.locationSize;ce++)p(B.location+ce,I.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ce=0;ce<B.locationSize;ce++)g(B.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ce=0;ce<B.locationSize;ce++)v(B.location+ce,he/B.locationSize,Ee,le,J*_e,(ee+he/B.locationSize*ce)*_e,Z)}else{if(ie.isInstancedBufferAttribute){for(let I=0;I<B.locationSize;I++)p(B.location+I,ie.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let I=0;I<B.locationSize;I++)g(B.location+I);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let I=0;I<B.locationSize;I++)v(B.location+I,he/B.locationSize,Ee,le,he*_e,he/B.locationSize*I*_e,Z)}}else if(K!==void 0){let le=K[z];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(B.location,le);break;case 3:n.vertexAttrib3fv(B.location,le);break;case 4:n.vertexAttrib4fv(B.location,le);break;default:n.vertexAttrib1fv(B.location,le)}}}}b()}function C(){P();for(let S in i){let L=i[S];for(let O in L){let U=L[O];for(let H in U)u(U[H].object),delete U[H];delete L[O]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let O in L){let U=L[O];for(let H in U)u(U[H].object),delete U[H];delete L[O]}delete i[S.id]}function R(S){for(let L in i){let O=i[L];if(O[S.id]===void 0)continue;let U=O[S.id];for(let H in U)u(U[H].object),delete U[H];delete O[S.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function C1(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Sn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==xn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function I1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Wn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,v=b*4,y=p.clippingState||null;l.value=y,y=u(m,d,v,f);for(let C=0;C!==v;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function P1(n){let e=new WeakMap;function t(o,a){return a===Wa?o.mapping=ms:a===Xa&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var gr=4,Yd=[.125,.215,.35,.446,.526,.582],Ms=20,cu=new yi,Zd=new Ge,uu=null,hu=0,du=0,fu=!1,bs=(1+Math.sqrt(5))/2,mr=1/bs,Jd=[new D(-bs,mr,0),new D(bs,mr,0),new D(-mr,0,bs),new D(mr,0,bs),new D(0,bs,-mr),new D(0,bs,mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],L1=new D,yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=L1}=r;uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,hu,du),this._renderer.xr.enabled=fu,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Hi,format:Sn,colorSpace:as,depthBuffer:!1},s=$d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D1(r)),this._blurMaterial=U1(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,i,s,r){let l=new Dt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Zd),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Wr({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Je(new Nt,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Zd),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let C=this._cubeSize;Pl(s,y*C,v>2?C:0,C,C),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Pl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,cu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jd[(s-r-1)%Jd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Ms;g>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ms}`);let p=[],b=0;for(let R=0;R<Ms;++R){let P=R/x,M=Math.exp(-P*P/2);p.push(M),R===0?b+=M:R<g&&(b+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let y=this._sizeLods[s],C=3*y*(s>v-gr?s-v+gr:0),A=4*(this._cubeSize-y);Pl(t,C,A,3*y,2*y),l.setRenderTarget(t),l.render(h,cu)}};function D1(n){let e=[],t=[],i=[],s=n,r=n-gr+1+Yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-gr?l=Yd[o-n+gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,P=A>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(M,x*m*A),v.set(d,g*m*A);let S=[A,A,A,A,A,A];y.set(S,p*m*A)}let C=new xt;C.setAttribute("position",new Ut(b,x)),C.setAttribute("uv",new Ut(v,g)),C.setAttribute("faceIndex",new Ut(y,p)),e.push(C),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $d(n,e,t){let i=new en(n,e,t);return i.texture.mapping=mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function U1(n,e,t){let i=new Float32Array(Ms),s=new D(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Kd(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function jd(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===Xa,u=l===ms||l===gs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yr(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new yr(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function F1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function O1(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,y=b.length;v<y;v+=3){let C=b[v+0],A=b[v+1],R=b[v+2];d.push(C,A,A,R,R,C)}}else if(m!==void 0){let b=m.array;x=m.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let C=v+0,A=v+1,R=v+2;d.push(C,A,A,R,R,C)}}else return;let g=new(iu(d)?qr:Xr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function B1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function k1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function z1(n,e,t){let i=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*C*4*h),R=new Vr(A,y,C,h);R.type=On,R.needsUpdate=!0;let P=v*4;for(let S=0;S<h;S++){let L=g[S],O=p[S],U=b[S],H=y*C*4*S;for(let Y=0;Y<L.count;Y++){let K=Y*P;f===!0&&(s.fromBufferAttribute(L,Y),A[H+K+0]=s.x,A[H+K+1]=s.y,A[H+K+2]=s.z,A[H+K+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),A[H+K+4]=s.x,A[H+K+5]=s.y,A[H+K+6]=s.z,A[H+K+7]=0),x===!0&&(s.fromBufferAttribute(U,Y),A[H+K+8]=s.x,A[H+K+9]=s.y,A[H+K+10]=s.z,A[H+K+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new pe(y,C)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function V1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var yf=new Qt,Qd=new us(1,1),vf=new Vr,_f=new pa,bf=new Zr,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function H1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Pt(t,i)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Pt(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Pt(t,i)}}function J1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function Q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function iy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qd.compareFunction=Qc,r=Qd):r=yf,t.setTexture2D(e||r,s)}function sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_f,s)}function ry(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bf,s)}function oy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vf,s)}function ay(n){switch(n){case 5126:return H1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}function ly(n,e){n.uniform1fv(this.addr,e)}function cy(n,e){let t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function uy(n,e){let t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function hy(n,e){let t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function dy(n,e){let t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fy(n,e){let t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function py(n,e){let t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function my(n,e){n.uniform1iv(this.addr,e)}function gy(n,e){n.uniform2iv(this.addr,e)}function xy(n,e){n.uniform3iv(this.addr,e)}function yy(n,e){n.uniform4iv(this.addr,e)}function vy(n,e){n.uniform1uiv(this.addr,e)}function _y(n,e){n.uniform2uiv(this.addr,e)}function by(n,e){n.uniform3uiv(this.addr,e)}function My(n,e){n.uniform4uiv(this.addr,e)}function Sy(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yf,r[o])}function wy(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_f,r[o])}function Ty(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bf,r[o])}function Ey(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vf,r[o])}function Ay(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return vy;case 36294:return _y;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}var mu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}},gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function of(n,e){n.seq.push(e),n.map[e.id]=e}function Cy(n,e,t){let i=n.name,s=i.length;for(pu.lastIndex=0;;){let r=pu.exec(i),o=pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){of(t,c===void 0?new mu(a,n,e):new gu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xu(a),of(t,h)),t=h}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Cy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function af(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ry=37297,Iy=0;function Py(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lf=new Ze;function Ly(n){st._getMatrix(lf,st.workingColorSpace,n);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Br:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Py(n.getShaderSource(e),a)}else return r}function Dy(n,e){let t=Ly(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uy(n,e){let t;switch(e){case _d:t="Linear";break;case bd:t="Reinhard";break;case Md:t="Cineon";break;case Sd:t="ACESFilmic";break;case Td:t="AgX";break;case Ed:t="Neutral";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ll=new D;function Ny(){st.getLuminanceCoefficients(Ll);let n=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Oy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function By(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function bo(n){return n!==""}function uf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(ky,Vy)}var zy=new Map;function Vy(n,e){let t=je[e];if(t===void 0){let i=zy.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(Hy,Gy)}function Gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Na?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function Yy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ga:e="ENVMAP_BLENDING_MULTIPLY";break;case yd:e="ENVMAP_BLENDING_MIX";break;case vd:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Jy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Wy(t),c=Xy(t),u=qy(t),h=Yy(t),d=Zy(t),f=Fy(t),m=Oy(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(g=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?je.tonemapping_pars_fragment:"",t.toneMapping!==bi?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Dy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=yu(o),o=uf(o,t),o=hf(o,t),a=yu(a),a=uf(a,t),a=hf(a,t),o=df(o),a=df(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+g+o,y=b+p+a,C=af(s,s.VERTEX_SHADER,v),A=af(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(C)||"",H=s.getShaderInfoLog(A)||"",Y=O.trim(),K=U.trim(),z=H.trim(),B=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,A);else{let le=cf(s,C,"vertex"),he=cf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+le+`
`+he)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(K===""||z==="")&&(ie=!1);ie&&(L.diagnostics={runnable:B,programLog:Y,vertexShader:{log:K,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(C),s.deleteShader(A),P=new xr(s,x),M=By(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ry)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var $y=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _u(e),t.set(e,i)),i}},_u=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};function Ky(n,e,t,i,s,r,o){let a=new Gr,l=new vu,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,L,O,U){let H=O.fog,Y=U.geometry,K=M.isMeshStandardMaterial?O.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||K),B=z&&z.mapping===mo?z.image.height:null,ie=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,he=le!==void 0?le.length:0,ye=0;Y.morphAttributes.position!==void 0&&(ye=1),Y.morphAttributes.normal!==void 0&&(ye=2),Y.morphAttributes.color!==void 0&&(ye=3);let Be,Ee,_e,Z;if(ie){let ot=Kn[ie];Be=ot.vertexShader,Ee=ot.fragmentShader}else Be=M.vertexShader,Ee=M.fragmentShader,l.update(M),_e=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let I=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ee=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,Le=!!M.map,ze=!!M.matcap,E=!!z,W=!!M.aoMap,k=!!M.lightMap,q=!!M.bumpMap,N=!!M.normalMap,$=!!M.displacementMap,j=!!M.emissiveMap,re=!!M.metalnessMap,we=!!M.roughnessMap,Re=M.anisotropy>0,T=M.clearcoat>0,_=M.dispersion>0,V=M.iridescence>0,Q=M.sheen>0,ae=M.transmission>0,se=Re&&!!M.anisotropyMap,Te=T&&!!M.clearcoatMap,fe=T&&!!M.clearcoatNormalMap,Ie=T&&!!M.clearcoatRoughnessMap,Pe=V&&!!M.iridescenceMap,de=V&&!!M.iridescenceThicknessMap,be=Q&&!!M.sheenColorMap,We=Q&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,Me=!!M.specularColorMap,$e=!!M.specularIntensityMap,F=ae&&!!M.transmissionMap,xe=ae&&!!M.thicknessMap,ve=!!M.gradientMap,Ue=!!M.alphaMap,me=M.alphaTest>0,ue=!!M.alphaHash,Oe=!!M.extensions,Ye=bi;M.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let ht={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:Ee,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:ee,instancingColor:ee&&U.instanceColor!==null,instancingMorph:ee&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:I===null?n.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,alphaToCoverage:!!M.alphaToCoverage,map:Le,matcap:ze,envMap:E,envMapMode:E&&z.mapping,envMapCubeUVHeight:B,aoMap:W,lightMap:k,bumpMap:q,normalMap:N,displacementMap:d&&$,emissiveMap:j,normalMapObjectSpace:N&&M.normalMapType===Id,normalMapTangentSpace:N&&M.normalMapType===Cl,metalnessMap:re,roughnessMap:we,anisotropy:Re,anisotropyMap:se,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:_,iridescence:V,iridescenceMap:Pe,iridescenceThicknessMap:de,sheen:Q,sheenColorMap:be,sheenRoughnessMap:We,specularMap:Ne,specularColorMap:Me,specularIntensityMap:$e,transmission:ae,transmissionMap:F,thicknessMap:xe,gradientMap:ve,opaque:M.transparent===!1&&M.blending===ss&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:me,alphaHash:ue,combine:M.combine,mapUv:Le&&x(M.map.channel),aoMapUv:W&&x(M.aoMap.channel),lightMapUv:k&&x(M.lightMap.channel),bumpMapUv:q&&x(M.bumpMap.channel),normalMapUv:N&&x(M.normalMap.channel),displacementMapUv:$&&x(M.displacementMap.channel),emissiveMapUv:j&&x(M.emissiveMap.channel),metalnessMapUv:re&&x(M.metalnessMap.channel),roughnessMapUv:we&&x(M.roughnessMap.channel),anisotropyMapUv:se&&x(M.anisotropyMap.channel),clearcoatMapUv:Te&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(M.sheenRoughnessMap.channel),specularMapUv:Ne&&x(M.specularMap.channel),specularColorMapUv:Me&&x(M.specularColorMap.channel),specularIntensityMapUv:$e&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:xe&&x(M.thicknessMap.channel),alphaMapUv:Ue&&x(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(N||Re),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(Le||Ue),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Le&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:j&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jn,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(b(S,M),v(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let S=m[M.type],L;if(S){let O=Kn[S];L=Vd.clone(O.uniforms)}else L=M.uniforms;return L}function C(M,S){let L;for(let O=0,U=u.length;O<U;O++){let H=u[O];if(H.cacheKey===S){L=H,++L.usedTimes;break}}return L===void 0&&(L=new Jy(n,S,M,r),u.push(L)),L}function A(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function R(M){l.remove(M)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:P}}function jy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Qy),i.length>1&&i.sort(d||pf),s.length>1&&s.sort(d||pf)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ev(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mf,n.set(i,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rv(n){let e=new tv,t=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new tt,o=new tt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,v=0,y=0,C=0,A=0,R=0;c.sort(sv);for(let M=0,S=c.length;M<S;M++){let L=c[M],O=L.color,U=L.intensity,H=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*U,h+=O.g*U,d+=O.b*U;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],U);R++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,B=t.get(L);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=L.shadow.matrix,b++}i.directional[f]=K,f++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(O).multiplyScalar(U),K.distance=H,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[x]=K;let z=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,z.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=z.matrix,L.castShadow){let B=t.get(L);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=Y,y++}x++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(O).multiplyScalar(U),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=K,g++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let z=L.shadow,B=t.get(L);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=K,m++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(U),K.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[p]=K,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=R,i.version=iv++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function gf(n){let e=new rv(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ov(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gf(n),e.set(s,[a])):r>=o.length?(a=new gf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cv(n,e,t){let i=new or,s=new pe,r=new pe,o=new at,a=new Sa({depthPacking:Rd}),l=new wa,c={},u=t.maxTextureSize,h={[fi]:Bt,[Bt]:fi,[Jn]:Jn},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:av,fragmentShader:lv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(A,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_i),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=p!==Zn&&this.type===Zn,H=p===Zn&&this.type!==Zn;for(let Y=0,K=A.length;Y<K;Y++){let z=A[Y],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();if(s.multiply(ie),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y)),B.map===null||U===!0||H===!0){let he=this.type!==Zn?{minFilter:an,magFilter:an}:{};B.map!==null&&B.map.dispose(),B.map=new en(s.x,s.y,he),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let le=B.getViewportCount();for(let he=0;he<le;he++){let ye=B.getViewport(he);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),O.viewport(o),B.updateMatrices(z,he),i=B.getFrustum(),y(R,P,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Zn&&b(B,P),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,S,L)};function b(A,R){let P=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,P,f,x,null)}function v(A,R,P,M){let S=null,L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=S.uuid,U=R.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let Y=H[U];Y===void 0&&(Y=S.clone(),H[U]=Y,R.addEventListener("dispose",C)),S=Y}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Zn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=P}return S}function y(A,R,P,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Zn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let U=e.update(A),H=A.material;if(Array.isArray(H)){let Y=U.groups;for(let K=0,z=Y.length;K<z;K++){let B=Y[K],ie=H[B.materialIndex];if(ie&&ie.visible){let le=v(A,ie,M,S);A.onBeforeShadow(n,A,R,P,U,le,B),n.renderBufferDirect(P,null,U,le,A,B),A.onAfterShadow(n,A,R,P,U,le,B)}}}else if(H.visible){let Y=v(A,H,M,S);A.onBeforeShadow(n,A,R,P,U,Y,null),n.renderBufferDirect(P,null,U,Y,A,null),A.onAfterShadow(n,A,R,P,U,Y,null)}}let O=A.children;for(let U=0,H=O.length;U<H;U++)y(O[U],R,P,M,S)}function C(A){A.target.removeEventListener("dispose",C);for(let P in c){let M=c[P],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var uv={[Fa]:Oa,[Ba]:Va,[ka]:Ha,[rs]:za,[Oa]:Fa,[Va]:Ba,[Ha]:ka,[za]:rs};function hv(n,e){function t(){let F=!1,xe=new at,ve=null,Ue=new at(0,0,0,0);return{setMask:function(me){ve!==me&&!F&&(n.colorMask(me,me,me,me),ve=me)},setLocked:function(me){F=me},setClear:function(me,ue,Oe,Ye,ht){ht===!0&&(me*=Ye,ue*=Ye,Oe*=Ye),xe.set(me,ue,Oe,Ye),Ue.equals(xe)===!1&&(n.clearColor(me,ue,Oe,Ye),Ue.copy(xe))},reset:function(){F=!1,ve=null,Ue.set(-1,0,0,0)}}}function i(){let F=!1,xe=!1,ve=null,Ue=null,me=null;return{setReversed:function(ue){if(xe!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),xe=ue;let Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return xe},setTest:function(ue){ue?I(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(ue){ve!==ue&&!F&&(n.depthMask(ue),ve=ue)},setFunc:function(ue){if(xe&&(ue=uv[ue]),Ue!==ue){switch(ue){case Fa:n.depthFunc(n.NEVER);break;case Oa:n.depthFunc(n.ALWAYS);break;case Ba:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case za:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=ue}},setLocked:function(ue){F=ue},setClear:function(ue){me!==ue&&(xe&&(ue=1-ue),n.clearDepth(ue),me=ue)},reset:function(){F=!1,ve=null,Ue=null,me=null,xe=!1}}}function s(){let F=!1,xe=null,ve=null,Ue=null,me=null,ue=null,Oe=null,Ye=null,ht=null;return{setTest:function(ot){F||(ot?I(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(ot){xe!==ot&&!F&&(n.stencilMask(ot),xe=ot)},setFunc:function(ot,si,Gn){(ve!==ot||Ue!==si||me!==Gn)&&(n.stencilFunc(ot,si,Gn),ve=ot,Ue=si,me=Gn)},setOp:function(ot,si,Gn){(ue!==ot||Oe!==si||Ye!==Gn)&&(n.stencilOp(ot,si,Gn),ue=ot,Oe=si,Ye=Gn)},setLocked:function(ot){F=ot},setClear:function(ot){ht!==ot&&(n.clearStencil(ot),ht=ot)},reset:function(){F=!1,xe=null,ve=null,Ue=null,me=null,ue=null,Oe=null,Ye=null,ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,C=null,A=null,R=new Ge(0,0,0),P=0,M=!1,S=null,L=null,O=null,U=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,z=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),K=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),K=z>=2);let ie=null,le={},he=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Be=new at().fromArray(he),Ee=new at().fromArray(ye);function _e(F,xe,ve,Ue){let me=new Uint8Array(4),ue=n.createTexture();n.bindTexture(F,ue),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<ve;Oe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(xe+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ue}let Z={};Z[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(n.DEPTH_TEST),o.setFunc(rs),q(!1),N(Vc),I(n.CULL_FACE),W(_i);function I(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function J(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ee(F,xe){return h[F]!==xe?(n.bindFramebuffer(F,xe),h[F]=xe,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=xe),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ce(F,xe){let ve=f,Ue=!1;if(F){ve=d.get(xe),ve===void 0&&(ve=[],d.set(xe,ve));let me=F.textures;if(ve.length!==me.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Oe=me.length;ue<Oe;ue++)ve[ue]=n.COLOR_ATTACHMENT0+ue;ve.length=me.length,Ue=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(ve)}function Le(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let ze={[Oi]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};ze[id]=n.MIN,ze[sd]=n.MAX;let E={[rd]:n.ZERO,[od]:n.ONE,[ad]:n.SRC_COLOR,[la]:n.SRC_ALPHA,[fd]:n.SRC_ALPHA_SATURATE,[hd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[ca]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function W(F,xe,ve,Ue,me,ue,Oe,Ye,ht,ot){if(F===_i){x===!0&&(J(n.BLEND),x=!1);return}if(x===!1&&(I(n.BLEND),x=!0),F!==ed){if(F!==g||ot!==M){if((p!==Oi||y!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,y=Oi),ot)switch(F){case ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,v=null,C=null,A=null,R.set(0,0,0),P=0,g=F,M=ot}return}me=me||xe,ue=ue||ve,Oe=Oe||Ue,(xe!==p||me!==y)&&(n.blendEquationSeparate(ze[xe],ze[me]),p=xe,y=me),(ve!==b||Ue!==v||ue!==C||Oe!==A)&&(n.blendFuncSeparate(E[ve],E[Ue],E[ue],E[Oe]),b=ve,v=Ue,C=ue,A=Oe),(Ye.equals(R)===!1||ht!==P)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ht),R.copy(Ye),P=ht),g=F,M=!1}function k(F,xe){F.side===Jn?J(n.CULL_FACE):I(n.CULL_FACE);let ve=F.side===Bt;xe&&(ve=!ve),q(ve),F.blending===ss&&F.transparent===!1?W(_i):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ue=F.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),j(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?I(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function N(F){F!==jh?(I(n.CULL_FACE),F!==L&&(F===Vc?n.cullFace(n.BACK):F===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),L=F}function $(F){F!==O&&(K&&n.lineWidth(F),O=F)}function j(F,xe,ve){F?(I(n.POLYGON_OFFSET_FILL),(U!==xe||H!==ve)&&(n.polygonOffset(xe,ve),U=xe,H=ve)):J(n.POLYGON_OFFSET_FILL)}function re(F){F?I(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function we(F){F===void 0&&(F=n.TEXTURE0+Y-1),ie!==F&&(n.activeTexture(F),ie=F)}function Re(F,xe,ve){ve===void 0&&(ie===null?ve=n.TEXTURE0+Y-1:ve=ie);let Ue=le[ve];Ue===void 0&&(Ue={type:void 0,texture:void 0},le[ve]=Ue),(Ue.type!==F||Ue.texture!==xe)&&(ie!==ve&&(n.activeTexture(ve),ie=ve),n.bindTexture(F,xe||Z[F]),Ue.type=F,Ue.texture=xe)}function T(){let F=le[ie];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(F){Be.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function We(F){Ee.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Ee.copy(F))}function Ne(F,xe){let ve=c.get(xe);ve===void 0&&(ve=new WeakMap,c.set(xe,ve));let Ue=ve.get(F);Ue===void 0&&(Ue=n.getUniformBlockIndex(xe,F.name),ve.set(F,Ue))}function Me(F,xe){let Ue=c.get(xe).get(F);l.get(xe)!==Ue&&(n.uniformBlockBinding(xe,Ue,F.__bindingPointIndex),l.set(xe,Ue))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,le={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,C=null,A=null,R=new Ge(0,0,0),P=0,M=!1,S=null,L=null,O=null,U=null,H=null,Be.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:J,bindFramebuffer:ee,drawBuffers:ce,useProgram:Le,setBlending:W,setMaterial:k,setFlipSided:q,setCullFace:N,setLineWidth:$,setPolygonOffset:j,setScissorTest:re,activeTexture:we,bindTexture:Re,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:V,texImage2D:Pe,texImage3D:de,updateUBOMapping:Ne,uniformBlockBinding:Me,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:Q,texSubImage3D:ae,compressedTexSubImage2D:se,compressedTexSubImage3D:Te,scissor:be,viewport:We,reset:$e}}function dv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return f?new OffscreenCanvas(T,_):zr("canvas")}function x(T,_,V){let Q=1,ae=Re(T);if((ae.width>V||ae.height>V)&&(Q=V/Math.max(ae.width,ae.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(Q*ae.width),Te=Math.floor(Q*ae.height);h===void 0&&(h=m(se,Te));let fe=_?m(se,Te):h;return fe.width=se,fe.height=Te,fe.getContext("2d").drawImage(T,0,0,se,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+se+"x"+Te+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,_,V,Q,ae=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se=_;if(_===n.RED&&(V===n.FLOAT&&(se=n.R32F),V===n.HALF_FLOAT&&(se=n.R16F),V===n.UNSIGNED_BYTE&&(se=n.R8)),_===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.R8UI),V===n.UNSIGNED_SHORT&&(se=n.R16UI),V===n.UNSIGNED_INT&&(se=n.R32UI),V===n.BYTE&&(se=n.R8I),V===n.SHORT&&(se=n.R16I),V===n.INT&&(se=n.R32I)),_===n.RG&&(V===n.FLOAT&&(se=n.RG32F),V===n.HALF_FLOAT&&(se=n.RG16F),V===n.UNSIGNED_BYTE&&(se=n.RG8)),_===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RG8UI),V===n.UNSIGNED_SHORT&&(se=n.RG16UI),V===n.UNSIGNED_INT&&(se=n.RG32UI),V===n.BYTE&&(se=n.RG8I),V===n.SHORT&&(se=n.RG16I),V===n.INT&&(se=n.RG32I)),_===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RGB8UI),V===n.UNSIGNED_SHORT&&(se=n.RGB16UI),V===n.UNSIGNED_INT&&(se=n.RGB32UI),V===n.BYTE&&(se=n.RGB8I),V===n.SHORT&&(se=n.RGB16I),V===n.INT&&(se=n.RGB32I)),_===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),V===n.UNSIGNED_INT&&(se=n.RGBA32UI),V===n.BYTE&&(se=n.RGBA8I),V===n.SHORT&&(se=n.RGBA16I),V===n.INT&&(se=n.RGBA32I)),_===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),_===n.RGBA){let Te=ae?Br:st.getTransfer(Q);V===n.FLOAT&&(se=n.RGBA32F),V===n.HALF_FLOAT&&(se=n.RGBA16F),V===n.UNSIGNED_BYTE&&(se=Te===lt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(T,_){let V;return T?_===null||_===Vi||_===fr?V=n.DEPTH24_STENCIL8:_===On?V=n.DEPTH32F_STENCIL8:_===dr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Vi||_===fr?V=n.DEPTH_COMPONENT24:_===On?V=n.DEPTH_COMPONENT32F:_===dr&&(V=n.DEPTH_COMPONENT16),V}function C(T,_){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==Ot?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){let _=T.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&u.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),S(_)}function P(T){let _=i.get(T);if(_.__webglInit===void 0)return;let V=T.source,Q=d.get(V);if(Q){let ae=Q[_.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(T),Object.keys(Q).length===0&&d.delete(V)}i.remove(T)}function M(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let V=T.source,Q=d.get(V);delete Q[_.__cacheKey],o.memory.textures--}function S(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let ae=0;ae<_.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(_.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=T.textures;for(let Q=0,ae=V.length;Q<ae;Q++){let se=i.get(V[Q]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(V[Q])}i.remove(T)}let L=0;function O(){L=0}function U(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function H(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Y(T,_){let V=i.get(T);if(T.isVideoTexture&&re(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,T,_);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+_)}function K(T,_){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Z(V,T,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+_)}function z(T,_){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Z(V,T,_);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+_)}function B(T,_){let V=i.get(T);if(T.version>0&&V.__version!==T.version){I(V,T,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+_)}let ie={[os]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},le={[an]:n.NEAREST,[Ad]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},he={[Pd]:n.NEVER,[Od]:n.ALWAYS,[Ld]:n.LESS,[Qc]:n.LEQUAL,[Dd]:n.EQUAL,[Fd]:n.GEQUAL,[Ud]:n.GREATER,[Nd]:n.NOTEQUAL};function ye(T,_){if(_.type===On&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ot||_.magFilter===qa||_.magFilter===go||_.magFilter===$n||_.minFilter===Ot||_.minFilter===qa||_.minFilter===go||_.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ie[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ie[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ie[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===an||_.minFilter!==go&&_.minFilter!==$n||_.type===On&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Be(T,_){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));let Q=_.source,ae=d.get(Q);ae===void 0&&(ae={},d.set(Q,ae));let se=H(_);if(se!==T.__cacheKey){ae[se]===void 0&&(ae[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ae[se].usedTimes++;let Te=ae[T.__cacheKey];Te!==void 0&&(ae[T.__cacheKey].usedTimes--,Te.usedTimes===0&&M(_)),T.__cacheKey=se,T.__webglTexture=ae[se].texture}return V}function Ee(T,_,V){return Math.floor(Math.floor(T/V)/_)}function _e(T,_,V,Q){let se=T.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,V,Q,_.data);else{se.sort((de,be)=>de.start-be.start);let Te=0;for(let de=1;de<se.length;de++){let be=se[Te],We=se[de],Ne=be.start+be.count,Me=Ee(We.start,_.width,4),$e=Ee(be.start,_.width,4);We.start<=Ne+1&&Me===$e&&Ee(We.start+We.count-1,_.width,4)===Me?be.count=Math.max(be.count,We.start+We.count-be.start):(++Te,se[Te]=We)}se.length=Te+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let de=0,be=se.length;de<be;de++){let We=se[de],Ne=Math.floor(We.start/4),Me=Math.ceil(We.count/4),$e=Ne%_.width,F=Math.floor(Ne/_.width),xe=Me,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,$e,F,xe,ve,V,Q,_.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Z(T,_,V){let Q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=n.TEXTURE_3D);let ae=Be(T,_),se=_.source;t.bindTexture(Q,T.__webglTexture,n.TEXTURE0+V);let Te=i.get(se);if(se.version!==Te.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let fe=st.getPrimaries(st.workingColorSpace),Ie=_.colorSpace===Bn?null:st.getPrimaries(_.colorSpace),Pe=_.colorSpace===Bn||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let de=x(_.image,!1,s.maxTextureSize);de=we(_,de);let be=r.convert(_.format,_.colorSpace),We=r.convert(_.type),Ne=v(_.internalFormat,be,We,_.colorSpace,_.isVideoTexture);ye(Q,_);let Me,$e=_.mipmaps,F=_.isVideoTexture!==!0,xe=Te.__version===void 0||ae===!0,ve=se.dataReady,Ue=C(_,de);if(_.isDepthTexture)Ne=y(_.format===pr,_.type),xe&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ne,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,We,null));else if(_.isDataTexture)if($e.length>0){F&&xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Ne,$e[0].width,$e[0].height);for(let me=0,ue=$e.length;me<ue;me++)Me=$e[me],F?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Me.width,Me.height,be,We,Me.data):t.texImage2D(n.TEXTURE_2D,me,Ne,Me.width,Me.height,0,be,We,Me.data);_.generateMipmaps=!1}else F?(xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Ne,de.width,de.height),ve&&_e(_,de,be,We)):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,be,We,de.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){F&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Ne,$e[0].width,$e[0].height,de.depth);for(let me=0,ue=$e.length;me<ue;me++)if(Me=$e[me],_.format!==Sn)if(be!==null)if(F){if(ve)if(_.layerUpdates.size>0){let Oe=lu(Me.width,Me.height,_.format,_.type);for(let Ye of _.layerUpdates){let ht=Me.data.subarray(Ye*Oe/Me.data.BYTES_PER_ELEMENT,(Ye+1)*Oe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ye,Me.width,Me.height,1,be,ht)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Me.width,Me.height,de.depth,be,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Ne,Me.width,Me.height,de.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Me.width,Me.height,de.depth,be,We,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Ne,Me.width,Me.height,de.depth,0,be,We,Me.data)}else{F&&xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Ne,$e[0].width,$e[0].height);for(let me=0,ue=$e.length;me<ue;me++)Me=$e[me],_.format!==Sn?be!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Ne,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Me.width,Me.height,be,We,Me.data):t.texImage2D(n.TEXTURE_2D,me,Ne,Me.width,Me.height,0,be,We,Me.data)}else if(_.isDataArrayTexture)if(F){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Ne,de.width,de.height,de.depth),ve)if(_.layerUpdates.size>0){let me=lu(de.width,de.height,_.format,_.type);for(let ue of _.layerUpdates){let Oe=de.data.subarray(ue*me/de.data.BYTES_PER_ELEMENT,(ue+1)*me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,de.width,de.height,1,be,We,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,We,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,be,We,de.data);else if(_.isData3DTexture)F?(xe&&t.texStorage3D(n.TEXTURE_3D,Ue,Ne,de.width,de.height,de.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,We,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,be,We,de.data);else if(_.isFramebufferTexture){if(xe)if(F)t.texStorage2D(n.TEXTURE_2D,Ue,Ne,de.width,de.height);else{let me=de.width,ue=de.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Ne,me,ue,0,be,We,null),me>>=1,ue>>=1}}else if($e.length>0){if(F&&xe){let me=Re($e[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Ne,me.width,me.height)}for(let me=0,ue=$e.length;me<ue;me++)Me=$e[me],F?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,be,We,Me):t.texImage2D(n.TEXTURE_2D,me,Ne,be,We,Me);_.generateMipmaps=!1}else if(F){if(xe){let me=Re(de);t.texStorage2D(n.TEXTURE_2D,Ue,Ne,me.width,me.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,We,de)}else t.texImage2D(n.TEXTURE_2D,0,Ne,be,We,de);g(_)&&p(Q),Te.__version=se.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function I(T,_,V){if(_.image.length!==6)return;let Q=Be(T,_),ae=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let se=i.get(ae);if(ae.version!==se.__version||Q===!0){t.activeTexture(n.TEXTURE0+V);let Te=st.getPrimaries(st.workingColorSpace),fe=_.colorSpace===Bn?null:st.getPrimaries(_.colorSpace),Ie=_.colorSpace===Bn||Te===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Pe=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,be=[];for(let ue=0;ue<6;ue++)!Pe&&!de?be[ue]=x(_.image[ue],!0,s.maxCubemapSize):be[ue]=de?_.image[ue].image:_.image[ue],be[ue]=we(_,be[ue]);let We=be[0],Ne=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),$e=v(_.internalFormat,Ne,Me,_.colorSpace),F=_.isVideoTexture!==!0,xe=se.__version===void 0||Q===!0,ve=ae.dataReady,Ue=C(_,We);ye(n.TEXTURE_CUBE_MAP,_);let me;if(Pe){F&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,$e,We.width,We.height);for(let ue=0;ue<6;ue++){me=be[ue].mipmaps;for(let Oe=0;Oe<me.length;Oe++){let Ye=me[Oe];_.format!==Sn?Ne!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,Ye.width,Ye.height,Ne,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,$e,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,Ye.width,Ye.height,Ne,Me,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,$e,Ye.width,Ye.height,0,Ne,Me,Ye.data)}}}else{if(me=_.mipmaps,F&&xe){me.length>0&&Ue++;let ue=Re(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,$e,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(de){F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,be[ue].width,be[ue].height,Ne,Me,be[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,be[ue].width,be[ue].height,0,Ne,Me,be[ue].data);for(let Oe=0;Oe<me.length;Oe++){let ht=me[Oe].image[ue].image;F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,ht.width,ht.height,Ne,Me,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,$e,ht.width,ht.height,0,Ne,Me,ht.data)}}else{F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ne,Me,be[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,Ne,Me,be[ue]);for(let Oe=0;Oe<me.length;Oe++){let Ye=me[Oe];F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,Ne,Me,Ye.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,$e,Ne,Me,Ye.image[ue])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),se.__version=ae.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function J(T,_,V,Q,ae,se){let Te=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),Ie=v(V.internalFormat,Te,fe,V.colorSpace),Pe=i.get(_),de=i.get(V);if(de.__renderTarget=_,!Pe.__hasExternalTextures){let be=Math.max(1,_.width>>se),We=Math.max(1,_.height>>se);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,se,Ie,be,We,_.depth,0,Te,fe,null):t.texImage2D(ae,se,Ie,be,We,0,Te,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),j(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ae,de.__webglTexture,0,$(_)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ae,de.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(T,_,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let Q=_.depthTexture,ae=Q&&Q.isDepthTexture?Q.type:null,se=y(_.stencilBuffer,ae),Te=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=$(_);j(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,se,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,se,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,T)}else{let Q=_.textures;for(let ae=0;ae<Q.length;ae++){let se=Q[ae],Te=r.convert(se.format,se.colorSpace),fe=r.convert(se.type),Ie=v(se.internalFormat,Te,fe,se.colorSpace),Pe=$(_);V&&j(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ie,_.width,_.height):j(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ie,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let ae=Q.__webglTexture,se=$(_);if(_.depthTexture.format===tr)j(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(_.depthTexture.format===pr)j(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Le(T){let _=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let ae=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",ae)};Q.addEventListener("dispose",ae),_.__depthDisposeCallback=ae}_.__boundDepthTexture=Q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Q=T.texture.mipmaps;Q&&Q.length>0?ce(_.__webglFramebuffer[0],T):ce(_.__webglFramebuffer,T)}else if(V){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=n.createRenderbuffer(),ee(_.__webglDepthbuffer[Q],T,!1);else{let ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,se)}}else{let Q=T.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ee(_.__webglDepthbuffer,T,!1);else{let ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(T,_,V){let Q=i.get(T);_!==void 0&&J(Q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Le(T)}function E(T){let _=T.texture,V=i.get(T),Q=i.get(_);T.addEventListener("dispose",R);let ae=T.textures,se=T.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=_.version,o.memory.textures++),se){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<_.mipmaps.length;Ie++)V.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else V.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<_.mipmaps.length;fe++)V.__webglFramebuffer[fe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Te)for(let fe=0,Ie=ae.length;fe<Ie;fe++){let Pe=i.get(ae[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&j(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){let Ie=ae[fe];V.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let Pe=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),be=v(Ie.internalFormat,Pe,de,Ie.colorSpace,T.isXRRenderTarget===!0),We=$(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,be,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ye(n.TEXTURE_CUBE_MAP,_);for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ie=0;Ie<_.mipmaps.length;Ie++)J(V.__webglFramebuffer[fe][Ie],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else J(V.__webglFramebuffer[fe],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,Ie=ae.length;fe<Ie;fe++){let Pe=ae[fe],de=i.get(Pe),be=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(be=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,de.__webglTexture),ye(be,Pe),J(V.__webglFramebuffer,T,Pe,n.COLOR_ATTACHMENT0+fe,be,0),g(Pe)&&p(be)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),ye(fe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ie=0;Ie<_.mipmaps.length;Ie++)J(V.__webglFramebuffer[Ie],T,_,n.COLOR_ATTACHMENT0,fe,Ie);else J(V.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,fe,0);g(_)&&p(fe),t.unbindTexture()}T.depthBuffer&&Le(T)}function W(T){let _=T.textures;for(let V=0,Q=_.length;V<Q;V++){let ae=_[V];if(g(ae)){let se=b(T),Te=i.get(ae).__webglTexture;t.bindTexture(se,Te),p(se),t.unbindTexture()}}}let k=[],q=[];function N(T){if(T.samples>0){if(j(T)===!1){let _=T.textures,V=T.width,Q=T.height,ae=n.COLOR_BUFFER_BIT,se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(T),fe=_.length>1;if(fe)for(let Pe=0;Pe<_.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Ie=T.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Pe=0;Pe<_.length;Pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let de=i.get(_[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,Q,0,0,V,Q,ae,n.NEAREST),l===!0&&(k.length=0,q.length=0,k.push(n.COLOR_ATTACHMENT0+Pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(k.push(se),q.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<_.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let de=i.get(_[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function $(T){return Math.min(s.maxSamples,T.samples)}function j(T){let _=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function re(T){let _=o.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function we(T,_){let V=T.colorSpace,Q=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==as&&V!==Bn&&(st.getTransfer(V)===lt?(Q!==Sn||ae!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function Re(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=ze,this.setupRenderTarget=E,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=J,this.useMultisampledRTT=j}function fv(n,e){function t(i,s=Bn){let r,o=st.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qc)return n.BYTE;if(i===Yc)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===$c)return n.ALPHA;if(i===Kc)return n.RGB;if(i===Sn)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===$a)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===jc)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===xo||i===yo||i===vo||i===_o)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tt({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new bu,p={},b=t.getContextAttributes(),v=null,y=null,C=[],A=[],R=new pe,P=null,M=new Dt;M.viewport=new at;let S=new Dt;S.viewport=new at;let L=[M,S],O=new Ua,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let I=C[Z];return I===void 0&&(I=new sr,C[Z]=I),I.getTargetRaySpace()},this.getControllerGrip=function(Z){let I=C[Z];return I===void 0&&(I=new sr,C[Z]=I),I.getGripSpace()},this.getHand=function(Z){let I=C[Z];return I===void 0&&(I=new sr,C[Z]=I),I.getHandSpace()};function Y(Z){let I=A.indexOf(Z.inputSource);if(I===-1)return;let J=C[I];J!==void 0&&(J.update(Z.inputSource,Z.frame,c||o),J.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<C.length;Z++){let I=A[Z];I!==null&&(A[Z]=null,C[Z].disconnect(I))}U=null,H=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(v),f=null,d=null,h=null,s=null,y=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",K),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ee=null,ce=null;b.depth&&(ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=b.stencil?pr:tr,ee=b.stencil?fr:Vi);let Le={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new en(d.textureWidth,d.textureHeight,{format:Sn,type:xn,depthTexture:new us(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new en(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Z){for(let I=0;I<Z.removed.length;I++){let J=Z.removed[I],ee=A.indexOf(J);ee>=0&&(A[ee]=null,C[ee].disconnect(J))}for(let I=0;I<Z.added.length;I++){let J=Z.added[I],ee=A.indexOf(J);if(ee===-1){for(let Le=0;Le<C.length;Le++)if(Le>=A.length){A.push(J),ee=Le;break}else if(A[Le]===null){A[Le]=J,ee=Le;break}if(ee===-1)break}let ce=C[ee];ce&&ce.connect(J)}}let B=new D,ie=new D;function le(Z,I,J){B.setFromMatrixPosition(I.matrixWorld),ie.setFromMatrixPosition(J.matrixWorld);let ee=B.distanceTo(ie),ce=I.projectionMatrix.elements,Le=J.projectionMatrix.elements,ze=ce[14]/(ce[10]-1),E=ce[14]/(ce[10]+1),W=(ce[9]+1)/ce[5],k=(ce[9]-1)/ce[5],q=(ce[8]-1)/ce[0],N=(Le[8]+1)/Le[0],$=ze*q,j=ze*N,re=ee/(-q+N),we=re*-q;if(I.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(re),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let Re=ze+re,T=E+re,_=$-we,V=j+(ee-we),Q=W*E/T*Re,ae=k*E/T*Re;Z.projectionMatrix.makePerspective(_,V,Q,ae,Re,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,I){I===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(I.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let I=Z.near,J=Z.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(J=g.depthFar)),O.near=S.near=M.near=I,O.far=S.far=M.far=J,(U!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,H=O.far),O.layers.mask=Z.layers.mask|6,M.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let ee=Z.parent,ce=O.cameras;he(O,ee);for(let Le=0;Le<ce.length;Le++)he(ce[Le],ee);ce.length===2?le(O,M,S):O.projectionMatrix.copy(M.projectionMatrix),ye(Z,O,ee)};function ye(Z,I,J){J===null?Z.matrix.copy(I.matrixWorld):(Z.matrix.copy(J.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(I.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Be=null;function Ee(Z,I){if(u=I.getViewerPose(c||o),m=I,u!==null){let J=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ee=!1;J.length!==O.cameras.length&&(O.cameras.length=0,ee=!0);for(let E=0;E<J.length;E++){let W=J[E],k=null;if(f!==null)k=f.getViewport(W);else{let N=h.getViewSubImage(d,W);k=N.viewport,E===0&&(e.setRenderTargetTextures(y,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(y))}let q=L[E];q===void 0&&(q=new Dt,q.layers.enable(E),q.viewport=new at,L[E]=q),q.matrix.fromArray(W.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(W.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(k.x,k.y,k.width,k.height),E===0&&(O.matrix.copy(q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ee===!0&&O.cameras.push(q)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let E=h.getDepthInformation(J[0]);E&&E.isValid&&E.texture&&g.init(E,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let E=0;E<J.length;E++){let W=J[E].camera;if(W){let k=p[W];k||(k=new Kr,p[W]=k);let q=h.getCameraImage(W);k.sourceTexture=q}}}}for(let J=0;J<C.length;J++){let ee=A[J],ce=C[J];ee!==null&&ce!==void 0&&ce.update(ee,I,c||o)}Be&&Be(Z,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),m=null}let _e=new xf;_e.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){Be=Z},this.dispose=function(){}}},_s=new ln,gv=new tt;function xv(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,su(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,y=b.envMapRotation;v&&(g.envMap.value=v,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(_s)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=s[b.id];y===void 0&&(m(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",g));let C=v.program;i.updateUBOMapping(b,C);let A=e.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function u(b){let v=h();b.__bindingPointIndex=v;let y=n.createBuffer(),C=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],y=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,R=y.length;A<R;A++){let P=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,S=P.length;M<S;M++){let L=P[M];if(f(L,A,M,C)===!0){let O=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],H=0;for(let Y=0;Y<U.length;Y++){let K=U[Y],z=x(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,O+H,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,H),H+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,y,C){let A=b.value,R=v+"_"+y;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let P=C[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(b){let v=b.uniforms,y=0,C=16;for(let R=0,P=v.length;R<P;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,L=M.length;S<L;S++){let O=M[S],U=Array.isArray(O.value)?O.value:[O.value];for(let H=0,Y=U.length;H<Y;H++){let K=U[H],z=x(K),B=y%C,ie=B%z.boundary,le=B+ie;y+=ie,le!==0&&C-le<z.storage&&(y+=C-le),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=z.storage}}}let A=y%C;return A>0&&(y+=C-A),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dl=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Ft;let A=0,R=0,P=null,M=-1,S=null,L=new at,O=new at,U=null,H=new Ge(0),Y=0,K=t.width,z=t.height,B=1,ie=null,le=null,he=new at(0,0,K,z),ye=new at(0,0,K,z),Be=!1,Ee=new or,_e=!1,Z=!1,I=new tt,J=new D,ee=new at,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function ze(){return P===null?B:1}let E=i;function W(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),E===null){let G="webgl2";if(E=W(G,w),E===null)throw W(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let k,q,N,$,j,re,we,Re,T,_,V,Q,ae,se,Te,fe,Ie,Pe,de,be,We,Ne,Me,$e;function F(){k=new F1(E),k.init(),Ne=new fv(E,k),q=new R1(E,k,e,Ne),N=new hv(E,k),q.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),$=new k1(E),j=new jy,re=new dv(E,k,N,j,q,Ne,$),we=new P1(y),Re=new N1(y),T=new X0(E),Me=new A1(E,T),_=new O1(E,T,$,Me),V=new V1(E,_,T,$),de=new z1(E,q,re),fe=new I1(j),Q=new Ky(y,we,Re,k,q,Me,fe),ae=new xv(y,j),se=new ev,Te=new ov(k),Pe=new E1(y,we,Re,N,V,f,l),Ie=new cv(y,V,q),$e=new yv(E,$,q,N),be=new C1(E,k,$),We=new B1(E,k,$),$.programs=Q.programs,y.capabilities=q,y.extensions=k,y.properties=j,y.renderLists=se,y.shadowMap=Ie,y.state=N,y.info=$}F();let xe=new Mu(y,E);this.xr=xe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let w=k.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=k.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(K,z,!1))},this.getSize=function(w){return w.set(K,z)},this.setSize=function(w,G,te=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,z=G,t.width=Math.floor(w*B),t.height=Math.floor(G*B),te===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(K*B,z*B).floor()},this.setDrawingBufferSize=function(w,G,te){K=w,z=G,B=te,t.width=Math.floor(w*te),t.height=Math.floor(G*te),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,G,te,ne){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,G,te,ne),N.viewport(L.copy(he).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,G,te,ne){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,G,te,ne),N.scissor(O.copy(ye).multiplyScalar(B).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){N.setScissorTest(Be=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,te=!0){let ne=0;if(w){let X=!1;if(P!==null){let ge=P.texture.format;X=ge===Qa||ge===ja||ge===Ka}if(X){let ge=P.texture.type,Ae=ge===xn||ge===Vi||ge===dr||ge===fr||ge===Za||ge===Ja,Fe=Pe.getClearColor(),De=Pe.getClearAlpha(),Xe=Fe.r,qe=Fe.g,ke=Fe.b;Ae?(m[0]=Xe,m[1]=qe,m[2]=ke,m[3]=De,E.clearBufferuiv(E.COLOR,0,m)):(x[0]=Xe,x[1]=qe,x[2]=ke,x[3]=De,E.clearBufferiv(E.COLOR,0,x))}else ne|=E.COLOR_BUFFER_BIT}G&&(ne|=E.DEPTH_BUFFER_BIT),te&&(ne|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Pe.dispose(),se.dispose(),Te.dispose(),j.dispose(),we.dispose(),Re.dispose(),V.dispose(),Me.dispose(),$e.dispose(),Q.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Gn),xe.removeEventListener("sessionend",th),Ji.stop()};function ve(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=$.autoReset,G=Ie.enabled,te=Ie.autoUpdate,ne=Ie.needsUpdate,X=Ie.type;F(),$.autoReset=w,Ie.enabled=G,Ie.autoUpdate=te,Ie.needsUpdate=ne,Ie.type=X}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){let G=w.target;G.removeEventListener("dispose",ue),Oe(G)}function Oe(w){Ye(w),j.remove(w)}function Ye(w){let G=j.get(w).programs;G!==void 0&&(G.forEach(function(te){Q.releaseProgram(te)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,te,ne,X,ge){G===null&&(G=ce);let Ae=X.isMesh&&X.matrixWorld.determinant()<0,Fe=em(w,G,te,ne,X);N.setMaterial(ne,Ae);let De=te.index,Xe=1;if(ne.wireframe===!0){if(De=_.getWireframeAttribute(te),De===void 0)return;Xe=2}let qe=te.drawRange,ke=te.attributes.position,Qe=qe.start*Xe,ct=(qe.start+qe.count)*Xe;ge!==null&&(Qe=Math.max(Qe,ge.start*Xe),ct=Math.min(ct,(ge.start+ge.count)*Xe)),De!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,De.count)):ke!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,ke.count));let _t=ct-Qe;if(_t<0||_t===1/0)return;Me.setup(X,ne,Fe,te,De);let dt,ut=be;if(De!==null&&(dt=T.get(De),ut=We,ut.setIndex(dt)),X.isMesh)ne.wireframe===!0?(N.setLineWidth(ne.wireframeLinewidth*ze()),ut.setMode(E.LINES)):ut.setMode(E.TRIANGLES);else if(X.isLine){let He=ne.linewidth;He===void 0&&(He=1),N.setLineWidth(He*ze()),X.isLineSegments?ut.setMode(E.LINES):X.isLineLoop?ut.setMode(E.LINE_LOOP):ut.setMode(E.LINE_STRIP)}else X.isPoints?ut.setMode(E.POINTS):X.isSprite&&ut.setMode(E.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,pt=X._multiDrawCounts,rt=X._multiDrawCount,hn=De?T.get(De).bytesPerElement:1,Us=j.get(ne).currentProgram.getUniforms();for(let dn=0;dn<rt;dn++)Us.setValue(E,"_gl_DrawID",dn),ut.render(He[dn]/hn,pt[dn])}else if(X.isInstancedMesh)ut.renderInstances(Qe,_t,X.count);else if(te.isInstancedBufferGeometry){let He=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,pt=Math.min(te.instanceCount,He);ut.renderInstances(Qe,_t,pt)}else ut.render(Qe,_t)};function ht(w,G,te){w.transparent===!0&&w.side===Jn&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,Lo(w,G,te),w.side=fi,w.needsUpdate=!0,Lo(w,G,te),w.side=Jn):Lo(w,G,te)}this.compile=function(w,G,te=null){te===null&&(te=w),p=Te.get(te),p.init(G),v.push(p),te.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),w!==te&&w.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let ne=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let Fe=ge[Ae];ht(Fe,te,X),ne.add(Fe)}else ht(ge,te,X),ne.add(ge)}),p=v.pop(),ne},this.compileAsync=function(w,G,te=null){let ne=this.compile(w,G,te);return new Promise(X=>{function ge(){if(ne.forEach(function(Ae){j.get(Ae).currentProgram.isReady()&&ne.delete(Ae)}),ne.size===0){X(w);return}setTimeout(ge,10)}k.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ot=null;function si(w){ot&&ot(w)}function Gn(){Ji.stop()}function th(){Ji.start()}let Ji=new xf;Ji.setAnimationLoop(si),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){ot=w,xe.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},xe.addEventListener("sessionstart",Gn),xe.addEventListener("sessionend",th),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,G,P),p=Te.get(w,v.length),p.init(G),v.push(p),I.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ee.setFromProjectionMatrix(I,Un,G.reversedDepth),Z=this.localClippingEnabled,_e=fe.init(this.clippingPlanes,Z),g=se.get(w,b.length),g.init(),b.push(g),xe.enabled===!0&&xe.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&Jl(ge,G,-1/0,y.sortObjects)}Jl(w,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ie,le),Le=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Le&&Pe.addToRenderList(g,w),this.info.render.frame++,_e===!0&&fe.beginShadows();let te=p.state.shadowsArray;Ie.render(te,w,G),_e===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,X=g.transmissive;if(p.setupLights(),G.isArrayCamera){let ge=G.cameras;if(X.length>0)for(let Ae=0,Fe=ge.length;Ae<Fe;Ae++){let De=ge[Ae];ih(ne,X,w,De)}Le&&Pe.render(w);for(let Ae=0,Fe=ge.length;Ae<Fe;Ae++){let De=ge[Ae];nh(g,w,De,De.viewport)}}else X.length>0&&ih(ne,X,w,G),Le&&Pe.render(w),nh(g,w,G);P!==null&&R===0&&(re.updateMultisampleRenderTarget(P),re.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,G),Me.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],_e===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Jl(w,G,te,ne){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ee.intersectsSprite(w)){ne&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(I);let Ae=V.update(w),Fe=w.material;Fe.visible&&g.push(w,Ae,Fe,te,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ee.intersectsObject(w))){let Ae=V.update(w),Fe=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ee.copy(Ae.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(I)),Array.isArray(Fe)){let De=Ae.groups;for(let Xe=0,qe=De.length;Xe<qe;Xe++){let ke=De[Xe],Qe=Fe[ke.materialIndex];Qe&&Qe.visible&&g.push(w,Ae,Qe,te,ee.z,ke)}}else Fe.visible&&g.push(w,Ae,Fe,te,ee.z,null)}}let ge=w.children;for(let Ae=0,Fe=ge.length;Ae<Fe;Ae++)Jl(ge[Ae],G,te,ne)}function nh(w,G,te,ne){let X=w.opaque,ge=w.transmissive,Ae=w.transparent;p.setupLightsView(te),_e===!0&&fe.setGlobalState(y.clippingPlanes,te),ne&&N.viewport(L.copy(ne)),X.length>0&&Po(X,G,te),ge.length>0&&Po(ge,G,te),Ae.length>0&&Po(Ae,G,te),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function ih(w,G,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new en(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Hi:xn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ne.id],Ae=ne.viewport||L;ge.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget(),De=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor(H),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),Le&&Pe.render(te);let qe=y.toneMapping;y.toneMapping=bi;let ke=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),_e===!0&&fe.setGlobalState(y.clippingPlanes,ne),Po(w,te,ne),re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge),k.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ct=0,_t=G.length;ct<_t;ct++){let dt=G[ct],ut=dt.object,He=dt.geometry,pt=dt.material,rt=dt.group;if(pt.side===Jn&&ut.layers.test(ne.layers)){let hn=pt.side;pt.side=Bt,pt.needsUpdate=!0,sh(ut,te,ne,He,pt,rt),pt.side=hn,pt.needsUpdate=!0,Qe=!0}}Qe===!0&&(re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge))}y.setRenderTarget(Fe,De,Xe),y.setClearColor(H,Y),ke!==void 0&&(ne.viewport=ke),y.toneMapping=qe}function Po(w,G,te){let ne=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ge=w.length;X<ge;X++){let Ae=w[X],Fe=Ae.object,De=Ae.geometry,Xe=Ae.group,qe=Ae.material;qe.allowOverride===!0&&ne!==null&&(qe=ne),Fe.layers.test(te.layers)&&sh(Fe,G,te,De,qe,Xe)}}function sh(w,G,te,ne,X,ge){w.onBeforeRender(y,G,te,ne,X,ge),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(y,G,te,ne,w,ge),X.transparent===!0&&X.side===Jn&&X.forceSinglePass===!1?(X.side=Bt,X.needsUpdate=!0,y.renderBufferDirect(te,G,ne,X,w,ge),X.side=fi,X.needsUpdate=!0,y.renderBufferDirect(te,G,ne,X,w,ge),X.side=Jn):y.renderBufferDirect(te,G,ne,X,w,ge),w.onAfterRender(y,G,te,ne,X,ge)}function Lo(w,G,te){G.isScene!==!0&&(G=ce);let ne=j.get(w),X=p.state.lights,ge=p.state.shadowsArray,Ae=X.state.version,Fe=Q.getParameters(w,X.state,ge,G,te),De=Q.getProgramCacheKey(Fe),Xe=ne.programs;ne.environment=w.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(w.isMeshStandardMaterial?Re:we).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",ue),Xe=new Map,ne.programs=Xe);let qe=Xe.get(De);if(qe!==void 0){if(ne.currentProgram===qe&&ne.lightsStateVersion===Ae)return oh(w,Fe),qe}else Fe.uniforms=Q.getUniforms(w),w.onBeforeCompile(Fe,y),qe=Q.acquireProgram(Fe,De),Xe.set(De,qe),ne.uniforms=Fe.uniforms;let ke=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=fe.uniform),oh(w,Fe),ne.needsLights=nm(w),ne.lightsStateVersion=Ae,ne.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=qe,ne.uniformsList=null,qe}function rh(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=xr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function oh(w,G){let te=j.get(w);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function em(w,G,te,ne,X){G.isScene!==!0&&(G=ce),re.resetTextureUnits();let ge=G.fog,Ae=ne.isMeshStandardMaterial?G.environment:null,Fe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:as,De=(ne.isMeshStandardMaterial?Re:we).get(ne.envMap||Ae),Xe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,qe=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!te.morphAttributes.position,Qe=!!te.morphAttributes.normal,ct=!!te.morphAttributes.color,_t=bi;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=y.toneMapping);let dt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ut=dt!==void 0?dt.length:0,He=j.get(ne),pt=p.state.lights;if(_e===!0&&(Z===!0||w!==S)){let Kt=w===S&&ne.id===M;fe.setState(ne,w,Kt)}let rt=!1;ne.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pt.state.version||He.outputColorSpace!==Fe||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==De||ne.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==fe.numPlanes||He.numIntersection!==fe.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==qe||He.morphTargets!==ke||He.morphNormals!==Qe||He.morphColors!==ct||He.toneMapping!==_t||He.morphTargetsCount!==ut)&&(rt=!0):(rt=!0,He.__version=ne.version);let hn=He.currentProgram;rt===!0&&(hn=Lo(ne,G,X));let Us=!1,dn=!1,Sr=!1,mt=hn.getUniforms(),vn=He.uniforms;if(N.useProgram(hn.program)&&(Us=!0,dn=!0,Sr=!0),ne.id!==M&&(M=ne.id,dn=!0),Us||S!==w){N.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(E,"projectionMatrix",w.projectionMatrix),mt.setValue(E,"viewMatrix",w.matrixWorldInverse);let rn=mt.map.cameraPosition;rn!==void 0&&rn.setValue(E,J.setFromMatrixPosition(w.matrixWorld)),q.logarithmicDepthBuffer&&mt.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&mt.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,dn=!0,Sr=!0)}if(X.isSkinnedMesh){mt.setOptional(E,X,"bindMatrix"),mt.setOptional(E,X,"bindMatrixInverse");let Kt=X.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),mt.setValue(E,"boneTexture",Kt.boneTexture,re))}X.isBatchedMesh&&(mt.setOptional(E,X,"batchingTexture"),mt.setValue(E,"batchingTexture",X._matricesTexture,re),mt.setOptional(E,X,"batchingIdTexture"),mt.setValue(E,"batchingIdTexture",X._indirectTexture,re),mt.setOptional(E,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(E,"batchingColorTexture",X._colorsTexture,re));let _n=te.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&de.update(X,te,hn),(dn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,mt.setValue(E,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(vn.envMap.value=De,vn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),dn&&(mt.setValue(E,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&tm(vn,Sr),ge&&ne.fog===!0&&ae.refreshFogUniforms(vn,ge),ae.refreshMaterialUniforms(vn,ne,B,z,p.state.transmissionRenderTarget[w.id]),xr.upload(E,rh(He),vn,re)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(xr.upload(E,rh(He),vn,re),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&mt.setValue(E,"center",X.center),mt.setValue(E,"modelViewMatrix",X.modelViewMatrix),mt.setValue(E,"normalMatrix",X.normalMatrix),mt.setValue(E,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Kt=ne.uniformsGroups;for(let rn=0,$l=Kt.length;rn<$l;rn++){let $i=Kt[rn];$e.update($i,hn),$e.bind($i,hn)}}return hn}function tm(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function nm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,G,te){let ne=j.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),j.get(w.texture).__webglTexture=G,j.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let te=j.get(w);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0};let im=E.createFramebuffer();this.setRenderTarget=function(w,G=0,te=0){P=w,A=G,R=te;let ne=!0,X=null,ge=!1,Ae=!1;if(w){let De=j.get(w);if(De.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(E.FRAMEBUFFER,null),ne=!1;else if(De.__webglFramebuffer===void 0)re.setupRenderTarget(w);else if(De.__hasExternalTextures)re.rebindTextures(w,j.get(w.texture).__webglTexture,j.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&j.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ae=!0);let qe=j.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?X=qe[G][te]:X=qe[G],ge=!0):w.samples>0&&re.useMultisampledRTT(w)===!1?X=j.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[te]:X=qe,L.copy(w.viewport),O.copy(w.scissor),U=w.scissorTest}else L.copy(he).multiplyScalar(B).floor(),O.copy(ye).multiplyScalar(B).floor(),U=Be;if(te!==0&&(X=im),N.bindFramebuffer(E.FRAMEBUFFER,X)&&ne&&N.drawBuffers(w,X),N.viewport(L),N.scissor(O),N.setScissorTest(U),ge){let De=j.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,te)}else if(Ae){let De=G;for(let Xe=0;Xe<w.textures.length;Xe++){let qe=j.get(w.textures[Xe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,te,De)}}else if(w!==null&&te!==0){let De=j.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,De.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(w,G,te,ne,X,ge,Ae,Fe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){N.bindFramebuffer(E.FRAMEBUFFER,De);try{let Xe=w.textures[Fe],qe=Xe.format,ke=Xe.type;if(!q.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-ne&&te>=0&&te<=w.height-X&&(w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Fe),E.readPixels(G,te,ne,X,Ne.convert(qe),Ne.convert(ke),ge))}finally{let Xe=P!==null?j.get(P).__webglFramebuffer:null;N.bindFramebuffer(E.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,G,te,ne,X,ge,Ae,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=j.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De)if(G>=0&&G<=w.width-ne&&te>=0&&te<=w.height-X){N.bindFramebuffer(E.FRAMEBUFFER,De);let Xe=w.textures[Fe],qe=Xe.format,ke=Xe.type;if(!q.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,ge.byteLength,E.STREAM_READ),w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Fe),E.readPixels(G,te,ne,X,Ne.convert(qe),Ne.convert(ke),0);let ct=P!==null?j.get(P).__webglFramebuffer:null;N.bindFramebuffer(E.FRAMEBUFFER,ct);let _t=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await kd(E,_t,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ge),E.deleteBuffer(Qe),E.deleteSync(_t),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,te=0){let ne=Math.pow(2,-te),X=Math.floor(w.image.width*ne),ge=Math.floor(w.image.height*ne),Ae=G!==null?G.x:0,Fe=G!==null?G.y:0;re.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,te,0,0,Ae,Fe,X,ge),N.unbindTexture()};let sm=E.createFramebuffer(),rm=E.createFramebuffer();this.copyTextureToTexture=function(w,G,te=null,ne=null,X=0,ge=null){ge===null&&(X!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=X,X=0):ge=0);let Ae,Fe,De,Xe,qe,ke,Qe,ct,_t,dt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(te!==null)Ae=te.max.x-te.min.x,Fe=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,qe=te.min.y,ke=te.isBox3?te.min.z:0;else{let _n=Math.pow(2,-X);Ae=Math.floor(dt.width*_n),Fe=Math.floor(dt.height*_n),w.isDataArrayTexture?De=dt.depth:w.isData3DTexture?De=Math.floor(dt.depth*_n):De=1,Xe=0,qe=0,ke=0}ne!==null?(Qe=ne.x,ct=ne.y,_t=ne.z):(Qe=0,ct=0,_t=0);let ut=Ne.convert(G.format),He=Ne.convert(G.type),pt;G.isData3DTexture?(re.setTexture3D(G,0),pt=E.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(re.setTexture2DArray(G,0),pt=E.TEXTURE_2D_ARRAY):(re.setTexture2D(G,0),pt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,G.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,G.unpackAlignment);let rt=E.getParameter(E.UNPACK_ROW_LENGTH),hn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Us=E.getParameter(E.UNPACK_SKIP_PIXELS),dn=E.getParameter(E.UNPACK_SKIP_ROWS),Sr=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,dt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,dt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Xe),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ke);let mt=w.isDataArrayTexture||w.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let _n=j.get(w),Kt=j.get(G),rn=j.get(_n.__renderTarget),$l=j.get(Kt.__renderTarget);N.bindFramebuffer(E.READ_FRAMEBUFFER,rn.__webglFramebuffer),N.bindFramebuffer(E.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let $i=0;$i<De;$i++)mt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,j.get(w).__webglTexture,X,ke+$i),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,j.get(G).__webglTexture,ge,_t+$i)),E.blitFramebuffer(Xe,qe,Ae,Fe,Qe,ct,Ae,Fe,E.DEPTH_BUFFER_BIT,E.NEAREST);N.bindFramebuffer(E.READ_FRAMEBUFFER,null),N.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||j.has(w)){let _n=j.get(w),Kt=j.get(G);N.bindFramebuffer(E.READ_FRAMEBUFFER,sm),N.bindFramebuffer(E.DRAW_FRAMEBUFFER,rm);for(let rn=0;rn<De;rn++)mt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_n.__webglTexture,X,ke+rn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_n.__webglTexture,X),vn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Kt.__webglTexture,ge,_t+rn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Kt.__webglTexture,ge),X!==0?E.blitFramebuffer(Xe,qe,Ae,Fe,Qe,ct,Ae,Fe,E.COLOR_BUFFER_BIT,E.NEAREST):vn?E.copyTexSubImage3D(pt,ge,Qe,ct,_t+rn,Xe,qe,Ae,Fe):E.copyTexSubImage2D(pt,ge,Qe,ct,Xe,qe,Ae,Fe);N.bindFramebuffer(E.READ_FRAMEBUFFER,null),N.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(pt,ge,Qe,ct,_t,Ae,Fe,De,ut,He,dt.data):G.isCompressedArrayTexture?E.compressedTexSubImage3D(pt,ge,Qe,ct,_t,Ae,Fe,De,ut,dt.data):E.texSubImage3D(pt,ge,Qe,ct,_t,Ae,Fe,De,ut,He,dt):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ge,Qe,ct,Ae,Fe,ut,He,dt.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ge,Qe,ct,dt.width,dt.height,ut,dt.data):E.texSubImage2D(E.TEXTURE_2D,ge,Qe,ct,Ae,Fe,ut,He,dt);E.pixelStorei(E.UNPACK_ROW_LENGTH,rt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,hn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Us),E.pixelStorei(E.UNPACK_SKIP_ROWS,dn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Sr),ge===0&&G.generateMipmaps&&E.generateMipmap(pt),N.unbindTexture()},this.initRenderTarget=function(w){j.get(w).__webglFramebuffer===void 0&&re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?re.setTextureCube(w,0):w.isData3DTexture?re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?re.setTexture2DArray(w,0):re.setTexture2D(w,0),N.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,N.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function wu(n,e,t){return new Tt({uniforms:n,vertexShader:e,fragmentShader:t,transparent:!0,blending:po,depthWrite:!1,toneMapped:!1})}function vv(){let n=new xt,e=[];for(let s=0;s<15;s++)e.push((s+.5)/15,s*.618034%1,s*.414214%1);n.setAttribute("position",new nt(e,3));let t=wu({clock:{value:0},source:{value:new D},gain:{value:0}},`
  uniform float clock,gain;
  uniform vec3 source;
  varying float gleam;
  void main(){
   float t=clock*(.77+.45*position.z);
   float a=position.y*6.283185;
   float h=fract(position.x+t*.036);
   // Convection above the desk, fading out before reaching the shade.
   vec3 p=mix(vec3(.225,.038,.082),source,h);
   float r=(.17-.105*h)*(.48+.55*position.z);
   p.xz+=r*vec2(cos(a+t*.16),sin(a+t*.16));
   p.xy+=vec2(.019*sin(a*3.+t*.56),.009*cos(2.*a+t*.86));
   gleam=gain*smoothstep(0.,.22,h)*(1.-smoothstep(.74,.97,h))
           *(.55+.45*sin(t*.83+2.*a))*(.05+.12*position.z);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=2.2+1.55*position.z;
  }`,`
  varying float gleam;
  void main(){
   vec2 d=gl_PointCoord*2.-1.;
   float w=max(0.,1.-dot(d,d));
   gl_FragColor=vec4(vec3(1.,.68,.34)*gleam*w*w,1.);
  }`),i=new $r(n,t);return i.frustumCulled=!1,i}function _v(){let n=new xt,e=[];function t(s,r,o,a,l){e.push(s,o,l,r,o,l,r,a,l,s,o,l,r,a,l,s,a,l)}t(-1.418,-.442,.28,.67,-.459),t(-.402,1.32,.04,.85,-.512),n.setAttribute("position",new nt(e,3));let i=wu({travel:{value:0},gain:{value:0},tint:{value:new Ge}},`
  varying vec3 p;
  void main(){
   p=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,`
  uniform float travel,gain;
  uniform vec3 tint;
  varying vec3 p;
  void main(){
   float light;
   if(p.z>-.49){
    vec2 d=p.xy-vec2(mix(-1.24,-.44,travel),.451-.012*travel);
    vec2 core=vec2(abs(d.x)-.014,d.y)*vec2(168.,222.);
    vec2 halo=d*vec2(16.,21.);
    light=.64*exp(-dot(core,core))+.093*exp(-dot(halo,halo));
   }else{
    // Soft, slightly diverging bands of bounced light on the wood.
    float x=p.x-mix(.94,-.24,travel);
    float y=p.y-.405+.05*x;
    float gap=.061+.006*p.x;
    float bands=.5+.5*cos(6.283185*y/gap);
    light=(.005+.013*bands)*exp(-15.*x*x-40.*y*y);
   }
   gl_FragColor=vec4(tint*(gain*light),1.);
  }`);return new Je(n,i)}function bv(){let n=wu({clock:{value:0},gain:{value:0}},`
  varying vec2 st;
  void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,`
  uniform float clock,gain;
  varying vec2 st;
  void main(){
   float y=st.y, x=st.x-.5;
   float t=clock*1.35;
   float wave=y*9.8-t;
   float center=.036*sin(wave*1.7)+.087*sin(wave-.42)+.12*y*sin(4.*y-t*.32);
   float w=.026+.107*y;
   float a=(x-center)/w;
   float b=(x+.62*center-.13+.085*sin(y*6.-t)) / (w*.62);
   float ribbon=.57*exp(-a*a)+.48*exp(-b*b);
   float haze=smoothstep(.0,.14,y)*(1.-smoothstep(.19,1.,y))*(.6+.4*sin(wave+.7));
   gl_FragColor=vec4(vec3(.82,.74,.57)*gain*ribbon*haze,1.);
  }`),e=new Je(new Et(.13,.17),n);return e.position.set(.232,.203,.013),e}function Mf(n){let e=vv(),t=_v(),i=bv(),s=e.material.uniforms,r=t.material.uniforms;e.visible=t.visible=!1,n.add(e,t,i);function o(l,c,u,h,d,f=c.sky){let m=!c.steady&&!c.zoom&&d>.05&&h>.025,x=f==="noon"||f==="dawn";if(i.visible=e.visible=m,i.material.uniforms.clock.value=l,i.material.uniforms.gain.value=h*d*(x?.066:.095),t.visible=!1,!m||(s.source.value.copy(u.lampPoint),s.clock.value=l,s.gain.value=h*d*(x?.28:1),x))return;let g=Math.floor(l/22),p=(l%22-1-7*(g*.618034%1))/(4.4+.5*Math.cos(g*2.1));p<=0||p>=1||(t.visible=!0,r.travel.value=g%2?1-p:p,r.tint.value.setHex(g%2?16759432:12639743),r.gain.value=Math.sin(Math.PI*p)**2*h*d*(f==="night"?1:.42))}function a(){for(let l of[e,t,i])l.removeFromParent(),l.geometry.dispose(),l.material.dispose()}return{update:o,dispose:a}}function Sf(n,e){let t={value:0},i={value:0},s={value:-1},r={value:0},o=new Tt({uniforms:{time:t,rain:i,visitor:s,flash:r,city:{value:e.material.emissiveMap},tint:{value:e.material.emissive},light:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 st;
 uniform sampler2D city;
 uniform vec3 tint;
 uniform float time,rain,light,visitor,flash;
 float hash(vec2 p){return fract(sin(dot(p,vec2(71.3,53.7)))*7562.21);}
 // x,y: refraction offset; z: glint; w: dark wet edge
 vec4 layer(vec2 uv, vec2 grid, float seed){
  vec2 p=uv*grid;
  float col=floor(p.x);
  float h=hash(vec2(col,seed));
  float slide=time*(.27+.53*h)*(.82+.16*rain)+9.*h;
  p.y+=slide+.122*sin(6.*slide+18.*h);
  vec2 id=floor(p);
  float r=hash(id+seed);
  vec2 q=fract(p)-vec2(.21+.58*r,.17);
  q.x+=.052*sin(18.*uv.y+19.*h)+.014*sin(75.*uv.y+3.*r);
  q.y*=grid.x/grid.y;
  vec2 head=q*vec2(1.,.65);
  float w=.055+.093*h;
  float l=length(head)/w;
  float bead=1.-smoothstep(.68,1.14,l);
  float trail=(1.-smoothstep(.018,.095,abs(q.x)))*smoothstep(.04,.24,q.y)*exp(-q.y*.72);
  float shine=1.-smoothstep(.06,.59,length(head/w-vec2(.25,.48)));
  float fine=trail*(.62+.38*sin(q.y*29.+r));
  return vec4(head*bead*.17,shine+.44*fine,.5*bead+.18*trail)*smoothstep(.05,.44,r);
 }
 void main(){
  vec2 uv=st;
  vec4 drop=vec4(0.);
  float streak=0.;
  if(rain>0.){
   drop=layer(uv,vec2(21.,3.9),4.)+layer(uv,vec2(36.,7.),7.)*.72;
   vec2 s=vec2(uv.x+uv.y*.08,uv.y+time*1.65)*vec2(111.,9.);
   streak=step(.82,hash(floor(s)))*smoothstep(.42,.49,fract(s.x))*(1.-smoothstep(.51,.64,fract(s.x)))*pow(fract(s.y),3.);
  }
  vec3 c=texture2D(city,uv+drop.xy).rgb;
  float shadow=0.;
  if(visitor>=0.){
   vec2 d=uv-vec2(.626+.084*visitor,.446);
   float head=length(d*vec2(1.,.76));
   float coat=length((d+vec2(0.,.26))*vec2(1.,.45));
   shadow=(1.-smoothstep(.0,.022,min(head-.057,coat-.091)))*smoothstep(0.,.19,visitor)*(1.-smoothstep(.78,1.,visitor));
  }
  vec3 lamp=tint*light;
  vec3 back=(.038+c)*lamp+flash*vec3(.61,.75,1.);
  back*=1.-.98*shadow;
  gl_FragColor=vec4(back*(1.-drop.w)+(.53*lamp+vec3(.46,.82,1.12))*(drop.z*1.54+streak*.8)*min(1.3,rain),1.);
 }`}),a=new Je(new Et(.98,1.05),o);a.position.copy(e.position),a.position.z+=.017,n.add(a);let l=new vi(11586815,0);l.position.set(-1,.72,-.58),n.add(l);let c=0,u="clear",h=-1e4,d=-1e4;return(f,m,x,g,p,b)=>{m!==u&&(c=f+.5,u=m,h=-1e4),m==="storm"&&f>=c&&(c=f+10+Math.random()*13,f-d>5&&(h=f,d=f,b()));let v=g==="thunder"?x:f-h,y=p?0:Math.max(0,1-v/.41)**2;l.intensity=y*3.1,r.value=y,o.uniforms.light.value=e.material.emissiveIntensity,i.value=m==="storm"?1.45:m==="rain"?1:0,t.value=p?0:f,s.value=g==="apparition"&&x<4?p?.5:x/4:-1,a.visible=!!(i.value||y||s.value>=0)}}var Nl=class extends cs{constructor(){super();let e=new Nt;e.deleteAttribute("uv");let t=new yt({side:Bt}),i=new yt,s=new Fn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Jr(e,i,6),a=new wt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Je(e,_r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Je(e,_r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Je(e,_r(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Je(e,_r(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Je(e,_r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Je(e,_r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(n){return new co({color:0,emissive:16777215,emissiveIntensity:n})}var Mo=new D;function wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Mo.copy(e),Mo[i]=0,Mo.normalize();let c=.5*o/(o+a),u=1-Mo.angleTo(n)/l;return Math.sign(Mo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gi=class n extends Nt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new D,g=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=wn(x,c,"z","y",r,i),f[b+1]=1-wn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-wn(x,c,"z","y",r,i),f[b+1]=1-wn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-wn(x,c,"x","z",r,e),f[b+1]=wn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[b+0]=1-wn(x,c,"x","z",r,e),f[b+1]=1-wn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[b+0]=1-wn(x,c,"x","y",r,e),f[b+1]=1-wn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=wn(x,c,"x","y",r,e),f[b+1]=1-wn(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Tf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=wf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=wf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function wf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ut(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var jn=[-Math.PI/2,0,0],bt=[Math.PI/2,0,0],kt=Math.PI*2,qt=(n,e,t)=>new D(n,e,t);function Tu(n,e,t,i){let s=new xt;return s.setAttribute("position",new nt(n,3)),s.setIndex(e),s.setAttribute("uv",new nt(t||new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),i&&(s.userData.tones=i),s}function Mt(n,e=5,t=!1,i=0){let s=[],r=[],o=[],a=4*(e+1)+i*2;if(n.forEach(([l,c,u,h,d=1],f)=>{let m=Math.min(u,l/2-.001,c/2-.001);for(let x=0;x<4;x++){let g=(l/2-m)*(x===0||x===3?1:-1),p=(c/2-m)*(x<2?1:-1);for(let b=0;b<=e;b++){let v=(x+b/e)*kt/4;s.push(g+m*Math.cos(v),p+m*Math.sin(v),h),o.push(d)}if(x%2===0)for(let b=1;b<=i;b++)s.push(g*(1-2*b/(i+1)),(1-x)*c/2,h),o.push(d)}if(f)for(let x=0;x<a;++x){let g=(f-1)*a+x,p=(f-1)*a+(x+1)%a;r.push(g,p,g+a,g+a,p,p+a)}}),t&&i){let l=(n.length-1)*a;for(let c=0;c<a/2-1;c++){let u=l+c,h=l+a-1-c;r.push(u,u+1,h,h,u+1,h-1)}}else if(t){let l=(n.length-1)*a,c=s.length/3;s.push(0,0,n.at(-1)[3]),o.push(n.at(-1)[4]??1);for(let u=0;u<a;u++)r.push(l+u,l+(u+1)%a,c)}return Tu(s,r,null,o)}function kn(n,e,t=!1){if(typeof document>"u")return{};let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return{};t&&(s.fillStyle="#ffffff",s.fillRect(0,0,n,e));let r=new gi(i);return r.colorSpace=Ft,r.anisotropy=4,{ctx:s,map:r}}function Mv(){let n=new Uint8Array(65536),e=127;for(let i=0;i<n.length;i+=4)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=n[i+1]=n[i+2]=234+Math.floor(22*e/4294967296),n[i+3]=255;let t=new Bi(n,128,128);return t.wrapS=t.wrapT=os,t.generateMipmaps=!0,t.minFilter=$n,t.magFilter=Ot,t.needsUpdate=!0,t}var Wi=class{constructor(){this.group=new on,this.group.name="MAGIUS / Desk hardware",this.batches=new Map,this.mesh={},this.ink=kn(2048,1024),this.labelID=0;let e=Mv(),t=kn(768,320);if(t.ctx){let i=t.ctx;i.fillStyle="#efe6d9",i.fillRect(0,0,768,320);let s=42731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<3700;o++){let a=r()*329-4,l=r()*920-230;i.strokeStyle=r()<.52?"rgba(75,30,9,.16)":"rgba(255,251,242,.23)",i.beginPath(),i.lineWidth=.21+r()*.95;let c=r()*390;for(let u=0;u<c;u+=6)i.lineTo(l+u,a+Math.sin((l+u)*.021+a*.08)*1.6+Math.cos(u*.05)*.44);i.stroke()}t.map.wrapS=t.map.wrapT=os,t.map.anisotropy=4}this.finish={veneerBody:{roughness:.425,map:t.map||null,bumpMap:t.map||null,bumpScale:17e-5},resin:{roughness:.52,map:e,bumpMap:e,bumpScale:12e-5},rubber:{roughness:.78},steel:{roughness:.32,metalness:.65},gold:{roughness:.24,metalness:.84,emissive:3283200,emissiveIntensity:.35},enamel:{roughness:.24,metalness:.24},bulb:{roughness:.3,emissive:16766369},jade:{roughness:.14,metalness:.1,emissive:1483363},pilot:{roughness:.22,emissive:16734224,emissiveIntensity:1.6},ink:{roughness:.64,map:this.ink.map,transparent:!0,depthWrite:!1}}}put(e,t,i,s=0,r=0,o=0,a){this.capture&&(t=this.capture),a&&(a.isQuaternion?e.applyQuaternion(a):e.applyMatrix4(new tt().makeRotationFromEuler(new ln(...a)))),e.translate(s,r,o);let{position:l,uv:c}=e.attributes;if(e.index||e.setIndex(Array.from({length:l.count},(f,m)=>m)),t==="veneerBody")for(let f=0;f<l.count;f++)c.setXY(f,(l.getX(f)+.9*l.getZ(f))/640,(l.getY(f)-.6*l.getZ(f))/224);if(t==="resin")for(let f=0;f<l.count;f++){let m=l.getZ(f);c.setXY(f,(l.getX(f)+m*.71)/64,(l.getY(f)-m*.83)/64)}let u=new Ge(i),h=new Ut(new Float32Array(l.count*3),3),d=e.userData.tones;for(let f=0;f<l.count;f++){let m=d?.[f]??1;h.setXYZ(f,u.r*m,u.g*m,u.b*m)}e.setAttribute("color",h),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(e)}box(e,t,i,s,r,o,a,l,c=0,u){let h=c?new Gi(o,a,l,c>=6?3:1,c):new Nt(o,a,l);this.put(h,e,t,i,s,r,u)}turn(e,t,i,s,r,o,a,l=32){let c=new Nn(o.map(([u,h])=>new pe(u,h)),l);this.put(c,e,t,i,s,r,a)}tube(e,t,i,s,r=42,o=8){let a=new Yn(s.map(l=>qt(...l)));this.put(new xi(a,r,i,o),e,t)}mark(e,t,i,s,r,o,a,l,c=700){let u=this.ink.ctx;if(!u)return;let h=this.labelID++,d=h%8*256,f=Math.floor(h/8)*64;if(f>=1024)throw new RangeError("Panel label atlas full");u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.font=c+" 47px Arial, sans-serif";let m=Math.min(244,u.measureText(e).width+3);u.fillText(e,d+128,f+34,m);let x=new Et(o,a),g=x.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,(d+128+(g.getX(p)-.5)*m)/2048,1-(f+4+56*(1-g.getY(p)))/1024);this.put(x,"ink",t,i,s,r,l)}bake(){for(let[e,t]of this.batches){let i=Tf(t);i.scale(.001,.001,.001);let s=new yt({vertexColors:!0,...this.finish[e]});s.name="Hardware / "+e;let r=new Je(i,s);r.name=e,r.receiveShadow=!["bulb","pilot"].includes(e),r.castShadow=!["ink","bulb","pilot","jade"].includes(e),this.group.add(r),this.mesh[e]=r;for(let o of t)o.dispose()}this.mesh.veneerBody||this.finish.veneerBody.map?.dispose(),this.batches.clear()}};var Ss=2630693,Ef=n=>(e,t,i)=>qt(e,t,i).multiplyScalar(.001).applyMatrix4(n).multiplyScalar(1e3).toArray();function Af(n,e){let t=e==="tv",i=e==="desktop",s=t?-408:i?-372:-371,r=t?158:211,o=t?113:58;for(let a of[r,-110])n.box("steel",6052435,a,o,s,38,32,5,2),n.turn("steel",9209469,a,o,s,[[12,1],[12,6],[9,7],[0,7]],jn,16),n.turn("rubber",Ss,a,o,s,[[9,6],[9,20],[6,22],[5,31],[0,31]],jn,16);return i&&n.tube("rubber",Ss,4,[[46,197,-357],[46,197,-393],[35,176,-420],[19,86,-420],[15,66,-403],[15,66,-369]]),{x:r,y:o,back:s}}function Cf(n,e,t,i,s,r){let o=Ef(e),a=Ef(t),{x:l,y:c,back:u}=n.sockets,[h,d,f]=i,m=n.staged?-1:1,x=n.staged?48:-43,g=n.staged?156:136;if(s&&!r){let y=o(l+4,c,u-55);n.box("resin",3157545,...y,115,79,36,4,[0,.435,0]),n.tube("rubber",Ss,3.5,[o(l,c,u-30),o(l,c,u-39)])}let p=[];for(let y=0;y<=272;++y){let C=y/272,A=17*kt*C,R=(r?0:6.7)*Math.min(1,16*C,16*(1-C));p.push([x+m*136*C,3+R*(1+Math.sin(A)),g+R*Math.cos(A)])}n.tube("rubber",Ss,2.85,[a(h,d,f-14),a(h,d,f-24),[x-m*51,5,g-1],[x-m*16,3.3,g],p[0]],24),n.tube("rubber",Ss,2.85,p,306,7);let b=n.staged?[[-107,3.2,147],[-106,3.2,129],[-63,3.2,100]]:[[183,3.2,127],[272,3.2,112]];n.tube("rubber",Ss,2.85,[p.at(-1),...b,o(319,3.2,85),o(333,3.2,35),o(334,3.2,-85),o(331,3.2,-256),o(325,3.6,-330),o(318,7,-353),...s&&!r?[o(l+76,c*.44,u-72),o(l+34,c-5,u-95),o(l+18,c,u-72)]:[o(l+69,c*.44,u-46),o(l+18,c-5,u-62),o(l,c,u-47),o(l,c,u-29)]],100);let v=n.staged?[[-486,13,-349],[-471,4.3,-365],[-455,4.3,-385],[-443,8,-423],[-431,38,-471],[-431,40,-490],[-431,33,-506],[-431,7,-507],[-431,-125,-507]]:[[-83,11,-516],[-84,5,-536],[-88,5,-553],[-114,4.2,-617]];n.tube("rubber",Ss,3.9,[o(-110,c,u-29),o(-110,c,u-46),o(-84,c*.65,u-75),...v],64)}var Yt=2302758,zn=921617,At=4605765,yn=12236200,Qn=15458500,Sv=16760896;function Cu(n,e,t,i,s,r,o,a=!1){let l=s*.75,c=s*.071,u=(m,x,g=1)=>[s+m*2,l+m*2,c+m*.57,x,g];a||(n.put(Mt([u(19,3,.24),u(19,29,.55),u(18,35,.83),u(16,38),u(14,39),u(10,39),u(8,38.5),u(7.5,37,.68),u(7.5,26,.46)],10),"resin",r,t,i),n.put(Mt([u(11.5,38.9),u(11,39.4),u(9.8,39.4),u(9.3,38.8)],10),"steel",o,t,i)),n.put(Mt([u(8,36,.5),u(7,37.5),u(6,37.4),u(0,34,.75),u(-1.3,32,.48),u(-1.3,17,.2)],10),"enamel",Yt,t,i),n.box("rubber",zn,t,i,10,s+15,l+15,10,4);let h=new Et(s,l,88,66),d=h.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m),g=d.getY(m),p=Math.max(0,Math.abs(x)-s/2+c),b=Math.max(0,Math.abs(g)-l/2+c),v=Math.hypot(p,b)/c,y=v?v*c/Math.max(p,b):1,C=Math.max(0,(v-.72)/(y-.72)),A=v?(y-1)*C**1.5/v:0,R=x-Math.sign(x)*A*p,P=g-Math.sign(g)*A*b,M=-10*(R/(s/2))**2-8*(P/(l/2))**2;d.setXYZ(m,R*.001,P*.001,M*.001)}h.computeVertexNormals(),h.computeBoundingBox();let f=new Je(h,e);return f.name="CRT / Phosphor",f.position.set(t*.001,i*.001,.04),f.userData.size={width:s/1e3,height:l/1e3},n.group.add(f),f}function wv(n,e,t,i,s){let r=s/628,o=new lr;o.moveTo(-248,152),o.lineTo(248,152),o.bezierCurveTo(248,113,231,110,193,95),o.bezierCurveTo(145,7,69,-56,0,-55),o.bezierCurveTo(-69,-56,-145,7,-193,95),o.bezierCurveTo(-231,110,-248,113,-248,152);for(let h of[-1,1])for(let[d,f,m,x,g,p,b,v,y,C,A,R]of[[79,122,161,119,170,114,154,96,142,83,125,97],[66,100,89,49,103,27,116,44,131,62,97,77],[49,85,49,21,58,-4,71,5,87,16,65,50]]){let P=new hs;P.moveTo(h*d,f),P.bezierCurveTo(h*m,x,h*g,p,h*b,v),P.bezierCurveTo(h*y,C,h*A,R,h*d,f),o.holes.push(P)}let a=new oo(o,{depth:16,bevelEnabled:!0,bevelSize:3,bevelThickness:3.5,bevelSegments:3,curveSegments:9}),l=n.staged?"medal":"gold";n.staged&&(n.finish.medal={roughness:.43,metalness:.66});let c=n.staged?9537394:Sv;n.put(a.scale(r,r,n.staged?r*1.6:r),l,c,e,t,i);let u=i+(n.staged?27:16)*r;n.turn(l,c,e,t,u,[[0,-314],[48,-314],[49,-311],[49,-297],[19,-278],[19,-260],[47,-236],[47,-223],[36,-54],[38,-51],[12,285],[9,304],[5,312],[0,314]].map(([h,d])=>[h*r,d*r]));for(let h=0;h<10;h++){let d=h*kt/10;n.tube(l,n.staged?c:4796943,3.7*r,[-220,-57].map(f=>{let m=r*(36+(-f-54)*.065);return[e+Math.sin(d)*m,t+f*r,u+Math.cos(d)*m]}),2,5)}}function If(n,e,t,i,s=.4){n.turn("steel",At,e,t,i,[[3.5,-.5],[3.4,.4],[2.4,1],[0,1]],bt,12),n.box("rubber",zn,e,t,i+1.15,4.3,.75,.4,0,[0,0,s])}function Ru(n,e,t,i){for(let s of[-e,e])for(let r of[t,-46])n.box("rubber",Yt,s,i/2,r,51,i,47,3)}function Iu(n,e,t,i,s,r,o=6){for(let a=0;a<s;a++)n.box("rubber",Yt,e+o*(a-(s-1)/2),t,i,o*.53,.6,r)}function Tv(n,e,t,i,s,r,o=4.35){let a=s*o+7,l=r*o+7;n.box("rubber",zn,e,t,i-1,a+3,l+3,2.5,1),n.box("resin",At,e,t,i,a,l,2,.9);let c=new Nn([[1.73,1.01],[1.4,1.29],[1.15,1.07],[0,1.07]].map(h=>new pe(...h)),8);c.rotateX(Math.PI/2);let u=Array.from({length:36},(h,d)=>[1.1,.66,.08,.025][d%4]);for(let h=0;h<r;h++)for(let d=0;d<s;d++){let f=c.clone();f.userData.tones=u,n.put(f,"rubber",At,e+(d-(s-1)/2)*o,t+(h-(r-1)/2)*o,i)}c.dispose()}function Eu(n,e,t,i,s,r,o=!1){let a=o?20:13;n.turn("steel",yn,e,t,i,[[s+3,0],[s+3,1],[s+2,2],[s,2],[s,0]],bt),n.staged&&(n.capture=o?"size":e===232?"font":"phosphor",n.finish[n.capture]={roughness:.33,metalness:.36},r=0),n.turn("resin",Yt,e,t,i,[[s-1,0],[s,4],[s,a-2],[s-1.5,a],[0,a]],bt,48);let l=o?48:24;for(let c=0;c<l;++c){let u=kt*c/l;n.box("resin",At,e+Math.sin(u)*s,t+Math.cos(u)*s,i+a/2+1,1.08,.95,a-6,0,[0,0,-u])}n.turn("steel",o?yn:8750719,e,t,i+a,[[s*.83,0],[s*.79,1.5],[s*.68,1.85],[0,1.85]],bt,40),o&&n.turn("steel",At,e,t,i+a,[[s*.63,1.8],[s*.62,2.5],[s*.6,2.8],[0,2.8]],bt),n.box("resin",o?15972180:Qn,e+Math.sin(r)*s*.59,t+Math.cos(r)*s*.59,i+a+2.7,2.25,s*.62,.95,.35,[0,0,-r]),n.capture=null;for(let c=0;c<12;++c){let u=(c-5.5)*(o?kt/12:.41),h=s+5.6;n.box("steel",yn,e+Math.sin(u)*h,t+Math.cos(u)*h,i+.34,c%3?.65:1.3,3,.55,0,[0,0,-u]),o&&n.mark(""+(c+1),Qn,e+Math.sin(u)*(s+11),t+Math.cos(u)*(s+11),i+.48,c<9?3.5:6,7)}}function Rf(n,e,t){Ru(n,223,-286,21),n.box("rubber",Yt,0,24,-152,540,17,303,6),n.box("resin",At,0,249,-208,589,428,329,34),n.box("resin",Yt,0,246,-366,436,339,84,31),n.box("rubber",Yt,0,250,-95,617,452,49,18),n.box(n.staged?"veneerBody":"resin",e,0,250,-33,624,460,92,17);for(let i of[-157,157])Iu(n,i,463,-221,36,104);n.put(Mt([[610,446,18,9],[610,446,18,21],[607,443,17,26],[603,439,16,28],[599,435,14,28],[596,432,12,24],[596,432,12,11,.5]]),n.staged?"veneerBody":"resin",e,0,250),n.put(Mt([[602,438,14,27.8],[601,437,13,28.5],[599,435,13,27.8]]),"steel",yn,0,250),n.box("resin",Yt,252,250,20,84,422,18,5),n.put(Mt([[87,425,5,13],[87,425,5,30],[86,424,5,31],[83,421,4,31],[82,420,4,29]]),"steel",9603445,252,250),wv(n,252,419,29.5,59),n.mark("M A G I U S",12827556,252,378,29.55,60,12),n.box("steel",yn,252,367,29.4,66,.8,.6),Eu(n,252,321,29,24.5,-Math.PI/4,!0),n.mark("SIZE",Qn,252,276,29.5,35,7),Eu(n,232,247,29,11.6,-.61),Eu(n,272,247,29,11.6,.45),n.mark("FONT",yn,232,223,29.5,16,7),n.mark("TINT",yn,272,223,29.5,20,7),Tv(n,252,155,30.5,15,25),n.box("rubber",zn,237,64,30,35,22,4,1.5),n.box("resin",9911081,237,65,34,31,17,9,1,[-.16,0,0]),n.mark("POWER",Qn,237,65,39,23,6.7,[-.16,0,0]),n.turn("pilot",14496275,263,65,29,[[3.2,0],[3,2],[0,3]],bt,16),n.turn("steel",yn,280,65,29,[[7,0],[7,3],[5,4],[4,3],[4,0]],bt,18),n.turn("rubber",zn,280,65,29,[[4,.2],[0,.2]],bt,18),n.box("steel",At,-224,51,15.5,111,15,6,1.5),n.mark("S T E R E O    /    CT-84",Qn,-224,51,18.8,94,8);for(let i of[-283,191])If(n,i,452,13);return Cu(n,t,-46,260,454,At,yn)}function Au(n,e,t,i,s,r,o){let c=t+6,u=s-19;n.box("rubber",zn,e,t,i-2,s,r,4,1),n.put(Mt([[s,r,2,i-1],[s,r,2,i+5],[s-3,r-3,1,i+7],[s-6,r-6,1,i+7],[s-7,r-7,1,i+5,.57]]),"resin",3158062,e,t);let h=r/2-3;n.box("resin",1907996,e,t+(h+12)/2,i+2,s-6,h-12,7,.6),n.box("resin",1907996,e,t-h/2,i+2,s-6,h,7,.6);for(let x of[-1,1])n.box("resin",1907996,e+x*(s/2-6),c,i+2,6,12,7);n.put(Mt([[u,12,2,i],[u,12,2,i+5],[u-2,11,1,i+6],[u-5,6,1,i+3,.6],[u-5,6,1,i,.2]],3),"resin",4736834,e,c),n.box("rubber",328709,e,c,i+.4,u-3,7,1),n.box("resin",3158062,e-5,c+7,i+6,32,5,4,1),n.box("rubber",zn,e-5,c-7,i+6,32,5,3,1);let d=o==="A"?0:-Math.PI/2,f=e+16,m=t-10;n.turn("resin",3158062,f,m,i+5,[[10,0],[10,6],[9,7],[0,7]],bt,20),n.box("resin",4473920,f-Math.sin(d)*11,m+Math.cos(d)*11,i+14,11,37,8,2,[0,0,d]);for(let x=0;x<4;x++){let g=15+3*x;n.box("resin",6841950,f-Math.sin(d)*g,m+Math.cos(d)*g,i+18,8,1,1,0,[0,0,d])}n.mark(o+":",yn,e-s/2+17,t-r*.28,i+6,10,8),n.box("rubber",zn,e+s/2-21,t-r*.28,i+6,20,8,2,1),n.box(o==="A"?"pilot":"enamel",12461078,e+s/2-21,t-r*.28,i+7,15,4,2,.8)}function Ev(n,e,t){Ru(n,242,-305,19),n.box("resin",e,0,204,-194,595,378,354,23),n.box("rubber",At,0,204,-25,602,382,28,12),n.box("resin",e,0,204,-6,606,386,36,13),n.put(Mt([[606,386,16,-4],[606,386,16,53],[602,382,14,60],[597,377,12,62],[585,365,10,62],[581,361,8,58],[576,356,7,13,.4]]),"resin",e,0,204),n.put(Mt([[590,370,11,62],[588,368,10,63],[586,366,10,62]]),"rubber",At,0,204),n.box("resin",At,0,204,12,564,335,11,4),n.box("resin",e,178,205,24,201,309,22,5),n.box("rubber",Yt,178,252,36,187,157,6,2),Au(n,178,290,40,179,69,"A"),Au(n,178,214,40,179,69,"B"),n.box("rubber",At,119,111,37,44,92,8,2),n.turn("steel",yn,119,135,41,[[11,0],[11,4],[9,6],[0,6]],bt,24),n.box("rubber",zn,119,135,47,3,13,1),n.box("rubber",zn,119,91,43,26,34,5,2),n.box("resin",10106145,119,91,47,20,28,8,2,[-.19,0,0]),n.mark("I",Qn,119,97,50.3,2,8,[-.19,0,0]),n.mark("O",Qn,119,84,52.8,7,8,[-.19,0,0]),n.box("resin",Yt,207,146,36,106,21,3,1),n.mark("P O R T A B L E   /   08",Qn,207,146,38,89,11);for(let i=0;i<6;i++)n.box("rubber",At,208,122-i*6,35,102,2.4,2);n.turn("pilot",14239267,160,74,35,[[3,0],[3,1],[0,2]],bt,12),n.mark("POWER",At,186,74,35.6,32,8);for(let i of[-262,264])for(let s of[45,361])If(n,i,s,17.6);for(let i of[-241,241])n.box("steel",At,i,23,61,43,12,9,2),n.box("steel",yn,i,23,66,34,9,6,2);n.box("resin",e,0,392,-49,590,10,112,4);for(let i of[-190,190])Iu(n,i,393,-207,24,128);n.box("rubber",At,0,392,-177,183,8,64,4),n.box("resin",Yt,0,404,-177,155,17,29,6);for(let i of[-73,73])n.box("steel",yn,i,398,-177,21,17,38,4);return Cu(n,t,-109,206,321,5855568,Yt)}function Av(n,e,t){Ru(n,244,-322,14),n.box("resin",e,0,66,-172,584,108,400,5),n.box("rubber",At,0,66,28,581,105,6,2),n.box("resin",e,0,66,37,584,108,15,4),n.put(Mt([[580,104,4,42],[580,104,4,47],[577,101,3,49],[563,88,2,49],[560,86,2,44,.53]]),"resin",e,0,66),n.box("rubber",zn,99,66,45,362,87,3,1);for(let[s,r]of[[10,"A"],[188,"B"]])Au(n,s,66,47,175,81,r);n.box("rubber",4210489,-181,66,45,187,78,2,1);for(let s=0;s<26;s++)n.box("resin",e,-272+s*7.26,66,48,3.8,79,6);n.box("resin",e,-251,82,52,49,32,3,1),n.box("steel",4670524,-251,82,54,43,26,2,1),n.mark("16   /   XT",Qn,-251,82,55.3,34,10);for(let s of[-151,188])n.box("rubber",Yt,s,125,-153,62,10,294,2),n.box("resin",e,s,133,-153,70,12,304,3);n.box("resin",e,20,321,-183,516,351,358,16),n.box("rubber",6512469,24,321,-106,529,362,12,6),n.box("resin",e,24,321,-45,532,366,114,7);for(let s of[-115,155])Iu(n,s,496.5,-233,32,112);n.put(Mt([[532,366,7,4],[532,366,7,51],[530,364,6,55],[525,359,5,57],[516,350,4,57],[514,348,3,54,.68],[514,348,3,8,.35]]),"resin",e,24,321),n.box("resin",e,24,321,12,517,350,8,3),n.put(Mt([[461,343,9,15],[461,343,9,53],[460,342,8,56],[458,340,7,57],[450,332,6,57],[447,329,6,56],[444,326,5,50,.62]]),"resin",4407096,0,320),n.put(Mt([[451,333,6,55],[446,328,5,55],[439,322,7,54],[411,310,25,38,.68],[407,307,27,36,.42]]),"resin",8486e3,0,320);let i=255;n.box("resin",e,i,321,30,50,348,30,2),n.box("steel",At,i,469,45,43,19,4,1),n.box("enamel",Yt,i,469,47,39,15,1);for(let s=0;s<3;s++)n.box("resin",[12534834,14651937,4560029][s],i+9-s*6,469,48,4,10,1);for(let s=0;s<3;s++){let r=206+54*s,o=[.12,-.55,.7][s];n.turn("resin",6117711,i,r,44,[[16,0],[16,2],[15,4],[13,4],[11,2],[0,2]],bt),n.turn("resin",Yt,i,r,46,[[10,0],[11,12],[9,14],[0,14]],bt);for(let a=0;a<16;a++){let l=kt*a/16;n.box("resin",At,i+10.7*Math.sin(l),r+10.7*Math.cos(l),52,1.4,1.3,10,0,[0,0,-l])}n.box("resin",Qn,i+5*Math.sin(o),r+5*Math.cos(o),60,1.6,7,1,0,[0,0,-o]),n.mark(["V HOLD","BRIGHT","CONTR"][s],At,i,r-22,45.3,30,6)}return n.turn("rubber",Yt,i,168,45,[[5,0],[5,4],[0,4]],bt,16),n.turn("pilot",13971220,i,168,49,[[3,0],[3,1],[0,2]],bt,16),Cu(n,t,0,320,394,6315605,At,!0)}function Pf(n,e,t,i){let r=({tv:Rf,portable:Ev,desktop:Av}[e]??Rf)(n,t,i);return n.sockets=Af(n,e),r}function Lf(n,e,t){let o=[e,0,0],a=[e-Math.PI/2,0,0],l=(d,f,m,x,g,p,b=0,v="resin")=>n.box(v,p,d,t(f)+b+g/2,f,m,g,x,1,o),c=(d,f,m,x,g,p,b)=>n.mark(d,p,f,t(m)+b,m,x,g,a),u=(d,f,m,x,g,p="resin")=>n.turn(p,x,d,t(f)+g,f,[[0,0],[m,0],[m,.75],[0,.75]],o,24),h=175;l(h,292,133,128,2,1382683),l(h,282,129,100,3,3355704,2),l(h,281,118,81,1,7560005,5,"steel"),l(h,281,114,78,1.2,2105119,6),l(h,278,102,64,1,16046744,7.2),l(h,279,78,25,1,1382683,8.2),l(h,279,25,13,1,7159850,9.3);for(let d of[-1,1]){let f=h+d*24;u(f,279,12,7687985,9.3),u(f,279,9,13878946,10.2),u(f,279,5,1382683,11);for(let m=0;m<6;m++)u(f+6*Math.cos(m*kt/6),279+6*Math.sin(m*kt/6),1.45,2105377,11);for(let m of[250,305])u(h+d*46,m,1.7,1382683,8.3,"steel")}c("A     /     NIGHT   REGISTER            60",h,257,83,8,1382683,8.7);for(let d=0;d<4;d++)l(h,294+d*4,101,4,.45,[8333095,15493684,14329911,3372416][d],8.24);for(let d=0;d<6;d++){let f=122+21*d;l(f,344,19,19,6,d===1?9802113:d===5?11813671:4803146,2),c(["■","▶","◀◀","▶▶","Ⅱ","●"][d],f,344,9,7,d===1?1382683:16046744,8.35)}n.finish.tapeLed={emissive:16730890,emissiveIntensity:.1},l(228,323,11,4,2,11150347,5,"tapeLed"),c("DATA   /   LOAD",156,324,58,6,15389600,5.45);for(let d=0;d<34;d++)l(-134+d*6,232,3,15,1,1316116);c("M84    /    HOME  COMPUTER",-192,232,102,9,14914625,1.2)}var tn=19.05,So=26,wo=300,Pu=2631720,Cv=2368294,Ve=(n,e,t=1,i="mod",s=1)=>({code:n,legend:e,w:t,style:i,h:s}),Lu=n=>Array.from(n,e=>Ve("Key"+e,e,1,"light")),Du=n=>Ve("F"+n,"F"+n,1,Math.floor((n-1)/4)%2?"mod":"light"),ei=(n,e,t=1)=>Ve("Numpad"+n,n+`
`+e,t,"light");function Rv(n,e){let t=[],i=[],s=-(n?21.9:22.8)*tn/2,r=n?2.5:0,o=wo+(e?20:0)-(n?1.94:1.35)*tn,a=(d,f,m)=>{for(let x of m){if(typeof x=="number"){d+=x;continue}t.push({...x,row:f,x:s+(d+x.w/2)*tn,z:o+(f+(x.h-1)/2)*tn}),d+=x.w}},l=[];function c(d,f,m,x){i.push({x:s+(d+m/2)*tn,z:o+(f+(x-1)/2)*tn,w:m*tn+4,d:x*tn+4})}c(r,0,15,5);let u="!@#$%^&*()";a(r,0,[n?Ve("Escape","Esc",1,"accent"):Ve("Backquote","~\n`",1,"light"),...Array.from("1234567890",(d,f)=>Ve("Digit"+d,u[f]+`
`+d,1,"light")),Ve("Minus",`_
-`,1,"light"),Ve("Equal",`+
=`,1,"light"),Ve("Backspace","← Backspace",2)]),a(r,1,[Ve("Tab","Tab",1.5),...Lu("QWERTYUIOP"),Ve("BracketLeft",`{
[`,1,"light"),Ve("BracketRight",`}
]`,1,"light"),Ve("Backslash",`|
\\`,1.5,"light")]),a(r,2,[n?Ve("ControlLeft","Ctrl",1.75):Ve("CapsLock","Caps Lock",1.75),...Lu("ASDFGHJKL"),Ve("Semicolon",`:
;`,1,"light"),Ve("Quote",`"
'`,1,"light"),Ve("Enter","Enter ↵",2.25,n?"accent":"mod")]),a(r,3,[Ve("ShiftLeft","⇧ Shift",2.25),...Lu("ZXCVBNM"),Ve("Comma",`<
,`,1,"light"),Ve("Period",`>
.`,1,"light"),Ve("Slash",`?
/`,1,"light"),Ve("ShiftRight","Shift ⇧",2.75)]),a(r,4,n?[1.5,Ve("AltLeft","Alt",1.75),Ve("Space","",8.5,"light"),Ve("CapsLock","Caps Lock",1.75)]:[Ve("ControlLeft","Ctrl",1.5),1.5,Ve("AltLeft","Alt",1.5),Ve("Space","",6,"light"),Ve("AltRight","Alt",1.5),1.5,Ve("ControlRight","Ctrl",1.5)]);for(let d of n?[0,13.5]:[1.5,12])l.push({x:s+(r+d+.75)*tn,z:o+4*tn});if(n){c(0,0,2,5);for(let d=0;d<5;d++)a(0,d,[Du(d*2+1),Du(d*2+2)])}else{c(0,-1.42,1,1),a(0,-1.42,[Ve("Escape","Esc",1,"accent")]);for(let m=0;m<3;m++){let x=2+m*4.5;c(x,-1.42,4,1),a(x,-1.42,Array.from({length:4},(g,p)=>Du(m*4+p+1)))}c(15.4,-1.42,3,1),a(15.4,-1.42,[Ve("PrintScreen",`Print
Scrn`),Ve("ScrollLock",`Scroll
Lock`),Ve("Pause","Pause")]),c(15.4,0,3,2),a(15.4,0,[Ve("Insert","Ins"),Ve("Home","Home"),Ve("PageUp",`Page
Up`)]),a(15.4,1,[Ve("Delete","Del"),Ve("End","End"),Ve("PageDown",`Page
Dn`)]),c(15.4+1,3,1,1),c(15.4,4,3,1),a(15.4+1,3,[Ve("ArrowUp","↑",1,"light")]),a(15.4,4,[Ve("ArrowLeft","←",1,"light"),Ve("ArrowDown","↓",1,"light"),Ve("ArrowRight","→",1,"light")])}let h=n?17.9:18.8;return c(h,0,4,5),a(h,0,[Ve("NumLock",`Num
Lock`),Ve("NumpadDivide","/"),Ve("NumpadMultiply","*"),Ve("NumpadSubtract","−")]),a(h,1,[ei(7,"Home"),ei(8,"↑"),ei(9,"PgUp"),Ve("NumpadAdd","+",1,"mod",2)]),a(h,2,[ei(4,"←"),ei(5,""),ei(6,"→")]),a(h,3,[ei(1,"End"),ei(2,"↓"),ei(3,"PgDn"),Ve("NumpadEnter","Enter",1,"mod",2)]),a(h,4,[ei(0,"Ins",2),Ve("NumpadDecimal",`.
Del`,1,"light")]),{keys:t,wells:i,plugs:l,rear:o}}function Iv(n,e,t){let i=t%16*128+64,s=Math.floor(t/16)*128+64;if(n){n.save();let r=n.createRadialGradient(i-9,s-11,4,i,s,81);r.addColorStop(0,"#fffefa"),r.addColorStop(.74,"#f6f2e9"),r.addColorStop(1,"#cfc9bd"),n.fillStyle=r,n.fillRect(i-64,s-64,128,128);for(let a=0;a<410;a++){let l=(a*83+t*41)%127,c=Math.imul(a+1,3319+t*17)%1237*.103;n.fillStyle=a%3?"#3e2e1320":"#fff4d940",n.fillRect(i-64+l,s-64+c,1.35,1.35)}n.fillStyle="#222124",n.translate(i,s),n.scale(1/e.w,1/e.h),n.textAlign="center",n.textBaseline="middle";let o=e.legend.split(`
`);o.forEach((a,l)=>{let c=o.length===2?40:a.length===1?62:a.length===2?50:40;n.font="bold "+c+"px Arial, sans-serif",n.fillText(a,0,3+(l-(o.length-1)/2)*46,e.w*103)}),n.restore()}return(r,o,a)=>{let{position:l,uv:c}=r.attributes;for(let u=0;u<l.count;u++){let h=Rl.clamp(l.getX(u)/o,-.5,.5),d=Rl.clamp(l.getY(u)/a,-.5,.5);c.setXY(u,(i+h*122)/2048,1-(s-d*122)/1024)}}}function Df(n,e,t){let i=e==="cassette",s=i||e==="F",r=i?.164:s?.115:.084,o=i?510:t?556:s?451:471,a=i?178:t?214:s?165:188,l=z=>So+(wo-z)*r,c=i?3750459:t?13289142:s?12038039:14539211,h={mod:s?11906718:12039337,light:s?15787982:15657696,accent:s?11781060:12108489},{keys:d,wells:f,plugs:m,rear:x}=Rv(s,t);if(i){d.splice(66),f.pop();for(let z of[...d,...f,...m])z.x-=30;Object.assign(h,{light:11710103,mod:9012601,accent:15561524})}let g=Mt([[o-14,a-14,8,0,.4],[o-5,a-5,9,4,.75],[o-3,a-3,9,7,.5],[o,a,10,9,.8],[o,a,10,So-4],[o-3,a-3,9,So-1],[o-9,a-9,8,So],[o-14,a-14,6,So]],6,!0),p=g.attributes.position;for(let z=0;z<p.count;z++)p.getZ(z)>10&&p.setZ(z,p.getZ(z)+p.getY(z)*r);g.computeVertexNormals(),n.put(g,"resin",c,0,0,wo,jn);let b=Math.atan(r);for(let z of f){let B=z.w,ie=z.d/Math.cos(b);n.box("rubber",Pu,z.x,l(z.z),z.z,B,2.2,ie,.8,[b,0,0]),z.d>=2*tn&&n.put(Mt([[B+3,ie+3,4,0],[B+2.5,ie+2.5,3.5,1.8],[B+1,ie+1,3,2.2],[B-1,ie-1,2.5,2.2,.78],[B-2,ie-2,2,1,.32]],3),"resin",c,z.x,l(z.z),z.z,[b-Math.PI/2,0,0])}for(let z of m)n.box("resin",c,z.x,l(z.z)+1.1,z.z,tn*1.43,3.3,tn,1,[b,0,0]);if(i)Lf(n,b,l);else{let z=t?193:s?163:-174,B=t?221:s?232:218;if(n.box("steel",7697776,z,l(B)+1,B,61,2,13,.8,[b,0,0]),n.mark("M A G I U S",16182740,z,l(B)+2.45,B,50,8,[b-Math.PI/2,0,0]),!s)for(let le=0;le<3;++le){let he=155+le*24,ye=x-25;n.box(le===0?"pilot":"enamel",6629143,he,l(ye)+1,ye,6,2,3.7,.6,[b,0,0]),n.mark(["NUM","CAPS","SCROLL"][le],4999489,he,l(ye-7)+.4,ye-7,17,4.8,[b-Math.PI/2,0,0])}if(t)for(let le of[-249,249]){for(let he=0;he<7;he++){let ye=266+he*6;n.box("resin",8748914,le,l(ye),ye,27,1.2,2,.3,[b,0,0])}n.box("steel",9604737,le,l(402)+1.5,402,25,8,17,2),n.box("resin",Pu,le,l(402)+.5,409,16,5,8,1)}let ie=wo+a/2-13;n.mark(s?"SERIES   F   /   83":"SERIES   M   /   101",5525058,o/2-(t?88:48),l(ie)+.42,ie,48,5.2,[b-Math.PI/2,0,0])}let v=[-85,18,wo-a/2];n.turn("rubber",Cv,...v,[[8,-1],[8,2],[6.3,3],[6,9],[5,11],[4.4,16],[0,16]],jn,16);for(let z of[5,8,11])n.turn("rubber",Pu,...v,[[5,z-1],[6.8,z],[5,z+1]],jn,12);let{ctx:y,map:C}=kn(2048,1024,!0);n.finish.keycaps={roughness:.47,...C?{map:C}:{}};let A=new Map,R=new Map,P=0;d.forEach((z,B)=>{let ie=tn*z.w-1.5,le=tn*z.h-1.5,he=ie-(s?4.6:3.7),ye=le-(s?3.5:2.9),Be=Mt([[ie-1,le-1,1.5,0,.24],[ie,le,1.5,1.7,.55],[ie-.3,le-.3,1.4,3,.73],[he+1.6,ye+1.5,1.6,10.1,.88],[he+.9,ye+.9,1.6,11.4],[he,ye,1.5,11.9],[he-1.5,ye-1.5,1,12.1]],2,!0,z.code==="Space"?0:3),Ee=Be.attributes.position;for(let Z=0;Z<Ee.count;Z++){let I=Ee.getZ(Z)/12,J=z.code==="Space"?-.68*(Ee.getY(Z)/(ye/2))**2:.78*(Ee.getX(Z)/(he/2))**2;Ee.setZ(Z,Ee.getZ(Z)+I*J)}Be.computeVertexNormals(),Iv(y,z,B)(Be,he,ye);let _e=b+(2-z.row)*.039;n.put(Be,"keycaps",new Ge(h[z.style]).multiplyScalar(.935+.062*(B*33%29/28)),z.x,l(z.z)+1.2,z.z,[_e-Math.PI/2,0,0]),A.set(z.code,{first:P,count:Ee.count,held:new Set}),P+=Ee.count});let M=s?{ControlRight:"ControlLeft",AltRight:"AltLeft",ArrowLeft:"Numpad4",ArrowRight:"Numpad6",ArrowUp:"Numpad8",ArrowDown:"Numpad2",Delete:"NumpadDecimal",Insert:"Numpad0",Home:"Numpad7",End:"Numpad1",PageUp:"Numpad9",PageDown:"Numpad3"}:{},S=s?.0048:.00365,L,O;function U(z,B){for(let ie=z.first;ie<z.first+z.count;ie++)L.setY(ie,O[ie]+B);L.needsUpdate=!0}function H(){let z=n.mesh.keycaps;z.userData.layout=e,z.userData.keys=Array.from(A.keys()),L=z.geometry.attributes.position,L.setUsage(eu),O=Float32Array.from({length:L.count},(B,ie)=>L.getY(ie))}function Y(z,B=!0){let ie=A.get(M[z]||z);if(!ie)return!1;let le=!!B,he=ie.held.size>0;return le?ie.held.add(z):ie.held.delete(z),he===ie.held.size>0||(U(ie,le?-S:0),le?R.delete(ie):R.set(ie,0)),!0}function K(z){if(!(!Number.isFinite(z)||z<=0))for(let[B,ie]of R){let le=ie+z,he=s?.16:.11;if(le>=he)U(B,0),R.delete(B);else{let ye=le/he;U(B,S*(s?.27:.18)*Math.sin(ye*kt*1.6)*Math.exp(-4*ye)),R.set(B,le)}}}return{bind:H,keyDown:Y,update:K,jack:v}}var To=12884312,ws=15187575,Fl=8414276,Uu=2434601,Pv=8947332,Uf=[0,0,-Math.PI/2];function Nf(n,e,t,i){n.turn("rubber",Uu,e,0,t,[[0,0],[96,0],[99,2],[99,6],[95,10]],null,64),n.turn(i?"gold":"enamel",i?To:3158840,e,0,t,[[94,5],[101,7],[101,10],[98,13],[89,15],[88,17],[89,19],[85,23],[77,26],[57,30],[40,31],[0,31]],null,64),n.turn("gold",i?ws:Fl,e,0,t,[[88,16],[90,17],[90,18],[88,19]],null,64),n.tube("rubber",Uu,3.2,[[e,7,t-91],[e-30,4,t-158],[e-131,3.3,t-204],[e-160,3.3,t-337],[e-118,3.3,-493],[e-143,4,-648]])}function Lv(n,e,t,i){let s=new Uint8Array(8192);for(let u=0;u<32;u++)for(let h=0;h<64;h++){let d=Math.abs(h/31.5-1),f=Math.abs(u/15.5-1),m=4*(u*64+h),x=(1-.89*d**4)*(1-.78*f**6);s[m]=s[m+1]=s[m+2]=18+Math.round(237*x),s[m+3]=255}let r=new Bi(s,64,32);r.magFilter=r.minFilter=Ot,r.needsUpdate=!0,n.finish.jade.emissiveMap=r;let o=44,a=[[-142,.015],[-142,.79],[-141.5,.86],[-140,.91],[-137,.95],[-132,.98],[-123,1],[-104,1.01],[0,1.015]];a.push(...a.slice(0,-1).reverse().map(([u,h])=>[-u,h]));let l=(u,h,d,f)=>{let m=f?.955:1;return[u*(f?.978:1),h*Math.cos(d)*70*m,h*Math.sin(d)*81*m]},c=1.94;for(let u of[!1,!0]){let h=[],d=[],f=[],m=[];a.forEach(([x,g],p)=>{for(let b=0;b<=o;++b){let v=(2*b/o-1)*c;if(h.push(...l(x,g,v,u)),m.push(.5+x/284,b/o),f.push((.6+.4*g)*(1-.38*(Math.abs(v)/c)**4)),b&&p){let y=p*(o+1)+b,C=y-o-1;u?d.push(C-1,y-1,y,C-1,y,C):d.push(C-1,C,y,C-1,y,y-1)}}}),n.put(Tu(h,d,m,f),u?"bulb":"jade",u?15785915:297312,e,t,i)}for(let u of[-1,1]){let h=a.map(([f,m])=>l(f,m,u*c,!1)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("jade",288068,3.2,h,44);let d=a.map(([f,m])=>l(f,m,u*c,!0)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("bulb",16772308,1.8,d,44)}}function Dv(n){Nf(n,-562,-5,!0),n.turn("gold",To,-562,0,-5,[[42,30],[43,33],[40,36],[28,38],[24,42],[21,48],[17,61],[16,63],[16,71],[12,72],[10,78],[10,252],[13,253],[14,256],[14,262],[18,268],[21,274],[22,283],[20,292],[13,299],[0,301]],null,44);for(let o of[61,71,253,261])n.turn("gold",ws,-562,o,-5,[[12,-2],[17,-1],[17,1],[12,2]]);for(let o of[-1,1]){let a=[[0,281],[51,286],[110,307],[144,341],[156,383],[157,425]];n.tube("gold",To,6.5,a.map(([l,c])=>[-562+o*l,c,-5]),42,12),n.turn("gold",To,-562,425,-5,[[15,140],[16,143],[16,145],[11,147],[11,151],[14,153],[14,160],[11,164],[0,164]],[0,0,-o*Math.PI/2]),n.turn("gold",ws,-562,425,-5,[[7,163],[7,171],[5,173],[0,173]],[0,0,-o*Math.PI/2],8)}Lv(n,-562,425,-5),n.turn("bulb",16772304,-562,430,-5,[[0,-91],[14,-88],[22,-80],[25,-68],[25,68],[22,80],[14,88],[0,91]],Uf),n.turn("gold",Fl,-562,430,-5,[[22,87],[22,106],[16,109],[16,141]],Uf);for(let o of[-1,1])for(let a of[142,149])n.turn("gold",ws,-562,425,-5,[[11,a],[17,a+1],[16,a+3],[11,a+4]],[0,0,-o*Math.PI/2],40);let s=-461,r=37;n.tube("gold",Fl,.74,[[s,445,r],[s,335,r],[s,263,r]],6,5);for(let o=0;o<29;o++)n.put(new ao(1.86,6,4),"gold",ws,s,408-o*5,r);return n.turn("gold",ws,s,262,r,[[0,-20],[4,-18],[6,-12],[5,-4],[2,0],[2,6],[0,6]]),qt(-562,377,11)}function Uv(n){Nf(n,-599,-75,!1),n.box("rubber",Uu,-591,31,-19,23,8,34,3),n.box("enamel",10763814,-591,36,-19,18,8,26,2,[-.18,0,0]),n.turn("steel",Pv,-599,0,-75,[[27,30],[27,34],[18,39],[15,43],[15,87],[13,91],[10,92],[10,102]]);let i=qt(-510,496,34),s=new Yn([qt(-599,87,-75),qt(-619,243,-87),qt(-640,418,-59),qt(-606,505,-40),qt(-542,531,3),i]),r=new xi(s,308,10,12),o=r.attributes.position;for(let u=0;u<=308;u+=2){let h=s.getPointAt(u/308);for(let d=u*13;d<u*13+13;d++){let f=qt().fromBufferAttribute(o,d).lerp(h,.145);o.setXYZ(d,f.x,f.y,f.z)}}r.computeVertexNormals(),n.put(r,"steel",5856094);let a=qt(-.52,.743,-.426).normalize(),l=new Mn().setFromUnitVectors(qt(0,1,0),a),c=(u,h,d)=>n.turn(u,h,i.x,i.y,i.z,d,l,64);c("gold",To,[[20,-8],[20,10],[17,15],[11,16],[8,9]]),c("enamel",4289641,[[92,-155],[93,-151],[91,-148],[87,-144],[86,-132],[78,-102],[68,-82],[56,-68],[39,-57],[36,-52],[36,-10],[32,-4],[22,-2],[13,-2]]);for(let u of[-51,-46,-11])c("gold",Fl,[[35,u],[37,u-.5],[37,u+1.5],[35,u+2]]);for(let u=0;u<20;u++){let h=kt*u/20,d=qt(35.9*Math.sin(h),-30,35.9*Math.cos(h)).applyQuaternion(l).add(i),f=l.clone().multiply(new Mn().setFromAxisAngle(qt(0,1,0),h));n.box("rubber",1515037,d.x,d.y,d.z,3.8,20,1.45,.64,f)}return c("enamel",2381648,[[86,-139],[89,-140],[90,-142],[89,-144],[87,-145]]),c("gold",ws,[[88,-157],[93,-156],[94,-152],[92,-149],[87,-152]]),c("bulb",15261899,[[14,-49],[48,-71],[64,-84],[76,-111],[88,-155]]),c("bulb",16770753,[[0,-163],[14,-159],[27,-149],[32,-132],[32,-119],[28,-108],[18,-97],[15,-90],[15,-57]]),i.clone().addScaledVector(a,-183)}function Ff(n,e){let t=(e==="task"?Uv:Dv)(n).multiplyScalar(.001);function i(s){let r=s===!0?1:Math.max(0,Number(s)||0);n.mesh.bulb.material.emissiveIntensity=1.8*r,n.mesh.jade&&(n.mesh.jade.material.emissiveIntensity=.49*r)}return{position:t,setLamp:i}}function Of({device:n="tv",color:e,lamp:t="banker",keyboard:i="F",screenMaterial:s,staged:r=!1}={}){let o=new Wi,a=o.group;o.staged=r;let l=e??(n==="tv"?7824985:13420207),c=new Map;function u(R,P,M,S=0,L=0,O=1){let U=new tt().makeTranslation(R,0,P).multiply(new tt().makeRotationY(M)).multiply(new tt().makeScale(O,O,O)).multiply(new tt().makeTranslation(-S,0,-L));for(let[Y,K]of o.batches){for(let z=c.get(Y)||0;z<K.length;++z)K[z].applyMatrix4(U);c.set(Y,K.length)}let H=U.clone();return H.elements[12]/=1e3,H.elements[14]/=1e3,H}let h=Pf(o,n,l,s??new yt({color:1649190,roughness:.13,metalness:.16})),d=r?u(-302,94,.435):new tt;r&&h.applyMatrix4(d);let f=Df(o,i,n==="portable"),m=r?u(248,313,-.105,0,300,n==="portable"?1:1.14):d,x=Ff(o,t);if(r){let R=t==="banker"?u(177,-154,-.16,-562,-5,.9):u(104,-108,.12,-599,-75,1.02);x.position.applyMatrix4(R)}Cf(o,d,m,f.jack,n==="tv",i==="cassette"),o.bake(),f.bind();let g=[],p=h.quaternion.clone();for(let R of["size","font","phosphor"]){let P=o.mesh[R];if(!P)continue;let M=new D(...Ai[R].center).multiplyScalar(.001).applyMatrix4(d);P.geometry.translate(-M.x,-M.y,-M.z),P.geometry.applyQuaternion(p.clone().invert()),P.position.copy(M),g.push({id:R,obj:P})}function b(R){for(let{id:P,obj:M}of g)M.quaternion.copy(p),M.rotateZ(lh(P,R[P]))}x.setLamp(!0);let v=Object.values(o.mesh).concat(h),y=new Set(v.map(R=>R.geometry));for(let{material:R}of v)if(R!==s){y.add(R);for(let P of Object.values(R))P?.isTexture&&y.add(P)}let C=!1;function A(){if(!C){C=!0;for(let R of y)R.dispose();y.clear(),a.removeFromParent(),a.remove(...v)}}return{group:a,screen:h,receiver:d,board:m,tune:b,transport(R){o.mesh.tapeLed&&(o.mesh.tapeLed.material.emissiveIntensity=R?6:.06)},lampPoint:x.position,keyDown:f.keyDown,update:f.update,setLamp:x.setLamp,dispose:A}}var Bf=["M108 194 H357 L349 386 C316 383 280 371 248 350 C214 329 188 300 169 242 L128 231 C116 228 108 218 108 204 Z M204 223 C224 221 259 222 300 226 L235 254 C216 262 204 253 203 241 C202 232 207 227 218 225 Z M236 274 L310 246 L259 311 C249 324 233 322 227 310 C222 299 225 287 236 274 Z M283 292 L330 251 L307 343 C303 359 289 363 279 355 C270 348 270 335 276 321 Z","M383 194 H632 V204 C632 218 624 228 612 231 L571 242 C552 300 526 329 492 350 C460 371 424 383 391 386 Z M536 223 C516 221 481 222 440 226 L505 254 C524 262 536 253 537 241 C538 232 533 227 522 225 Z M504 274 L430 246 L481 311 C491 324 507 322 513 310 C518 299 515 287 504 274 Z M457 292 L410 251 L433 343 C437 359 451 363 461 355 C470 348 470 335 464 321 Z","M366 60 L374 60 L388 390 H352 Z","M352 390 H388 L399 571 L370 594 L341 571 Z","M354 594 H386 L385 617 H355 Z","M334 617 H406 V631 H334 Z","M320 631 H420 V644 H320 Z","M351 398 L359 398 L357 553 L348 553 Z","M363 398 L369 398 L369 553 L361 553 Z","M371 398 L377 398 L379 553 L371 553 Z","M381 398 L389 398 L392 553 L383 553 Z","M366 60 L370 45 L374 60 Z"],kf=["M17.697 6.15H29.447Q35.797 6.15 37.756 9.4Q38.824 11.2 39.938 19.6L44.046 50.85L62.309 17.15Q65.584 11.15 70.019 8.4Q73.747 6.15 79.797 6.15H89.397L74.89 74.4H61.24L72.633 20.8L43.54 74.4H33.79L28.095 21.45L16.84 74.4H3.19ZM126.199 56.45H108.599L106.807 48.65L92.884 74.4H77.734L115.491 6.15H122.441Q126.341 6.15 130.266 8.15Q134.698 10.35 135.816 18.5L143.734 74.4H128.434ZM107.779 46.9H125.029L123.939 38.15L121.856 20.9ZM209.891 16.0H186.441Q179.541 16.0 178.296 16.45Q175.715 17.3 173.626 19.6Q170.311 23.2 169.259 28.15L164.434 50.85Q163.169 56.8 163.978 60.05Q164.327 61.7 165.651 63.0Q167.765 65.05 170.765 65.05H177.765Q181.915 65.05 184.579 62.4Q186.604 60.4 187.167 57.75L189.473 46.9H176.673L175.003 37.35H205.153L200.254 60.4Q198.373 69.25 191.206 72.15Q185.185 74.6 177.285 74.6H168.285Q152.585 74.6 150.107 66.5Q148.562 61.3 150.369 52.8L155.343 29.4Q158.457 14.75 167.044 9.4Q171.721 6.45 179.321 6.45H202.121Q209.621 6.45 209.891 16.0ZM215.893 74.3H202.243L216.697 6.3H230.347ZM234.262 6.2H247.912L237.731 54.1Q236.509 59.85 238.28 62.1Q240.073 64.25 243.117 64.75Q243.985 64.9 247.185 64.9H249.585Q254.485 64.9 256.919 63.8Q259.745 62.5 261.12 60.5Q262.77 58.15 263.631 54.1L273.791 6.3H287.441L276.898 55.9Q274.411 67.6 264.765 72.05Q261.768 73.45 258.587 73.95Q255.405 74.45 249.555 74.45H243.155Q235.605 74.45 232.547 73.55Q227.065 72.05 224.797 67.9Q222.168 63.1 223.698 55.9ZM277.011 64.75H303.361Q310.711 64.75 312.961 62.4Q314.611 60.75 315.919 54.6Q317.725 46.1 316.755 44.55Q315.931 43.25 312.281 43.25H297.531Q287.731 43.25 285.281 39.25Q283.018 35.55 284.882 27.25Q285.719 23.55 285.931 22.55Q287.121 16.95 289.138 14.05Q292.601 9.05 297.691 7.45Q301.806 6.2 309.006 6.2H328.156Q335.656 6.2 335.927 15.75H308.827Q303.627 15.75 301.559 17.95Q300.079 19.5 298.9 25.05Q297.933 29.6 298.389 31.45Q298.961 33.7 304.411 33.7H320.311Q331.161 33.7 331.539 41.8Q331.702 44.8 329.895 53.3Q327.992 62.25 326.669 64.95Q324.359 69.7 318.006 72.3Q313.231 74.3 304.331 74.3H284.781Q277.281 74.3 277.011 64.75Z","M107.097 85.15H120.747L108.27 143.85H140.17L138.14 153.4H106.24Q100.49 153.4 98.421 152.55Q93.217 150.45 95.034 141.9ZM157.055 153.3H143.405L157.859 85.3H171.509ZM161.528 153.4 176.035 85.15H187.835Q192.435 85.15 193.851 86.25Q195.654 87.65 196.806 93.05L205.703 134.7L216.235 85.15H229.185L214.678 153.4L201.649 153.3Q198.949 153.3 197.314 151.35Q195.886 149.6 194.478 143.05L185.52 101.45L174.478 153.4ZM240.417 111.55H250.767L270.897 85.3H285.797L260.511 118.4L271.311 153.45H256.661L247.738 121.1H238.388L231.511 153.45H217.861L232.347 85.3H245.997Z"];function zf(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Ol(n,e=!1){let t="#fff6db",i="#093e3d",s="#997043";n.fillStyle=t,n.fillRect(0,0,1536,512);for(let[r,o,a]of[[22,7,i],[35,3,s],[459,3,s],[468,9,i]])n.fillStyle=a,n.fillRect(0,r,1536,o);if(n.save(),e===!0){n.restore();return}n.translate(768,48),n.scale(.38,.38),n.translate(-370,0),n.lineWidth=3,n.lineJoin="round",n.strokeStyle=i,Bf.forEach((r,o)=>{let a=new Path2D(r);n.fillStyle=o>=7&&o<11?t:i,n.fill(a,"evenodd"),o<7&&n.stroke(a)}),n.restore(),n.save(),n.translate(768-341.927/2,296),kf.forEach((r,o)=>{n.fillStyle=o?"#196958":i,n.fill(new Path2D(r))}),n.restore()}function Bl(n){let e=zf(108);n.fillStyle="#713a21",n.fillRect(0,0,512,96);for(let t=0;t<360;t++){let i=e()*110-7;n.strokeStyle=e()<.5?"#1b090733":"#ffc68d29",n.lineWidth=.4+e()*1.5,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,i+4*Math.sin(.012*s+i*.065)+.4*Math.cos(s*.1+i));n.stroke()}}function Vf(n,e){let t=n.getContext("2d"),{width:i,height:s}=n,r=e===1,o=zf(613+e),a=s*.61,l=i*(r?.36:.63),c=s*(r?.39:.26);function u(d,f,m){let x=t.createLinearGradient(0,d,0,f);m.forEach((g,p)=>x.addColorStop(p/(m.length-1),g)),t.fillStyle=x,t.fillRect(0,d,i,f-d)}function h(d,f){t.fillStyle=d,t.beginPath();for(let[m,x]of f)t.lineTo(m,x);t.closePath(),t.fill()}if(t.save(),u(0,s,r?["#5b4264","#ed8670","#ffe69a","#f28b62"]:["#142040","#317997","#e4e6bb","#426b80"]),!r){t.fillStyle="#fff2ca";for(let d=0;d<80;d++)t.fillRect(o()*i,o()*s*.41,2,2)}t.beginPath(),t.arc(l,c,r?64:44,0,Math.PI*2),t.fillStyle=r?"#ffe9aa":"#fff6d8",t.fill();for(let d=0;d<27;d++)t.fillStyle=r?"#ffe3ba38":"#e5faff22",t.fillRect(o()*i-80,o()*s*.45,o()*220+20,1+o()*7);for(let d=0;d<3;d++){let f=[[0,a+1]];for(let m=0;m<i+83;m+=82)f.push([m,a-(1-d*.29)*(o()*.15+.057)*s]);f.push([i,a+1]),h((r?["#bb6968","#834768","#553458"]:["#6597a3","#3b637e","#274258"])[d],f)}u(a,s,r?["#ffc088","#80445f"]:["#8dced1","#1d395f"]);for(let d=0;d<390;d++){let f=o()*i,m=o()*(s-a);t.fillStyle=Math.abs(f-l)<14+o()*57?"#fff5c3c4":"#241f501f",t.fillRect(f-16,a+m,o()*48+4,o()*3+1)}if(r){h("#302138",[[0,s],[0,397],[289,412],[475,355],[i,322],[i,s]]);for(let d=0;d<3;d++){let f=71+226*d,m=282-67*d;t.fillStyle="#302138",t.fillRect(f-5,m,10,s-m),t.fillRect(f-34,m+12,68,6);for(let x of[-23,23])t.beginPath(),t.strokeStyle="#302138",t.lineWidth=2.8,t.moveTo(f+x,m+10),t.quadraticCurveTo(f+x+119,m+48,f+x+226,m-57),t.stroke()}}else{h("#142b3a",[[0,s],[0,375],[113,419],[261,500],[i,611],[i,s]]),h("#224459",[[i,366],[425,374],[373,414],[i,438]]),h("#ffe5ae",[[424,380],[432,280],[450,280],[459,381]]),t.fillStyle="#b04a34",t.fillRect(429,317,24,21),t.fillStyle="#162d40",t.fillRect(421,256,40,30),t.fillStyle="#fff4af",t.fillRect(427,258,28,21),h("#162d40",[[416,256],[441,233],[466,256]]);for(let d=0;d<21;d++){let f=o()*250,m=400+f*.49,x=40+o()*(252-f*.8);for(let g=0;g<4;g++){let p=m-g*x*.2,b=x*(.22-g*.035);h("#142b3a",[[f-b,p],[f,p-x*.52],[f+b,p]])}}}t.restore()}var Nv={index:"Choose the left or right frame, or the mug.",type:"Choose a PNG, JPEG or WebP photograph.",size:"Choose a non-empty image of at most 8 MiB.",decode:"This image could not be opened. Try a different photograph.",storage:"Local photo storage is unavailable. The previous print is unchanged.",disposed:"The desk is closed."},Vn=n=>Object.assign(new Error(Nv[n]),{code:n}),Hf=new Map([["image/png",[137,80,78,71,13,10,26,10]],["image/jpeg",[255,216,255]],["image/webp",[82,73,70,70,null,null,null,null,87,69,66,80]]]);async function Fv(n,{width:e,height:t}){if(!(n instanceof Blob)||!Hf.has(n.type))throw Vn("type");if(!n.size||n.size>8*1024*1024)throw Vn("size");let i=await n.slice(0,12).arrayBuffer().catch(()=>{throw Vn("decode")}),s=new Uint8Array(i);if(!Hf.get(n.type).every((o,a)=>o===null||s[a]===o))throw Vn("type");let r;try{r=await createImageBitmap(n,{imageOrientation:"from-image"});let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),l=Math.min(r.width/e,r.height/t),c=e*l,u=t*l;if(a.fillStyle="#fff6db",a.fillRect(0,0,e,t),a.imageSmoothingQuality="high",e===1536){Ol(a,!0);let h=Math.min(440/r.width,392/r.height),d=r.width*h,f=r.height*h;a.drawImage(r,0,0,r.width,r.height,(e-d)/2,250-f/2,d,f)}else a.drawImage(r,(r.width-c)/2,(r.height-u)/2,c,u,0,0,e,t);return a.getImageData(0,0,e,t).data}catch{throw Vn("decode")}finally{r?.close()}}function Ov(){return new Promise((n,e)=>{let t=indexedDB.open("magius-nightdesk-album",1);t.onupgradeneeded=()=>t.result.createObjectStore("prints");let i=!1;t.onerror=t.onblocked=()=>{i=!0,e(Vn("storage"))},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>s.close(),i?s.close():n(s)}}).catch(()=>null)}function Gf(n,e){let t=Ov(),i=new Set,s=!1;function r(){if(s)throw Vn("disposed")}async function o(h,d){let f=await t;if(r(),!f)throw Vn("storage");try{return await new Promise((m,x)=>{let g=f.transaction("prints",d===void 0?"readonly":"readwrite");i.add(g);let p=g.objectStore("prints");g.onabort=()=>{i.delete(g),x(Vn("storage"))};let b=d===void 0?p.get(h):d===null?p.delete(h):p.put(d,h);g.oncomplete=()=>{i.delete(g),m(b.result)}})}catch{throw r(),Vn("storage")}}function a(h,d){r();let f=n[h],m=f.image;if(d===null)e(m,h);else{if(!(d instanceof Uint8ClampedArray)||d.length!==4*m.width*m.height)return;let x=m.getContext("2d"),g=x.createImageData(m.width,m.height);g.data.set(d),x.putImageData(g,0,0)}f.needsUpdate=!0}let l=n.map((h,d)=>o(d).then(f=>a(d,f)).catch(()=>{}));async function c(h,d){if(r(),!Number.isInteger(h)||h<0||h>=n.length)throw Vn("index");let f=l[h].then(async()=>{r();let m=d===null?null:await Fv(d,n[h].image);await o(h,m),a(h,m)});return l[h]=f.catch(()=>{}),f}function u(){s=!0;for(let h of i)try{h.abort()}catch{}i.clear(),t.then(h=>h?.close())}return{setPhoto:c,dispose:u}}function Nu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),i);let s=new gi(i);return s.colorSpace=Ft,s.anisotropy=4,s}function Mi(n,e,t,i,s=0,r=0,o=0){let a=new Je(t,i);return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function Wf(n){return new Nn(n.map(([e,t])=>new pe(e,t)),80,-Math.PI)}function Bv(n){let e=new on;e.name="MAGIUS LINK / Porcelain",e.position.set(.232,0,.013),e.rotation.y=-.14,n.add(e);let t=[[0,.002],[.037,.002],[.039,1e-4],[.043,1e-4],[.045,.004],[.051,.007],[.054,.012],[.055,.018],[.058,.112],[.058,.12],[.057,.122],[.055,.123],[.053,.122],[.052,.12],[.051,.018],[.048,.013],[.043,.011],[0,.011]],i=Wf(t),{uv:s}=i.attributes;for(let l=0;l<s.count;l++){let c=l%t.length;s.setXY(l,s.getX(l),c>11?1:t[c][1]/.123)}let r={roughness:.23,metalness:0},o=Nu(1536,512,Ol);Mi(e,"Winged lance / MAGIUS LINK",i,new yt({...r,map:o}));let a=new Yn([[-.053,.095],[-.073,.098],[-.088,.09],[-.091,.073],[-.085,.056],[-.071,.039],[-.052,.032]].map(([l,c])=>new D(l,c,0)));return Mi(e,"Loop handle",new xi(a,36,.0065,12,!1),new yt({...r,color:16774875})),Mi(e,"Gilt lip",new lo(.055,.00105,8,80),new yt({color:15185503,metalness:.83,roughness:.24}),0,.1227).rotation.x=Math.PI/2,Mi(e,"Amber tea",Wf([[.052,.117],[.051,.116],[.049,.1155],[0,.1155]]),new ur({color:8204555,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:5249797,emissiveIntensity:.27})),o}function Xf(n,e,t){let i=[],s=[],r=[];for(let a=0;a<4;a++)for(let l=0;l<t.length;l++){let[c,u]=t[l],h=n/2-c,d=e/2-c,f=[[-h,-d],[h,-d],[h,d],[-h,d]],m=i.length/3,x=l/(t.length-1);i.push(...f[a],u,...f[(a+1)%4],u),s.push(0,x,1,x),l&&r.push(m-2,m-1,m+1,m-2,m+1,m)}let o=new xt;return o.setAttribute("position",new nt(i,3)),o.setAttribute("uv",new nt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function kv(n,e,t,i){let s=new on,r=new on,[o,a]=e?[640,480]:[512,640],l=o/4e3,c=a/4e3,u=l+.038,h=c+.038;s.name=e?"Right / Copper":"Left / Walnut",e?s.position.set(.62,0,-.142):s.position.set(.412,0,-.076),s.rotation.y=e?-.5:-.24,n.add(s),Mi(s,"Plinth",new Gi(u*.86,.01,.052,2,.003),t,0,.005),r.rotation.x=-.14,r.position.set(0,.008+h/2*Math.cos(.14),-h/2*Math.sin(.14)),s.add(r),Mi(r,"Mitred rails",Xf(u,h,[[0,-.009],[0,.006],[.001,.009],[.003,.01],[.008,.01],[.011,.007],[.012,.005],[.012,0]]),e?i:t),Mi(r,"Inlay",Xf(u,h,[[.004,.0099],[.005,.0108],[.006,.0108],[.007,.0099]]),e?t:i).castShadow=!1,Mi(r,"Ivory mount",new Nt(u-.018,h-.018,.011),new yt({color:15390383,roughness:.91}),0,0,-.0035);let f=Nu(o,a,(x,g)=>Vf(g,e)),m=Mi(r,"Print",new Et(l,c),new ur({map:f,roughness:.72,clearcoat:.3,clearcoatRoughness:.19,emissive:16777215,emissiveMap:f,emissiveIntensity:.18}),0,0,.0026);return m.userData.photoIndex=e,m.castShadow=!1,f}function qf(n){let e=new on;e.name="Desk keepsakes";let t=Bv(e),i=Nu(512,96,Bl),s=new yt({map:i,bumpMap:i,bumpScale:35e-5,roughness:.4}),r=new yt({color:15113569,metalness:.71,roughness:.33}),o=[0,1].map(u=>kv(e,u,s,r));o.push(t);let a=o.map(({image:u})=>u.getContext("2d").getImageData(0,0,u.width,u.height)),l=Gf(o,(u,h)=>u.getContext("2d").putImageData(a[h],0,0));n.add(e);function c(){l.dispose(),e.removeFromParent();let u=new Set;e.traverse(h=>{h.isMesh&&(u.add(h.geometry),u.add(h.material),h.material.map&&u.add(h.material.map))});for(let h of u)h.dispose();e.clear()}return{setPhoto:l.setPhoto,prints:o,dispose:c}}function Yf(){let n=document.createElement("canvas");n.width=320,n.height=240;let e=n.getContext("2d");function t(l,c,u,h,d){e.fillStyle=l,e.fillRect(c,u,h,d)}let i="#07101c",s="#47d5d3",r="#ff9254",o="#ffe8a6",a=["#142042","#203568","#3f5b88","#93778d","#dd7665","#ff9953","#ffc66d"];t(i,0,0,320,240);for(let l=0;l<110;l++)t(a[Math.floor(l/16)],16,24+l,288,1);for(let l=0;l<83;l++)t(l%2?o:s,17+l*947%282,25+l*733%51,1,1);for(let l=-31;l<=31;l++){let c=Math.round(Math.sqrt(961-l*l));(l<0||l%4)&&t(o,203-c,86+l,2*c,1)}for(let l=16;l<304;l++){let c=Math.floor(110+7*Math.sin(l*.076)+9*Math.cos(l*.033));t("#38405b",l,c,1,147-c);let u=12+Math.floor(l/9)*131%27;if(t("#0c1e34",l,147-u,1,u),l%6<2)for(let h=2;h<u-4;h+=6)l*h%11>5&&t(r,l,146-h,1,2)}for(let l=0;l<4;l++){let c=38+72*l,u=80+l*7;t(i,c,u,3,155-u),t(i,c-9,u+7,21,3);for(let h=0;h<2;h++)for(let d=0;d<72&&l<3;d++)t(i,c+d,Math.round(u+7+4*h+7*d/72+11*Math.sin(d/72*Math.PI)),1,1)}t(i,16,146,288,73);for(let l=0;l<43;l++){let c=Math.round(Math.max(0,21-Math.abs(l-21)));t(s,l+59,114-c,1,12+c),t(i,l+59,115-c,1,11+c)}t(s,63,118,36,22),t(i,65,120,32,20),t(r,69,123,24,16);for(let l=71;l<=88;l+=8)t(i,l,126,4,9);return e.fillStyle=o,e.font="900 30px monospace",e.fillText("N I G H T D E S K",31,176,258),t(s,32,185,256,1),n}function Zf(n,e,t,i,s,r){let o=t/56;n.save(),n.imageSmoothingEnabled=!1,n.fillStyle="#050910",n.fillRect(0,0,1280,960);let a=r?0:Math.min(1,o*5);for(let c=0;c<960;c+=24)n.fillStyle=(Math.floor(c/24)+(r?0:t>>2))%2?"#ee622d":"#ffd584",n.fillRect(0,c,1280,24);n.fillStyle="#050810",n.fillRect(64,58,1152,844);let l=r?190:Math.min(190,Math.max(0,Math.floor((o-.1)*338)));l>0&&n.drawImage(e,16,16,288,l,64,64,1152,l*4),n.font="44px "+s,n.fillStyle="#8cfff6",n.fillText("M-84  /  "+i.boot,128,834,753),n.fillText(Math.floor(100*o)+"%",1012,834),n.fillStyle="#ffe9b5",n.fillRect(128,852,1024*o,9),a<1&&!r&&(n.fillStyle="#ffe2ad",n.fillRect(0,460,1280,7)),n.restore()}function Jf(n,e=0){let t=Math.floor(n/4.65),i=n-t*4.65,s=l=>Math.abs(Math.sin(91.317*t+e+l)*7452.418)%1,r=i-.08-.54*s(1),o=1.43+.62*s(2);if(r<0)return-1;if(r<=o){let l=r/o;return 1-l-.033*Math.sin(l*6.283185)*Math.sin(e+t*9.33)}let a=(r-o-.18)/.86;return s(3)>.58&&a>=0&&a<1?a:-1}var zv=`
 varying vec2 v;
 void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,Vv=`
 varying vec2 v;
 uniform sampler2D face,previous;
 uniform float power,time,steady,scan,sync,fringe,grain;
 uniform float lock,pulse,warm,sweep,decay,touch,fieldIndex;
 float hash(vec2 p){
   vec3 k=fract(vec3(p.xyx)*vec3(.1031,.0973,.1099));
   k+=dot(k,k.yzx+33.33);
   return fract((k.x+k.y)*k.z);
 }
 float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 // Chroma has lower horizontal bandwidth than the brightness carrier.
 vec2 iq(vec3 c){return vec2(dot(c,vec3(.596,-.274,-.322)),dot(c,vec3(.211,-.523,.312)));}
 vec3 decode(float y,vec2 c){return vec3(y+.956*c.x+.621*c.y,y-.272*c.x-.647*c.y,y-1.106*c.x+1.703*c.y);}
 void main(){
   float t=time*(1.-steady),field=fieldIndex*(1.-steady);
   float broken=pulse*(1.-steady);
   float kick=(1.-steady)*touch;
   vec2 q=v;
   float row=floor(576.*q.y);
   vec2 salt=vec2(hash(vec2(field,3.)),hash(vec2(field,13.)))*871.;
   float jitter=hash(vec2(row,field))-.5;
   float block=hash(vec2(floor(row/5.),floor(t*23.)))-.5;
   float drift=clamp(sync*6.2,0.,1.)*(1.-steady);
   float d=q.y-sweep;
   // V sync briefly loses its hold. Rows run on, compress and settle back.
   // The defect is a displacement in the sampled signal, not a stripe of light.
   float proximity=drift*exp(-abs(d)*62.);
   float line=drift*(1.-smoothstep(.0011,.0036,abs(d)));
   float comb=drift*(1.-smoothstep(.004,.019,abs(d)));
   float grab=smoothstep(-.014,.002,d)*(1.-smoothstep(.002,.036,d))*drift;
   float beat=sin(660.*d+3.5*t);
   float key=hash(vec2(floor(t*.82),9.));
   float snap=drift*smoothstep(.58,.96,key)*exp(-fract(t*.82)*13.)*sin(fract(t*.82)*36.);
   float hold=.00087*sin(3.42*t)+.00048*cos(17.1*t)+.00037*sin(32.3*t);
   float start=step(0.,lock)*(1.-smoothstep(.0,.56,lock))*(1.-steady);
   q.y+=drift*(hold+.0048*snap+.00128*(hash(vec2(field,113.))-.5)+
      .0028*kick*sin(t*46.)+broken*.125*(hash(vec2(field,92.))-.5)+.083*start*sin(t*41.));
   q.y+=proximity*(.004+.008*sync)*sign(d)+comb*(.006*jitter+.0025*beat)-.002*grab;
   float syncRipple=sin(61.*q.y+t*6.1)+.36*sin(q.y*117.-t*9.4);
   q.x+=drift*(jitter*.0022+block*.00168+.00045*syncRipple+.00068*sin(t*11.1)
     +.042*broken*jitter+.005*kick*syncRipple+.014*broken*sin(q.y*32.+t*21.));
   q.x+=proximity*(.006+.014*sync)+line*(.008+.012*jitter)+comb*(.013*jitter+.004*beat)-.009*grab;
   if(lock>=0.&&sync>0.)q.y=fract(q.y);
   float inputStrip=step(.055,q.y)*(1.-step(.165,q.y))*float(lock<0.);
   float hot=warm*(1.-inputStrip)*float(lock<0.);
   vec2 dx=vec2(fringe*(.0034+.0022*dot(q-.5,q-.5)+.0012*inputStrip+.0019*block*drift+.007*proximity+.012*line+.012*broken),0.);
   vec3 center=texture2D(face,q).rgb;
   vec3 l=texture2D(face,q-dx).rgb, r=texture2D(face,q+dx).rgb;
   vec3 trail=texture2D(face,q-2.1*dx).rgb;
   float y=lum(center);
   vec2 bandwidth=mix(iq(center),.49*iq(l)+.2*iq(trail)+.31*iq(r),.67*fringe);
   vec3 col=max(vec3(0.),decode(y,bandwidth));
   vec3 sides=vec3(max(0.,lum(l)-y),max(0.,lum(r)-y),max(0.,lum(trail)-y));
   float strength=fringe*(1.01+.52*proximity);
   // Dark-on-light ribbon, orange phosphor on dark glass, and white-on-grey
   // characters have different edge polarities. Keep the white core legible.
   vec3 glow=sides.x*mix(vec3(1.,.12,.024),vec3(1.56,.015,.0),hot)+
      sides.y*mix(vec3(.035,.66,1.07),vec3(.57,.54,.31),hot)+sides.z*vec3(.37,.04,.02);
   vec3 blue=sides.y*vec3(.01,.17,1.86)+sides.x*vec3(.09,.44,.88)+sides.z*vec3(.03,.08,.73);
   col+=strength*mix(glow,blue,inputStrip);
   col+=hot*min(1.,fringe*2.)*max(0.,center.r-.48)*vec3(.46,.045,.04);
   col=mix(col,center,.14);
   float ribbon=step(.858,q.y)*float(lock<0.);
   col=mix(col,center,ribbon*.68);
   // The spatial grid stays locked to the beam; *contents* change on every
   // rendered frame. A small horizontal footprint keeps the speckle granular
   // without building up a stationary low-frequency, paper-like pattern.
   float slit=.5+.5*cos(1445.13*q.y+.17*sin(t*2.4)*drift);
   float raster=1.-.37*scan*slit*(.30+.70*smoothstep(.05,.65,y));
   vec2 cell=floor(q*576.);
   vec2 k=cell+salt;
   float a=hash(k)-.5,b=hash(k-vec2(1.,0.))-.5;
   float dots=hash(gl_FragCoord.xy+salt.yx)-.5;
   float chroma=hash(cell+salt.yx)-.5;
   float neighbor=hash(k-vec2(0.,1.))-.5;
   float speckle=.622*a+.151*b+.201*neighbor+.32*dots+.046*jitter;
   float black=1.-smoothstep(.07,.91,y);
   float transmission=grain*(.300+1.09*broken+.40*comb+.09*proximity);
   vec3 floorLight=mix(vec3(.070,.068,.067),vec3(.046,.097,.078),warm);
   vec3 rgb=col*raster*(1.-.125*proximity-.22*line+drift*.009*syncRipple);
   rgb+=floorLight*black*min(1.,grain*5.);
   rgb+=transmission*(.52+.48*black)*(speckle*mix(vec3(1.),vec3(.787,1.,1.05),warm)+chroma*vec3(.036,-.022,.035));
   float seams=mix(a,hash(vec2(cell.x+floor(d*125.),floor(t*18.)))-.5,.82);
   rgb+=comb*seams*vec3(.125,.12,.104)+line*(.038*a+.021)+grain*.086*broken;
   // A partial loss of lock displaces only the travelling rows. It should
   // leave a comb in the dark field, never a white bar painted over the text.
   rgb+=vec3(.011,.019,.022)*comb*sin(795.*v.x+time*5.+block*1.4);
   rgb*=1.-.085*comb+.068*grab;
   if(lock>=0.&&steady==0.&&sync>0.){
    float open=smoothstep(0.,.26,lock);
    rgb*=1.-smoothstep(open*.54,open*.54+.025,abs(v.y-.5));
    rgb+=vec3(.92,.9,.76)*start*exp(-abs(v.y-.5)*135.);
   }
   // RGB holds this field only. A is an independent red afterimage reservoir.
   // Feedback never amplifies the prior field. Only falling edges of
   // bright type leave a trail. Sample last field at exact pixel centres.
   vec4 prev=texelFetch(previous,ivec2(gl_FragCoord.xy),0);
   float lost=max(0.,lum(prev.rgb)-lum(rgb)-.118)*smoothstep(.39,.85,lum(prev.rgb));
   float trace=max(lost,prev.a)*decay;
   gl_FragColor=vec4(max(vec3(0.),rgb)*power,trace*power);
 }`;function $f(n){let e=[0,1].map(()=>new en(1280,960,{depthBuffer:!1,stencilBuffer:!1}));Object.assign(n,{fieldIndex:{value:0},previous:{value:null},decay:{value:0},raster:{value:null},touch:{value:0}});let t=new Tt({uniforms:n,vertexShader:zv,fragmentShader:Vv,depthTest:!1,depthWrite:!1}),i=new Je(new Et(2,2),t);i.frustumCulled=!1;let s=new yi(-1,1,1,-1,0,1),r=0,o=0,a=-1/0,l=-1/0;function c(u,h){let d=u.getRenderTarget();n.previous.value=e[1-r].texture,n.fieldIndex.value=o++%16384,n.decay.value=n.steady.value||!n.fringe.value?0:Math.exp(-Math.max(0,h-a)/67),n.touch.value=Math.exp(-Math.max(0,h-l)/145),u.setRenderTarget(e[r]),u.render(i,s),u.setRenderTarget(d),n.raster.value=e[r].texture,a=h,r=1-r}return{draw:c,hit(){l=performance.now()},dispose(){e.forEach(u=>u.dispose()),i.geometry.dispose(),t.dispose()}}}function Hv(n,e){let t=[],i=0;for(let[s,r]of n.entries()){for(let o of Array.from(r))t.push({glyph:o,i:s,at:i}),i+=e*(/[，。？！：、；….,?!:;]/u.test(o)?3.1:/[\x00-\x7f]/.test(o)?.6:1);i+=e*1.35}return t}function Kf(){let n=document.createElement("canvas");n.width=1280,n.height=960;let e=n.getContext("2d"),t=Yf(),i=new gi(n);i.minFilter=Ot,i.generateMipmaps=!1;let s=Math.random()*200,r={sweep:{value:-1},warm:{value:0},face:{value:i},time:{value:0},pulse:{value:0},steady:{value:0},day:{value:0},power:{value:1},lock:{value:-1},lamp:{value:0},sky:{value:new Ge},lampPos:{value:new D}};for(let R of["scan","curve","sync","fringe","bloom","grain","shade"])r[R]={value:0};let o=$f(r),a=new Tt({uniforms:r,vertexShader:`
  varying vec2 v;
  varying vec3 posW,normalW,bendW;
  void main(){
   v=uv;
   posW=(modelMatrix*vec4(position,1.)).xyz;
   normalW=normalize(mat3(modelMatrix)*normal);
   bendW=mat3(modelMatrix)*vec3(sign(uv-.5)*pow(abs(2.*uv-1.),vec2(6.))*vec2(.37,.30),0.);
   gl_Position=projectionMatrix*viewMatrix*vec4(posW,1.);
  }
 `,fragmentShader:`
  varying vec2 v;
  varying vec3 posW,normalW,bendW;
  uniform sampler2D raster;
  uniform vec3 sky,lampPos;
  uniform float curve,shade,day,lamp,fringe,warm;
  void main(){
   vec2 p=v-.5;
   vec2 a=abs(p)*2.;
   vec3 V=normalize(cameraPosition-posW);
   vec3 N=normalize(normalW);
   vec3 facet=normalize(N+bendW);
   vec3 ray=reflect(-V,facet);
   float fres=pow(1.-abs(dot(facet,V)),3.);
   float edge=max(pow(a.x,10.),pow(a.y,11.));
   // A recessed phosphor panel and a front glass envelope. Rotate the
   // reflections with the actual view ray, not with the source texture.
   vec2 q=.5+p*(1.+curve*(.157*dot(p,p)+.035*pow(a,vec2(4.))));
   vec4 field=texture2D(raster,clamp(q,0.,1.));
   vec3 signal=field.rgb+vec3(.53,.031,.009)*field.a*fringe;
   float rim=1.-smoothstep(.935,1.045,max(a.x,a.y));
   float falloff=max(.31,1.-shade*(.68*dot(p,p)+.72*edge));
   vec3 light=pow(max(signal*falloff,vec3(0.)),vec3(2.12))*mix(vec3(1.42,1.24,1.36),vec3(1.54,1.04,.94),warm);
   vec3 L=normalize(lampPos-posW);
   float ndl=clamp(dot(ray,L),0.,1.);
   float soft=pow(ndl,14.);
   float bulb=pow(ndl,136.);
   vec3 glass=vec3(.0013,.0018,.0021);
   glass+=vec3(1.,.55,.224)*lamp*(.022*soft+.15*bulb)*(.33+edge+.7*fres);
   // Venetian slats, a dim high transom and the rolled lip of the glass.
   float windowLight=smoothstep(.15,.72,ray.y)*smoothstep(-.42,.62,-ray.x);
   float slats=.32+.68*smoothstep(-.36,.33,sin(45.*(ray.y+.06*ray.x)));
   glass+=sky*windowLight*(.016+.05*day)*slats;
   float top=exp(-pow(abs(ray.y-.46)*9.,2.)-pow(abs(ray.x+.08)*2.75,2.));
   glass+=vec3(.68,.83,1.)*(.012+.018*day)*top;
   float glint=pow(max(0.,1.-abs(ray.z-.31)),25.);
   glass+=(.008+.025*day)*edge*vec3(.56,.76,.88);
   glass+=(.026*lamp+.015*day)*fres*vec3(.49,.77,1.);
   glass+=(.075+.11*lamp)*glint*edge*vec3(.34,.86,.99);
   // Glancing bounce from the inner lip. Its footprint slides across glass
   // with the camera; the CRT raster underneath remains optically separate.
   float lip=exp(-pow(abs(ray.z-.08)*8.,2.)-pow(abs(v.y-.44)*4.,2.));
   glass+=lip*edge*vec3(.012,.125,.151)*(.14+.86*lamp);
   gl_FragColor=vec4(light*(.46+.54*rim)*(1.-.22*fres)+glass,1.);
  }`}),l,c=0,u="",h,d,f=-1,m="",x,g=0,p=-1,b=!1;function v(R){let P=[];for(let M of R.split(`
`)){let S="",L=/^[。、，？！：；…」』）.,!?:;]/u;for(let O of M.match(/[A-Za-z0-9’'-]+\s?|./gu)||[])for(S&&e.measureText(S+O).width>1090&&!L.test(O)&&(P.push(S),S=""),S+=O;e.measureText(S).width>1140&&!L.test(O);){let U=Array.from(S),H=U.length-1;for(;H>1&&e.measureText(U.slice(0,H).join("")).width>1100;)H--;P.push(U.slice(0,H).join("")),S=U.slice(H).join("")}P.push(S)}return P}function y(R){R.reply!==l&&(l=R.reply,c=performance.now(),u=""),d=R,r.warm.value=+(R.phosphor==="amber");let{size:P=60,lang:M,text:S,page:L=0}=d,O=(M==="ja"?"MagiJP":"MagiCN")+', Consolas, "Microsoft YaHei", "Yu Gothic", monospace';h={pixel:O,sans:'"Microsoft YaHei", "Yu Gothic", sans-serif',serif:'SimSun, "Yu Mincho", serif',mono:'Consolas, "NSimSun", monospace'}[R.font]||O;let U=JSON.stringify([R.node,R.turn,R.title,S,L,M,P,h,R.rate,document.fonts.status]);if(U!==m){e.font=P+"px "+h;let H=v(S),Y=Math.round(P*1.32),K=Math.max(1,Math.floor(564/Y)),z=H.slice(L*K,L*K+K);x={rows:z,lead:Y,pages:Math.ceil(H.length/K),events:Hv(z,R.rate)},g=performance.now(),b=!R.rate||!!r.steady.value||!!R.command,m=U}return(R.command||R.reply)&&(b=!0),p=-1,f<0&&C(performance.now()),x.pages}function C(R){if(f>=0||!x)return;let{title:P,command:M,info:S,phosphor:L,page:O=0,size:U}=d,{events:H,pages:Y,rows:K,lead:z}=x,B=R-g,ie=H.length;if(!b&&!r.steady.value)for(;ie>0&&H[ie-1].at>B;)ie--;ie===H.length&&(b=!0);let le=d.reply,he=le?Array.from(le.body).slice(0,r.steady.value||!d.rate?1/0:Math.floor((R-c)/Math.min(34,d.rate))+1).join(""):"",ye=!!M||r.steady.value||Math.floor(R/535)%2===0,Be=he+"|"+!!ye;if(ie===p&&u===Be)return;u=Be,p=ie;let Ee=K.map(()=>""),[_e,Z]=ri[L]||ri.green;for(let ee=0;ee<ie;ee++){let ce=H[ee];Ee[ce.i]+=ce.glyph}e.shadowBlur=0,e.fillStyle=Z,e.fillRect(0,0,1280,960),e.fillStyle=_e,e.fillRect(77,68,1126,67),e.fillStyle="#0d0a0a",e.font="46px "+h,e.fillText("▸ "+P,98,117,850),e.fillText(String(O+1).padStart(2,"0")+" / "+String(Y).padStart(2,"0"),985,117,205),e.fillStyle=_e,e.font=U+"px "+h,e.shadowColor=_e,e.shadowBlur=6*r.bloom.value;let I=le?Math.max(0,156+U+Math.max(0,K.length-1)*z-582):0;e.save(),e.beginPath(),e.rect(72,142,1136,565),e.clip(),Ee.forEach((ee,ce)=>e.fillText(ee,84,156+U+ce*z-I,1124)),e.restore(),le&&(e.fillStyle="#ecf5ff",e.font="44px "+h,e.fillText("> "+le.echo,85,649,1100),e.fillStyle=_e,e.font="50px "+h,e.fillText(he,85,722,1100)),e.font="39px "+h,(!le||d.tips)&&e.fillText(S,86,776,1090),e.shadowBlur=0,e.fillStyle="#31383b",e.fillRect(79,801,1122,98),e.fillStyle=_e,e.fillRect(79,797,1122,5),e.fillRect(79,898,1122,4),e.fillStyle="#f1fbff",e.shadowColor="#86cfff",e.shadowBlur=6*r.bloom.value,e.font=Math.min(U,69)+"px "+h;let J="> "+Array.from(M).slice(-20).join("");e.fillText(J,84,877,1054),ye&&e.fillRect(88+Math.min(1054,e.measureText(J).width),879-Math.min(U,69)*.83,Math.min(U*.47,28),Math.min(U,69)*.85),i.needsUpdate=!0}function A(R,P){r.sweep.value=Jf(P/1e3,s);let M=Math.floor(R*56);if(r.lock.value=R<0?-1:R*2.8,!!d){if(M<0){f>=0&&(g=P,p=-1,b=!d.rate||!!d.command),f=-1,C(P);return}f!==M&&(f=M,e.shadowBlur=0,Zf(e,t,M,d,h,r.steady.value||!r.sync.value),i.needsUpdate=!0)}}return{material:a,paint:y,boot:A,draw:o.draw,hit:o.hit,uniforms:r,finish(){b=!0},dispose(){o.dispose(),i.dispose(),a.dispose()}}}var Ts=1184532,kl=3618615,Es=14141097,zl=16180934,Gv=[63,6,91,79,102,109,125,7,127,111];function Wv(n,e,t=!0){let i=n.createLinearGradient(0,0,0,272);i.addColorStop(0,"#130a0b"),i.addColorStop(.47,"#2a1010"),i.addColorStop(1,"#100608"),n.fillStyle=i,n.fillRect(0,0,816,272),n.save(),n.translate(408,136),n.transform(1,0,-.076,1,0,0);let s=new Path2D,r=new Path2D;for(let[o,a]of[-269,-107,107,269].entries()){let l=Gv[e[o]],c=(u,h,d,f=!1)=>{let m=l&u?s:r,x=f?43:48;m.moveTo(a+h+(f?0:-x),d+(f?-x:0));for(let[g,p]of[[12-x,-12],[x-12,-12],[x,0],[x-12,12],[12-x,12]])m.lineTo(a+h+(f?-p:g),d+(f?g:p));m.closePath()};c(1,0,-94),c(2,53,-47,!0),c(4,53,47,!0),c(8,0,94),c(16,-53,47,!0),c(32,-53,-47,!0),c(64,0,0)}for(let o of[-42,42])(t?s:r).rect(-12,o-12,24,24);n.fillStyle="#391615",n.fill(r),n.shadowColor="#ff300a",n.shadowBlur=33,n.fillStyle="#ff3310",n.fill(s),n.shadowBlur=10,n.fillStyle="#ff7241",n.fill(s),n.restore(),n.fillStyle="#ffdfba0a",n.beginPath(),n.moveTo(0,0),n.lineTo(816,0),n.lineTo(816,58),n.lineTo(0,114),n.fill()}function Xv(n){let e=n.createLinearGradient(0,0,0,192);e.addColorStop(0,"#071617"),e.addColorStop(.5,"#165050"),e.addColorStop(1,"#041313"),n.fillStyle=e,n.fillRect(0,0,688,192),n.textAlign="center",n.shadowColor="#40ffc0",n.shadowBlur=7;for(let[t,i]of[[!0,[88,92,96,100,104,108]],[!1,[53,60,75,95,120,160]]]){n.fillStyle=t?"#b7ffe1":"#74c8b3",n.font="bold 29px Arial, sans-serif",n.fillText(t?"FM":"AM",42,t?48:164),n.font="bold 30px Arial, sans-serif",i.forEach((s,r)=>n.fillText(s,104+108*r,t?48:164));for(let s=0;s<=50;s++){let r=s%5===0?31:s%2===0?19:12;n.fillRect(104+10.8*s,t?90:102,s%5?2:5,t?-r:r)}n.fillRect(23,t?90:99,640,3)}n.shadowBlur=0,n.fillStyle="#01060789",n.fillRect(478,0,13,192),n.shadowColor="#ff5b23",n.shadowBlur=13,n.fillStyle="#ff8443",n.fillRect(468,0,10,192),n.fillStyle="#ffe4ad",n.fillRect(471,0,3,192)}function jf(n,e,t,i,s,r){n.put(Mt([[s+5,r+5,2,61],[s+4,r+4,2,62.7],[s+3,r+3,1.5,63],[s-.6,r-.6,1,61.6,.18]]),"steel",9995113,t,i);let{ctx:o,map:a}=kn(s*8,r*8);return n.finish[e]=a?{map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:e==="clock"?1.55:.86,roughness:.28,envMapIntensity:.12}:{roughness:.3},n.put(new Et(s,r),e,a?16777215:Ts,t,i,61.9),o}function qv(n){n.turn("steel",Es,100,28,61,[[14,0],[14,1],[13.5,2],[11,2],[11,0]],bt),n.turn("rubber",kl,100,28,62,[[12,0],[12,7],[11,8],[0,8]],bt,48);for(let i=0;i<36;i++){let s=i*kt/36;n.box("resin",5789006,100+Math.sin(s)*12,28+Math.cos(s)*12,66,.88,.68,5.5,0,[0,0,-s])}n.turn("steel",Es,100,28,69,[[10.5,0],[10,1.6],[9,2],[0,2]],bt,48);for(let i=-7;i<=7;i++){let s=i*.32;n.box("resin",zl,100+Math.sin(s)*16.5,28+Math.cos(s)*16.5,61.55,i%2?.6:1,i%2?1.6:2.8,.4,0,[0,0,-s])}n.mark("TUNING",zl,100,12,61.65,20,4.2)}function Yv(n){n.box("rubber",Ts,-63,50.8,-5,103,1.7,101,.8);for(let t=0;t<25;t++)n.box("resin",kl,-111+t*4,52,-5,2.3,1.6,98,.48);n.box("resin",kl,55,50.8,-5,117,2,101,1);let e=(t,i,s,r,o)=>{n.box("rubber",Ts,t,52,i,s+2,1,16,.45),n.box("resin",r,t,53.55,i,s,4.5,14,1.1),n.mark(o,Ts,t,56,i,Math.min(s-3,o.length*2.8),4.8,jn)};e(43,30,75,Es,"S N O O Z E"),e(94,30,21,15234360,"SLEEP");for(let[t,i]of["ALARM","TIME","HOUR","MIN"].entries())e(17.5+25*t,6,21,10722189,i);for(let[t,i,s]of[[28,"AM      FM",11],[82,"VOLUME",-6]])n.box("rubber",Ts,t,52,-26,42,1,6),n.box("resin",9012605,t+s,53.5,-26,11,4,10,.8),n.box("steel",Es,t+s,55.7,-26,1.4,.6,8),n.mark(i,zl,t,52.1,-40,27,5,jn)}function Qf(){let n=new Wi,{group:e}=n;e.name="MAGIUS / CR-85";let t=kn(512,96);t.ctx&&Bl(t.ctx),n.finish.veneer={roughness:.4,map:t.map??null};for(let h of[-103,103])for(let d of[-48,41])n.box("rubber",Ts,h,2.5,d,22,5,19,1.6);n.box("rubber",kl,0,6,-6,249,5,122,2),n.box("veneer",13350821,0,28,-6,258,46,130,3.2),n.box("resin",Ts,0,28,58.5,249,42,6,1.7),n.put(Mt([[252,43,3,56],[252,43,3,60],[251,42,3,62],[248,39,2,62],[247,38,2,61]]),"steel",Es,0,28);let i=jf(n,"clock",-66,28,102,34),s=jf(n,"dial",34,23.5,86,24);s&&Xv(s),n.mark("M A G I U S",zl,9,41.8,61.7,32,6.2),n.box("steel",Es,31,41.8,61.6,.7,4,.4),n.mark("CR-85     FM / AM",Es,54,41.8,61.7,37,4.7),qv(n),Yv(n),n.bake();for(let h of["clock","dial"])n.mesh[h].castShadow=n.mesh[h].receiveShadow=!1;let r=-1,o=!0,a=0,l=!1;function c(h,d=0,f=!1,m=!1){for(let y of[n.mesh.clock,n.mesh.dial])y.visible=!f;if(l||h<a)return;a=h+200;let x=new Date(Date.now()-6e4*d),g=x.getHours()*60+x.getMinutes(),p=m||x.getMilliseconds()<620;if(r===g&&p===o)return;o=p,r=g;let b=String(x.getHours()).padStart(2,"0"),v=String(x.getMinutes()).padStart(2,"0");n.mesh.clock.name="Clock / "+b+":"+v,i&&(Wv(i,b+v,o),n.mesh.clock.material.map.needsUpdate=!0)}c(0);function u(){if(!l){l=!0,e.removeFromParent();for(let h of Object.values(n.mesh))h.geometry.dispose(),h.material.map?.dispose(),h.material.dispose();e.clear()}}return{group:e,update:c,dispose:u}}function tp(n){let e=n;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function ep(n,e,t=!1){let{ctx:i,map:s}=kn(n,e),r=tp(4786),o=n,a=e;t&&(i.translate(n,0),i.rotate(Math.PI/2),o=e,a=n),i.fillStyle=t?"#794535":"#95543b",i.fillRect(0,0,o,a);let l=a/(t?45:8);for(let c=0;c<a-.01;c+=l){let u=t?r()*.28:.06+r()*.18;i.fillStyle="rgba(20,6,6,"+u+")",i.fillRect(0,c,o,l),i.save(),i.beginPath(),i.rect(0,c,o,l),i.clip();let h=r()*o,d=c+r()*l;for(let f=0;f<l*5;f++){let m=c+r()*l,x=r()*o*1.35-o*.35,g=r()**2*o*.75+21;i.beginPath(),i.strokeStyle=r()<.46?"rgba(246,192,132,.12)":"rgba(46,12,2,.19)",i.lineWidth=.2+r()*1.23;for(let p=0;p<g;p+=9){let b=x+p,v=(b-h)*.004,y=(m-d)/l;i.lineTo(b,m+Math.sin(b*.01+m*.063)*1.5+Math.cos(b*.015+m*.12)+33*y*Math.exp(-v*v-5*y*y)+Math.sin(b*.064)*.47)}i.stroke()}if(i.restore(),t){let f=i.createLinearGradient(0,c,0,c+l);for(let[m,x]of[[0,"#1c0d0aee"],[.047,"#120602cc"],[.081,"#19080377"],[.23,"#c581560a"],[.68,"#ffb88612"],[.9,"#ffca8530"],[.96,"#ffbf853f"],[1,"#341606dd"]])f.addColorStop(m,x);i.fillStyle=f,i.fillRect(0,c,o,l)}else i.fillStyle="#280f0cc0",i.fillRect(0,c,o,1.4),i.fillStyle="#e7ae8266",i.fillRect(0,c+1.6,o,1.2)}for(let c=0;c<o*a/22;c++)i.fillStyle=r()<.55?"#ffe9b528":"#0a01053a",i.fillRect(r()*o,r()*a,r()*5+.3,r()*1.5);return s.anisotropy=8,s}function Zv(){let{ctx:n,map:e}=kn(768,896),t=tp(945),i=n.createLinearGradient(0,0,0,896);i.addColorStop(0,"#16263d"),i.addColorStop(.53,"#418793"),i.addColorStop(1,"#112127"),n.fillStyle=i,n.fillRect(0,0,768,896);for(let s=0;s<16;++s){let r=s*58,o=176+t()*330;n.fillStyle=t()<.5?"#162131":"#0a1622",n.fillRect(r,896-o,72,540);for(let a=0;a<4;++a)for(let l=0;l<15;++l)t()>.21||(n.fillStyle=t()<.7?"#90bfc1":"#ffe6a9",n.shadowColor=n.fillStyle,n.shadowBlur=16,n.fillRect(r+a*16+4,911-o+l*26,8,11),n.shadowBlur=0)}return e}function Jv(){let{ctx:n,map:e}=kn(2048,1024);n.fillStyle="#fff",n.fillRect(0,0,2048,1024),n.translate(1024,512),n.scale(1024,1024);function t(i,s,r,o,a,l,c){n.save(),n.translate(i,s),n.rotate(a),n.filter="blur("+l+"px)",n.fillStyle="rgba(14,3,5,"+c+")",n.beginPath(),n.roundRect(-r/2,-o/2,r,o,Math.min(r,o)*.15),n.fill(),n.restore()}for(let[i,s,r,o,a]of[[-.36,-.049,.6,.37,-.435],[.248,.313,.526,.202,.105],[.232,.013,.092,.092,0],[.413,-.075,.145,.041,.24],[.621,-.14,.176,.04,.5],[.65,.18,.18,.121,.22]])t(i,s,r*1.06,o*1.09,a,26,.66),t(i,s,r*.98,o*.98,a,6,.86);return t(0,-.483,2,.13,0,47,.95),e.colorSpace=Bn,e}function $v(n){let e=new Wi,t=13943195,i=5849397,s=4404010;e.box("rubber",1907481,0,0,5,144,254,15,7),e.box("resin",t,0,0,26,144,253,42,12),e.box("resin",11377527,0,2,47,135,237,6,4),e.box("resin",t,0,0,51,133,234,7,5),e.box("rubber",s,30,-5,55,60,78,3,2);for(let o=0;o<12;o++){let a=12+o%3*18,l=22-Math.floor(o/3)*18;e.box("resin",o===11?10893600:10128241,a,l,59,15.2,15,7,2),e.mark("123456789*0#"[o],16773076,a,l,62.6,6,8)}e.box("steel",8216893,30,51,56,60,20,3,1),e.box("resin",15981997,30,51,58,56,16,2),e.mark("EXT.   317",s,30,51,59.15,44,10);for(let o=0;o<5;o++)e.box("rubber",s,30,-65-o*5,55,47,1.9,1.9,.65);e.box("pilot",14102549,31,86,56,25,7,4,2);for(let o of[-1,1]){let a=o*89;e.box("rubber",s,-34,a,55,58,60,12,6),e.box("resin",t,-34,a,76,61,64,43,12),e.box("resin",12035714,-34,a,61,62,62,3,1),e.turn("resin",11179894,-34,a,49,[[24,0],[27,4],[27,8],[23,10]],bt)}for(let o=0;o<21;o++){let a=(o-10)*.1;o||e.tube("resin",15256994,22,[[-34,-98,88],[-34,-58,94],[-34,0,99],[-34,58,94],[-34,98,88]],32,20),o>=3&&o<=17&&e.box("resin",11244916,-34,a*78,77-a*a*8,25,2.4,6,1)}let r=[];for(let o=0;o<=380;o++){let a=o/380,l=a*2*Math.PI*38;r.push([-34+70*a+.7*Math.sin(a*6)+6*Math.cos(l)*Math.cos(a*Math.PI),-120-144*Math.sin(a*Math.PI)+6*Math.cos(l)*Math.sin(a*Math.PI),75-40*a+6*Math.sin(l)])}return e.tube("rubber",i,2.4,r,450,6),e.box("rubber",i,-32,-123,75,10,15,10,2),e.tube("resin",i,3.8,[[0,120,14],[0,178,11],[0,275,10],[0,560,11]]),e.bake(),e.group.position.set(.731,.474,-.505),e.group.name="Extension 317",n.add(e.group),o=>{e.mesh.pilot.material.emissiveIntensity=o?8:.07,e.group.rotation.z=o?.005:0}}function np(n){let e=[];function t(d,f,m,x,g,p,b,v=.68,y=0){let C=new Je(y?new Gi(d,f,m,2,y):new Nt(d,f,m),new yt({color:b,roughness:v}));return C.position.set(x,g,p),C.castShadow=C.receiveShadow=!0,n.add(C),C}function i(d,f,m){e.push(f),Object.assign(d.material,{map:f,bumpMap:f,bumpScale:m})}let s=t(3.2,2,.04,0,.68,-.534,14732986,.71);i(s,ep(2048,1024,!0),.0032);let r=t(2,.055,1,0,-.0275,0,15982028,.355,.009);i(r,ep(2048,1024),82e-5);let o=Jv();e.push(o),r.material.aoMap=o,r.material.aoMapIntensity=1,r.material.roughnessMap=r.material.map,r.material.roughness=1.06,t(2,.007,.98,0,-.043,.014,5581853,.36,.003),t(1.95,.49,.935,0,-.307,-.008,3152921,.82,.006);for(let d=-1;d<=1;d++){let f=d*.637,m=t(.627,.24,.048,f,-.187,.463,6961450,.6,.005);m.material.map=r.material.map,t(.189,.049,.016,f,-.128,.49,10251322,.38,.005).material.metalness=.72,t(.155,.024,.024,f,-.13,.507,4534563,.32,.005)}t(2,.031,.023,0,.016,-.488,3284761,.37,.004);let a=t(.98,1.05,.023,-.93,.648,-.478,2111566);a.castShadow=!1;let l=Zv();e.push(l),a.material.emissive.set(13762303),a.material.emissiveMap=l;for(let d=0;d<16;d++){let f=t(1.03,.024,.05,-.93,.172+d*.061,-.426,2368809);f.rotation.x=-.27}for(let d=0;d<2;d++)t(.044,1.085,.102,-1.445+d*1.022,.64,-.437,2694941,.51,.002);t(1.095,.035,.16,-.934,.115,-.44,6044715,.54,.003);for(let d=0;d<2;d++)t(.003,.945,.005,-.55-d*.296,.627,-.397,6640709);for(let d=0;d<6;d++)t(.201,.0019,.124,.671+d*.002,.002+d*.0017,.182,15652006).rotation.y=-.09-d*.031;let c=t(.061,.014,.038,.679,.02,.204,7483942,.47,.003);c.rotation.y=.27;let u=new Je(new Nn([[.016,0],[.016,.005],[.009,.013],[.007,.036],[.019,.043],[.022,.052],[.018,.066],[0,.071]].map(([d,f])=>new pe(d,f)),28),new yt({color:6501921,roughness:.36}));u.position.set(.679,.027,.204),u.castShadow=!0,n.add(u);let h=$v(n);return{panes:a,ring:h,dispose(){for(let d of e)d.dispose()}}}var Kv=`
 varying vec2 uv0;
 void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,jv=`
 uniform sampler2D frame;
 uniform vec2 px;
 uniform float first;
 varying vec2 uv0;
 vec3 extract(vec2 uv) {
  vec3 c=min(texture2D(frame,uv).rgb,vec3(9.));
  float l=max(max(c.r,c.g),c.b);
  return c*mix(1.,smoothstep(.42,1.8,l),first);
 }
 void main(){
  vec3 s=extract(uv0)*4.;
  s+=extract(uv0+px)+extract(uv0-px)+extract(uv0+px*vec2(-1,1))+extract(uv0+px*vec2(1,-1));
  s+=extract(uv0+vec2(px.x,0.))+extract(uv0-vec2(px.x,0.))+extract(uv0+vec2(0.,px.y))+extract(uv0-vec2(0.,px.y));
  gl_FragColor=vec4(s/12.,1.);
 }
`,Qv=`
 uniform sampler2D frame, zbuf, tight, mid, haze;
 uniform vec2 px;
 uniform float day, clock, focal, grain, exposure;
 varying vec2 uv0;
 float hash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*.1031);
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 vec3 film(vec3 x){
   return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 }
 vec3 veil(sampler2D source,vec2 p){
   return .25*(texture2D(source,uv0+p).rgb+texture2D(source,uv0-p).rgb+
       texture2D(source,uv0+p*vec2(-1,1)).rgb+texture2D(source,uv0+p*vec2(1,-1)).rgb);
 }
 void main(){
   vec2 v=uv0-.5;
   float z=texture2D(zbuf,uv0).r;
   float dist=.025*9./(9.-z*(9.-.025));
   float coc=smoothstep(.19,.62,dist-focal);
   vec3 c=texture2D(frame,uv0).rgb;
   if(coc>.03){
     vec2 dd=px*coc*2.45;
     c=mix(c,.5*(veil(frame,dd)+veil(frame,.56*dd)),.8*coc);
   }
   vec3 glow=.24*veil(tight,px*3.)+.32*veil(mid,px*8.)+.7*veil(haze,px*21.);
   float r=dot(v,v);
   vec3 x=(c+glow*mix(.345,.135,day))*exposure;
   x*=1.-smoothstep(.025,.56,r)*mix(.79,.48,day);
   x=film(x*mix(vec3(1.025,1.,1.035),vec3(1.),day));
   float l=dot(x,vec3(.2126,.7152,.0722));
   x=mix(vec3(l),x,.91);
   x+=mix(vec3(.009,.007,.012),vec3(.004,.003,.002),day)*pow(1.-l,3.);
   gl_FragColor=vec4(x,1.);
   #include <colorspace_fragment>
   float dust=hash(gl_FragCoord.xy+fract(clock*.19)*243.1)-.5;
   gl_FragColor.rgb+=dust*grain*(1.-.52*l);
 }
`;function ip(n,e){let t=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new Tt({uniforms:t,vertexShader:Kv,fragmentShader:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function sp(n){let e=n.extensions.has("EXT_color_buffer_float")?Hi:xn,t=new us(1,1),i=new en(1,1,{type:e,depthTexture:t,samples:Math.min(4,n.capabilities.maxSamples)}),s=[4,12,30].map(()=>new en(1,1,{type:e,depthBuffer:!1})),r=ip(jv,{frame:null,px:new pe,first:1}),o=ip(Qv,{frame:i.texture,zbuf:t,px:new pe,day:0,clock:0,grain:0,focal:1.55,exposure:1,tight:s[0].texture,mid:s[1].texture,haze:s[2].texture}),a=new Je(new Et(2,2),o);a.frustumCulled=!1;let l=new yi(-1,1,1,-1,0,1),c=new pe;function u(){n.getDrawingBufferSize(c),i.setSize(c.x,c.y),s.forEach((d,f)=>{let m=[4,12,30][f];d.setSize(Math.ceil(c.x/m),Math.ceil(c.y/m))}),o.uniforms.px.value.set(1/c.x,1/c.y)}function h(d,f,m,x,g){n.setRenderTarget(i),n.render(d,f);let p=i;a.material=r;for(let v of s){let y=r.uniforms;y.px.value.set(1.38/p.width,1.38/p.height),y.frame.value=p.texture,y.first.value=+(p===i),n.setRenderTarget(v),n.render(a,l),p=v}let b=o.uniforms;b.clock.value=g.steady?0:x*.001,b.day.value=+g.day,b.grain.value=g.steady?.018:.044,b.exposure.value=g.day?.84:1.11,b.focal.value=m,a.material=o,n.setRenderTarget(null),n.render(a,l)}return{resize:u,render:h,dispose(){a.geometry.dispose(),o.dispose(),r.dispose(),i.dispose(),t.dispose(),s.forEach(d=>d.dispose())}}}function rp(n,e,t,i,s,r){let o=new Dl({antialias:!1,alpha:!1,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Na,n.append(o.domElement);let a=new cs,l=new Dt(26,1,.025,9),c=new Nl,u=new yr(o),h=u.fromScene(c,.04);a.environment=h.texture,c.dispose(),u.dispose(),a.background=new Ge("#100c0d");let d=Kf(),f=qf(a),m=np(a),x=sp(o),g=Mf(a),p=Sf(a,m.panes),b=Qf();a.add(b.group);let v=new Je(new Nt(.251,.017,.066),new yt({color:2367003}));v.position.set(0,-.0085,-.039),b.group.add(v);let y=new ho(10201561,8479310,.25),C=new vi(8900351,.88);C.position.set(-1.3,1.35,-1.7);let A=new hr(16759672,1,1.88,.97,.74,2);A.castShadow=!0,A.shadow.mapSize.set(1024,1024),A.shadow.camera.near=.04,A.shadow.camera.far=2.3,A.shadow.bias=-2e-4,A.shadow.normalBias=.0011;let R=new Fn(16751197,.06,.93,2),P=new hr(16760689,.74,1.36,.705,.73,2);P.castShadow=!0,P.shadow.mapSize.set(512,512),P.shadow.camera.near=.08,P.shadow.bias=-4e-4,P.shadow.normalBias=.001;let M=new Fn(16756057,.12,.87,2),S=new Fn(4441054,.13,1.22,2);S.position.set(-.775,.56,-.11);let L=new Fn(16760713,.22,1.15,2);L.position.set(.47,.37,.025);let O=new Fn(6807020,.048,1.35,2);O.position.set(.012,.43,.115);let U=new vi(16768437,0);U.target.position.set(.03,0,.12),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),Object.assign(U.shadow.camera,{left:-1.45,right:1.45,top:1.1,bottom:-1.1,near:.06,far:5}),U.shadow.camera.updateProjectionMatrix(),U.shadow.bias=-2e-4,U.shadow.normalBias=8e-4,U.shadow.autoUpdate=!1,a.add(U,U.target);let H=new vi(16768697,.3);H.position.set(1,1,1),a.add(y,C,A,A.target,P,P.target,R,M,S,H,L,O);let Y,K,z=0,B="quiet",ie=0,le=!0,he=new D,ye=new D,Be=new D,Ee=new pe,_e=new D,Z=new D,I=ch(o.domElement,(N,$)=>{if(!Y)return"";let j=o.domElement.getBoundingClientRect(),re=(T,_,V)=>{let[Q,ae,se]=T;if(Z.set(Q,ae,se).project(l),Math.abs(Z.z)>1)return!1;let Te=.025*9/(9-(Z.z+1)*.5*(9-.025)),fe=j.height*.5*l.projectionMatrix.elements[5]/Te;return Math.abs(N-j.left-j.width*(.5+.5*Z.x))<Math.max(_*fe,15)&&Math.abs($-j.top-j.height*(.5-.5*Z.y))<Math.max(V*fe,15)};if(re([.731,.474,-.43],.076,.128))return"extension";if(e.device!=="tv")return"";if(e.keyboard==="cassette"&&re(new D(.175,.038,.289).applyMatrix4(Y.board).toArray(),.08,.036))return"deckPlay";let we=1/0,Re="";for(let[T,_]of Object.entries(Ai)){if(Z.set(..._.center).multiplyScalar(.001).applyMatrix4(Y.receiver).project(l),Math.abs(Z.z)>1)continue;let V=j.left+j.width*(.5+.5*Z.x),Q=j.top+j.height*(.5-.5*Z.y),ae=Math.hypot(N-V,$-Q),se=.025*9/(9-(Z.z+1)*.5*(9-.025)),Te=Math.max(13,j.height*_.radius*5e-4*l.projectionMatrix.elements[5]/se);ae<=Te&&ae<we&&(Re=T,we=ae)}return Re},t,i),J,ee,ce,Le,ze=0;function E(){let{color:N,device:$,keyboard:j,lamp:re}=e,we=Ns(ee||e.sky),Re=[N,$,j,re].join("/");if(K!==Re){let fe=Of({device:$,color:N,keyboard:j,lamp:re,screenMaterial:d.material,staged:!0});Y?.dispose(),Y=fe,K=Re,a.add(Y.group),A.position.copy(Y.lampPoint),R.position.copy(Y.lampPoint),A.target.position.set(.225,-.025,.082),P.position.copy(A.position),P.position.z-=.105,P.position.y-=.292,P.position.x-=.182,P.target.position.set(.468,.436,-.52);let{position:Ie,quaternion:Pe}=Y.screen;_e.set(0,0,1).applyQuaternion(Pe),M.position.copy(Ie).addScaledVector(_e,.139),M.position.y-=.156;let de=$==="tv";b.group.position.set(de?.116:$==="desktop"?.055:.148,de?.48:$==="desktop"?.504:.397,de?-.059:$==="desktop"?-.045:-.026),b.group.position.applyMatrix4(Y.receiver),b.group.quaternion.copy(Pe),v.visible=de;for(let be of[A,P])be.shadow.autoUpdate=!1,be.shadow.needsUpdate=!0}r?.(ce||e.weather);let T=ee||e.sky,[_,V,Q,ae,se,Te]=uh(T);Y.tune(e),a.environmentIntensity=we?.4:T==="night"?.065:.092,m.panes.material.emissiveIntensity=ae,m.panes.material.emissive.set(V),y.intensity=Q,y.color.set(_),y.groundColor.set(se),C.intensity=we?1.25:T==="night"?.26:.68,C.color.set(_),H.color.set(T==="night"?16772046:_),H.intensity=we?.46:T==="night"?.094:.36,S.color.set(V),S.intensity=.151+Te*.18+(T==="blueHour"?.132:0),U.position.set(-1.68,T==="noon"?1.42:T==="dawn"?.92:.56,-1.23),U.color.set(V),U.intensity=Te*1.6,(J!==T||A.shadow.needsUpdate)&&(U.shadow.needsUpdate=!0),J=T,d.uniforms.sky.value.set(V),M.color.set((ri[e.phosphor]||ri.green)[2]);for(let[fe,Ie]of Object.entries(Uo(e,"tubeCRT")))d.uniforms[fe].value=Ie;d.uniforms.steady.value=+e.steady,d.uniforms.day.value=+we}function W(){let N=n.clientWidth,$=n.clientHeight;!N||!$||(o.setPixelRatio(Math.min(window.devicePixelRatio,1.8,Math.sqrt(4608e3/(N*$)))),l.aspect=N/$,l.fov=2*Math.atan(Math.max(.231,.445/l.aspect))*180/Math.PI,l.updateProjectionMatrix(),o.setSize(N,$,!1),x.resize())}let k=new ResizeObserver(W);k.observe(n),n.addEventListener("pointermove",N=>{let $=n.getBoundingClientRect();Ee.set((N.clientX-$.left)/$.width-.5,(N.clientY-$.top)/$.height-.5)}),n.addEventListener("pointerleave",()=>Ee.set(0,0)),E(),W();function q(N){if(!n.clientWidth||!n.clientHeight){z=N;return}let $=Math.min(.09,Math.max(0,(N-z)/1e3));z=N;let j=(N-ie)/1e3;ze&&N>ze&&(ze=0,ee=ce=Le=void 0,E());let re=B==="powerCycle",we=re||B==="reboot",Re=we||B==="loading",T=j-(re?1.88:we?.73:0);Y.transport(Re&&T>=0&&T<2.8),d.boot(Re&&T>=0&&T<2.8?T/2.8:-1,N);let _=B==="wrongLine"&&j>1.8&&j<3.3?.62:Re&&T<.49&&T>=0?.97-T*1.6:B==="signal"?Math.max(0,1-j/1.26):0,V=we&&T<0?0:B==="blackout"&&j<1.6&&!e.steady?.045:1,Q=B==="lamp"&&j<1.65&&!e.steady?.56+.43*Math.cos(16*j):1,ae=re&&j<2.13||B==="blackout"&&j<1.6,se=e.steady?1:1+.016*Math.sin(3.7*N*.001)+.01*Math.sin(11.78*N*.001)+.007*Math.sin(16.12*N*.001),Te=Le??e.lit?se*Q*(ae?.012:1):0;g.update(N*.001,e,Y,Te,V,J),p(N*.001,ce||e.weather,j,B,e.steady,s);let fe=e.lamp==="banker";Y.setLamp(Te*(fe?1.67:2.85)),A.intensity=Te*(e.day?.23:fe?.67:1.13),L.intensity=Te*(fe?.021:.045),O.intensity=V*(e.day?.008:.025),P.intensity=Te*(fe?1.4:5.75),R.intensity=Te*.112,M.intensity=V*(.098+_*.043+(Re&&T>=0&&T<2.8&&!e.steady?.163:0)),d.uniforms.lamp.value=Te,d.uniforms.lampPos.value.copy(A.position),d.uniforms.pulse.value=_,d.uniforms.time.value=N*.001,d.uniforms.power.value=V,d.draw(o,N),M.intensity*=1+d.uniforms.touch.value*.38*(e.steady?0:1);let Ie=e.steady?1:1-Math.exp(-$*8),Pe=e.zoom;if(Pe){let{width:be,height:We}=Y.screen.userData.size,Ne=e.device==="tv"&&l.aspect>1.08,Me=Math.max(We,be/l.aspect)*(Ne?.865:.686)/Math.tan(l.fov*Math.PI/360);he.copy(Y.screen.position),Ne&&(he.x+=.056,he.y+=.008),ye.copy(he).addScaledVector(_e,Me),Ne?(ye.x-=.254*Me,ye.y-=.051,ye.z+=.048):ye.y+=.014}else he.set(-.012,.224,0),ye.set(-.035,.407,1.795);e.steady||(ye.x+=Ee.x*(Pe?.021:.064),ye.y-=Ee.y*(Pe?.018:.032)),e.steady||(ye.y+=.0044*Math.sin(N*.00151)+.0012*Math.sin(N*.00287),ye.x+=.0054*Math.sin(N*89e-5),ye.z+=.0039*Math.sin(N*.00122),he.y+=.001*Math.sin(N*.00139)),le&&(l.position.copy(ye),Be.copy(he),le=!1),l.position.lerp(ye,Ie),Be.lerp(he,Ie),l.lookAt(Be),b.update(N,B==="clockSlip"&&j<5?e.steady?17:Math.floor(j*11):0,ae,e.steady);let de=B==="phone"||B==="wrongLine";m.ring(de&&j<2.12&&(e.steady||j%1.14<.52)),Y.update($),x.render(a,l,Be.distanceTo(l.position)-.05,N,e)}return o.setAnimationLoop(q),{update:E,currentWeather:()=>ce||e.weather,finish:d.finish,hit:d.hit,setPhoto:f.setPhoto,photos:f.prints.map(N=>N.image),paint:d.paint,key:(N,$)=>Y.keyDown(N,$),event(N,$=!1){N==="quiet"&&ze||($&&(ze=performance.now()+8500,oi.includes(N)&&(ee=N),["clear","rain","storm"].includes(N)&&(ce=N),(N==="lampOff"||N==="lampOn")&&(Le=N==="lampOn"),E()),B=N,ie=performance.now())},dispose(){o.setAnimationLoop(null),I(),g.dispose(),f.dispose(),k.disconnect(),Y.dispose(),d.dispose(),h.dispose(),m.dispose(),b.dispose(),x.dispose(),A.shadow.dispose(),P.shadow.dispose(),U.shadow.dispose(),v.geometry.dispose(),v.material.dispose();let N=new Set;a.traverse($=>{$.isMesh&&(N.add($.geometry),N.add($.material),$.material.map&&N.add($.material.map))});for(let $ of N)$.dispose();o.dispose(),o.domElement.remove()}}}var op=Math.PI*2;function Tn(n,e,t){let i=n.createBuffer(1,Math.ceil(e*32e3),32e3),s=i.getChannelData(0),r=55919;function o(l,c,u,h,d=h,f=6,m=55e-5){let x=Math.round(l*32e3),g=Math.min(Math.round(c*32e3),s.length-x),p=0,b=0,v=0,y=u,C=Math.exp(-f/g);for(let A=0;A<g;A++){let R=h+(d-h)*A/g,P;h<0?(r=Math.imul(r,1664525)+1013904223>>>0,b+=(r/2147483648-1-b)*Math.min(.95,-op*R/32e3),v+=(b-v)*.043,P=b-v):(p+=op*R/32e3,P=Math.sin(p)),s[x+A]+=P*y*Math.min(1,A/(m*32e3),(g-A-1)/100),y*=C}}function a(l,c,u){o(l,.033,.58*u,-4400,-800),o(l,.052,.34*u,c,c*.72),o(l+.004,.11,.26*u,c*.42,c*.39)}return t(o,a),i}function e_(n,e,t,i){let s=t!=="normal",r=t==="space",o=(e?1.13:.93)*(r?.69:s?.82:1);return Tn(n,.34,(a,l)=>{let c=i?.007:.002,u=i?s?1.13:.92:.59;a(0,.018,.15,-2300,-700),l(c,(i?720:1030)*o,u),a(c,.021,.16*u,1740*o,980*o),a(c,e?.19:.101,.088*u,1370*o,1358*o),a(c+.001,e?.23:.12,(e?.056:.027)*u,2130*o),i?(l(.014,434*o,.63*u),a(.015,.118,s?.28:.13,184*o,152*o)):(a(.004,.044,.093,785*o,1520*o),a(.01,.16,.049,1756*o,1764*o),a(.012,.018,.19,-3700,-840)),s&&(l(.019,r?319:378,.4*u),a(.025,.098,.075*u,r?520:806),i&&!r&&l(.035,680,.28)),a(.018,.29,(s?.12:.061)*u,102,99),a(.023,.16,.05*u,251)})}function t_(n,e){e(0,525,.61),n(.003,.42,.16,74,124,3,.017),n(.007,.38,.061,156,239,2),n(.016,.447,.22,-980,-3700,2,.01),n(.18,.28,.049,925,1128,3,.032),e(.49,346,.67),e(.522,528,.31),n(.5,2.12,.04,71,72.6,.18,.055),n(.53,2.09,.052,-3450,-2580,.27,.046),n(.56,.26,.06,808,818,.1,.008),n(.56,.26,.016,1616,1636,.2,.008);for(let t=0;t<7;t++){let i=.845+t*.25;n(i,.19,.035,-1650,-4480,.6);for(let s=0;s<10;s++){let r=t*83+617>>s&1?1390:895;n(i+s*.0185,.0185,.047,r,r+6,.08,.002)}}e(2.61,460,.46),n(2.65,.148,.105,932,932,4),n(2.65,.13,.024,1864)}function n_(n,e){if(e==="thunder")return Tn(n,4.8,(t,i)=>{i(.43,112,.48),t(.42,1,.6,-980,-140,5,.013),t(.54,3.4,.38,76,27,4,.041);for(let s=0;s<11;s++)t(.5+s*.21,1.75,.72/(s+1)**.46,-270-105*(s%3),-56,4,.08)});if(e==="footsteps"||e==="apparition")return Tn(n,3.52,(t,i)=>{for(let s=0;s<5;s++){let r=[0,.74,1.3,2.12,2.64][s],o=s%2?88:74;i(r,o*2,.28+s*.1),t(r,.48,.11+s*.04,o,o*.8),t(r+.1,.23,.17,-820,-270,5,.042)}});if(e==="clockSlip")return Tn(n,4.88,(t,i)=>{for(let s=0;s<25;s++)i(.19*s,960-18*s,.31)});if(e==="wrongLine")return Tn(n,3.6,(t,i)=>{for(let s of[0,.17,.33,.5,1.12,1.28,1.44,1.6])t(s,.39,.21,1132,1102);i(1.84,345,.85),t(1.89,1.59,.25,-2755,-322);for(let s of[425,479])t(2.07,1.4,.069,s,s,1)});if(e==="loading")return Tn(n,2.8,t_);if(e==="reboot"||e==="blackout")return Tn(n,.73,(t,i)=>{i(0,416,.94),i(.019,257,.65),t(.01,.36,.12,618,48),e==="reboot"&&(t(.024,.67,.35,57,48,4,.022),t(.024,.58,.22,114,96,4,.014),t(.027,.34,.085,228,192,4,.01),t(.02,.38,.31,-1220,-330,4))});if(e==="knock")return Tn(n,.76,(t,i)=>{for(let[s,r]of[[0,142],[.32,129]])i(s,r*2.3,.72),t(s,.34,.39,r,r*.85),t(s+.013,.22,.17,r*1.57)});if(e==="signal")return Tn(n,1.28,t=>{t(0,1.26,.41,-3800,-290,3);for(let i=0;i<8;i++){let s=58+i%3;t(i*.15,.16,.105-.011*i,s*2,s*1.8,2),t(i*.15,.14,.06-.006*i,s*4,s*3.6,3)}});if(e==="lamp"||e==="lampOn"||e==="lampOff")return Tn(n,e==="lamp"?1.58:.2,(t,i)=>{if(i(0,e==="lampOff"?443:618,.84),i(.029,373,.37),e==="lamp")for(let s of[.18,.52,.86,1.22])t(s,.24,.12,100,89),t(s,.16,.09,-2050,-700)});if(e==="phone")return Tn(n,2.12,(t,i)=>{for(let s of[0,.16,.32,.48,1.12,1.28,1.44,1.6])i(s,602,.16),t(s,.48,.135,1010,1008),t(s,.37,.1,1272,1274)});if(e==="dawn")return Tn(n,1.02,t=>{for(let i of[0,.33,.66])t(i,.24,.066,1510,2450,3,.021)})}function ap(){let n,e,t=!1,i=!1,s=new Map,r=new Set;function o(){if(!(i||!window.AudioContext)){if(!n){n=new window.AudioContext,e=n.createGain(),e.gain.value=t?0:.33;let x=n.createWaveShaper();x.curve=Float32Array.from({length:1025},(g,p)=>.71*Math.tanh((p-512)/364)),e.connect(x).connect(n.destination)}n.state==="suspended"&&n.resume().catch(()=>{})}}function a(x,g,p,b=1,v=!1){let y=n.createBufferSource(),C=n.createStereoPanner();y.buffer=x,y.playbackRate.value=b,C.pan.value=p,y.connect(C).connect(e);let A={source:y,transport:v};r.add(A),y.onended=()=>{r.delete(A),y.disconnect(),C.disconnect()},y.start(g)}function l(x,g="",p=!0){if(!n||t||i)return;let b=g==="Space"?"space":/^(Enter|NumpadEnter|Return)$/.test(g)?"return":"normal",v=[x==="F",b,p].join("/");s.has(v)||s.set(v,e_(n,x==="F",b,p));let y=g.startsWith("Key")?"QAZWSXEDCRFVTGBYHNUJMIKOLP".indexOf(g[3]):-1,C=b==="return"?.26:y<0?0:(y-12)*.019,A=1+.21*C+(Math.random()-.5)*.05;a(s.get(v),n.currentTime,C,A)}let c,u="clear";function h(x){if(!(!n||i)&&!(u===x&&(c||x==="clear"))&&(u=x,c&&(c.stop(),c.disconnect(),c=null),!(x==="clear"||t))){if(!s.has("rain")){let g=n.createBuffer(1,192e3,32e3),p=g.getChannelData(0),b=0;for(let v=0;v<p.length;v++)b=b*.78+(Math.random()-.5)*.073,p[v]=b+.013*(Math.random()-.5);for(let v=0;v<800;v++){let y=Math.floor(Math.random()*p.length),C=.1+Math.random()*.55;for(let A=0;A<870;A++)p[(y+A)%p.length]+=.026*Math.sin(C*A)*Math.exp(-A/173)}s.set("rain",g)}c=n.createBufferSource(),c.loop=!0,c.buffer=s.get("rain"),c.playbackRate.value=x==="storm"?1.16:.88,c.connect(e),c.start()}}function d(x){if(!n||t||i||x==="quiet")return;let g=x==="powerCycle";g&&(x="reboot");let p=x==="reboot",b=x==="loading",v=p?[x,"loading"]:[x];for(let A of v)if(!s.has(A)){let R=n_(n,A);if(!R)return;s.set(A,R)}let y=n.currentTime;if(p||b||x==="blackout")for(let A of r)A.transport&&A.source.stop(y);let C={knock:-.77,phone:.52,dawn:-.58,lamp:-.62,lampOn:-.62,lampOff:-.62};a(s.get(x),y,C[x]??0,1,p||b),p&&a(s.get("loading"),y+(g?1.88:.73),0,1,!0)}function f(x){if(t!==x&&(t=x,t&&c&&(c.stop(),c.disconnect(),c=null),t||h(u),!(!n||i)&&(e.gain.setTargetAtTime(t?0:.33,n.currentTime,.005),t)))for(let g of r)g.source.stop(n.currentTime+.025)}function m(){i||(i=!0,r.clear(),s.clear(),n?.close().catch(()=>{}))}return{unlock:o,fx:d,key:l,mute:f,dispose:m,rain:h}}var As=8,Fu=32768,un=512*1024,Vl=16384,lp="nightdesk/1",cp=new TextEncoder,Zt=n=>{if(!n)throw new Error("protocol")},up=n=>Number.isInteger(n)&&n>=0&&n<As,hp=(n,e)=>Number.isSafeInteger(e?.turn)&&e.turn>=0&&!!Ht(n,e.node);function dp({order:n,director:e},t){let i=e?n.slice(1):n;return i[(i.indexOf(t)+1)%i.length]??0}function fp(n,e){return Zt(n?.type==="cue"&&Number.isSafeInteger(n.id)&&n.id===e+1&&Object.keys(n).length===3&&Os.includes(n.fx)),n.fx}function pp(n,e,t=!1){return Zt(hp(n,e)),{book:n,state:{node:e.node,turn:e.turn},me:0,order:[0],actor:0,director:t}}function mp(n){let e=Array.from({length:As},(t,i)=>i).find(t=>!n.order.includes(t));return Zt(up(e)),n.order.push(e),n.director&&n.actor===0&&(n.actor=e),e}function gp(n,e){Zt(e!==0&&n.order.includes(e)),n.actor===e&&(n.actor=n.order.length===2?0:dp(n,e)),n.order=n.order.filter(t=>t!==e)}function xp({order:n,actor:e,state:t,director:i},s){return{type:"seats",director:i,order:[...n],actor:e,state:{...t},me:s}}function yp(n,e,{order:t,actor:i,state:s,me:r,director:o=!1}){return Zt(typeof o=="boolean"&&(!o||i!==0)&&(!e||o===e.director)),Zt(Array.isArray(t)&&t.length<=As&&t.every(up)&&t[0]===0&&new Set(t).size===t.length&&r!==0&&t.includes(r)&&t.includes(i)),Zt(hp(n,s)),e&&Zt(e.me===r&&e.state.node===s.node&&e.state.turn===s.turn),{book:n,me:r,order:t,director:o,actor:i,state:{node:s.node,turn:s.turn}}}function Ou(n,e){return!!n&&n.order.length>=2&&n.actor===e&&n.state.turn<Number.MAX_SAFE_INTEGER&&Ht(n.book,n.state.node).choices.length>0}function Bu(n,e,t){if(!Ou(n,e))return!1;let i=ks(n.book,n.state,t);return i?(n.state=i,n.actor=dp(n,e),!0):!1}function vp(n,{type:e,sdp:t}){let i=JSON.stringify({protocol:lp,link:n,type:e,sdp:t});return Hl(i,e,n),i}function Hl(n,e,t){Zt(typeof n=="string"&&n.length<=Fu);let i=JSON.parse(n);Zt(i?.protocol===lp&&typeof i.link=="string"&&/^[0-9a-f]{32}$/.test(i.link)&&(!t||t===i.link)&&i.type===e&&typeof i.sdp=="string");let s=i.sdp.match(/^m=.*$/gm);return Zt(s?.length===1&&/^m=application \d+ (?:UDP\/)?DTLS\/SCTP /.test(s[0])),Zt(/^a=candidate:/m.test(i.sdp)),{link:i.link,description:{type:e,sdp:i.sdp}}}function ku(n){Zt(typeof n=="string"&&n.length<=1024&&cp.encode(n).length<=1024);let e=JSON.parse(n);return Zt(typeof e?.type=="string"),e}function _p(n){let e=cp.encode(JSON.stringify(n));if(e.length>un)throw new Error("tooLarge");return e}function bp(n){if(n>un)throw new Error("tooLarge");Zt(Number.isInteger(n)&&n>0);let e=new Uint8Array(n),t=0;return i=>(Zt(i instanceof ArrayBuffer&&i.byteLength===Math.min(Vl,n-t)&&t<n),e.set(new Uint8Array(i),t),t+=i.byteLength,t===n?Ci(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))):null)}var i_={animation:["动态信号与场景","映像と室内の動き","Animate signal & room"],pausedBeam:["减弱动态已开启：噪点静止，扫带与镜头晃动暂停。","動きを抑えています。走査の乱れと視点の揺れは停止中です。","Motion reduced: grain is still and tracking is paused."],weather:["窗外天气","窓の天気","Weather"],clear:["晴朗","晴れ","Clear"],rain:["下雨","雨","Rain"],storm:["雷雨","雷雨","Thunderstorm"],thunder:["一声惊雷","雷鳴","Thunderclap"],cassette:["磁带电脑 · M84","カセット一体型 M84","M84 tape computer"],deckPlay:["播放磁带","テープ再生","Play tape"],powerCycle:["房间断电重启","停電と復電","Room power cycle"],clockSlip:["时钟倒走","時計の逆行","Rewinding clock"],footsteps:["走廊脚步","廊下の足音","Hallway footsteps"],apparition:["窗边人影","窓の人影","Figure at window"],wrongLine:["空号回拨","無人の折り返し","Dead line callback"],extension:["分机 317 · 联机","内線 317 · 通信","Extension 317 · Connect"],cupPhoto:["换杯身图案","カップの絵柄","Mug artwork"],sky:["窗外光线","窓の光","Window"],blueHour:["破晓冷蓝","薄明","Blue hour"],noon:["正午","正午","Noon"],sunset:["夕阳","夕暮れ","Sunset"],emerald:["窗外绿光","緑の光","Green spill"],violet:["窗外紫光","紫の光","Violet spill"],red:["窗外红光","赤い光","Red spill"],size:["字号","文字サイズ","Size"],font:["字体","書体","Font"],phosphor:["荧光色","発光色","Phosphor"],pixel:["像素","ピクセル","Pixel"],sans:["黑体","ゴシック","Sans"],serif:["宋体","明朝","Serif"],mono:["等宽","等幅","Mono"],cyan:["冰蓝","アイスブルー","Ice"],rose:["珊瑚红","珊瑚色","Coral"],power:["重启电视","再起動","Reboot TV"],rate:["出字速度","表示速度","Text speed"],instant:["立即","即時","Instant"],slow:["慢","低速","Slow"],normal:["标准","標準","Normal"],fast:["快","高速","Fast"],dialHelp:["点墙上电话可联机。电视可配 M84 磁带电脑，点磁带读带。转动旋钮：大旋钮调字号，左下换字体，右下换荧光色。点羽翼或按住 Shift 转右下旋钮换壳色，红键重启。","大：文字サイズ／左：書体／右：発光色。翼は本体色、赤ボタンは再起動。","Turn the large dial for size, left for font, right for phosphor. Click the wings for case colour or red for reboot."],full:["全屏","全画面","Fullscreen"],cinemaHelp:["隐藏界面，直接打字 · Esc 或双击退出 · PgDn 翻页","Esc またはダブルクリックで戻る","Type directly · Esc or double-click to return · PgDn for next page"],cinema:["沉浸","没入","Immersive"],exitCinema:["退出沉浸","戻る","Exit"],album:["桌面相册","写真立て","Desk album"],equipment:["书桌设备","機材設定","Equipment"],optics:["显像管调校","ブラウン管の調整","CRT tuning"],editorCRT:["编辑器","エディター","Editor"],tubeCRT:["小电视","テレビ","TV"],bypass:["全关","オフ","Off"],soft:["柔和","ソフト","Soft"],classic:["经典","標準","Classic"],worn:["旧磁带","古いテープ","Worn"],scan:["扫描线","走査線","Scanlines"],curve:["屏幕曲率","画面の湾曲","Curvature"],sync:["信号失真","信号の乱れ","Distortion"],fringe:["色散","色ずれ","RGB split"],bloom:["辉光强度","発光","Glow"],grain:["颗粒噪点","粒状ノイズ","Grain"],shade:["边缘暗角","周辺減光","Vignette"],opticsNote:["编辑器和电视可分别开关，共用强度。设为 0 即可单独关闭。只保存在本机，不随剧本分享。","適用先ごとに切り替えられます。強さは共通で、0 はオフ。この端末にのみ保存します。","Separate switches, shared levels. Set any slider to zero to disable it. Stored on this device, not in the story."],suggest:["你是说？ · 选词后再发送","候補 · 選んでから送信","Did you mean? · Fill, then send"],play:["放映室","上映室","Play"],edit:["剧本编辑","脚本編集","Write"],gear:["设备与相册","機材","Rig"],book:["剧本语言","物語の言語","Story language"],ui:["界面语言","表示言語","Interface language"],load:["载入放映室","上映する","Load & play"],export:["下载剧本","脚本を保存","Download"],import:["导入剧本","脚本を開く","Import"],copy:["复制分享链接","共有リンクをコピー","Share link"],copied:["分享链接已复制","共有リンクをコピーしました","Link copied"],copyFail:["请先下载剧本文件分享","ファイルを保存して共有してください","Share the downloaded file instead"],title:["剧本名称","作品名","Title"],node:["段落","場面","Passage"],body:["正文","本文","Story text"],words:["指令与别名（用 、 或 | 分隔）","コマンドと別名（| 区切り）","Command aliases (separate with |)"],to:["跳转至","移動先","Go to"],fx:["进入时触发","開始時の効果","On entry"],add:["添加段落","場面を追加","Add passage"],link:["添加分支","選択肢を追加","Add branch"],remove:["删除","削除","Remove"],new:["新建剧本","新規作成","New story"],confirm:["替换当前剧本？请先下载想保留的内容。","編集中の作品を置き換えますか？必要な場合は先に保存してください。","Replace this story? Download it first to keep it."],sample:["载入范例","サンプル","Example"],invalid:["检查空白、重复指令、孤立段落或缺失目标。","空欄・重複した指示・未接続の場面・移動先を確認してください。","Check empty fields, duplicate commands and broken or unreachable links."],fallback:["缺译时显示原文","未翻訳は原文を表示","Missing text uses the original"],lang:["译文","翻訳","Translation"],first:["开头","冒頭","Start"],turn:["回合","ターン","Turn"],again:["重新开始","最初から","Restart"],send:["发送","送信","Send"],input:["输入你的行动…","行動を入力…","What do you do?"],end:["完","終","End"],hint:["提示","ヒント","Hints"],more:["翻页","次へ","Next page"],appearance:["外观","外観","Appearance"],day:["日间","昼","Day"],night:["夜间","夜","Night"],green:["荧光绿","蛍光グリーン","Phosphor"],amber:["琥珀黄","琥珀色","Amber"],paper:["象牙白","アイボリー","Ivory"],mode:["窗外","窓の外","Outside"],device:["显示设备","端末","Display"],tv:["显像管电视","ブラウン管テレビ","CRT television"],desktop:["分体台式机","デスクトップ","Desktop"],portable:["双软驱便携机","ポータブル機","Twin-drive portable"],color:["外壳颜色","筐体色","Enamel"],deskLamp:["台灯","卓上灯","Desk lamp"],banker:["绿玻璃银行灯","緑のバンカーズランプ","Green banker’s lamp"],task:["弯臂工作灯","アームライト","Task light"],switch:["点亮台灯","ランプ点灯","Lamp on"],keyboard:["键盘","キーボード","Keyboard"],mute:["静音","ミュート","Mute"],steady:["减弱闪烁","点滅を抑える","Reduce flicker"],focus:["放大屏幕","画面拡大","Zoom in"],wide:["显示书桌","机に戻る","Desk view"],flat:["当前使用平面阅读模式","平面表示モード","Text-only mode"],lampOff:["熄灯","ランプ消灯","Lamp off"],lampOn:["亮灯","ランプ点灯","Lamp on"],reboot:["电视重启","テレビ再起動","Restart CRT"],loading:["磁带加载","テープ読込","Load tape"],connect:["联机","通信","Connect"],source:["本机照片","端末の写真","Local photos"],resetArt:["还原","元に戻す","Reset"],photos:["相框和杯身图案仅保存在本机，不随剧本或联机发送。","写真とカップの絵柄はこの端末だけに保存されます。","Photos and mug artwork stay on this device, including during multiplayer."],photoError:["请选择 8 MB 以内的 PNG、JPEG 或 WebP，并允许本站保存数据。","8 MB 以下の PNG・JPEG・WebP を選び、保存を許可してください。","Allow local storage and choose PNG, JPEG or WebP up to 8 MB."],locked:["请先离开联机房间。","先に通信を終了してください。","Leave the session first."],sound:["声音","サウンド","Sound"],close:["关闭","閉じる","Close"],boot:["正在读取磁带","テープ読込中","LOADING TAPE"],ready:["等候输入","入力待ち","Ready"],monitor:["终端","端末","Terminal"],remote:["等待其他玩家","ほかの人の番です","Waiting for another player"],press:["点击放大屏幕切近景","画面を押して拡大","Tap screen to zoom"],excerpt:["显示文字稿","本文を表示","Transcript"],leftPhoto:["换左相框","左の写真立て","Left frame"],rightPhoto:["换右相框","右の写真立て","Right frame"],quiet:["无","なし","None"],knock:["两下敲击","ノック 2 回","Two knocks"],lamp:["台灯闪烁","ランプの揺らぎ","Lamp flicker"],signal:["信号干扰","映像の乱れ","Interference"],phone:["电话铃声","電話のベル","Telephone"],dawn:["天亮","夜明け","Dawn"],blackout:["断电","停電","Power cut"]},Mp=Object.fromEntries(Object.keys(In).map((n,e)=>[n,Object.fromEntries(Object.entries(i_).map(([t,i])=>[t,i[e]]))])),Xi=(n,e)=>Mp[n]?.[e]||Mp.en[e]||e;var s_={directors:["创建时只当导演，不参与轮流输入","作成時は演出のみ（手番なし）","Host as director only · skip my turns"],roleD:["导演","演出","Director"],receive:["加入时接收房主声光事件（可随时关闭）","ホストの音と光の演出を受け取る（変更可）","Allow host effects when joining (change anytime)"],desk:["分机 317  /  导演台","内線 317  /  演出卓","EXT. 317  /  CUE DESK"],who:["接收者","宛先","To"],which:["环境事件","演出","Cue"],all:["所有已开启的玩家","有効な全員","All opted-in players"],fire:["触发","送信","Send cue"],off:["拒收","受信オフ","Off"],old:["需更新","要更新","Update needed"],tip:["仅改变对方房间，不显示指令、不占回合。每位玩家间隔 3.5 秒。","受信側のみ。手番は進みません。間隔は一人 3.5 秒。","Remote room only. No text or turn spent. 3.5 s cooldown per player."],dispatched:["事件已发出 · 人数 ","送信人数：","Dispatched · players: "],wait:["无人可接收，或事件仍在冷却。","対象なし、または待機中です。","No recipients ready or still cooling down."],layout:["房主逐人邀请，最多 7 位来宾。按加入顺序轮流，离线跳过。房主离开后各自保留当前进度，可重新建房。","招待は一人ずつ、最大 7 名。参加順で、離脱者は飛ばします。ホスト退出後は各自の進行から再開できます。","Invite up to 7 guests individually. Turns follow join order and skip leavers. If the host leaves, continue locally or host again."],solo:["单机 · 可供 2–8 人直连","ソロ · 2～8 人で直接接続","Solo · 2–8 players over a direct connection"],host:["房主","ホスト","Host"],guest:["玩家","プレイヤー","Player"],online:["人在线","人が参加中","online"],yours:["轮到你了","あなたの番","Your turn"],next:["轮到","次の手番：","Playing: "],waiting:["等待玩家加入","参加者を待っています","Waiting for players"],sent:["等待房主确认行动…","ホストの確認待ち…","Waiting for confirmation…"],end:["已到结局 · 离开联机后可重开","終了 · 退出すると再開できます","The end · Leave to restart"],invite:["创建邀请","招待を作る","Create invitation"],another:["再邀请一人","もう一人招待","Invite another player"],join:["生成答复并加入","返信を作って参加","Create reply & join"],accept:["确认答复","返信を確定","Accept reply"],cancel:["取消邀请","招待を取り消す","Cancel invitation"],leave:["退出联机","退出する","Leave session"],input:["收到的邀请","届いた招待","Invitation from host"],reply:["收到的答复","届いた返信","Reply from guest"],offer:["将此邀请私发给一人，再粘贴对方答复。","この招待を一人に送り、届いた返信を貼り付けてください。","Send this invitation privately to one player, then paste their reply."],answer:["将此答复发回房主，等房主确认。","この返信をホストに送り、確認を待ってください。","Send this reply back to the host and wait for confirmation."],copy:["复制","コピー","Copy"],copied:["已复制","コピーしました","Copied"],manual:["请手动复制选中的连接码。","選択されたコードを手動でコピーしてください。","Copy the selected code manually."],stun:["使用 Google 公共 STUN（向其发送 IP 地址）","Google 公開 STUN を使用（IP アドレスを送信）","Use Google public STUN (shares your IP with Google)"],privacy:["仅与信任的人交换连接码，直连会暴露网络地址。房主共享当前完整剧本和进度。加入会替换当前游玩内容，请先保存。","信頼できる相手とだけコードを交換してください。直接接続では通信先に IP アドレスが伝わります。ホストは脚本全体と進行状況を共有します。参加するとプレイ中の作品が置き換わるので、先に保存してください。","Exchange codes only with trusted players. A direct connection can reveal network addresses. Hosting shares the full story and progress. Joining replaces your current game; save it first."],help:["默认无需服务器。跨网络时双方可勾选 STUN 后重试；部分 NAT 下仍可能失败。断线后由房主重新邀请。","初期設定ではサーバー不要。別の回線なら両者で STUN を有効にして再試行できます。NAT によっては接続できません。切断後はホストが再招待します。","No server by default. Across networks, both players can opt into STUN and retry. Some NATs still block direct play. To reconnect, ask the host for a new invitation."],unsupported:["此浏览器缺少 WebRTC 支持。","このブラウザーでは WebRTC が使えません。","WebRTC is unavailable in this browser."],gather:["正在生成连接码…","コードを作成中…","Preparing a connection code…"],connecting:["正在连接…","接続中…","Connecting…"],syncing:["同步剧本中…","脚本を同期中…","Syncing story…"],connected:["玩家已连入","接続しました","Connected"],lost:["连接中断，正在重试…","接続が途切れました。再試行中…","Connection interrupted. Retrying…"],dropped:["有玩家离线。可重新邀请。","参加者が退出しました。再招待できます。","A player disconnected. You can invite them again."],disconnected:["已断线。请向房主索取新邀请。","切断されました。新しい招待を受け取ってください。","Disconnected. Ask the host for a new invitation."],invalid:["连接码无效或与本次邀请不符。","無効なコード、または別の招待への返信です。","Invalid code or a reply to a different invitation."],failed:["连接失败，请用新邀请重试。","接続失敗。新しい招待で再試行してください。","Connection failed. Try a new invitation."],protocol:["联机数据有误，已断开此连接。","受信データが不正なため接続を閉じました。","Invalid session data. Connection closed."],tooLarge:["联机剧本上限为 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Multiplayer stories are limited to 512 KiB (UTF-8)."],rejected:["行动未生效，请核对回合和指令。","手番とコマンドを確認してください。","Move rejected. Check your turn and command."]};function Sp(n,e,t){let i=Ee=>s_[Ee][{"zh-Hans":0,ja:1,en:2}[e()]??2];function s(Ee,_e,Z,I){let J=document.createElement(Ee);return Z&&(J.dataset.peer=Z),I&&(J.className=I),_e.append(J),J}function r(Ee,_e){let Z=s("button",Ee,_e);return Z.type="button",t[_e]&&Z.addEventListener("click",t[_e]),Z}function o(Ee,_e){let Z=s("div",n,null,"peer-field"),I=s("label",Z),J=s("span",I),ee=s("textarea",I,Ee);return Object.assign(ee,{readOnly:_e,spellcheck:!1,rows:3,maxLength:Fu+1,autocomplete:"off",dir:"ltr"}),ee.setAttribute("autocapitalize","off"),{group:Z,title:J,area:ee}}let a=s("p",n,"status","peer-status");a.setAttribute("role","status");let l=s("p",n,null,"peer-note"),c=s("p",n,null,"peer-note"),u=(Ee,_e)=>{let Z=s("label",n,null,"peer-stun"),I=s("input",Z,Ee),J=s("span",Z);return I.type="checkbox",I.autocomplete="off",I.checked=_e,{row:Z,box:I,caption:J}},h=u("director",!1),d=u("receive",!0);d.box.addEventListener("change",t.permission);let f=s("fieldset",n,"desk"),m=s("legend",f),x=s("div",f,"players","peer-line"),g=Ee=>{let _e=s("label",f),Z=s("span",_e),I=s("select",_e,Ee);return{title:Z,menu:I}},p=g("target"),b=g("effect"),v=r(f,"fire"),y=s("p",f,null,"peer-note"),C=s("output",f,"receipt");C.setAttribute("aria-live","polite");function A(Ee){C.textContent=Ee?i("dispatched")+Ee:i("wait")}function R(Ee,_e,Z){Ee.title.textContent=i(_e);let I=Ee.menu,J=I.value,ee=I.dataset.lost==="1"||!!J&&!Z.some(ce=>ce[0]===J);if(I.dataset.lost=ee?"1":"0",!!I.replaceChildren){I.replaceChildren();for(let[ce,Le,ze]of Z){let E=s("option",I);E.value=ce,E.textContent=Le,E.disabled=!!ze}I.value=ee?"":J||Z[0][0]}}function P(){v.disabled=!p.menu.value||!!p.menu.selectedOptions?.[0]?.disabled}p.menu.addEventListener("change",()=>{p.menu.dataset.lost="0",P()}),v.onclick=()=>t.direct(p.menu.value,b.menu.value);let M=s("label",n,null,"peer-stun"),S=s("input",M,"stun"),L=s("span",M);S.type="checkbox",S.autocomplete="off";let O=s("div",n,null,"peer-actions"),U=r(O,"invite"),H=o("output",!0),Y=r(H.group,"copy"),K=o("input",!1),z=s("div",n,null,"peer-actions"),B=r(z,"join"),ie=r(z,"accept"),le=r(z,"cancel"),he=r(z,"leave"),ye=s("p",n,null,"peer-note");function Be({role:Ee,room:_e,pending:Z,sending:I,notice:J,supported:ee,seats:ce}){let Le=Ee==="host",ze=!Ee,E=Z?.phase,W=E&&E!=="offer"&&E!=="answer",k=_e?.order.length>=As,q=i("solo");if(_e){let N=_e.order.length===1?i("waiting"):I?i("sent"):_e.actor===_e.me?i("yours"):i("next")+"P"+(_e.actor+1);q=i(Le&&_e.director?"roleD":Ee)+" P"+(_e.me+1)+" · "+_e.order.length+" "+i("online")+" · "+N}else ze||(q=i(Ee));if(ee||(q=i("unsupported")),J==="end"&&(q=i("end")),a.textContent=[q,W?i(E):"",J&&J!=="end"?i(J):""].filter(Boolean).join(" · "),c.textContent=i("layout"),h.row.hidden=!ze||!ee,h.caption.textContent=i("directors"),d.row.hidden=Le||!ee,d.caption.textContent=i("receive"),f.hidden=!Le||!ce.length,f.hidden)C.textContent="",p.menu.value="",p.menu.dataset.lost="0";else{m.textContent=i("desk"),x.textContent=_e.order.map($=>(_e.actor===$?"▶ ":"")+"P"+($+1)+($===0?" "+i(_e.director?"roleD":"host"):"")).join("  ·  ");let N=ce.map($=>[String($.id),"P"+($.id+1)+($.enabled?"":" / "+i($.stage?"off":"old")),!$.enabled]);R(p,"who",[["all",i("all"),!ce.some($=>$.enabled)],...N]),R(b,"which",Os.map($=>[$,Xi(e(),$)])),v.textContent=i("fire"),y.textContent=i("tip"),P()}l.hidden=!ze,l.textContent=i("privacy"),ye.textContent=i("help"),M.hidden=!ee||!!Z||!ze&&!Le||k,L.textContent=i("stun"),O.hidden=M.hidden,U.textContent=i(Le?"another":"invite"),H.group.hidden=!Z?.code,H.area.value!==(Z?.code||"")&&(H.area.value=Z?.code||""),H.title.textContent=i(Le?"offer":"answer"),Y.textContent=i("copy"),K.group.hidden=!ee||!ze&&E!=="offer",K.title.textContent=i(Le?"reply":"input"),B.hidden=!ee||!ze,ie.hidden=E!=="offer",le.hidden=!Le||!Z,he.hidden=ze;for(let N of[B,ie,le,he])N.textContent=i(N.dataset.peer);return a.textContent}return{input:K.area,output:H.area,stun:S,draw:Be,director:h.box,receive:d.box,receipt:A}}var wp="nightdesk/1",r_=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Tp=n=>({turn:n?.turn,from:n?.from,edge:n?.edge}),Cs=(n,e)=>{if(n.channel.bufferedAmount>1024*1024)throw new Error("backlog");n.channel.send(JSON.stringify(e))};function Ep({container:n,getLocale:e,getBook:t,getState:i,onState:s,onStatus:r,onCue:o=()=>{}}){let a=typeof RTCPeerConnection=="function",l=new Set,c=null,u=null,h=null,d=null,f=!1,m="",x=()=>c!==null,g=()=>!x()||!f&&Ou(u,u?.me),p=Sp(n,e,{invite:Be,join:Ee,copy:Z,accept:_e,leave:M,cancel:S,direct:A,permission:C});function b(){let I=u&&!Ht(u.book,u.state.node).choices.length,J=Array.from(l).filter(ee=>ee.seat!==null).map(ee=>({id:ee.seat,enabled:ee.enabled,stage:ee.stage}));return p.draw({role:c,room:u,pending:h,sending:f,seats:J,notice:I?"end":m,supported:a})}function v(I=""){m=I,r(b())}function y(I=""){f=!1,s(u.book,{...u.state}),v(I)}function C(){let[I]=l;if(c==="guest"&&I?.stage&&I.book)try{Cs(I,{type:"receive",enabled:p.receive.checked})}catch{O(I)}}function A(I,J){if(c!=="host"||!u||!Os.includes(J))return!1;let ee=0;for(let ce of l){if(!ce.stage||!ce.enabled||ce.seat===null||!(I==="all"||I===String(ce.seat)))continue;let Le=performance.now();if(!(Le-ce.lastSent<3500))try{Cs(ce,{type:"cue",fx:J,id:ce.sent+1}),ce.sent++,ce.lastSent=Le,ee++}catch{O(ce)}}return p.receipt(ee),ee>0}function R(I){l.delete(I),clearTimeout(I.deadline),clearTimeout(I.grace),I.stopGather?.(),I.channel?.close(),I.pc.close(),I.code="",h===I&&(h=null,p.input.value="")}function P(I){for(let J of l)R(J);c=u=h=d=null,f=!1,p.input.value="",v(I)}function M(){P("")}function S(){h&&L(h,"")}function L(I,J){if(!l.has(I))return;let ee=I.seat!==null;if(c==="guest"||!ee&&l.size===1)return P(J);R(I),ee&&(gp(u,I.seat),U()),v(J)}function O(I){L(I,I.seat===null?"failed":c==="host"?"dropped":"disconnected")}function U(I){let J=[];for(let ee of l)if(ee.seat!==null)try{Cs(ee,I||xp(u,ee.seat))}catch{J.push(ee)}for(let ee of J)O(ee)}function H(I,J){return Bu(u,I,J)?(U({type:"move",event:Tp(J)}),y(),!0):!1}function Y(I){if(!x()||!g()||!ks(u.book,u.state,I))return!1;if(c==="host")return H(0,I);let[J]=l;try{Cs(J,{type:"move",event:Tp(I)})}catch{return O(J),!1}return f=!0,ie(J,45e3),v(),!0}function K(I,J){clearTimeout(I.deadline),I.seat=J,I.code="",h=null,p.input.value=""}function z(I,J){let ee=ku(J);if(I.seat===null&&ee.type==="ready"){if(I.stage=ee.stage===1,I.enabled=I.stage&&ee.enabled===!0,u.director&&!I.stage)throw new Error("protocol");K(I,mp(u)),U(),v("connected")}else if(I.seat!==null&&I.stage&&ee.type==="receive"&&typeof ee.enabled=="boolean")I.enabled=ee.enabled,b();else if(I.seat!==null&&ee.type==="move")H(I.seat,ee.event)||Cs(I,{type:"rejected"});else throw new Error("protocol")}function B(I,J){if(I.receive){I.book=I.receive(J),I.book&&(I.receive=null,Cs(I,{type:"ready",stage:1,enabled:p.receive.checked}));return}let ee=ku(J);if(!I.book&&ee.type==="book")I.stage=ee.stage===1,I.receive=bp(ee.size);else if(I.book&&ee.type==="seats")u=yp(I.book,u,ee),I.seat===null?(K(I,0),y("connected")):v();else if(u&&I.stage&&ee.type==="cue"){let ce=fp(ee,I.seen);I.seen++;let Le=performance.now();p.receive.checked&&Le-I.lastPlayed>=3200&&(I.lastPlayed=Le,o(ce))}else if(u&&ee.type==="move"&&Bu(u,u.actor,ee.event))clearTimeout(I.deadline),y();else if(u&&ee.type==="rejected")clearTimeout(I.deadline),f=!1,v("rejected");else throw new Error("protocol")}function ie(I,J){clearTimeout(I.deadline),I.deadline=setTimeout(()=>O(I),J)}function le(I,J){if(!l.has(I)||I.channel||J.label!==wp||!J.ordered||J.maxPacketLifeTime!==null||J.maxRetransmits!==null){J.close(),L(I,"protocol");return}I.channel=J,J.binaryType="arraybuffer",J.onclose=J.onerror=()=>O(I),J.onopen=()=>{if(l.has(I)&&(I.phase="syncing",ie(I,45e3),v(),c==="host"))try{Cs(I,{type:"book",stage:1,size:d.byteLength});for(let ee=0;ee<d.byteLength;ee+=Vl)J.send(d.subarray(ee,ee+Vl))}catch{O(I)}},J.onmessage=({data:ee})=>{if(l.has(I))try{c==="host"?z(I,ee):B(I,ee)}catch(ce){L(I,ce.message==="tooLarge"?"tooLarge":"protocol")}}}function he(I){let J=p.stun.checked?[{urls:"stun:stun.l.google.com:19302"}]:[],ee=new RTCPeerConnection({iceServers:J}),ce={pc:ee,id:I,seen:0,sent:0,lastSent:-1/0,lastPlayed:-1/0,phase:"gather",code:"",seat:null};return l.add(ce),h=ce,ee.ondatachannel=Le=>le(ce,Le.channel),ee.onconnectionstatechange=()=>{if(l.has(ce))switch(ee.connectionState){case"closed":case"failed":O(ce);break;case"disconnected":ce.grace||(ce.grace=setTimeout(()=>O(ce),1e4)),v("lost");break;case"connected":ce.grace&&(clearTimeout(ce.grace),ce.grace=null,v("connected"))}},p.input.value="",v(),ce}async function ye(I,J){if(!l.has(I))return;let{pc:ee}=I;await ee.setLocalDescription(J),l.has(I)&&(ee.iceGatheringState!=="complete"&&await new Promise(ce=>{function Le(){clearTimeout(ze),ee.onicegatheringstatechange=null,I.stopGather=null,ce()}let ze=setTimeout(Le,12e3);I.stopGather=Le,ee.onicegatheringstatechange=()=>{ee.iceGatheringState==="complete"&&Le()}}),!(!l.has(I)||I.phase!=="gather")&&(I.code=vp(I.id,ee.localDescription),I.phase=J.type,c==="guest"&&ie(I,12e4),v()))}async function Be(){if(!a||h||c==="guest"||u?.order.length>=As)return;let I;try{if(!x()){let J=t();d=_p(J),u=pp(Ci(J),i(),p.director.checked),c="host"}I=he(r_()),le(I,I.pc.createDataChannel(wp,{ordered:!0})),await ye(I,await I.pc.createOffer())}catch(J){I?L(I,"failed"):l.size?v("failed"):P(J.message==="tooLarge"?"tooLarge":"failed")}}async function Ee(){if(!a||x())return;let I,J;try{I=Hl(p.input.value,"offer")}catch{v("invalid");return}try{c="guest",J=he(I.link),await J.pc.setRemoteDescription(I.description),await ye(J,await J.pc.createAnswer())}catch{J?L(J,"failed"):P("failed")}}async function _e(){let I=h;if(c!=="host"||I?.phase!=="offer")return;let J;try{J=Hl(p.input.value,"answer",I.id)}catch{v("invalid");return}I.phase="connecting",I.code="",p.input.value="",ie(I,45e3),v();try{await I.pc.setRemoteDescription(J.description)}catch{L(I,"failed")}}async function Z(){let I=h;if(I?.code)try{await navigator.clipboard.writeText(I.code),h===I&&v("copied")}catch{h===I&&(p.output.select(),v("manual"))}}return b(),{submit:Y,active:x,canPlay:g,leave:M,render:b,direct:A}}var zt={nodes:500,branches:24,title:96,body:1200,words:256},Vu="magius.nightdesk.draft.v1",o_=new TextEncoder,qi=n=>o_.encode(n).byteLength,zu=n=>typeof n=="string"&&/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(n),Ap=n=>typeof n=="string"&&/^[a-z][a-z0-9_-]{0,39}$/i.test(n);function Ct(n,e,t={}){if(!n)throw Object.assign(new Error(e),t)}function Cp(n,e){Ct(n?.version===1&&zu(n.base)&&Array.isArray(n.nodes)&&n.nodes.length&&n.nodes.length<=zt.nodes,"format");let{base:t,start:i}=n;function s(l,c,u={}){let h={...u,field:c};Ct(l&&typeof l=="object"&&!Array.isArray(l)&&Object.keys(l).length<=24,"badText",h),e||Ct(Object.hasOwn(l,t),"missingBase",{...h,lang:t});for(let[d,f]of Object.entries(l))Ct(zu(d)&&typeof f=="string"&&f.length<=zt[c],"badText",{...h,lang:zu(d)?d:void 0}),Ct(f.trim(),d===t?"missingBase":"badText",{...h,lang:d});return{...l}}let r=s(n.title,"title"),o=new Set;n.nodes.forEach((l,c)=>{Ct(Ap(l?.id)&&!o.has(l.id),"badId",{index:c}),o.add(l.id)}),Ct(o.has(i),"badStart",{field:"first"});let a=n.nodes.map(({id:l,fx:c,text:u,choices:h},d)=>{let f=s(u,"body",{index:d});Ct(Ki.includes(c),"badEffect",{index:d,field:"fx"}),Ct(Array.isArray(h)&&h.length<=zt.branches,"badChoices",{index:d});let m=new Set,x=new Map,g=h.map((p,b)=>{let v={index:d,edge:b};Ct(Ap(p?.id)&&!m.has(p.id),"badId",v),m.add(p.id),Ct(o.has(p.to)||e&&p.to==="","badTarget",{...v,field:"to"});let y=s(p.words,"words",v);if(!e)for(let[C,A]of Object.entries(y))for(let R of A.split("|")){let P=Rn(R),M=x.get(P),S={...v,lang:C,field:"words",other:M};Ct(P,"emptyAlias",S),Ct(M==null||M===b,"duplicate",S),x.set(P,b)}return{id:p.id,to:p.to,words:y}});return{id:l,fx:c,text:f,choices:g}});return{version:1,base:t,start:i,title:r,nodes:a}}function Yi(n){let e=Cp(n,!1),t=new Map(e.nodes.map(r=>[r.id,r])),i=new Set([e.start]);for(let r of i)for(let o of t.get(r).choices)i.add(o.to);let s=e.nodes.findIndex(r=>!i.has(r.id));return Ct(s===-1,"orphan",{index:s}),Ct(qi(JSON.stringify(e))<=un,"tooLarge"),Ci(e)}function Hu(n,e=!1){Ct(typeof n=="string","format"),Ct(qi(n)<=un,"tooLarge");let t;try{t=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("badJSON")}return e?Cp(t,!0):Yi(t)}async function Rp(n){Ct(n.size<=un,"tooLarge");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(await n.arrayBuffer())}catch{throw new Error("badJSON")}return Hu(e)}function Ip(n,e){let t=new Set(n.map(s=>s.id)),i=1;for(;t.has(e+i);)i++;return e+i}function Gl(n){Ct(n.nodes.length<zt.nodes,"format");let e={id:Ip(n.nodes,"n"),fx:"quiet",text:{},choices:[]};return n.nodes.push(e),e}function Pp(n){let e={version:1,base:n,title:{},nodes:[]};return e.start=Gl(e).id,e}function Lp(n){Ct(n.choices.length<zt.branches,"badChoices");let e={id:Ip(n.choices,"c"),to:"",words:{}};return n.choices.push(e),e}function Dp(n,e){Ct(n.nodes.length>1&&n.nodes[e],"format");let[t]=n.nodes.splice(e,1);n.start===t.id&&(n.start=n.nodes[0].id);for(let i of n.nodes)for(let s of i.choices)s.to===t.id&&(s.to="")}function Up(n,e,t){t.trim()?n[e]=t:delete n[e]}function Rs(n,e){return!Object.hasOwn(n,e)||!n[e].trim()}function Np(n,e){let t=Number(Rs(n.title,e));for(let i of n.nodes){t+=Number(Rs(i.text,e));for(let s of i.choices)t+=Number(Rs(s.words,e))}return t}var Hn="zh-Hans",Fp=`标题：值班室来电

【夜班】
凌晨两点，墙上的电话响了。窗外最后一班车已经开走。
效果：电话铃声
> 接电话、拿起听筒 → 回声
> 关灯、熄灯 → 月光

【回声】
听筒里传来你刚才说过的话。那声音比你慢了半拍。
效果：台灯闪烁
> 挂断、挂电话 → 夜班
> 听下去、继续听 → 清晨

【月光】
窗玻璃里，另一个你还拿着听筒。
效果：熄灯

【清晨】
天亮了。值班簿上，你的名字出现了两次。
效果：天亮`,Gu=Object.fromEntries(Ki.map(n=>[Xi(Hn,n),n])),Wu=n=>n.split(/[|｜、]/u).map(e=>e.trim()).join("|"),nn=(n,e)=>{throw Object.assign(new Error(e),{line:n})},Op=/^【([^【】]+)】$/,a_=/^(?:标题|剧名)\s*[:：]\s*(.*)$/,l_=/^效果\s*[:：]\s*(.*)$/,c_=/^(?:[>＞]|指令\s*[:：])\s*(.*?)\s*(?:→|->|=>|⇒)\s*(.*)$/;function Xu(n){(typeof n!="string"||qi(n)>un)&&nn(1,"文本超过 512 KiB。");let e=n.replace(/^\uFEFF/,"").split(/\r\n?|\n/),t=new Map,i=[],s,r;for(let a=0;a<e.length;a++){let l=a+1,c=e[a].trim();if(!c){r&&r.body.push("");continue}if(!s){s=c.match(a_)?.[1]?.trim(),(!s||s.length>zt.title)&&nn(l,"先写「标题：剧本名」，最多 96 个字。");continue}let u=c.match(Op);if(u){let h=u[1].trim();(!h||t.has(h))&&nn(l,"段落名为空或重复。"),i.length>=zt.nodes&&nn(l,"一个剧本最多 500 段。"),r={number:l,label:h,id:"n"+(i.length+1),body:[],choices:[]},t.set(h,r.id),i.push(r)}else if(!r)nn(l,"用【段落名】开始第一段。");else if(u=c.match(l_)){r.fx&&nn(l,"每段只能设置一种效果。");let h=u[1].trim();Object.hasOwn(Gu,h)||nn(l,"找不到效果「"+h+"」，请按效果表填写。"),r.fx=Gu[h]}else if(u=c.match(c_)){let h=Wu(u[1]);(!h||h.length>zt.words||!u[2].trim())&&nn(l,"请补全指令与目标段落，指令最多 256 字。"),r.choices.length>=zt.branches&&nn(l,"每段最多 24 个分支。"),r.choices.push({line:l,words:h,link:u[2].trim().replace(Op,"$1").trim()})}else/^(?:[>＞]|指令\s*[:：])/.test(c)?nn(l,"分支写成「> 开门、推门 → 走廊」。"):c.startsWith("【")&&!c.includes("】")?nn(l,"段落名缺少右括号「】」。"):r.body.push(e[a].replace(/^(\s*)\\(?=[>＞【\\]|效果[:：]|指令[:：])/,"$1"))}i.length||nn(1,"需要剧本标题和至少一个【段落名】。");let o=i.map(({number:a,id:l,body:c,fx:u,choices:h})=>{let d=c.join(`
`).trim();return(!d||d.length>zt.body)&&nn(a,"正文需要 1 至 1200 个字。"),{id:l,text:{[Hn]:d},fx:u||"quiet",choices:h.map(({link:f,line:m,words:x},g)=>(t.has(f)||nn(m,"找不到目标段落【"+f+"】。"),{id:"c"+(g+1),words:{[Hn]:x},to:t.get(f)}))}});try{return Yi({version:1,base:Hn,start:o[0].id,title:{[Hn]:s},nodes:o})}catch(a){let l=i[a.index],c=l?.choices[a.edge]?.line||l?.number||1;nn(c,{orphan:"从开头到不了这段，请补一个指向这里的分支。",duplicate:"这条指令已用于另一个分支。",emptyAlias:"分隔符之间需要有效指令。",tooLarge:"生成的剧本超过 512 KiB。"}[a.message]||"请检查正文和指令。")}}var Bp="magius.nightdesk.sketch.v1";function kp({importBook:n,play:e}){let t=document.createElement("dialog");t.className="sketch",t.lang=Hn,t.setAttribute("aria-label","中文速写"),t.innerHTML='<div class="cap"><strong>中文速写</strong><button class="close">关闭</button></div><div class="stack"><p>用【段落名】分场，第一段是开头。用「&gt; 指令、别名 → 目标段落」连接；没有分支就是结局。</p><details><summary>可用效果</summary><p></p></details><textarea data-sketch="text" spellcheck="false" aria-label="速写正文"></textarea><output role="status"></output><div class="sketch-actions"><button data-sketch="check">检查</button><button data-sketch="download">下载 TXT</button><button data-sketch="import">转入编辑器</button><button data-sketch="play" class="primary">▶ 直接试玩</button></div></div>';let i=t.querySelector("textarea"),s=t.querySelector("output");t.querySelector("details p").textContent=Object.keys(Gu).join("、")+"。例如「效果：台灯闪烁」。",i.value=Fp;try{i.value=localStorage.getItem(Bp)??Fp}catch{}s.textContent="试玩不会覆盖编辑器草稿。",i.oninput=()=>{try{if(qi(i.value)>un)throw Error();localStorage.setItem(Bp,i.value),s.textContent="速写已单独保存在本机。"}catch{s.textContent="速写尚未保存，请下载 TXT 备份。"}},t.querySelector(".close").onclick=()=>t.close(),t.onclose=()=>t.remove();for(let r of t.querySelectorAll("[data-sketch]:is(button)"))r.onclick=()=>{if(r.dataset.sketch==="download"){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([i.value],{type:"text/plain;charset=utf-8"})),a.download="夜班书桌-中文速写.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3);return}let o;try{o=Xu(i.value)}catch(a){s.textContent="第 "+(a.line||1)+" 行："+a.message;let l=i.value.split(`
`),c=(a.line||1)-1,u=l.slice(0,c).reduce((h,d)=>h+d.length+1,0);i.focus(),i.setSelectionRange(u,u+(l[c]?.length||0)),i.scrollTop=Math.max(0,(c-3)*parseFloat(getComputedStyle(i).lineHeight));return}r.dataset.sketch==="import"?n(o)&&t.close():r.dataset.sketch==="play"?(t.close(),e(o)):s.textContent="检查通过 · "+o.nodes.length+" 段 · "+o.nodes.filter(a=>!a.choices.length).length+" 个结局"};document.body.append(t),t.showModal(),i.focus(),i.setSelectionRange(0,0)}var zp={optional:["翻译选项","翻訳オプション","Translations"],original:["原文语言","原文の言語","Original language"],writing:["编写语言","執筆言語","Writing in"],missing:["缺译","未訳","Missing"],required:["待填写","未入力","Required"],check:["检查剧本","脚本を確認","Check story"],valid:["检查通过，可以放映。","確認完了。上映できます。","Ready to play."],fresh:["编辑时自动保存到本机","編集時にこの端末に自動保存","Edits autosave on this device"],saved:["草稿已存至本机","この端末に保存済み","Draft saved on this device"],unsaved:["本机保存失败，请下载备份","保存できませんでした。ファイルを保存してください","Not saved locally. Download a backup."],damaged:["本机草稿损坏，已打开范例。","草稿を読めないため、サンプルを開きました。","Unreadable local draft. Showing the example."],imported:["已导入编辑器。放映中的剧本未改变。","読み込み完了。上映中の作品は変わりません。","Imported into the editor. Your game is unchanged."],preview:["预览效果","効果を試す","Preview"],choose:["选择目标…","移動先を選択…","Choose a passage…"],open:["打开目标段落","移動先を編集","Edit destination"],branch:["分支","選択肢","Branch"],ending:["没有分支时，故事在这里结束。","選択肢がなければここで物語が終わります。","The story ends here unless you add a branch."],deleteNode:["删除这个段落？指向它的分支需要重新选择目标。","この場面を削除しますか？この場面への移動先を選び直す必要があります。","Remove this passage? Any links to it will need a new destination."],deleteBranch:["删除这个分支和所有译文？","この選択肢と翻訳を削除しますか？","Remove this branch and its translations?"],tooLarge:["剧本超过 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Story exceeds 512 KiB (UTF-8)."],overLimit:["超出上限，最新更改尚未保存","容量超過のため変更は未保存です","Over the limit. Latest changes are not saved."],format:["需要第 1 版剧本 JSON，含 1–500 个段落。","形式はバージョン 1 の JSON、場面数は 1～500 です。","Expected a version 1 story JSON with 1–500 passages."],badJSON:["请选择有效的 UTF-8 JSON 文件。","UTF-8 の JSON ファイルを選んでください。","Choose a valid UTF-8 JSON file."],badId:["标识重复或格式不正确。","ID が重複しているか形式が違います。","Invalid or duplicate ID."],badText:["请检查语言代码、文本长度和空白译文。","言語コード・文字数・空白の翻訳を確認してください。","Check language codes, length and blank translations."],badStart:["请选择有效的开头段落。","冒頭の場面を選んでください。","Select an existing start passage."],badChoices:["每段最多 24 个分支。","選択肢は各場面 24 個までです。","Expected a list of up to 24 branches."],badTarget:["请重新选择跳转目标。","移動先を選び直してください。","Choose an existing destination."],badEffect:["未知的场景效果。","未対応の効果です。","Unknown scene effect."],missingBase:["请填写原文。","原文を入力してください。","Enter the original text."],duplicate:["指令与另一分支冲突","他の選択肢とコマンドが重複しています","Command already used in"],emptyAlias:["分隔符之间需要有效指令。","区切りごとにコマンドを入力してください。","Enter a command on each side of |."],orphan:["此段与开头尚未连通，请添加指向此处的分支。","冒頭から到達できません。ここへ移動する選択肢を追加してください。","Unreachable from the start. Add a branch leading here."]},ti=n=>String(n+1).padStart(2,"0"),Wl=n=>In[n]||n;function it(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i!=null&&(s.textContent=i),n.append(s),s}var ni=(n,e)=>it(n,"div","ed-row "+e);function Vp({container:n,getLocale:e,initial:t,onPlay:i,onShare:s,onEffect:r,onStatus:o}){let a=()=>No(e()),l=E=>zp[E]?.[{"zh-Hans":0,ja:1,en:2}[a()]]??Xi(a(),E),c=Yi(t),u=Yi(c),h="fresh",d=null;try{let E=localStorage.getItem(Vu);if(E!=null)try{u=Hu(E,!0),h="saved"}catch{d=new Error("damaged")}}catch{h="unsaved"}let f=u.nodes.findIndex(E=>E.id===u.start),m=Object.hasOwn(u.title,a())?a():u.base,x=u.base!==Hn||m!==u.base,g=qi(JSON.stringify(u)),p,b,v,y,C,A,R,P,M=!1,S=()=>u.nodes[f],L=E=>ti(E)+" · "+u.nodes[E].id,O=()=>structuredClone(u);n.classList.add("editor");function U(E,W,k,q=l(W),N=""){let $=it(E,"button",N,q);return $.type="button",$.dataset.edit=W,$.addEventListener("click",k),$}function H(E,W,k){return E.dataset.edit=W,k!=null&&(E.dataset.edge=String(k)),P.set(W+(k??""),E),E}function Y(E,W,k,q,N,$){let j=it(E,"label","ed-field ed-"+W);it(j,"span","ed-label",l(W));let re=H(it(j,"select"),W,$);for(let[we,Re]of k)it(re,"option","",Re).value=we;return re.value=q,re.addEventListener("change",()=>N(re.value)),re}function K(E,W,k,q){let N=it(E,"label","ed-field ed-"+W),$=it(N,"span","ed-label");it($,"span","",l(W));let j=it($,"small","ed-marker"),re=H(it(N,W==="body"?"textarea":"input"),W,q);re.lang=m,re.maxLength=zt[W],re.value=k[m]||"",re.autocomplete="off",W==="body"&&(re.rows=6);let we=m===u.base?"":k[u.base];re.placeholder=we||l("required"),A.push(()=>{let Re=Rs(k,m);j.textContent=Re?we?l("missing")+" → "+Wl(u.base):l("required"):W==="body"?re.value.length+" / "+zt[W]:"",j.classList.toggle("ed-needed",Re)}),re.addEventListener("input",()=>{Up(k,m,W==="words"&&/^zh/i.test(m)?Wu(re.value):re.value),B()})}function z(){v.textContent=l(g>un?"overLimit":h)+" · "+Math.ceil(g/1024)+" / 512 KiB",v.classList.toggle("ed-warning",h==="unsaved"||g>un);for(let[W,k]of R){let q=Np(u,W);k.textContent=q?l(W===u.base?"required":"missing")+" "+q:"✓"}for(let W of A)W();let E=J(S());C.textContent=E;for(let W of P.values()){if(!["first","to"].includes(W.dataset.edit))continue;let k=W.children[f+(W.dataset.edit==="to"?1:0)];k&&(k.textContent=ti(f)+" · "+E.slice(0,20))}C.classList.toggle("ed-fallback",Rs(S().text,m))}function B(E=!1){d=null;let W=JSON.stringify(u);if(g=qi(W),h="unsaved",g<=un)try{localStorage.setItem(Vu,W),h="saved"}catch{}if(E)ze();else{b.hidden=!0;for(let k of P.values())k.removeAttribute("aria-invalid");z()}}function ie(E,W=!1){b.hidden=!1,b.classList.toggle("ed-warning",W),b.textContent=E,o?.(E)}function le(E){let{index:W,edge:k,field:q,lang:N,other:$}=E,j=[W!=null&&l("node")+" "+ti(W),k!=null&&l("branch")+" "+ti(k),q&&l(q),N&&Wl(N)].filter(Boolean),re=l(Object.hasOwn(zp,E.message)?E.message:"invalid");return[...j,re+($!=null?" · "+l("branch")+" "+ti($):"")].join(" / ")}function he(E,W){let k=P.get(E+(W??""));return k?.focus(),k}function ye(E){let W;try{W=Yi(u)}catch(k){k.index!=null&&(f=k.index),k.lang&&(m=k.lang),m!==u.base&&(x=!0),d=k,ze(),he(k.field||"body",k.edge)?.setAttribute("aria-invalid","true"),ie(le(k),!0);return}d=null,b.hidden=!0,E(W)}function Be(E,W=E.base){return window.confirm(l("confirm"))?(u=E,f=u.nodes.findIndex(k=>k.id===u.start),m=W,x=u.base!==Hn||m!==u.base,y&&(y.scrollTop=0),B(!0),he("title"),!0):!1}async function Ee(E){let W=E.currentTarget,k=W.files[0];if(W.value="",!!k)try{let q;if(/\.txt$/i.test(k.name)){if(k.size>un)throw Error("tooLarge");q=Xu(new TextDecoder("utf-8",{fatal:!0}).decode(await k.arrayBuffer()))}else q=await Rp(k);!M&&Be(q)&&ie(l("imported"))}catch(q){M||ie(l("import")+" / "+(q.line?"第 "+q.line+" 行："+q.message:le(q)),!0)}}function _e(E){let W=new Blob([JSON.stringify(E)],{type:"application/json;charset=utf-8"}),k=it(n,"a");k.download="nightdesk-story.json",k.href=URL.createObjectURL(W);try{k.click()}finally{k.remove(),setTimeout(()=>URL.revokeObjectURL(k.href),1e3)}}function Z(){let E=ni(n,"ed-bar");it(E,"h2","",l("edit")),v=it(E,"span","ed-save"),v.dataset.edit="save";let W=ni(n,"ed-tools"),k=ni(W,"ed-files");U(k,"new",()=>Be(Pp(x?m:Hn))),a()===Hn&&U(k,"sketch",()=>kp({play:i,importBook:N=>Be(N)}),"中文速写","ed-sketch"),U(k,"sample",()=>Be(Yi(c))),U(k,"import",()=>p.click()),p=it(k,"input"),p.dataset.edit="file",p.type="file",p.accept=".json,.txt,application/json,text/plain",p.hidden=!0,p.addEventListener("change",Ee),U(k,"export",()=>ye(_e));let q=ni(W,"ed-actions");U(q,"check",()=>ye(()=>ie(l("valid")))),U(q,"copy",()=>ye(async N=>{try{await s(N)}catch{M||ie(l("copyFail"),!0)}})),U(q,"load",()=>ye(i),"▶ "+l("load"),"ed-primary"),b=it(n,"div","ed-notice"),b.dataset.edit="notice",b.setAttribute("role","status"),b.hidden=!d,d&&(b.classList.add("ed-warning"),b.textContent=le(d))}function I(E){let W=it(n,"div","ed-meta ed-primary-meta");if(K(W,"title",u.title),Y(W,"first",E,u.start,j=>{u.start=j,B(!0)}),U(W,"optional",()=>{x=!x,x||(m=u.base),ze()},l("optional")+(x?"  −":"  +")).setAttribute("aria-expanded",String(x)),!x)return;let q=ni(n,"ed-languages"),N=[...new Set([...Object.keys(In),u.base,m])];it(q,"span","ed-caption",l("writing"));for(let j of N){let re=U(q,"lang",()=>{m=j,ze()},Wl(j));re.dataset.lang=j,re.setAttribute("aria-pressed",String(j===m)),R.set(j,it(re,"small"))}it(q,"span","ed-hint",l("fallback"));let $=Y(q,"original",N.map(j=>[j,Wl(j)]),u.base,j=>{u.base=j,B(!0)});$.dataset.edit="base"}function J(E){return Fo(E.text,m,u.base).trim().split(`
`)[0]||l("required")}function ee(E,W=!1){f=E,ze(),W&&he("body")}function ce(E){let W=it(E,"aside","ed-side"),k=ni(W,"ed-side-top");it(k,"strong","",l("node")+" · "+u.nodes.length),U(k,"add",()=>{Gl(u),f=u.nodes.length-1,B(!0),he("body")},"+ "+l("add")).disabled=u.nodes.length>=zt.nodes;let q=y?.scrollTop||0;y=it(W,"div","ed-rail");let N;u.nodes.forEach(($,j)=>{let re=U(y,"node",()=>ee(j),"","ed-page");re.dataset.index=String(j),re.title=L(j),it(re,"b","",ti(j));let we=it(re,"span",Rs($.text,m)?"ed-fallback":"",J($));$.id===u.start?it(re,"small","",l("first")):$.choices.length||it(re,"small","",l("end")),j===f&&(re.setAttribute("aria-current","true"),N=re,C=we)}),y.scrollTop=q,N.offsetTop<y.scrollTop&&(y.scrollTop=N.offsetTop),N.offsetTop+N.offsetHeight>y.scrollTop+y.clientHeight&&(y.scrollTop=N.offsetTop+N.offsetHeight-y.clientHeight)}function Le(E,W){let k=it(E,"section","ed-sheet"),q=S(),N=ni(k,"ed-sheet-top");it(N,"h3","",l("node")+" "+L(f)),U(N,"removeNode",()=>{window.confirm(l("deleteNode"))&&(Dp(u,f),f=Math.min(f,u.nodes.length-1),B(!0))},l("remove")+" · "+l("node"),"ed-remove").disabled=u.nodes.length<=1,K(k,"body",q.text);let $=ni(k,"ed-effects");Y($,"fx",Ki.map(we=>[we,l(we)]),q.fx,we=>{q.fx=we,B()}),U($,"preview",()=>r(q.fx));let j=ni(k,"ed-branch-top");it(j,"strong","",l("branch")+" · "+q.choices.length),U(j,"link",()=>{Lp(q),B(!0),he("words",q.choices.length-1)},"+ "+l("link")).disabled=q.choices.length>=zt.branches,q.choices.length||it(k,"p","ed-hint",l("ending"));let re=[["",l("choose")],...W];u.nodes.length<zt.nodes&&re.push(["+","+ "+l("add")]),q.choices.forEach((we,Re)=>{let T=it(k,"div","ed-branch");it(T,"b","ed-ordinal",ti(Re)),K(T,"words",we.words,Re),Y(T,"to",re,we.to,ae=>{we.to=ae==="+"?Gl(u).id:ae,B(!0)},Re);let _=ni(T,"ed-branch-tools"),V=U(_,"open",()=>ee(u.nodes.findIndex(ae=>ae.id===we.to),!0),"↗");V.title=l("open"),V.setAttribute("aria-label",l("open")+" · "+ti(Re)),V.disabled=!we.to;let Q=U(_,"removeBranch",()=>{Object.keys(we.words).length&&!window.confirm(l("deleteBranch"))||(q.choices.splice(Re,1),B(!0))},"×","ed-remove");Q.title=l("remove")+" · "+l("branch"),Q.setAttribute("aria-label",Q.title+" "+ti(Re))})}function ze(){if(M)return;let E=u.nodes.map((k,q)=>[k.id,ti(q)+" · "+(J(k).slice(0,20)||k.id)]);P=new Map,A=[],R=new Map,n.replaceChildren(),Z(),I(E);let W=it(n,"div","ed-work");ce(W),Le(W,E),z()}return ze(),{render:ze,snapshot:O,destroy(){M=!0,n.replaceChildren()}}}async function Hp(){if(!(!globalThis.isSecureContext||!globalThis.navigator?.serviceWorker))try{return await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})}catch(n){console.warn("NIGHTDESK offline installation unavailable:",n)}}var u_={inspect:["信封的封口还粘着。邮戳被雨水洇开了。","封は閉じたまま。消印は雨ににじんでいる。","The seal is intact. Rain has blurred the postmark."],look:["这里没有你要找的东西。","探しものはここにはない。","You see nothing like that here."],what:["你想查看什么？","何を調べる？","What do you want to examine?"],use:["这东西在这里派不上用场。","ここでは使えそうにない。","You can’t use that here."],move:["那边没有路。","そちらへは行けない。","There is no way through."],take:["那不是你能拿走的东西。","それは持って行けない。","You can’t take that."],wait:["什么也没发生。","何も起こらなかった。","Nothing happens."],reject:["我不明白你想做什么。","どうしたいのか分からない。","I don’t understand that command."],suggest:["你是想说","もしかして","Did you mean"]},h_=n=>n==="ja"?1:n==="en"?2:0;function Gp(n,e){return e&&/^(?:(?:查看|看一看|检查|看看|观察|细看|察看|端详|看)(?:这封|那封|这|那)?(?:书信|信封|来信|信件|信)|(?:inspect|examine|lookat)(?:the)?(?:envelope|letter)|(?:手紙|封筒)を(?:見る|調べる))$/u.test(Rn(n))}function Wp(n,e,t=!1,i=[]){let s=Rn(n),r=h_(e),o=t?"inspect":i.length?"suggest":/^(?:看|查看|检查|观察|look|inspect|調べる)$/.test(s)?"what":/^(?:看|查|找|观察|检查|寻找|瞧|look|inspect|search|examine)|を見る$/.test(s)?"look":/^(?:使用|用|拿.+去|use)|を使う$/.test(s)?"use":/^(?:去|走|进|向|go|walk)|へ行く$/.test(s)?"move":/^(?:拿|捡|拾|take|get)|を取る$/.test(s)?"take":/^(?:等|等待|等一下|wait|待つ)$/.test(s)?"wait":"reject",a=u_[o][r];if(o==="suggest"){let c=i.slice(0,2).join(" / ");a+=r===2?" "+c+"?":"「"+c+"」？"}let l=Array.from(n.trim());return{echo:l.length>25?l.slice(0,24).join("")+"…":l.join(""),body:a}}var wi=(n,e,t)=>({"zh-Hans":n,ja:e,en:t}),Si=(n,e,...t)=>({id:n,to:e,words:wi(...t)}),Is=(n,e,t,...i)=>({id:n,fx:e,text:t,choices:i}),Xl={version:1,base:"zh-Hans",start:"desk",title:wi("退信处 · 03:17","還付郵便係・03:17","Dead Letters · 03:17"),nodes:[Is("desk","quiet",wi(`凌晨三点十七分，旧邮局的传送带自己转了起来。

一封湿透的信滑到你面前。收件人一栏，是你小时候的笔迹。`,`午前3時17分。古い郵便局のベルトコンベアがひとりでに動き出した。

ずぶ濡れの封筒が一通、目の前に滑ってくる。宛名は子供の頃の君の字だ。`,`At 03:17 the sorting belt starts by itself.

A soaked envelope slides to a stop. The address is in your childhood handwriting.`),Si("open","letter","拆信|打开信封|读信|打开信|读书信|阅读书信|打开书信","手紙を開ける|封を切る|てがみをあける|読む","open letter|read letter|open envelope|open"),Si("stamp","stamp","查看邮戳|看邮戳|检查邮戳","消印を見る|けしいんをみる|消印を調べる","inspect stamp|check postmark|look at stamp")),Is("stamp","knock",wi(`邮戳是明天。寄件地址写着：分拣台下面。

木板底下，有人轻轻敲了两下。`,`消印は明日。差出人の住所は「仕分け台の下」。

板の向こうから、コツ、コツ、と音がした。`,`Postmarked tomorrow. Return address: UNDER THE SORTING DESK.

Two small knocks come from below.`),Si("reply","under","敲两下|敲桌子|回应","二回たたく|二度たたく|たたく|ノックする","knock twice|knock|answer"),Si("open","letter","拆信|读信|打开信封|读书信|阅读书信|打开书信","封を切る|手紙を開ける|読む","open letter|read letter|open")),Is("letter","signal",wi(`里面只有一张取件单，字迹一点点浮出来：
「如果电话响了，别告诉我你的名字。」

值班室的电话响了。`,`中には引換証が一枚。文字が浮かび上がる。
「電話が鳴っても、ぼくに名前を教えないで」

宿直室の電話が鳴った。`,`One collection slip. Ink rises to the surface:
“If the phone rings, don’t tell me your name.”

The night porter’s phone rings.`),Si("answer","phone","接电话|接听|拿起听筒","電話に出る|でんわにでる|受話器を取る","answer phone|pick up|answer"),Si("ignore","dawn","等到天亮|等待|不接","朝まで待つ|待つ|まつ","wait until dawn|ignore|wait")),Is("under","lamp",wi("一只小手从抽屉缝里伸出来，掌心是颗褪色的糖。你想起第一次值夜班时，爸爸带你来过这里。","引き出しの隙間から小さな手が伸びてきた。手のひらに色あせた飴。そういえば父の初めての宿直の日、ここに連れてきてもらった。","A tiny palm offers a faded sweet through the drawer. You remember being here on Dad’s first night shift."),Si("give","dawn","递信|把信给他|交出信","手紙を渡す|渡す|わたす","give letter|deliver|hand over letter")),Is("phone","phone",wi(`「喂？你是来接我的吗？」

你认得自己的声音。`,`「もしもし、迎えに来てくれたの？」

その声は、君自身のものだった。`,`“Have you come to take me home?”

You recognise your own voice.`),Si("silence","dawn","保持沉默|沉默|不说话","黙る|だまる|黙っている","stay silent|say nothing|silence"),Si("name","loop","说出名字|报上姓名|回答","名乗る|なのる|名前を言う","say my name|give name|speak")),Is("loop","blackout",wi(`听筒里传来盖章声。你低头看手背：
「查无此人，退回原处。」`,`受話器の向こうで判を押す音。手の甲に赤い文字がある。
「宛所に尋ねあたらず」`,`A stamp comes down. A red imprint blooms on the back of your hand.
“ADDRESS UNKNOWN. RETURN TO SENDER.”`)),Is("dawn","dawn",wi("天亮时，邮袋空了。大门外一大一小两串脚印，走向了回家的路。","夜が明けた。郵袋は空っぽだ。門の外に大小二つの足跡が並び、家へと続いていた。","At dawn the mailbag is empty. Two sets of footprints, one large and one small, lead home."))]};var oe=n=>document.getElementById(n),Eo={tv:"#6e4933",desktop:"#ded8c4",portable:"#cdc8b8"},Ce={weather:"clear",tvBoard:"cassette",pcBoard:"F",...dh,sky:"night",size:60,font:"pixel",phosphor:"amber",rate:"normal",device:"tv",lamp:"task",keyboard:"cassette",theme:"green",lit:!0,zoom:!1,color:"#6e4933",day:!1,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1},ii="zh-Hans",sn=ii,St=structuredClone(Xl),Yp=!1,Zp="magius.nightdesk.settings.v1";try{let n=JSON.parse(localStorage.getItem(Zp));if(n){for(let e in Ce)e!=="zoom"&&typeof n[e]==typeof Ce[e]&&(Ce[e]=n[e]);n.keyboard&&!n.tvBoard&&["F","M"].includes(n.keyboard)&&(Ce.tvBoard=Ce.pcBoard=n.keyboard),!n.sky&&n.day&&(Ce.sky="noon"),n.phosphor||(Ce.phosphor=Ce.theme),Object.hasOwn(In,n.lang)&&(ii=n.lang),Object.hasOwn(In,n.storyLang)&&(sn=n.storyLang)}}catch{}for(let[n,e]of Object.entries(Ai))n!=="color"&&e.choices&&!e.choices.includes(Ce[n])&&(Ce[n]=e.choices[0]);Object.hasOwn(Eo,Ce.device)||(Ce.device="tv");["clear","rain","storm"].includes(Ce.weather)||(Ce.weather="clear");["F","M","cassette"].includes(Ce.tvBoard)||(Ce.tvBoard="cassette");["F","M"].includes(Ce.pcBoard)||(Ce.pcBoard="F");var qu=()=>Ce.device==="tv"?"tvBoard":"pcBoard";Ce.keyboard=Ce[qu()];Ce.device!=="tv"&&Ce.color===Eo.tv&&(Ce.color=Eo[Ce.device]);oi.includes(Ce.sky)||(Ce.sky="night");Ce.day=Ns(Ce.sky);if(location.hash.startsWith("#s="))try{if(location.hash.length>6e4)throw Error();St=Ci(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("s"))),!St.title[sn]&&St.base==="zh-Hans"&&(sn=St.base)}catch{Yp=!0}var ql=()=>{try{localStorage.setItem(Zp,JSON.stringify({...Ce,zoom:void 0,lang:ii,storyLang:sn}))}catch{}},Ps="",Yu,En=null,br="",Vt={node:St.start,turn:0},An=0,Zi=1,Xp,vt,Ju,Cn,et=n=>Xi(ii,n),Ao=n=>Fo(n,sn,St.base),Yl=fh(Ce,ql,()=>{vt?.update(),$t()},et);oe("crt").onclick=()=>{Ei.clear(),Yl.open()};var Jt=ap();function Jp(){Jt.unlock(),Jt.mute(Ce.mute),Jt.rain(vt?.currentWeather()||Ce.weather)}document.addEventListener("pointerdown",Jp,{capture:!0});document.addEventListener("keydown",Jp,{capture:!0});function Ti(n,e=3800){if(document.body.classList.contains("cinema")){Ps=n,clearTimeout(Yu),Yu=setTimeout(()=>{Ps="",$t()},e),$t();return}let t=oe("message");clearTimeout(Xp),(document.querySelector("dialog[open]")||document.body).append(t),t.textContent=n,t.hidden=!n,Xp=setTimeout(()=>{t.hidden=!0},e)}var $p=(n,e,t,i)=>{n.replaceChildren(...e.map(([s,r])=>new Option(r,s))),n.value=t,n.onchange=()=>i(n.value)};function Ls(){document.documentElement.lang=ii,document.documentElement.dataset.theme=Ce.theme;for(let n of document.querySelectorAll("[data-t]"))n.textContent=et(n.dataset.t);oe("locale").setAttribute("aria-label",et("ui")),$p(oe("locale"),Object.entries(In),ii,n=>{ii=n,ql(),Ls(),Zl(),Ju.render(),oe("seat").textContent=Cn.render(),Ds()}),oe("command").placeholder=et("input"),oe("command").setAttribute("aria-label",et("input")),oe("command").lang=sn,oe("zoom").textContent=et(Ce.zoom?"wide":"focus"),oe("room").classList.toggle("zoom",Ce.zoom),oe("immersion").title=et("cinemaHelp"),oe("fullscreen").title=et("cinemaHelp"),oe("immersion").textContent=et(document.body.classList.contains("cinema")?"exitCinema":"cinema"),oe("zoom").setAttribute("aria-pressed",String(Ce.zoom)),Yl.render(),oe("transcript").setAttribute("aria-pressed",String(!oe("text").hidden))}function d_(){Ei.clear(),document.querySelectorAll("#settings label,#settings .frameset").forEach(e=>e.remove());function n(e,t,i,s=t){let r=document.createElement("label");r.textContent=et(s);let o=document.createElement(i?"select":"input");o.id="opt-"+t;function a(l){if(t==="device"){Ce.color===Eo[Ce.device]&&(Ce.color=Eo[l]),Ce.device=l,Ce.keyboard=Ce[qu()],oe("opt-color").value=Ce.color;let c=oe("opt-keyboard");l==="tv"&&!c.querySelector("[value=cassette]")?c.add(new Option(et("cassette"),"cassette"),0):l!=="tv"&&c.querySelector("[value=cassette]")?.remove(),c.value=Ce.keyboard}t==="keyboard"&&(Ce[qu()]=l),t==="weather"&&Jt.rain(l),t==="book"?(En=null,sn=l,An=0,Zl()):Ce[t]=t==="size"?Number(l):l,t==="sky"&&(Ce.day=Ns(l)),t==="theme"&&(Ce.phosphor=l),(t==="size"||t==="font")&&(An=0),t==="theme"&&(oe("opt-phosphor").value=l),t==="mute"&&Jt.mute(l),t==="lit"&&Jt.fx(l?"lampOn":"lampOff"),Ls(),ql(),vt?.update(),Ds()}i?$p(o,i.map(l=>[l,In[l]||{M:"IBM Model M · 101",F:"IBM Model F · 83"}[l]||et(l)]),t==="book"?sn:Ce[t],a):t==="color"?(o.type="color",o.value=Ce.color,o.onchange=()=>a(o.value)):(o.type="checkbox",o.checked=Ce[t],o.onchange=()=>a(o.checked)),r.append(o),oe(e).append(r)}n("look","book",Object.keys(In)),n("look","theme",["green","amber","paper"],"appearance"),n("look","font",Kl),n("look","size",jl.map(String)),n("look","phosphor",Object.keys(ri)),n("look","rate",["instant","fast","normal","slow"]),n("look","steady"),n("look","mute"),n("rig","sky",oi),n("rig","weather",["clear","rain","storm"]),n("rig","device",["tv","desktop","portable"]),n("rig","color"),n("rig","lamp",["banker","task"],"deskLamp"),n("rig","lit",null,"switch"),n("rig","keyboard",Ce.device==="tv"?["cassette","F","M"]:["F","M"]);for(let e of[0,1,2]){let t=document.createElement("div"),i=document.createElement("input"),s=document.createElement("button"),r=document.createElement("button");t.className="frameset",i.type="file",i.accept="image/png,image/webp,image/jpeg",i.hidden=!0,s.textContent=et(["leftPhoto","rightPhoto","cupPhoto"][e]),r.textContent=et("resetArt");async function o(a){s.disabled=r.disabled=!0,t.querySelector(".thumbnail").disabled=!0;try{await vt.setPhoto(e,a),Ti(et("ready"))}catch{Ti(et("photoError"))}finally{i.value="",s.disabled=r.disabled=!1,t.querySelector(".thumbnail").disabled=!1}}if(i.onchange=()=>{i.files[0]&&o(i.files[0])},s.onclick=()=>i.click(),r.onclick=()=>o(null),vt){let a=vt.photos[e];a.setAttribute("aria-label",et(["leftPhoto","rightPhoto","cupPhoto"][e]));let l=document.createElement("button");l.className="thumbnail",l.type="button",l.append(a),l.title=s.textContent,l.onclick=()=>s.click(),t.append(l)}t.append(s,i,r),oe("frames").append(t)}oe("frames").hidden=!vt,oe("settings").showModal(),oe("viewer").hidden||(Ce.zoom&&oe("zoom").click(),document.body.classList.add("rig-open")),oe("settings").scrollTop=0}function Zu(){En&&(En=null,oe("answer").textContent="",$u(),$t())}function $u(){let n=Ao(Ht(St,Vt.node).text)+(En?`

> `+En.echo+`
`+En.body:"");for(let e of["text","reading"]){let t=oe(e);t.textContent=n,t.lang=sn,t.scrollTop=En?t.scrollHeight:0}}function $t(){let n=Ht(St,Vt.node),e=oe("matches").hidden?"":[...oe("matches").querySelectorAll("button")].map(t=>t.textContent).join(" / ");if(Zi=vt?.paint({reply:En,tips:e,title:Ao(St.title),text:Ao(n.text),command:oe("command").value,info:Ps||e||(n.choices.length?Cn?.canPlay()===!1?et("remote"):et("ready"):et("end")),node:Vt.node,turn:Vt.turn,lang:sn,boot:et("boot"),phosphor:Ce.phosphor,size:Ce.size,font:Ce.font,rate:{instant:0,fast:12,normal:25,slow:54}[Ce.rate]??25,page:An})||1,An>=Zi)return An=0,$t();oe("page").hidden=Zi===1||!oe("text").hidden,oe("page").textContent=et("more")+" "+(An+1)+"/"+Zi}function Ds(){Ei.clear();let n=Ht(St,Vt.node),e=Cn?.canPlay()!==!1;$u(),oe("name").textContent=Ao(St.title),oe("turn").textContent=et("turn")+" "+String(Vt.turn+1).padStart(2,"0"),oe("command").disabled=oe("hint").disabled=oe("submit").disabled=!n.choices.length||!e,oe("restart").disabled=!!Cn?.active(),oe("command").placeholder=n.choices.length?et(e?"input":"remote"):et("end"),oe("hints").replaceChildren();for(let t of n.choices){let i=document.createElement("button");i.textContent=Ao(t.words).split("|")[0],i.onclick=()=>{e&&(oe("command").value=i.textContent,ju())},i.disabled=!e,oe("hints").append(i)}oe("seat").hidden=!Cn?.active(),$t()}function Co(n){["clear","rain","storm"].includes(n)&&(Ce.weather=n,Jt.rain(n)),oi.includes(n)&&(Ce.sky=n,Ce.day=Ns(n)),(n==="lampOff"||n==="lampOn")&&(Ce.lit=n==="lampOn"),vt?.update(),vt?.event(n),(!oi.includes(n)||n==="dawn")&&Jt.fx(n)}function Ku(n,e){En=null,br="",oe("answer").textContent="",Ps="",St=n,Vt=e,An=0,oe("command").value="",oe("hints").hidden=!0,Ds(),Co(Ht(St,Vt.node).fx)}function Io(n){Ei.clear(),Mr(!1),oe("studio").hidden=n!=="edit",oe("viewer").hidden=n==="edit";for(let e of["play","edit"])oe(e).setAttribute("aria-pressed",String(e===n));Yl.render(),n==="play"&&(Ce.zoom=!1,Ls(),vt?.update(),Ds())}function Kp(n){if(Cn?.active()){Ti(et("locked"));return}!n.title[sn]&&n.base==="zh-Hans"&&(sn=n.base,Ls(),Zl()),Io("play"),Ku(n,{node:n.start,turn:0})}function ju(){if(oe("command").disabled||!oe("command").value.trim())return;let n=Bs(St,Vt.node,oe("command").value);if(!n){let t=oe("command"),i=Ht(St,Vt.node);br=t.value.trim();let s=Gp(br,Vt.node==="desk"&&i.text["zh-Hans"]===Xl.nodes[0].text["zh-Hans"]&&St.title["zh-Hans"]===Xl.title["zh-Hans"]);Ei.clear();let r=!s&&Ei.refresh(),o=r?[...oe("matches").querySelectorAll("button")].map(a=>a.textContent):[];En=Wp(br,sn,s,o),oe("matches").hidden=!0,r||(t.value=""),oe("hints").hidden=!0,oe("message").hidden=!0,Ps="",oe("answer").textContent=En.body,vt?.hit(),vt?.finish(),$u(),$t(),t.focus({preventScroll:!0});return}let e={turn:Vt.turn,from:Vt.node,edge:n.id};Cn.active()?(Cn.submit(e)||Ti(et("remote")),Ds()):Ku(St,ks(St,Vt,e))}async function Zl(){let n=new Set([sn,ii].map(e=>e==="ja"?"MagiJP":"MagiCN"));try{await Promise.all([...n].map(e=>document.fonts.load("48px "+e)))}catch{}$t()}oe("command").addEventListener("input",()=>{Ps="",$t()});var Ro=new Set;oe("command").addEventListener("keydown",n=>{if(n.key==="ArrowUp"&&br&&!n.target.value&&!n.isComposing&&n.keyCode!==229&&Qu()){n.preventDefault(),n.target.value=br,n.target.dispatchEvent(new Event("input"));return}n.repeat||n.ctrlKey||n.altKey||n.metaKey||!n.code||Ro.has(n.code)||(!n.isComposing&&n.key==="Enter"&&!oe("command").value&&vt?.finish(),vt?.key(n.code,!0)&&(Ro.add(n.code),Jt.key(Ce.keyboard,n.code,!0)))});document.addEventListener("keyup",n=>{Ro.delete(n.code)&&(vt?.key(n.code,!1),Jt.key(Ce.keyboard,n.code,!1))});function jp(){for(let n of Ro)vt?.key(n,!1);Ro.clear()}oe("command").addEventListener("blur",jp);window.addEventListener("blur",jp);var Qu=ph(oe("command"),ju),Qp=new MutationObserver($t);Qp.observe(oe("matches"),{childList:!0});var Ei=Mh({field:oe("command"),container:oe("matches"),ready:Qu,paint:$t,caption:()=>et("suggest"),context:()=>({book:St,node:Vt.node,turn:Vt.turn,locale:sn,enabled:!oe("viewer").hidden&&oe("hints").hidden&&Cn?.canPlay()!==!1&&!document.querySelector("dialog[open]")})});oe("submit").onclick=()=>{Qu()&&ju()};oe("restart").onclick=()=>Kp(St);oe("hint").onclick=()=>{Ei.clear(),oe("hints").hidden=!oe("hints").hidden};oe("page").onclick=()=>{Zu(),An=(An+1)%Zi,$t()};oe("play").onclick=()=>Io("play");oe("edit").onclick=()=>Io("edit");oe("gear").onclick=d_;oe("settings").addEventListener("close",()=>document.body.classList.remove("rig-open"));oe("connect").onclick=()=>{Ei.clear(),Cn.render(),oe("session").showModal()};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();oe("transcript").onclick=()=>{oe("text").hidden=!oe("text").hidden,Ls(),$t()};function Mr(n){n&&(oe("room").querySelector("canvas")?.removeAttribute("title"),oe("message").hidden=!0,oe("text").hidden=!0,oe("hints").hidden=!0,Ei.clear(),oe("transcript").setAttribute("aria-pressed","false")),document.body.classList.toggle("cinema",n),oe("immersion").setAttribute("aria-pressed",String(n)),oe("immersion").textContent=et(n?"exitCinema":"cinema"),Ps="",vt&&$t(),n&&!oe("command").disabled&&oe("command").focus({preventScroll:!0})}oe("immersion").onclick=()=>Mr(!document.body.classList.contains("cinema"));oe("fullscreen").hidden=!document.fullscreenEnabled;oe("fullscreen").onclick=async()=>{try{await document.documentElement.requestFullscreen(),Mr(!0)}catch{Mr(!0)}};document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Mr(!1)});function eh(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Mr(!1)}oe("room").addEventListener("dblclick",n=>{document.body.classList.contains("cinema")&&!n.target.style.cursor&&eh()});var qp=-1/0;oe("room").addEventListener("pointerup",n=>{n.pointerType==="touch"&&(document.body.classList.contains("cinema")&&n.timeStamp-qp<330&&eh(),qp=n.timeStamp)});oe("zoom").onclick=()=>{Ce.zoom=!Ce.zoom,Ls(),vt?.update()};oe("room").onclick=()=>{!document.querySelector("dialog[open]")&&!oe("command").disabled&&oe("command").focus({preventScroll:!0})};document.addEventListener("keydown",n=>{if(!(n.isComposing||oe("viewer").hidden||document.querySelector("dialog[open]"))){if(n.key==="PageUp"||n.key==="PageDown"){Zu(),Zi>1&&oe("text").hidden&&(n.preventDefault(),An=(An+(n.key==="PageUp"?Zi-1:1))%Zi,$t());return}n.key!=="Escape"||n.keyCode===229||(document.body.classList.contains("cinema")?eh():En?Zu():Ce.zoom&&oe("zoom").click())}});oe("text").hidden=!0;function f_(n,e){if(n==="extension"){Jt.key("M","Dial",!0),oe("connect").click();return}if(n==="deckPlay"){Co("loading");return}if(n==="power"){oe("message").hidden=!0,Co("reboot");return}Ce[n]=ah(Ai[n].choices,Ce[n],e),(n==="font"||n==="size")&&(An=0),Jt.key("M","Dial",!0),ql(),vt?.update(),$t(),document.body.classList.contains("cinema")||Ti(et(n)+" · "+et(String(Ce[n])),1050)}try{vt=rp(oe("room"),Ce,f_,et,()=>Jt.fx("thunder"),n=>Jt.rain(n))}catch(n){console.error(n),oe("text").hidden=!1,oe("zoom").hidden=oe("transcript").hidden=oe("immersion").hidden=oe("fullscreen").hidden=!0,Ti(et("flat"))}Cn=Ep({container:oe("peers"),getLocale:()=>ii,getBook:()=>St,getState:()=>Vt,onCue:n=>{oe("viewer").hidden||document.hidden||(vt?.event(n,!0),Jt.fx(n))},onState:Ku,onStatus:n=>{oe("seat").textContent=n,Ds()}});Ju=Vp({container:oe("studio"),initial:St,getLocale:()=>ii,onStatus:Ti,onPlay:Kp,onEffect:n=>{Io("play"),Co(n)},async onShare(n){let e=new URL(location.href);if(e.hash=new URLSearchParams({s:JSON.stringify(n)}).toString(),e.hash.length>6e4||!/^https?:$/.test(e.protocol))throw Error();await navigator.clipboard.writeText(e.href),Ti(et("copied"))}});Ls();Ds();Zl();Co("reboot");location.hash==="#edit"&&Io("edit");Yp&&Ti(et("invalid"));Hp();window.addEventListener("pagehide",n=>{n.persisted||(Qp.disconnect(),clearTimeout(Yu),Cn.leave(),Yl.dispose(),vt?.dispose(),Jt.dispose(),Ju.destroy())});

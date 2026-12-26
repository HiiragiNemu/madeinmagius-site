var bi={green:["#a4ffb2","#011209",5701605],amber:["#ffcd55","#211216",16749635],paper:["#fff4d8","#100d08",16770743],cyan:["#89edff","#01101b",4898047],rose:["#ff9982","#160608",16737857]},Nc=["pixel","sans","serif","mono"],Fc=[42,48,54,60,66,72,78,84],Tp=["#6e4933","#a49d83","#323334","#946a42","#3e5257","#82372c"],Vi={size:{center:[252,321,52],radius:31,choices:Fc},font:{center:[232,247,45],radius:17,choices:Nc},phosphor:{center:[272,247,45],radius:17,choices:Object.keys(bi)},color:{center:[252,419,34],radius:32,choices:Tp},power:{center:[237,65,41],radius:19}},th=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t%n.length+n.length)%n.length];function nh(n,e){let t=Vi[n].choices;return 2.26-4.52*Math.max(0,t.indexOf(e))/(t.length-1)}function ih(n,e,t,i){let s=null,r="",o=-1/0,a=x=>e(x.clientX,x.clientY);function l(x){r!==x&&(r=x,n.style.cursor=x?["power","color","extension","deckPlay"].includes(x)?"pointer":"grab":"",x&&!document.body.classList.contains("cinema")?n.title=i(x):n.removeAttribute("title"))}function c(x){if(s||!x.isPrimary||x.button!==0)return;let g=a(x);g&&(s={id:x.pointerId,x:x.clientX,y:x.clientY,key:x.shiftKey&&g==="phosphor"?"color":g,moved:!1},x.preventDefault(),n.setPointerCapture(x.pointerId),n.style.cursor="grabbing")}function u(x){if(!s){x.pointerType!=="touch"&&l(a(x));return}if(x.pointerId!==s.id)return;let g=x.clientX-s.x-(x.clientY-s.y);Math.abs(g)<14||(s.moved=!0,s.x=x.clientX,s.y=x.clientY,["power","extension","deckPlay"].includes(s.key)||t(s.key,Math.sign(g)))}function h(x){if(!s||x.pointerId!==s.id)return;let g=s;s=null,n.style.cursor="",r="",!g.moved&&x.type==="pointerup"&&t(g.key,x.shiftKey?-1:1)}function f(x){let g=a(x),p=x.deltaY||x.deltaX;!g||["power","extension","deckPlay"].includes(g)||!p||x.ctrlKey||(x.preventDefault(),!(x.timeStamp-o<85)&&(o=x.timeStamp,t(x.shiftKey&&g==="phosphor"?"color":g,-Math.sign(p))))}let d=new AbortController,m=(x,g)=>n.addEventListener(x,g,{signal:d.signal,passive:!1});return m("pointerdown",c),m("pointermove",u),m("pointerup",h),m("pointercancel",h),m("lostpointercapture",h),m("pointerleave",()=>{s||l("")}),m("wheel",f),()=>d.abort()}var aa={night:[7511763,5421783,.12,.48,7430236,0],blueHour:[6524415,8633087,.64,2.4,5395856,.36],dawn:[16770753,16763779,.82,3.8,9528403,1.37],noon:[14937599,15597311,1.17,4.5,10918019,1.65],sunset:[16746574,16742710,.44,3.45,9458529,1.74],emerald:[2293657,1638278,.51,3.1,2512976,.97],violet:[11750399,13119231,.55,2.87,10047400,.92],red:[16721713,16718101,.55,3.05,8727876,1.12]},ii=Object.keys(aa),us=n=>n==="noon"||n==="dawn",sh=n=>Object.hasOwn(aa,n)?aa[n]:aa.night;var Oc={soft:[22,24,5,12,22,12,23],classic:[51,70,12,59,61,40,44],worn:[79,92,76,80,74,87,86]},js=["scan","curve","sync","fringe","bloom","grain","shade"],rh=n=>Object.fromEntries(js.map((e,t)=>[e,Oc[n][t]])),oh={editorCRT:!0,tubeCRT:!0,...rh("classic")},Zr=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;function la(n,e){return Object.fromEntries(js.map(t=>[t,n[e]?Zr(n[t])/100:0]))}function Ep(n,e,t,i,s,r){let o=Math.max(Math.abs(n),Math.abs(e)),a=Math.min(1,Math.min(s,r)/650),l=Math.floor((e+1)*Math.min(460,r*.42)),c=Math.sin(l*13.85+.9)*.54+Math.sin(l*.085)*.63+Math.sin(e*12)*.85;return[t*n*(e*e+.15*n*n)*Math.min(10,s*.013)+c*i*(1.55+o*.6)*a,t*e*(n*n+.15*e*e)*Math.min(11,r*.014)]}function Ap(n,e,t,i){let s=document.createElement("canvas");s.width=208,s.height=i?Math.min(880,Math.max(192,Math.round(e))):164;let r=s.getContext("2d"),o=r.createImageData(s.width,s.height);for(let a=0,l=0;a<s.height;a++){let c=a*2/(s.height-1)-1;for(let u=0;u<s.width;u++,l+=4){let[h,f]=Ep(u*2/(s.width-1)-1,c,t,i,n,e);o.data[l]=128+h*8,o.data[l+1]=128+f*8,o.data[l+3]=255}}return r.putImageData(o,0,0),s.toDataURL()}function Cp(){let n=document.createElement("canvas");n.width=n.height=160;let e=n.getContext("2d"),t=e.createImageData(160,160),i=341;for(let s=0;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]=t.data[s+1]=t.data[s+2]=i>>>24,t.data[s+3]=255;return e.putImageData(t,0,0),n.toDataURL()}function ah(n,e,t,i){let s=_=>document.getElementById(_),r=s("tube-shell"),o=s("tube-ui"),a=s("optics"),l=(_,v)=>o.style.setProperty("--tube-"+_,v),c=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,h=0,f="",d;function m(){h=0;let _=o.clientWidth,v=o.clientHeight,{curve:T,sync:A}=la(n,"editorCRT");if(!_||!v||!u||!(T||A)){o.style.removeProperty("filter");return}let w=[_,v,T,A].join("/");f!==w&&(f=w,s("tube-map").setAttribute("href",Ap(_,v,T,A))),o.style.filter='url("#tube-lens")'}function x(){h||(h=requestAnimationFrame(m))}function g(){let _=la(n,"editorCRT");if(u=!s("studio").hidden&&Object.values(_).some(Boolean),r.classList.toggle("tube-on",u),s("crt").setAttribute("aria-pressed",String(s("studio").hidden?n.tubeCRT&&js.some(T=>Zr(n[T])>0):u)),s("crt").title=i("optics"),!u){o.style.removeProperty("filter");return}d||(d=Cp());let v=document.documentElement.dataset.theme==="paper";l("grain-map",'url("'+d+'")'),l("fringe",_.fringe*1.95+"px"),l("red","rgba(255,66,21,"+_.fringe*.97+")"),l("blue","rgba(0,204,255,"+_.fringe*.97+")"),l("glow",_.bloom*10+"px"),l("beam","color-mix(in srgb, currentColor "+(v?17:63)*_.bloom+"%, transparent)"),l("grain",_.grain*(v?.083:.102)),l("scan",_.scan*(v?.26:.42)),l("shade",_.shade*(v?.65:1)),l("curve",_.curve),l("edge",Math.round(_.curve*32)+"px"),l("roll",c.matches||n.steady?0:_.sync*.085),o.classList.toggle("tube-still",c.matches||n.steady||!_.sync),x()}function p(){let _=s("optics-controls");_.replaceChildren();let v=(N,Z,z)=>{let k=document.createElement(Z);return N.append(k),z&&(k.textContent=z),k};function T(){e(),g(),t(),J()}let A=v(_,"div");A.className="tube-targets";for(let N of["editorCRT","tubeCRT"]){let Z=v(A,"label",i(N)),z=v(Z,"input");z.type="checkbox",z.id="opt-"+N,z.onchange=()=>{n[N]=z.checked,T()}}let w=v(_,"label",i("animation")),R=v(w,"input");R.type="checkbox",R.id="opt-live",R.onchange=()=>{n.steady=!R.checked,T()};let M=v(_,"label",i("trackingBand")),S=v(M,"input");S.type="checkbox",S.id="opt-trackingBand",S.onchange=()=>{n.trackingBand=S.checked,T()};let U=v(_,"div");U.className="tube-bank";for(let N of["bypass",...Object.keys(Oc)]){let Z=v(U,"button",i(N));Z.dataset.profile=N,Z.onclick=()=>{N==="bypass"?n.editorCRT=n.tubeCRT=!1:(Object.assign(n,rh(N)),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0),T()}}for(let N of js){let Z=v(_,"label",i(N));Z.className="tube-slider";let z=v(Z,"input");z.type="range",z.min=0,z.max=100,z.id="opt-"+N,z.setAttribute("aria-label",i(N));let k=v(Z,"output");k.id="value-"+N,k.setAttribute("for",z.id),z.oninput=()=>{n[N]=Zr(z.valueAsNumber),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0,T()}}let B=v(_,"p",i("opticsNote"));B.className="tube-tip";function J(){R.checked=!n.steady,S.checked=n.trackingBand,S.disabled=n.steady,B.textContent=i(n.steady?"pausedBeam":"opticsNote");let N=!n.editorCRT&&!n.tubeCRT;for(let Z of["editorCRT","tubeCRT"])s("opt-"+Z).checked=n[Z];for(let Z of U.children){let z=Z.dataset.profile,k=z==="bypass"?N:n[s("studio").hidden?"tubeCRT":"editorCRT"]&&js.every((q,I)=>n[q]===Oc[z][I]);Z.setAttribute("aria-pressed",String(k))}for(let Z of js)s("opt-"+Z).value=Zr(n[Z]),s("value-"+Z).textContent=Zr(n[Z])+"%"}J(),a.showModal()}let b=new ResizeObserver(()=>{u&&x()});return b.observe(o),c.addEventListener("change",g),{open:p,render:g,dispose(){b.disconnect(),c.removeEventListener("change",g),h&&cancelAnimationFrame(h)}}}var Vn={"zh-Hans":"简体中文",ja:"日本語",en:"English"},Mi=["storm","rain","clear","thunder","lampOff","lampOn","lamp","powerCycle","red","phone","clockSlip","footsteps","apparition","wrongLine","signal","knock","blackout","reboot","loading","violet","emerald","blueHour","night","dawn","noon","sunset"],hs=["quiet","storm","rain","clear","thunder","powerCycle","clockSlip","footsteps","apparition","wrongLine","knock","signal","phone","lamp","dawn","blackout","lampOff","lampOn","reboot","loading",...ii.filter(n=>n!=="dawn")],ca=n=>/^zh(?:-|$)/i.test(n)?"zh-Hans":/^ja(?:-|$)/i.test(n)?"ja":"en",ua=(n,e,t="zh-Hans")=>n?.[e]||n?.[t]||n?.en||Object.values(n||{}).find(Boolean)||"",zn=n=>n.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)).replace(/[\s。．、.!！?？“”「」]+/gu,""),Jt=(n,e)=>n.nodes.find(t=>t.id===e);function Hi(n){let e=(a,l)=>{if(!a)throw new Error(l)},t=(a,l)=>typeof a=="string"&&a.length<=l&&!!a.trim(),i=a=>t(a,40)&&/^[a-z][a-z0-9_-]*$/i.test(a),s=(a,l)=>{e(a&&typeof a=="object"&&!Array.isArray(a)&&Object.hasOwn(a,n.base)&&Object.keys(a).length<=24,"text");for(let[c,u]of Object.entries(a))e(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(c)&&t(u,l),"text")};e(n?.version===1&&typeof n.base=="string"&&Array.isArray(n.nodes)&&n.nodes.length>0&&n.nodes.length<=500,"format"),s(n.title,96);let r=new Set;for(let a of n.nodes)e(i(a?.id)&&!r.has(a.id),"id"),r.add(a.id);e(r.has(n.start),"start");for(let a of n.nodes){s(a.text,1200),e(Array.isArray(a.choices)&&a.choices.length<=24,"choices"),e(hs.includes(a.fx),"fx");let l=new Map,c=new Set;for(let u of a.choices){e(i(u?.id)&&!c.has(u.id)&&r.has(u.to),"link"),c.add(u.id),s(u.words,256);for(let h of Object.values(u.words))for(let f of h.split("|")){let d=zn(f);e(d&&(!l.has(d)||l.get(d)===u.id),"ambiguous"),l.set(d,u.id)}}}let o=new Set([n.start]);for(let a of o)for(let l of Jt(n,a).choices)o.add(l.to);return e(o.size===r.size,"unreachable"),n}function Qs(n,e,t){let i=zn(t);return Jt(n,e)?.choices.find(s=>Object.values(s.words).some(r=>r.split("|").some(o=>zn(o)===i)))}function er(n,e,t){if(!t||t.turn!==e.turn||t.from!==e.node)return null;let i=Jt(n,t.from)?.choices.find(s=>s.id===t.edge);return i?{node:i.to,turn:e.turn+1}:null}function lh(n,e){let t=!1,i=-1/0;return n.addEventListener("compositionstart",()=>{t=!0}),n.addEventListener("compositionend",()=>{t=!1,i=performance.now()}),n.addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||s.keyCode===229||t||(s.preventDefault(),!s.repeat&&performance.now()-i>75&&e())}),()=>!t&&performance.now()-i>75}var hh=n=>new Map(n.flatMap(e=>{let t=e.split("|").map(zn);return t.map(i=>[i,t[0]])})),Bc=hh(["查看|看|看看|看一看|瞧|瞧瞧|瞅瞅|察看|观察|检查|检视|细看|查验|调查|查","打开|开启|开|开开","关闭|关|关上|关掉","拆|拆开","读|阅读|读读|念|翻阅","拿起|拿|拾起|捡起|拾取|捡","取出|拿出","放下","放回","敲|敲击|敲敲|叩|叩击|敲响","接听|接|接起|接通|接起来","等待|等|等等|等候","回答|答复|回应|回复","说出|说|报上|报出|告诉","给|递给|交给","递|交出|递出","保持","进入|走进|进","离开|走出|退出","去|前往|走向","走|移动","转身|回头","推|推开","拉|拉开","按|按下","点亮|点燃","听|听听|倾听","搜查|搜索|搜寻","使用|用","寻找|找|找找","放弃","返回|回去","坐下","站起|站起来","躲|躲进","触摸|摸|触碰","向左|往左","向右|往右","向前|往前","丢弃|扔掉|丢掉"]),fh=[...Bc.keys()].sort((n,e)=>e.length-n.length).join("|"),Rp=new RegExp("^("+fh+")(.*)$"),Ip=new RegExp("^(?:把|将)?(.+?)("+fh+")$"),kc=n=>n.replace(/^(?:这|那)(?:[封个扇本把张台盏只件支枚串])?/,"").replace(/^(?:我的|上面的|个)/,""),ch=hh(["拆信|拆信封|拆信件|拆信看看|拆信封看看|打开信看看|打开信封看看","读信|读书信|查看信|查看信件|读信件|读信封|读信的内容|查看信的内容","查看邮戳|查看信上的邮戳|查看信封上的邮戳|查看邮章","敲桌子|敲桌|敲桌面|敲桌板","回应|回敲|敲回去","接听|接听电话|接听电话筒|接听来电|拿起电话|拿起电话筒|拿起听筒|接听起来","等待|等一等|等一会|等一会儿|等会儿|等会|等片刻|等着","等待到天亮|等待天亮|等待到早上|等待到明天早上","递信|给他信|给他信封|把信给他|把信递给他|把信交给他|递信封|交信|交出信封","沉默|保持沉默|保持安静|安静|闭嘴|闭口|一言不发|一声不吭","说出名字|说出姓名|说出自己的名字|说出他我的名字|说出对方我的名字|自报姓名|报名字|报姓名","手紙を開ける|手紙を開く|手紙をあける|手紙開ける|てがみをあける|手紙を開けて|手紙を開けます","読む|手紙を読む|手紙をよむ|てがみをよむ","消印を見る|消印をみる|消印を確認する|消印を調べる","電話に出る|電話をとる|電話を取る|電話にでる|電話に出て|電話に出ます","黙る|黙っている|黙っておく","名乗る|名前を言う|名前を教える","answer phone|take call|answer call|pick up phone","inspect stamp|check stamp|examine stamp|look at stamp","check postmark|inspect postmark|look at postmark|examine postmark","stay silent|keep quiet|stay quiet|remain silent","give name|say my name|tell my name","open envelope|open up envelope","open letter|open up letter"]),dh=new Map(Object.entries({柴信:"拆信",拆心:"拆信",拆新:"拆信",拆芯:"拆信",信风:"信封",信峰:"信封",邮搓:"邮戳",邮错:"邮戳",邮撮:"邮戳",邮绰:"邮戳",油戳:"邮戳",游戳:"邮戳",电化:"电话",电画:"电话",点话:"电话",电花:"电话",沉墨:"沉默",陈默:"沉默",沉寞:"沉默",名子:"名字",桌字:"桌子",开们:"开门",关们:"关门",开登:"开灯",关登:"关灯"})),Pp=new RegExp([...dh.keys()].sort((n,e)=>e.length-n.length).join("|")),ph=/口令|密码|暗号|谜底|谜题|谜语|答案|暗証|合言葉|パスワード|ぱすわーど|謎解き|正解|\b(?:pin|passcode|password|code|riddle|puzzle|solution)\b/i,Lp=/[\p{N}零〇一二两三四五六七八九十百千万]|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|twice)\b/u,Dp=/不|没|勿|别|禁止|拒绝|然后|接着|之后|还是|或者|并且|再|ない|ません|せず|そして|または|\b(?:not|never|no|dont|without|and|then|or|but)\b/u,Up=/^(?:answer|ask|call|check|climb|close|deliver|enter|examine|follow|get|give|go|grab|hand|hide|ignore|inspect|keep|knock|leave|light|listen|lock|look|move|open|pick|press|pull|push|read|return|run|say|search|silence|speak|stay|stop|switch|take|tell|turn|unlock|use|wait|walk|write)\b/,Np=/(?:見る|みる|調べる|開ける|あける|切る|する|聞く|たたく|渡す|わたす|まつ|待つ|でる|取る|だまる|なのる|行く|入る|閉める|出る)$/;function uh(n){let e=n.normalize("NFKC").toLowerCase().trim().replace(/[.!?。！？]+$/u,"").trim();if(!e||e.length>48||ph.test(e)||!/^[\p{L}\p{M} 　]+$/u.test(e))return;e=e.replace(/^(?:please |i want to |could you |can you )/,"").replace(/\b(?:the|an|a) /g,"").replace(/^(?:请|麻烦)?(?:帮我|我想要|我想|我要|让我|我)?(?:先|试着)?/,"").replace(/^等一会/,"等会").replace(/(?:一下子|一下|一看|一等)/,"").replace(/(?:吧|呀|啊|啦|呢|了)$/,"");let t=zn(e);if(!t)return;if(/^(?:不接|不接听)(?:电话|来电)?$/.test(t))return{key:t,intent:"不接",negative:!0};if(/^(?:不说话|不出声|一言不发|一声不吭)$/.test(t))return{key:t,intent:"沉默",negative:!0};if(Lp.test(e)||Dp.test(e))return;let i=t.replace(Pp,c=>dh.get(c)),s=i.replace(/^(?:把|将)(.+)$/,(c,u)=>"把"+kc(u)).replace(/(拆开|打开)看看$/,"$1"),r=s,o=Rp.exec(s),a=!o&&Ip.exec(s);o&&(r=Bc.get(o[1])+kc(o[2].replace(/^下(?=.)/,""))),a&&(r=Bc.get(a[2])+kc(a[1]));let l=ch.get(r)||ch.get(s)||(o||a||Up.test(e)||Np.test(i)?r:null);return{key:t,intent:l,typo:i!==t}}function Fp(n,e){if(n===e||Math.min(n.length,e.length)<4||Math.abs(n.length-e.length)>1)return!1;if(n.length===e.length&&/^[ぁ-ゖ]+$/.test(n+e)){let i=s=>s.normalize("NFD").replace(/[\u3099\u309a]/g,"");return i(n)===i(e)&&[...n].filter((s,r)=>e[r]!==s).length===1}if(!/^[a-z]+$/.test(n+e))return!1;n.length>e.length&&([n,e]=[e,n]);let t=0;for(;t<n.length&&n[t]===e[t];)t++;return n.length!==e.length?n.slice(t)===e.slice(t+1):n[t]===e[t+1]&&n[t+1]===e[t]&&n.slice(t+2)===e.slice(t+2)}function Op(n,e){if(n.key.length>1&&n.intent===e.intent)return n.typo?"near":"alias";if(!(n.negative||e.negative||n.typo)){if(e.key.startsWith(n.key)){let t=/^[a-z]+$/.test(n.key),i=t?3:/^[拆读敲接等看]$/.test(n.key)?1:2;if(n.key.length>=i&&e.key.length-n.key.length<=(t?10:4))return"prefix"}if(Fp(n.key,e.key))return"near"}}function mh(n,e,t,i){if(typeof t!="string"||t.length>256)return[];let s=Jt(n,e);if(!s?.choices.length||Object.values(s.text||{}).some(a=>ph.test(a)))return[];let r=uh(t);if(!r||Qs(n,e,t))return[];let o=[];for(let a of s.choices){let l=Object.hasOwn(a.words,i)?i:i?ca(i):n.base,c,u;for(let[h,f]of Object.entries(a.words))for(let d of f.split("|")){let m=d.trim(),x=uh(m);if(!x?.intent||x.typo||m.length>(/^[a-z ]+$/i.test(m)?24:10))continue;h===l&&(!u||r.negative&&x.negative&&r.intent===x.intent)&&(u=m);let g=Op(r,x);if(!g)continue;let p=g==="alias"?3:g==="near"?2:r.key.length/x.key.length;(!c||p>c.score)&&(c={score:p,edge:a.id,word:m,reason:g})}c&&o.push({...c,word:u||c.word})}return o.sort((a,l)=>l.score-a.score),o.slice(0,3).filter(a=>a.reason===o[0].reason).map(({edge:a,word:l,reason:c})=>({edge:a,word:l,reason:c}))}function gh({field:n,container:e,context:t,ready:i,paint:s,caption:r}){let o=[],a,l;function c(){clearTimeout(l),o=[],a=null,e.hidden=!0,e.replaceChildren()}function u(){if(!a||n.disabled||!i()||n.value!==a.query)return!1;let{book:d,node:m,turn:x,locale:g,enabled:p}=t();return p&&d===a.book&&x===a.turn&&m===a.node&&g===a.locale}function h(d){if(!u())return c(),!1;let m=o[d];return!m||Qs(a.book,a.node,m.word)?.id!==m.edge?!1:(n.value=m.word,c(),s(),n.focus({preventScroll:!0}),!0)}function f(){if(c(),n.disabled||!n.value||!i())return!1;let d=t();if(!d.enabled||(o=mh(d.book,d.node,n.value,d.locale),!o.length))return!1;a={...d,query:n.value};let m=e.ownerDocument.createElement("span");return m.textContent=r(),e.append(m),o.forEach(({word:x},g)=>{let p=e.ownerDocument.createElement("button");p.type="button",p.textContent=x,p.lang=d.locale,p.onclick=()=>h(g),e.append(p)}),e.hidden=!1,!0}return n.addEventListener("keydown",d=>{if(!(d.isComposing||d.keyCode===229||!i())){if(d.key==="Escape"){c();return}d.key!=="Tab"||d.shiftKey||d.ctrlKey||d.altKey||d.metaKey||d.repeat||n.selectionStart!==n.value.length||n.selectionEnd!==n.value.length||o.length===1&&h(0)&&d.preventDefault()}}),n.addEventListener("compositionstart",c),n.addEventListener("compositionend",()=>{c(),l=setTimeout(f,100)}),n.addEventListener("input",()=>{c(),i()?f():l=setTimeout(f,100)}),{refresh:f,clear:c}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qh=0,T1=1,Yh=2;var E1=1,cl=2,li=3,Ri=0,Wt=1,ci=2,Ui=0,ys=1,Oo=2,A1=3,C1=4,Zh=5,Ki=100,Jh=101,$h=102,Kh=103,jh=104,Qh=200,e0=201,t0=202,n0=203,Fa=204,Oa=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,u0=213,h0=214,ul=0,hl=1,fl=2,vs=3,dl=4,pl=5,ml=6,gl=7,xl=0,f0=1,d0=2,Ni=0,p0=1,m0=2,g0=3,x0=4,y0=5,v0=6,_0=7;var R1=300,Is=301,Ps=302,yl=303,vl=304,ko=306,_s=1e3,$i=1001,ka=1002,pn=1003,b0=1004;var Bo=1005;var Gt=1006,_l=1007;var ui=1008;var An=1009,I1=1010,P1=1011,Ar=1012,bl=1013,ts=1014,Jn=1015,ns=1016,Ml=1017,Sl=1018,Cr=1020,L1=35902,D1=35899,U1=1021,N1=1022,Un=1023,gr=1026,Rr=1027,wl=1028,Tl=1029,F1=1030,El=1031;var Al=1033,zo=33776,Vo=33777,Ho=33778,Go=33779,Cl=35840,Rl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,kl=37811,Bl=37812,zl=37813,Vl=37814,Hl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Jl=36492,$l=36494,Kl=36495,jl=36283,Ql=36284,ec=36285,tc=36286;var ao=2300,Ba=2301,Na=2302,f1=2400,d1=2401,p1=2402;var M0=3200,S0=3201;var nc=0,w0=1,$n="",Ft="srgb",bs="srgb-linear",lo="linear",pt="srgb";var gs=7680;var m1=519,T0=512,E0=513,A0=514,O1=515,C0=516,R0=517,I0=518,P0=519,g1=35044,k1=35048;var B1="300 es",Xn=2e3,co=2001;var Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,io=Math.PI/180,Ms=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function z1(n,e){return(n%e+e)%e}function kp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bp(n,e,t){return n!==e?(t-n)/(e-n):0}function so(n,e,t){return(1-t)*n+t*e}function zp(n,e,t,i){return so(n,e,1-Math.exp(-t*i))}function Vp(n,e=1){return e-Math.abs(z1(n,e*2)-e)}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xp(n,e){return n+Math.random()*(e-n)}function qp(n){return n*(.5-Math.random())}function Yp(n){n!==void 0&&(xh=n);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(n){return n*io}function Jp(n){return n*Ms}function $p(n){return(n&n-1)===0&&n!==0}function Kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ir={DEG2RAD:io,RAD2DEG:Ms,generateUUID:Ls,clamp:et,euclideanModulo:z1,mapLinear:kp,inverseLerp:Bp,lerp:so,damp:zp,pingpong:Vp,smoothstep:Hp,smootherstep:Gp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:$p,ceilPowerOfTwo:Kp,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Qp,normalize:on,denormalize:pr},Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==m){let g=1-a,p=l*f+c*d+u*m+h*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,p*b);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}let v=a*b;if(l=l*g+f*v,c=c*g+d*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new O,yh=new Ln,je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],T=s[2],A=s[5],w=s[8];return r[0]=o*x+a*b+l*T,r[3]=o*g+a*_+l*A,r[6]=o*p+a*v+l*w,r[1]=c*x+u*b+h*T,r[4]=c*g+u*_+h*A,r[7]=c*p+u*v+h*w,r[2]=f*x+d*b+m*T,r[5]=f*g+d*_+m*A,r[8]=f*p+d*v+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new je;function V1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=uo("canvas");return n.style.display="block",n}var vh={};function xr(n){n in vh||(vh[n]=!0,console.warn(n))}function D0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _h=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:_h,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:_h,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var ot=em();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tr,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=uo("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hc(s[o].image)):r.push(Hc(s[o]))}else r=Hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nm=0,Gc=new O,an=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$i,s=$i,r=Gt,o=ui,a=Un,l=An,c=n.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ls(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==R1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=R1;an.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,T=(p+1)/2,A=(u+f)/4,w=(h+x)/4,R=(m+g)/4;return _>v&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=w/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=R/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new an(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Va{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ho=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),fa.subVectors(this.max,Jr),nr.subVectors(e.a,Jr),ir.subVectors(e.b,Jr),sr.subVectors(e.c,Jr),Gi.subVectors(ir,nr),Wi.subVectors(sr,ir),fs.subVectors(nr,sr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-fs.z,fs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,fs.z,0,-fs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-fs.y,fs.x,0];return!Wc(t,nr,ir,sr,fa)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,nr,ir,sr,fa))?!1:(da.crossVectors(Gi,Wi),t=[da.x,da.y,da.z],Wc(t,nr,ir,sr,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,ha=new ri,nr=new O,ir=new O,sr=new O,Gi=new O,Wi=new O,fs=new O,Jr=new O,fa=new O,da=new O,ds=new O;function Wc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ds.fromArray(n,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),u=i.dot(ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var im=new ri,$r=new O,Xc=new O,Pi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):im.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Xc)),this.expandByPoint($r.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new O,qc=new O,pa=new O,Xi=new O,Yc=new O,ma=new O,Zc=new O,fo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qc.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=Xi.dot(this.direction),l=-Xi.dot(pa),c=Xi.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qc).addScaledVector(pa,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){Yc.subVectors(t,e),ma.subVectors(i,e),Zc.crossVectors(Yc,ma);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(ma.crossVectors(Xi,ma));if(l<0)return null;let c=a*this.direction.dot(Yc.cross(Xi));if(c<0||l+c>o)return null;let u=-a*Xi.dot(Zc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),qi.crossVectors(i,Sn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),qi.crossVectors(i,Sn)),qi.normalize(),ga.crossVectors(Sn,qi),s[0]=qi.x,s[4]=ga.x,s[8]=Sn.x,s[1]=qi.y,s[5]=ga.y,s[9]=Sn.y,s[2]=qi.z,s[6]=ga.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],_=i[7],v=i[11],T=i[15],A=s[0],w=s[4],R=s[8],M=s[12],S=s[1],U=s[5],B=s[9],J=s[13],N=s[2],Z=s[6],z=s[10],k=s[14],q=s[3],I=s[7],K=s[11],oe=s[15];return r[0]=o*A+a*S+l*N+c*q,r[4]=o*w+a*U+l*Z+c*I,r[8]=o*R+a*B+l*z+c*K,r[12]=o*M+a*J+l*k+c*oe,r[1]=u*A+h*S+f*N+d*q,r[5]=u*w+h*U+f*Z+d*I,r[9]=u*R+h*B+f*z+d*K,r[13]=u*M+h*J+f*k+d*oe,r[2]=m*A+x*S+g*N+p*q,r[6]=m*w+x*U+g*Z+p*I,r[10]=m*R+x*B+g*z+p*K,r[14]=m*M+x*J+g*k+p*oe,r[3]=b*A+_*S+v*N+T*q,r[7]=b*w+_*U+v*Z+T*I,r[11]=b*R+_*B+v*z+T*K,r[15]=b*M+_*J+v*k+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*c-x*f*c+x*l*d-a*g*d-h*l*p+a*f*p,_=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,v=u*x*c-m*h*c+m*a*d-o*x*d-u*a*p+o*h*p,T=m*h*l-u*x*l-m*a*f+o*x*f+u*a*g-o*h*g,A=t*b+i*_+s*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=b*w,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*w,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*w,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*w,e[4]=_*w,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*w,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*w,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*w,e[8]=v*w,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*w,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*w,e[12]=T*w,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*w,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*w,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=l*c,_=l*u,v=l*h,T=i.x,A=i.y,w=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+_)*w,s[9]=(g-b)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,u=1/o,h=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rr=new O,Gn=new st,sm=new O(0,0,0),rm=new O(1,1,1),qi=new O,ga=new O,Sn=new O,Mh=new st,Sh=new Ln,mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,wh=new O,or=new Ln,Ti=new st,xa=new O,Kr=new O,am=new O,lm=new Ln,Th=new O(1,0,0),Eh=new O(0,1,0),Ah=new O(0,0,1),Ch={type:"added"},cm={type:"removed"},ar={type:"childadded",child:null},Jc={type:"childremoved",child:null},At=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new mn,i=new Ln,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new je}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xa.copy(e):xa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Kr,xa,this.up):Ti.lookAt(xa,Kr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ti),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new O(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new O,Ei=new O,$c=new O,Ai=new O,lr=new O,cr=new O,Rh=new O,Kc=new O,jc=new O,Qc=new O,e1=new dt,t1=new dt,n1=new dt,Ji=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),Ei.subVectors(i,t),$c.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(Ei),l=Wn.dot($c),c=Ei.dot(Ei),u=Ei.dot($c),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return e1.setScalar(0),t1.setScalar(0),n1.setScalar(0),e1.fromBufferAttribute(e,t),t1.fromBufferAttribute(e,i),n1.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(e1,r.x),o.addScaledVector(t1,r.y),o.addScaledVector(n1,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),Ei.subVectors(e,t),Wn.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Wn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),Kc.subVectors(e,i);let l=lr.dot(Kc),c=cr.dot(Kc);if(l<=0&&c<=0)return t.copy(i);jc.subVectors(e,s);let u=lr.dot(jc),h=cr.dot(jc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(lr,o);Qc.subVectors(e,r);let d=lr.dot(Qc),m=cr.dot(Qc);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(cr,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Rh.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Rh,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function i1(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=z1(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=i1(o,r,e+1/3),this.g=i1(o,r,e),this.b=i1(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=U0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ot.workingToColorSpace(Kt.copy(this),e),Math.round(et(Kt.r*255,0,255))*65536+Math.round(et(Kt.g*255,0,255))*256+Math.round(et(Kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ft){ot.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ya);let i=so(Yi.h,ya.h,t),s=so(Yi.s,ya.s,t),r=so(Yi.l,ya.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Xe;Xe.NAMES=U0;var um=0,oi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=ys,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mo=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new O,va=new Te,hm=0,Ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=g1,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==g1&&(e.usage=this.usage),e}};var go=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xo=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},fm=0,Pn=new st,s1=new At,ur=new O,wn=new ri,jr=new ri,zt=new O,xt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?xo:go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return s1.lookAt(e),s1.updateMatrix(),this.applyMatrix4(s1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(wn.min,jr.min),wn.expandByPoint(zt),zt.addVectors(wn.max,jr.max),wn.expandByPoint(zt)):(wn.expandByPoint(jr.min),wn.expandByPoint(jr.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zt.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(e,c),zt.add(ur)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let c=new O,u=new O,h=new O,f=new Te,d=new Te,m=new Te,x=new O,g=new O;function p(R,M,S){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(U),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(U),a[R].add(x),a[M].add(x),a[S].add(x),l[R].add(g),l[M].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){let S=b[R],U=S.start,B=S.count;for(let J=U,N=U+B;J<N;J+=3)p(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let _=new O,v=new O,T=new O,A=new O;function w(R){T.fromBufferAttribute(s,R),A.copy(T);let M=a[R];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(A,M);let U=v.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,U)}for(let R=0,M=b.length;R<M;++R){let S=b[R],U=S.start,B=S.count;for(let J=U,N=U+B;J<N;J+=3)w(e.getX(J+0)),w(e.getX(J+1)),w(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Ht(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new st,ps=new fo,_a=new Pi,Ph=new O,ba=new O,Ma=new O,Sa=new O,r1=new O,wa=new O,Lh=new O,Ta=new O,$e=class extends At{constructor(e=new xt,t=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(r1.fromBufferAttribute(h,e),o?wa.addScaledVector(r1,u):wa.addScaledVector(r1.sub(t),u))}t.add(wa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(_a.containsPoint(ps.origin)===!1&&(ps.intersectSphere(_a,Ph)===null||ps.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,T=_;v<T;v+=3){let A=a.getX(v),w=a.getX(v+1),R=a.getX(v+2);s=Ea(this,p,e,i,c,u,h,A,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Ea(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,T=_;v<T;v+=3){let A=v,w=v+1,R=v+2;s=Ea(this,p,e,i,c,u,h,A,w,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,v=g+2;s=Ea(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function dm(n,e,t,i,s,r,o,a){let l;if(e.side===Wt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:n}}function Ea(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ba),n.getVertexPosition(l,Ma),n.getVertexPosition(c,Sa);let u=dm(n,e,t,i,ba,Ma,Sa,Lh);if(u){let h=new O;Ji.getBarycoord(Lh,ba,Ma,Sa,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,l,c,h,new Te)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,l,c,h,new Te)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Ji.getNormal(ba,Ma,Sa,f.normal),u.face=f,u.barycoord=h}return u}var Ct=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function m(x,g,p,b,_,v,T,A,w,R,M){let S=v/w,U=T/R,B=v/2,J=T/2,N=A/2,Z=w+1,z=R+1,k=0,q=0,I=new O;for(let K=0;K<z;K++){let oe=K*U-J;for(let ye=0;ye<Z;ye++){let W=ye*S-B;I[x]=W*b,I[g]=oe*_,I[p]=N,c.push(I.x,I.y,I.z),I[x]=0,I[g]=0,I[p]=A>0?1:-1,u.push(I.x,I.y,I.z),h.push(ye/w),h.push(1-K/R),k+=1}}for(let K=0;K<R;K++)for(let oe=0;oe<w;oe++){let ye=f+oe+Z*K,W=f+oe+Z*(K+1),me=f+(oe+1)+Z*(K+1),de=f+(oe+1)+Z*K;l.push(ye,W,de),l.push(W,me,de),q+=6}a.addGroup(d,q,M),d+=q,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function pm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function H1(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var N0={clone:Ds,merge:en},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new O,Dh=new Te,Uh=new Te,Vt=class extends yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Uh),t.subVectors(Uh,Dh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,fr=1,Ga=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(hr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(hr,fr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(hr,fr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(hr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(hr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},vo=class extends an{constructor(e=[],t=Is,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Ui});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Gt),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ss=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ji=class extends an{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,u=pn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new st,Nh=new st,Aa=[],Fh=new ri,ym=new st,Qr=new $e,eo=new Pi,_o=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),Fh.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),eo.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(i),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Nh.multiplyMatrices(i,dr),Qr.matrixWorld=Nh,Qr.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,wl,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},o1=new O,vm=new O,_m=new je,si=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=o1.subVectors(i,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(o1),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_m.getNormalMatrix(e),s=this.coplanarPoint(o1).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Pi,bm=new Te(.5,.5),Ca=new O,br=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],_=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,p-m,T-b).normalize(),s[1].setComponents(c+o,d+u,p+m,T+b).normalize(),s[2].setComponents(c+a,d+h,p+x,T+_).normalize(),s[3].setComponents(c-a,d-h,p-x,T-_).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,T-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-v).normalize(),t===Xn)s[5].setComponents(c+l,d+f,p+g,T+v).normalize();else if(t===co)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=bm.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xa=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new st,x1=new fo,Ra=new Pi,Ia=new O,bo=class extends At{constructor(e=new xt,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Oh.copy(s).invert(),x1.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Ia.fromBufferAttribute(h,g),kh(Ia,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ia.fromBufferAttribute(h,m),kh(Ia,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kh(n,e,t,i,s,r,o){let a=x1.distanceSqToPoint(n);if(a<t){let l=new O;x1.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class extends an{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends an{constructor(e,t,i=ts,s,r,o,a=pn,l=pn,c,u=gr,h=1){if(u!==gr&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ai=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function b(){let v=new O,T=new O,A=0,w=(t-e)/i;for(let R=0;R<=r;R++){let M=[],S=R/r,U=S*(t-e)+e;for(let B=0;B<=s;B++){let J=B/s,N=J*l+a,Z=Math.sin(N),z=Math.cos(N);T.x=U*Z,T.y=-S*i+g,T.z=U*z,h.push(T.x,T.y,T.z),v.set(Z,w,z).normalize(),f.push(v.x,v.y,v.z),d.push(J,1-S),M.push(m++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let S=x[M][R],U=x[M+1][R],B=x[M+1][R+1],J=x[M][R+1];(e>0||M!==0)&&(u.push(S,U,J),A+=3),(t>0||M!==r-1)&&(u.push(U,B,J),A+=3)}c.addGroup(p,A,0),p+=A}function _(v){let T=m,A=new Te,w=new O,R=0,M=v===!0?e:t,S=v===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let U=m;for(let B=0;B<=s;B++){let N=B/s*l+a,Z=Math.cos(N),z=Math.sin(N);w.x=M*z,w.y=g*S,w.z=M*Z,h.push(w.x,w.y,w.z),f.push(0,S,0),A.x=Z*.5+.5,A.y=z*.5*S+.5,d.push(A.x,A.y),m++}for(let B=0;B<s;B++){let J=T+B,N=U+B;v===!0?u.push(N,N+1,J):u.push(N+1,N,J),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new st;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Tn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qa=class extends Mr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function G1(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Pa=new O,a1=new G1,l1=new G1,c1=new G1,Dn=class extends Tn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),a1.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),l1.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),c1.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(a1.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),l1.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),c1.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(a1.calc(l),l1.calc(l),c1.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Mm(n,e){let t=1-n;return t*t*e}function Sm(n,e){return 2*(1-n)*n*e}function wm(n,e){return n*n*e}function ro(n,e,t,i){return Mm(n,e)+Sm(n,t)+wm(n,i)}function Tm(n,e){let t=1-n;return t*t*t*e}function Em(n,e){let t=1-n;return 3*t*t*n*e}function Am(n,e){return 3*(1-n)*n*n*e}function Cm(n,e){return n*n*n*e}function oo(n,e,t,i,s){return Tm(n,e)+Em(n,t)+Am(n,i)+Cm(n,s)}var So=class extends Tn{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Tn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y),oo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends Tn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Tn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Tn{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends Tn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y),ro(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Bh(a,l.x,c.x,u.x,h.x),Bh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:Dn,CubicBezierCurve:So,CubicBezierCurve3:Ya,EllipseCurve:Mr,LineCurve:wo,LineCurve3:Za,QuadraticBezierCurve:To,QuadraticBezierCurve3:Eo,SplineCurve:Ao}),$a=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ja[s.type]().fromJSON(s))}return this}},Ts=class extends $a{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new To(this.currentPoint.clone(),new Te(e,t),new Te(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new So(this.currentPoint.clone(),new Te(e,t),new Te(i,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ao(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Mr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sr=class extends Ts{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ts().fromJSON(s))}return this}};function Rm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=F0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Um(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Co(r,o,t,a,l,c,0),o}function F0(n,e,t,i,s){let r;if(s===Xm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=zh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=zh(o/i|0,n[o],n[o+1],r);return r&&wr(r,r.next)&&(Io(r),r=r.next),r}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Co(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Bm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Pm(n,i,s,r):Im(n)){e.push(l.i,n.i,c.i),Io(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Lm(Es(n),e),Co(n,e,t,i,s,r,2)):o===2&&Dm(n,e,t,i,s,r):Co(Es(n),e,t,i,s,r,1);break}}}function Im(n){let e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&no(s,a,r,l,o,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),x=Math.max(a,l,c),g=Math.max(u,h,f),p=y1(d,m,e,t,i),b=y1(x,g,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&no(a,u,l,h,c,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&no(a,u,l,h,c,f,v.x,v.y)&&Mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&no(a,u,l,h,c,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&no(a,u,l,h,c,f,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!wr(i,s)&&k0(i,t,t.next,s)&&Ro(i,s)&&Ro(s,i)&&(e.push(i.i,t.i,s.i),Io(t),Io(t.next),t=n=s),t=t.next}while(t!==n);return Es(t)}function Dm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hm(o,a)){let l=B0(o,a);o=Es(o,o.next),l=Es(l,l.next),Co(o,e,t,i,s,r,0),Co(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Um(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=F0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Nm);for(let r=0;r<s.length;r++)t=Fm(s[r],t);return t}function Nm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Fm(n,e){let t=Om(n,e);if(!t)return e;let i=B0(t,n);return Es(i,i.next),Es(t,t.next)}function Om(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(wr(n,t))return t;do{if(wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&O0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Ro(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&km(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function km(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function Bm(n,e,t,i){let s=n;do s.z===0&&(s.z=y1(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function y1(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function O0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function no(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&O0(n,e,t,i,s,r,o,a)}function Hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gm(n,e)&&(Ro(n,e)&&Ro(e,n)&&Wm(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||wr(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wr(n,e){return n.x===e.x&&n.y===e.y}function k0(n,e,t,i){let s=Da(Mt(n,e,t)),r=Da(Mt(n,e,i)),o=Da(Mt(t,i,n)),a=Da(Mt(t,i,e));return!!(s!==r&&o!==a||s===0&&La(n,t,e)||r===0&&La(n,i,e)||o===0&&La(t,n,i)||a===0&&La(t,e,i))}function La(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Da(n){return n>0?1:n<0?-1:0}function Gm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&k0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ro(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function Wm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function B0(n,e){let t=v1(n.i,n.x,n.y),i=v1(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zh(n,e,t,i){let s=v1(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function v1(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _1=class{static triangulate(e,t,i=2){return Rm(e,t,i)}},xs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vh(e),Hh(i,e);let o=e.length;t.forEach(Vh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hh(i,t[l]);let a=_1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Po=class n extends xt{constructor(e=new Sr([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:qm,_,v=!1,T,A,w,R;p&&(_=p.getSpacedPoints(u),v=!0,f=!1,T=p.computeFrenetFrames(u,!1),A=new O,w=new O,R=new O),f||(g=0,d=0,m=0,x=0);let M=a.extractPoints(c),S=M.shape,U=M.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let $=0,Y=U.length;$<Y;$++){let G=U[$];xs.isClockWise(G)&&(U[$]=G.reverse())}}function J($){let G=10000000000000001e-36,Q=$[0];for(let he=1;he<=$.length;he++){let P=he%$.length,H=$[P],fe=H.x-Q.x,be=H.y-Q.y,C=fe*fe+be*be,y=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(Q.x),Math.abs(Q.y)),D=G*y*y;if(C<=D){$.splice(P,1),he--;continue}Q=H}}J(S),U.forEach(J);let N=U.length,Z=S;for(let $=0;$<N;$++){let Y=U[$];S=S.concat(Y)}function z($,Y,G){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Y,G)}let k=S.length;function q($,Y,G){let Q,he,P,H=$.x-Y.x,fe=$.y-Y.y,be=G.x-$.x,C=G.y-$.y,y=H*H+fe*fe,D=H*C-fe*be;if(Math.abs(D)>Number.EPSILON){let F=Math.sqrt(y),se=Math.sqrt(be*be+C*C),ie=Y.x-fe/F,ae=Y.y+H/F,ce=G.x-C/se,Se=G.y+be/se,Re=((ce-ie)*C-(Se-ae)*be)/(H*C-fe*be);Q=ie+H*Re-$.x,he=ae+fe*Re-$.y;let xe=Q*Q+he*he;if(xe<=2)return new Te(Q,he);P=Math.sqrt(xe/2)}else{let F=!1;H>Number.EPSILON?be>Number.EPSILON&&(F=!0):H<-Number.EPSILON?be<-Number.EPSILON&&(F=!0):Math.sign(fe)===Math.sign(C)&&(F=!0),F?(Q=-fe,he=H,P=Math.sqrt(y)):(Q=H,he=fe,P=Math.sqrt(y/2))}return new Te(Q/P,he/P)}let I=[];for(let $=0,Y=Z.length,G=Y-1,Q=$+1;$<Y;$++,G++,Q++)G===Y&&(G=0),Q===Y&&(Q=0),I[$]=q(Z[$],Z[G],Z[Q]);let K=[],oe,ye=I.concat();for(let $=0,Y=N;$<Y;$++){let G=U[$];oe=[];for(let Q=0,he=G.length,P=he-1,H=Q+1;Q<he;Q++,P++,H++)P===he&&(P=0),H===he&&(H=0),oe[Q]=q(G[Q],G[P],G[H]);K.push(oe),ye=ye.concat(oe)}let W;if(g===0)W=xs.triangulateShape(Z,U);else{let $=[],Y=[];for(let G=0;G<g;G++){let Q=G/g,he=d*Math.cos(Q*Math.PI/2),P=m*Math.sin(Q*Math.PI/2)+x;for(let H=0,fe=Z.length;H<fe;H++){let be=z(Z[H],I[H],P);ge(be.x,be.y,-he),Q===0&&$.push(be)}for(let H=0,fe=N;H<fe;H++){let be=U[H];oe=K[H];let C=[];for(let y=0,D=be.length;y<D;y++){let F=z(be[y],oe[y],P);ge(F.x,F.y,-he),Q===0&&C.push(F)}Q===0&&Y.push(C)}}W=xs.triangulateShape($,Y)}let me=W.length,de=m+x;for(let $=0;$<k;$++){let Y=f?z(S[$],ye[$],de):S[$];v?(w.copy(T.normals[0]).multiplyScalar(Y.x),A.copy(T.binormals[0]).multiplyScalar(Y.y),R.copy(_[0]).add(w).add(A),ge(R.x,R.y,R.z)):ge(Y.x,Y.y,0)}for(let $=1;$<=u;$++)for(let Y=0;Y<k;Y++){let G=f?z(S[Y],ye[Y],de):S[Y];v?(w.copy(T.normals[$]).multiplyScalar(G.x),A.copy(T.binormals[$]).multiplyScalar(G.y),R.copy(_[$]).add(w).add(A),ge(R.x,R.y,R.z)):ge(G.x,G.y,h/u*$)}for(let $=g-1;$>=0;$--){let Y=$/g,G=d*Math.cos(Y*Math.PI/2),Q=m*Math.sin(Y*Math.PI/2)+x;for(let he=0,P=Z.length;he<P;he++){let H=z(Z[he],I[he],Q);ge(H.x,H.y,h+G)}for(let he=0,P=U.length;he<P;he++){let H=U[he];oe=K[he];for(let fe=0,be=H.length;fe<be;fe++){let C=z(H[fe],oe[fe],Q);v?ge(C.x,C.y+_[u-1].y,_[u-1].x+G):ge(C.x,C.y,h+G)}}}X(),ne();function X(){let $=s.length/3;if(f){let Y=0,G=k*Y;for(let Q=0;Q<me;Q++){let he=W[Q];_e(he[2]+G,he[1]+G,he[0]+G)}Y=u+g*2,G=k*Y;for(let Q=0;Q<me;Q++){let he=W[Q];_e(he[0]+G,he[1]+G,he[2]+G)}}else{for(let Y=0;Y<me;Y++){let G=W[Y];_e(G[2],G[1],G[0])}for(let Y=0;Y<me;Y++){let G=W[Y];_e(G[0]+k*u,G[1]+k*u,G[2]+k*u)}}i.addGroup($,s.length/3-$,0)}function ne(){let $=s.length/3,Y=0;ue(Z,Y),Y+=Z.length;for(let G=0,Q=U.length;G<Q;G++){let he=U[G];ue(he,Y),Y+=he.length}i.addGroup($,s.length/3-$,1)}function ue($,Y){let G=$.length;for(;--G>=0;){let Q=G,he=G-1;he<0&&(he=$.length-1);for(let P=0,H=u+g*2;P<H;P++){let fe=k*P,be=k*(P+1),C=Y+Q+fe,y=Y+he+fe,D=Y+he+be,F=Y+Q+be;Ie(C,y,D,F)}}}function ge($,Y,G){l.push($),l.push(Y),l.push(G)}function _e($,Y,G){He($),He(Y),He(G);let Q=s.length/3,he=b.generateTopUV(i,s,Q-3,Q-2,Q-1);L(he[0]),L(he[1]),L(he[2])}function Ie($,Y,G,Q){He($),He(Y),He(Q),He(Y),He(G),He(Q);let he=s.length/3,P=b.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);L(P[0]),L(P[1]),L(P[3]),L(P[1]),L(P[2]),L(P[3])}function He($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function L($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ym(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ja[s.type]().fromJSON(s)),new n(i,e.options)}},qm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-h),new Te(f,1-m),new Te(x,1-p)]:[new Te(a,1-l),new Te(u,1-h),new Te(d,1-m),new Te(g,1-p)]}};function Ym(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yn=class n extends xt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,f=new Te,d=new O,m=new O,x=new O,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let b=0;b<=t;b++){let _=i+b*u*s,v=Math.sin(_),T=Math.cos(_);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*v,h.y=e[A].y,h.z=e[A].x*T,o.push(h.x,h.y,h.z),f.x=b/t,f.y=A/(e.length-1),a.push(f.x,f.y);let w=l[3*A+0]*v,R=l[3*A+1],M=l[3*A+0]*T;c.push(w,R,M)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,T=v,A=v+e.length,w=v+e.length+1,R=v+1;r.push(T,A,R),r.push(w,R,A)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*f-o;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,v=b+c*(p+1),T=b+1+c*(p+1),A=b+1+c*p;d.push(_,v,A),d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var As=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,f=new O,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],_=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let A=T/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(A+v,1-_),b.push(c++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=u[p][b+1],v=u[p][b],T=u[p+1][b],A=u[p+1][b+1];(p!==0||o>0)&&d.push(_,v,A),(p!==i-1||l<Math.PI)&&d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lo=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new O,h=new O,f=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zn=class n extends xt{constructor(e=new Eo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Te,u=new O,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),p()}function g(_){u=e.getPointAt(_/t,u);let v=o.normals[_],T=o.binormals[_];for(let A=0;A<=s;A++){let w=A/s*Math.PI*2,R=Math.sin(w),M=-Math.cos(w);l.x=M*v.x+R*T.x,l.y=M*v.y+R*T.y,l.z=M*v.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let T=(s+1)*(_-1)+(v-1),A=(s+1)*_+(v-1),w=(s+1)*_+v,R=(s+1)*(_-1)+v;m.push(T,A,R),m.push(A,w,R)}}function b(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ut=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tr=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Do=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:f1,endingEnd:f1}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case d1:r=e,a=2*t-i;break;case p1:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case d1:o=e,l=2*i-t;break;case p1:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+b*o[c+T]+_*o[l+T]+v*o[h+T];return r}},el=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},tl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ba;var Qi=class extends En{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ao;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="color";var il=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="number";var sl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends En{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends En{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ao;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},z0=new ol,al=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},No=class extends Rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},u1=new st,Gh=new O,Wh=new O,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),u1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u1,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(u1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b1=class extends Fo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Er=class extends Rs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new b1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xh=new st,to=new O,h1=new O,M1=class extends Fo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),i.position.copy(to),h1.copy(i.position),h1.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(h1),i.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),Xh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,i.coordinateSystem,i.reversedDepth)}},Qt=class extends Rs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new M1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Li=class extends yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},S1=class extends Fo{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new S1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ll=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var W1="\\[\\]\\.:\\/",Jm=new RegExp("["+W1+"]","g"),X1="[^"+W1+"]",$m="[^"+W1.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",X1),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",X1),e2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",X1),t2=new RegExp("^"+Km+jm+Qm+e2+"$"),n2=["material","materials","bones","map"],w1=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=t2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=w1;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J4=new Float32Array(1);function q1(n,e,t,i){let s=i2(i);switch(t){case U1:return n*e;case wl:return n*e/s.components*s.byteLength;case Tl:return n*e/s.components*s.byteLength;case F1:return n*e*2/s.components*s.byteLength;case El:return n*e*2/s.components*s.byteLength;case N1:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case Al:return n*e*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Cl:case Il:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jl:case $l:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i2(n){switch(n){case An:case I1:return{byteLength:1,components:1};case Ar:case P1:case ns:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case ts:case bl:case Jn:return{byteLength:4,components:1};case L1:case D1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u2(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x2=`#ifdef USE_AOMAP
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
#endif`,y2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v2=`#ifdef USE_BATCHING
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
#endif`,_2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w2=`#ifdef USE_IRIDESCENCE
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
#endif`,T2=`#ifdef USE_BUMPMAP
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
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U2=`#define PI 3.141592653589793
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
} // validated`,N2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F2=`vec3 transformedNormal = objectNormal;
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
#endif`,O2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V2="gl_FragColor = linearToOutputTexel( gl_FragColor );",H2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j2=`#ifdef USE_GRADIENTMAP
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
}`,Q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n5=`uniform bool receiveShadow;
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
#endif`,i5=`#ifdef USE_ENVMAP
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
#endif`,s5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l5=`PhysicalMaterial material;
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
#endif`,c5=`struct PhysicalMaterial {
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
}`,u5=`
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
#endif`,h5=`#if defined( RE_IndirectDiffuse )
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
#endif`,f5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_5=`#if defined( USE_POINTS_UV )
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
#endif`,b5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E5=`#ifdef USE_MORPHTARGETS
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
#endif`,A5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D5=`#ifdef USE_NORMALMAP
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
#endif`,U5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J5=`float getShadowMask() {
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
}`,$5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K5=`#ifdef USE_SKINNING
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
#endif`,j5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q5=`#ifdef USE_SKINNING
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
#endif`,e3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s3=`#ifdef USE_TRANSMISSION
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
#endif`,r3=`#ifdef USE_TRANSMISSION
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
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h3=`uniform sampler2D t2D;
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
}`,f3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g3=`#include <common>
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
}`,x3=`#if DEPTH_PACKING == 3200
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
}`,y3=`#define DISTANCE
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
}`,v3=`#define DISTANCE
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`uniform float scale;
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
}`,S3=`uniform vec3 diffuse;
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
}`,w3=`#include <common>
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
}`,T3=`uniform vec3 diffuse;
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
}`,E3=`#define LAMBERT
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
}`,A3=`#define LAMBERT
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
}`,C3=`#define MATCAP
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
}`,R3=`#define MATCAP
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
}`,I3=`#define NORMAL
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
}`,P3=`#define NORMAL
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
}`,L3=`#define PHONG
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
}`,D3=`#define PHONG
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
}`,U3=`#define STANDARD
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
}`,N3=`#define STANDARD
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
}`,F3=`#define TOON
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
}`,O3=`#define TOON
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
}`,k3=`uniform float size;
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
}`,B3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,V3=`uniform vec3 color;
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
}`,H3=`uniform float rotation;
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
}`,G3=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:h2,alphahash_pars_fragment:f2,alphamap_fragment:d2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:x2,aomap_pars_fragment:y2,batching_pars_vertex:v2,batching_vertex:_2,begin_vertex:b2,beginnormal_vertex:M2,bsdfs:S2,iridescence_fragment:w2,bumpmap_pars_fragment:T2,clipping_planes_fragment:E2,clipping_planes_pars_fragment:A2,clipping_planes_pars_vertex:C2,clipping_planes_vertex:R2,color_fragment:I2,color_pars_fragment:P2,color_pars_vertex:L2,color_vertex:D2,common:U2,cube_uv_reflection_fragment:N2,defaultnormal_vertex:F2,displacementmap_pars_vertex:O2,displacementmap_vertex:k2,emissivemap_fragment:B2,emissivemap_pars_fragment:z2,colorspace_fragment:V2,colorspace_pars_fragment:H2,envmap_fragment:G2,envmap_common_pars_fragment:W2,envmap_pars_fragment:X2,envmap_pars_vertex:q2,envmap_physical_pars_fragment:i5,envmap_vertex:Y2,fog_vertex:Z2,fog_pars_vertex:J2,fog_fragment:$2,fog_pars_fragment:K2,gradientmap_pars_fragment:j2,lightmap_pars_fragment:Q2,lights_lambert_fragment:e5,lights_lambert_pars_fragment:t5,lights_pars_begin:n5,lights_toon_fragment:s5,lights_toon_pars_fragment:r5,lights_phong_fragment:o5,lights_phong_pars_fragment:a5,lights_physical_fragment:l5,lights_physical_pars_fragment:c5,lights_fragment_begin:u5,lights_fragment_maps:h5,lights_fragment_end:f5,logdepthbuf_fragment:d5,logdepthbuf_pars_fragment:p5,logdepthbuf_pars_vertex:m5,logdepthbuf_vertex:g5,map_fragment:x5,map_pars_fragment:y5,map_particle_fragment:v5,map_particle_pars_fragment:_5,metalnessmap_fragment:b5,metalnessmap_pars_fragment:M5,morphinstance_vertex:S5,morphcolor_vertex:w5,morphnormal_vertex:T5,morphtarget_pars_vertex:E5,morphtarget_vertex:A5,normal_fragment_begin:C5,normal_fragment_maps:R5,normal_pars_fragment:I5,normal_pars_vertex:P5,normal_vertex:L5,normalmap_pars_fragment:D5,clearcoat_normal_fragment_begin:U5,clearcoat_normal_fragment_maps:N5,clearcoat_pars_fragment:F5,iridescence_pars_fragment:O5,opaque_fragment:k5,packing:B5,premultiplied_alpha_fragment:z5,project_vertex:V5,dithering_fragment:H5,dithering_pars_fragment:G5,roughnessmap_fragment:W5,roughnessmap_pars_fragment:X5,shadowmap_pars_fragment:q5,shadowmap_pars_vertex:Y5,shadowmap_vertex:Z5,shadowmask_pars_fragment:J5,skinbase_vertex:$5,skinning_pars_vertex:K5,skinning_vertex:j5,skinnormal_vertex:Q5,specularmap_fragment:e3,specularmap_pars_fragment:t3,tonemapping_fragment:n3,tonemapping_pars_fragment:i3,transmission_fragment:s3,transmission_pars_fragment:r3,uv_pars_fragment:o3,uv_pars_vertex:a3,uv_vertex:l3,worldpos_vertex:c3,background_vert:u3,background_frag:h3,backgroundCube_vert:f3,backgroundCube_frag:d3,cube_vert:p3,cube_frag:m3,depth_vert:g3,depth_frag:x3,distanceRGBA_vert:y3,distanceRGBA_frag:v3,equirect_vert:_3,equirect_frag:b3,linedashed_vert:M3,linedashed_frag:S3,meshbasic_vert:w3,meshbasic_frag:T3,meshlambert_vert:E3,meshlambert_frag:A3,meshmatcap_vert:C3,meshmatcap_frag:R3,meshnormal_vert:I3,meshnormal_frag:P3,meshphong_vert:L3,meshphong_frag:D3,meshphysical_vert:U3,meshphysical_frag:N3,meshtoon_vert:F3,meshtoon_frag:O3,points_vert:k3,points_frag:B3,shadow_vert:z3,shadow_frag:V3,sprite_vert:H3,sprite_frag:G3},Ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},hi={basic:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([Ue.points,Ue.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([Ue.common,Ue.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([Ue.sprite,Ue.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:en([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:en([Ue.lights,Ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};hi.physical={uniforms:en([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ic={r:0,b:0,g:0},Us=new mn,W3=new st;function X3(n,e,t,i,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,T=m(_);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===ko)?(u===void 0&&(u=new $e(new Ct(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ds(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(v.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(W3.makeRotationFromEuler(Us)),u.material.toneMapped=ot.getTransfer(T.colorSpace)!==pt,(h!==T||f!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new $e(new It(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ds(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(ic,H1(n)),i.buffers.color.setClear(ic.r,ic.g,ic.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:b}}function q3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,U,B,J,N){let Z=!1,z=h(J,B,U);r!==z&&(r=z,c(r.object)),Z=d(S,J,B,N),Z&&m(S,J,B,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(S,U,B,J),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,U,B){let J=B.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let Z=N[U.id];Z===void 0&&(Z={},N[U.id]=Z);let z=Z[J];return z===void 0&&(z=f(l()),Z[J]=z),z}function f(S){let U=[],B=[],J=[];for(let N=0;N<t;N++)U[N]=0,B[N]=0,J[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:J,object:S,attributes:{},index:null}}function d(S,U,B,J){let N=r.attributes,Z=U.attributes,z=0,k=B.getAttributes();for(let q in k)if(k[q].location>=0){let K=N[q],oe=Z[q];if(oe===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;z++}return r.attributesNum!==z||r.index!==J}function m(S,U,B,J){let N={},Z=U.attributes,z=0,k=B.getAttributes();for(let q in k)if(k[q].location>=0){let K=Z[q];K===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),N[q]=oe,z++}r.attributes=N,r.attributesNum=z,r.index=J}function x(){let S=r.newAttributes;for(let U=0,B=S.length;U<B;U++)S[U]=0}function g(S){p(S,0)}function p(S,U){let B=r.newAttributes,J=r.enabledAttributes,N=r.attributeDivisors;B[S]=1,J[S]===0&&(n.enableVertexAttribArray(S),J[S]=1),N[S]!==U&&(n.vertexAttribDivisor(S,U),N[S]=U)}function b(){let S=r.newAttributes,U=r.enabledAttributes;for(let B=0,J=U.length;B<J;B++)U[B]!==S[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function _(S,U,B,J,N,Z,z){z===!0?n.vertexAttribIPointer(S,U,B,N,Z):n.vertexAttribPointer(S,U,B,J,N,Z)}function v(S,U,B,J){x();let N=J.attributes,Z=B.getAttributes(),z=U.defaultAttributeValues;for(let k in Z){let q=Z[k];if(q.location>=0){let I=N[k];if(I===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(I=S.instanceColor)),I!==void 0){let K=I.normalized,oe=I.itemSize,ye=e.get(I);if(ye===void 0)continue;let W=ye.buffer,me=ye.type,de=ye.bytesPerElement,X=me===n.INT||me===n.UNSIGNED_INT||I.gpuType===bl;if(I.isInterleavedBufferAttribute){let ne=I.data,ue=ne.stride,ge=I.offset;if(ne.isInstancedInterleavedBuffer){for(let _e=0;_e<q.locationSize;_e++)p(q.location+_e,ne.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<q.locationSize;_e++)g(q.location+_e);n.bindBuffer(n.ARRAY_BUFFER,W);for(let _e=0;_e<q.locationSize;_e++)_(q.location+_e,oe/q.locationSize,me,K,ue*de,(ge+oe/q.locationSize*_e)*de,X)}else{if(I.isInstancedBufferAttribute){for(let ne=0;ne<q.locationSize;ne++)p(q.location+ne,I.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ne=0;ne<q.locationSize;ne++)g(q.location+ne);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ne=0;ne<q.locationSize;ne++)_(q.location+ne,oe/q.locationSize,me,K,oe*de,oe/q.locationSize*ne*de,X)}}else if(z!==void 0){let K=z[k];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(q.location,K);break;case 3:n.vertexAttrib3fv(q.location,K);break;case 4:n.vertexAttrib4fv(q.location,K);break;default:n.vertexAttrib1fv(q.location,K)}}}}b()}function T(){R();for(let S in i){let U=i[S];for(let B in U){let J=U[B];for(let N in J)u(J[N].object),delete J[N];delete U[B]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let B in U){let J=U[B];for(let N in J)u(J[N].object),delete J[N];delete U[B]}delete i[S.id]}function w(S){for(let U in i){let B=i[U];if(B[S.id]===void 0)continue;let J=B[S.id];for(let N in J)u(J[N].object),delete J[N];delete B[S.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Y3(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Un&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==An&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function J3(n){let e=this,t=null,i=0,s=!1,r=!1,o=new si,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,_=b*4,v=p.clippingState||null;l.value=v,v=u(m,f,_,d);for(let T=0;T!==_;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function $3(n){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=Is:a===vl&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===vl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wa(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lr=4,V0=[.125,.215,.35,.446,.526,.582],Os=20,Y1=new Li,H0=new Xe,Z1=null,J1=0,$1=0,K1=!1,Fs=(1+Math.sqrt(5))/2,Pr=1/Fs,G0=[new O(-Fs,Pr,0),new O(Fs,Pr,0),new O(-Pr,0,Fs),new O(Pr,0,Fs),new O(0,Fs,-Pr),new O(0,Fs,Pr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],K3=new O,Ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=K3}=r;Z1=this._renderer.getRenderTarget(),J1=this._renderer.getActiveCubeFace(),$1=this._renderer.getActiveMipmapLevel(),K1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Z1,J1,$1),this._renderer.xr.enabled=K1,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Z1=this._renderer.getRenderTarget(),J1=this._renderer.getActiveCubeFace(),$1=this._renderer.getActiveMipmapLevel(),K1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:ns,format:Un,colorSpace:bs,depthBuffer:!1},s=W0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j3(r)),this._blurMaterial=Q3(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Y1)}_sceneToCubeUV(e,t,i,s,r){let l=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(H0),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new mo({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new $e(new Ct,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(H0),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let T=this._cubeSize;sc(s,v*T,_>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;sc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Y1)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=G0[(s-r-1)%G0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let p=[],b=0;for(let w=0;w<Os;++w){let R=w/x,M=Math.exp(-R*R/2);p.push(M),w===0?b+=M:w<g&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-i;let v=this._sizeLods[s],T=3*v*(s>_-Lr?s-_+Lr:0),A=4*(this._cubeSize-v);sc(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(h,Y1)}};function j3(n){let e=[],t=[],i=[],s=n,r=n-Lr+1+V0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Lr?l=V0[o-n+Lr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,R=A>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];b.set(M,x*m*A),_.set(f,g*m*A);let S=[A,A,A,A,A,A];v.set(S,p*m*A)}let T=new xt;T.setAttribute("position",new Ht(b,x)),T.setAttribute("uv",new Ht(_,g)),T.setAttribute("faceIndex",new Ht(v,p)),e.push(T),s>Lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function W0(n,e,t){let i=new ln(n,e,t);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q3(n,e,t){let i=new Float32Array(Os),s=new O(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function X0(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function q0(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function eg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===yl||l===vl,u=l===Is||l===Ps;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ur(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Ur(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function tg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ng(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let _=0,v=b.length;_<v;_+=3){let T=b[_+0],A=b[_+1],w=b[_+2];f.push(T,A,A,w,w,T)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let T=_+0,A=_+1,w=_+2;f.push(T,A,A,w,w,T)}}else return;let g=new(V1(f)?xo:go)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ig(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rg(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*h),w=new ho(A,v,T,h);w.type=Jn,w.needsUpdate=!0;let R=_*4;for(let S=0;S<h;S++){let U=g[S],B=p[S],J=b[S],N=v*T*4*S;for(let Z=0;Z<U.count;Z++){let z=Z*R;d===!0&&(s.fromBufferAttribute(U,Z),A[N+z+0]=s.x,A[N+z+1]=s.y,A[N+z+2]=s.z,A[N+z+3]=0),m===!0&&(s.fromBufferAttribute(B,Z),A[N+z+4]=s.x,A[N+z+5]=s.y,A[N+z+6]=s.z,A[N+z+7]=0),x===!0&&(s.fromBufferAttribute(J,Z),A[N+z+8]=s.x,A[N+z+9]=s.y,A[N+z+10]=s.z,A[N+z+11]=J.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new Te(v,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function og(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ff=new an,Y0=new ws(1,1),df=new ho,pf=new Ha,mf=new vo,Z0=[],J0=[],$0=new Float32Array(16),K0=new Float32Array(9),j0=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Z0[s];if(r===void 0&&(r=new Float32Array(s),Z0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ac(n,e){let t=J0[e];t===void 0&&(t=new Int32Array(e),J0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ag(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function hg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;j0.set(i),n.uniformMatrix2fv(this.addr,!1,j0),kt(t,i)}}function fg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;K0.set(i),n.uniformMatrix3fv(this.addr,!1,K0),kt(t,i)}}function dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;$0.set(i),n.uniformMatrix4fv(this.addr,!1,$0),kt(t,i)}}function pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function yg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Mg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Y0.compareFunction=O1,r=Y0):r=ff,t.setTexture2D(e||r,s)}function Sg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pf,s)}function wg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||mf,s)}function Tg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||df,s)}function Eg(n){switch(n){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return ug;case 35674:return hg;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return vg;case 36295:return _g;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(n,e){n.uniform1fv(this.addr,e)}function Cg(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Rg(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ig(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Pg(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lg(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dg(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ug(n,e){n.uniform1iv(this.addr,e)}function Ng(n,e){n.uniform2iv(this.addr,e)}function Fg(n,e){n.uniform3iv(this.addr,e)}function Og(n,e){n.uniform4iv(this.addr,e)}function kg(n,e){n.uniform1uiv(this.addr,e)}function Bg(n,e){n.uniform2uiv(this.addr,e)}function zg(n,e){n.uniform3uiv(this.addr,e)}function Vg(n,e){n.uniform4uiv(this.addr,e)}function Hg(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ff,r[o])}function Gg(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pf,r[o])}function Wg(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mf,r[o])}function Xg(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||df,r[o])}function qg(n){switch(n){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return kg;case 36294:return Bg;case 36295:return zg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Q1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},j1=/(\w+)(\])?(\[|\.)?/g;function Q0(n,e){n.seq.push(e),n.map[e.id]=e}function Yg(n,e,t){let i=n.name,s=i.length;for(j1.lastIndex=0;;){let r=j1.exec(i),o=j1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Q0(t,c===void 0?new Q1(a,n,e):new eu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new tu(a),Q0(t,h)),t=h}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ef(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zg=37297,Jg=0;function $g(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var tf=new je;function Kg(n){ot._getMatrix(tf,ot.workingColorSpace,n);let e=`mat3( ${tf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$g(n.getShaderSource(e),a)}else return r}function jg(n,e){let t=Kg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qg(n,e){let t;switch(e){case p0:t="Linear";break;case m0:t="Reinhard";break;case g0:t="Cineon";break;case x0:t="ACESFilmic";break;case v0:t="AgX";break;case _0:t="Neutral";break;case y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new O;function e6(){ot.getLuminanceCoefficients(rc);let n=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t6(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function n6(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i6(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wo(n){return n!==""}function sf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s6=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(s6,o6)}var r6=new Map;function o6(n,e){let t=tt[e];if(t===void 0){let i=r6.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nu(t)}var a6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(a6,l6)}function l6(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function c6(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===E1?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function u6(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h6(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function f6(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xl:e="ENVMAP_BLENDING_MULTIPLY";break;case f0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function d6(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p6(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=c6(t),c=u6(t),u=h6(t),h=f6(t),f=d6(t),d=t6(t),m=n6(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(g=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),e6(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=nu(o),o=sf(o,t),o=rf(o,t),a=nu(a),a=sf(a,t),a=rf(a,t),o=of(o),a=of(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===B1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===B1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,v=b+p+a,T=ef(s,s.VERTEX_SHADER,_),A=ef(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(U){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",J=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(A)||"",Z=B.trim(),z=J.trim(),k=N.trim(),q=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,A);else{let K=nf(s,T,"vertex"),oe=nf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+K+`
`+oe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(z===""||k==="")&&(I=!1);I&&(U.diagnostics={runnable:q,programLog:Z,vertexShader:{log:z,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(A),R=new Dr(s,x),M=i6(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Zg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var m6=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new su(e),t.set(e,i)),i}},su=class{constructor(e){this.id=m6++,this.code=e,this.usedTimes=0}};function g6(n,e,t,i,s,r,o){let a=new po,l=new iu,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,U,B,J){let N=B.fog,Z=J.geometry,z=M.isMeshStandardMaterial?B.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),q=k&&k.mapping===ko?k.image.height:null,I=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let K=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oe=K!==void 0?K.length:0,ye=0;Z.morphAttributes.position!==void 0&&(ye=1),Z.morphAttributes.normal!==void 0&&(ye=2),Z.morphAttributes.color!==void 0&&(ye=3);let W,me,de,X;if(I){let lt=hi[I];W=lt.vertexShader,me=lt.fragmentShader}else W=M.vertexShader,me=M.fragmentShader,l.update(M),de=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let ne=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),ge=J.isInstancedMesh===!0,_e=J.isBatchedMesh===!0,Ie=!!M.map,He=!!M.matcap,L=!!k,$=!!M.aoMap,Y=!!M.lightMap,G=!!M.bumpMap,Q=!!M.normalMap,he=!!M.displacementMap,P=!!M.emissiveMap,H=!!M.metalnessMap,fe=!!M.roughnessMap,be=M.anisotropy>0,C=M.clearcoat>0,y=M.dispersion>0,D=M.iridescence>0,F=M.sheen>0,se=M.transmission>0,ie=be&&!!M.anisotropyMap,ae=C&&!!M.clearcoatMap,ce=C&&!!M.clearcoatNormalMap,Se=C&&!!M.clearcoatRoughnessMap,Re=D&&!!M.iridescenceMap,xe=D&&!!M.iridescenceThicknessMap,Pe=F&&!!M.sheenColorMap,De=F&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Ce=!!M.specularColorMap,Ye=!!M.specularIntensityMap,V=se&&!!M.transmissionMap,we=se&&!!M.thicknessMap,Ae=!!M.gradientMap,Le=!!M.alphaMap,Me=M.alphaTest>0,pe=!!M.alphaHash,ke=!!M.extensions,qe=Ni;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=n.toneMapping);let ht={shaderID:I,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:me,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:_e,batchingColor:_e&&J._colorsTexture!==null,instancing:ge,instancingColor:ge&&J.instanceColor!==null,instancingMorph:ge&&J.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:bs,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:He,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:q,aoMap:$,lightMap:Y,bumpMap:G,normalMap:Q,displacementMap:f&&he,emissiveMap:P,normalMapObjectSpace:Q&&M.normalMapType===w0,normalMapTangentSpace:Q&&M.normalMapType===nc,metalnessMap:H,roughnessMap:fe,anisotropy:be,anisotropyMap:ie,clearcoat:C,clearcoatMap:ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Se,dispersion:y,iridescence:D,iridescenceMap:Re,iridescenceThicknessMap:xe,sheen:F,sheenColorMap:Pe,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:Ce,specularIntensityMap:Ye,transmission:se,transmissionMap:V,thicknessMap:we,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:Me,alphaHash:pe,combine:M.combine,mapUv:Ie&&x(M.map.channel),aoMapUv:$&&x(M.aoMap.channel),lightMapUv:Y&&x(M.lightMap.channel),bumpMapUv:G&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:he&&x(M.displacementMap.channel),emissiveMapUv:P&&x(M.emissiveMap.channel),metalnessMapUv:H&&x(M.metalnessMap.channel),roughnessMapUv:fe&&x(M.roughnessMap.channel),anisotropyMapUv:ie&&x(M.anisotropyMap.channel),clearcoatMapUv:ae&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:Oe&&x(M.specularMap.channel),specularColorMapUv:Ce&&x(M.specularColorMap.channel),specularIntensityMapUv:Ye&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:we&&x(M.thicknessMap.channel),alphaMapUv:Le&&x(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Q||be),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Z.attributes.uv&&(Ie||Le),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:J.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:P&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ci,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(b(S,M),_(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=m[M.type],U;if(S){let B=hi[S];U=N0.clone(B.uniforms)}else U=M.uniforms;return U}function T(M,S){let U;for(let B=0,J=u.length;B<J;B++){let N=u[B];if(N.cacheKey===S){U=N,++U.usedTimes;break}}return U===void 0&&(U=new p6(n,S,M,r),u.push(U)),U}function A(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:R}}function x6(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function y6(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||y6),i.length>1&&i.sort(f||lf),s.length>1&&s.sort(f||lf)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function v6(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new cf,n.set(i,[o])):s>=r.length?(o=new cf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _6(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function b6(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var M6=0;function S6(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w6(n){let e=new _6,t=b6(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new st,o=new st;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,_=0,v=0,T=0,A=0,w=0;c.sort(S6);for(let M=0,S=c.length;M<S;M++){let U=c[M],B=U.color,J=U.intensity,N=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=B.r*J,h+=B.g*J,f+=B.b*J;else if(U.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(U.sh.coefficients[z],J);w++}else if(U.isDirectionalLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,q=t.get(U);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=U.shadow.matrix,b++}i.directional[d]=z,d++}else if(U.isSpotLight){let z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(B).multiplyScalar(J),z.distance=N,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,i.spot[x]=z;let k=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,k.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[x]=k.matrix,U.castShadow){let q=t.get(U);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=Z,v++}x++}else if(U.isRectAreaLight){let z=e.get(U);z.color.copy(B).multiplyScalar(J),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=z,g++}else if(U.isPointLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){let k=U.shadow,q=t.get(U);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=U.shadow.matrix,_++}i.point[m]=z,m++}else if(U.isHemisphereLight){let z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(J),z.groundColor.copy(U.groundColor).multiplyScalar(J),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=w,i.version=M6++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function uf(n){let e=new w6(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function T6(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uf(n),e.set(s,[a])):r>=o.length?(a=new uf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var E6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A6=`uniform sampler2D shadow_pass;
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
}`;function C6(n,e,t){let i=new br,s=new Te,r=new Te,o=new dt,a=new Ka({depthPacking:S0}),l=new ja,c={},u=t.maxTextureSize,h={[Ri]:Wt,[Wt]:Ri,[ci]:ci},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:E6,fragmentShader:A6}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=E1;let p=this.type;this.render=function(A,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ui),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=p!==li&&this.type===li,N=p===li&&this.type!==li;for(let Z=0,z=A.length;Z<z;Z++){let k=A[Z],q=k.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let I=q.getFrameExtents();if(s.multiply(I),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/I.x),s.x=r.x*I.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/I.y),s.y=r.y*I.y,q.mapSize.y=r.y)),q.map===null||J===!0||N===!0){let oe=this.type!==li?{minFilter:pn,magFilter:pn}:{};q.map!==null&&q.map.dispose(),q.map=new ln(s.x,s.y,oe),q.map.texture.name=k.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let K=q.getViewportCount();for(let oe=0;oe<K;oe++){let ye=q.getViewport(oe);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),B.viewport(o),q.updateMatrices(k,oe),i=q.getFrustum(),v(w,R,q.camera,k,this.type)}q.isPointLightShadow!==!0&&this.type===li&&b(q,R),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,S,U)};function b(A,w){let R=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,R,d,x,null)}function _(A,w,R,M){let S=null,U=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let B=S.uuid,J=w.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let Z=N[J];Z===void 0&&(Z=S.clone(),N[J]=Z,w.addEventListener("dispose",T)),S=Z}if(S.visible=w.visible,S.wireframe=w.wireframe,M===li?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=R}return S}function v(A,w,R,M,S){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let J=e.update(A),N=A.material;if(Array.isArray(N)){let Z=J.groups;for(let z=0,k=Z.length;z<k;z++){let q=Z[z],I=N[q.materialIndex];if(I&&I.visible){let K=_(A,I,M,S);A.onBeforeShadow(n,A,w,R,J,K,q),n.renderBufferDirect(R,null,J,K,A,q),A.onAfterShadow(n,A,w,R,J,K,q)}}}else if(N.visible){let Z=_(A,N,M,S);A.onBeforeShadow(n,A,w,R,J,Z,null),n.renderBufferDirect(R,null,J,Z,A,null),A.onAfterShadow(n,A,w,R,J,Z,null)}}let B=A.children;for(let J=0,N=B.length;J<N;J++)v(B[J],w,R,M,S)}function T(A){A.target.removeEventListener("dispose",T);for(let R in c){let M=c[R],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var R6={[ul]:hl,[fl]:ml,[dl]:gl,[vs]:pl,[hl]:ul,[ml]:fl,[gl]:dl,[pl]:vs};function I6(n,e){function t(){let V=!1,we=new dt,Ae=null,Le=new dt(0,0,0,0);return{setMask:function(Me){Ae!==Me&&!V&&(n.colorMask(Me,Me,Me,Me),Ae=Me)},setLocked:function(Me){V=Me},setClear:function(Me,pe,ke,qe,ht){ht===!0&&(Me*=qe,pe*=qe,ke*=qe),we.set(Me,pe,ke,qe),Le.equals(we)===!1&&(n.clearColor(Me,pe,ke,qe),Le.copy(we))},reset:function(){V=!1,Ae=null,Le.set(-1,0,0,0)}}}function i(){let V=!1,we=!1,Ae=null,Le=null,Me=null;return{setReversed:function(pe){if(we!==pe){let ke=e.get("EXT_clip_control");pe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),we=pe;let qe=Me;Me=null,this.setClear(qe)}},getReversed:function(){return we},setTest:function(pe){pe?ne(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(pe){Ae!==pe&&!V&&(n.depthMask(pe),Ae=pe)},setFunc:function(pe){if(we&&(pe=R6[pe]),Le!==pe){switch(pe){case ul:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=pe}},setLocked:function(pe){V=pe},setClear:function(pe){Me!==pe&&(we&&(pe=1-pe),n.clearDepth(pe),Me=pe)},reset:function(){V=!1,Ae=null,Le=null,Me=null,we=!1}}}function s(){let V=!1,we=null,Ae=null,Le=null,Me=null,pe=null,ke=null,qe=null,ht=null;return{setTest:function(lt){V||(lt?ne(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(lt){we!==lt&&!V&&(n.stencilMask(lt),we=lt)},setFunc:function(lt,vn,_n){(Ae!==lt||Le!==vn||Me!==_n)&&(n.stencilFunc(lt,vn,_n),Ae=lt,Le=vn,Me=_n)},setOp:function(lt,vn,_n){(pe!==lt||ke!==vn||qe!==_n)&&(n.stencilOp(lt,vn,_n),pe=lt,ke=vn,qe=_n)},setLocked:function(lt){V=lt},setClear:function(lt){ht!==lt&&(n.clearStencil(lt),ht=lt)},reset:function(){V=!1,we=null,Ae=null,Le=null,Me=null,pe=null,ke=null,qe=null,ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,T=null,A=null,w=new Xe(0,0,0),R=0,M=!1,S=null,U=null,B=null,J=null,N=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=k>=2);let I=null,K={},oe=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),W=new dt().fromArray(oe),me=new dt().fromArray(ye);function de(V,we,Ae,Le){let Me=new Uint8Array(4),pe=n.createTexture();n.bindTexture(V,pe),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<Ae;ke++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(we+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return pe}let X={};X[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(vs),G(!1),Q(T1),ne(n.CULL_FACE),$(Ui);function ne(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function ue(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ge(V,we){return h[V]!==we?(n.bindFramebuffer(V,we),h[V]=we,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function _e(V,we){let Ae=d,Le=!1;if(V){Ae=f.get(we),Ae===void 0&&(Ae=[],f.set(we,Ae));let Me=V.textures;if(Ae.length!==Me.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,ke=Me.length;pe<ke;pe++)Ae[pe]=n.COLOR_ATTACHMENT0+pe;Ae.length=Me.length,Le=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Le=!0);Le&&n.drawBuffers(Ae)}function Ie(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let He={[Ki]:n.FUNC_ADD,[Jh]:n.FUNC_SUBTRACT,[$h]:n.FUNC_REVERSE_SUBTRACT};He[Kh]=n.MIN,He[jh]=n.MAX;let L={[Qh]:n.ZERO,[e0]:n.ONE,[t0]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[i0]:n.DST_ALPHA,[n0]:n.ONE_MINUS_SRC_COLOR,[Oa]:n.ONE_MINUS_SRC_ALPHA,[o0]:n.ONE_MINUS_DST_COLOR,[s0]:n.ONE_MINUS_DST_ALPHA,[l0]:n.CONSTANT_COLOR,[c0]:n.ONE_MINUS_CONSTANT_COLOR,[u0]:n.CONSTANT_ALPHA,[h0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(V,we,Ae,Le,Me,pe,ke,qe,ht,lt){if(V===Ui){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),V!==Zh){if(V!==g||lt!==M){if((p!==Ki||v!==Ki)&&(n.blendEquation(n.FUNC_ADD),p=Ki,v=Ki),lt)switch(V){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFunc(n.ONE,n.ONE);break;case A1:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case C1:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case A1:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C1:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,_=null,T=null,A=null,w.set(0,0,0),R=0,g=V,M=lt}return}Me=Me||we,pe=pe||Ae,ke=ke||Le,(we!==p||Me!==v)&&(n.blendEquationSeparate(He[we],He[Me]),p=we,v=Me),(Ae!==b||Le!==_||pe!==T||ke!==A)&&(n.blendFuncSeparate(L[Ae],L[Le],L[pe],L[ke]),b=Ae,_=Le,T=pe,A=ke),(qe.equals(w)===!1||ht!==R)&&(n.blendColor(qe.r,qe.g,qe.b,ht),w.copy(qe),R=ht),g=V,M=!1}function Y(V,we){V.side===ci?ue(n.CULL_FACE):ne(n.CULL_FACE);let Ae=V.side===Wt;we&&(Ae=!Ae),G(Ae),V.blending===ys&&V.transparent===!1?$(Ui):$(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Le=V.stencilWrite;a.setTest(Le),Le&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),P(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function G(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function Q(V){V!==qh?(ne(n.CULL_FACE),V!==U&&(V===T1?n.cullFace(n.BACK):V===Yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),U=V}function he(V){V!==B&&(z&&n.lineWidth(V),B=V)}function P(V,we,Ae){V?(ne(n.POLYGON_OFFSET_FILL),(J!==we||N!==Ae)&&(n.polygonOffset(we,Ae),J=we,N=Ae)):ue(n.POLYGON_OFFSET_FILL)}function H(V){V?ne(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function fe(V){V===void 0&&(V=n.TEXTURE0+Z-1),I!==V&&(n.activeTexture(V),I=V)}function be(V,we,Ae){Ae===void 0&&(I===null?Ae=n.TEXTURE0+Z-1:Ae=I);let Le=K[Ae];Le===void 0&&(Le={type:void 0,texture:void 0},K[Ae]=Le),(Le.type!==V||Le.texture!==we)&&(I!==Ae&&(n.activeTexture(Ae),I=Ae),n.bindTexture(V,we||X[V]),Le.type=V,Le.texture=we)}function C(){let V=K[I];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(V){W.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function De(V){me.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),me.copy(V))}function Oe(V,we){let Ae=c.get(we);Ae===void 0&&(Ae=new WeakMap,c.set(we,Ae));let Le=Ae.get(V);Le===void 0&&(Le=n.getUniformBlockIndex(we,V.name),Ae.set(V,Le))}function Ce(V,we){let Le=c.get(we).get(V);l.get(we)!==Le&&(n.uniformBlockBinding(we,Le,V.__bindingPointIndex),l.set(we,Le))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},I=null,K={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,T=null,A=null,w=new Xe(0,0,0),R=0,M=!1,S=null,U=null,B=null,J=null,N=null,W.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ue,bindFramebuffer:ge,drawBuffers:_e,useProgram:Ie,setBlending:$,setMaterial:Y,setFlipSided:G,setCullFace:Q,setLineWidth:he,setPolygonOffset:P,setScissorTest:H,activeTexture:fe,bindTexture:be,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:D,texImage2D:Re,texImage3D:xe,updateUBOMapping:Oe,uniformBlockBinding:Ce,texStorage2D:ce,texStorage3D:Se,texSubImage2D:F,texSubImage3D:se,compressedTexSubImage2D:ie,compressedTexSubImage3D:ae,scissor:Pe,viewport:De,reset:Ye}}function P6(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return d?new OffscreenCanvas(C,y):uo("canvas")}function x(C,y,D){let F=1,se=be(C);if((se.width>D||se.height>D)&&(F=D/Math.max(se.width,se.height)),F<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(F*se.width),ae=Math.floor(F*se.height);h===void 0&&(h=m(ie,ae));let ce=y?m(ie,ae):h;return ce.width=ie,ce.height=ae,ce.getContext("2d").drawImage(C,0,0,ie,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ie+"x"+ae+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,y,D,F,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=y;if(y===n.RED&&(D===n.FLOAT&&(ie=n.R32F),D===n.HALF_FLOAT&&(ie=n.R16F),D===n.UNSIGNED_BYTE&&(ie=n.R8)),y===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(ie=n.R8UI),D===n.UNSIGNED_SHORT&&(ie=n.R16UI),D===n.UNSIGNED_INT&&(ie=n.R32UI),D===n.BYTE&&(ie=n.R8I),D===n.SHORT&&(ie=n.R16I),D===n.INT&&(ie=n.R32I)),y===n.RG&&(D===n.FLOAT&&(ie=n.RG32F),D===n.HALF_FLOAT&&(ie=n.RG16F),D===n.UNSIGNED_BYTE&&(ie=n.RG8)),y===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(ie=n.RG8UI),D===n.UNSIGNED_SHORT&&(ie=n.RG16UI),D===n.UNSIGNED_INT&&(ie=n.RG32UI),D===n.BYTE&&(ie=n.RG8I),D===n.SHORT&&(ie=n.RG16I),D===n.INT&&(ie=n.RG32I)),y===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),D===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),D===n.UNSIGNED_INT&&(ie=n.RGB32UI),D===n.BYTE&&(ie=n.RGB8I),D===n.SHORT&&(ie=n.RGB16I),D===n.INT&&(ie=n.RGB32I)),y===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),D===n.UNSIGNED_INT&&(ie=n.RGBA32UI),D===n.BYTE&&(ie=n.RGBA8I),D===n.SHORT&&(ie=n.RGBA16I),D===n.INT&&(ie=n.RGBA32I)),y===n.RGB&&(D===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),y===n.RGBA){let ae=se?lo:ot.getTransfer(F);D===n.FLOAT&&(ie=n.RGBA32F),D===n.HALF_FLOAT&&(ie=n.RGBA16F),D===n.UNSIGNED_BYTE&&(ie=ae===pt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(C,y){let D;return C?y===null||y===ts||y===Cr?D=n.DEPTH24_STENCIL8:y===Jn?D=n.DEPTH32F_STENCIL8:y===Ar&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ts||y===Cr?D=n.DEPTH_COMPONENT24:y===Jn?D=n.DEPTH_COMPONENT32F:y===Ar&&(D=n.DEPTH_COMPONENT16),D}function T(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){let y=C.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&u.delete(y)}function w(C){let y=C.target;y.removeEventListener("dispose",w),S(y)}function R(C){let y=i.get(C);if(y.__webglInit===void 0)return;let D=C.source,F=f.get(D);if(F){let se=F[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(C),Object.keys(F).length===0&&f.delete(D)}i.remove(C)}function M(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let D=C.source,F=f.get(D);delete F[y.__cacheKey],o.memory.textures--}function S(C){let y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(y.__webglFramebuffer[F]))for(let se=0;se<y.__webglFramebuffer[F].length;se++)n.deleteFramebuffer(y.__webglFramebuffer[F][se]);else n.deleteFramebuffer(y.__webglFramebuffer[F]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[F])}else{if(Array.isArray(y.__webglFramebuffer))for(let F=0;F<y.__webglFramebuffer.length;F++)n.deleteFramebuffer(y.__webglFramebuffer[F]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let F=0;F<y.__webglColorRenderbuffer.length;F++)y.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[F]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let D=C.textures;for(let F=0,se=D.length;F<se;F++){let ie=i.get(D[F]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(D[F])}i.remove(C)}let U=0;function B(){U=0}function J(){let C=U;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function N(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Z(C,y){let D=i.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&D.__version!==C.version){let F=C.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(D,C,y);return}}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+y)}function z(C,y){let D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){X(D,C,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+y)}function k(C,y){let D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){X(D,C,y);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+y)}function q(C,y){let D=i.get(C);if(C.version>0&&D.__version!==C.version){ne(D,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+y)}let I={[_s]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[ka]:n.MIRRORED_REPEAT},K={[pn]:n.NEAREST,[b0]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[Gt]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},oe={[T0]:n.NEVER,[P0]:n.ALWAYS,[E0]:n.LESS,[O1]:n.LEQUAL,[A0]:n.EQUAL,[I0]:n.GEQUAL,[C0]:n.GREATER,[R0]:n.NOTEQUAL};function ye(C,y){if(y.type===Jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Gt||y.magFilter===_l||y.magFilter===Bo||y.magFilter===ui||y.minFilter===Gt||y.minFilter===_l||y.minFilter===Bo||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,I[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,I[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,I[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,K[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,K[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==Bo&&y.minFilter!==ui||y.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function W(C,y){let D=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));let F=y.source,se=f.get(F);se===void 0&&(se={},f.set(F,se));let ie=N(y);if(ie!==C.__cacheKey){se[ie]===void 0&&(se[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),se[ie].usedTimes++;let ae=se[C.__cacheKey];ae!==void 0&&(se[C.__cacheKey].usedTimes--,ae.usedTimes===0&&M(y)),C.__cacheKey=ie,C.__webglTexture=se[ie].texture}return D}function me(C,y,D){return Math.floor(Math.floor(C/D)/y)}function de(C,y,D,F){let ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,D,F,y.data);else{ie.sort((xe,Pe)=>xe.start-Pe.start);let ae=0;for(let xe=1;xe<ie.length;xe++){let Pe=ie[ae],De=ie[xe],Oe=Pe.start+Pe.count,Ce=me(De.start,y.width,4),Ye=me(Pe.start,y.width,4);De.start<=Oe+1&&Ce===Ye&&me(De.start+De.count-1,y.width,4)===Ce?Pe.count=Math.max(Pe.count,De.start+De.count-Pe.start):(++ae,ie[ae]=De)}ie.length=ae+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let xe=0,Pe=ie.length;xe<Pe;xe++){let De=ie[xe],Oe=Math.floor(De.start/4),Ce=Math.ceil(De.count/4),Ye=Oe%y.width,V=Math.floor(Oe/y.width),we=Ce,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,Ye,V,we,Ae,D,F,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function X(C,y,D){let F=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(F=n.TEXTURE_3D);let se=W(C,y),ie=y.source;t.bindTexture(F,C.__webglTexture,n.TEXTURE0+D);let ae=i.get(ie);if(ie.version!==ae.__version||se===!0){t.activeTexture(n.TEXTURE0+D);let ce=ot.getPrimaries(ot.workingColorSpace),Se=y.colorSpace===$n?null:ot.getPrimaries(y.colorSpace),Re=y.colorSpace===$n||ce===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let xe=x(y.image,!1,s.maxTextureSize);xe=fe(y,xe);let Pe=r.convert(y.format,y.colorSpace),De=r.convert(y.type),Oe=_(y.internalFormat,Pe,De,y.colorSpace,y.isVideoTexture);ye(F,y);let Ce,Ye=y.mipmaps,V=y.isVideoTexture!==!0,we=ae.__version===void 0||se===!0,Ae=ie.dataReady,Le=T(y,xe);if(y.isDepthTexture)Oe=v(y.format===Rr,y.type),we&&(V?t.texStorage2D(n.TEXTURE_2D,1,Oe,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Oe,xe.width,xe.height,0,Pe,De,null));else if(y.isDataTexture)if(Ye.length>0){V&&we&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,Ye[0].width,Ye[0].height);for(let Me=0,pe=Ye.length;Me<pe;Me++)Ce=Ye[Me],V?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,De,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Oe,Ce.width,Ce.height,0,Pe,De,Ce.data);y.generateMipmaps=!1}else V?(we&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,xe.width,xe.height),Ae&&de(y,xe,Pe,De)):t.texImage2D(n.TEXTURE_2D,0,Oe,xe.width,xe.height,0,Pe,De,xe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){V&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Oe,Ye[0].width,Ye[0].height,xe.depth);for(let Me=0,pe=Ye.length;Me<pe;Me++)if(Ce=Ye[Me],y.format!==Un)if(Pe!==null)if(V){if(Ae)if(y.layerUpdates.size>0){let ke=q1(Ce.width,Ce.height,y.format,y.type);for(let qe of y.layerUpdates){let ht=Ce.data.subarray(qe*ke/Ce.data.BYTES_PER_ELEMENT,(qe+1)*ke/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,qe,Ce.width,Ce.height,1,Pe,ht)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,xe.depth,Pe,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Oe,Ce.width,Ce.height,xe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,xe.depth,Pe,De,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Oe,Ce.width,Ce.height,xe.depth,0,Pe,De,Ce.data)}else{V&&we&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,Ye[0].width,Ye[0].height);for(let Me=0,pe=Ye.length;Me<pe;Me++)Ce=Ye[Me],y.format!==Un?Pe!==null?V?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Oe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,De,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Oe,Ce.width,Ce.height,0,Pe,De,Ce.data)}else if(y.isDataArrayTexture)if(V){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Oe,xe.width,xe.height,xe.depth),Ae)if(y.layerUpdates.size>0){let Me=q1(xe.width,xe.height,y.format,y.type);for(let pe of y.layerUpdates){let ke=xe.data.subarray(pe*Me/xe.data.BYTES_PER_ELEMENT,(pe+1)*Me/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,xe.width,xe.height,1,Pe,De,ke)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Pe,De,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,xe.width,xe.height,xe.depth,0,Pe,De,xe.data);else if(y.isData3DTexture)V?(we&&t.texStorage3D(n.TEXTURE_3D,Le,Oe,xe.width,xe.height,xe.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Pe,De,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,xe.width,xe.height,xe.depth,0,Pe,De,xe.data);else if(y.isFramebufferTexture){if(we)if(V)t.texStorage2D(n.TEXTURE_2D,Le,Oe,xe.width,xe.height);else{let Me=xe.width,pe=xe.height;for(let ke=0;ke<Le;ke++)t.texImage2D(n.TEXTURE_2D,ke,Oe,Me,pe,0,Pe,De,null),Me>>=1,pe>>=1}}else if(Ye.length>0){if(V&&we){let Me=be(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Le,Oe,Me.width,Me.height)}for(let Me=0,pe=Ye.length;Me<pe;Me++)Ce=Ye[Me],V?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Pe,De,Ce):t.texImage2D(n.TEXTURE_2D,Me,Oe,Pe,De,Ce);y.generateMipmaps=!1}else if(V){if(we){let Me=be(xe);t.texStorage2D(n.TEXTURE_2D,Le,Oe,Me.width,Me.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,De,xe)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Pe,De,xe);g(y)&&p(F),ae.__version=ie.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ne(C,y,D){if(y.image.length!==6)return;let F=W(C,y),se=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+D);let ie=i.get(se);if(se.version!==ie.__version||F===!0){t.activeTexture(n.TEXTURE0+D);let ae=ot.getPrimaries(ot.workingColorSpace),ce=y.colorSpace===$n?null:ot.getPrimaries(y.colorSpace),Se=y.colorSpace===$n||ae===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,xe=y.image[0]&&y.image[0].isDataTexture,Pe=[];for(let pe=0;pe<6;pe++)!Re&&!xe?Pe[pe]=x(y.image[pe],!0,s.maxCubemapSize):Pe[pe]=xe?y.image[pe].image:y.image[pe],Pe[pe]=fe(y,Pe[pe]);let De=Pe[0],Oe=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),Ye=_(y.internalFormat,Oe,Ce,y.colorSpace),V=y.isVideoTexture!==!0,we=ie.__version===void 0||F===!0,Ae=se.dataReady,Le=T(y,De);ye(n.TEXTURE_CUBE_MAP,y);let Me;if(Re){V&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ye,De.width,De.height);for(let pe=0;pe<6;pe++){Me=Pe[pe].mipmaps;for(let ke=0;ke<Me.length;ke++){let qe=Me[ke];y.format!==Un?Oe!==null?V?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,qe.width,qe.height,Oe,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,qe.width,qe.height,Oe,Ce,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,Ye,qe.width,qe.height,0,Oe,Ce,qe.data)}}}else{if(Me=y.mipmaps,V&&we){Me.length>0&&Le++;let pe=be(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ye,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(xe){V?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Pe[pe].width,Pe[pe].height,Oe,Ce,Pe[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,Pe[pe].width,Pe[pe].height,0,Oe,Ce,Pe[pe].data);for(let ke=0;ke<Me.length;ke++){let ht=Me[ke].image[pe].image;V?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,ht.width,ht.height,Oe,Ce,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,Ye,ht.width,ht.height,0,Oe,Ce,ht.data)}}else{V?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Oe,Ce,Pe[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,Oe,Ce,Pe[pe]);for(let ke=0;ke<Me.length;ke++){let qe=Me[ke];V?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,Oe,Ce,qe.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,Ye,Oe,Ce,qe.image[pe])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),ie.__version=se.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ue(C,y,D,F,se,ie){let ae=r.convert(D.format,D.colorSpace),ce=r.convert(D.type),Se=_(D.internalFormat,ae,ce,D.colorSpace),Re=i.get(y),xe=i.get(D);if(xe.__renderTarget=y,!Re.__hasExternalTextures){let Pe=Math.max(1,y.width>>ie),De=Math.max(1,y.height>>ie);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ie,Se,Pe,De,y.depth,0,ae,ce,null):t.texImage2D(se,ie,Se,Pe,De,0,ae,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),P(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,se,xe.__webglTexture,0,he(y)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,se,xe.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(C,y,D){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let F=y.depthTexture,se=F&&F.isDepthTexture?F.type:null,ie=v(y.stencilBuffer,se),ae=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=he(y);P(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,ie,y.width,y.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,C)}else{let F=y.textures;for(let se=0;se<F.length;se++){let ie=F[se],ae=r.convert(ie.format,ie.colorSpace),ce=r.convert(ie.type),Se=_(ie.internalFormat,ae,ce,ie.colorSpace),Re=he(y);D&&P(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Se,y.width,y.height):P(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Se,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Se,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(y.depthTexture);F.__renderTarget=y,(!F.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let se=F.__webglTexture,ie=he(y);if(y.depthTexture.format===gr)P(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(y.depthTexture.format===Rr)P(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let y=i.get(C),D=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let F=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),F){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,F.removeEventListener("dispose",se)};F.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=F}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let F=C.texture.mipmaps;F&&F.length>0?_e(y.__webglFramebuffer[0],C):_e(y.__webglFramebuffer,C)}else if(D){y.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[F]),y.__webglDepthbuffer[F]===void 0)y.__webglDepthbuffer[F]=n.createRenderbuffer(),ge(y.__webglDepthbuffer[F],C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ie)}}else{let F=C.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ge(y.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(C,y,D){let F=i.get(C);y!==void 0&&ue(F.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Ie(C)}function L(C){let y=C.texture,D=i.get(C),F=i.get(y);C.addEventListener("dispose",w);let se=C.textures,ie=C.isWebGLCubeRenderTarget===!0,ae=se.length>1;if(ae||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=y.version,o.memory.textures++),ie){D.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[ce]=[];for(let Se=0;Se<y.mipmaps.length;Se++)D.__webglFramebuffer[ce][Se]=n.createFramebuffer()}else D.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)D.__webglFramebuffer[ce]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(ae)for(let ce=0,Se=se.length;ce<Se;ce++){let Re=i.get(se[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&P(C)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){let Se=se[ce];D.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[ce]);let Re=r.convert(Se.format,Se.colorSpace),xe=r.convert(Se.type),Pe=_(Se.internalFormat,Re,xe,Se.colorSpace,C.isXRRenderTarget===!0),De=he(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Pe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,D.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(D.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),ye(n.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)ue(D.__webglFramebuffer[ce][Se],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se);else ue(D.__webglFramebuffer[ce],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let ce=0,Se=se.length;ce<Se;ce++){let Re=se[ce],xe=i.get(Re),Pe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,xe.__webglTexture),ye(Pe,Re),ue(D.__webglFramebuffer,C,Re,n.COLOR_ATTACHMENT0+ce,Pe,0),g(Re)&&p(Pe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,F.__webglTexture),ye(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)ue(D.__webglFramebuffer[Se],C,y,n.COLOR_ATTACHMENT0,ce,Se);else ue(D.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ce,0);g(y)&&p(ce),t.unbindTexture()}C.depthBuffer&&Ie(C)}function $(C){let y=C.textures;for(let D=0,F=y.length;D<F;D++){let se=y[D];if(g(se)){let ie=b(C),ae=i.get(se).__webglTexture;t.bindTexture(ie,ae),p(ie),t.unbindTexture()}}}let Y=[],G=[];function Q(C){if(C.samples>0){if(P(C)===!1){let y=C.textures,D=C.width,F=C.height,se=n.COLOR_BUFFER_BIT,ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(C),ce=y.length>1;if(ce)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);let Se=C.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[Re]);let xe=i.get(y[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,D,F,0,0,D,F,se,n.NEAREST),l===!0&&(Y.length=0,G.length=0,Y.push(n.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Y.push(ie),G.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ae.__webglColorRenderbuffer[Re]);let xe=i.get(y[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function he(C){return Math.min(s.maxSamples,C.samples)}function P(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function H(C){let y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function fe(C,y){let D=C.colorSpace,F=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||D!==bs&&D!==$n&&(ot.getTransfer(D)===pt?(F!==Un||se!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),y}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=k,this.setTextureCube=q,this.rebindTextures=He,this.setupRenderTarget=L,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=P}function L6(n,e){function t(i,s=$n){let r,o=ot.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===Ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===L1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===D1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===I1)return n.BYTE;if(i===P1)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===U1)return n.ALPHA;if(i===N1)return n.RGB;if(i===Un)return n.RGBA;if(i===gr)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===wl)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===F1)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===zo||i===Vo||i===Ho||i===Go)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Il||i===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Ol||i===kl||i===Bl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===$l||i===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var D6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U6=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:D6,fragmentShader:U6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new ru,p={},b=t.getContextAttributes(),_=null,v=null,T=[],A=[],w=new Te,R=null,M=new Vt;M.viewport=new dt;let S=new Vt;S.viewport=new dt;let U=[M,S],B=new ll,J=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=T[X];return ne===void 0&&(ne=new vr,T[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=T[X];return ne===void 0&&(ne=new vr,T[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=T[X];return ne===void 0&&(ne=new vr,T[X]=ne),ne.getHandSpace()};function Z(X){let ne=A.indexOf(X.inputSource);if(ne===-1)return;let ue=T[ne];ue!==void 0&&(ue.update(X.inputSource,X.frame,c||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let X=0;X<T.length;X++){let ne=A[X];ne!==null&&(A[X]=null,T[X].disconnect(ne))}J=null,N=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(_),d=null,f=null,h=null,s=null,v=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ge=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?Rr:gr,ge=b.stencil?Cr:ts);let Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ln(f.textureWidth,f.textureHeight,{format:Un,type:An,depthTexture:new ws(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ln(d.framebufferWidth,d.framebufferHeight,{format:Un,type:An,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(X){for(let ne=0;ne<X.removed.length;ne++){let ue=X.removed[ne],ge=A.indexOf(ue);ge>=0&&(A[ge]=null,T[ge].disconnect(ue))}for(let ne=0;ne<X.added.length;ne++){let ue=X.added[ne],ge=A.indexOf(ue);if(ge===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=A.length){A.push(ue),ge=Ie;break}else if(A[Ie]===null){A[Ie]=ue,ge=Ie;break}if(ge===-1)break}let _e=T[ge];_e&&_e.connect(ue)}}let q=new O,I=new O;function K(X,ne,ue){q.setFromMatrixPosition(ne.matrixWorld),I.setFromMatrixPosition(ue.matrixWorld);let ge=q.distanceTo(I),_e=ne.projectionMatrix.elements,Ie=ue.projectionMatrix.elements,He=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),$=(_e[9]+1)/_e[5],Y=(_e[9]-1)/_e[5],G=(_e[8]-1)/_e[0],Q=(Ie[8]+1)/Ie[0],he=He*G,P=He*Q,H=ge/(-G+Q),fe=H*-G;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(fe),X.translateZ(H),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let be=He+H,C=L+H,y=he-fe,D=P+(ge-fe),F=$*L/C*be,se=Y*L/C*be;X.projectionMatrix.makePerspective(y,D,F,se,be,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function oe(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,ue=X.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),B.near=S.near=M.near=ne,B.far=S.far=M.far=ue,(J!==B.near||N!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),J=B.near,N=B.far),B.layers.mask=X.layers.mask|6,M.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;let ge=X.parent,_e=B.cameras;oe(B,ge);for(let Ie=0;Ie<_e.length;Ie++)oe(_e[Ie],ge);_e.length===2?K(B,M,S):B.projectionMatrix.copy(M.projectionMatrix),ye(X,B,ge)};function ye(X,ne,ue){ue===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(X){return p[X]};let W=null;function me(X,ne){if(u=ne.getViewerPose(c||o),m=ne,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ge=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,ge=!0);for(let L=0;L<ue.length;L++){let $=ue[L],Y=null;if(d!==null)Y=d.getViewport($);else{let Q=h.getViewSubImage(f,$);Y=Q.viewport,L===0&&(e.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(v))}let G=U[L];G===void 0&&(G=new Vt,G.layers.enable(L),G.viewport=new dt,U[L]=G),G.matrix.fromArray($.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray($.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Y.x,Y.y,Y.width,Y.height),L===0&&(B.matrix.copy(G.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ge===!0&&B.cameras.push(G)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation(ue[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<ue.length;L++){let $=ue[L].camera;if($){let Y=p[$];Y||(Y=new Mo,p[$]=Y);let G=h.getCameraImage($);Y.sourceTexture=G}}}}for(let ue=0;ue<T.length;ue++){let ge=A[ue],_e=T[ue];ge!==null&&_e!==void 0&&_e.update(ge,ne,c||o)}W&&W(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}let de=new hf;de.setAnimationLoop(me),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Ns=new mn,N6=new st;function F6(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,H1(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Wt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Wt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,Ns.copy(v),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(N6.makeRotationFromEuler(Ns)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O6(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;i.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(m(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",g));let T=_.program;i.updateUBOMapping(b,T);let A=e.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function u(b){let _=h();b.__bindingPointIndex=_;let v=n.createBuffer(),T=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,w=v.length;A<w;A++){let R=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,S=R.length;M<S;M++){let U=R[M];if(d(U,A,M,T)===!0){let B=U.__offset,J=Array.isArray(U.value)?U.value:[U.value],N=0;for(let Z=0;Z<J.length;Z++){let z=J[Z],k=x(z);typeof z=="number"||typeof z=="boolean"?(U.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,B+N,U.__data)):z.isMatrix3?(U.__data[0]=z.elements[0],U.__data[1]=z.elements[1],U.__data[2]=z.elements[2],U.__data[3]=0,U.__data[4]=z.elements[3],U.__data[5]=z.elements[4],U.__data[6]=z.elements[5],U.__data[7]=0,U.__data[8]=z.elements[6],U.__data[9]=z.elements[7],U.__data[10]=z.elements[8],U.__data[11]=0):(z.toArray(U.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,_,v,T){let A=b.value,w=_+"_"+v;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{let R=T[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(b){let _=b.uniforms,v=0,T=16;for(let w=0,R=_.length;w<R;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,U=M.length;S<U;S++){let B=M[S],J=Array.isArray(B.value)?B.value:[B.value];for(let N=0,Z=J.length;N<Z;N++){let z=J[N],k=x(z),q=v%T,I=q%k.boundary,K=q+I;v+=I,K!==0&&T-K<k.storage&&(v+=T-K),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=k.storage}}}let A=v%T;return A>0&&(v+=T-A),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var oc=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Ft;let A=0,w=0,R=null,M=-1,S=null,U=new dt,B=new dt,J=null,N=new Xe(0),Z=0,z=t.width,k=t.height,q=1,I=null,K=null,oe=new dt(0,0,z,k),ye=new dt(0,0,z,k),W=!1,me=new br,de=!1,X=!1,ne=new st,ue=new O,ge=new dt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function He(){return R===null?q:1}let L=i;function $(E,j){return t.getContext(E,j)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let j="webgl2";if(L=$(j,E),L===null)throw $(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Y,G,Q,he,P,H,fe,be,C,y,D,F,se,ie,ae,ce,Se,Re,xe,Pe,De,Oe,Ce,Ye;function V(){Y=new tg(L),Y.init(),Oe=new L6(L,Y),G=new Z3(L,Y,e,Oe),Q=new I6(L,Y),G.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),he=new sg(L),P=new x6,H=new P6(L,Y,Q,P,G,Oe,he),fe=new $3(v),be=new eg(v),C=new u2(L),Ce=new q3(L,C),y=new ng(L,C,he,Ce),D=new og(L,y,C,he),xe=new rg(L,G,H),ce=new J3(P),F=new g6(v,fe,be,Y,G,Ce,ce),se=new F6(v,P),ie=new v6,ae=new T6(Y),Re=new X3(v,fe,be,Q,D,d,l),Se=new C6(v,D,G),Ye=new O6(L,he,G,Q),Pe=new Y3(L,Y,he),De=new ig(L,Y,he),he.programs=F.programs,v.capabilities=G,v.extensions=Y,v.properties=P,v.renderLists=ie,v.shadowMap=Se,v.state=Q,v.info=he}V();let we=new ou(v,L);this.xr=we,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Y.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Y.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(z,k,!1))},this.getSize=function(E){return E.set(z,k)},this.setSize=function(E,j,re=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,k=j,t.width=Math.floor(E*q),t.height=Math.floor(j*q),re===!0&&(t.style.width=E+"px",t.style.height=j+"px"),this.setViewport(0,0,E,j)},this.getDrawingBufferSize=function(E){return E.set(z*q,k*q).floor()},this.setDrawingBufferSize=function(E,j,re){z=E,k=j,q=re,t.width=Math.floor(E*re),t.height=Math.floor(j*re),this.setViewport(0,0,E,j)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,j,re,le){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,j,re,le),Q.viewport(U.copy(oe).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,j,re,le){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,j,re,le),Q.scissor(B.copy(ye).multiplyScalar(q).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(E){Q.setScissorTest(W=E)},this.setOpaqueSort=function(E){I=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(E=!0,j=!0,re=!0){let le=0;if(E){let ee=!1;if(R!==null){let Ee=R.texture.format;ee=Ee===Al||Ee===El||Ee===Tl}if(ee){let Ee=R.texture.type,Fe=Ee===An||Ee===ts||Ee===Ar||Ee===Cr||Ee===Ml||Ee===Sl,ze=Re.getClearColor(),Be=Re.getClearAlpha(),Ze=ze.r,Je=ze.g,Ve=ze.b;Fe?(m[0]=Ze,m[1]=Je,m[2]=Ve,m[3]=Be,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ze,x[1]=Je,x[2]=Ve,x[3]=Be,L.clearBufferiv(L.COLOR,0,x))}else le|=L.COLOR_BUFFER_BIT}j&&(le|=L.DEPTH_BUFFER_BIT),re&&(le|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Re.dispose(),ie.dispose(),ae.dispose(),P.dispose(),fe.dispose(),be.dispose(),D.dispose(),Ce.dispose(),Ye.dispose(),F.dispose(),we.dispose(),we.removeEventListener("sessionstart",_n),we.removeEventListener("sessionend",Ju),ls.stop()};function Ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=he.autoReset,j=Se.enabled,re=Se.autoUpdate,le=Se.needsUpdate,ee=Se.type;V(),he.autoReset=E,Se.enabled=j,Se.autoUpdate=re,Se.needsUpdate=le,Se.type=ee}function Me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let j=E.target;j.removeEventListener("dispose",pe),ke(j)}function ke(E){qe(E),P.remove(E)}function qe(E){let j=P.get(E).programs;j!==void 0&&(j.forEach(function(re){F.releaseProgram(re)}),E.isShaderMaterial&&F.releaseShaderCache(E))}this.renderBufferDirect=function(E,j,re,le,ee,Ee){j===null&&(j=_e);let Fe=ee.isMesh&&ee.matrixWorld.determinant()<0,ze=vp(E,j,re,le,ee);Q.setMaterial(le,Fe);let Be=re.index,Ze=1;if(le.wireframe===!0){if(Be=y.getWireframeAttribute(re),Be===void 0)return;Ze=2}let Je=re.drawRange,Ve=re.attributes.position,it=Je.start*Ze,mt=(Je.start+Je.count)*Ze;Ee!==null&&(it=Math.max(it,Ee.start*Ze),mt=Math.min(mt,(Ee.start+Ee.count)*Ze)),Be!==null?(it=Math.max(it,0),mt=Math.min(mt,Be.count)):Ve!=null&&(it=Math.max(it,0),mt=Math.min(mt,Ve.count));let St=mt-it;if(St<0||St===1/0)return;Ce.setup(ee,le,ze,re,Be);let yt,gt=Pe;if(Be!==null&&(yt=C.get(Be),gt=De,gt.setIndex(yt)),ee.isMesh)le.wireframe===!0?(Q.setLineWidth(le.wireframeLinewidth*He()),gt.setMode(L.LINES)):gt.setMode(L.TRIANGLES);else if(ee.isLine){let We=le.linewidth;We===void 0&&(We=1),Q.setLineWidth(We*He()),ee.isLineSegments?gt.setMode(L.LINES):ee.isLineLoop?gt.setMode(L.LINE_LOOP):gt.setMode(L.LINE_STRIP)}else ee.isPoints?gt.setMode(L.POINTS):ee.isSprite&&gt.setMode(L.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))gt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let We=ee._multiDrawStarts,_t=ee._multiDrawCounts,ct=ee._multiDrawCount,bn=Be?C.get(Be).bytesPerElement:1,Ks=P.get(le).currentProgram.getUniforms();for(let Mn=0;Mn<ct;Mn++)Ks.setValue(L,"_gl_DrawID",Mn),gt.render(We[Mn]/bn,_t[Mn])}else if(ee.isInstancedMesh)gt.renderInstances(it,St,ee.count);else if(re.isInstancedBufferGeometry){let We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,_t=Math.min(re.instanceCount,We);gt.renderInstances(it,St,_t)}else gt.render(it,St)};function ht(E,j,re){E.transparent===!0&&E.side===ci&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,oa(E,j,re),E.side=Ri,E.needsUpdate=!0,oa(E,j,re),E.side=ci):oa(E,j,re)}this.compile=function(E,j,re=null){re===null&&(re=E),p=ae.get(re),p.init(j),_.push(p),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),E!==re&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let le=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ee=ee.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let ze=Ee[Fe];ht(ze,re,ee),le.add(ze)}else ht(Ee,re,ee),le.add(Ee)}),p=_.pop(),le},this.compileAsync=function(E,j,re=null){let le=this.compile(E,j,re);return new Promise(ee=>{function Ee(){if(le.forEach(function(Fe){P.get(Fe).currentProgram.isReady()&&le.delete(Fe)}),le.size===0){ee(E);return}setTimeout(Ee,10)}Y.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let lt=null;function vn(E){lt&&lt(E)}function _n(){ls.stop()}function Ju(){ls.start()}let ls=new hf;ls.setAnimationLoop(vn),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(E){lt=E,we.setAnimationLoop(E),E===null?ls.stop():ls.start()},we.addEventListener("sessionstart",_n),we.addEventListener("sessionend",Ju),this.render=function(E,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(j),j=we.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,j,R),p=ae.get(E,_.length),p.init(j),_.push(p),ne.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),me.setFromProjectionMatrix(ne,Xn,j.reversedDepth),X=this.localClippingEnabled,de=ce.init(this.clippingPlanes,X),g=ie.get(E,b.length),g.init(),b.push(g),we.enabled===!0&&we.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&Dc(Ee,j,-1/0,v.sortObjects)}Dc(E,j,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(I,K),Ie=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ie&&Re.addToRenderList(g,E),this.info.render.frame++,de===!0&&ce.beginShadows();let re=p.state.shadowsArray;Se.render(re,E,j),de===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,ee=g.transmissive;if(p.setupLights(),j.isArrayCamera){let Ee=j.cameras;if(ee.length>0)for(let Fe=0,ze=Ee.length;Fe<ze;Fe++){let Be=Ee[Fe];Ku(le,ee,E,Be)}Ie&&Re.render(E);for(let Fe=0,ze=Ee.length;Fe<ze;Fe++){let Be=Ee[Fe];$u(g,E,Be,Be.viewport)}}else ee.length>0&&Ku(le,ee,E,j),Ie&&Re.render(E),$u(g,E,j);R!==null&&w===0&&(H.updateMultisampleRenderTarget(R),H.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,j),Ce.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],de===!0&&ce.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Dc(E,j,re,le){if(E.visible===!1)return;if(E.layers.test(j.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(j);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){le&&ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Fe=D.update(E),ze=E.material;ze.visible&&g.push(E,Fe,ze,re,ge.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){let Fe=D.update(E),ze=E.material;if(le&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ge.copy(E.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),ge.copy(Fe.boundingSphere.center)),ge.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(ze)){let Be=Fe.groups;for(let Ze=0,Je=Be.length;Ze<Je;Ze++){let Ve=Be[Ze],it=ze[Ve.materialIndex];it&&it.visible&&g.push(E,Fe,it,re,ge.z,Ve)}}else ze.visible&&g.push(E,Fe,ze,re,ge.z,null)}}let Ee=E.children;for(let Fe=0,ze=Ee.length;Fe<ze;Fe++)Dc(Ee[Fe],j,re,le)}function $u(E,j,re,le){let ee=E.opaque,Ee=E.transmissive,Fe=E.transparent;p.setupLightsView(re),de===!0&&ce.setGlobalState(v.clippingPlanes,re),le&&Q.viewport(U.copy(le)),ee.length>0&&ra(ee,j,re),Ee.length>0&&ra(Ee,j,re),Fe.length>0&&ra(Fe,j,re),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ku(E,j,re,le){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[le.id]===void 0&&(p.state.transmissionRenderTarget[le.id]=new ln(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?ns:An,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[le.id],Fe=le.viewport||U;Ee.setSize(Fe.z*v.transmissionResolutionScale,Fe.w*v.transmissionResolutionScale);let ze=v.getRenderTarget(),Be=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(Ee),v.getClearColor(N),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&Re.render(re);let Je=v.toneMapping;v.toneMapping=Ni;let Ve=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),p.setupLightsView(le),de===!0&&ce.setGlobalState(v.clippingPlanes,le),ra(E,re,le),H.updateMultisampleRenderTarget(Ee),H.updateRenderTargetMipmap(Ee),Y.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,St=j.length;mt<St;mt++){let yt=j[mt],gt=yt.object,We=yt.geometry,_t=yt.material,ct=yt.group;if(_t.side===ci&&gt.layers.test(le.layers)){let bn=_t.side;_t.side=Wt,_t.needsUpdate=!0,ju(gt,re,le,We,_t,ct),_t.side=bn,_t.needsUpdate=!0,it=!0}}it===!0&&(H.updateMultisampleRenderTarget(Ee),H.updateRenderTargetMipmap(Ee))}v.setRenderTarget(ze,Be,Ze),v.setClearColor(N,Z),Ve!==void 0&&(le.viewport=Ve),v.toneMapping=Je}function ra(E,j,re){let le=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Ee=E.length;ee<Ee;ee++){let Fe=E[ee],ze=Fe.object,Be=Fe.geometry,Ze=Fe.group,Je=Fe.material;Je.allowOverride===!0&&le!==null&&(Je=le),ze.layers.test(re.layers)&&ju(ze,j,re,Be,Je,Ze)}}function ju(E,j,re,le,ee,Ee){E.onBeforeRender(v,j,re,le,ee,Ee),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(v,j,re,le,E,Ee),ee.transparent===!0&&ee.side===ci&&ee.forceSinglePass===!1?(ee.side=Wt,ee.needsUpdate=!0,v.renderBufferDirect(re,j,le,ee,E,Ee),ee.side=Ri,ee.needsUpdate=!0,v.renderBufferDirect(re,j,le,ee,E,Ee),ee.side=ci):v.renderBufferDirect(re,j,le,ee,E,Ee),E.onAfterRender(v,j,re,le,ee,Ee)}function oa(E,j,re){j.isScene!==!0&&(j=_e);let le=P.get(E),ee=p.state.lights,Ee=p.state.shadowsArray,Fe=ee.state.version,ze=F.getParameters(E,ee.state,Ee,j,re),Be=F.getProgramCacheKey(ze),Ze=le.programs;le.environment=E.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(E.isMeshStandardMaterial?be:fe).get(E.envMap||le.environment),le.envMapRotation=le.environment!==null&&E.envMap===null?j.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",pe),Ze=new Map,le.programs=Ze);let Je=Ze.get(Be);if(Je!==void 0){if(le.currentProgram===Je&&le.lightsStateVersion===Fe)return eh(E,ze),Je}else ze.uniforms=F.getUniforms(E),E.onBeforeCompile(ze,v),Je=F.acquireProgram(ze,Be),Ze.set(Be,Je),le.uniforms=ze.uniforms;let Ve=le.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ce.uniform),eh(E,ze),le.needsLights=bp(E),le.lightsStateVersion=Fe,le.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.directionalShadowMap.value=ee.state.directionalShadowMap,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotShadowMap.value=ee.state.spotShadowMap,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMap.value=ee.state.pointShadowMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.currentProgram=Je,le.uniformsList=null,Je}function Qu(E){if(E.uniformsList===null){let j=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(j.seq,E.uniforms)}return E.uniformsList}function eh(E,j){let re=P.get(E);re.outputColorSpace=j.outputColorSpace,re.batching=j.batching,re.batchingColor=j.batchingColor,re.instancing=j.instancing,re.instancingColor=j.instancingColor,re.instancingMorph=j.instancingMorph,re.skinning=j.skinning,re.morphTargets=j.morphTargets,re.morphNormals=j.morphNormals,re.morphColors=j.morphColors,re.morphTargetsCount=j.morphTargetsCount,re.numClippingPlanes=j.numClippingPlanes,re.numIntersection=j.numClipIntersection,re.vertexAlphas=j.vertexAlphas,re.vertexTangents=j.vertexTangents,re.toneMapping=j.toneMapping}function vp(E,j,re,le,ee){j.isScene!==!0&&(j=_e),H.resetTextureUnits();let Ee=j.fog,Fe=le.isMeshStandardMaterial?j.environment:null,ze=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bs,Be=(le.isMeshStandardMaterial?be:fe).get(le.envMap||Fe),Ze=le.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Je=!!re.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ve=!!re.morphAttributes.position,it=!!re.morphAttributes.normal,mt=!!re.morphAttributes.color,St=Ni;le.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=v.toneMapping);let yt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,gt=yt!==void 0?yt.length:0,We=P.get(le),_t=p.state.lights;if(de===!0&&(X===!0||E!==S)){let rn=E===S&&le.id===M;ce.setState(le,E,rn)}let ct=!1;le.version===We.__version?(We.needsLights&&We.lightsStateVersion!==_t.state.version||We.outputColorSpace!==ze||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==Be||le.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ce.numPlanes||We.numIntersection!==ce.numIntersection)||We.vertexAlphas!==Ze||We.vertexTangents!==Je||We.morphTargets!==Ve||We.morphNormals!==it||We.morphColors!==mt||We.toneMapping!==St||We.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,We.__version=le.version);let bn=We.currentProgram;ct===!0&&(bn=oa(le,j,ee));let Ks=!1,Mn=!1,Yr=!1,bt=bn.getUniforms(),Rn=We.uniforms;if(Q.useProgram(bn.program)&&(Ks=!0,Mn=!0,Yr=!0),le.id!==M&&(M=le.id,Mn=!0),Ks||S!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",E.projectionMatrix),bt.setValue(L,"viewMatrix",E.matrixWorldInverse);let dn=bt.map.cameraPosition;dn!==void 0&&dn.setValue(L,ue.setFromMatrixPosition(E.matrixWorld)),G.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&bt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Mn=!0,Yr=!0)}if(ee.isSkinnedMesh){bt.setOptional(L,ee,"bindMatrix"),bt.setOptional(L,ee,"bindMatrixInverse");let rn=ee.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),bt.setValue(L,"boneTexture",rn.boneTexture,H))}ee.isBatchedMesh&&(bt.setOptional(L,ee,"batchingTexture"),bt.setValue(L,"batchingTexture",ee._matricesTexture,H),bt.setOptional(L,ee,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",ee._indirectTexture,H),bt.setOptional(L,ee,"batchingColorTexture"),ee._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",ee._colorsTexture,H));let In=re.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&xe.update(ee,re,bn),(Mn||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,bt.setValue(L,"receiveShadow",ee.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Rn.envMap.value=Be,Rn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&j.environment!==null&&(Rn.envMapIntensity.value=j.environmentIntensity),Mn&&(bt.setValue(L,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&_p(Rn,Yr),Ee&&le.fog===!0&&se.refreshFogUniforms(Rn,Ee),se.refreshMaterialUniforms(Rn,le,q,k,p.state.transmissionRenderTarget[E.id]),Dr.upload(L,Qu(We),Rn,H)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Dr.upload(L,Qu(We),Rn,H),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&bt.setValue(L,"center",ee.center),bt.setValue(L,"modelViewMatrix",ee.modelViewMatrix),bt.setValue(L,"normalMatrix",ee.normalMatrix),bt.setValue(L,"modelMatrix",ee.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let rn=le.uniformsGroups;for(let dn=0,Uc=rn.length;dn<Uc;dn++){let cs=rn[dn];Ye.update(cs,bn),Ye.bind(cs,bn)}}return bn}function _p(E,j){E.ambientLightColor.needsUpdate=j,E.lightProbe.needsUpdate=j,E.directionalLights.needsUpdate=j,E.directionalLightShadows.needsUpdate=j,E.pointLights.needsUpdate=j,E.pointLightShadows.needsUpdate=j,E.spotLights.needsUpdate=j,E.spotLightShadows.needsUpdate=j,E.rectAreaLights.needsUpdate=j,E.hemisphereLights.needsUpdate=j}function bp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,j,re){let le=P.get(E);le.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),P.get(E.texture).__webglTexture=j,P.get(E.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:re,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,j){let re=P.get(E);re.__webglFramebuffer=j,re.__useDefaultFramebuffer=j===void 0};let Mp=L.createFramebuffer();this.setRenderTarget=function(E,j=0,re=0){R=E,A=j,w=re;let le=!0,ee=null,Ee=!1,Fe=!1;if(E){let Be=P.get(E);if(Be.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),le=!1;else if(Be.__webglFramebuffer===void 0)H.setupRenderTarget(E);else if(Be.__hasExternalTextures)H.rebindTextures(E,P.get(E.texture).__webglTexture,P.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Be.__boundDepthTexture!==Ve){if(Ve!==null&&P.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(E)}}let Ze=E.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Fe=!0);let Je=P.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[j])?ee=Je[j][re]:ee=Je[j],Ee=!0):E.samples>0&&H.useMultisampledRTT(E)===!1?ee=P.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?ee=Je[re]:ee=Je,U.copy(E.viewport),B.copy(E.scissor),J=E.scissorTest}else U.copy(oe).multiplyScalar(q).floor(),B.copy(ye).multiplyScalar(q).floor(),J=W;if(re!==0&&(ee=Mp),Q.bindFramebuffer(L.FRAMEBUFFER,ee)&&le&&Q.drawBuffers(E,ee),Q.viewport(U),Q.scissor(B),Q.setScissorTest(J),Ee){let Be=P.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,Be.__webglTexture,re)}else if(Fe){let Be=j;for(let Ze=0;Ze<E.textures.length;Ze++){let Je=P.get(E.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,re,Be)}}else if(E!==null&&re!==0){let Be=P.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,re)}M=-1},this.readRenderTargetPixels=function(E,j,re,le,ee,Ee,Fe,ze=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=P.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be){Q.bindFramebuffer(L.FRAMEBUFFER,Be);try{let Ze=E.textures[ze],Je=Ze.format,Ve=Ze.type;if(!G.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=E.width-le&&re>=0&&re<=E.height-ee&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(j,re,le,ee,Oe.convert(Je),Oe.convert(Ve),Ee))}finally{let Ze=R!==null?P.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,j,re,le,ee,Ee,Fe,ze=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=P.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be)if(j>=0&&j<=E.width-le&&re>=0&&re<=E.height-ee){Q.bindFramebuffer(L.FRAMEBUFFER,Be);let Ze=E.textures[ze],Je=Ze.format,Ve=Ze.type;if(!G.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(j,re,le,ee,Oe.convert(Je),Oe.convert(Ve),0);let mt=R!==null?P.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,mt);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await D0(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.deleteBuffer(it),L.deleteSync(St),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,j=null,re=0){let le=Math.pow(2,-re),ee=Math.floor(E.image.width*le),Ee=Math.floor(E.image.height*le),Fe=j!==null?j.x:0,ze=j!==null?j.y:0;H.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,re,0,0,Fe,ze,ee,Ee),Q.unbindTexture()};let Sp=L.createFramebuffer(),wp=L.createFramebuffer();this.copyTextureToTexture=function(E,j,re=null,le=null,ee=0,Ee=null){Ee===null&&(ee!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=ee,ee=0):Ee=0);let Fe,ze,Be,Ze,Je,Ve,it,mt,St,yt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(re!==null)Fe=re.max.x-re.min.x,ze=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,Je=re.min.y,Ve=re.isBox3?re.min.z:0;else{let In=Math.pow(2,-ee);Fe=Math.floor(yt.width*In),ze=Math.floor(yt.height*In),E.isDataArrayTexture?Be=yt.depth:E.isData3DTexture?Be=Math.floor(yt.depth*In):Be=1,Ze=0,Je=0,Ve=0}le!==null?(it=le.x,mt=le.y,St=le.z):(it=0,mt=0,St=0);let gt=Oe.convert(j.format),We=Oe.convert(j.type),_t;j.isData3DTexture?(H.setTexture3D(j,0),_t=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(H.setTexture2DArray(j,0),_t=L.TEXTURE_2D_ARRAY):(H.setTexture2D(j,0),_t=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),bn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ks=L.getParameter(L.UNPACK_SKIP_PIXELS),Mn=L.getParameter(L.UNPACK_SKIP_ROWS),Yr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);let bt=E.isDataArrayTexture||E.isData3DTexture,Rn=j.isDataArrayTexture||j.isData3DTexture;if(E.isDepthTexture){let In=P.get(E),rn=P.get(j),dn=P.get(In.__renderTarget),Uc=P.get(rn.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let cs=0;cs<Be;cs++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,P.get(E).__webglTexture,ee,Ve+cs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,P.get(j).__webglTexture,Ee,St+cs)),L.blitFramebuffer(Ze,Je,Fe,ze,it,mt,Fe,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||P.has(E)){let In=P.get(E),rn=P.get(j);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Sp),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,wp);for(let dn=0;dn<Be;dn++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,ee,Ve+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,ee),Rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,Ee,St+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,Ee),ee!==0?L.blitFramebuffer(Ze,Je,Fe,ze,it,mt,Fe,ze,L.COLOR_BUFFER_BIT,L.NEAREST):Rn?L.copyTexSubImage3D(_t,Ee,it,mt,St+dn,Ze,Je,Fe,ze):L.copyTexSubImage2D(_t,Ee,it,mt,Ze,Je,Fe,ze);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(_t,Ee,it,mt,St,Fe,ze,Be,gt,We,yt.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D(_t,Ee,it,mt,St,Fe,ze,Be,gt,yt.data):L.texSubImage3D(_t,Ee,it,mt,St,Fe,ze,Be,gt,We,yt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ee,it,mt,Fe,ze,gt,We,yt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ee,it,mt,yt.width,yt.height,gt,yt.data):L.texSubImage2D(L.TEXTURE_2D,Ee,it,mt,Fe,ze,gt,We,yt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ks),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yr),Ee===0&&j.generateMipmaps&&L.generateMipmap(_t),Q.unbindTexture()},this.initRenderTarget=function(E){P.get(E).__webglFramebuffer===void 0&&H.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?H.setTextureCube(E,0):E.isData3DTexture?H.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?H.setTexture2DArray(E,0):H.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Q.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function lu(n,e,t){return new Rt({uniforms:n,vertexShader:e,fragmentShader:t,transparent:!0,blending:Oo,depthWrite:!1,toneMapped:!1})}function k6(){let n=new xt,e=[];for(let s=0;s<15;s++)e.push((s+.5)/15,s*.618034%1,s*.414214%1);n.setAttribute("position",new nt(e,3));let t=lu({clock:{value:0},source:{value:new O},gain:{value:0}},`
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
  }`),i=new bo(n,t);return i.frustumCulled=!1,i}function B6(){let n=new xt,e=[];function t(s,r,o,a,l){e.push(s,o,l,r,o,l,r,a,l,s,o,l,r,a,l,s,a,l)}t(-1.418,-.442,.28,.67,-.459),t(-.402,1.32,.04,.85,-.512),n.setAttribute("position",new nt(e,3));let i=lu({travel:{value:0},gain:{value:0},tint:{value:new Xe}},`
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
  }`);return new $e(n,i)}function z6(){let n=lu({clock:{value:0},gain:{value:0}},`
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
  }`),e=new $e(new It(.13,.17),n);return e.position.set(.232,.203,.013),e}function gf(n){let e=k6(),t=B6(),i=z6(),s=e.material.uniforms,r=t.material.uniforms;e.visible=t.visible=!1,n.add(e,t,i);function o(l,c,u,h,f,d=c.sky){let m=!c.steady&&!c.zoom&&f>.05&&h>.025,x=d==="noon"||d==="dawn";if(i.visible=e.visible=m,i.material.uniforms.clock.value=l,i.material.uniforms.gain.value=h*f*(x?.066:.095),t.visible=!1,!m||(s.source.value.copy(u.lampPoint),s.clock.value=l,s.gain.value=h*f*(x?.28:1),x))return;let g=Math.floor(l/22),p=(l%22-1-7*(g*.618034%1))/(4.4+.5*Math.cos(g*2.1));p<=0||p>=1||(t.visible=!0,r.travel.value=g%2?1-p:p,r.tint.value.setHex(g%2?16759432:12639743),r.gain.value=Math.sin(Math.PI*p)**2*h*f*(d==="night"?1:.42))}function a(){for(let l of[e,t,i])l.removeFromParent(),l.geometry.dispose(),l.material.dispose()}return{update:o,dispose:a}}function xf(n,e){let t={value:0},i={value:0},s={value:-1},r={value:0},o=new Rt({uniforms:{time:t,rain:i,visitor:s,flash:r,city:{value:e.material.emissiveMap},tint:{value:e.material.emissive},light:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 }`}),a=new $e(new It(.98,1.05),o);a.position.copy(e.position),a.position.z+=.017,n.add(a);let l=new Di(11586815,0);l.position.set(-1,.72,-.58),n.add(l);let c=0,u="clear",h=-1e4,f=-1e4;return(d,m,x,g,p,b)=>{m!==u&&(c=d+.5,u=m,h=-1e4),m==="storm"&&d>=c&&(c=d+10+Math.random()*13,d-f>5&&(h=d,f=d,b()));let _=g==="thunder"?x:d-h,v=p?0:Math.max(0,1-_/.41)**2;l.intensity=v*3.1,r.value=v,o.uniforms.light.value=e.material.emissiveIntensity,i.value=m==="storm"?1.45:m==="rain"?1:0,t.value=p?0:d,s.value=g==="apparition"&&x<4?p?.5:x/4:-1,a.visible=!!(i.value||v||s.value>=0)}}var lc=class extends Ss{constructor(){super();let e=new Ct;e.deleteAttribute("uv");let t=new ut({side:Wt}),i=new ut,s=new Qt(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new _o(e,i,6),a=new At;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new $e(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $e(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new $e(e,Fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new $e(e,Fr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new $e(e,Fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new $e(e,Fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(n){return new Do({color:0,emissive:16777215,emissiveIntensity:n})}var Xo=new O;function Nn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(e),Xo[i]=0,Xo.normalize();let c=.5*o/(o+a),u=1-Xo.angleTo(n)/l;return Math.sign(Xo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Fn=class n extends Ct{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new O,g=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[b+0]=Nn(x,c,"z","y",r,i),d[b+1]=1-Nn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-Nn(x,c,"z","y",r,i),d[b+1]=1-Nn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-Nn(x,c,"x","z",r,e),d[b+1]=Nn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[b+0]=1-Nn(x,c,"x","z",r,e),d[b+1]=1-Nn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[b+0]=1-Nn(x,c,"x","y",r,e),d[b+1]=1-Nn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=Nn(x,c,"x","y",r,e),d[b+1]=1-Nn(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function cc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=yf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=yf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function yf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ht(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var fi=[-Math.PI/2,0,0],wt=[Math.PI/2,0,0],Xt=Math.PI*2,tn=(n,e,t)=>new O(n,e,t);function cu(n,e,t,i){let s=new xt;return s.setAttribute("position",new nt(n,3)),s.setIndex(e),s.setAttribute("uv",new nt(t||new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),i&&(s.userData.tones=i),s}function Tt(n,e=5,t=!1,i=0){let s=[],r=[],o=[],a=4*(e+1)+i*2;if(n.forEach(([l,c,u,h,f=1],d)=>{let m=Math.min(u,l/2-.001,c/2-.001);for(let x=0;x<4;x++){let g=(l/2-m)*(x===0||x===3?1:-1),p=(c/2-m)*(x<2?1:-1);for(let b=0;b<=e;b++){let _=(x+b/e)*Xt/4;s.push(g+m*Math.cos(_),p+m*Math.sin(_),h),o.push(f)}if(x%2===0)for(let b=1;b<=i;b++)s.push(g*(1-2*b/(i+1)),(1-x)*c/2,h),o.push(f)}if(d)for(let x=0;x<a;++x){let g=(d-1)*a+x,p=(d-1)*a+(x+1)%a;r.push(g,p,g+a,g+a,p,p+a)}}),t&&i){let l=(n.length-1)*a;for(let c=0;c<a/2-1;c++){let u=l+c,h=l+a-1-c;r.push(u,u+1,h,h,u+1,h-1)}}else if(t){let l=(n.length-1)*a,c=s.length/3;s.push(0,0,n.at(-1)[3]),o.push(n.at(-1)[4]??1);for(let u=0;u<a;u++)r.push(l+u,l+(u+1)%a,c)}return cu(s,r,null,o)}function Kn(n,e,t=!1){if(typeof document>"u")return{};let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return{};t&&(s.fillStyle="#ffffff",s.fillRect(0,0,n,e));let r=new qn(i);return r.colorSpace=Ft,r.anisotropy=4,{ctx:s,map:r}}function V6(){let n=new Uint8Array(65536),e=127;for(let i=0;i<n.length;i+=4)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=n[i+1]=n[i+2]=234+Math.floor(22*e/4294967296),n[i+3]=255;let t=new ji(n,128,128);return t.wrapS=t.wrapT=_s,t.generateMipmaps=!0,t.minFilter=ui,t.magFilter=Gt,t.needsUpdate=!0,t}var is=class{constructor(){this.group=new jt,this.group.name="MAGIUS / Desk hardware",this.batches=new Map,this.mesh={},this.ink=Kn(2048,1024),this.labelID=0;let e=V6(),t=Kn(768,320);if(t.ctx){let i=t.ctx;i.fillStyle="#efe6d9",i.fillRect(0,0,768,320);let s=42731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<3700;o++){let a=r()*329-4,l=r()*920-230;i.strokeStyle=r()<.52?"rgba(75,30,9,.16)":"rgba(255,251,242,.23)",i.beginPath(),i.lineWidth=.21+r()*.95;let c=r()*390;for(let u=0;u<c;u+=6)i.lineTo(l+u,a+Math.sin((l+u)*.021+a*.08)*1.6+Math.cos(u*.05)*.44);i.stroke()}t.map.wrapS=t.map.wrapT=_s,t.map.anisotropy=4}this.finish={veneerBody:{roughness:.425,map:t.map||null,bumpMap:t.map||null,bumpScale:17e-5},resin:{roughness:.52,map:e,bumpMap:e,bumpScale:12e-5},rubber:{roughness:.78},steel:{roughness:.32,metalness:.65},gold:{roughness:.24,metalness:.84,emissive:3283200,emissiveIntensity:.35},enamel:{roughness:.24,metalness:.24},bulb:{roughness:.3,emissive:16766369},jade:{roughness:.14,metalness:.1,emissive:1483363},pilot:{roughness:.22,emissive:16734224,emissiveIntensity:1.6},ink:{roughness:.64,map:this.ink.map,transparent:!0,depthWrite:!1}}}put(e,t,i,s=0,r=0,o=0,a){this.capture&&(t=this.capture),a&&(a.isQuaternion?e.applyQuaternion(a):e.applyMatrix4(new st().makeRotationFromEuler(new mn(...a)))),e.translate(s,r,o);let{position:l,uv:c}=e.attributes;if(e.index||e.setIndex(Array.from({length:l.count},(d,m)=>m)),t==="veneerBody")for(let d=0;d<l.count;d++)c.setXY(d,(l.getX(d)+.9*l.getZ(d))/640,(l.getY(d)-.6*l.getZ(d))/224);if(t==="resin")for(let d=0;d<l.count;d++){let m=l.getZ(d);c.setXY(d,(l.getX(d)+m*.71)/64,(l.getY(d)-m*.83)/64)}let u=new Xe(i),h=new Ht(new Float32Array(l.count*3),3),f=e.userData.tones;for(let d=0;d<l.count;d++){let m=f?.[d]??1;h.setXYZ(d,u.r*m,u.g*m,u.b*m)}e.setAttribute("color",h),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(e)}box(e,t,i,s,r,o,a,l,c=0,u){let h=c?new Fn(o,a,l,c>=6?3:1,c):new Ct(o,a,l);this.put(h,e,t,i,s,r,u)}turn(e,t,i,s,r,o,a,l=32){let c=new Yn(o.map(([u,h])=>new Te(u,h)),l);this.put(c,e,t,i,s,r,a)}tube(e,t,i,s,r=42,o=8){let a=new Dn(s.map(l=>tn(...l)));this.put(new Zn(a,r,i,o),e,t)}mark(e,t,i,s,r,o,a,l,c=700){let u=this.ink.ctx;if(!u)return;let h=this.labelID++,f=h%8*256,d=Math.floor(h/8)*64;if(d>=1024)throw new RangeError("Panel label atlas full");u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.font=c+" 47px Arial, sans-serif";let m=Math.min(244,u.measureText(e).width+3);u.fillText(e,f+128,d+34,m);let x=new It(o,a),g=x.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,(f+128+(g.getX(p)-.5)*m)/2048,1-(d+4+56*(1-g.getY(p)))/1024);this.put(x,"ink",t,i,s,r,l)}bake(){for(let[e,t]of this.batches){let i=cc(t);i.scale(.001,.001,.001);let s=new ut({vertexColors:!0,...this.finish[e]});s.name="Hardware / "+e;let r=new $e(i,s);r.name=e,r.receiveShadow=!["bulb","pilot"].includes(e),r.castShadow=!["ink","bulb","pilot","jade"].includes(e),this.group.add(r),this.mesh[e]=r;for(let o of t)o.dispose()}this.mesh.veneerBody||this.finish.veneerBody.map?.dispose(),this.batches.clear()}};var ks=2630693,vf=n=>(e,t,i)=>tn(e,t,i).multiplyScalar(.001).applyMatrix4(n).multiplyScalar(1e3).toArray();function _f(n,e){let t=e==="tv",i=e==="desktop",s=t?-408:i?-372:-371,r=t?158:211,o=t?113:58;for(let a of[r,-110])n.box("steel",6052435,a,o,s,38,32,5,2),n.turn("steel",9209469,a,o,s,[[12,1],[12,6],[9,7],[0,7]],fi,16),n.turn("rubber",ks,a,o,s,[[9,6],[9,20],[6,22],[5,31],[0,31]],fi,16);return i&&n.tube("rubber",ks,4,[[46,197,-357],[46,197,-393],[35,176,-420],[19,86,-420],[15,66,-403],[15,66,-369]]),{x:r,y:o,back:s}}function bf(n,e,t,i,s,r){let o=vf(e),a=vf(t),{x:l,y:c,back:u}=n.sockets,[h,f,d]=i,m=n.staged?-1:1,x=n.staged?48:-43,g=n.staged?156:136;if(s&&!r){let v=o(l+4,c,u-55);n.box("resin",3157545,...v,115,79,36,4,[0,.435,0]),n.tube("rubber",ks,3.5,[o(l,c,u-30),o(l,c,u-39)])}let p=[];for(let v=0;v<=272;++v){let T=v/272,A=17*Xt*T,w=(r?0:6.7)*Math.min(1,16*T,16*(1-T));p.push([x+m*136*T,3+w*(1+Math.sin(A)),g+w*Math.cos(A)])}n.tube("rubber",ks,2.85,[a(h,f,d-14),a(h,f,d-24),[x-m*51,5,g-1],[x-m*16,3.3,g],p[0]],24),n.tube("rubber",ks,2.85,p,306,7);let b=n.staged?[[-107,3.2,147],[-106,3.2,129],[-63,3.2,100]]:[[183,3.2,127],[272,3.2,112]];n.tube("rubber",ks,2.85,[p.at(-1),...b,o(319,3.2,85),o(333,3.2,35),o(334,3.2,-85),o(331,3.2,-256),o(325,3.6,-330),o(318,7,-353),...s&&!r?[o(l+76,c*.44,u-72),o(l+34,c-5,u-95),o(l+18,c,u-72)]:[o(l+69,c*.44,u-46),o(l+18,c-5,u-62),o(l,c,u-47),o(l,c,u-29)]],100);let _=n.staged?[[-486,13,-349],[-471,4.3,-365],[-455,4.3,-385],[-443,8,-423],[-431,38,-471],[-431,40,-490],[-431,33,-506],[-431,7,-507],[-431,-125,-507]]:[[-83,11,-516],[-84,5,-536],[-88,5,-553],[-114,4.2,-617]];n.tube("rubber",ks,3.9,[o(-110,c,u-29),o(-110,c,u-46),o(-84,c*.65,u-75),..._],64)}var nn=2302758,jn=921617,Pt=4605765,Cn=12236200,di=15458500,H6=16760896;function fu(n,e,t,i,s,r,o,a=!1){let l=s*.75,c=s*.071,u=(m,x,g=1)=>[s+m*2,l+m*2,c+m*.57,x,g];a||(n.put(Tt([u(19,3,.24),u(19,29,.55),u(18,35,.83),u(16,38),u(14,39),u(10,39),u(8,38.5),u(7.5,37,.68),u(7.5,26,.46)],10),"resin",r,t,i),n.put(Tt([u(11.5,38.9),u(11,39.4),u(9.8,39.4),u(9.3,38.8)],10),"steel",o,t,i)),n.put(Tt([u(8,36,.5),u(7,37.5),u(6,37.4),u(0,34,.75),u(-1.3,32,.48),u(-1.3,17,.2)],10),"enamel",nn,t,i),n.box("rubber",jn,t,i,10,s+15,l+15,10,4);let h=new It(s,l,88,66),f=h.attributes.position;for(let m=0;m<f.count;m++){let x=f.getX(m),g=f.getY(m),p=Math.max(0,Math.abs(x)-s/2+c),b=Math.max(0,Math.abs(g)-l/2+c),_=Math.hypot(p,b)/c,v=_?_*c/Math.max(p,b):1,T=Math.max(0,(_-.72)/(v-.72)),A=_?(v-1)*T**1.5/_:0,w=x-Math.sign(x)*A*p,R=g-Math.sign(g)*A*b,M=-10*(w/(s/2))**2-8*(R/(l/2))**2;f.setXYZ(m,w*.001,R*.001,M*.001)}h.computeVertexNormals(),h.computeBoundingBox();let d=new $e(h,e);return d.name="CRT / Phosphor",d.position.set(t*.001,i*.001,.04),d.userData.size={width:s/1e3,height:l/1e3},n.group.add(d),d}function G6(n,e,t,i,s){let r=s/628,o=new Sr;o.moveTo(-248,152),o.lineTo(248,152),o.bezierCurveTo(248,113,231,110,193,95),o.bezierCurveTo(145,7,69,-56,0,-55),o.bezierCurveTo(-69,-56,-145,7,-193,95),o.bezierCurveTo(-231,110,-248,113,-248,152);for(let h of[-1,1])for(let[f,d,m,x,g,p,b,_,v,T,A,w]of[[79,122,161,119,170,114,154,96,142,83,125,97],[66,100,89,49,103,27,116,44,131,62,97,77],[49,85,49,21,58,-4,71,5,87,16,65,50]]){let R=new Ts;R.moveTo(h*f,d),R.bezierCurveTo(h*m,x,h*g,p,h*b,_),R.bezierCurveTo(h*v,T,h*A,w,h*f,d),o.holes.push(R)}let a=new Po(o,{depth:16,bevelEnabled:!0,bevelSize:3,bevelThickness:3.5,bevelSegments:3,curveSegments:9}),l=n.staged?"medal":"gold";n.staged&&(n.finish.medal={roughness:.43,metalness:.66});let c=n.staged?9537394:H6;n.put(a.scale(r,r,n.staged?r*1.6:r),l,c,e,t,i);let u=i+(n.staged?27:16)*r;n.turn(l,c,e,t,u,[[0,-314],[48,-314],[49,-311],[49,-297],[19,-278],[19,-260],[47,-236],[47,-223],[36,-54],[38,-51],[12,285],[9,304],[5,312],[0,314]].map(([h,f])=>[h*r,f*r]));for(let h=0;h<10;h++){let f=h*Xt/10;n.tube(l,n.staged?c:4796943,3.7*r,[-220,-57].map(d=>{let m=r*(36+(-d-54)*.065);return[e+Math.sin(f)*m,t+d*r,u+Math.cos(f)*m]}),2,5)}}function Sf(n,e,t,i,s=.4){n.turn("steel",Pt,e,t,i,[[3.5,-.5],[3.4,.4],[2.4,1],[0,1]],wt,12),n.box("rubber",jn,e,t,i+1.15,4.3,.75,.4,0,[0,0,s])}function du(n,e,t,i){for(let s of[-e,e])for(let r of[t,-46])n.box("rubber",nn,s,i/2,r,51,i,47,3)}function pu(n,e,t,i,s,r,o=6){for(let a=0;a<s;a++)n.box("rubber",nn,e+o*(a-(s-1)/2),t,i,o*.53,.6,r)}function W6(n,e,t,i,s,r,o=4.35){let a=s*o+7,l=r*o+7;n.box("rubber",jn,e,t,i-1,a+3,l+3,2.5,1),n.box("resin",Pt,e,t,i,a,l,2,.9);let c=new Yn([[1.73,1.01],[1.4,1.29],[1.15,1.07],[0,1.07]].map(h=>new Te(...h)),8);c.rotateX(Math.PI/2);let u=Array.from({length:36},(h,f)=>[1.1,.66,.08,.025][f%4]);for(let h=0;h<r;h++)for(let f=0;f<s;f++){let d=c.clone();d.userData.tones=u,n.put(d,"rubber",Pt,e+(f-(s-1)/2)*o,t+(h-(r-1)/2)*o,i)}c.dispose()}function uu(n,e,t,i,s,r,o=!1){let a=o?20:13;n.turn("steel",Cn,e,t,i,[[s+3,0],[s+3,1],[s+2,2],[s,2],[s,0]],wt),n.staged&&(n.capture=o?"size":e===232?"font":"phosphor",n.finish[n.capture]={roughness:.33,metalness:.36},r=0),n.turn("resin",nn,e,t,i,[[s-1,0],[s,4],[s,a-2],[s-1.5,a],[0,a]],wt,48);let l=o?48:24;for(let c=0;c<l;++c){let u=Xt*c/l;n.box("resin",Pt,e+Math.sin(u)*s,t+Math.cos(u)*s,i+a/2+1,1.08,.95,a-6,0,[0,0,-u])}n.turn("steel",o?Cn:8750719,e,t,i+a,[[s*.83,0],[s*.79,1.5],[s*.68,1.85],[0,1.85]],wt,40),o&&n.turn("steel",Pt,e,t,i+a,[[s*.63,1.8],[s*.62,2.5],[s*.6,2.8],[0,2.8]],wt),n.box("resin",o?15972180:di,e+Math.sin(r)*s*.59,t+Math.cos(r)*s*.59,i+a+2.7,2.25,s*.62,.95,.35,[0,0,-r]),n.capture=null;for(let c=0;c<12;++c){let u=(c-5.5)*(o?Xt/12:.41),h=s+5.6;n.box("steel",Cn,e+Math.sin(u)*h,t+Math.cos(u)*h,i+.34,c%3?.65:1.3,3,.55,0,[0,0,-u]),o&&n.mark(""+(c+1),di,e+Math.sin(u)*(s+11),t+Math.cos(u)*(s+11),i+.48,c<9?3.5:6,7)}}function Mf(n,e,t){du(n,223,-286,21),n.box("rubber",nn,0,24,-152,540,17,303,6),n.box("resin",Pt,0,249,-208,589,428,329,34),n.box("resin",nn,0,246,-366,436,339,84,31),n.box("rubber",nn,0,250,-95,617,452,49,18),n.box(n.staged?"veneerBody":"resin",e,0,250,-33,624,460,92,17);for(let i of[-157,157])pu(n,i,463,-221,36,104);n.put(Tt([[610,446,18,9],[610,446,18,21],[607,443,17,26],[603,439,16,28],[599,435,14,28],[596,432,12,24],[596,432,12,11,.5]]),n.staged?"veneerBody":"resin",e,0,250),n.put(Tt([[602,438,14,27.8],[601,437,13,28.5],[599,435,13,27.8]]),"steel",Cn,0,250),n.box("resin",nn,252,250,20,84,422,18,5),n.put(Tt([[87,425,5,13],[87,425,5,30],[86,424,5,31],[83,421,4,31],[82,420,4,29]]),"steel",9603445,252,250),G6(n,252,419,29.5,59),n.mark("M A G I U S",12827556,252,378,29.55,60,12),n.box("steel",Cn,252,367,29.4,66,.8,.6),uu(n,252,321,29,24.5,-Math.PI/4,!0),n.mark("SIZE",di,252,276,29.5,35,7),uu(n,232,247,29,11.6,-.61),uu(n,272,247,29,11.6,.45),n.mark("FONT",Cn,232,223,29.5,16,7),n.mark("TINT",Cn,272,223,29.5,20,7),W6(n,252,155,30.5,15,25),n.box("rubber",jn,237,64,30,35,22,4,1.5),n.box("resin",9911081,237,65,34,31,17,9,1,[-.16,0,0]),n.mark("POWER",di,237,65,39,23,6.7,[-.16,0,0]),n.turn("pilot",14496275,263,65,29,[[3.2,0],[3,2],[0,3]],wt,16),n.turn("steel",Cn,280,65,29,[[7,0],[7,3],[5,4],[4,3],[4,0]],wt,18),n.turn("rubber",jn,280,65,29,[[4,.2],[0,.2]],wt,18),n.box("steel",Pt,-224,51,15.5,111,15,6,1.5),n.mark("S T E R E O    /    CT-84",di,-224,51,18.8,94,8);for(let i of[-283,191])Sf(n,i,452,13);return fu(n,t,-46,260,454,Pt,Cn)}function hu(n,e,t,i,s,r,o){let c=t+6,u=s-19;n.box("rubber",jn,e,t,i-2,s,r,4,1),n.put(Tt([[s,r,2,i-1],[s,r,2,i+5],[s-3,r-3,1,i+7],[s-6,r-6,1,i+7],[s-7,r-7,1,i+5,.57]]),"resin",3158062,e,t);let h=r/2-3;n.box("resin",1907996,e,t+(h+12)/2,i+2,s-6,h-12,7,.6),n.box("resin",1907996,e,t-h/2,i+2,s-6,h,7,.6);for(let x of[-1,1])n.box("resin",1907996,e+x*(s/2-6),c,i+2,6,12,7);n.put(Tt([[u,12,2,i],[u,12,2,i+5],[u-2,11,1,i+6],[u-5,6,1,i+3,.6],[u-5,6,1,i,.2]],3),"resin",4736834,e,c),n.box("rubber",328709,e,c,i+.4,u-3,7,1),n.box("resin",3158062,e-5,c+7,i+6,32,5,4,1),n.box("rubber",jn,e-5,c-7,i+6,32,5,3,1);let f=o==="A"?0:-Math.PI/2,d=e+16,m=t-10;n.turn("resin",3158062,d,m,i+5,[[10,0],[10,6],[9,7],[0,7]],wt,20),n.box("resin",4473920,d-Math.sin(f)*11,m+Math.cos(f)*11,i+14,11,37,8,2,[0,0,f]);for(let x=0;x<4;x++){let g=15+3*x;n.box("resin",6841950,d-Math.sin(f)*g,m+Math.cos(f)*g,i+18,8,1,1,0,[0,0,f])}n.mark(o+":",Cn,e-s/2+17,t-r*.28,i+6,10,8),n.box("rubber",jn,e+s/2-21,t-r*.28,i+6,20,8,2,1),n.box(o==="A"?"pilot":"enamel",12461078,e+s/2-21,t-r*.28,i+7,15,4,2,.8)}function X6(n,e,t){du(n,242,-305,19),n.box("resin",e,0,204,-194,595,378,354,23),n.box("rubber",Pt,0,204,-25,602,382,28,12),n.box("resin",e,0,204,-6,606,386,36,13),n.put(Tt([[606,386,16,-4],[606,386,16,53],[602,382,14,60],[597,377,12,62],[585,365,10,62],[581,361,8,58],[576,356,7,13,.4]]),"resin",e,0,204),n.put(Tt([[590,370,11,62],[588,368,10,63],[586,366,10,62]]),"rubber",Pt,0,204),n.box("resin",Pt,0,204,12,564,335,11,4),n.box("resin",e,178,205,24,201,309,22,5),n.box("rubber",nn,178,252,36,187,157,6,2),hu(n,178,290,40,179,69,"A"),hu(n,178,214,40,179,69,"B"),n.box("rubber",Pt,119,111,37,44,92,8,2),n.turn("steel",Cn,119,135,41,[[11,0],[11,4],[9,6],[0,6]],wt,24),n.box("rubber",jn,119,135,47,3,13,1),n.box("rubber",jn,119,91,43,26,34,5,2),n.box("resin",10106145,119,91,47,20,28,8,2,[-.19,0,0]),n.mark("I",di,119,97,50.3,2,8,[-.19,0,0]),n.mark("O",di,119,84,52.8,7,8,[-.19,0,0]),n.box("resin",nn,207,146,36,106,21,3,1),n.mark("P O R T A B L E   /   08",di,207,146,38,89,11);for(let i=0;i<6;i++)n.box("rubber",Pt,208,122-i*6,35,102,2.4,2);n.turn("pilot",14239267,160,74,35,[[3,0],[3,1],[0,2]],wt,12),n.mark("POWER",Pt,186,74,35.6,32,8);for(let i of[-262,264])for(let s of[45,361])Sf(n,i,s,17.6);for(let i of[-241,241])n.box("steel",Pt,i,23,61,43,12,9,2),n.box("steel",Cn,i,23,66,34,9,6,2);n.box("resin",e,0,392,-49,590,10,112,4);for(let i of[-190,190])pu(n,i,393,-207,24,128);n.box("rubber",Pt,0,392,-177,183,8,64,4),n.box("resin",nn,0,404,-177,155,17,29,6);for(let i of[-73,73])n.box("steel",Cn,i,398,-177,21,17,38,4);return fu(n,t,-109,206,321,5855568,nn)}function q6(n,e,t){du(n,244,-322,14),n.box("resin",e,0,66,-172,584,108,400,5),n.box("rubber",Pt,0,66,28,581,105,6,2),n.box("resin",e,0,66,37,584,108,15,4),n.put(Tt([[580,104,4,42],[580,104,4,47],[577,101,3,49],[563,88,2,49],[560,86,2,44,.53]]),"resin",e,0,66),n.box("rubber",jn,99,66,45,362,87,3,1);for(let[s,r]of[[10,"A"],[188,"B"]])hu(n,s,66,47,175,81,r);n.box("rubber",4210489,-181,66,45,187,78,2,1);for(let s=0;s<26;s++)n.box("resin",e,-272+s*7.26,66,48,3.8,79,6);n.box("resin",e,-251,82,52,49,32,3,1),n.box("steel",4670524,-251,82,54,43,26,2,1),n.mark("16   /   XT",di,-251,82,55.3,34,10);for(let s of[-151,188])n.box("rubber",nn,s,125,-153,62,10,294,2),n.box("resin",e,s,133,-153,70,12,304,3);n.box("resin",e,20,321,-183,516,351,358,16),n.box("rubber",6512469,24,321,-106,529,362,12,6),n.box("resin",e,24,321,-45,532,366,114,7);for(let s of[-115,155])pu(n,s,496.5,-233,32,112);n.put(Tt([[532,366,7,4],[532,366,7,51],[530,364,6,55],[525,359,5,57],[516,350,4,57],[514,348,3,54,.68],[514,348,3,8,.35]]),"resin",e,24,321),n.box("resin",e,24,321,12,517,350,8,3),n.put(Tt([[461,343,9,15],[461,343,9,53],[460,342,8,56],[458,340,7,57],[450,332,6,57],[447,329,6,56],[444,326,5,50,.62]]),"resin",4407096,0,320),n.put(Tt([[451,333,6,55],[446,328,5,55],[439,322,7,54],[411,310,25,38,.68],[407,307,27,36,.42]]),"resin",8486e3,0,320);let i=255;n.box("resin",e,i,321,30,50,348,30,2),n.box("steel",Pt,i,469,45,43,19,4,1),n.box("enamel",nn,i,469,47,39,15,1);for(let s=0;s<3;s++)n.box("resin",[12534834,14651937,4560029][s],i+9-s*6,469,48,4,10,1);for(let s=0;s<3;s++){let r=206+54*s,o=[.12,-.55,.7][s];n.turn("resin",6117711,i,r,44,[[16,0],[16,2],[15,4],[13,4],[11,2],[0,2]],wt),n.turn("resin",nn,i,r,46,[[10,0],[11,12],[9,14],[0,14]],wt);for(let a=0;a<16;a++){let l=Xt*a/16;n.box("resin",Pt,i+10.7*Math.sin(l),r+10.7*Math.cos(l),52,1.4,1.3,10,0,[0,0,-l])}n.box("resin",di,i+5*Math.sin(o),r+5*Math.cos(o),60,1.6,7,1,0,[0,0,-o]),n.mark(["V HOLD","BRIGHT","CONTR"][s],Pt,i,r-22,45.3,30,6)}return n.turn("rubber",nn,i,168,45,[[5,0],[5,4],[0,4]],wt,16),n.turn("pilot",13971220,i,168,49,[[3,0],[3,1],[0,2]],wt,16),fu(n,t,0,320,394,6315605,Pt,!0)}function wf(n,e,t,i){let r=({tv:Mf,portable:X6,desktop:q6}[e]??Mf)(n,t,i);return n.sockets=_f(n,e),r}function Tf(n,e,t){let o=[e,0,0],a=[e-Math.PI/2,0,0],l=(f,d,m,x,g,p,b=0,_="resin")=>n.box(_,p,f,t(d)+b+g/2,d,m,g,x,1,o),c=(f,d,m,x,g,p,b)=>n.mark(f,p,d,t(m)+b,m,x,g,a),u=(f,d,m,x,g,p="resin")=>n.turn(p,x,f,t(d)+g,d,[[0,0],[m,0],[m,.75],[0,.75]],o,24),h=175;l(h,292,133,128,2,1382683),l(h,282,129,100,3,3355704,2),l(h,281,118,81,1,7560005,5,"steel"),l(h,281,114,78,1.2,2105119,6),l(h,278,102,64,1,16046744,7.2),l(h,279,78,25,1,1382683,8.2),l(h,279,25,13,1,7159850,9.3);for(let f of[-1,1]){let d=h+f*24;u(d,279,12,7687985,9.3),u(d,279,9,13878946,10.2),u(d,279,5,1382683,11);for(let m=0;m<6;m++)u(d+6*Math.cos(m*Xt/6),279+6*Math.sin(m*Xt/6),1.45,2105377,11);for(let m of[250,305])u(h+f*46,m,1.7,1382683,8.3,"steel")}c("A     /     NIGHT   REGISTER            60",h,257,83,8,1382683,8.7);for(let f=0;f<4;f++)l(h,294+f*4,101,4,.45,[8333095,15493684,14329911,3372416][f],8.24);for(let f=0;f<6;f++){let d=122+21*f;l(d,344,19,19,6,f===1?9802113:f===5?11813671:4803146,2),c(["■","▶","◀◀","▶▶","Ⅱ","●"][f],d,344,9,7,f===1?1382683:16046744,8.35)}n.finish.tapeLed={emissive:16730890,emissiveIntensity:.1},l(228,323,11,4,2,11150347,5,"tapeLed"),c("DATA   /   LOAD",156,324,58,6,15389600,5.45);for(let f=0;f<34;f++)l(-134+f*6,232,3,15,1,1316116);c("M84    /    HOME  COMPUTER",-192,232,102,9,14914625,1.2)}var un=19.05,qo=26,Yo=300,mu=2631720,Y6=2368294,Ge=(n,e,t=1,i="mod",s=1)=>({code:n,legend:e,w:t,style:i,h:s}),gu=n=>Array.from(n,e=>Ge("Key"+e,e,1,"light")),xu=n=>Ge("F"+n,"F"+n,1,Math.floor((n-1)/4)%2?"mod":"light"),pi=(n,e,t=1)=>Ge("Numpad"+n,n+`
`+e,t,"light");function Z6(n,e){let t=[],i=[],s=-(n?21.9:22.8)*un/2,r=n?2.5:0,o=Yo+(e?20:0)-(n?1.94:1.35)*un,a=(f,d,m)=>{for(let x of m){if(typeof x=="number"){f+=x;continue}t.push({...x,row:d,x:s+(f+x.w/2)*un,z:o+(d+(x.h-1)/2)*un}),f+=x.w}},l=[];function c(f,d,m,x){i.push({x:s+(f+m/2)*un,z:o+(d+(x-1)/2)*un,w:m*un+4,d:x*un+4})}c(r,0,15,5);let u="!@#$%^&*()";a(r,0,[n?Ge("Escape","Esc",1,"accent"):Ge("Backquote","~\n`",1,"light"),...Array.from("1234567890",(f,d)=>Ge("Digit"+f,u[d]+`
`+f,1,"light")),Ge("Minus",`_
-`,1,"light"),Ge("Equal",`+
=`,1,"light"),Ge("Backspace","← Backspace",2)]),a(r,1,[Ge("Tab","Tab",1.5),...gu("QWERTYUIOP"),Ge("BracketLeft",`{
[`,1,"light"),Ge("BracketRight",`}
]`,1,"light"),Ge("Backslash",`|
\\`,1.5,"light")]),a(r,2,[n?Ge("ControlLeft","Ctrl",1.75):Ge("CapsLock","Caps Lock",1.75),...gu("ASDFGHJKL"),Ge("Semicolon",`:
;`,1,"light"),Ge("Quote",`"
'`,1,"light"),Ge("Enter","Enter ↵",2.25,n?"accent":"mod")]),a(r,3,[Ge("ShiftLeft","⇧ Shift",2.25),...gu("ZXCVBNM"),Ge("Comma",`<
,`,1,"light"),Ge("Period",`>
.`,1,"light"),Ge("Slash",`?
/`,1,"light"),Ge("ShiftRight","Shift ⇧",2.75)]),a(r,4,n?[1.5,Ge("AltLeft","Alt",1.75),Ge("Space","",8.5,"light"),Ge("CapsLock","Caps Lock",1.75)]:[Ge("ControlLeft","Ctrl",1.5),1.5,Ge("AltLeft","Alt",1.5),Ge("Space","",6,"light"),Ge("AltRight","Alt",1.5),1.5,Ge("ControlRight","Ctrl",1.5)]);for(let f of n?[0,13.5]:[1.5,12])l.push({x:s+(r+f+.75)*un,z:o+4*un});if(n){c(0,0,2,5);for(let f=0;f<5;f++)a(0,f,[xu(f*2+1),xu(f*2+2)])}else{c(0,-1.42,1,1),a(0,-1.42,[Ge("Escape","Esc",1,"accent")]);for(let m=0;m<3;m++){let x=2+m*4.5;c(x,-1.42,4,1),a(x,-1.42,Array.from({length:4},(g,p)=>xu(m*4+p+1)))}c(15.4,-1.42,3,1),a(15.4,-1.42,[Ge("PrintScreen",`Print
Scrn`),Ge("ScrollLock",`Scroll
Lock`),Ge("Pause","Pause")]),c(15.4,0,3,2),a(15.4,0,[Ge("Insert","Ins"),Ge("Home","Home"),Ge("PageUp",`Page
Up`)]),a(15.4,1,[Ge("Delete","Del"),Ge("End","End"),Ge("PageDown",`Page
Dn`)]),c(15.4+1,3,1,1),c(15.4,4,3,1),a(15.4+1,3,[Ge("ArrowUp","↑",1,"light")]),a(15.4,4,[Ge("ArrowLeft","←",1,"light"),Ge("ArrowDown","↓",1,"light"),Ge("ArrowRight","→",1,"light")])}let h=n?17.9:18.8;return c(h,0,4,5),a(h,0,[Ge("NumLock",`Num
Lock`),Ge("NumpadDivide","/"),Ge("NumpadMultiply","*"),Ge("NumpadSubtract","−")]),a(h,1,[pi(7,"Home"),pi(8,"↑"),pi(9,"PgUp"),Ge("NumpadAdd","+",1,"mod",2)]),a(h,2,[pi(4,"←"),pi(5,""),pi(6,"→")]),a(h,3,[pi(1,"End"),pi(2,"↓"),pi(3,"PgDn"),Ge("NumpadEnter","Enter",1,"mod",2)]),a(h,4,[pi(0,"Ins",2),Ge("NumpadDecimal",`.
Del`,1,"light")]),{keys:t,wells:i,plugs:l,rear:o}}function J6(n,e,t){let i=t%16*128+64,s=Math.floor(t/16)*128+64;if(n){n.save();let r=n.createRadialGradient(i-9,s-11,4,i,s,81);r.addColorStop(0,"#fffefa"),r.addColorStop(.74,"#f6f2e9"),r.addColorStop(1,"#cfc9bd"),n.fillStyle=r,n.fillRect(i-64,s-64,128,128);for(let a=0;a<410;a++){let l=(a*83+t*41)%127,c=Math.imul(a+1,3319+t*17)%1237*.103;n.fillStyle=a%3?"#3e2e1320":"#fff4d940",n.fillRect(i-64+l,s-64+c,1.35,1.35)}n.fillStyle="#222124",n.translate(i,s),n.scale(1/e.w,1/e.h),n.textAlign="center",n.textBaseline="middle";let o=e.legend.split(`
`);o.forEach((a,l)=>{let c=o.length===2?40:a.length===1?62:a.length===2?50:40;n.font="bold "+c+"px Arial, sans-serif",n.fillText(a,0,3+(l-(o.length-1)/2)*46,e.w*103)}),n.restore()}return(r,o,a)=>{let{position:l,uv:c}=r.attributes;for(let u=0;u<l.count;u++){let h=Ir.clamp(l.getX(u)/o,-.5,.5),f=Ir.clamp(l.getY(u)/a,-.5,.5);c.setXY(u,(i+h*122)/2048,1-(s-f*122)/1024)}}}function Ef(n,e,t){let i=e==="cassette",s=i||e==="F",r=i?.164:s?.115:.084,o=i?510:t?556:s?451:471,a=i?178:t?214:s?165:188,l=k=>qo+(Yo-k)*r,c=i?3750459:t?13289142:s?12038039:14539211,h={mod:s?11906718:12039337,light:s?15787982:15657696,accent:s?11781060:12108489},{keys:f,wells:d,plugs:m,rear:x}=Z6(s,t);if(i){f.splice(66),d.pop();for(let k of[...f,...d,...m])k.x-=30;Object.assign(h,{light:11710103,mod:9012601,accent:15561524})}let g=Tt([[o-14,a-14,8,0,.4],[o-5,a-5,9,4,.75],[o-3,a-3,9,7,.5],[o,a,10,9,.8],[o,a,10,qo-4],[o-3,a-3,9,qo-1],[o-9,a-9,8,qo],[o-14,a-14,6,qo]],6,!0),p=g.attributes.position;for(let k=0;k<p.count;k++)p.getZ(k)>10&&p.setZ(k,p.getZ(k)+p.getY(k)*r);g.computeVertexNormals(),n.put(g,"resin",c,0,0,Yo,fi);let b=Math.atan(r);for(let k of d){let q=k.w,I=k.d/Math.cos(b);n.box("rubber",mu,k.x,l(k.z),k.z,q,2.2,I,.8,[b,0,0]),k.d>=2*un&&n.put(Tt([[q+3,I+3,4,0],[q+2.5,I+2.5,3.5,1.8],[q+1,I+1,3,2.2],[q-1,I-1,2.5,2.2,.78],[q-2,I-2,2,1,.32]],3),"resin",c,k.x,l(k.z),k.z,[b-Math.PI/2,0,0])}for(let k of m)n.box("resin",c,k.x,l(k.z)+1.1,k.z,un*1.43,3.3,un,1,[b,0,0]);if(i)Tf(n,b,l);else{let k=t?193:s?163:-174,q=t?221:s?232:218;if(n.box("steel",7697776,k,l(q)+1,q,61,2,13,.8,[b,0,0]),n.mark("M A G I U S",16182740,k,l(q)+2.45,q,50,8,[b-Math.PI/2,0,0]),!s)for(let K=0;K<3;++K){let oe=155+K*24,ye=x-25;n.box(K===0?"pilot":"enamel",6629143,oe,l(ye)+1,ye,6,2,3.7,.6,[b,0,0]),n.mark(["NUM","CAPS","SCROLL"][K],4999489,oe,l(ye-7)+.4,ye-7,17,4.8,[b-Math.PI/2,0,0])}if(t)for(let K of[-249,249]){for(let oe=0;oe<7;oe++){let ye=266+oe*6;n.box("resin",8748914,K,l(ye),ye,27,1.2,2,.3,[b,0,0])}n.box("steel",9604737,K,l(402)+1.5,402,25,8,17,2),n.box("resin",mu,K,l(402)+.5,409,16,5,8,1)}let I=Yo+a/2-13;n.mark(s?"SERIES   F   /   83":"SERIES   M   /   101",5525058,o/2-(t?88:48),l(I)+.42,I,48,5.2,[b-Math.PI/2,0,0])}let _=[-85,18,Yo-a/2];n.turn("rubber",Y6,..._,[[8,-1],[8,2],[6.3,3],[6,9],[5,11],[4.4,16],[0,16]],fi,16);for(let k of[5,8,11])n.turn("rubber",mu,..._,[[5,k-1],[6.8,k],[5,k+1]],fi,12);let{ctx:v,map:T}=Kn(2048,1024,!0);n.finish.keycaps={roughness:.47,...T?{map:T}:{}};let A=new Map,w=new Map,R=0;f.forEach((k,q)=>{let I=un*k.w-1.5,K=un*k.h-1.5,oe=I-(s?4.6:3.7),ye=K-(s?3.5:2.9),W=Tt([[I-1,K-1,1.5,0,.24],[I,K,1.5,1.7,.55],[I-.3,K-.3,1.4,3,.73],[oe+1.6,ye+1.5,1.6,10.1,.88],[oe+.9,ye+.9,1.6,11.4],[oe,ye,1.5,11.9],[oe-1.5,ye-1.5,1,12.1]],2,!0,k.code==="Space"?0:3),me=W.attributes.position;for(let X=0;X<me.count;X++){let ne=me.getZ(X)/12,ue=k.code==="Space"?-.68*(me.getY(X)/(ye/2))**2:.78*(me.getX(X)/(oe/2))**2;me.setZ(X,me.getZ(X)+ne*ue)}W.computeVertexNormals(),J6(v,k,q)(W,oe,ye);let de=b+(2-k.row)*.039;n.put(W,"keycaps",new Xe(h[k.style]).multiplyScalar(.935+.062*(q*33%29/28)),k.x,l(k.z)+1.2,k.z,[de-Math.PI/2,0,0]),A.set(k.code,{first:R,count:me.count,held:new Set}),R+=me.count});let M=s?{ControlRight:"ControlLeft",AltRight:"AltLeft",ArrowLeft:"Numpad4",ArrowRight:"Numpad6",ArrowUp:"Numpad8",ArrowDown:"Numpad2",Delete:"NumpadDecimal",Insert:"Numpad0",Home:"Numpad7",End:"Numpad1",PageUp:"Numpad9",PageDown:"Numpad3"}:{},S=s?.0048:.00365,U,B;function J(k,q){for(let I=k.first;I<k.first+k.count;I++)U.setY(I,B[I]+q);U.needsUpdate=!0}function N(){let k=n.mesh.keycaps;k.userData.layout=e,k.userData.keys=Array.from(A.keys()),U=k.geometry.attributes.position,U.setUsage(k1),B=Float32Array.from({length:U.count},(q,I)=>U.getY(I))}function Z(k,q=!0){let I=A.get(M[k]||k);if(!I)return!1;let K=!!q,oe=I.held.size>0;return K?I.held.add(k):I.held.delete(k),oe===I.held.size>0||(J(I,K?-S:0),K?w.delete(I):w.set(I,0)),!0}function z(k){if(!(!Number.isFinite(k)||k<=0))for(let[q,I]of w){let K=I+k,oe=s?.16:.11;if(K>=oe)J(q,0),w.delete(q);else{let ye=K/oe;J(q,S*(s?.27:.18)*Math.sin(ye*Xt*1.6)*Math.exp(-4*ye)),w.set(q,K)}}}return{bind:N,keyDown:Z,update:z,jack:_}}var Zo=12884312,Bs=15187575,uc=8414276,yu=2434601,$6=8947332,Af=[0,0,-Math.PI/2];function Cf(n,e,t,i){n.turn("rubber",yu,e,0,t,[[0,0],[96,0],[99,2],[99,6],[95,10]],null,64),n.turn(i?"gold":"enamel",i?Zo:3158840,e,0,t,[[94,5],[101,7],[101,10],[98,13],[89,15],[88,17],[89,19],[85,23],[77,26],[57,30],[40,31],[0,31]],null,64),n.turn("gold",i?Bs:uc,e,0,t,[[88,16],[90,17],[90,18],[88,19]],null,64),n.tube("rubber",yu,3.2,[[e,7,t-91],[e-30,4,t-158],[e-131,3.3,t-204],[e-160,3.3,t-337],[e-118,3.3,-493],[e-143,4,-648]])}function K6(n,e,t,i){let s=new Uint8Array(8192);for(let u=0;u<32;u++)for(let h=0;h<64;h++){let f=Math.abs(h/31.5-1),d=Math.abs(u/15.5-1),m=4*(u*64+h),x=(1-.89*f**4)*(1-.78*d**6);s[m]=s[m+1]=s[m+2]=18+Math.round(237*x),s[m+3]=255}let r=new ji(s,64,32);r.magFilter=r.minFilter=Gt,r.needsUpdate=!0,n.finish.jade.emissiveMap=r;let o=44,a=[[-142,.015],[-142,.79],[-141.5,.86],[-140,.91],[-137,.95],[-132,.98],[-123,1],[-104,1.01],[0,1.015]];a.push(...a.slice(0,-1).reverse().map(([u,h])=>[-u,h]));let l=(u,h,f,d)=>{let m=d?.955:1;return[u*(d?.978:1),h*Math.cos(f)*70*m,h*Math.sin(f)*81*m]},c=1.94;for(let u of[!1,!0]){let h=[],f=[],d=[],m=[];a.forEach(([x,g],p)=>{for(let b=0;b<=o;++b){let _=(2*b/o-1)*c;if(h.push(...l(x,g,_,u)),m.push(.5+x/284,b/o),d.push((.6+.4*g)*(1-.38*(Math.abs(_)/c)**4)),b&&p){let v=p*(o+1)+b,T=v-o-1;u?f.push(T-1,v-1,v,T-1,v,T):f.push(T-1,T,v,T-1,v,v-1)}}}),n.put(cu(h,f,m,d),u?"bulb":"jade",u?15785915:297312,e,t,i)}for(let u of[-1,1]){let h=a.map(([d,m])=>l(d,m,u*c,!1)).map(([d,m,x])=>[e+d,t+m,i+x]);n.tube("jade",288068,3.2,h,44);let f=a.map(([d,m])=>l(d,m,u*c,!0)).map(([d,m,x])=>[e+d,t+m,i+x]);n.tube("bulb",16772308,1.8,f,44)}}function j6(n){Cf(n,-562,-5,!0),n.turn("gold",Zo,-562,0,-5,[[42,30],[43,33],[40,36],[28,38],[24,42],[21,48],[17,61],[16,63],[16,71],[12,72],[10,78],[10,252],[13,253],[14,256],[14,262],[18,268],[21,274],[22,283],[20,292],[13,299],[0,301]],null,44);for(let o of[61,71,253,261])n.turn("gold",Bs,-562,o,-5,[[12,-2],[17,-1],[17,1],[12,2]]);for(let o of[-1,1]){let a=[[0,281],[51,286],[110,307],[144,341],[156,383],[157,425]];n.tube("gold",Zo,6.5,a.map(([l,c])=>[-562+o*l,c,-5]),42,12),n.turn("gold",Zo,-562,425,-5,[[15,140],[16,143],[16,145],[11,147],[11,151],[14,153],[14,160],[11,164],[0,164]],[0,0,-o*Math.PI/2]),n.turn("gold",Bs,-562,425,-5,[[7,163],[7,171],[5,173],[0,173]],[0,0,-o*Math.PI/2],8)}K6(n,-562,425,-5),n.turn("bulb",16772304,-562,430,-5,[[0,-91],[14,-88],[22,-80],[25,-68],[25,68],[22,80],[14,88],[0,91]],Af),n.turn("gold",uc,-562,430,-5,[[22,87],[22,106],[16,109],[16,141]],Af);for(let o of[-1,1])for(let a of[142,149])n.turn("gold",Bs,-562,425,-5,[[11,a],[17,a+1],[16,a+3],[11,a+4]],[0,0,-o*Math.PI/2],40);let s=-461,r=37;n.tube("gold",uc,.74,[[s,445,r],[s,335,r],[s,263,r]],6,5);for(let o=0;o<29;o++)n.put(new As(1.86,6,4),"gold",Bs,s,408-o*5,r);return n.turn("gold",Bs,s,262,r,[[0,-20],[4,-18],[6,-12],[5,-4],[2,0],[2,6],[0,6]]),tn(-562,377,11)}function Q6(n){Cf(n,-599,-75,!1),n.box("rubber",yu,-591,31,-19,23,8,34,3),n.box("enamel",10763814,-591,36,-19,18,8,26,2,[-.18,0,0]),n.turn("steel",$6,-599,0,-75,[[27,30],[27,34],[18,39],[15,43],[15,87],[13,91],[10,92],[10,102]]);let i=tn(-510,496,34),s=new Dn([tn(-599,87,-75),tn(-619,243,-87),tn(-640,418,-59),tn(-606,505,-40),tn(-542,531,3),i]),r=new Zn(s,308,10,12),o=r.attributes.position;for(let u=0;u<=308;u+=2){let h=s.getPointAt(u/308);for(let f=u*13;f<u*13+13;f++){let d=tn().fromBufferAttribute(o,f).lerp(h,.145);o.setXYZ(f,d.x,d.y,d.z)}}r.computeVertexNormals(),n.put(r,"steel",5856094);let a=tn(-.52,.743,-.426).normalize(),l=new Ln().setFromUnitVectors(tn(0,1,0),a),c=(u,h,f)=>n.turn(u,h,i.x,i.y,i.z,f,l,64);c("gold",Zo,[[20,-8],[20,10],[17,15],[11,16],[8,9]]),c("enamel",4289641,[[92,-155],[93,-151],[91,-148],[87,-144],[86,-132],[78,-102],[68,-82],[56,-68],[39,-57],[36,-52],[36,-10],[32,-4],[22,-2],[13,-2]]);for(let u of[-51,-46,-11])c("gold",uc,[[35,u],[37,u-.5],[37,u+1.5],[35,u+2]]);for(let u=0;u<20;u++){let h=Xt*u/20,f=tn(35.9*Math.sin(h),-30,35.9*Math.cos(h)).applyQuaternion(l).add(i),d=l.clone().multiply(new Ln().setFromAxisAngle(tn(0,1,0),h));n.box("rubber",1515037,f.x,f.y,f.z,3.8,20,1.45,.64,d)}return c("enamel",2381648,[[86,-139],[89,-140],[90,-142],[89,-144],[87,-145]]),c("gold",Bs,[[88,-157],[93,-156],[94,-152],[92,-149],[87,-152]]),c("bulb",15261899,[[14,-49],[48,-71],[64,-84],[76,-111],[88,-155]]),c("bulb",16770753,[[0,-163],[14,-159],[27,-149],[32,-132],[32,-119],[28,-108],[18,-97],[15,-90],[15,-57]]),i.clone().addScaledVector(a,-183)}function Rf(n,e){let t=(e==="task"?Q6:j6)(n).multiplyScalar(.001);function i(s){let r=s===!0?1:Math.max(0,Number(s)||0);n.mesh.bulb.material.emissiveIntensity=1.8*r,n.mesh.jade&&(n.mesh.jade.material.emissiveIntensity=.49*r)}return{position:t,setLamp:i}}function If({device:n="tv",color:e,lamp:t="banker",keyboard:i="F",screenMaterial:s,staged:r=!1}={}){let o=new is,a=o.group;o.staged=r;let l=e??(n==="tv"?7824985:13420207),c=new Map;function u(w,R,M,S=0,U=0,B=1){let J=new st().makeTranslation(w,0,R).multiply(new st().makeRotationY(M)).multiply(new st().makeScale(B,B,B)).multiply(new st().makeTranslation(-S,0,-U));for(let[Z,z]of o.batches){for(let k=c.get(Z)||0;k<z.length;++k)z[k].applyMatrix4(J);c.set(Z,z.length)}let N=J.clone();return N.elements[12]/=1e3,N.elements[14]/=1e3,N}let h=wf(o,n,l,s??new ut({color:1649190,roughness:.13,metalness:.16})),f=r?u(-302,94,.435):new st;r&&h.applyMatrix4(f);let d=Ef(o,i,n==="portable"),m=r?u(248,313,-.105,0,300,n==="portable"?1:1.14):f,x=Rf(o,t);if(r){let w=t==="banker"?u(177,-154,-.16,-562,-5,.9):u(104,-108,.12,-599,-75,1.02);x.position.applyMatrix4(w)}bf(o,f,m,d.jack,n==="tv",i==="cassette"),o.bake(),d.bind();let g=[],p=h.quaternion.clone();for(let w of["size","font","phosphor"]){let R=o.mesh[w];if(!R)continue;let M=new O(...Vi[w].center).multiplyScalar(.001).applyMatrix4(f);R.geometry.translate(-M.x,-M.y,-M.z),R.geometry.applyQuaternion(p.clone().invert()),R.position.copy(M),g.push({id:w,obj:R})}function b(w){for(let{id:R,obj:M}of g)M.quaternion.copy(p),M.rotateZ(nh(R,w[R]))}x.setLamp(!0);let _=Object.values(o.mesh).concat(h),v=new Set(_.map(w=>w.geometry));for(let{material:w}of _)if(w!==s){v.add(w);for(let R of Object.values(w))R?.isTexture&&v.add(R)}let T=!1;function A(){if(!T){T=!0;for(let w of v)w.dispose();v.clear(),a.removeFromParent(),a.remove(..._)}}return{group:a,screen:h,receiver:f,board:m,tune:b,transport(w){o.mesh.tapeLed&&(o.mesh.tapeLed.material.emissiveIntensity=w?6:.06)},lampPoint:x.position,keyDown:d.keyDown,update:d.update,setLamp:x.setLamp,dispose:A}}var Pf=["M108 194 H357 L349 386 C316 383 280 371 248 350 C214 329 188 300 169 242 L128 231 C116 228 108 218 108 204 Z M204 223 C224 221 259 222 300 226 L235 254 C216 262 204 253 203 241 C202 232 207 227 218 225 Z M236 274 L310 246 L259 311 C249 324 233 322 227 310 C222 299 225 287 236 274 Z M283 292 L330 251 L307 343 C303 359 289 363 279 355 C270 348 270 335 276 321 Z","M383 194 H632 V204 C632 218 624 228 612 231 L571 242 C552 300 526 329 492 350 C460 371 424 383 391 386 Z M536 223 C516 221 481 222 440 226 L505 254 C524 262 536 253 537 241 C538 232 533 227 522 225 Z M504 274 L430 246 L481 311 C491 324 507 322 513 310 C518 299 515 287 504 274 Z M457 292 L410 251 L433 343 C437 359 451 363 461 355 C470 348 470 335 464 321 Z","M366 60 L374 60 L388 390 H352 Z","M352 390 H388 L399 571 L370 594 L341 571 Z","M354 594 H386 L385 617 H355 Z","M334 617 H406 V631 H334 Z","M320 631 H420 V644 H320 Z","M351 398 L359 398 L357 553 L348 553 Z","M363 398 L369 398 L369 553 L361 553 Z","M371 398 L377 398 L379 553 L371 553 Z","M381 398 L389 398 L392 553 L383 553 Z","M366 60 L370 45 L374 60 Z"],Lf=["M17.697 6.15H29.447Q35.797 6.15 37.756 9.4Q38.824 11.2 39.938 19.6L44.046 50.85L62.309 17.15Q65.584 11.15 70.019 8.4Q73.747 6.15 79.797 6.15H89.397L74.89 74.4H61.24L72.633 20.8L43.54 74.4H33.79L28.095 21.45L16.84 74.4H3.19ZM126.199 56.45H108.599L106.807 48.65L92.884 74.4H77.734L115.491 6.15H122.441Q126.341 6.15 130.266 8.15Q134.698 10.35 135.816 18.5L143.734 74.4H128.434ZM107.779 46.9H125.029L123.939 38.15L121.856 20.9ZM209.891 16.0H186.441Q179.541 16.0 178.296 16.45Q175.715 17.3 173.626 19.6Q170.311 23.2 169.259 28.15L164.434 50.85Q163.169 56.8 163.978 60.05Q164.327 61.7 165.651 63.0Q167.765 65.05 170.765 65.05H177.765Q181.915 65.05 184.579 62.4Q186.604 60.4 187.167 57.75L189.473 46.9H176.673L175.003 37.35H205.153L200.254 60.4Q198.373 69.25 191.206 72.15Q185.185 74.6 177.285 74.6H168.285Q152.585 74.6 150.107 66.5Q148.562 61.3 150.369 52.8L155.343 29.4Q158.457 14.75 167.044 9.4Q171.721 6.45 179.321 6.45H202.121Q209.621 6.45 209.891 16.0ZM215.893 74.3H202.243L216.697 6.3H230.347ZM234.262 6.2H247.912L237.731 54.1Q236.509 59.85 238.28 62.1Q240.073 64.25 243.117 64.75Q243.985 64.9 247.185 64.9H249.585Q254.485 64.9 256.919 63.8Q259.745 62.5 261.12 60.5Q262.77 58.15 263.631 54.1L273.791 6.3H287.441L276.898 55.9Q274.411 67.6 264.765 72.05Q261.768 73.45 258.587 73.95Q255.405 74.45 249.555 74.45H243.155Q235.605 74.45 232.547 73.55Q227.065 72.05 224.797 67.9Q222.168 63.1 223.698 55.9ZM277.011 64.75H303.361Q310.711 64.75 312.961 62.4Q314.611 60.75 315.919 54.6Q317.725 46.1 316.755 44.55Q315.931 43.25 312.281 43.25H297.531Q287.731 43.25 285.281 39.25Q283.018 35.55 284.882 27.25Q285.719 23.55 285.931 22.55Q287.121 16.95 289.138 14.05Q292.601 9.05 297.691 7.45Q301.806 6.2 309.006 6.2H328.156Q335.656 6.2 335.927 15.75H308.827Q303.627 15.75 301.559 17.95Q300.079 19.5 298.9 25.05Q297.933 29.6 298.389 31.45Q298.961 33.7 304.411 33.7H320.311Q331.161 33.7 331.539 41.8Q331.702 44.8 329.895 53.3Q327.992 62.25 326.669 64.95Q324.359 69.7 318.006 72.3Q313.231 74.3 304.331 74.3H284.781Q277.281 74.3 277.011 64.75Z","M107.097 85.15H120.747L108.27 143.85H140.17L138.14 153.4H106.24Q100.49 153.4 98.421 152.55Q93.217 150.45 95.034 141.9ZM157.055 153.3H143.405L157.859 85.3H171.509ZM161.528 153.4 176.035 85.15H187.835Q192.435 85.15 193.851 86.25Q195.654 87.65 196.806 93.05L205.703 134.7L216.235 85.15H229.185L214.678 153.4L201.649 153.3Q198.949 153.3 197.314 151.35Q195.886 149.6 194.478 143.05L185.52 101.45L174.478 153.4ZM240.417 111.55H250.767L270.897 85.3H285.797L260.511 118.4L271.311 153.45H256.661L247.738 121.1H238.388L231.511 153.45H217.861L232.347 85.3H245.997Z"];function Df(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function hc(n,e=!1){let t="#fff6db",i="#093e3d",s="#997043";n.fillStyle=t,n.fillRect(0,0,1536,512);for(let[r,o,a]of[[22,7,i],[35,3,s],[459,3,s],[468,9,i]])n.fillStyle=a,n.fillRect(0,r,1536,o);if(n.save(),e===!0){n.restore();return}n.translate(768,48),n.scale(.38,.38),n.translate(-370,0),n.lineWidth=3,n.lineJoin="round",n.strokeStyle=i,Pf.forEach((r,o)=>{let a=new Path2D(r);n.fillStyle=o>=7&&o<11?t:i,n.fill(a,"evenodd"),o<7&&n.stroke(a)}),n.restore(),n.save(),n.translate(768-341.927/2,296),Lf.forEach((r,o)=>{n.fillStyle=o?"#196958":i,n.fill(new Path2D(r))}),n.restore()}function fc(n){let e=Df(108);n.fillStyle="#713a21",n.fillRect(0,0,512,96);for(let t=0;t<360;t++){let i=e()*110-7;n.strokeStyle=e()<.5?"#1b090733":"#ffc68d29",n.lineWidth=.4+e()*1.5,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,i+4*Math.sin(.012*s+i*.065)+.4*Math.cos(s*.1+i));n.stroke()}}function Uf(n,e){let t=n.getContext("2d"),{width:i,height:s}=n,r=e===1,o=Df(613+e),a=s*.61,l=i*(r?.36:.63),c=s*(r?.39:.26);function u(f,d,m){let x=t.createLinearGradient(0,f,0,d);m.forEach((g,p)=>x.addColorStop(p/(m.length-1),g)),t.fillStyle=x,t.fillRect(0,f,i,d-f)}function h(f,d){t.fillStyle=f,t.beginPath();for(let[m,x]of d)t.lineTo(m,x);t.closePath(),t.fill()}if(t.save(),u(0,s,r?["#5b4264","#ed8670","#ffe69a","#f28b62"]:["#142040","#317997","#e4e6bb","#426b80"]),!r){t.fillStyle="#fff2ca";for(let f=0;f<80;f++)t.fillRect(o()*i,o()*s*.41,2,2)}t.beginPath(),t.arc(l,c,r?64:44,0,Math.PI*2),t.fillStyle=r?"#ffe9aa":"#fff6d8",t.fill();for(let f=0;f<27;f++)t.fillStyle=r?"#ffe3ba38":"#e5faff22",t.fillRect(o()*i-80,o()*s*.45,o()*220+20,1+o()*7);for(let f=0;f<3;f++){let d=[[0,a+1]];for(let m=0;m<i+83;m+=82)d.push([m,a-(1-f*.29)*(o()*.15+.057)*s]);d.push([i,a+1]),h((r?["#bb6968","#834768","#553458"]:["#6597a3","#3b637e","#274258"])[f],d)}u(a,s,r?["#ffc088","#80445f"]:["#8dced1","#1d395f"]);for(let f=0;f<390;f++){let d=o()*i,m=o()*(s-a);t.fillStyle=Math.abs(d-l)<14+o()*57?"#fff5c3c4":"#241f501f",t.fillRect(d-16,a+m,o()*48+4,o()*3+1)}if(r){h("#302138",[[0,s],[0,397],[289,412],[475,355],[i,322],[i,s]]);for(let f=0;f<3;f++){let d=71+226*f,m=282-67*f;t.fillStyle="#302138",t.fillRect(d-5,m,10,s-m),t.fillRect(d-34,m+12,68,6);for(let x of[-23,23])t.beginPath(),t.strokeStyle="#302138",t.lineWidth=2.8,t.moveTo(d+x,m+10),t.quadraticCurveTo(d+x+119,m+48,d+x+226,m-57),t.stroke()}}else{h("#142b3a",[[0,s],[0,375],[113,419],[261,500],[i,611],[i,s]]),h("#224459",[[i,366],[425,374],[373,414],[i,438]]),h("#ffe5ae",[[424,380],[432,280],[450,280],[459,381]]),t.fillStyle="#b04a34",t.fillRect(429,317,24,21),t.fillStyle="#162d40",t.fillRect(421,256,40,30),t.fillStyle="#fff4af",t.fillRect(427,258,28,21),h("#162d40",[[416,256],[441,233],[466,256]]);for(let f=0;f<21;f++){let d=o()*250,m=400+d*.49,x=40+o()*(252-d*.8);for(let g=0;g<4;g++){let p=m-g*x*.2,b=x*(.22-g*.035);h("#142b3a",[[d-b,p],[d,p-x*.52],[d+b,p]])}}}t.restore()}var e4={index:"Choose the left or right frame, or the mug.",type:"Choose a PNG, JPEG or WebP photograph.",size:"Choose a non-empty image of at most 8 MiB.",decode:"This image could not be opened. Try a different photograph.",storage:"Local photo storage is unavailable. The previous print is unchanged.",disposed:"The desk is closed."},Qn=n=>Object.assign(new Error(e4[n]),{code:n}),Nf=new Map([["image/png",[137,80,78,71,13,10,26,10]],["image/jpeg",[255,216,255]],["image/webp",[82,73,70,70,null,null,null,null,87,69,66,80]]]);async function t4(n,{width:e,height:t}){if(!(n instanceof Blob)||!Nf.has(n.type))throw Qn("type");if(!n.size||n.size>8*1024*1024)throw Qn("size");let i=await n.slice(0,12).arrayBuffer().catch(()=>{throw Qn("decode")}),s=new Uint8Array(i);if(!Nf.get(n.type).every((o,a)=>o===null||s[a]===o))throw Qn("type");let r;try{r=await createImageBitmap(n,{imageOrientation:"from-image"});let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),l=Math.min(r.width/e,r.height/t),c=e*l,u=t*l;if(a.fillStyle="#fff6db",a.fillRect(0,0,e,t),a.imageSmoothingQuality="high",e===1536){hc(a,!0);let h=Math.min(440/r.width,392/r.height),f=r.width*h,d=r.height*h;a.drawImage(r,0,0,r.width,r.height,(e-f)/2,250-d/2,f,d)}else a.drawImage(r,(r.width-c)/2,(r.height-u)/2,c,u,0,0,e,t);return a.getImageData(0,0,e,t).data}catch{throw Qn("decode")}finally{r?.close()}}function n4(){return new Promise((n,e)=>{let t=indexedDB.open("magius-nightdesk-album",1);t.onupgradeneeded=()=>t.result.createObjectStore("prints");let i=!1;t.onerror=t.onblocked=()=>{i=!0,e(Qn("storage"))},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>s.close(),i?s.close():n(s)}}).catch(()=>null)}function Ff(n,e){let t=n4(),i=new Set,s=!1;function r(){if(s)throw Qn("disposed")}async function o(h,f){let d=await t;if(r(),!d)throw Qn("storage");try{return await new Promise((m,x)=>{let g=d.transaction("prints",f===void 0?"readonly":"readwrite");i.add(g);let p=g.objectStore("prints");g.onabort=()=>{i.delete(g),x(Qn("storage"))};let b=f===void 0?p.get(h):f===null?p.delete(h):p.put(f,h);g.oncomplete=()=>{i.delete(g),m(b.result)}})}catch{throw r(),Qn("storage")}}function a(h,f){r();let d=n[h],m=d.image;if(f===null)e(m,h);else{if(!(f instanceof Uint8ClampedArray)||f.length!==4*m.width*m.height)return;let x=m.getContext("2d"),g=x.createImageData(m.width,m.height);g.data.set(f),x.putImageData(g,0,0)}d.needsUpdate=!0}let l=n.map((h,f)=>o(f).then(d=>a(f,d)).catch(()=>{}));async function c(h,f){if(r(),!Number.isInteger(h)||h<0||h>=n.length)throw Qn("index");let d=l[h].then(async()=>{r();let m=f===null?null:await t4(f,n[h].image);await o(h,m),a(h,m)});return l[h]=d.catch(()=>{}),d}function u(){s=!0;for(let h of i)try{h.abort()}catch{}i.clear(),t.then(h=>h?.close())}return{setPhoto:c,dispose:u}}function vu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),i);let s=new qn(i);return s.colorSpace=Ft,s.anisotropy=4,s}function Fi(n,e,t,i,s=0,r=0,o=0){let a=new $e(t,i);return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function Of(n){return new Yn(n.map(([e,t])=>new Te(e,t)),80,-Math.PI)}function i4(n){let e=new jt;e.name="MAGIUS LINK / Porcelain",e.position.set(.232,0,.013),e.rotation.y=-.14,n.add(e);let t=[[0,.002],[.037,.002],[.039,1e-4],[.043,1e-4],[.045,.004],[.051,.007],[.054,.012],[.055,.018],[.058,.112],[.058,.12],[.057,.122],[.055,.123],[.053,.122],[.052,.12],[.051,.018],[.048,.013],[.043,.011],[0,.011]],i=Of(t),{uv:s}=i.attributes;for(let l=0;l<s.count;l++){let c=l%t.length;s.setXY(l,s.getX(l),c>11?1:t[c][1]/.123)}let r={roughness:.23,metalness:0},o=vu(1536,512,hc);Fi(e,"Winged lance / MAGIUS LINK",i,new ut({...r,map:o}));let a=new Dn([[-.053,.095],[-.073,.098],[-.088,.09],[-.091,.073],[-.085,.056],[-.071,.039],[-.052,.032]].map(([l,c])=>new O(l,c,0)));return Fi(e,"Loop handle",new Zn(a,36,.0065,12,!1),new ut({...r,color:16774875})),Fi(e,"Gilt lip",new Lo(.055,.00105,8,80),new ut({color:15185503,metalness:.83,roughness:.24}),0,.1227).rotation.x=Math.PI/2,Fi(e,"Amber tea",Of([[.052,.117],[.051,.116],[.049,.1155],[0,.1155]]),new Tr({color:8204555,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:5249797,emissiveIntensity:.27})),o}function kf(n,e,t){let i=[],s=[],r=[];for(let a=0;a<4;a++)for(let l=0;l<t.length;l++){let[c,u]=t[l],h=n/2-c,f=e/2-c,d=[[-h,-f],[h,-f],[h,f],[-h,f]],m=i.length/3,x=l/(t.length-1);i.push(...d[a],u,...d[(a+1)%4],u),s.push(0,x,1,x),l&&r.push(m-2,m-1,m+1,m-2,m+1,m)}let o=new xt;return o.setAttribute("position",new nt(i,3)),o.setAttribute("uv",new nt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function s4(n,e,t,i){let s=new jt,r=new jt,[o,a]=e?[640,480]:[512,640],l=o/4e3,c=a/4e3,u=l+.038,h=c+.038;s.name=e?"Right / Copper":"Left / Walnut",e?s.position.set(.62,0,-.142):s.position.set(.412,0,-.076),s.rotation.y=e?-.5:-.24,n.add(s),Fi(s,"Plinth",new Fn(u*.86,.01,.052,2,.003),t,0,.005),r.rotation.x=-.14,r.position.set(0,.008+h/2*Math.cos(.14),-h/2*Math.sin(.14)),s.add(r),Fi(r,"Mitred rails",kf(u,h,[[0,-.009],[0,.006],[.001,.009],[.003,.01],[.008,.01],[.011,.007],[.012,.005],[.012,0]]),e?i:t),Fi(r,"Inlay",kf(u,h,[[.004,.0099],[.005,.0108],[.006,.0108],[.007,.0099]]),e?t:i).castShadow=!1,Fi(r,"Ivory mount",new Ct(u-.018,h-.018,.011),new ut({color:15390383,roughness:.91}),0,0,-.0035);let d=vu(o,a,(x,g)=>Uf(g,e)),m=Fi(r,"Print",new It(l,c),new Tr({map:d,roughness:.72,clearcoat:.3,clearcoatRoughness:.19,emissive:16777215,emissiveMap:d,emissiveIntensity:.18}),0,0,.0026);return m.userData.photoIndex=e,m.castShadow=!1,d}function Bf(n){let e=new jt;e.name="Desk keepsakes";let t=i4(e),i=vu(512,96,fc),s=new ut({map:i,bumpMap:i,bumpScale:35e-5,roughness:.4}),r=new ut({color:15113569,metalness:.71,roughness:.33}),o=[0,1].map(u=>s4(e,u,s,r));o.push(t);let a=o.map(({image:u})=>u.getContext("2d").getImageData(0,0,u.width,u.height)),l=Ff(o,(u,h)=>u.getContext("2d").putImageData(a[h],0,0));n.add(e);function c(){l.dispose(),e.removeFromParent();let u=new Set;e.traverse(h=>{h.isMesh&&(u.add(h.geometry),u.add(h.material),h.material.map&&u.add(h.material.map))});for(let h of u)h.dispose();e.clear()}return{setPhoto:l.setPhoto,prints:o,dispose:c}}function zf(){let n=document.createElement("canvas");n.width=320,n.height=240;let e=n.getContext("2d");function t(l,c,u,h,f){e.fillStyle=l,e.fillRect(c,u,h,f)}let i="#07101c",s="#47d5d3",r="#ff9254",o="#ffe8a6",a=["#142042","#203568","#3f5b88","#93778d","#dd7665","#ff9953","#ffc66d"];t(i,0,0,320,240);for(let l=0;l<110;l++)t(a[Math.floor(l/16)],16,24+l,288,1);for(let l=0;l<83;l++)t(l%2?o:s,17+l*947%282,25+l*733%51,1,1);for(let l=-31;l<=31;l++){let c=Math.round(Math.sqrt(961-l*l));(l<0||l%4)&&t(o,203-c,86+l,2*c,1)}for(let l=16;l<304;l++){let c=Math.floor(110+7*Math.sin(l*.076)+9*Math.cos(l*.033));t("#38405b",l,c,1,147-c);let u=12+Math.floor(l/9)*131%27;if(t("#0c1e34",l,147-u,1,u),l%6<2)for(let h=2;h<u-4;h+=6)l*h%11>5&&t(r,l,146-h,1,2)}for(let l=0;l<4;l++){let c=38+72*l,u=80+l*7;t(i,c,u,3,155-u),t(i,c-9,u+7,21,3);for(let h=0;h<2;h++)for(let f=0;f<72&&l<3;f++)t(i,c+f,Math.round(u+7+4*h+7*f/72+11*Math.sin(f/72*Math.PI)),1,1)}t(i,16,146,288,73);for(let l=0;l<43;l++){let c=Math.round(Math.max(0,21-Math.abs(l-21)));t(s,l+59,114-c,1,12+c),t(i,l+59,115-c,1,11+c)}t(s,63,118,36,22),t(i,65,120,32,20),t(r,69,123,24,16);for(let l=71;l<=88;l+=8)t(i,l,126,4,9);return e.fillStyle=o,e.font="900 30px monospace",e.fillText("N I G H T D E S K",31,176,258),t(s,32,185,256,1),n}function Vf(n,e,t,i,s,r){let o=t/56;n.save(),n.imageSmoothingEnabled=!1,n.fillStyle="#050910",n.fillRect(0,0,1280,960);let a=r?0:Math.min(1,o*5);for(let c=0;c<960;c+=24)n.fillStyle=(Math.floor(c/24)+(r?0:t>>2))%2?"#ee622d":"#ffd584",n.fillRect(0,c,1280,24);n.fillStyle="#050810",n.fillRect(64,58,1152,844);let l=r?190:Math.min(190,Math.max(0,Math.floor((o-.1)*338)));l>0&&n.drawImage(e,16,16,288,l,64,64,1152,l*4),n.font="44px "+s,n.fillStyle="#8cfff6",n.fillText("M-84  /  "+i.boot,128,834,753),n.fillText(Math.floor(100*o)+"%",1012,834),n.fillStyle="#ffe9b5",n.fillRect(128,852,1024*o,9),a<1&&!r&&(n.fillStyle="#ffe2ad",n.fillRect(0,460,1280,7)),n.restore()}function Hf(n,e=0){let t=Math.floor(n/4.65),i=n-t*4.65,s=l=>Math.abs(Math.sin(91.317*t+e+l)*7452.418)%1,r=i-.08-.54*s(1),o=1.43+.62*s(2);if(r<0)return-1;if(r<=o){let l=r/o;return 1-l-.033*Math.sin(l*6.283185)*Math.sin(e+t*9.33)}let a=(r-o-.18)/.86;return s(3)>.58&&a>=0&&a<1?a:-1}var r4=`
 varying vec2 v;
 void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,o4=`
 varying vec2 v;
 uniform sampler2D face,previous;
 uniform float power,time,steady,scan,sync,fringe,grain;
 uniform float lock,pulse,warm,sweep,decay,fieldIndex;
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
   vec2 q=v;
   float row=floor(576.*q.y);
   vec2 salt=vec2(hash(vec2(field,3.)),hash(vec2(field,13.)))*871.;
   float jitter=hash(vec2(row,field))-.5;
   // Normal reading: lock the centre/luminance sample to the source texel.
   // Line noise and colour timing do not move the text plane. Whole-frame
   // sync loss belongs only to the start sequence or an explicit story cue.
   float drift=clamp(sync*6.2,0.,1.)*(1.-steady);
   float d=abs(v.y-sweep);
   float comb=drift*(1.-smoothstep(.001,.006,d));
   float line=drift*(1.-smoothstep(.0003,.0018,d));
   float start=step(0.,lock)*(1.-smoothstep(.0,.56,lock))*(1.-steady);
   if(drift>0.&&(start>0.||broken>0.)){
    q.y+=drift*(.083*start*sin(t*41.)+broken*.125*(hash(vec2(field,92.))-.5));
    q.x+=drift*broken*(.042*jitter+.014*sin(v.y*32.+t*21.));
    if(lock>=0.)q.y=fract(q.y);
   }
   float inputStrip=step(.055,q.y)*(1.-step(.165,q.y))*float(lock<0.);
   float hot=warm*(1.-inputStrip)*float(lock<0.);
   // Horizontal colour crawl is confined to the travelling band.
   // The quarter-texel offset is a local calibration, not a Unity unit.
   float phase=.25*jitter/float(textureSize(face,0).x);
   float localShift=comb*(.0035+phase)+line*.0046;
   vec2 dx=vec2(fringe*(.0034+.0022*dot(q-.5,q-.5)+.0012*inputStrip+localShift+.012*broken),0.);
   vec3 center=texture2D(face,q).rgb;
   vec3 l=texture2D(face,q-dx).rgb, r=texture2D(face,q+dx).rgb;
   vec3 trail=texture2D(face,q-2.1*dx).rgb;
   float y=lum(center);
   vec2 bandwidth=mix(iq(center),.49*iq(l)+.2*iq(trail)+.31*iq(r),.67*fringe);
   vec3 col=max(vec3(0.),decode(y,bandwidth));
   vec3 sides=vec3(max(0.,lum(l)-y),max(0.,lum(r)-y),max(0.,lum(trail)-y));
   float strength=fringe*(1.01+.38*comb);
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
   float slit=.5+.5*cos(1445.13*q.y);
   float raster=1.-.37*scan*slit*(.30+.70*smoothstep(.05,.65,y));
   vec2 cell=floor(q*576.);
   vec2 k=cell+salt;
   float a=hash(k)-.5,b=hash(k-vec2(1.,0.))-.5;
   float dots=hash(gl_FragCoord.xy+salt.yx)-.5;
   float chroma=hash(cell+salt.yx)-.5;
   float neighbor=hash(k-vec2(0.,1.))-.5;
   float speckle=.622*a+.151*b+.201*neighbor+.32*dots+.046*jitter;
   float black=1.-smoothstep(.07,.91,y);
   float transmission=grain*(.300+1.09*broken+.35*comb);
   vec3 floorLight=mix(vec3(.070,.068,.067),vec3(.046,.097,.078),warm);
   vec3 rgb=col*raster*(1.-.035*comb-.056*line);
   rgb+=floorLight*black*min(1.,grain*5.);
   rgb+=transmission*(.52+.48*black)*(speckle*mix(vec3(1.),vec3(.787,1.,1.05),warm)+chroma*vec3(.036,-.022,.035));
   // Outside this narrow envelope the only moving input is noise.
   float seams=hash(vec2(cell.x,floor(t*18.)))-.5;
   rgb+=comb*seams*vec3(.118,.12,.124)+line*(.038*a+.016)+grain*.086*broken;
   rgb+=vec3(.010,.017,.019)*comb*sin(795.*v.x+t*5.);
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
 }`;function Gf(n){let e=[0,1].map(()=>new ln(1280,960,{depthBuffer:!1,stencilBuffer:!1}));Object.assign(n,{fieldIndex:{value:0},previous:{value:null},decay:{value:0},raster:{value:null},touch:{value:0}});let t=new Rt({uniforms:n,vertexShader:r4,fragmentShader:o4,depthTest:!1,depthWrite:!1}),i=new $e(new It(2,2),t);i.frustumCulled=!1;let s=new Li(-1,1,1,-1,0,1),r=0,o=0,a=-1/0,l=-1/0;function c(u,h){let f=u.getRenderTarget();n.previous.value=e[1-r].texture,n.fieldIndex.value=o++%16384,n.decay.value=n.steady.value||!n.fringe.value?0:Math.exp(-Math.max(0,h-a)/67),n.touch.value=Math.exp(-Math.max(0,h-l)/145),u.setRenderTarget(e[r]),u.render(i,s),u.setRenderTarget(f),n.raster.value=e[r].texture,a=h,r=1-r}return{draw:c,hit(){l=performance.now()},dispose(){e.forEach(u=>u.dispose()),i.geometry.dispose(),t.dispose()}}}function a4(n,e){let t=[],i=0;for(let[s,r]of n.entries()){for(let o of Array.from(r))t.push({glyph:o,i:s,at:i}),i+=e*(/[，。？！：、；….,?!:;]/u.test(o)?3.1:/[\x00-\x7f]/.test(o)?.6:1);i+=e*1.35}return t}function Wf(){let n=document.createElement("canvas");n.width=1280,n.height=960;let e=n.getContext("2d"),t=zf(),i=new qn(n);i.minFilter=Gt,i.generateMipmaps=!1;let s=Math.random()*200,r={sweep:{value:-1},warm:{value:0},face:{value:i},time:{value:0},pulse:{value:0},steady:{value:0},day:{value:0},power:{value:1},lock:{value:-1},lamp:{value:0},sky:{value:new Xe},lampPos:{value:new O}};for(let w of["scan","curve","sync","fringe","bloom","grain","shade"])r[w]={value:0};let o=Gf(r),a=new Rt({uniforms:r,vertexShader:`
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
  }`}),l,c=0,u="",h,f,d=-1,m="",x,g=0,p=-1,b=!1;function _(w){let R=[];for(let M of w.split(`
`)){let S="",U=/^[。、，？！：；…」』）.,!?:;]/u;for(let B of M.match(/[A-Za-z0-9’'-]+\s?|./gu)||[])for(S&&e.measureText(S+B).width>1090&&!U.test(B)&&(R.push(S),S=""),S+=B;e.measureText(S).width>1140&&!U.test(B);){let J=Array.from(S),N=J.length-1;for(;N>1&&e.measureText(J.slice(0,N).join("")).width>1100;)N--;R.push(J.slice(0,N).join("")),S=J.slice(N).join("")}R.push(S)}return R}function v(w){w.reply!==l&&(l=w.reply,c=performance.now(),u=""),f=w,r.warm.value=+(w.phosphor==="amber");let{size:R=60,lang:M,text:S,page:U=0}=f,B=(M==="ja"?"MagiJP":"MagiCN")+', Consolas, "Microsoft YaHei", "Yu Gothic", monospace';h={pixel:B,sans:'"Microsoft YaHei", "Yu Gothic", sans-serif',serif:'SimSun, "Yu Mincho", serif',mono:'Consolas, "NSimSun", monospace'}[w.font]||B;let J=JSON.stringify([w.node,w.turn,w.title,S,U,M,R,h,w.rate,document.fonts.status]);if(J!==m){e.font=R+"px "+h;let N=_(S),Z=Math.round(R*1.32),z=Math.max(1,Math.floor(564/Z)),k=w.follow?Math.ceil(N.length/z)-1:U,q=N.slice(k*z,k*z+z);x={activePage:k,rows:q,lead:Z,pages:Math.ceil(N.length/z),events:a4(q,w.rate)},g=performance.now(),b=!!w.live||!w.rate||!!r.steady.value||!!w.command,m=J}return(w.command||w.reply)&&(b=!0),p=-1,d<0&&T(performance.now()),x.pages}function T(w){if(d>=0||!x)return;let{title:R,command:M,info:S,phosphor:U,page:B=0,size:J}=f,{events:N,pages:Z,rows:z,lead:k,activePage:q}=x,I=w-g,K=N.length;if(!b&&!r.steady.value)for(;K>0&&N[K-1].at>I;)K--;K===N.length&&(b=!0);let oe=f.reply,ye=oe?Array.from(oe.body).slice(0,r.steady.value||!f.rate?1/0:Math.floor((w-c)/Math.min(34,f.rate))+1).join(""):"",W=!!M||r.steady.value||Math.floor(w/535)%2===0,me=ye+"|"+!!W;if(K===p&&u===me)return;u=me,p=K;let de=z.map(()=>""),[X,ne]=bi[U]||bi.green;for(let _e=0;_e<K;_e++){let Ie=N[_e];de[Ie.i]+=Ie.glyph}e.shadowBlur=0,e.fillStyle=ne,e.fillRect(0,0,1280,960),e.fillStyle=X,e.fillRect(77,68,1126,67),e.fillStyle="#0d0a0a",e.font="46px "+h,e.fillText("▸ "+R,98,117,850),e.fillText(String(q+1).padStart(2,"0")+" / "+String(Z).padStart(2,"0"),985,117,205),e.fillStyle=X,e.font=J+"px "+h,e.shadowColor=X,e.shadowBlur=6*r.bloom.value;let ue=oe?Math.max(0,156+J+Math.max(0,z.length-1)*k-582):0;e.save(),e.beginPath(),e.rect(72,142,1136,565),e.clip(),de.forEach((_e,Ie)=>e.fillText(_e,84,156+J+Ie*k-ue,1124)),e.restore(),oe&&(e.fillStyle="#ecf5ff",e.font="44px "+h,e.fillText("> "+oe.echo,85,649,1100),e.fillStyle=X,e.font="50px "+h,e.fillText(ye,85,722,1100)),e.font="39px "+h,(!oe||f.tips)&&e.fillText(S,86,776,1090),e.shadowBlur=0,e.fillStyle="#31383b",e.fillRect(79,801,1122,98),e.fillStyle=X,e.fillRect(79,797,1122,5),e.fillRect(79,898,1122,4),e.fillStyle="#f1fbff",e.shadowColor="#86cfff",e.shadowBlur=6*r.bloom.value,e.font=Math.min(J,69)+"px "+h;let ge="> "+Array.from(M).slice(-20).join("");e.fillText(ge,84,877,1054),W&&e.fillRect(88+Math.min(1054,e.measureText(ge).width),879-Math.min(J,69)*.83,Math.min(J*.47,28),Math.min(J,69)*.85),i.needsUpdate=!0}function A(w,R){r.sweep.value=Hf(R/1e3,s);let M=Math.floor(w*56);if(r.lock.value=w<0?-1:w*2.8,!!f){if(M<0){d>=0&&(g=R,p=-1,b=!!f.live||!f.rate||!!f.command),d=-1,T(R);return}d!==M&&(d=M,e.shadowBlur=0,Vf(e,t,M,f,h,r.steady.value||!r.sync.value),i.needsUpdate=!0)}}return{material:a,paint:v,boot:A,draw:o.draw,hit:o.hit,uniforms:r,finish(){b=!0},dispose(){o.dispose(),i.dispose(),a.dispose()}}}var zs=1184532,dc=3618615,Vs=14141097,pc=16180934,l4=[63,6,91,79,102,109,125,7,127,111];function c4(n,e,t=!0){let i=n.createLinearGradient(0,0,0,272);i.addColorStop(0,"#130a0b"),i.addColorStop(.47,"#2a1010"),i.addColorStop(1,"#100608"),n.fillStyle=i,n.fillRect(0,0,816,272),n.save(),n.translate(408,136),n.transform(1,0,-.076,1,0,0);let s=new Path2D,r=new Path2D;for(let[o,a]of[-269,-107,107,269].entries()){let l=l4[e[o]],c=(u,h,f,d=!1)=>{let m=l&u?s:r,x=d?43:48;m.moveTo(a+h+(d?0:-x),f+(d?-x:0));for(let[g,p]of[[12-x,-12],[x-12,-12],[x,0],[x-12,12],[12-x,12]])m.lineTo(a+h+(d?-p:g),f+(d?g:p));m.closePath()};c(1,0,-94),c(2,53,-47,!0),c(4,53,47,!0),c(8,0,94),c(16,-53,47,!0),c(32,-53,-47,!0),c(64,0,0)}for(let o of[-42,42])(t?s:r).rect(-12,o-12,24,24);n.fillStyle="#391615",n.fill(r),n.shadowColor="#ff300a",n.shadowBlur=33,n.fillStyle="#ff3310",n.fill(s),n.shadowBlur=10,n.fillStyle="#ff7241",n.fill(s),n.restore(),n.fillStyle="#ffdfba0a",n.beginPath(),n.moveTo(0,0),n.lineTo(816,0),n.lineTo(816,58),n.lineTo(0,114),n.fill()}function u4(n){let e=n.createLinearGradient(0,0,0,192);e.addColorStop(0,"#071617"),e.addColorStop(.5,"#165050"),e.addColorStop(1,"#041313"),n.fillStyle=e,n.fillRect(0,0,688,192),n.textAlign="center",n.shadowColor="#40ffc0",n.shadowBlur=7;for(let[t,i]of[[!0,[88,92,96,100,104,108]],[!1,[53,60,75,95,120,160]]]){n.fillStyle=t?"#b7ffe1":"#74c8b3",n.font="bold 29px Arial, sans-serif",n.fillText(t?"FM":"AM",42,t?48:164),n.font="bold 30px Arial, sans-serif",i.forEach((s,r)=>n.fillText(s,104+108*r,t?48:164));for(let s=0;s<=50;s++){let r=s%5===0?31:s%2===0?19:12;n.fillRect(104+10.8*s,t?90:102,s%5?2:5,t?-r:r)}n.fillRect(23,t?90:99,640,3)}n.shadowBlur=0,n.fillStyle="#01060789",n.fillRect(478,0,13,192),n.shadowColor="#ff5b23",n.shadowBlur=13,n.fillStyle="#ff8443",n.fillRect(468,0,10,192),n.fillStyle="#ffe4ad",n.fillRect(471,0,3,192)}function Xf(n,e,t,i,s,r){n.put(Tt([[s+5,r+5,2,61],[s+4,r+4,2,62.7],[s+3,r+3,1.5,63],[s-.6,r-.6,1,61.6,.18]]),"steel",9995113,t,i);let{ctx:o,map:a}=Kn(s*8,r*8);return n.finish[e]=a?{map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:e==="clock"?1.55:.86,roughness:.28,envMapIntensity:.12}:{roughness:.3},n.put(new It(s,r),e,a?16777215:zs,t,i,61.9),o}function h4(n){n.turn("steel",Vs,100,28,61,[[14,0],[14,1],[13.5,2],[11,2],[11,0]],wt),n.turn("rubber",dc,100,28,62,[[12,0],[12,7],[11,8],[0,8]],wt,48);for(let i=0;i<36;i++){let s=i*Xt/36;n.box("resin",5789006,100+Math.sin(s)*12,28+Math.cos(s)*12,66,.88,.68,5.5,0,[0,0,-s])}n.turn("steel",Vs,100,28,69,[[10.5,0],[10,1.6],[9,2],[0,2]],wt,48);for(let i=-7;i<=7;i++){let s=i*.32;n.box("resin",pc,100+Math.sin(s)*16.5,28+Math.cos(s)*16.5,61.55,i%2?.6:1,i%2?1.6:2.8,.4,0,[0,0,-s])}n.mark("TUNING",pc,100,12,61.65,20,4.2)}function f4(n){n.box("rubber",zs,-63,50.8,-5,103,1.7,101,.8);for(let t=0;t<25;t++)n.box("resin",dc,-111+t*4,52,-5,2.3,1.6,98,.48);n.box("resin",dc,55,50.8,-5,117,2,101,1);let e=(t,i,s,r,o)=>{n.box("rubber",zs,t,52,i,s+2,1,16,.45),n.box("resin",r,t,53.55,i,s,4.5,14,1.1),n.mark(o,zs,t,56,i,Math.min(s-3,o.length*2.8),4.8,fi)};e(43,30,75,Vs,"S N O O Z E"),e(94,30,21,15234360,"SLEEP");for(let[t,i]of["ALARM","TIME","HOUR","MIN"].entries())e(17.5+25*t,6,21,10722189,i);for(let[t,i,s]of[[28,"AM      FM",11],[82,"VOLUME",-6]])n.box("rubber",zs,t,52,-26,42,1,6),n.box("resin",9012605,t+s,53.5,-26,11,4,10,.8),n.box("steel",Vs,t+s,55.7,-26,1.4,.6,8),n.mark(i,pc,t,52.1,-40,27,5,fi)}function qf(){let n=new is,{group:e}=n;e.name="MAGIUS / CR-85";let t=Kn(512,96);t.ctx&&fc(t.ctx),n.finish.veneer={roughness:.4,map:t.map??null};for(let h of[-103,103])for(let f of[-48,41])n.box("rubber",zs,h,2.5,f,22,5,19,1.6);n.box("rubber",dc,0,6,-6,249,5,122,2),n.box("veneer",13350821,0,28,-6,258,46,130,3.2),n.box("resin",zs,0,28,58.5,249,42,6,1.7),n.put(Tt([[252,43,3,56],[252,43,3,60],[251,42,3,62],[248,39,2,62],[247,38,2,61]]),"steel",Vs,0,28);let i=Xf(n,"clock",-66,28,102,34),s=Xf(n,"dial",34,23.5,86,24);s&&u4(s),n.mark("M A G I U S",pc,9,41.8,61.7,32,6.2),n.box("steel",Vs,31,41.8,61.6,.7,4,.4),n.mark("CR-85     FM / AM",Vs,54,41.8,61.7,37,4.7),h4(n),f4(n),n.bake();for(let h of["clock","dial"])n.mesh[h].castShadow=n.mesh[h].receiveShadow=!1;let r=-1,o=!0,a=0,l=!1;function c(h,f=0,d=!1,m=!1,x=null){for(let T of[n.mesh.clock,n.mesh.dial])T.visible=!d;if(l||h<a)return;a=h+200;let g=new Date(Date.now()-6e4*f),p=x==null?g.getHours()*60+g.getMinutes():(x-f+1440)%1440,b=m||g.getMilliseconds()<620;if(r===p&&b===o)return;o=b,r=p;let _=String(Math.floor(p/60)).padStart(2,"0"),v=String(p%60).padStart(2,"0");n.mesh.clock.name="Clock / "+_+":"+v,i&&(c4(i,_+v,o),n.mesh.clock.material.map.needsUpdate=!0)}c(0);function u(){if(!l){l=!0,e.removeFromParent();for(let h of Object.values(n.mesh))h.geometry.dispose(),h.material.map?.dispose(),h.material.dispose();e.clear()}}return{group:e,update:c,dispose:u}}var Yf=[[120,5350,715,1063,5227,-658,208,5262,692,1120,400,-535,120,1080,-535,1063,277,658,208,1057,-623,4343,277,-658,120,5170,-535,120,5850,715,208,5193,-623,1940,5350,535,1883,5227,-658,120,5850,-715,1848,5262,692,3557,988,-623,1097,312,-623,2668,5938,692,1028,312,692,2737,5938,623,2737,5262,-623,4400,400,-535,520,900,-535,1120,5350,535,520,5850,-535,3557,5262,-623,2217,5227,658,3523,5227,-658,2340,1080,-535,520,400,535,2252,6007,623,1883,5973,658,3488,988,692,-300,5350,-535,3400,1080,-535,1883,5973,-658,3488,5262,-692,-243,5227,-658,1940,900,535,1917,5938,623,1397,1023,-658,2760,900,-535,1760,400,715,543,988,623,1883,1023,658,1097,5262,-623,1917,988,623,940,5850,715,2340,1080,535,2580,5850,-715,1120,5850,-535,2668,5938,-692,2760,5850,-535,2760,5850,535,2703,5973,658,940,5170,535,2668,312,692,6317,1023,-658,2737,312,-623,3488,6007,-623,940,5170,-535,6317,5973,-658,4377,312,623,6352,243,623,5440,5350,-535,6352,5193,623,3400,5350,-715,6860,5350,-535,1940,400,-535,6317,5227,-658,3523,1023,658,3857,1023,-658,6352,988,692,5040,5350,-715,612,5193,-623,5128,5262,-692,3400,5850,715,1940,900,-535,6040,900,-535,5220,5350,-535,4220,220,-535,2252,5262,692,4308,243,623,4800,5170,535,6440,5170,-535,5197,5938,-623,6352,5193,-623,3523,5973,658,6803,5227,-658,3400,6030,-535,5860,900,715,3400,6030,535,4377,5938,-623,3523,5973,-658,4400,900,535,3488,6007,623,5163,5227,658,5860,5850,-715,6040,900,535,1760,5350,715,3160,400,-715,1520,5850,-715,5040,5850,715,4620,5850,535,5040,5850,-715,3488,5938,692,5860,900,-715,3557,988,623,6317,5973,658,4800,220,-535,5532,5262,-692,5163,5227,-658,4800,400,-715,6283,5938,-623,5620,1080,-535,5197,312,623,3072,312,-692,5860,5350,715,3857,5973,658,5948,5262,692,5163,277,658,5197,5262,623,6317,1023,658,4800,900,-715,2252,1057,623,5220,400,535,6680,220,-535,5220,5350,535,4308,243,-623,5163,1023,-658,4220,6030,535,5197,988,-623,6440,5350,715,6680,1080,535,6317,5227,658,6680,1080,-535,4220,220,535,5860,5850,715,4343,5973,658,5440,400,535,4343,5973,-658,5620,400,715,4308,5938,-692,6680,5350,-715,1848,5262,-692,5497,1023,-658,4308,5262,-692,3072,988,692,5040,5350,715,5128,5262,692,3557,5938,623,5128,312,692,3557,5938,-623,612,988,-692,1063,5227,658,3488,5938,-692,5040,400,715,4220,5350,-715,5040,400,-715,5128,312,-692,4800,6030,535,6283,5938,623,5532,312,692,5620,5350,-715,6768,5193,-623,2160,400,535,5497,5227,-658,6260,400,-535,940,400,-715,3580,900,-535,2580,400,-715,2760,400,535,1940,5350,-535,2760,400,-535,2703,5227,-658,2668,5262,-692,5532,5938,-692,940,5850,-715,1883,5227,658,6017,988,-623,6440,5170,535,6040,5350,-535,3580,5850,535,2703,5973,-658,2760,900,535,2580,5170,-535,1917,5262,-623,-120,5350,715,5860,5170,-535,1097,5262,623,3400,5850,-715,5128,243,623,5948,5193,-623,6040,5350,535,5128,243,-623,4712,5938,692,4220,400,715,4220,400,-715,543,988,-623,4620,900,535,5220,400,-535,5197,5262,-623,5983,5227,658,1760,900,715,6283,988,623,5948,5193,623,6680,5170,535,6768,243,-623,3800,900,535,6680,6030,-535,1848,988,692,3400,220,-535,5860,5170,535,5860,5350,-715,5983,5227,-658,5948,5262,-692,612,5262,-692,700,5170,535,-208,5262,692,3523,5227,658,3557,5262,623,277,5262,623,3523,1023,-658,2703,277,658,-300,400,535,-120,6030,535,1028,5193,623,1917,5938,-623,5497,277,658,3400,5350,715,3580,5350,-535,2217,1023,-658,6260,900,-535,700,5350,-715,2668,5193,623,3488,5262,692,-120,5170,535,2760,5350,-535,3980,5850,-715,-120,1080,535,-208,988,692,2217,277,-658,6440,900,715,3580,5350,535,1848,6007,623,2737,312,623,1120,5350,-535,-277,5262,-623,120,5170,535,243,5227,658,543,5262,-623,243,5227,-658,1917,988,-623,3400,400,715,6768,312,692,6768,5262,692,6803,277,658,6803,5227,658,6768,5193,623,6680,400,-715,3488,243,623,3488,243,-623,3400,220,535,1848,6007,-623,5948,312,692,5860,400,715,1760,6030,535,1760,6030,-535,5860,400,-715,6352,5938,692,6283,988,-623,5948,243,-623,5948,243,623,5983,277,658,5860,220,535,5860,220,-535,5948,312,-692,5983,277,-658,3857,1023,658,5532,5262,692,3823,988,623,5620,900,-715,3980,1080,535,3980,1080,-535,6260,5850,535,3892,5938,692,4712,312,692,6860,400,-535,577,5227,-658,3400,900,-715,3488,988,-692,1940,5850,535,1760,5350,-715,700,6030,535,612,1057,-623,4343,277,658,3400,900,715,4377,312,-623,1063,277,-658,2980,900,-535,208,5262,-692,120,5350,-715,-208,6007,623,3400,1080,535,1940,400,535,3160,220,-535,-208,243,-623,940,400,715,1028,312,-692,2737,5938,-623,1520,5850,715,3580,900,535,277,5262,-623,208,5193,623,1760,220,-535,1120,5850,535,3980,6030,-535,1760,220,535,1028,5193,-623,4400,400,535,520,400,-535,-300,5350,535,2580,5170,535,-208,5262,-692,3892,5938,-692,300,5350,-535,5532,6007,623,3980,6030,535,2703,277,-658,2217,5973,658,2668,312,-692,5532,5938,692,-120,6030,-535,2580,400,715,577,1023,-658,2668,5193,-623,6317,277,-658,4400,5850,535,5620,5350,715,6352,243,-623,6352,312,-692,6440,400,-715,6440,220,-535,6352,5262,692,6352,5262,-692,4377,988,623,6440,5350,-715,6260,400,535,4677,277,-658,4712,312,-692,6017,5262,-623,6017,5262,623,6040,400,-535,6040,400,535,6017,312,-623,6017,312,623,5197,312,-623,5163,277,-658,5040,220,535,5040,220,-535,2183,5262,623,6017,988,623,700,900,715,3160,5350,715,5983,1023,658,5948,1057,623,5948,1057,-623,5983,1023,-658,4343,5227,-658,4377,5262,-623,3857,5973,-658,5860,6030,-535,3037,277,-658,612,988,692,3580,5850,-535,577,1023,658,3003,988,-623,1432,5938,-692,1760,400,-715,2980,900,535,5040,5170,-535,5040,5170,535,5128,5193,-623,5128,5193,623,5620,400,-715,6352,312,692,5220,5850,535,5620,6030,-535,6680,400,715,4677,5973,-658,5040,900,-715,6260,900,535,6440,6030,535,6680,6030,535,4800,6030,-535,1520,6030,535,6440,6030,-535,2340,6030,535,6440,5850,715,2340,400,-715,2160,400,-535,5128,5938,692,6440,400,715,5220,5850,-535,5463,5262,-623,6352,988,-692,5163,5973,-658,5128,5938,-692,1917,5262,623,1848,312,-692,1883,277,-658,1917,312,-623,1848,312,692,1883,277,658,1917,312,623,208,5938,-692,243,5973,-658,277,5938,-623,300,5850,-535,208,5938,692,120,6030,-535,700,1080,-535,543,5938,-623,120,6030,535,243,5973,658,277,5938,623,300,5850,535,3160,5850,715,1848,5193,-623,1848,5193,623,1848,243,-623,1848,243,623,3160,6030,-535,1363,5938,623,1363,988,-623,3160,6030,535,1363,5938,-623,1340,900,-535,1340,5850,-535,3003,988,623,208,6007,-623,208,6007,623,3488,1057,-623,3488,1057,623,-120,5170,-535,-300,400,-535,-120,220,-535,-120,400,715,1432,988,692,1760,5170,-535,1760,5170,535,577,5973,658,1397,5973,-658,612,5938,692,700,5850,715,612,6007,623,120,1080,535,208,1057,623,120,900,-715,120,900,715,208,988,-692,243,1023,-658,277,988,-623,300,900,-535,208,988,692,243,1023,658,277,988,623,300,900,535,6680,5350,715,5860,6030,535,4400,5350,-535,5128,988,-692,4800,220,535,5163,5973,658,6040,5850,-535,6040,5850,535,4220,5350,715,4308,5262,692,4343,5227,658,4377,5262,623,4400,5350,535,5948,5938,-692,5983,5973,-658,6017,5938,-623,5948,5938,692,5983,5973,658,6017,5938,623,5948,988,-692,5948,988,692,4220,5170,-535,4308,5193,-623,4308,5193,623,4220,5170,535,5860,1080,-535,6768,243,623,6680,220,535,5860,1080,535,3072,243,623,6803,277,-658,6768,312,-692,6768,5262,-692,6680,5170,-535,4800,5170,-535,6860,400,535,5440,400,-535,5620,900,715,5220,900,-535,5197,5938,623,5040,900,715,5128,988,692,5948,6007,-623,5948,6007,623,5220,900,535,5163,1023,658,5440,5350,535,5197,988,623,520,5850,535,2580,900,-715,2580,900,715,3160,5170,-535,4308,312,-692,4308,312,692,2737,988,-623,2737,988,623,3037,1023,-658,3072,1057,623,3037,1023,658,3160,1080,535,1520,6030,-535,700,900,-715,-120,1080,-535,-243,5973,-658,2252,1057,-623,520,900,535,-208,6007,-623,-120,900,715,940,5350,-715,940,5350,715,2668,988,-692,2703,1023,-658,2668,988,692,2703,1023,658,1028,5262,-692,1028,5262,692,2580,6030,-535,2160,5350,-535,2160,5350,535,2580,6030,535,3072,988,-692,700,5850,-715,2183,5262,-623,3160,900,-715,2580,1080,-535,2580,1080,535,2252,312,-692,3160,900,715,3072,1057,-623,1520,900,715,3160,1080,-535,2668,6007,-623,2668,6007,623,2580,5850,715,2668,1057,-623,2668,1057,623,1097,312,623,1120,400,535,940,220,-535,1028,243,-623,1028,243,623,940,220,535,-208,988,-692,2252,5938,692,2252,988,-692,-208,1057,623,2160,5850,-535,-120,900,-715,1520,1080,-535,4377,5938,623,4220,5850,715,4400,5850,-535,4308,5938,692,4308,6007,623,4220,6030,-535,6317,277,658,4308,6007,-623,6440,220,535,5128,6007,-623,5040,6030,-535,5040,6030,535,5128,6007,623,5128,1057,-623,5040,1080,-535,5040,1080,535,5128,1057,623,3160,220,535,3037,277,658,3072,312,692,3160,400,715,5620,6030,535,5532,1057,-623,1940,5850,-535,1848,1057,-623,1760,1080,-535,1760,1080,535,1848,1057,623,3037,5227,-658,3072,5193,-623,3160,5170,535,3072,5193,623,700,5170,-535,3160,5350,-715,3072,5262,-692,2252,243,-623,2340,220,-535,577,5973,-658,612,5938,-692,3072,5938,692,1397,5973,658,2340,220,535,2252,243,623,1883,1023,-658,3072,5262,692,2980,5350,-535,3523,277,-658,3557,312,-623,3557,312,623,3523,277,658,3580,400,535,3580,400,-535,3400,5170,-535,3400,5170,535,3037,5227,658,2340,5850,-715,2252,5938,-692,700,6030,-535,612,6007,-623,2980,5350,535,3488,5193,-623,3488,5193,623,3488,312,-692,3400,400,-715,1760,5850,-715,1760,5850,715,3488,312,692,1760,900,-715,1848,5938,-692,1848,5938,692,1848,988,-692,520,5350,-535,300,5350,535,120,400,-715,120,400,715,208,312,-692,243,277,-658,277,312,-623,300,400,-535,208,312,692,243,277,658,277,312,623,300,400,535,120,220,-535,208,243,-623,208,243,623,120,220,535,-208,5938,-692,-120,5350,-715,700,400,-715,-120,400,-715,700,400,715,-120,5850,715,-208,5938,692,-243,5973,658,4400,900,-535,4308,1057,-623,4220,1080,-535,4220,1080,535,4308,1057,623,2217,5227,-658,4220,900,-715,4220,900,715,3892,988,-692,4343,1023,-658,4343,1023,658,4377,988,-623,1397,1023,658,4220,5850,-715,2183,312,-623,1340,900,535,1363,988,623,1432,5938,692,2252,5193,623,2340,5170,535,1520,900,-715,6283,5262,-623,6283,5262,623,6260,5350,-535,6260,5350,535,6283,312,-623,6283,312,623,4712,243,623,4620,900,-535,5463,5262,623,4712,1057,-623,4800,5850,715,4712,5938,-692,4712,6007,-623,2340,400,715,4800,5850,-715,4712,6007,623,4677,5973,658,1520,1080,535,4712,243,-623,543,5938,623,1340,5850,535,1432,988,-692,3823,5938,623,2252,5262,-692,2340,5350,715,4308,988,-692,4308,988,692,1028,5938,-692,1063,5973,-658,1097,5938,-623,1028,5938,692,1063,5973,658,1097,5938,623,2340,900,-715,940,900,-715,940,900,715,-243,1023,658,1028,988,-692,1063,1023,-658,1097,988,-623,1120,900,-535,1028,988,692,1063,1023,658,1097,988,623,1120,900,535,2737,5262,623,2703,5227,658,2760,5350,535,6440,900,-715,5497,5973,658,5620,5850,715,5532,988,-692,3800,900,-535,6260,5850,-535,-243,1023,-658,2160,5850,535,2340,5850,715,-208,1057,-623,-120,5850,-715,3072,243,-623,2580,220,-535,2668,243,-623,2668,243,623,2580,220,535,2580,5350,715,2668,5262,692,1028,1057,-623,940,1080,-535,940,1080,535,1028,1057,623,2580,5350,-715,940,6030,-535,940,6030,535,1028,6007,-623,1028,6007,623,6860,5350,535,3980,5850,715,3823,5938,-623,5532,243,623,6680,900,-715,4677,277,658,5497,5227,658,4620,5850,-535,6837,5262,-623,6837,5262,623,6837,312,-623,6837,312,623,3800,5850,-535,3800,5850,535,6440,1080,-535,6440,1080,535,4800,1080,-535,3892,988,692,3980,900,715,4800,1080,535,4620,5350,535,3823,988,-623,3980,900,-715,4620,5350,-535,5620,5850,-715,5463,5938,-623,5497,5973,-658,5440,5850,-535,4800,400,715,4712,5193,-623,4677,5227,-658,4712,5262,-692,4800,5350,-715,4620,400,-535,4620,400,535,4712,5193,623,4677,5227,658,4712,5262,692,4800,5350,715,5463,5938,623,5440,5850,535,5620,1080,535,5532,1057,623,5497,1023,658,5532,988,692,5440,900,535,5440,900,-535,5463,988,-623,4643,5262,-623,4643,5262,623,4643,312,-623,4643,312,623,5532,6007,-623,5463,988,623,3892,6007,-623,3892,6007,623,3892,1057,-623,3892,1057,623,6440,5850,-715,6352,5938,-692,2217,1023,658,2252,988,692,2340,900,715,2183,988,623,2160,900,535,2340,6030,-535,3003,5262,-623,3003,5262,623,2980,400,-535,2980,400,535,1340,400,-535,1340,400,535,700,1080,535,612,1057,623,1520,5170,-535,1432,5193,-623,1340,5350,-535,1340,5350,535,1397,5227,-658,1432,5262,-692,1520,5350,-715,1432,5193,623,1520,5170,535,1397,5227,658,1432,5262,692,1520,5350,715,1520,220,535,1520,220,-535,1432,243,-623,1397,277,-658,1432,312,-692,1520,400,-715,1520,400,715,1432,243,623,1397,277,658,1432,312,692,2183,5938,-623,2217,5973,-658,2183,5938,623,2160,900,-535,3003,312,-623,3003,312,623,1363,5262,-623,1363,5262,623,1363,312,-623,1363,312,623,2183,988,-623,2252,6007,-623,-243,277,-658,-208,312,-692,-208,243,623,-120,220,535,-243,277,658,-208,312,692,-277,5262,623,-243,5227,658,-208,5193,-623,-277,312,-623,-277,312,623,-208,5193,623,5532,312,-692,5497,277,-658,5463,312,-623,4643,5938,-623,4643,5938,623,4712,988,-692,4643,988,-623,4677,1023,-658,4800,900,715,4712,988,692,4677,1023,658,4643,988,623,6860,900,-535,6860,900,535,4712,1057,623,5463,312,623,5532,5193,623,5620,5170,535,5620,5170,-535,5620,220,535,5620,220,-535,5532,5193,-623,6352,6007,-623,6352,6007,623,6352,1057,-623,6352,1057,623,6680,5850,-715,6768,5938,-692,6680,900,715,6803,5973,-658,6837,5938,-623,6680,5850,715,6860,5850,-535,6768,5938,692,6803,5973,658,6837,5938,623,6860,5850,535,6768,988,-692,6803,1023,-658,6837,988,-623,6768,988,692,6803,1023,658,6837,988,623,6768,6007,-623,6768,6007,623,6768,1057,-623,6768,1057,623,5532,243,-623,3072,6007,-623,2980,5850,535,2980,5850,-535,3980,400,-715,3980,400,715,3980,5350,-715,3980,5350,715,3037,5973,-658,3072,5938,-692,3160,5850,-715,3072,6007,623,3037,5973,658,2217,277,658,2252,312,692,2340,5170,-535,3892,5262,-692,3892,5193,623,3980,5170,535,3980,220,-535,3892,243,-623,3857,277,-658,3892,312,-692,3892,243,623,3980,220,535,3857,277,658,3892,312,692,3800,5350,-535,3800,5350,535,3857,5227,658,3892,5262,692,3980,5170,-535,3892,5193,-623,3857,5227,-658,3800,400,-535,3800,400,535,3823,5262,-623,3823,5262,623,3823,312,-623,2252,5193,-623,2183,312,623,3823,312,623,2340,5350,-715,3003,5938,-623,3003,5938,623,1432,6007,-623,1432,6007,623,1432,1057,-623,1432,1057,623,612,5262,692,700,5350,715,543,5262,623,577,5227,658,520,5350,535,612,312,-692,577,277,-658,543,312,-623,612,312,692,-277,5938,-623,-300,5850,-535,-300,5850,535,543,312,623,577,277,658,-300,900,535,-300,900,-535,612,5193,623,700,220,535,700,220,-535,-277,5938,623,612,243,-623,-277,988,-623,-277,988,623,612,243,623,-65,5565,-685,235,5565,-515,1405,5565,365,4335,5565,-365,-65,695,-685,1492,695,-663,1405,695,365,3215,5565,195,4772,5565,-217,1405,695,-365,-235,5565,515,1405,5565,515,-235,5565,-365,2673,5565,-282,-235,695,515,1405,695,515,607,695,-598,5675,5565,-195,672,5565,217,968,5565,217,585,5565,-515,5592,5565,-217,5975,5565,-365,5975,695,515,3515,5565,-365,3493,5565,-598,1853,5565,598,5505,5565,-365,3493,5565,-282,3515,5565,-515,1788,5565,663,5527,5565,-282,1405,695,-515,672,695,-663,2673,5565,282,4335,695,-365,1575,695,-685,1705,5565,685,2608,695,217,4313,695,-282,3865,5565,365,3067,5565,-282,1427,695,-598,585,695,-515,2673,695,-282,3045,5565,-365,235,695,-515,755,695,-685,2247,5565,-598,2525,5565,-685,4985,5565,-195,2673,695,282,2225,5565,-515,5155,695,-515,2395,5565,195,2695,695,365,4855,695,-195,2695,695,-365,5592,695,-217,6325,695,-515,4855,5565,-195,3865,695,365,5505,695,-365,6347,695,-598,6625,695,-685,4707,5565,-282,3215,695,195,885,5565,195,6625,5565,685,4685,5565,-365,235,5565,365,1055,5565,365,755,5565,195,4985,695,-195,4165,5565,-685,-235,695,-365,5975,695,-365,2225,5565,365,4248,5565,-663,3493,695,-598,4985,695,-685,4313,5565,-598,2608,695,-217,2525,695,195,5133,695,-598,3215,695,-685,2525,695,-195,2525,5565,195,2395,695,-685,1705,5565,195,5068,695,-663,6795,695,-515,2312,695,-663,235,695,365,2525,695,-685,4335,5565,-515,2247,695,-598,6412,695,-663,3215,5565,-195,4985,5565,195,2225,695,-515,6495,695,-685,3132,5565,-217,4985,695,195,3345,695,-685,2247,5565,282,2695,5565,-365,6325,5565,-515,3428,695,-663,2312,5565,217,1405,5565,-365,6495,695,685,4335,695,515,5975,5565,515,2608,5565,217,4248,695,-217,4335,5565,515,1033,5565,282,2695,5565,365,4165,695,-195,5675,695,-195,585,5565,365,6708,695,-663,3345,5565,-685,5527,695,-282,607,5565,282,6773,695,-598,3428,5565,-663,6495,5565,685,5505,5565,515,3345,5565,-195,3345,5565,685,4985,5565,-685,5505,695,515,3428,5565,-217,3345,695,685,2608,5565,-217,2312,5565,-663,5155,695,515,3215,5565,-685,2525,5565,-195,2395,5565,-685,5155,5565,515,6625,695,685,5068,695,217,5133,695,282,5155,695,365,5155,5565,365,5068,5565,217,5133,5565,282,3428,5565,217,3345,5565,195,3515,5565,365,3493,5565,282,3345,695,195,3428,695,217,3493,695,282,3515,695,365,5805,695,685,5805,5565,685,5888,5565,663,5953,5565,598,5888,695,663,5953,695,598,885,695,195,968,695,217,1033,695,282,1055,695,365,1575,695,195,1575,5565,195,5675,5565,195,5592,5565,217,5527,5565,282,5505,5565,365,5592,695,217,5675,695,195,5505,695,365,5527,695,282,-235,5565,365,-235,695,365,4335,695,365,4335,5565,365,1492,5565,217,1427,5565,282,4165,5565,195,4165,695,195,1492,695,217,1427,695,282,4248,5565,217,4313,5565,282,4248,695,217,4313,695,282,-65,695,195,-65,5565,195,-148,695,217,-213,695,282,-148,5565,217,-213,5565,282,1705,695,195,5888,5565,217,5805,5565,195,5975,5565,365,5953,5565,282,5805,695,195,5888,695,217,5953,695,282,5975,695,365,1875,695,365,1875,5565,365,1788,5565,217,1853,5565,282,3132,5565,217,3067,5565,282,3045,5565,365,3132,695,217,3045,695,365,3067,695,282,1788,695,217,1853,695,282,4165,5565,-195,65,5565,195,65,695,195,148,695,217,213,695,282,4248,5565,-217,4313,5565,-282,148,5565,217,213,5565,282,755,695,195,672,695,217,585,695,365,607,695,282,3215,695,-195,3132,695,-217,3067,695,-282,3045,695,-365,1788,695,-217,1705,695,-195,1875,695,-365,1853,695,-282,5805,695,-195,5805,5565,-195,5888,5565,-217,5953,5565,-282,5888,695,-217,5953,695,-282,1705,5565,-195,1788,5565,-217,1853,5565,-282,1875,5565,-365,4855,695,195,4855,5565,195,4772,695,217,4685,695,365,4707,695,282,4685,5565,365,4772,5565,217,4707,5565,282,2312,695,217,2395,695,195,2225,695,365,2247,695,282,5068,5565,-217,5133,5565,-282,5155,5565,-365,3428,695,-217,3345,695,-195,3515,695,-365,3493,695,-282,5068,695,-217,5155,695,-365,5133,695,-282,585,695,-365,585,5565,-365,6325,5565,365,6325,695,365,6495,695,195,6495,5565,195,755,695,-195,672,695,-217,607,695,-282,6412,5565,217,6347,5565,282,6412,695,217,6347,695,282,755,5565,-195,672,5565,-217,607,5565,-282,3515,695,-515,4772,695,-217,4707,695,-282,4685,695,-365,6795,695,365,6795,5565,365,2225,695,-365,2225,5565,-365,6625,5565,195,6625,695,195,968,695,-217,885,695,-195,1055,695,-365,1033,695,-282,6708,5565,217,6773,5565,282,6708,695,217,6773,695,282,885,5565,-195,5975,695,-515,5975,5565,-515,1055,5565,-365,5805,5565,-685,5805,695,-685,968,5565,-217,1033,5565,-282,2395,5565,-195,2395,695,-195,5888,5565,-663,5953,5565,-598,5888,695,-663,5953,695,-598,3428,5565,663,3493,5565,598,3515,5565,515,2312,5565,-217,2247,5565,-282,3428,695,663,3515,695,515,3493,695,598,2312,695,-217,2247,695,-282,-65,695,-195,-148,695,-217,-213,695,-282,-65,5565,-195,-148,5565,-217,-213,5565,-282,4855,5565,-685,4772,5565,-663,4707,5565,-598,4685,5565,-515,148,695,-217,65,695,-195,235,695,-365,213,695,-282,4772,695,-663,4855,695,-685,4685,695,-515,4707,695,-598,65,5565,-195,148,5565,-217,213,5565,-282,235,5565,-365,6325,695,-365,6325,5565,-365,6495,5565,-195,6495,695,-195,6412,5565,-217,6347,5565,-282,1575,695,-195,1492,695,-217,1427,695,-282,4035,695,195,4035,5565,195,3952,5565,217,3887,5565,282,1575,5565,-195,1492,5565,-217,1427,5565,-282,3952,695,217,3887,695,282,6412,695,-217,6347,695,-282,4685,695,515,4685,5565,515,4772,5565,663,4855,5565,685,4707,5565,598,4855,695,685,3865,695,-365,3865,5565,-365,885,5565,-685,885,695,-685,4035,695,-195,3952,695,-217,3887,695,-282,885,695,685,885,5565,685,2312,5565,663,2395,5565,685,2225,5565,515,2247,5565,598,2395,695,685,2312,695,663,2247,695,598,2225,695,515,6625,695,-195,6625,5565,-195,6708,5565,-217,6773,5565,-282,6795,5565,-365,4035,5565,-195,6795,695,-365,968,5565,663,1033,5565,598,1055,5565,515,968,695,663,1055,695,515,1033,695,598,968,695,-663,1033,695,-598,1055,695,-515,6708,695,-217,6773,695,-282,3952,5565,-217,3887,5565,-282,1055,5565,-515,968,5565,-663,1033,5565,-598,4772,695,663,4707,695,598,-235,5565,-515,-235,695,-515,-148,695,-663,-213,695,-598,-65,695,685,-148,695,663,-213,695,598,-148,5565,663,-65,5565,685,-213,5565,598,-148,5565,-663,-213,5565,-598,4035,5565,-685,3952,5565,-663,3887,5565,-598,3865,5565,-515,2525,695,685,2525,5565,685,2695,695,-515,2695,5565,-515,6412,5565,663,6325,5565,515,6347,5565,598,6412,695,663,6347,695,598,6325,695,515,3952,5565,663,4035,5565,685,3865,5565,515,3887,5565,598,5068,695,663,4985,695,685,5133,695,598,2608,5565,-663,2673,5565,-598,4035,695,-685,2608,695,-663,2673,695,-598,4035,695,685,4985,5565,685,5068,5565,663,5133,5565,598,3865,695,-515,5155,5565,-515,3952,695,-663,3887,695,-598,3952,695,663,3887,695,598,3865,695,515,2608,5565,663,2673,5565,598,2695,5565,515,2608,695,663,2695,695,515,2673,695,598,6495,5565,-685,6412,5565,-663,6347,5565,-598,5068,5565,-663,5133,5565,-598,1575,695,685,1492,695,663,1427,695,598,235,5565,515,235,695,515,1575,5565,-685,1492,5565,-663,1427,5565,-598,1405,5565,-515,1575,5565,685,65,5565,-685,65,695,-685,1492,5565,663,1427,5565,598,148,695,-663,213,695,-598,148,695,663,65,695,685,213,695,598,65,5565,685,148,5565,663,213,5565,598,148,5565,-663,213,5565,-598,6708,5565,663,6773,5565,598,6795,5565,515,6708,695,663,6795,695,515,6773,695,598,4165,5565,685,4248,5565,663,4313,5565,598,4335,695,-515,5505,5565,-515,5505,695,-515,4165,695,-685,3132,5565,-663,3067,5565,-598,3045,5565,-515,3045,695,515,3045,5565,515,4165,695,685,3215,5565,685,3215,695,685,5675,5565,-685,5592,5565,-663,5527,5565,-598,5592,695,-663,5675,695,-685,5527,695,-598,3132,695,-663,3045,695,-515,3067,695,-598,4248,695,-663,4313,695,-598,4248,695,663,4313,695,598,5592,5565,663,5675,5565,685,5527,5565,598,6625,5565,-685,6708,5565,-663,6795,5565,-515,6773,5565,-598,5675,695,685,5592,695,663,5527,695,598,3132,5565,663,3067,5565,598,3132,695,663,3067,695,598,1875,5565,515,755,5565,-685,755,5565,685,755,695,685,585,695,515,585,5565,515,1875,695,-515,1875,5565,-515,672,5565,-663,607,5565,-598,672,5565,663,607,5565,598,1705,695,-685,1788,695,-663,1853,695,-598,1875,695,515,1788,695,663,1705,695,685,1853,695,598,672,695,663,607,695,598,1705,5565,-685,1788,5565,-663,1853,5565,-598,-55,830,450,55,830,450,-55,830,-450,55,830,-450,-55,5430,450,55,5430,450,-55,5430,-450,55,5430,-450,765,830,450,875,830,450,765,830,-450,875,830,-450,765,5430,450,875,5430,450,765,5430,-450,875,5430,-450,1585,830,450,1695,830,450,1585,830,-450,1695,830,-450,1585,5430,450,1695,5430,450,1585,5430,-450,1695,5430,-450,2405,830,450,2515,830,450,2405,830,-450,2515,830,-450,2405,5430,450,2515,5430,450,2405,5430,-450,2515,5430,-450,3225,830,450,3335,830,450,3225,830,-450,3335,830,-450,3225,5430,450,3335,5430,450,3225,5430,-450,3335,5430,-450,4045,830,450,4155,830,450,4045,830,-450,4155,830,-450,4045,5430,450,4155,5430,450,4045,5430,-450,4155,5430,-450,4865,830,450,4975,830,450,4865,830,-450,4975,830,-450,4865,5430,450,4975,5430,450,4865,5430,-450,4975,5430,-450,5685,830,450,5795,830,450,5685,830,-450,5795,830,-450,5685,5430,450,5795,5430,450,5685,5430,-450,5795,5430,-450,6505,830,450,6615,830,450,6505,830,-450,6615,830,-450,6505,5430,450,6615,5430,450,6505,5430,-450,6615,5430,-450,-720,400,0,-720,419,-96,-720,473,-177,-720,554,-231,-720,650,-250,-720,746,-231,-720,827,-177,-720,881,-96,-720,900,0,-720,881,96,-720,827,177,-720,746,231,-720,650,250,-720,554,231,-720,473,177,-720,419,96,7200,400,0,7200,419,-96,7200,473,-177,7200,554,-231,7200,650,-250,7200,746,-231,7200,827,-177,7200,881,-96,7200,900,0,7200,881,96,7200,827,177,7200,746,231,7200,650,250,7200,554,231,7200,473,177,7200,419,96,-720,5350,0,-720,5369,-96,-720,5423,-177,-720,5504,-231,-720,5600,-250,-720,5696,-231,-720,5777,-177,-720,5831,-96,-720,5850,0,-720,5831,96,-720,5777,177,-720,5696,231,-720,5600,250,-720,5504,231,-720,5423,177,-720,5369,96,7200,5350,0,7200,5369,-96,7200,5423,-177,7200,5504,-231,7200,5600,-250,7200,5696,-231,7200,5777,-177,7200,5831,-96,7200,5850,0,7200,5831,96,7200,5777,177,7200,5696,231,7200,5600,250,7200,5504,231,7200,5423,177,7200,5369,96,-695,350,0,-695,438,-212,-695,650,-300,-695,862,-212,-695,950,0,-695,862,212,-695,650,300,-695,438,212,-345,350,0,-345,438,-212,-345,650,-300,-345,862,-212,-345,950,0,-345,862,212,-345,650,300,-345,438,212,-695,5300,0,-695,5388,-212,-695,5600,-300,-695,5812,-212,-695,5900,0,-695,5812,212,-695,5600,300,-695,5388,212,-345,5300,0,-345,5388,-212,-345,5600,-300,-345,5812,-212,-345,5900,0,-345,5812,212,-345,5600,300,-345,5388,212,6885,350,0,6885,438,-212,6885,650,-300,6885,862,-212,6885,950,0,6885,862,212,6885,650,300,6885,438,212,7235,350,0,7235,438,-212,7235,650,-300,7235,862,-212,7235,950,0,7235,862,212,7235,650,300,7235,438,212,6885,5300,0,6885,5388,-212,6885,5600,-300,6885,5812,-212,6885,5900,0,6885,5812,212,6885,5600,300,6885,5388,212,7235,5300,0,7235,5388,-212,7235,5600,-300,7235,5812,-212,7235,5900,0,7235,5812,212,7235,5600,300,7235,5388,212,7175,5410,0,7175,5424,-73,7175,5466,-134,7175,5527,-176,7175,5600,-190,7175,5673,-176,7175,5734,-134,7175,5776,-73,7175,5790,0,7175,5776,73,7175,5734,134,7175,5673,176,7175,5600,190,7175,5527,176,7175,5466,134,7175,5424,73,8425,5410,0,8425,5424,-73,8425,5466,-134,8425,5527,-176,8425,5600,-190,8425,5673,-176,8425,5734,-134,8425,5776,-73,8425,5790,0,8425,5776,73,8425,5734,134,8425,5673,176,8425,5600,190,8425,5527,176,8425,5466,134,8425,5424,73,7960,5600,-25,7943,5665,-25,7895,5713,-25,7830,5730,-25,7765,5713,-25,7717,5665,-25,7700,5600,-25,7717,5535,-25,7765,5487,-25,7830,5470,-25,7895,5487,-25,7943,5535,-25,7960,5600,925,7943,5665,925,7895,5713,925,7830,5730,925,7765,5713,925,7717,5665,925,7700,5600,925,7717,5535,925,7765,5487,925,7830,5470,925,7895,5487,925,7943,5535,925,8380,5600,910,8369,5600,950,8340,5600,979,8300,5600,990,8260,5600,979,8231,5600,950,8220,5600,910,8231,5600,870,8260,5600,841,8300,5600,830,8340,5600,841,8369,5600,870,8338,5810,910,8328,5806,950,8301,5795,979,8264,5780,990,8227,5765,979,8200,5753,950,8190,5749,910,8200,5753,870,8227,5765,841,8264,5780,830,8301,5795,841,8328,5806,870,8219,5989,910,8211,5981,950,8191,5961,979,8162,5932,990,8134,5904,979,8113,5883,950,8106,5876,910,8113,5883,870,8134,5904,841,8162,5932,830,8191,5961,841,8211,5981,870,8040,6108,910,8036,6098,950,8025,6071,979,8010,6034,990,7995,5997,979,7983,5970,950,7979,5960,910,7983,5970,870,7995,5997,841,8010,6034,830,8025,6071,841,8036,6098,870,7830,6150,910,7830,6139,950,7830,6110,979,7830,6070,990,7830,6030,979,7830,6001,950,7830,5990,910,7830,6001,870,7830,6030,841,7830,6070,830,7830,6110,841,7830,6139,870,7620,6108,910,7624,6098,950,7635,6071,979,7650,6034,990,7665,5997,979,7677,5970,950,7681,5960,910,7677,5970,870,7665,5997,841,7650,6034,830,7635,6071,841,7624,6098,870,7441,5989,910,7449,5981,950,7469,5961,979,7498,5932,990,7526,5904,979,7547,5883,950,7554,5876,910,7547,5883,870,7526,5904,841,7498,5932,830,7469,5961,841,7449,5981,870,7322,5810,910,7332,5806,950,7359,5795,979,7396,5780,990,7433,5765,979,7460,5753,950,7470,5749,910,7460,5753,870,7433,5765,841,7396,5780,830,7359,5795,841,7332,5806,870,7280,5600,910,7291,5600,950,7320,5600,979,7360,5600,990,7400,5600,979,7429,5600,950,7440,5600,910,7429,5600,870,7400,5600,841,7360,5600,830,7320,5600,841,7291,5600,870,7322,5390,910,7332,5394,950,7359,5405,979,7396,5420,990,7433,5435,979,7460,5447,950,7470,5451,910,7460,5447,870,7433,5435,841,7396,5420,830,7359,5405,841,7332,5394,870,7441,5211,910,7449,5219,950,7469,5239,979,7498,5268,990,7526,5296,979,7547,5317,950,7554,5324,910,7547,5317,870,7526,5296,841,7498,5268,830,7469,5239,841,7449,5219,870,7620,5092,910,7624,5102,950,7635,5129,979,7650,5166,990,7665,5203,979,7677,5230,950,7681,5240,910,7677,5230,870,7665,5203,841,7650,5166,830,7635,5129,841,7624,5102,870,7830,5050,910,7830,5061,950,7830,5090,979,7830,5130,990,7830,5170,979,7830,5199,950,7830,5210,910,7830,5199,870,7830,5170,841,7830,5130,830,7830,5090,841,7830,5061,870,8040,5092,910,8036,5102,950,8025,5129,979,8010,5166,990,7995,5203,979,7983,5230,950,7979,5240,910,7983,5230,870,7995,5203,841,8010,5166,830,8025,5129,841,8036,5102,870,8219,5211,910,8211,5219,950,8191,5239,979,8162,5268,990,8134,5296,979,8113,5317,950,8106,5324,910,8113,5317,870,8134,5296,841,8162,5268,830,8191,5239,841,8211,5219,870,8338,5390,910,8328,5394,950,8301,5405,979,8264,5420,990,8227,5435,979,8200,5447,950,8190,5451,910,8200,5447,870,8227,5435,841,8264,5420,830,8301,5405,841,8328,5394,870,7355,5545,965,8305,5545,965,7355,5545,855,8305,5545,855,7355,5655,965,8305,5655,965,7355,5655,855,8305,5655,855,7775,5125,965,7885,5125,965,7775,5125,855,7885,5125,855,7775,6075,965,7885,6075,965,7775,6075,855,7885,6075,855,7940,5600,915,7885,5695,915,7775,5695,915,7720,5600,915,7775,5505,915,7885,5505,915,7940,5600,1085,7885,5695,1085,7775,5695,1085,7720,5600,1085,7775,5505,1085,7885,5505,1085],[354,352,353,354,353,355,277,354,355,277,355,273,277,273,272,277,272,271,275,271,272,275,272,274,350,181,193,350,193,351,214,350,351,214,351,202,214,202,205,214,205,192,188,192,205,188,205,212,382,111,201,382,201,121,382,121,96,382,96,383,380,382,383,380,383,381,356,200,125,356,125,115,194,357,356,194,356,115,194,115,120,194,120,191,359,194,191,359,191,358,201,79,127,201,127,121,150,182,374,150,374,152,93,59,95,93,95,87,93,87,150,93,150,152,59,89,91,59,91,95,449,428,429,449,429,450,107,311,169,107,169,15,222,442,443,222,443,70,222,70,107,222,107,15,442,34,303,442,303,443,425,426,418,425,418,417,416,440,441,416,441,424,416,424,425,416,425,417,440,420,423,440,423,441,304,414,411,304,411,68,430,410,411,430,411,414,430,414,413,430,413,431,314,430,431,314,431,317,11,408,186,11,186,172,428,12,186,428,186,408,428,408,178,428,178,429,466,467,463,466,463,462,461,6,457,461,457,465,461,465,466,461,466,462,6,4,456,6,456,457,366,493,496,366,496,365,486,475,474,486,474,483,482,510,511,482,511,485,482,485,486,482,486,483,510,371,469,510,469,511,98,361,355,98,355,353,480,479,369,480,369,470,490,368,369,490,369,479,490,479,478,490,478,491,489,490,491,489,491,492,364,488,264,364,264,273,364,273,355,364,355,361,488,90,265,488,265,264,179,78,352,179,352,354,487,367,179,487,179,354,487,354,277,487,277,276,106,487,276,106,276,268,475,486,351,475,351,193,485,484,119,485,119,202,485,202,351,485,351,486,484,137,117,484,117,119,483,474,181,483,181,350,481,482,483,481,483,350,481,350,214,481,214,215,97,481,215,97,215,213,474,475,193,474,193,181,78,98,353,78,353,352,361,98,78,361,78,179,367,366,365,367,365,364,367,364,361,367,361,179,539,562,563,539,563,541,539,541,523,539,523,522,562,552,553,562,553,563,52,309,19,52,19,53,183,559,560,183,560,54,183,54,19,183,19,309,559,544,547,559,547,560,41,522,523,41,523,184,23,189,45,23,45,246,319,62,297,319,297,21,128,7,297,128,297,62,128,62,295,128,295,82,80,128,82,80,82,136,318,1,45,318,45,189,318,189,154,318,154,226,60,318,226,60,226,55,565,564,16,565,16,3,567,298,16,567,16,564,567,564,5,567,5,568,566,567,568,566,568,569,104,407,75,104,75,73,506,512,125,506,125,200,506,131,515,506,515,512,129,590,593,129,593,513,129,513,515,129,515,131,590,591,592,590,592,593,507,386,403,507,403,85,406,586,589,406,589,473,406,473,507,406,507,85,586,587,588,586,588,589,403,386,127,403,127,79,512,515,115,512,115,125,513,509,151,513,151,120,513,120,115,513,115,515,509,508,156,509,156,151,131,506,200,131,200,356,471,129,131,471,131,356,471,356,357,471,357,159,390,471,159,390,159,158,386,507,121,386,121,127,473,401,149,473,149,96,473,96,121,473,121,507,401,102,148,401,148,149,85,403,79,85,79,201,407,406,85,407,85,201,407,201,111,407,111,75,647,620,252,647,252,411,647,411,410,647,410,409,644,647,409,644,409,378,291,39,408,291,408,11,31,646,14,31,14,178,31,178,408,31,408,39,646,642,99,646,99,14,227,600,172,227,172,186,645,35,227,645,227,186,645,186,12,645,12,144,641,645,144,641,144,292,169,311,627,169,627,628,243,220,25,243,25,230,311,107,625,311,625,627,643,626,625,643,625,107,643,107,70,643,70,32,77,38,304,77,304,68,637,27,25,637,25,220,637,220,219,637,219,638,253,643,32,253,32,296,15,169,628,15,628,624,600,291,11,600,11,172,623,639,290,623,290,222,623,222,15,623,15,624,639,640,289,639,289,290,629,637,638,629,638,630,374,182,243,374,243,230,627,625,624,627,624,628,261,623,624,261,624,625,261,625,626,261,626,260,46,38,77,46,77,252,620,601,604,620,604,44,620,44,46,620,46,252,601,602,603,601,603,604,39,291,600,39,600,227,35,263,244,35,244,31,35,31,39,35,39,227,263,267,266,263,266,244,211,261,260,211,260,262,182,150,220,182,220,243,235,219,220,235,220,150,235,150,87,235,87,105,229,235,105,229,105,76,152,374,230,152,230,25,27,36,155,27,155,93,27,93,152,27,152,25,36,66,190,36,190,155,38,46,414,38,414,304,44,210,412,44,412,413,44,413,414,44,414,46,210,203,42,210,42,412,252,77,68,252,68,411,659,658,654,659,654,655,661,653,654,661,654,658,661,658,657,661,657,662,418,426,649,418,649,325,660,661,662,660,662,663,426,425,221,426,221,649,2,249,221,2,221,425,2,425,424,2,424,419,463,467,659,463,659,655,467,466,658,467,658,659,656,657,658,656,658,466,656,466,465,656,465,464,651,656,464,651,464,459,462,463,655,462,655,654,653,652,460,653,460,461,653,461,462,653,462,654,652,650,458,652,458,460,649,221,312,649,312,325,0,2,419,0,419,9,417,418,325,417,325,312,251,300,415,251,415,416,251,416,417,251,417,312,300,301,13,300,13,415,10,251,312,10,312,221,10,221,249,10,249,313,8,10,313,8,313,248,685,142,146,685,146,157,682,719,521,682,521,295,682,295,62,682,62,345,719,679,196,719,196,521,21,297,683,21,683,672,718,681,683,718,683,297,718,297,7,718,7,520,678,718,520,678,520,197,480,470,579,480,579,337,167,697,698,167,698,347,697,336,339,697,339,63,697,63,583,697,583,698,339,342,585,339,585,63,695,693,694,695,694,696,693,69,86,693,86,65,693,65,134,693,134,694,86,84,180,86,180,65,345,94,672,345,672,683,681,673,676,681,676,682,681,682,345,681,345,683,673,674,675,673,675,676,319,21,672,319,672,94,577,337,579,577,579,92,479,480,337,479,337,577,138,580,477,138,477,478,138,478,479,138,479,577,580,578,476,580,476,477,140,584,581,140,581,138,140,138,577,140,577,92,470,369,92,470,92,579,584,582,130,584,130,581,62,319,94,62,94,345,142,140,92,142,92,369,142,369,368,142,368,146,721,766,767,721,767,724,721,724,725,721,725,722,766,764,765,766,765,767,175,763,49,175,49,51,738,740,53,738,53,19,758,739,738,758,738,19,758,19,54,758,54,17,740,237,52,740,52,53,736,737,733,736,733,732,731,759,762,731,762,735,731,735,736,731,736,732,759,760,761,759,761,762,725,315,50,725,50,722,171,245,58,171,58,173,757,758,17,757,17,561,754,328,58,754,58,245,754,245,223,754,223,755,565,3,733,565,733,737,753,754,755,753,755,756,740,738,20,740,20,237,335,174,20,335,20,738,335,738,739,335,739,234,564,565,737,564,737,736,735,734,18,735,18,5,735,5,564,735,564,736,734,728,307,734,307,18,3,16,732,3,732,733,730,731,732,730,732,16,730,16,298,730,298,308,727,730,308,727,308,168,189,23,315,189,315,725,724,723,543,724,543,154,724,154,189,724,189,725,723,47,537,723,537,543,246,45,722,246,722,50,720,721,722,720,722,45,720,45,1,720,1,542,177,720,542,177,542,536,245,171,184,245,184,523,56,223,245,56,245,523,56,523,541,56,541,540,333,56,540,333,540,518,173,58,522,173,522,41,328,330,538,328,538,539,328,539,522,328,522,58,330,170,517,330,517,538,23,246,50,23,50,315,237,20,309,237,309,52,185,335,234,185,234,322,174,175,51,174,51,183,174,183,309,174,309,20,171,173,41,171,41,184,778,287,503,778,503,779,498,778,779,498,779,256,498,256,494,498,494,207,126,207,494,126,494,495,776,67,768,776,768,777,88,776,777,88,777,257,88,257,258,88,258,164,501,164,258,501,258,206,254,388,402,254,402,385,256,254,385,256,385,583,256,583,63,256,63,494,342,126,495,342,495,585,84,501,206,84,206,180,63,585,495,63,495,494,259,499,340,259,340,341,499,498,207,499,207,339,499,339,336,499,336,340,342,339,207,342,207,126,255,468,132,255,132,343,257,255,343,257,343,134,257,134,65,257,65,258,65,180,206,65,206,258,143,500,344,143,344,346,500,88,164,500,164,86,500,86,69,500,69,344,84,86,164,84,164,501,208,280,789,208,789,745,280,278,825,280,825,824,280,824,71,280,71,789,825,282,283,825,283,824,781,715,770,781,770,780,715,118,823,715,823,822,715,822,370,715,370,770,823,327,316,823,316,822,819,802,801,819,801,818,699,773,819,699,819,818,699,818,348,699,348,711,472,699,711,472,711,109,817,788,791,817,791,816,803,804,817,803,817,816,803,816,798,803,798,797,83,803,797,83,797,502,813,821,815,813,815,814,815,821,811,815,811,810,815,810,599,815,599,145,810,809,114,810,114,599,808,807,793,808,793,795,820,794,793,820,793,807,820,807,742,820,742,326,326,598,387,326,387,820,785,786,679,785,679,719,825,278,785,825,785,719,825,719,682,825,682,676,282,825,676,282,676,675,790,680,718,790,718,678,71,824,673,71,673,681,71,681,718,71,718,680,824,283,674,824,674,673,285,769,578,285,578,580,823,118,285,823,285,580,823,580,138,823,138,581,327,823,581,327,581,130,238,324,142,238,142,685,370,822,584,370,584,140,370,140,142,370,142,324,822,316,582,822,582,584,598,326,511,598,511,469,792,176,481,792,481,97,794,820,510,794,510,482,794,482,481,794,481,176,820,387,371,820,371,510,812,505,90,812,90,488,114,809,496,114,496,493,810,811,812,810,812,488,810,488,364,810,364,365,809,810,365,809,365,496,806,805,149,806,149,148,804,803,383,804,383,96,804,96,149,804,149,805,803,83,381,803,381,383,799,800,73,799,73,75,797,798,799,797,799,75,797,75,111,797,111,382,502,797,382,502,382,380,796,286,151,796,151,156,281,744,487,281,487,106,145,599,366,145,366,367,145,367,487,145,487,744,599,114,493,599,493,366,331,743,137,331,137,484,387,598,469,387,469,371,283,282,675,283,675,674,773,699,191,773,191,120,773,120,151,773,151,286,472,109,359,472,359,358,326,742,331,326,331,484,326,484,485,326,485,511,316,327,130,316,130,582,83,502,380,83,380,381,699,472,358,699,358,191,349,112,158,349,158,159,711,348,349,711,349,159,711,159,357,711,357,194,109,711,194,109,194,359,533,43,198,533,198,22,43,375,841,43,841,294,43,294,334,43,334,198,841,840,421,841,421,294,516,712,422,516,422,24,422,712,451,422,451,455,422,455,635,422,635,614,455,293,634,455,634,635,873,839,838,873,838,872,861,862,873,861,873,872,861,872,857,861,857,856,854,861,856,854,856,855,871,845,844,871,844,870,849,851,871,849,871,870,849,870,846,849,846,843,850,849,843,850,843,842,874,867,832,874,832,831,874,831,828,874,828,124,874,124,532,874,532,231,124,48,28,124,28,532,748,866,864,748,864,574,875,865,864,875,864,866,875,866,329,875,329,30,833,875,30,833,30,397,869,837,836,869,836,868,497,595,869,497,869,868,497,868,372,497,372,752,594,497,752,594,752,305,835,636,622,835,622,834,608,631,835,608,835,834,608,834,605,608,605,606,607,608,606,607,606,519,865,875,559,865,559,183,865,183,51,865,51,633,421,840,761,421,761,760,875,833,544,875,544,559,634,293,765,634,765,764,850,842,449,850,449,450,860,863,412,860,412,42,862,861,431,862,431,413,862,413,412,862,412,863,861,854,317,861,317,431,858,859,378,858,378,409,856,857,858,856,858,409,856,409,410,856,410,430,855,856,430,855,430,314,373,362,728,373,728,734,854,855,314,854,314,317,853,852,14,853,14,99,851,849,429,851,429,178,851,178,14,851,14,852,849,850,450,849,450,429,847,848,292,847,292,144,843,846,847,843,847,144,843,144,12,843,12,428,594,305,211,594,211,262,842,843,428,842,428,449,841,375,373,841,373,734,841,734,735,841,735,762,840,841,762,840,762,761,529,153,730,529,730,727,334,294,759,334,759,731,334,731,730,334,730,153,833,397,547,833,547,544,829,830,518,829,518,540,124,828,829,124,829,540,124,540,541,124,541,563,48,124,563,48,563,553,597,596,643,597,643,253,595,497,260,595,260,626,595,626,643,595,643,596,497,594,262,497,262,260,116,100,640,116,640,639,752,372,116,752,116,639,752,639,623,752,623,261,305,752,261,305,261,211,726,572,538,726,538,517,231,532,562,231,562,539,231,539,538,231,538,572,532,28,552,532,552,562,571,749,561,571,561,17,30,329,571,30,571,17,30,17,54,30,54,560,397,30,560,397,560,547,607,519,629,607,629,630,28,48,553,28,553,552,363,621,235,363,235,229,294,421,760,294,760,759,453,454,47,453,47,723,455,451,453,455,453,723,455,723,724,455,724,767,293,455,767,293,767,765,549,615,720,549,720,177,614,635,766,614,766,721,614,721,720,614,720,615,635,634,764,635,764,766,632,633,51,632,51,49,631,608,638,631,638,219,631,219,235,631,235,621,608,607,630,608,630,638,611,610,66,611,66,36,606,605,611,606,611,36,606,36,27,606,27,637,519,606,637,519,637,629,886,224,445,886,445,885,878,880,886,878,886,885,878,885,876,878,876,306,879,878,306,879,306,446,882,321,33,882,33,247,884,887,883,884,883,882,884,882,247,884,247,37,236,887,884,236,884,444,187,218,2,187,2,0,883,887,313,883,313,249,883,249,2,883,2,218,887,236,248,887,248,313,323,665,301,323,301,300,884,37,323,884,323,300,884,300,251,884,251,10,879,446,660,879,660,663,444,884,10,444,10,8,447,881,656,447,656,651,880,878,662,880,662,657,880,657,656,880,656,881,878,879,663,878,663,662,877,667,650,877,650,652,306,876,877,306,877,652,306,652,653,306,653,661,446,306,661,446,661,660,236,444,8,236,8,248,199,899,894,199,894,700,899,898,902,899,902,702,899,702,895,899,895,894,902,787,784,902,784,702,103,892,891,103,891,775,891,892,709,891,709,708,891,708,705,891,705,389,708,160,394,708,394,705,903,139,504,903,504,890,903,890,889,903,889,935,903,935,771,903,771,228,907,771,935,907,935,908,701,514,64,701,64,404,909,904,774,909,774,701,909,701,404,909,404,166,909,906,905,909,905,904,916,928,72,916,72,242,928,929,934,928,934,913,928,913,122,928,122,72,934,133,783,934,783,913,925,772,741,925,741,405,912,933,926,912,926,925,912,925,405,912,405,57,135,933,912,135,912,782,919,921,269,919,269,398,921,922,932,921,932,911,921,911,108,921,108,269,932,393,392,932,392,911,915,914,826,915,826,827,910,931,917,910,917,915,910,915,827,910,827,61,209,931,910,209,910,396,771,907,274,771,274,272,888,384,268,888,268,276,935,889,888,935,888,276,935,276,277,935,277,271,908,935,271,908,271,275,930,901,900,930,900,927,926,933,934,926,934,929,926,929,930,926,930,927,933,135,133,933,133,934,920,918,923,920,923,924,743,338,117,743,117,137,920,924,768,920,768,67,901,930,779,901,779,503,917,931,932,917,932,922,917,922,923,917,923,918,931,209,393,931,393,932,929,928,254,929,254,256,929,256,779,929,779,930,928,916,388,928,388,254,927,900,287,927,287,778,925,926,927,925,927,778,925,778,498,925,498,499,772,925,499,772,499,259,924,923,777,924,777,768,922,921,255,922,255,257,922,257,777,922,777,923,921,919,468,921,468,255,896,796,156,896,156,508,918,920,67,918,67,776,338,279,119,338,119,117,919,398,132,919,132,468,826,914,143,826,143,346,774,904,205,774,205,202,774,202,119,774,119,279,915,917,918,915,918,776,915,776,88,915,88,500,916,242,402,916,402,388,914,915,500,914,500,143,391,204,270,391,270,232,912,57,270,912,270,204,912,204,122,912,122,913,782,912,913,782,913,783,284,161,113,284,113,746,910,61,113,910,113,161,910,161,108,910,108,911,396,910,911,396,911,392,909,166,110,909,110,215,909,215,214,909,214,192,906,909,192,906,192,188,907,908,275,907,275,274,391,232,167,391,167,347,905,906,188,905,188,212,904,905,212,904,212,205,110,163,213,110,213,215,897,896,508,897,508,509,139,903,821,139,821,813,903,228,162,903,162,812,903,812,811,903,811,821,163,792,97,163,97,213,902,898,897,902,897,509,902,509,513,902,513,593,787,902,593,787,593,592,900,901,503,900,503,287,123,893,471,123,471,390,895,702,590,895,590,129,895,129,471,895,471,893,899,199,802,899,802,819,898,899,819,898,819,773,898,773,286,898,286,897,286,796,896,286,896,897,700,894,818,700,818,801,894,895,893,894,893,349,894,349,348,894,348,818,893,123,112,893,112,349,892,103,788,892,788,817,709,892,817,709,817,804,709,804,805,709,805,195,805,806,703,805,703,195,775,891,816,775,816,791,891,389,704,891,704,799,891,799,798,891,798,816,800,799,704,800,704,707,505,812,162,505,162,141,890,504,814,890,814,815,889,890,815,889,815,145,889,145,744,889,744,888,744,281,384,744,384,888,64,514,808,64,808,795,504,139,813,504,813,814,703,806,148,703,148,102,800,707,104,800,104,73,112,123,390,112,390,158,702,784,591,702,591,590,195,703,102,195,102,401,708,709,195,708,195,401,708,401,473,708,473,589,160,708,589,160,589,588,514,701,807,514,807,808,701,774,279,701,279,331,701,331,742,701,742,807,743,331,279,743,279,338,707,704,407,707,407,104,389,705,586,389,586,406,389,406,407,389,407,704,705,394,587,705,587,586,199,700,801,199,801,802,394,160,588,394,588,587,135,782,783,135,783,133,209,396,392,209,392,393,784,787,592,784,592,591,204,391,347,204,347,698,72,122,204,72,204,698,72,698,583,72,583,385,404,64,795,404,795,793,166,404,793,166,793,794,166,794,176,166,176,110,163,110,176,163,176,792,242,72,385,242,385,402,232,270,697,232,697,167,57,405,340,57,340,336,57,336,697,57,697,270,405,741,341,405,341,340,161,284,696,161,696,694,505,141,265,505,265,90,384,281,106,384,106,268,269,108,161,269,161,694,269,694,134,269,134,343,398,269,343,398,343,132,746,113,693,746,693,695,61,827,344,61,344,69,61,69,693,61,693,113,741,772,259,741,259,341,827,826,346,827,346,344,284,746,695,284,695,696,103,775,791,103,791,788,141,162,264,141,264,265,228,771,272,228,272,273,228,273,264,228,264,162,687,688,434,687,434,437,688,684,983,688,983,982,688,982,40,688,40,434,983,710,576,983,576,982,713,433,436,713,436,438,433,617,981,433,981,980,433,980,452,433,452,436,981,395,528,981,528,980,975,165,400,975,400,686,612,619,948,612,948,975,612,975,686,612,686,241,618,619,612,618,612,613,360,546,545,360,545,550,974,690,26,974,26,360,974,360,550,974,550,677,974,950,691,974,691,690,379,439,376,379,376,299,376,439,526,376,526,525,376,525,556,376,556,524,558,556,525,558,525,527,937,979,978,937,978,938,978,979,947,978,947,946,978,946,936,978,936,943,946,435,432,946,432,936,976,970,969,976,969,973,958,960,976,958,976,973,958,973,956,958,956,955,959,958,955,959,955,954,972,963,962,972,962,971,972,971,968,972,968,967,972,967,952,972,952,964,967,966,953,967,953,952,556,558,34,556,34,442,448,557,203,448,203,210,983,684,448,983,448,210,983,210,44,983,44,604,710,983,604,710,604,603,310,853,99,310,99,642,848,101,641,848,641,292,692,714,647,692,647,644,40,982,601,40,601,620,40,620,647,40,647,714,982,576,602,982,602,601,689,310,642,689,642,646,981,617,689,981,689,646,981,646,31,981,31,244,395,981,244,395,244,266,713,438,844,713,844,845,101,377,645,101,645,641,452,980,263,452,263,35,452,35,645,452,645,377,980,528,267,980,267,263,716,977,763,716,763,175,974,677,716,974,716,175,974,175,174,974,174,335,970,976,280,970,280,208,979,937,636,979,636,835,687,437,838,687,838,839,379,299,836,379,836,837,947,979,835,947,835,631,947,631,621,947,621,616,621,363,427,621,427,616,938,978,834,938,834,622,978,943,944,978,944,611,978,611,605,978,605,834,944,945,610,944,610,611,555,597,253,555,253,296,633,632,977,633,977,716,977,632,49,977,49,763,976,960,961,976,961,785,976,785,278,976,278,280,165,975,831,165,831,832,975,948,949,975,949,829,975,829,828,975,828,831,830,829,949,830,949,706,786,785,961,786,961,940,749,717,757,749,757,561,973,969,745,973,745,789,950,974,335,950,335,185,618,613,753,618,753,756,956,973,789,956,789,71,956,71,680,956,680,957,680,790,939,680,939,957,963,972,715,963,715,781,972,964,965,972,965,285,972,285,118,972,118,715,965,942,769,965,769,285,971,962,780,971,780,770,968,971,770,968,770,370,968,370,324,968,324,951,324,238,941,324,941,951,545,546,748,545,748,574,427,363,229,427,229,76,610,945,190,610,190,66,953,966,489,953,489,492,969,970,208,969,208,745,967,968,951,967,951,146,967,146,368,967,368,490,966,967,490,966,490,489,942,965,477,942,477,476,959,954,80,959,80,136,964,952,491,964,491,478,964,478,477,964,477,965,940,961,521,940,521,196,962,963,781,962,781,780,960,958,82,960,82,295,960,295,521,960,521,961,958,959,136,958,136,82,957,939,197,957,197,520,955,956,957,955,957,520,955,520,7,955,7,128,954,955,128,954,128,80,952,953,492,952,492,491,951,941,157,951,157,146,691,950,185,691,185,322,706,949,56,706,56,333,948,619,755,948,755,223,948,223,56,948,56,949,946,947,616,946,616,105,946,105,87,946,87,95,435,946,95,435,95,91,945,944,155,945,155,190,943,936,59,943,59,93,943,93,155,943,155,944,769,942,476,769,476,578,941,238,685,941,685,157,786,940,196,786,196,679,939,790,678,939,678,197,937,938,622,937,622,636,936,432,89,936,89,59,432,435,91,432,91,89,616,427,76,616,76,105,619,618,756,619,756,755,554,399,170,554,170,330,612,241,554,612,554,330,612,330,328,612,328,754,613,612,754,613,754,753,717,81,758,717,758,757,26,690,234,26,234,739,26,739,758,26,758,81,690,691,322,690,322,234,686,400,867,686,867,874,241,686,874,241,874,231,241,231,572,241,572,554,572,726,399,572,399,554,688,687,839,688,839,873,684,688,873,684,873,862,684,862,863,684,863,448,863,860,557,863,557,448,437,434,872,437,872,838,434,40,714,434,714,858,434,858,857,434,857,872,859,858,714,859,714,692,433,713,845,433,845,871,617,433,871,617,871,851,617,851,852,617,852,689,852,853,310,852,310,689,438,436,870,438,870,844,436,452,377,436,377,847,436,847,846,436,846,870,848,847,377,848,377,101,439,379,837,439,837,869,526,439,869,526,869,595,526,595,596,526,596,147,555,147,596,555,596,597,299,376,868,299,868,836,376,524,548,376,548,116,376,116,372,376,372,868,548,551,100,548,100,116,546,360,866,546,866,748,558,527,303,558,303,34,147,555,296,147,296,32,400,165,832,400,832,867,576,710,603,576,603,602,528,395,266,528,266,267,360,26,81,360,81,571,360,571,329,360,329,866,749,571,81,749,81,717,830,706,333,830,333,518,399,726,517,399,517,170,550,545,574,550,574,864,677,550,864,677,864,865,677,865,633,677,633,716,525,526,147,525,147,32,525,32,70,525,70,443,100,551,289,100,289,640,527,525,443,527,443,303,551,548,290,551,290,289,524,556,442,524,442,222,524,222,290,524,290,548,557,860,42,557,42,203,859,692,644,859,644,378,998,1006,1005,998,1005,999,1005,1006,729,1005,729,573,1005,573,750,1005,750,747,530,750,573,530,573,239,995,1003,993,995,993,994,993,1003,671,993,671,302,993,302,534,993,534,531,302,225,332,302,332,534,996,29,320,996,320,991,1004,1007,997,1004,997,996,1004,996,991,1004,991,990,1001,1007,1004,1001,1004,1002,986,988,648,986,648,250,74,1e3,987,74,987,986,74,986,250,74,250,288,217,1e3,74,217,74,609,668,992,18,668,18,307,997,1007,568,997,568,5,997,5,18,997,18,992,1007,1001,569,1007,569,568,989,666,168,989,168,308,454,985,537,454,537,47,233,549,177,233,177,536,1004,990,989,1004,989,308,1004,308,298,1004,298,567,1006,998,224,1006,224,886,729,1006,886,729,886,880,729,880,881,729,881,240,535,240,881,535,881,447,999,1005,885,999,885,445,1005,747,570,1005,570,877,1005,877,876,1005,876,885,667,877,570,667,570,575,648,988,516,648,516,24,1002,1004,567,1002,567,566,669,187,0,669,0,9,665,751,13,665,13,301,1003,995,321,1003,321,882,671,1003,882,671,882,883,671,883,218,671,218,670,1001,1002,566,1001,566,569,985,984,543,985,543,537,987,1e3,226,987,226,154,987,154,543,987,543,984,1e3,217,55,1e3,55,226,216,233,536,216,536,542,29,996,43,29,43,533,535,447,651,535,651,459,667,575,458,667,458,650,669,670,218,669,218,187,998,999,445,998,445,224,996,997,992,996,992,373,996,373,375,996,375,43,995,994,33,995,33,321,994,993,247,994,247,33,993,531,664,993,664,323,993,323,37,993,37,247,664,751,665,664,665,323,992,668,362,992,362,373,991,320,22,991,22,198,990,991,198,990,198,334,990,334,153,990,153,989,666,989,153,666,153,529,988,986,712,988,712,516,986,987,984,986,984,453,986,453,451,986,451,712,454,453,984,454,984,985,74,288,216,74,216,542,74,542,1,74,1,318,250,648,24,250,24,422,288,250,422,288,422,614,288,614,615,288,615,216,615,549,233,615,233,216,217,609,60,217,60,55,320,29,533,320,533,22,609,74,318,609,318,60,670,669,9,670,9,419,362,668,307,362,307,728,666,529,727,666,727,168,302,671,670,302,670,419,302,419,424,302,424,441,225,302,441,225,441,423,751,664,415,751,415,13,531,534,440,531,440,416,531,416,415,531,415,664,534,332,420,534,420,440,332,225,423,332,423,420,750,530,4,750,4,6,240,535,459,240,459,464,530,239,456,530,456,4,573,729,240,573,240,464,573,464,465,573,465,457,239,573,457,239,457,456,575,570,460,575,460,458,747,750,6,747,6,461,747,461,460,747,460,570,1157,1155,1154,1157,1154,1153,1156,1157,1153,1156,1153,1152,1107,1156,1152,1107,1152,1111,1175,1174,1125,1175,1125,1079,1174,1173,1027,1174,1027,1125,1173,1172,1075,1173,1075,1027,1165,1164,1161,1165,1161,1160,1164,1163,1158,1164,1158,1161,1163,1162,1159,1163,1159,1158,1171,1031,1121,1171,1121,1169,1170,1171,1169,1170,1169,1168,1166,1170,1168,1166,1168,1167,1186,1205,1203,1186,1203,1187,1205,1204,1202,1205,1202,1203,1204,1201,1200,1204,1200,1202,1195,1014,1010,1195,1010,1191,1194,1195,1191,1194,1191,1190,1176,1194,1190,1176,1190,1177,1063,1059,1042,1063,1042,1126,1059,1046,1122,1059,1122,1042,1046,1091,1095,1046,1095,1122,1188,1199,1197,1188,1197,1189,1199,1198,1196,1199,1196,1197,1198,1193,1192,1198,1192,1196,1185,1184,1181,1185,1181,1180,1182,1185,1180,1182,1180,1179,1183,1182,1179,1183,1179,1178,1235,1078,1101,1235,1101,1231,1234,1235,1231,1234,1231,1230,1228,1234,1230,1228,1230,1229,1215,1226,1218,1215,1218,1216,1226,1225,1217,1226,1217,1218,1225,1206,1097,1225,1097,1217,1224,1223,1221,1224,1221,1220,1222,1224,1220,1222,1220,1219,1074,1222,1219,1074,1219,1015,1011,1233,1047,1011,1047,1043,1233,1232,1123,1233,1123,1047,1232,1227,1127,1232,1127,1123,1214,1213,1210,1214,1210,1209,1213,1212,1207,1213,1207,1210,1212,1211,1208,1212,1208,1207,1228,1229,1200,1228,1200,1201,1208,1211,1183,1208,1183,1178,1214,1209,1121,1214,1121,1031,1097,1206,1176,1097,1176,1177,1074,1015,1159,1074,1159,1162,1239,1238,1129,1239,1129,1133,1237,1239,1133,1237,1133,1026,1236,1237,1026,1236,1026,1080,1257,1256,1247,1257,1247,1246,1256,1255,1244,1256,1244,1247,1255,1254,1245,1255,1245,1244,1243,1242,1049,1243,1049,1053,1242,1241,1110,1242,1110,1049,1241,1240,1106,1241,1106,1110,1263,1265,1262,1263,1262,1261,1265,1264,1260,1265,1260,1262,1264,1259,1258,1264,1258,1260,1253,1084,1030,1253,1030,1251,1252,1253,1251,1252,1251,1250,1248,1252,1250,1248,1250,1249,1258,1259,1107,1258,1107,1111,1236,1080,1075,1236,1075,1172,1295,1281,1280,1295,1280,1288,1294,1295,1288,1294,1288,1287,1293,1294,1287,1293,1287,1286,1269,1268,1085,1269,1085,1113,1266,1269,1113,1266,1113,1117,1267,1266,1117,1267,1117,1062,1276,1275,1032,1276,1032,1036,1273,1276,1036,1273,1036,1142,1274,1273,1142,1274,1142,1138,1279,1278,1272,1279,1272,1271,1277,1279,1271,1277,1271,1270,1081,1277,1270,1081,1270,1058,1292,1283,1282,1292,1282,1290,1291,1292,1290,1291,1290,1289,1284,1291,1289,1284,1289,1285,1267,1062,1095,1267,1095,1091,1274,1138,1106,1274,1106,1240,1343,1020,1083,1343,1083,1340,1342,1343,1340,1342,1340,1339,1341,1342,1339,1341,1339,1338,1317,1321,1309,1317,1309,1308,1321,1320,1306,1321,1306,1309,1320,1314,1307,1320,1307,1306,1302,1337,1332,1302,1332,1303,1337,1336,1331,1337,1331,1332,1336,1323,1322,1336,1322,1331,1335,1334,1330,1335,1330,1329,1333,1335,1329,1333,1329,1328,1143,1333,1328,1143,1328,1139,1296,1087,1033,1296,1033,1037,1087,1116,1135,1087,1135,1033,1116,1112,1131,1116,1131,1135,1299,1298,1073,1299,1073,1077,1298,1297,1016,1298,1016,1073,1297,1064,1068,1297,1068,1016,1315,1327,1325,1315,1325,1316,1327,1326,1324,1327,1324,1325,1326,1319,1318,1326,1318,1324,1300,1313,1311,1300,1311,1301,1313,1312,1310,1313,1310,1311,1312,1305,1304,1312,1304,1310,1330,1334,1165,1330,1165,1160,1296,1037,1032,1296,1032,1275,1315,1316,1030,1315,1030,1084,1307,1314,1293,1307,1293,1286,1304,1305,1284,1304,1284,1285,1068,1064,1081,1068,1081,1058,1359,1358,1351,1359,1351,1350,1358,1357,1348,1358,1348,1351,1357,1356,1349,1357,1349,1348,1375,1118,1017,1375,1017,1368,1374,1375,1368,1374,1368,1367,1373,1374,1367,1373,1367,1366,1052,1065,1114,1052,1114,1021,1090,1052,1021,1090,1021,1144,1094,1090,1144,1094,1144,1148,1377,1069,1048,1377,1048,1372,1376,1377,1372,1376,1372,1371,1369,1376,1371,1369,1371,1370,1355,1354,1347,1355,1347,1346,1352,1355,1346,1352,1346,1345,1353,1352,1345,1353,1345,1344,1360,1379,1365,1360,1365,1361,1379,1378,1364,1379,1364,1365,1378,1363,1362,1378,1362,1364,1094,1148,1322,1094,1322,1323,1347,1354,1299,1347,1299,1077,1373,1366,1245,1373,1245,1254,1369,1370,1192,1369,1192,1193,1349,1356,1341,1349,1341,1338,1415,1414,1412,1415,1412,1411,1413,1415,1411,1413,1411,1410,1393,1413,1410,1393,1410,1394,1425,1423,1418,1425,1418,1417,1424,1425,1417,1424,1417,1416,1388,1424,1416,1388,1416,1389,1402,1401,1398,1402,1398,1397,1401,1400,1395,1401,1395,1398,1400,1399,1396,1400,1396,1395,1104,1108,1060,1104,1060,1056,1100,1104,1056,1100,1056,1145,1096,1100,1145,1096,1145,1149,1422,1387,1386,1422,1386,1392,1421,1422,1392,1421,1392,1391,1408,1421,1391,1408,1391,1390,1380,1427,1384,1380,1384,1381,1427,1426,1382,1427,1382,1384,1426,1385,1383,1426,1383,1382,1070,1132,1039,1070,1039,1035,1132,1066,1029,1132,1029,1039,1066,1128,1025,1066,1025,1029,1420,1409,1407,1420,1407,1406,1419,1420,1406,1419,1406,1405,1403,1419,1405,1403,1405,1404,1418,1423,1317,1418,1317,1308,1412,1414,1175,1412,1175,1079,1025,1128,1248,1025,1248,1249,1060,1108,1302,1060,1302,1303,1402,1397,1085,1402,1085,1268,1408,1390,1127,1408,1127,1227,1403,1404,1362,1403,1362,1363,1380,1381,1263,1380,1263,1261,1437,1018,1022,1437,1022,1434,1435,1437,1434,1435,1434,1433,1436,1435,1433,1436,1433,1432,1428,1439,1431,1428,1431,1429,1439,1438,1430,1439,1430,1431,1438,1008,1012,1438,1012,1430,1428,1429,1083,1428,1083,1020,1022,1018,1186,1022,1186,1187,1482,1481,1479,1482,1479,1478,1480,1482,1478,1480,1478,1477,1444,1480,1477,1444,1477,1445,1446,1465,1462,1446,1462,1447,1465,1464,1461,1465,1461,1462,1464,1102,1057,1464,1057,1461,1476,1475,1457,1476,1457,1456,1475,1474,1454,1475,1454,1457,1474,1466,1455,1474,1455,1454,1473,1470,1443,1473,1443,1442,1472,1473,1442,1472,1442,1441,1463,1472,1441,1463,1441,1440,1150,1469,1460,1150,1460,1146,1469,1468,1458,1469,1458,1460,1468,1467,1459,1468,1459,1458,1487,1471,1061,1487,1061,1092,1486,1487,1092,1486,1092,1098,1140,1486,1098,1140,1098,1088,1453,1452,1450,1453,1450,1449,1452,1451,1448,1452,1448,1450,1451,1119,1136,1451,1136,1448,1115,1485,1071,1115,1071,1067,1485,1484,1105,1485,1105,1071,1484,1483,1109,1484,1109,1105,1486,1140,1344,1486,1344,1345,1486,1345,1346,1486,1346,1347,1486,1347,1077,1486,1077,1073,1486,1073,1016,1486,1016,1068,1486,1068,1058,1486,1058,1270,1486,1270,1271,1486,1271,1272,1486,1272,1471,1486,1471,1487,1476,1456,1048,1476,1048,1069,1479,1481,1063,1479,1063,1126,1480,1444,1399,1480,1399,1400,1480,1400,1401,1480,1401,1402,1480,1402,1268,1480,1268,1269,1480,1269,1266,1480,1266,1267,1480,1267,1091,1480,1091,1046,1480,1046,1059,1480,1059,1063,1480,1063,1481,1480,1481,1482,1445,1477,1478,1445,1478,1479,1445,1479,1126,1445,1126,1042,1445,1042,1122,1445,1122,1095,1445,1095,1062,1445,1062,1117,1445,1117,1113,1445,1113,1085,1445,1085,1397,1445,1397,1398,1445,1398,1395,1445,1395,1396,1061,1471,1272,1061,1272,1278,1443,1470,1386,1443,1386,1387,1459,1467,1383,1459,1383,1385,1467,1468,1469,1467,1469,1150,1467,1150,1155,1467,1155,1157,1467,1157,1156,1467,1156,1107,1467,1107,1259,1467,1259,1264,1467,1264,1265,1467,1265,1263,1467,1263,1381,1467,1381,1384,1467,1384,1382,1467,1382,1383,1453,1449,1282,1453,1282,1283,1102,1464,1465,1102,1465,1446,1102,1446,1065,1102,1065,1052,1102,1052,1090,1102,1090,1094,1102,1094,1323,1102,1323,1336,1102,1336,1337,1102,1337,1302,1102,1302,1108,1102,1108,1104,1102,1104,1100,1102,1100,1096,1461,1057,1149,1461,1149,1145,1461,1145,1056,1461,1056,1060,1461,1060,1303,1461,1303,1332,1461,1332,1331,1461,1331,1322,1461,1322,1148,1461,1148,1144,1461,1144,1021,1461,1021,1114,1461,1114,1447,1461,1447,1462,1458,1459,1385,1458,1385,1426,1458,1426,1427,1458,1427,1380,1458,1380,1261,1458,1261,1262,1458,1262,1260,1458,1260,1258,1458,1258,1111,1458,1111,1152,1458,1152,1153,1458,1153,1154,1458,1154,1146,1458,1146,1460,1446,1447,1114,1446,1114,1065,1444,1445,1396,1444,1396,1399,1115,1067,1360,1115,1360,1361,1140,1088,1353,1140,1353,1344,1150,1146,1154,1150,1154,1155,1057,1102,1096,1057,1096,1149,1088,1098,1092,1088,1092,1061,1088,1061,1278,1088,1278,1279,1088,1279,1277,1088,1277,1081,1088,1081,1064,1088,1064,1297,1088,1297,1298,1088,1298,1299,1088,1299,1354,1088,1354,1355,1088,1355,1352,1088,1352,1353,1491,1509,1506,1491,1506,1492,1509,1508,1504,1509,1504,1506,1508,1507,1505,1508,1505,1504,1511,1009,1054,1511,1054,1503,1510,1511,1503,1510,1503,1502,1498,1510,1502,1498,1502,1499,1501,1019,1023,1501,1023,1490,1500,1501,1490,1500,1490,1489,1497,1500,1489,1497,1489,1488,1496,1495,1050,1496,1050,1040,1495,1494,1013,1495,1013,1050,1494,1493,1044,1494,1044,1013,1505,1507,1436,1505,1436,1432,1510,1498,1008,1510,1008,1438,1510,1438,1439,1510,1439,1428,1510,1428,1020,1510,1020,1343,1510,1343,1342,1510,1342,1341,1510,1341,1356,1510,1356,1357,1510,1357,1358,1510,1358,1359,1510,1359,1009,1510,1009,1511,1507,1508,1509,1507,1509,1491,1507,1491,1078,1507,1078,1235,1507,1235,1234,1507,1234,1228,1507,1228,1201,1507,1201,1204,1507,1204,1205,1507,1205,1186,1507,1186,1018,1507,1018,1437,1507,1437,1435,1507,1435,1436,1504,1505,1432,1504,1432,1433,1504,1433,1434,1504,1434,1022,1504,1022,1187,1504,1187,1203,1504,1203,1202,1504,1202,1200,1504,1200,1229,1504,1229,1230,1504,1230,1231,1504,1231,1101,1504,1101,1492,1504,1492,1506,1499,1502,1503,1499,1503,1054,1499,1054,1350,1499,1350,1351,1499,1351,1348,1499,1348,1349,1499,1349,1338,1499,1338,1339,1499,1339,1340,1499,1340,1083,1499,1083,1429,1499,1429,1431,1499,1431,1430,1499,1430,1012,1498,1499,1012,1498,1012,1008,1496,1040,1017,1496,1017,1118,1491,1492,1101,1491,1101,1078,1023,1019,1010,1023,1010,1014,1054,1009,1359,1054,1359,1350,1528,1559,1557,1528,1557,1529,1559,1558,1556,1559,1556,1557,1558,1532,1531,1558,1531,1556,1541,1540,1527,1541,1527,1526,1539,1541,1526,1539,1526,1525,1093,1539,1525,1093,1525,1147,1545,1120,1124,1545,1124,1520,1544,1545,1520,1544,1520,1519,1530,1544,1519,1530,1519,1518,1521,1543,1089,1521,1089,1103,1543,1542,1086,1543,1086,1089,1542,1524,1082,1542,1082,1086,1141,1555,1548,1141,1548,1137,1555,1554,1546,1555,1546,1548,1554,1553,1547,1554,1547,1546,1538,1523,1522,1538,1522,1535,1536,1538,1535,1536,1535,1534,1537,1536,1534,1537,1534,1533,1517,1516,1514,1517,1514,1513,1515,1517,1513,1515,1513,1512,1151,1515,1512,1151,1512,1076,1552,1551,1099,1552,1099,1134,1550,1552,1134,1550,1134,1130,1549,1550,1130,1549,1130,1072,1532,1558,1559,1532,1559,1528,1532,1528,1223,1532,1223,1224,1532,1224,1222,1532,1222,1074,1532,1074,1162,1532,1162,1163,1532,1163,1164,1532,1164,1165,1532,1165,1334,1532,1334,1335,1532,1335,1333,1532,1333,1143,1556,1531,1139,1556,1139,1328,1556,1328,1329,1556,1329,1330,1556,1330,1160,1556,1160,1161,1556,1161,1158,1556,1158,1159,1556,1159,1015,1556,1015,1219,1556,1219,1220,1556,1220,1221,1556,1221,1529,1556,1529,1557,1547,1553,1166,1547,1166,1167,1537,1533,1318,1537,1318,1319,1099,1551,1407,1099,1407,1409,1553,1554,1555,1553,1555,1141,1553,1141,1184,1553,1184,1185,1553,1185,1182,1553,1182,1183,1553,1183,1211,1553,1211,1212,1553,1212,1213,1553,1213,1214,1553,1214,1031,1553,1031,1171,1553,1171,1170,1553,1170,1166,1527,1540,1243,1527,1243,1053,1550,1549,1483,1550,1483,1484,1550,1484,1485,1550,1485,1115,1550,1115,1361,1550,1361,1365,1550,1365,1364,1550,1364,1362,1550,1362,1404,1550,1404,1405,1550,1405,1406,1550,1406,1407,1550,1407,1551,1550,1551,1552,1549,1072,1109,1549,1109,1483,1546,1547,1167,1546,1167,1168,1546,1168,1169,1546,1169,1121,1546,1121,1209,1546,1209,1210,1546,1210,1207,1546,1207,1208,1546,1208,1178,1546,1178,1179,1546,1179,1180,1546,1180,1181,1546,1181,1137,1546,1137,1548,1514,1516,1300,1514,1300,1301,1544,1530,1466,1544,1466,1474,1544,1474,1475,1544,1475,1476,1544,1476,1069,1544,1069,1377,1544,1377,1376,1544,1376,1369,1544,1369,1193,1544,1193,1198,1544,1198,1199,1544,1199,1188,1544,1188,1120,1544,1120,1545,1524,1542,1543,1524,1543,1521,1524,1521,1043,1524,1043,1047,1524,1047,1123,1524,1123,1127,1524,1127,1390,1524,1390,1391,1524,1391,1392,1524,1392,1386,1524,1386,1470,1524,1470,1473,1524,1473,1472,1524,1472,1463,1539,1093,1112,1539,1112,1116,1539,1116,1087,1539,1087,1296,1539,1296,1275,1539,1275,1276,1539,1276,1273,1539,1273,1274,1539,1274,1240,1539,1240,1241,1539,1241,1242,1539,1242,1243,1539,1243,1540,1539,1540,1541,1536,1537,1319,1536,1319,1326,1536,1326,1327,1536,1327,1315,1536,1315,1084,1536,1084,1253,1536,1253,1252,1536,1252,1248,1536,1248,1128,1536,1128,1066,1536,1066,1132,1536,1132,1070,1536,1070,1523,1536,1523,1538,1533,1534,1535,1533,1535,1522,1533,1522,1035,1533,1035,1039,1533,1039,1029,1533,1029,1025,1533,1025,1249,1533,1249,1250,1533,1250,1251,1533,1251,1030,1533,1030,1316,1533,1316,1325,1533,1325,1324,1533,1324,1318,1531,1532,1143,1531,1143,1139,1530,1518,1455,1530,1455,1466,1528,1529,1221,1528,1221,1223,1147,1525,1526,1147,1526,1527,1147,1527,1053,1147,1053,1049,1147,1049,1110,1147,1110,1106,1147,1106,1138,1147,1138,1142,1147,1142,1036,1147,1036,1032,1147,1032,1037,1147,1037,1033,1147,1033,1135,1147,1135,1131,1082,1524,1463,1082,1463,1440,1522,1523,1070,1522,1070,1035,1521,1103,1011,1521,1011,1043,1518,1519,1520,1518,1520,1124,1518,1124,1189,1518,1189,1197,1518,1197,1196,1518,1196,1192,1518,1192,1370,1518,1370,1371,1518,1371,1372,1518,1372,1048,1518,1048,1456,1518,1456,1457,1518,1457,1454,1518,1454,1455,1515,1151,1119,1515,1119,1451,1515,1451,1452,1515,1452,1453,1515,1453,1283,1515,1283,1292,1515,1292,1291,1515,1291,1284,1515,1284,1305,1515,1305,1312,1515,1312,1313,1515,1313,1300,1515,1300,1516,1515,1516,1517,1076,1512,1513,1076,1513,1514,1076,1514,1301,1076,1301,1311,1076,1311,1310,1076,1310,1304,1076,1304,1285,1076,1285,1289,1076,1289,1290,1076,1290,1282,1076,1282,1449,1076,1449,1450,1076,1450,1448,1076,1448,1136,1141,1137,1181,1141,1181,1184,1093,1147,1131,1093,1131,1112,1086,1082,1440,1086,1440,1441,1086,1441,1442,1086,1442,1443,1086,1443,1387,1086,1387,1422,1086,1422,1421,1086,1421,1408,1086,1408,1227,1086,1227,1232,1086,1232,1233,1086,1233,1011,1086,1011,1103,1086,1103,1089,1124,1120,1188,1124,1188,1189,1072,1130,1134,1072,1134,1099,1072,1099,1409,1072,1409,1420,1072,1420,1419,1072,1419,1403,1072,1403,1363,1072,1363,1378,1072,1378,1379,1072,1379,1360,1072,1360,1067,1072,1067,1071,1072,1071,1105,1072,1105,1109,1151,1076,1136,1151,1136,1119,1564,1580,1571,1564,1571,1565,1580,1579,1570,1580,1570,1571,1579,1563,1562,1579,1562,1570,1028,1569,1024,1028,1024,1051,1569,1568,1041,1569,1041,1024,1568,1561,1055,1568,1055,1041,1578,1575,1560,1578,1560,1034,1576,1578,1034,1576,1034,1038,1577,1576,1038,1577,1038,1045,1583,1567,1566,1583,1566,1574,1582,1583,1574,1582,1574,1573,1581,1582,1573,1581,1573,1572,1577,1045,1497,1577,1497,1488,1582,1581,1493,1582,1493,1494,1582,1494,1495,1582,1495,1496,1582,1496,1118,1582,1118,1375,1582,1375,1374,1582,1374,1373,1582,1373,1254,1582,1254,1255,1582,1255,1256,1582,1256,1257,1582,1257,1567,1582,1567,1583,1581,1572,1044,1581,1044,1493,1563,1579,1580,1563,1580,1564,1563,1564,1238,1563,1238,1239,1563,1239,1237,1563,1237,1236,1563,1236,1172,1563,1172,1173,1563,1173,1174,1563,1174,1175,1563,1175,1414,1563,1414,1415,1563,1415,1413,1563,1413,1393,1576,1577,1488,1576,1488,1489,1576,1489,1490,1576,1490,1023,1576,1023,1014,1576,1014,1195,1576,1195,1194,1576,1194,1176,1576,1176,1206,1576,1206,1225,1576,1225,1226,1576,1226,1215,1576,1215,1575,1576,1575,1578,1560,1575,1215,1560,1215,1216,1572,1573,1574,1572,1574,1566,1572,1566,1246,1572,1246,1247,1572,1247,1244,1572,1244,1245,1572,1245,1366,1572,1366,1367,1572,1367,1368,1572,1368,1017,1572,1017,1040,1572,1040,1050,1572,1050,1013,1572,1013,1044,1570,1562,1394,1570,1394,1410,1570,1410,1411,1570,1411,1412,1570,1412,1079,1570,1079,1125,1570,1125,1027,1570,1027,1075,1570,1075,1080,1570,1080,1026,1570,1026,1133,1570,1133,1129,1570,1129,1565,1570,1565,1571,1561,1568,1569,1561,1569,1028,1561,1028,1281,1561,1281,1295,1561,1295,1294,1561,1294,1293,1561,1293,1314,1561,1314,1320,1561,1320,1321,1561,1321,1317,1561,1317,1423,1561,1423,1425,1561,1425,1424,1561,1424,1388,1566,1567,1257,1566,1257,1246,1564,1565,1129,1564,1129,1238,1562,1563,1393,1562,1393,1394,1055,1561,1388,1055,1388,1389,1045,1038,1034,1045,1034,1560,1045,1560,1216,1045,1216,1218,1045,1218,1217,1045,1217,1097,1045,1097,1177,1045,1177,1190,1045,1190,1191,1045,1191,1010,1045,1010,1019,1045,1019,1501,1045,1501,1500,1045,1500,1497,1028,1051,1280,1028,1280,1281,1041,1055,1389,1041,1389,1416,1041,1416,1417,1041,1417,1418,1041,1418,1308,1041,1308,1309,1041,1309,1306,1041,1306,1307,1041,1307,1286,1041,1286,1287,1041,1287,1288,1041,1288,1280,1041,1280,1051,1041,1051,1024,1584,1586,1587,1584,1587,1585,1588,1589,1591,1588,1591,1590,1584,1585,1589,1584,1589,1588,1586,1590,1591,1586,1591,1587,1584,1588,1590,1584,1590,1586,1585,1587,1591,1585,1591,1589,1592,1594,1595,1592,1595,1593,1596,1597,1599,1596,1599,1598,1592,1593,1597,1592,1597,1596,1594,1598,1599,1594,1599,1595,1592,1596,1598,1592,1598,1594,1593,1595,1599,1593,1599,1597,1600,1602,1603,1600,1603,1601,1604,1605,1607,1604,1607,1606,1600,1601,1605,1600,1605,1604,1602,1606,1607,1602,1607,1603,1600,1604,1606,1600,1606,1602,1601,1603,1607,1601,1607,1605,1608,1610,1611,1608,1611,1609,1612,1613,1615,1612,1615,1614,1608,1609,1613,1608,1613,1612,1610,1614,1615,1610,1615,1611,1608,1612,1614,1608,1614,1610,1609,1611,1615,1609,1615,1613,1616,1618,1619,1616,1619,1617,1620,1621,1623,1620,1623,1622,1616,1617,1621,1616,1621,1620,1618,1622,1623,1618,1623,1619,1616,1620,1622,1616,1622,1618,1617,1619,1623,1617,1623,1621,1624,1626,1627,1624,1627,1625,1628,1629,1631,1628,1631,1630,1624,1625,1629,1624,1629,1628,1626,1630,1631,1626,1631,1627,1624,1628,1630,1624,1630,1626,1625,1627,1631,1625,1631,1629,1632,1634,1635,1632,1635,1633,1636,1637,1639,1636,1639,1638,1632,1633,1637,1632,1637,1636,1634,1638,1639,1634,1639,1635,1632,1636,1638,1632,1638,1634,1633,1635,1639,1633,1639,1637,1640,1642,1643,1640,1643,1641,1644,1645,1647,1644,1647,1646,1640,1641,1645,1640,1645,1644,1642,1646,1647,1642,1647,1643,1640,1644,1646,1640,1646,1642,1641,1643,1647,1641,1647,1645,1648,1650,1651,1648,1651,1649,1652,1653,1655,1652,1655,1654,1648,1649,1653,1648,1653,1652,1650,1654,1655,1650,1655,1651,1648,1652,1654,1648,1654,1650,1649,1651,1655,1649,1655,1653,1656,1657,1673,1656,1673,1672,1657,1658,1674,1657,1674,1673,1658,1659,1675,1658,1675,1674,1659,1660,1676,1659,1676,1675,1660,1661,1677,1660,1677,1676,1661,1662,1678,1661,1678,1677,1662,1663,1679,1662,1679,1678,1663,1664,1680,1663,1680,1679,1664,1665,1681,1664,1681,1680,1665,1666,1682,1665,1682,1681,1666,1667,1683,1666,1683,1682,1667,1668,1684,1667,1684,1683,1668,1669,1685,1668,1685,1684,1669,1670,1686,1669,1686,1685,1670,1671,1687,1670,1687,1686,1671,1656,1672,1671,1672,1687,1671,1670,1669,1671,1669,1668,1671,1668,1667,1671,1667,1666,1671,1666,1665,1671,1665,1664,1671,1664,1663,1671,1663,1662,1671,1662,1661,1671,1661,1660,1671,1660,1659,1671,1659,1658,1671,1658,1657,1671,1657,1656,1672,1673,1674,1672,1674,1675,1672,1675,1676,1672,1676,1677,1672,1677,1678,1672,1678,1679,1672,1679,1680,1672,1680,1681,1672,1681,1682,1672,1682,1683,1672,1683,1684,1672,1684,1685,1672,1685,1686,1672,1686,1687,1688,1689,1705,1688,1705,1704,1689,1690,1706,1689,1706,1705,1690,1691,1707,1690,1707,1706,1691,1692,1708,1691,1708,1707,1692,1693,1709,1692,1709,1708,1693,1694,1710,1693,1710,1709,1694,1695,1711,1694,1711,1710,1695,1696,1712,1695,1712,1711,1696,1697,1713,1696,1713,1712,1697,1698,1714,1697,1714,1713,1698,1699,1715,1698,1715,1714,1699,1700,1716,1699,1716,1715,1700,1701,1717,1700,1717,1716,1701,1702,1718,1701,1718,1717,1702,1703,1719,1702,1719,1718,1703,1688,1704,1703,1704,1719,1703,1702,1701,1703,1701,1700,1703,1700,1699,1703,1699,1698,1703,1698,1697,1703,1697,1696,1703,1696,1695,1703,1695,1694,1703,1694,1693,1703,1693,1692,1703,1692,1691,1703,1691,1690,1703,1690,1689,1703,1689,1688,1704,1705,1706,1704,1706,1707,1704,1707,1708,1704,1708,1709,1704,1709,1710,1704,1710,1711,1704,1711,1712,1704,1712,1713,1704,1713,1714,1704,1714,1715,1704,1715,1716,1704,1716,1717,1704,1717,1718,1704,1718,1719,1720,1721,1729,1720,1729,1728,1721,1722,1730,1721,1730,1729,1722,1723,1731,1722,1731,1730,1723,1724,1732,1723,1732,1731,1724,1725,1733,1724,1733,1732,1725,1726,1734,1725,1734,1733,1726,1727,1735,1726,1735,1734,1727,1720,1728,1727,1728,1735,1727,1726,1725,1727,1725,1724,1727,1724,1723,1727,1723,1722,1727,1722,1721,1727,1721,1720,1728,1729,1730,1728,1730,1731,1728,1731,1732,1728,1732,1733,1728,1733,1734,1728,1734,1735,1736,1737,1745,1736,1745,1744,1737,1738,1746,1737,1746,1745,1738,1739,1747,1738,1747,1746,1739,1740,1748,1739,1748,1747,1740,1741,1749,1740,1749,1748,1741,1742,1750,1741,1750,1749,1742,1743,1751,1742,1751,1750,1743,1736,1744,1743,1744,1751,1743,1742,1741,1743,1741,1740,1743,1740,1739,1743,1739,1738,1743,1738,1737,1743,1737,1736,1744,1745,1746,1744,1746,1747,1744,1747,1748,1744,1748,1749,1744,1749,1750,1744,1750,1751,1752,1753,1761,1752,1761,1760,1753,1754,1762,1753,1762,1761,1754,1755,1763,1754,1763,1762,1755,1756,1764,1755,1764,1763,1756,1757,1765,1756,1765,1764,1757,1758,1766,1757,1766,1765,1758,1759,1767,1758,1767,1766,1759,1752,1760,1759,1760,1767,1759,1758,1757,1759,1757,1756,1759,1756,1755,1759,1755,1754,1759,1754,1753,1759,1753,1752,1760,1761,1762,1760,1762,1763,1760,1763,1764,1760,1764,1765,1760,1765,1766,1760,1766,1767,1768,1769,1777,1768,1777,1776,1769,1770,1778,1769,1778,1777,1770,1771,1779,1770,1779,1778,1771,1772,1780,1771,1780,1779,1772,1773,1781,1772,1781,1780,1773,1774,1782,1773,1782,1781,1774,1775,1783,1774,1783,1782,1775,1768,1776,1775,1776,1783,1775,1774,1773,1775,1773,1772,1775,1772,1771,1775,1771,1770,1775,1770,1769,1775,1769,1768,1776,1777,1778,1776,1778,1779,1776,1779,1780,1776,1780,1781,1776,1781,1782,1776,1782,1783,1784,1785,1801,1784,1801,1800,1785,1786,1802,1785,1802,1801,1786,1787,1803,1786,1803,1802,1787,1788,1804,1787,1804,1803,1788,1789,1805,1788,1805,1804,1789,1790,1806,1789,1806,1805,1790,1791,1807,1790,1807,1806,1791,1792,1808,1791,1808,1807,1792,1793,1809,1792,1809,1808,1793,1794,1810,1793,1810,1809,1794,1795,1811,1794,1811,1810,1795,1796,1812,1795,1812,1811,1796,1797,1813,1796,1813,1812,1797,1798,1814,1797,1814,1813,1798,1799,1815,1798,1815,1814,1799,1784,1800,1799,1800,1815,1799,1798,1797,1799,1797,1796,1799,1796,1795,1799,1795,1794,1799,1794,1793,1799,1793,1792,1799,1792,1791,1799,1791,1790,1799,1790,1789,1799,1789,1788,1799,1788,1787,1799,1787,1786,1799,1786,1785,1799,1785,1784,1800,1801,1802,1800,1802,1803,1800,1803,1804,1800,1804,1805,1800,1805,1806,1800,1806,1807,1800,1807,1808,1800,1808,1809,1800,1809,1810,1800,1810,1811,1800,1811,1812,1800,1812,1813,1800,1813,1814,1800,1814,1815,1816,1817,1829,1816,1829,1828,1817,1818,1830,1817,1830,1829,1818,1819,1831,1818,1831,1830,1819,1820,1832,1819,1832,1831,1820,1821,1833,1820,1833,1832,1821,1822,1834,1821,1834,1833,1822,1823,1835,1822,1835,1834,1823,1824,1836,1823,1836,1835,1824,1825,1837,1824,1837,1836,1825,1826,1838,1825,1838,1837,1826,1827,1839,1826,1839,1838,1827,1816,1828,1827,1828,1839,1827,1826,1825,1827,1825,1824,1827,1824,1823,1827,1823,1822,1827,1822,1821,1827,1821,1820,1827,1820,1819,1827,1819,1818,1827,1818,1817,1827,1817,1816,1828,1829,1830,1828,1830,1831,1828,1831,1832,1828,1832,1833,1828,1833,1834,1828,1834,1835,1828,1835,1836,1828,1836,1837,1828,1837,1838,1828,1838,1839,1840,1852,1853,1840,1853,1841,1841,1853,1854,1841,1854,1842,1842,1854,1855,1842,1855,1843,1843,1855,1856,1843,1856,1844,1844,1856,1857,1844,1857,1845,1845,1857,1858,1845,1858,1846,1846,1858,1859,1846,1859,1847,1847,1859,1860,1847,1860,1848,1848,1860,1861,1848,1861,1849,1849,1861,1862,1849,1862,1850,1850,1862,1863,1850,1863,1851,1851,1863,1852,1851,1852,1840,1852,1864,1865,1852,1865,1853,1853,1865,1866,1853,1866,1854,1854,1866,1867,1854,1867,1855,1855,1867,1868,1855,1868,1856,1856,1868,1869,1856,1869,1857,1857,1869,1870,1857,1870,1858,1858,1870,1871,1858,1871,1859,1859,1871,1872,1859,1872,1860,1860,1872,1873,1860,1873,1861,1861,1873,1874,1861,1874,1862,1862,1874,1875,1862,1875,1863,1863,1875,1864,1863,1864,1852,1864,1876,1877,1864,1877,1865,1865,1877,1878,1865,1878,1866,1866,1878,1879,1866,1879,1867,1867,1879,1880,1867,1880,1868,1868,1880,1881,1868,1881,1869,1869,1881,1882,1869,1882,1870,1870,1882,1883,1870,1883,1871,1871,1883,1884,1871,1884,1872,1872,1884,1885,1872,1885,1873,1873,1885,1886,1873,1886,1874,1874,1886,1887,1874,1887,1875,1875,1887,1876,1875,1876,1864,1876,1888,1889,1876,1889,1877,1877,1889,1890,1877,1890,1878,1878,1890,1891,1878,1891,1879,1879,1891,1892,1879,1892,1880,1880,1892,1893,1880,1893,1881,1881,1893,1894,1881,1894,1882,1882,1894,1895,1882,1895,1883,1883,1895,1896,1883,1896,1884,1884,1896,1897,1884,1897,1885,1885,1897,1898,1885,1898,1886,1886,1898,1899,1886,1899,1887,1887,1899,1888,1887,1888,1876,1888,1900,1901,1888,1901,1889,1889,1901,1902,1889,1902,1890,1890,1902,1903,1890,1903,1891,1891,1903,1904,1891,1904,1892,1892,1904,1905,1892,1905,1893,1893,1905,1906,1893,1906,1894,1894,1906,1907,1894,1907,1895,1895,1907,1908,1895,1908,1896,1896,1908,1909,1896,1909,1897,1897,1909,1910,1897,1910,1898,1898,1910,1911,1898,1911,1899,1899,1911,1900,1899,1900,1888,1900,1912,1913,1900,1913,1901,1901,1913,1914,1901,1914,1902,1902,1914,1915,1902,1915,1903,1903,1915,1916,1903,1916,1904,1904,1916,1917,1904,1917,1905,1905,1917,1918,1905,1918,1906,1906,1918,1919,1906,1919,1907,1907,1919,1920,1907,1920,1908,1908,1920,1921,1908,1921,1909,1909,1921,1922,1909,1922,1910,1910,1922,1923,1910,1923,1911,1911,1923,1912,1911,1912,1900,1912,1924,1925,1912,1925,1913,1913,1925,1926,1913,1926,1914,1914,1926,1927,1914,1927,1915,1915,1927,1928,1915,1928,1916,1916,1928,1929,1916,1929,1917,1917,1929,1930,1917,1930,1918,1918,1930,1931,1918,1931,1919,1919,1931,1932,1919,1932,1920,1920,1932,1933,1920,1933,1921,1921,1933,1934,1921,1934,1922,1922,1934,1935,1922,1935,1923,1923,1935,1924,1923,1924,1912,1924,1936,1937,1924,1937,1925,1925,1937,1938,1925,1938,1926,1926,1938,1939,1926,1939,1927,1927,1939,1940,1927,1940,1928,1928,1940,1941,1928,1941,1929,1929,1941,1942,1929,1942,1930,1930,1942,1943,1930,1943,1931,1931,1943,1944,1931,1944,1932,1932,1944,1945,1932,1945,1933,1933,1945,1946,1933,1946,1934,1934,1946,1947,1934,1947,1935,1935,1947,1936,1935,1936,1924,1936,1948,1949,1936,1949,1937,1937,1949,1950,1937,1950,1938,1938,1950,1951,1938,1951,1939,1939,1951,1952,1939,1952,1940,1940,1952,1953,1940,1953,1941,1941,1953,1954,1941,1954,1942,1942,1954,1955,1942,1955,1943,1943,1955,1956,1943,1956,1944,1944,1956,1957,1944,1957,1945,1945,1957,1958,1945,1958,1946,1946,1958,1959,1946,1959,1947,1947,1959,1948,1947,1948,1936,1948,1960,1961,1948,1961,1949,1949,1961,1962,1949,1962,1950,1950,1962,1963,1950,1963,1951,1951,1963,1964,1951,1964,1952,1952,1964,1965,1952,1965,1953,1953,1965,1966,1953,1966,1954,1954,1966,1967,1954,1967,1955,1955,1967,1968,1955,1968,1956,1956,1968,1969,1956,1969,1957,1957,1969,1970,1957,1970,1958,1958,1970,1971,1958,1971,1959,1959,1971,1960,1959,1960,1948,1960,1972,1973,1960,1973,1961,1961,1973,1974,1961,1974,1962,1962,1974,1975,1962,1975,1963,1963,1975,1976,1963,1976,1964,1964,1976,1977,1964,1977,1965,1965,1977,1978,1965,1978,1966,1966,1978,1979,1966,1979,1967,1967,1979,1980,1967,1980,1968,1968,1980,1981,1968,1981,1969,1969,1981,1982,1969,1982,1970,1970,1982,1983,1970,1983,1971,1971,1983,1972,1971,1972,1960,1972,1984,1985,1972,1985,1973,1973,1985,1986,1973,1986,1974,1974,1986,1987,1974,1987,1975,1975,1987,1988,1975,1988,1976,1976,1988,1989,1976,1989,1977,1977,1989,1990,1977,1990,1978,1978,1990,1991,1978,1991,1979,1979,1991,1992,1979,1992,1980,1980,1992,1993,1980,1993,1981,1981,1993,1994,1981,1994,1982,1982,1994,1995,1982,1995,1983,1983,1995,1984,1983,1984,1972,1984,1996,1997,1984,1997,1985,1985,1997,1998,1985,1998,1986,1986,1998,1999,1986,1999,1987,1987,1999,2e3,1987,2e3,1988,1988,2e3,2001,1988,2001,1989,1989,2001,2002,1989,2002,1990,1990,2002,2003,1990,2003,1991,1991,2003,2004,1991,2004,1992,1992,2004,2005,1992,2005,1993,1993,2005,2006,1993,2006,1994,1994,2006,2007,1994,2007,1995,1995,2007,1996,1995,1996,1984,1996,2008,2009,1996,2009,1997,1997,2009,2010,1997,2010,1998,1998,2010,2011,1998,2011,1999,1999,2011,2012,1999,2012,2e3,2e3,2012,2013,2e3,2013,2001,2001,2013,2014,2001,2014,2002,2002,2014,2015,2002,2015,2003,2003,2015,2016,2003,2016,2004,2004,2016,2017,2004,2017,2005,2005,2017,2018,2005,2018,2006,2006,2018,2019,2006,2019,2007,2007,2019,2008,2007,2008,1996,2008,2020,2021,2008,2021,2009,2009,2021,2022,2009,2022,2010,2010,2022,2023,2010,2023,2011,2011,2023,2024,2011,2024,2012,2012,2024,2025,2012,2025,2013,2013,2025,2026,2013,2026,2014,2014,2026,2027,2014,2027,2015,2015,2027,2028,2015,2028,2016,2016,2028,2029,2016,2029,2017,2017,2029,2030,2017,2030,2018,2018,2030,2031,2018,2031,2019,2019,2031,2020,2019,2020,2008,2020,1840,1841,2020,1841,2021,2021,1841,1842,2021,1842,2022,2022,1842,1843,2022,1843,2023,2023,1843,1844,2023,1844,2024,2024,1844,1845,2024,1845,2025,2025,1845,1846,2025,1846,2026,2026,1846,1847,2026,1847,2027,2027,1847,1848,2027,1848,2028,2028,1848,1849,2028,1849,2029,2029,1849,1850,2029,1850,2030,2030,1850,1851,2030,1851,2031,2031,1851,1840,2031,1840,2020,2032,2034,2035,2032,2035,2033,2036,2037,2039,2036,2039,2038,2032,2033,2037,2032,2037,2036,2034,2038,2039,2034,2039,2035,2032,2036,2038,2032,2038,2034,2033,2035,2039,2033,2039,2037,2040,2042,2043,2040,2043,2041,2044,2045,2047,2044,2047,2046,2040,2041,2045,2040,2045,2044,2042,2046,2047,2042,2047,2043,2040,2044,2046,2040,2046,2042,2041,2043,2047,2041,2047,2045,2048,2049,2055,2048,2055,2054,2049,2050,2056,2049,2056,2055,2050,2051,2057,2050,2057,2056,2051,2052,2058,2051,2058,2057,2052,2053,2059,2052,2059,2058,2053,2048,2054,2053,2054,2059,2053,2052,2051,2053,2051,2050,2053,2050,2049,2053,2049,2048,2054,2055,2056,2054,2056,2057,2054,2057,2058,2054,2058,2059],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]];function mc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d"),r=3102904;t(s,n,e,()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);let a=new qn(i);return a.colorSpace=Ft,a.anisotropy=4,a}function Hs(n,e,t,i,s,r,o=1){n.lineWidth=o,n.strokeStyle=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke()}function d4(n,e,t,i){let s=n.createImageData(e,t),r=new Float32Array(e*t);for(let o of[242,79,28,9,3,1]){let a=Math.ceil(e/o)+2,l=Float32Array.from({length:a*(2+Math.ceil(t/o))},()=>i()-.5),c=o>20?1:.63;for(let u=0,h=0;u<t;u++){let f=Math.floor(u/o)*a,d=u%o/o;for(let m=0;m<e;m++,h++){let x=f+Math.floor(m/o),g=m%o/o;r[h]+=c*((l[x]*(1-g)+l[x+1]*g)*(1-d)+(l[x+a]*(1-g)+l[x+a+1]*g)*d)}}}for(let o=0,a=0;o<t;o++)for(let l=0;l<e;l++,a++){let c=r[a],u=t*.568+1.4*c+Math.sin(l*.014),h=o>u,f=1-Math.pow(Math.abs(2*o/t-1),9)*.32,m=c<-.83+.32*Math.abs(o/t-.5)+.28*Math.exp(-Math.abs(o-u)*.09)?c<-1.06?[83,78,72]:[151,133,110]:h?[54,103,97]:[165,169,149],x=(1+.28*c+(i()-.5)*.13)*f;for(let g=0;g<3;g++)s.data[4*a+g]=m[g]*x;s.data[4*a+3]=255}n.putImageData(s,0,0);for(let o=0;o<230;o++){let a=e*i(),l=t*i()*.7;Hs(n,a,l,a+i()*2,l+20+i()**4*300,"#45352e14",i()*4)}for(let o=0;o<26;o++){let a=e*i(),l=i()*t*.85,c=(i()-.5)*6;for(let u=0;u<60;u++){let h=a+c+(i()-.5)*9,f=l+i()*6;Hs(n,a+1,l,h+1,f,"#dbd0be55",1.4),Hs(n,a,l,h,f,"#32292699",1.58-u*.02),a=h,l=f,i()<.08&&(c=-c)}}Hs(n,0,t*.561,e,t*.561,"#293e37c9",4)}function p4(n,e,t,i){n.fillStyle="#291f1b",n.fillRect(0,0,e,t);for(let s=0;s<26;s++)for(let r=-1;r<6;r++){let o=r*200+s%3*67,a=s*40;n.fillStyle="hsl("+(21+i()*8)+" 26% "+(22+i()*14)+"%)",n.fillRect(o,a,199,39);for(let l=0;l<25;l++){let c=o+i()*58,u=a+i()*36;Hs(n,c,u,c+i()*134,u+i()*2,"#24170e35",.5+i())}}}function m4(n,e,t,i){n.fillStyle="#542b2b",n.fillRect(0,0,e,t);let s=(r,o,a,l)=>{n.fillStyle=l,n.beginPath(),n.moveTo(r-a,o),n.lineTo(r,o-a),n.lineTo(r+a,o),n.lineTo(r,o+a),n.fill()};for(let r=0;r<7;r++)n.strokeStyle=["#2b2523","#c0a077","#86533f","#393e42"][r%4],n.lineWidth=r===3?18:4,n.strokeRect(7+r*10,7+r*10,e-14-r*20,t-14-r*20);for(let r=30;r<e;r+=32)for(let o of[37,t-37])s(r,o,8,"#c19364");for(let r=37;r<t;r+=32)for(let o of[37,e-37])s(o,r,8,"#c19364");for(let r=95;r<e-75;r+=45)for(let o=98;o<t-70;o+=45)s(r,o,9,"#905444");for(let r of[e*.235,e*.5,e*.765]){for(let[o,a]of[[132,"#aa7d53"],[125,"#242b31"],[110,"#7d4135"],[95,"#d1ab7c"],[76,"#372c26"],[55,"#4b5854"],[29,"#dbba85"]])s(r,t/2,o,a);for(let o=0;o<8;o++)s(r+54*Math.sin(o*.785),t/2+54*Math.cos(o*.785),9,"#822d22")}for(let r=0;r<t;r+=2)Hs(n,0,r,e,r,"#1c161655",1);for(let r=0;r<7e3;r++)n.fillRect(i()*e,i()*t,1+i()*4,.7)}function g4(n,e,t){n.fillStyle="#dfceac",n.fillRect(0,0,e,t),n.fillStyle="#822e1e",n.fillRect(0,0,e,63),n.fillStyle="#eddcb3",n.font="bold 30px monospace",n.fillText("1989   /   XI",17,44),n.fillStyle="#814028",n.font="bold 182px serif",n.fillText("17",38,225),Hs(n,25,245,e-25,245,"#91684d",3),n.font="bold 22px monospace",n.fillText("П Я Т Н И Ц А",25,279),n.fillStyle="#476059",n.font="18px monospace";for(let i=0;i<30;i++)n.fillText((i+1).toString(),20+32*((i+2)%7),323+23*Math.floor((i+2)/7))}function Zf(n,{wall:e,desk:t}){let i=new jt;i.name="Block 17 / 1989",n.add(i);let s=mc(1536,1024,d4),r=mc(1024,1024,p4),o=mc(1024,600,m4),a=mc(256,448,g4),l=t.material.color.clone(),c=e.material,u=new ut({map:s,bumpMap:s,bumpScale:.003,roughness:.97}),h=new ut({map:r,bumpMap:r,bumpScale:.003,roughness:.72}),f=new ut({map:o,roughness:1}),d=new Map,m=new Map;function x(W){return W?.isMaterial?W:(d.has(W)||d.set(W,new ut({color:W,roughness:.74})),d.get(W))}function g(W,me,de,X,ne,ue=0,ge=0,_e=0){let Ie=x(ne),He=W.index?W.toNonIndexed():W;He!==W&&W.dispose(),He.rotateX(ue),He.rotateY(ge),He.rotateZ(_e),He.translate(me,de,X),m.has(Ie)||m.set(Ie,[]),m.get(Ie).push(He)}function p(W,me,de,X,ne,ue,ge,_e=0,Ie=0){g(_e?new Fn(X,ne,ue,2,_e):new Ct(X,ne,ue),W,me,de,ge,0,Ie)}function b(W,me,de){g(new Zn(new Dn(W.map(X=>new O(...X))),32,me,10),0,0,0,de)}let _=11378816,v=4796455,T=4739147,A=9597013;p(0,.525,-.556,4.2,2.65,.04,u),p(0,.525,3.69,4.2,2.65,.055,u);for(let W of[-1,1])p(W*2.058,.525,1.57,.044,2.65,4.22,u),p(W*2.017,-.733,1.57,.04,.105,4.2,v),p(W*2.004,1.786,1.57,.067,.075,4.2,_);p(0,-.809,1.57,4.12,.05,4.22,h),p(0,1.85,1.57,4.12,.044,4.22,10393991),p(0,-.727,3.63,4.11,.108,.038,v),p(-.1,-.779,1.631,2.08,.012,2.92,f,.004);for(let W of[-.89,.89])p(W,-.61,-.007,.137,.35,.82,v);let w=new ut({emissive:16748873,emissiveIntensity:.88,color:7357999});p(1.26,.245,3.62,1.055,2.105,.09,v,.008),p(1.266,.225,3.558,.904,1.99,.04,w),p(1.27,.237,3.544,.897,1.965,.067,7163964,.006);for(let W of[-.25,.703])p(1.27,W,3.504,.702,.753,.032,5585711,.012),p(1.27,W,3.478,.647,.692,.026,7952962,.018);p(.914,.215,3.475,.052,.178,.025,A,.006),p(.962,.245,3.43,.131,.024,.026,_,.01),p(1.28,.847,3.451,.091,.045,.019,T,.012),p(1.256,1.421,3.608,.367,.134,.056,T,.022),p(1.256,1.421,3.549,.317,.103,.084,w,.032);for(let W=0;W<7;W++)p(1.132+W*.041,1.421,3.501,.007,.102,.015,T);for(let W of[-1,1])p(1.256,1.421+.035*W,3.501,.315,.006,.014,T);b([[1.418,1.427,3.59],[1.654,1.449,3.59],[1.695,1.234,3.59],[1.715,.802,3.59],[1.718,.232,3.59]],.008,T),p(1.716,.212,3.593,.103,.122,.057,A,.009),p(1.716,.207,3.556,.048,.062,.029,_,.006);let R=new $e(new Ct(.013,1.78,.013),x(1512725));R.position.set(.818,.134,3.522),R.visible=!1,i.add(R);for(let W of[.2,1.44])p(1.788,.216,W,.447,2.011,.046,v,.005);for(let W=0;W<6;W++)p(1.79,-.74+W*.389,.82,.45,.038,1.28,6044715,.006);for(let W=0;W<5;W++)for(let me=0;me<14;me++){if(me>=9&&W===3||me<6&&W===1)continue;let de=.204+.102*Math.abs(Math.sin(me*8.2+W)),X=.291+me*.081;p(1.74,-.72+W*.389+de*.5,X,.26,de,.072,[6896949,5328438,3424322,2572871,7758410][(me+2*W)%5],.004),p(1.605,-.72+W*.389+de*.72,X,.009,.021,.052,A)}p(-.456,.776,3.622,2.18,1.31,.023,f),p(-.456,.776,3.6,2.181,1.308,.019,f,0,Math.PI);for(let W=0;W<54;W++)p(-1.5+W*.039,.095,3.593,.012,.071,.008,11965811);for(let W=0;W<4;W++)p(-1.29+.54*W,-.676,3.15,.082,.212,.39,v);p(-.46,-.504,3.147,2.03,.21,.782,v,.03);for(let W=0;W<3;W++){let me=-1.087+.63*W;p(me,-.336,3.072,.629,.184,.691,6705995,.057),p(me,-.101,3.421,.627,.574,.166,6048576,.061);for(let de=0;de<3;de++)p(me-.164+.164*de,-.068,3.333,.017,.017,.024,v,.008)}for(let W of[-1.502,.582])p(W,-.26,3.138,.157,.478,.825,4404785,.055);for(let W of[-1.087,-.457,.173])p(W,-.298,2.731,.583,.008,.011,9794652,.004),p(W,.16,3.406,.571,.009,.021,8873048,.003);g(new Fn(.43,.39,.172,3,.082),.272,-.042,3.139,f,-.2,.328,.176),g(new Fn(.39,.41,.128,3,.06),-.984,-.061,3.183,3426382,-.23,-.151,-.221),p(-1.767,-.29,2.018,.501,.956,1.452,3619379,.012),p(-1.754,.214,2.018,.552,.076,1.49,A,.006);for(let W=0;W<3;W++)p(-1.504,-.284,1.544+W*.474,.041,.82,.447,6705472,.008),p(-1.47,-.184,1.694+W*.474,.043,.144,.031,_);p(-1.99,.872,2.054,.101,1.055,.81,v,.016),p(-1.923,.872,2.054,.038,.974,.746,6585471,.018);let M=3296850;b([[-1.9,1.354,2.328],[-1.9,1.199,2.187],[-1.9,.991,2.231],[-1.9,.804,2.154],[-1.9,.749,2.031]],.003,M),b([[-1.9,.989,2.23],[-1.9,.937,2.273],[-1.9,.817,2.355],[-1.9,.771,2.407]],.002,M);for(let W=0;W<3;W++){let me=1.674+.112*W,de=.347+.016*W;g(new ai(.038,.04,de-.251,18),-1.763,(de+.251)/2,me,2444098),g(new ai(.024,.038,.029,18),-1.763,de+.014,me,2444098),g(new ai(.017,.017,.044,18),-1.763,de+.043,me,2444098),g(new ai(.02,.02,.02,18),-1.763,de+.067,me,A),g(new ai(.04,.041,.059,18),-1.763,de-.047,me,_)}for(let W=0;W<3;W++)p(-1.722,.266+W*.037,2.342,.26,.036,.28,6830632,.003,.07*W),p(-1.716,.266+W*.037,2.342,.257,.026,.267,_,0,.07*W);let[S,U,B]=Yf,J=new nt(S.map(W=>W/1e4),3);for(let[W,me]of[[[0,1,2],8622472],[[3,4],T],[[5,6,10],A],[[7,8,9],7744540]]){let de=new xt;de.setAttribute("position",J.clone());let X=[];B.forEach((ue,ge)=>{W.includes(ue)&&X.push(U[3*ge],U[3*ge+1],U[3*ge+2])}),de.setIndex(X),de.computeVertexNormals();let ne=new $e(de,new ut({color:me,roughness:.74,metalness:.24}));ne.position.set(-1.89,-.699,.935),ne.rotation.y=Math.PI/2,ne.name="District radiator / Bob",i.add(ne)}for(let W of[-.634,-.14])b([[-1.89,W,.985],[-1.89,W,1.115],[-1.896,W-.04,1.22],[-1.898,W-.042,1.465]],.016,T);b([[-1.89,-.79,1.13],[-1.89,.13,1.13],[-1.89,1.2,1.13],[-1.89,1.85,1.13]],.015,T),b([[.16,1.81,1.45],[.16,1.67,1.45],[.16,1.51,1.45],[.16,1.42,1.45]],.005,T),g(new ai(.058,.28,.2,36),.16,1.36,1.45,3299162);let N=new ut({color:_,emissive:15319187,emissiveIntensity:.4});g(new As(.064,16,12),.16,1.259,1.45,N),p(1.177,.457,-.462,.335,.531,.045,v,.01);let Z=new ut({map:a,roughness:.93});p(1.177,.444,-.431,.31,.478,.03,Z),b([[-.02,.76,-.48],[.34,.685,-.48],[.719,.694,-.48],[1.4,.8,-.48],[1.95,.746,-.48]],.006,2303779);for(let[W,me]of[[.02,.751],[.34,.685],[.719,.694],[1.4,.8],[1.915,.753]])p(W,me,-.479,.016,.046,.024,T);for(let W of[.014,.04])p(W,.691,-.483,.012,2.22,.012,4804162);p(1.722,.31,-.45,.166,.208,.101,6651512,.016),p(1.722,.308,-.385,.091,.135,.048,3223336,.009),p(1.722,.321,-.344,.066,.076,.05,_,.008);for(let[W,me]of m){let de=new $e(cc(me),W);de.receiveShadow=!0,i.add(de),me.forEach(X=>X.dispose())}let z=new Qt(9161706,.85,4.6,2);z.position.set(-1.32,.37,.81);let k=new Qt(16749914,.41,1.93,2);k.position.set(1.02,-.586,3.042);let q=new Qt(16757353,.56,2.36,2);q.position.set(1.184,1.313,3.224);let I=new Qt(14070673,.73,3.7,2);I.position.set(.16,1.186,1.45),n.add(z,k,I,q);let K=t.material.roughness;function oe(W,me){i.visible=me||W,e.visible=!W,t.material.color.copy(l).multiplyScalar(W?.44:1),t.material.roughness=W?.93:K,z.visible=k.visible=I.visible=q.visible=me||W}function ye(W,me,de,X,ne){if(!i.visible)return;z.color.set(me),z.intensity=.94;let ge=!ne&&(de==="footsteps"&&X<3.6||de==="knock"&&X<1.92)?Math.min(1,X*4,((de==="knock"?1.92:3.6)-X)*3):0;R.visible=ge>.28,k.intensity=.76*W*(1-.97*ge),q.intensity=.894*W*(1-.56*ge),I.intensity=.74*W,N.emissiveIntensity=.57*W,w.emissiveIntensity=1.5*W*(1-.57*ge)}return{apply:oe,light:ye,dispose(){n.remove(z,k,I,q,i);let W=new Set([a,s,o,r,c]);i.traverse(me=>{me.isMesh&&(W.add(me.geometry),W.add(me.material))}),W.delete(c);for(let me of W)me.dispose()}}}function $f(n){let e=n;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Jf(n,e,t=!1){let{ctx:i,map:s}=Kn(n,e),r=$f(4786),o=n,a=e;t&&(i.translate(n,0),i.rotate(Math.PI/2),o=e,a=n),i.fillStyle=t?"#794535":"#95543b",i.fillRect(0,0,o,a);let l=a/(t?45:8);for(let c=0;c<a-.01;c+=l){let u=t?r()*.28:.06+r()*.18;i.fillStyle="rgba(20,6,6,"+u+")",i.fillRect(0,c,o,l),i.save(),i.beginPath(),i.rect(0,c,o,l),i.clip();let h=r()*o,f=c+r()*l;for(let d=0;d<l*5;d++){let m=c+r()*l,x=r()*o*1.35-o*.35,g=r()**2*o*.75+21;i.beginPath(),i.strokeStyle=r()<.46?"rgba(246,192,132,.12)":"rgba(46,12,2,.19)",i.lineWidth=.2+r()*1.23;for(let p=0;p<g;p+=9){let b=x+p,_=(b-h)*.004,v=(m-f)/l;i.lineTo(b,m+Math.sin(b*.01+m*.063)*1.5+Math.cos(b*.015+m*.12)+33*v*Math.exp(-_*_-5*v*v)+Math.sin(b*.064)*.47)}i.stroke()}if(i.restore(),t){let d=i.createLinearGradient(0,c,0,c+l);for(let[m,x]of[[0,"#1c0d0aee"],[.047,"#120602cc"],[.081,"#19080377"],[.23,"#c581560a"],[.68,"#ffb88612"],[.9,"#ffca8530"],[.96,"#ffbf853f"],[1,"#341606dd"]])d.addColorStop(m,x);i.fillStyle=d,i.fillRect(0,c,o,l)}else i.fillStyle="#280f0cc0",i.fillRect(0,c,o,1.4),i.fillStyle="#e7ae8266",i.fillRect(0,c+1.6,o,1.2)}for(let c=0;c<o*a/22;c++)i.fillStyle=r()<.55?"#ffe9b528":"#0a01053a",i.fillRect(r()*o,r()*a,r()*5+.3,r()*1.5);return s.anisotropy=8,s}function x4(){let{ctx:n,map:e}=Kn(768,896),t=$f(945),i=n.createLinearGradient(0,0,0,896);i.addColorStop(0,"#16263d"),i.addColorStop(.53,"#418793"),i.addColorStop(1,"#112127"),n.fillStyle=i,n.fillRect(0,0,768,896);for(let s=0;s<16;++s){let r=s*58,o=176+t()*330;n.fillStyle=t()<.5?"#162131":"#0a1622",n.fillRect(r,896-o,72,540);for(let a=0;a<4;++a)for(let l=0;l<15;++l)t()>.21||(n.fillStyle=t()<.7?"#90bfc1":"#ffe6a9",n.shadowColor=n.fillStyle,n.shadowBlur=16,n.fillRect(r+a*16+4,911-o+l*26,8,11),n.shadowBlur=0)}return e}function y4(){let{ctx:n,map:e}=Kn(2048,1024);n.fillStyle="#fff",n.fillRect(0,0,2048,1024),n.translate(1024,512),n.scale(1024,1024);function t(i,s,r,o,a,l,c){n.save(),n.translate(i,s),n.rotate(a),n.filter="blur("+l+"px)",n.fillStyle="rgba(14,3,5,"+c+")",n.beginPath(),n.roundRect(-r/2,-o/2,r,o,Math.min(r,o)*.15),n.fill(),n.restore()}for(let[i,s,r,o,a]of[[-.36,-.049,.6,.37,-.435],[.248,.313,.526,.202,.105],[.232,.013,.092,.092,0],[.413,-.075,.145,.041,.24],[.621,-.14,.176,.04,.5],[.65,.18,.18,.121,.22]])t(i,s,r*1.06,o*1.09,a,26,.66),t(i,s,r*.98,o*.98,a,6,.86);return t(0,-.483,2,.13,0,47,.95),e.colorSpace=$n,e}function v4(n){let e=new is,t=13943195,i=5849397,s=4404010;e.box("rubber",1907481,0,0,5,144,254,15,7),e.box("resin",t,0,0,26,144,253,42,12),e.box("resin",11377527,0,2,47,135,237,6,4),e.box("resin",t,0,0,51,133,234,7,5),e.box("rubber",s,30,-5,55,60,78,3,2);for(let o=0;o<12;o++){let a=12+o%3*18,l=22-Math.floor(o/3)*18;e.box("resin",o===11?10893600:10128241,a,l,59,15.2,15,7,2),e.mark("123456789*0#"[o],16773076,a,l,62.6,6,8)}e.box("steel",8216893,30,51,56,60,20,3,1),e.box("resin",15981997,30,51,58,56,16,2),e.mark("EXT.   317",s,30,51,59.15,44,10);for(let o=0;o<5;o++)e.box("rubber",s,30,-65-o*5,55,47,1.9,1.9,.65);e.box("pilot",14102549,31,86,56,25,7,4,2);for(let o of[-1,1]){let a=o*89;e.box("rubber",s,-34,a,55,58,60,12,6),e.box("resin",t,-34,a,76,61,64,43,12),e.box("resin",12035714,-34,a,61,62,62,3,1),e.turn("resin",11179894,-34,a,49,[[24,0],[27,4],[27,8],[23,10]],wt)}for(let o=0;o<21;o++){let a=(o-10)*.1;o||e.tube("resin",15256994,22,[[-34,-98,88],[-34,-58,94],[-34,0,99],[-34,58,94],[-34,98,88]],32,20),o>=3&&o<=17&&e.box("resin",11244916,-34,a*78,77-a*a*8,25,2.4,6,1)}let r=[];for(let o=0;o<=380;o++){let a=o/380,l=a*2*Math.PI*38;r.push([-34+70*a+.7*Math.sin(a*6)+6*Math.cos(l)*Math.cos(a*Math.PI),-120-144*Math.sin(a*Math.PI)+6*Math.cos(l)*Math.sin(a*Math.PI),75-40*a+6*Math.sin(l)])}return e.tube("rubber",i,2.4,r,450,6),e.box("rubber",i,-32,-123,75,10,15,10,2),e.tube("resin",i,3.8,[[0,120,14],[0,178,11],[0,275,10],[0,560,11]]),e.bake(),e.group.position.set(.731,.474,-.505),e.group.name="Extension 317",n.add(e.group),o=>{e.mesh.pilot.material.emissiveIntensity=o?8:.07,e.group.rotation.z=o?.005:0}}function Kf(n){let e=[];function t(f,d,m,x,g,p,b,_=.68,v=0){let T=new $e(v?new Fn(f,d,m,2,v):new Ct(f,d,m),new ut({color:b,roughness:_}));return T.position.set(x,g,p),T.castShadow=T.receiveShadow=!0,n.add(T),T}function i(f,d,m){e.push(d),Object.assign(f.material,{map:d,bumpMap:d,bumpScale:m})}let s=t(3.2,2,.04,0,.68,-.534,14732986,.71);i(s,Jf(2048,1024,!0),.0032);let r=t(2,.055,1,0,-.0275,0,15982028,.355,.009);i(r,Jf(2048,1024),82e-5);let o=y4();e.push(o),r.material.aoMap=o,r.material.aoMapIntensity=1,r.material.roughnessMap=r.material.map,r.material.roughness=1.06,t(2,.007,.98,0,-.043,.014,5581853,.36,.003),t(1.95,.49,.935,0,-.307,-.008,3152921,.82,.006);for(let f=-1;f<=1;f++){let d=f*.637,m=t(.627,.24,.048,d,-.187,.463,6961450,.6,.005);m.material.map=r.material.map,t(.189,.049,.016,d,-.128,.49,10251322,.38,.005).material.metalness=.72,t(.155,.024,.024,d,-.13,.507,4534563,.32,.005)}t(2,.031,.023,0,.016,-.488,3284761,.37,.004);let a=t(.98,1.05,.023,-.93,.648,-.478,2111566);a.castShadow=!1;let l=x4();e.push(l),a.material.emissive.set(13762303),a.material.emissiveMap=l;for(let f=0;f<16;f++){let d=t(1.03,.024,.05,-.93,.172+f*.061,-.426,2368809);d.rotation.x=-.27}for(let f=0;f<2;f++)t(.044,1.085,.102,-1.445+f*1.022,.64,-.437,2694941,.51,.002);t(1.095,.035,.16,-.934,.115,-.44,6044715,.54,.003);for(let f=0;f<2;f++)t(.003,.945,.005,-.55-f*.296,.627,-.397,6640709);for(let f=0;f<6;f++)t(.201,.0019,.124,.671+f*.002,.002+f*.0017,.182,15652006).rotation.y=-.09-f*.031;let c=t(.061,.014,.038,.679,.02,.204,7483942,.47,.003);c.rotation.y=.27;let u=new $e(new Yn([[.016,0],[.016,.005],[.009,.013],[.007,.036],[.019,.043],[.022,.052],[.018,.066],[0,.071]].map(([f,d])=>new Te(f,d)),28),new ut({color:6501921,roughness:.36}));u.position.set(.679,.027,.204),u.castShadow=!0,n.add(u);let h=v4(n);return{panes:a,ring:h,wall:s,desk:r,dispose(){for(let f of e)f.dispose()}}}var _4=`
 varying vec2 uv0;
 void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,b4=`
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
`,M4=`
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
`;function jf(n,e){let t=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new Rt({uniforms:t,vertexShader:_4,fragmentShader:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Qf(n){let e=n.extensions.has("EXT_color_buffer_float")?ns:An,t=new ws(1,1),i=new ln(1,1,{type:e,depthTexture:t,samples:Math.min(4,n.capabilities.maxSamples)}),s=[4,12,30].map(()=>new ln(1,1,{type:e,depthBuffer:!1})),r=jf(b4,{frame:null,px:new Te,first:1}),o=jf(M4,{frame:i.texture,zbuf:t,px:new Te,day:0,clock:0,grain:0,focal:1.55,exposure:1,tight:s[0].texture,mid:s[1].texture,haze:s[2].texture}),a=new $e(new It(2,2),o);a.frustumCulled=!1;let l=new Li(-1,1,1,-1,0,1),c=new Te;function u(){n.getDrawingBufferSize(c),i.setSize(c.x,c.y),s.forEach((f,d)=>{let m=[4,12,30][d];f.setSize(Math.ceil(c.x/m),Math.ceil(c.y/m))}),o.uniforms.px.value.set(1/c.x,1/c.y)}function h(f,d,m,x,g){n.setRenderTarget(i),n.render(f,d);let p=i;a.material=r;for(let _ of s){let v=r.uniforms;v.px.value.set(1.38/p.width,1.38/p.height),v.frame.value=p.texture,v.first.value=+(p===i),n.setRenderTarget(_),n.render(a,l),p=_}let b=o.uniforms;b.clock.value=g.steady?0:x*.001,b.day.value=+g.day,b.grain.value=g.steady?.018:.044,b.exposure.value=g.flatStyle==="aged"?g.day?.74:.92:g.day?.84:1.11,b.focal.value=m,a.material=o,n.setRenderTarget(null),n.render(a,l)}return{resize:u,render:h,dispose(){a.geometry.dispose(),o.dispose(),r.dispose(),i.dispose(),t.dispose(),s.forEach(f=>f.dispose())}}}function ed(n,e,t,i,s,r){let o=new oc({antialias:!1,alpha:!1,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=cl,n.append(o.domElement);let a=new Ss,l=new Vt(26,1,.025,9),c=new lc,u=new Ur(o),h=u.fromScene(c,.04);a.environment=h.texture,c.dispose(),u.dispose(),a.background=new Xe("#100c0d");let f=Wf(),d=Bf(a),m=Kf(a),x=Qf(o),g=Zf(a,m),p=gf(a),b=xf(a,m.panes),_=qf();a.add(_.group);let v=new $e(new Ct(.251,.017,.066),new ut({color:2367003}));v.position.set(0,-.0085,-.039),_.group.add(v);let T=new No(10201561,8479310,.25),A=new Di(8900351,.88);A.position.set(-1.3,1.35,-1.7);let w=new Er(16759672,1,1.88,.97,.74,2);w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.camera.near=.04,w.shadow.camera.far=2.3,w.shadow.bias=-2e-4,w.shadow.normalBias=.0011;let R=new Qt(16751197,.06,.93,2),M=new Er(16760689,.74,1.36,.705,.73,2);M.castShadow=!0,M.shadow.mapSize.set(512,512),M.shadow.camera.near=.08,M.shadow.bias=-4e-4,M.shadow.normalBias=.001;let S=new Qt(16756057,.12,.87,2),U=new Qt(4441054,.13,1.22,2);U.position.set(-.775,.56,-.11);let B=new Qt(16760713,.22,1.15,2);B.position.set(.47,.37,.025);let J=new Qt(6807020,.048,1.35,2);J.position.set(.012,.43,.115);let N=new Di(16768437,0);N.target.position.set(.03,0,.12),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),Object.assign(N.shadow.camera,{left:-1.45,right:1.45,top:1.1,bottom:-1.1,near:.06,far:5}),N.shadow.camera.updateProjectionMatrix(),N.shadow.bias=-2e-4,N.shadow.normalBias=8e-4,N.shadow.autoUpdate=!1,a.add(N,N.target);let Z=new Di(16768697,.3);Z.position.set(1,1,1),a.add(T,A,w,w.target,M,M.target,R,S,U,Z,B,J);let z,k,q=0,I="quiet",K=0,oe=!0,ye=new O,W=new O,me=new O,de=new O,X=new O,ne=o.domElement,ue=!1,ge=0,_e=-.12,Ie=null;function He(ae){if(!Ie||ae&&ae.pointerId!==Ie.id)return;let{id:ce}=Ie;Ie=null,ne.hasPointerCapture(ce)&&ne.releasePointerCapture(ce)}function L(ae){!ue||!ae.isPrimary||ae.button!==0||(Ie={id:ae.pointerId,x:ae.clientX,y:ae.clientY},ne.setPointerCapture(ae.pointerId))}function $(ae){if(!ue||Ie?.id!==ae.pointerId)return;let ce=2.2/Math.max(250,Math.min(ne.clientHeight,ne.clientWidth));ge-=(ae.clientX-Ie.x)*ce,_e=Ir.clamp(_e+(ae.clientY-Ie.y)*ce,-1.31,1.31),Ie.x=ae.clientX,Ie.y=ae.clientY}let Y={pointerdown:L,pointermove:$,pointercancel:He,pointerup:He,lostpointercapture:He};for(let[ae,ce]of Object.entries(Y))ne.addEventListener(ae,ce);function G(ae){He(),ue=ae,oe=!0,ge=0,_e=-.12,F(),D()}function Q(ae){ue&&(ge+=ae*Math.PI/2,_e=-.12)}let he=ih(o.domElement,(ae,ce)=>{if(ue||!z)return"";let Se=o.domElement.getBoundingClientRect(),Re=(De,Oe,Ce)=>{let[Ye,V,we]=De;if(X.set(Ye,V,we).project(l),Math.abs(X.z)>1)return!1;let Ae=.025*9/(9-(X.z+1)*.5*(9-.025)),Le=Se.height*.5*l.projectionMatrix.elements[5]/Ae;return Math.abs(ae-Se.left-Se.width*(.5+.5*X.x))<Math.max(Oe*Le,15)&&Math.abs(ce-Se.top-Se.height*(.5-.5*X.y))<Math.max(Ce*Le,15)};if(Re([.731,.474,-.43],.076,.128))return"extension";if(e.device!=="tv")return"";if(e.keyboard==="cassette"&&Re(new O(.175,.038,.289).applyMatrix4(z.board).toArray(),.08,.036))return"deckPlay";let xe=1/0,Pe="";for(let[De,Oe]of Object.entries(Vi)){if(X.set(...Oe.center).multiplyScalar(.001).applyMatrix4(z.receiver).project(l),Math.abs(X.z)>1)continue;let Ce=Se.left+Se.width*(.5+.5*X.x),Ye=Se.top+Se.height*(.5-.5*X.y),V=Math.hypot(ae-Ce,ce-Ye),we=.025*9/(9-(X.z+1)*.5*(9-.025)),Ae=Math.max(13,Se.height*Oe.radius*5e-4*l.projectionMatrix.elements[5]/we);V<=Ae&&V<xe&&(Pe=De,xe=V)}return Pe},t,i),P=null,H,fe,be,C,y=0;function D(){let{color:ae,device:ce,keyboard:Se,lamp:Re}=e,xe=us(fe||e.sky),Pe=[ae,ce,Se,Re].join("/");if(k!==Pe){let Me=If({device:ce,color:ae,keyboard:Se,lamp:Re,screenMaterial:f.material,staged:!0});z?.dispose(),z=Me,k=Pe,a.add(z.group),w.position.copy(z.lampPoint),R.position.copy(z.lampPoint),w.target.position.set(.225,-.025,.082),M.position.copy(w.position),M.position.z-=.105,M.position.y-=.292,M.position.x-=.182,M.target.position.set(.468,.436,-.52);let{position:pe,quaternion:ke}=z.screen;de.set(0,0,1).applyQuaternion(ke),S.position.copy(pe).addScaledVector(de,.139),S.position.y-=.156;let qe=ce==="tv";_.group.position.set(qe?.116:ce==="desktop"?.055:.148,qe?.48:ce==="desktop"?.504:.397,qe?-.059:ce==="desktop"?-.045:-.026),_.group.position.applyMatrix4(z.receiver),_.group.quaternion.copy(ke),v.visible=qe;for(let ht of[w,M])ht.shadow.autoUpdate=!1,ht.shadow.needsUpdate=!0}r?.(be||e.weather);let De=fe||e.sky,[Oe,Ce,Ye,V,we,Ae]=sh(De),Le=e.flatStyle==="aged";g.apply(Le,ue),z.tune(e),a.environmentIntensity=xe?.4:De==="night"?.065:.092,m.panes.material.emissiveIntensity=V,m.panes.material.emissive.set(Ce),T.intensity=Ye,T.color.set(Oe),T.groundColor.set(we),A.intensity=xe?1.25:De==="night"?.26:.68,A.color.set(Oe),Z.color.set(De==="night"?16772046:Oe),Z.intensity=xe?.46:De==="night"?.094:.36,U.color.set(Ce),U.intensity=.151+Ae*.18+(De==="blueHour"?.132:0),N.position.set(-1.68,De==="noon"?1.42:De==="dawn"?.92:.56,-1.23),N.color.set(Ce),N.intensity=Ae*1.6,(H!==De||w.shadow.needsUpdate)&&(N.shadow.needsUpdate=!0),H=De,f.uniforms.sky.value.set(Ce),S.color.set((bi[e.phosphor]||bi.green)[2]);for(let[Me,pe]of Object.entries(la(e,"tubeCRT")))f.uniforms[Me].value=pe;f.uniforms.steady.value=+e.steady,f.uniforms.day.value=+xe}function F(){let ae=n.clientWidth,ce=n.clientHeight;!ae||!ce||(o.setPixelRatio(Math.min(window.devicePixelRatio,1.8,Math.sqrt(4608e3/(ae*ce)))),l.aspect=ae/ce,l.fov=ue?Math.min(86,Math.max(71,84/l.aspect)):2*Math.atan(Math.max(.231,.445/l.aspect))*180/Math.PI,l.updateProjectionMatrix(),o.setSize(ae,ce,!1),x.resize())}let se=new ResizeObserver(F);se.observe(n),D(),F();function ie(ae){if(!n.clientWidth||!n.clientHeight){q=ae;return}let ce=Math.min(.09,Math.max(0,(ae-q)/1e3));q=ae;let Se=(ae-K)/1e3;y&&ae>y&&(y=0,fe=be=C=void 0,D());let Re=I==="powerCycle",xe=Re||I==="reboot",Pe=xe||I==="loading",De=Se-(Re?1.88:xe?.73:0);z.transport(Pe&&De>=0&&De<2.8),f.boot(Pe&&De>=0&&De<2.8?De/2.8:-1,ae),e.trackingBand||(f.uniforms.sweep.value=-1);let Oe=I==="wrongLine"&&Se>1.8&&Se<3.3?.62:Pe&&De<.49&&De>=0?.97-De*1.6:I==="signal"?Math.max(0,1-Se/1.26):0,Ce=xe&&De<0?0:I==="blackout"&&Se<1.6&&!e.steady?.045:1,Ye=I==="lamp"&&Se<1.65&&!e.steady?.56+.43*Math.cos(16*Se):1,V=Re&&Se<2.13||I==="blackout"&&Se<1.6,we=e.steady?1:1+.016*Math.sin(3.7*ae*.001)+.01*Math.sin(11.78*ae*.001)+.007*Math.sin(16.12*ae*.001),Ae=e.flatStyle==="aged";g.light(V?.015:1,f.uniforms.sky.value,I,Se,e.steady);let Le=C??e.lit?we*Ye*(V?.012:1):0;p.update(ae*.001,e,z,Le,Ce,H),b(ae*.001,be||e.weather,Se,I,e.steady,s);let Me=e.lamp==="banker";z.setLamp(Le*(Ae?Me?.92:1.21:Me?1.67:2.85)),w.intensity=Le*(us(H)?.23:Me?.67:1.13),B.intensity=Le*(Me?.021:.045),J.intensity=Ce*(e.day?.008:.025),M.intensity=Le*(Me?1.4:5.75),R.intensity=Le*.112,S.intensity=Ce*(.098+Oe*.043+(Pe&&De>=0&&De<2.8&&!e.steady?.163:0)),Ae&&(w.intensity*=.32,M.intensity*=.11,B.intensity*=.43,R.intensity*=.49,S.intensity*=.71),f.uniforms.lamp.value=Le,f.uniforms.lampPos.value.copy(w.position),f.uniforms.pulse.value=Oe,f.uniforms.time.value=ae*.001,f.uniforms.power.value=Ce,f.draw(o,ae),S.intensity*=1+f.uniforms.touch.value*.38*(e.steady?0:1);let pe=e.steady?1:1-Math.exp(-ce*8),ke=e.zoom;if(ue)W.set(-.035,.465,1.479),ye.set(Math.sin(ge)*Math.cos(_e),Math.sin(_e),-Math.cos(ge)*Math.cos(_e)).multiplyScalar(2.15).add(W);else if(ke){let{width:ht,height:lt}=z.screen.userData.size,vn=e.device==="tv"&&l.aspect>1.08,_n=Math.max(lt,ht/l.aspect)*(vn?.865:.686)/Math.tan(l.fov*Math.PI/360);ye.copy(z.screen.position),vn&&(ye.x+=.056,ye.y+=.008),W.copy(ye).addScaledVector(de,_n),vn?(W.x-=.254*_n,W.y-=.051,W.z+=.048):W.y+=.014}else ye.set(-.012,.224,0),W.set(-.035,.407,1.795);ue||oe||l.position.distanceToSquared(W)<1e-9&&me.distanceToSquared(ye)<1e-9?(l.position.copy(W),me.copy(ye),oe=!1):(l.position.lerp(W,pe),me.lerp(ye,pe)),l.lookAt(me),_.update(ae,I==="clockSlip"&&Se<5?e.steady?17:Math.floor(Se*11):0,V,e.steady,P);let qe=I==="phone"||I==="wrongLine";m.ring(qe&&Se<2.12&&(e.steady||Se%1.14<.52)),z.update(ce),x.render(a,l,me.distanceTo(l.position)-.05,ae,e)}return o.setAnimationLoop(ie),{update:D,setTour:G,turn:Q,currentWeather:()=>be||e.weather,finish:f.finish,hit:f.hit,setPhoto:d.setPhoto,photos:d.prints.map(ae=>ae.image),paint:f.paint,key:(ae,ce)=>z.keyDown(ae,ce),clearDirection(){P=null,fe=be=C=void 0,y=0,I="quiet",D()},event(ae,ce=!1,Se=!1){if(Se&&ae.startsWith("clock:")){let[,Re,xe]=ae.split(":");P=Re==="local"?null:Number(Re)*60+Number(xe);return}if(!(ae==="quiet"&&y)){if(ce&&(y=Se?1/0:performance.now()+8500,ii.includes(ae)&&(fe=ae),["clear","rain","storm"].includes(ae)&&(be=ae),(ae==="lampOff"||ae==="lampOn")&&(C=ae==="lampOn"),D(),Se&&(ii.includes(ae)||["clear","rain","storm","lampOn","lampOff"].includes(ae)))){(ae==="lampOn"||ae==="lampOff")&&I==="lamp"&&(I="quiet");return}I=ae,K=performance.now()}},dispose(){o.setAnimationLoop(null),he(),He();for(let[ce,Se]of Object.entries(Y))ne.removeEventListener(ce,Se);g.dispose(),p.dispose(),d.dispose(),se.disconnect(),z.dispose(),f.dispose(),h.dispose(),m.dispose(),_.dispose(),x.dispose(),w.shadow.dispose(),M.shadow.dispose(),N.shadow.dispose(),v.geometry.dispose(),v.material.dispose();let ae=new Set;a.traverse(ce=>{ce.isMesh&&(ae.add(ce.geometry),ae.add(ce.material),ce.material.map&&ae.add(ce.material.map))});for(let ce of ae)ce.dispose();o.dispose(),o.domElement.remove()}}}var td=Math.PI*2;function On(n,e,t){let i=n.createBuffer(1,Math.ceil(e*32e3),32e3),s=i.getChannelData(0),r=55919;function o(l,c,u,h,f=h,d=6,m=55e-5){let x=Math.round(l*32e3),g=Math.min(Math.round(c*32e3),s.length-x),p=0,b=0,_=0,v=u,T=Math.exp(-d/g);for(let A=0;A<g;A++){let w=h+(f-h)*A/g,R;h<0?(r=Math.imul(r,1664525)+1013904223>>>0,b+=(r/2147483648-1-b)*Math.min(.95,-td*w/32e3),_+=(b-_)*.043,R=b-_):(p+=td*w/32e3,R=Math.sin(p)),s[x+A]+=R*v*Math.min(1,A/(m*32e3),(g-A-1)/100),v*=T}}function a(l,c,u){o(l,.033,.58*u,-4400,-800),o(l,.052,.34*u,c,c*.72),o(l+.004,.11,.26*u,c*.42,c*.39)}return t(o,a),i}function S4(n,e,t,i){let s=t!=="normal",r=t==="space",o=(e?1.13:.93)*(r?.69:s?.82:1);return On(n,.34,(a,l)=>{let c=i?.007:.002,u=i?s?1.13:.92:.59;a(0,.018,.15,-2300,-700),l(c,(i?720:1030)*o,u),a(c,.021,.16*u,1740*o,980*o),a(c,e?.19:.101,.088*u,1370*o,1358*o),a(c+.001,e?.23:.12,(e?.056:.027)*u,2130*o),i?(l(.014,434*o,.63*u),a(.015,.118,s?.28:.13,184*o,152*o)):(a(.004,.044,.093,785*o,1520*o),a(.01,.16,.049,1756*o,1764*o),a(.012,.018,.19,-3700,-840)),s&&(l(.019,r?319:378,.4*u),a(.025,.098,.075*u,r?520:806),i&&!r&&l(.035,680,.28)),a(.018,.29,(s?.12:.061)*u,102,99),a(.023,.16,.05*u,251)})}function w4(n,e){e(0,525,.61),n(.003,.42,.16,74,124,3,.017),n(.007,.38,.061,156,239,2),n(.016,.447,.22,-980,-3700,2,.01),n(.18,.28,.049,925,1128,3,.032),e(.49,346,.67),e(.522,528,.31),n(.5,2.12,.04,71,72.6,.18,.055),n(.53,2.09,.052,-3450,-2580,.27,.046),n(.56,.26,.06,808,818,.1,.008),n(.56,.26,.016,1616,1636,.2,.008);for(let t=0;t<7;t++){let i=.845+t*.25;n(i,.19,.035,-1650,-4480,.6);for(let s=0;s<10;s++){let r=t*83+617>>s&1?1390:895;n(i+s*.0185,.0185,.047,r,r+6,.08,.002)}}e(2.61,460,.46),n(2.65,.148,.105,932,932,4),n(2.65,.13,.024,1864)}function T4(n,e){if(e==="thunder")return On(n,4.8,(t,i)=>{i(.43,112,.48),t(.42,1,.6,-980,-140,5,.013),t(.54,3.4,.38,76,27,4,.041);for(let s=0;s<11;s++)t(.5+s*.21,1.75,.72/(s+1)**.46,-270-105*(s%3),-56,4,.08)});if(e==="footsteps"||e==="apparition")return On(n,3.52,(t,i)=>{for(let s=0;s<5;s++){let r=[0,.74,1.3,2.12,2.64][s],o=s%2?88:74;i(r,o*2,.28+s*.1),t(r,.48,.11+s*.04,o,o*.8),t(r+.1,.23,.17,-820,-270,5,.042)}});if(e==="clockSlip")return On(n,4.88,(t,i)=>{for(let s=0;s<25;s++)i(.19*s,960-18*s,.31)});if(e==="wrongLine")return On(n,3.6,(t,i)=>{for(let s of[0,.17,.33,.5,1.12,1.28,1.44,1.6])t(s,.39,.21,1132,1102);i(1.84,345,.85),t(1.89,1.59,.25,-2755,-322);for(let s of[425,479])t(2.07,1.4,.069,s,s,1)});if(e==="loading")return On(n,2.8,w4);if(e==="reboot"||e==="blackout")return On(n,.73,(t,i)=>{i(0,416,.94),i(.019,257,.65),t(.01,.36,.12,618,48),e==="reboot"&&(t(.024,.67,.35,57,48,4,.022),t(.024,.58,.22,114,96,4,.014),t(.027,.34,.085,228,192,4,.01),t(.02,.38,.31,-1220,-330,4))});if(e==="knock")return On(n,.76,(t,i)=>{for(let[s,r]of[[0,142],[.32,129]])i(s,r*2.3,.72),t(s,.34,.39,r,r*.85),t(s+.013,.22,.17,r*1.57)});if(e==="signal")return On(n,1.28,t=>{t(0,1.26,.41,-3800,-290,3);for(let i=0;i<8;i++){let s=58+i%3;t(i*.15,.16,.105-.011*i,s*2,s*1.8,2),t(i*.15,.14,.06-.006*i,s*4,s*3.6,3)}});if(e==="lamp"||e==="lampOn"||e==="lampOff")return On(n,e==="lamp"?1.58:.2,(t,i)=>{if(i(0,e==="lampOff"?443:618,.84),i(.029,373,.37),e==="lamp")for(let s of[.18,.52,.86,1.22])t(s,.24,.12,100,89),t(s,.16,.09,-2050,-700)});if(e==="phone")return On(n,2.12,(t,i)=>{for(let s of[0,.16,.32,.48,1.12,1.28,1.44,1.6])i(s,602,.16),t(s,.48,.135,1010,1008),t(s,.37,.1,1272,1274)});if(e==="dawn")return On(n,1.02,t=>{for(let i of[0,.33,.66])t(i,.24,.066,1510,2450,3,.021)})}function nd(){let n,e,t=!1,i=!1,s=new Map,r=new Set;function o(){if(!(i||!window.AudioContext)){if(!n){n=new window.AudioContext,e=n.createGain(),e.gain.value=t?0:.33;let g=n.createWaveShaper();g.curve=Float32Array.from({length:1025},(p,b)=>.71*Math.tanh((b-512)/364)),e.connect(g).connect(n.destination)}n.state==="suspended"&&n.resume().catch(()=>{})}}function a(g,p,b,_=1,v=!1){let T=n.createBufferSource(),A=n.createStereoPanner();T.buffer=g,T.playbackRate.value=_,A.pan.value=b,T.connect(A).connect(e);let w={source:T,transport:v};r.add(w),T.onended=()=>{r.delete(w),T.disconnect(),A.disconnect()},T.start(p)}function l(g,p="",b=!0){if(!n||t||i)return;let _=p==="Space"?"space":/^(Enter|NumpadEnter|Return)$/.test(p)?"return":"normal",v=[g==="F",_,b].join("/");s.has(v)||s.set(v,S4(n,g==="F",_,b));let T=p.startsWith("Key")?"QAZWSXEDCRFVTGBYHNUJMIKOLP".indexOf(p[3]):-1,A=_==="return"?.26:T<0?0:(T-12)*.019,w=1+.21*A+(Math.random()-.5)*.05;a(s.get(v),n.currentTime,A,w)}let c,u="clear";function h(g){if(!(!n||i)&&!(u===g&&(c||g==="clear"))&&(u=g,c&&(c.stop(),c.disconnect(),c=null),!(g==="clear"||t))){if(!s.has("rain")){let p=n.createBuffer(1,192e3,32e3),b=p.getChannelData(0),_=0;for(let v=0;v<b.length;v++)_=_*.78+(Math.random()-.5)*.073,b[v]=_+.013*(Math.random()-.5);for(let v=0;v<800;v++){let T=Math.floor(Math.random()*b.length),A=.1+Math.random()*.55;for(let w=0;w<870;w++)b[(T+w)%b.length]+=.026*Math.sin(A*w)*Math.exp(-w/173)}s.set("rain",p)}c=n.createBufferSource(),c.loop=!0,c.buffer=s.get("rain"),c.playbackRate.value=g==="storm"?1.16:.88,c.connect(e),c.start()}}function f(g){if(!n||t||i||g==="quiet")return;let p=g==="powerCycle";p&&(g="reboot");let b=g==="reboot",_=g==="loading",v=b?[g,"loading"]:[g];for(let w of v)if(!s.has(w)){let R=T4(n,w);if(!R)return;s.set(w,R)}let T=n.currentTime;if(b||_||g==="blackout")for(let w of r)w.transport&&w.source.stop(T);let A={knock:-.77,phone:.52,dawn:-.58,lamp:-.62,lampOn:-.62,lampOff:-.62};a(s.get(g),T,A[g]??0,1,b||_),b&&a(s.get("loading"),T+(p?1.88:.73),0,1,!0)}function d(g){if(t!==g&&(t=g,t&&c&&(c.stop(),c.disconnect(),c=null),t||h(u),!(!n||i)&&(e.gain.setTargetAtTime(t?0:.33,n.currentTime,.005),t)))for(let p of r)p.source.stop(n.currentTime+.025)}function m(){i||(i=!0,r.clear(),s.clear(),n?.close().catch(()=>{}))}function x(){if(n&&!i)for(let g of r)g.source.stop(n.currentTime)}return{unlock:o,fx:f,key:l,mute:d,dispose:m,rain:h,cutCues:x}}var E4={gmBook:["主持稿","進行台本","GM script"],flatStyle:["房间","部屋","Room"],aged:["旧公寓 · 1989","団地 · 1989","Apartment · 1989"],classicDesk:["原书桌 · 木墙","木の机","Wood panelled desk"],tour:["环顾","見回す","Look around"],goDesk:["回桌","机に戻る","Back to desk"],lookHelp:["拖动画面环顾 · Esc 回桌","ドラッグで見回す · Esc で戻る","Drag to look around · Esc to return"],turnRoom:["转身","振り返る","Turn around"],leftView:["向左","左","Left"],rightView:["向右","右","Right"],roomTitle:["夜间跑团","夜の卓","Night session"],lobbyText:[`线路 317　／　等待接入

一人主持，其他人轮流行动。
你可以说出任何想做的事。

故事从你们开口时开始。`,`回線 317　／　接続待ち

GM と仲間のための卓。
あなたの行動を自由に書こう。`,`LINE 317  /  STANDBY

One GM, up to seven players.
Describe an action in your own words.`],standby:["等待主持或加入","ホストまたは参加","Host or join"],roomSub:["1 位 GM ＋ 1–7 位玩家 · 自由文字行动","GM 1人 ＋ プレイヤー 1～7人","1 GM + 1–7 players · free text"],hostGroup:["主持跑团","GM になる","Host a table"],joinGroup:["加入跑团","参加する","Join a table"],gmSub:["写旁白、插入声光、指定下一位行动","ナレーション・演出・手番","Narrate, cue the room and assign turns"],gmWrite:["GM 跑团台","GM 卓","GM desk"],inviteMore:["管理玩家","参加者","Players"],trackingBand:["局部扫带（仅色偏和噪点）","局所走査帯（色ずれとノイズ）","Tracking band · colour and noise only"],animation:["动态信号与场景","映像と室内の動き","Animate signal & room"],pausedBeam:["减弱动态已开启：噪点静止，扫带暂停。","動きを抑えています。走査の乱れは停止中です。","Motion reduced: grain is still and tracking is paused."],weather:["窗外天气","窓の天気","Weather"],clear:["晴朗","晴れ","Clear"],rain:["下雨","雨","Rain"],storm:["雷雨","雷雨","Thunderstorm"],thunder:["一声惊雷","雷鳴","Thunderclap"],cassette:["磁带电脑 · M84","カセット一体型 M84","M84 tape computer"],deckPlay:["播放磁带","テープ再生","Play tape"],powerCycle:["房间断电重启","停電と復電","Room power cycle"],clockSlip:["时钟倒走","時計の逆行","Rewinding clock"],footsteps:["走廊脚步","廊下の足音","Hallway footsteps"],apparition:["窗边人影","窓の人影","Figure at window"],wrongLine:["空号回拨","無人の折り返し","Dead line callback"],extension:["分机 317 · 联机","内線 317 · 通信","Extension 317 · Connect"],cupPhoto:["换杯身图案","カップの絵柄","Mug artwork"],sky:["窗外光线","窓の光","Window"],blueHour:["破晓冷蓝","薄明","Blue hour"],noon:["正午","正午","Noon"],sunset:["夕阳","夕暮れ","Sunset"],emerald:["窗外绿光","緑の光","Green spill"],violet:["窗外紫光","紫の光","Violet spill"],red:["窗外红光","赤い光","Red spill"],size:["字号","文字サイズ","Size"],font:["字体","書体","Font"],phosphor:["荧光色","発光色","Phosphor"],pixel:["像素","ピクセル","Pixel"],sans:["黑体","ゴシック","Sans"],serif:["宋体","明朝","Serif"],mono:["等宽","等幅","Mono"],cyan:["冰蓝","アイスブルー","Ice"],rose:["珊瑚红","珊瑚色","Coral"],power:["重启电视","再起動","Reboot TV"],rate:["出字速度","表示速度","Text speed"],instant:["立即","即時","Instant"],slow:["慢","低速","Slow"],normal:["标准","標準","Normal"],fast:["快","高速","Fast"],dialHelp:["点墙上电话可联机。电视可配 M84 磁带电脑，点磁带读带。转动旋钮：大旋钮调字号，左下换字体，右下换荧光色。点羽翼或按住 Shift 转右下旋钮换壳色，红键重启。","大：文字サイズ／左：書体／右：発光色。翼は本体色、赤ボタンは再起動。","Turn the large dial for size, left for font, right for phosphor. Click the wings for case colour or red for reboot."],full:["全屏","全画面","Fullscreen"],cinemaHelp:["隐藏界面，直接打字 · Esc 或双击退出 · PgDn 翻页","Esc またはダブルクリックで戻る","Type directly · Esc or double-click to return · PgDn for next page"],cinema:["沉浸","没入","Immersive"],exitCinema:["退出沉浸","戻る","Exit"],album:["桌面相册","写真立て","Desk album"],equipment:["书桌设备","機材設定","Equipment"],optics:["显像管调校","ブラウン管の調整","CRT tuning"],editorCRT:["编辑器","エディター","Editor"],tubeCRT:["小电视","テレビ","TV"],bypass:["全关","オフ","Off"],soft:["柔和","ソフト","Soft"],classic:["经典","標準","Classic"],worn:["旧磁带","古いテープ","Worn"],scan:["扫描线","走査線","Scanlines"],curve:["屏幕曲率","画面の湾曲","Curvature"],sync:["信号失真","信号の乱れ","Distortion"],fringe:["色散","色ずれ","RGB split"],bloom:["辉光强度","発光","Glow"],grain:["颗粒噪点","粒状ノイズ","Grain"],shade:["边缘暗角","周辺減光","Vignette"],opticsNote:["编辑器和电视可分别开关，共用强度。设为 0 即可单独关闭。只保存在本机，不随剧本分享。","適用先ごとに切り替えられます。強さは共通で、0 はオフ。この端末にのみ保存します。","Separate switches, shared levels. Set any slider to zero to disable it. Stored on this device, not in the story."],suggest:["你是说？ · 选词后再发送","候補 · 選んでから送信","Did you mean? · Fill, then send"],play:["跑团室","セッション","Table"],edit:["剧本编辑","脚本編集","Write"],gear:["设备与相册","機材","Rig"],book:["剧本语言","物語の言語","Story language"],ui:["界面语言","表示言語","Interface language"],load:["载入放映室","上映する","Load & play"],export:["下载剧本","脚本を保存","Download"],import:["导入剧本","脚本を開く","Import"],copy:["复制分享链接","共有リンクをコピー","Share link"],copied:["分享链接已复制","共有リンクをコピーしました","Link copied"],copyFail:["请先下载剧本文件分享","ファイルを保存して共有してください","Share the downloaded file instead"],title:["剧本名称","作品名","Title"],node:["段落","場面","Passage"],body:["正文","本文","Story text"],words:["指令与别名（用 、 或 | 分隔）","コマンドと別名（| 区切り）","Command aliases (separate with |)"],to:["跳转至","移動先","Go to"],fx:["进入时触发","開始時の効果","On entry"],add:["添加段落","場面を追加","Add passage"],link:["添加分支","選択肢を追加","Add branch"],remove:["删除","削除","Remove"],new:["新建剧本","新規作成","New story"],confirm:["替换当前剧本？请先下载想保留的内容。","編集中の作品を置き換えますか？必要な場合は先に保存してください。","Replace this story? Download it first to keep it."],sample:["载入范例","サンプル","Example"],invalid:["检查空白、重复指令、孤立段落或缺失目标。","空欄・重複した指示・未接続の場面・移動先を確認してください。","Check empty fields, duplicate commands and broken or unreachable links."],fallback:["缺译时显示原文","未翻訳は原文を表示","Missing text uses the original"],lang:["译文","翻訳","Translation"],first:["开头","冒頭","Start"],turn:["回合","ターン","Turn"],again:["重新开始","最初から","Restart"],send:["发送","送信","Send"],input:["输入你的行动…","行動を入力…","What do you do?"],end:["完","終","End"],hint:["提示","ヒント","Hints"],more:["翻页","次へ","Next page"],appearance:["外观","外観","Appearance"],day:["日间","昼","Day"],night:["夜间","夜","Night"],green:["荧光绿","蛍光グリーン","Phosphor"],amber:["琥珀黄","琥珀色","Amber"],paper:["象牙白","アイボリー","Ivory"],mode:["窗外","窓の外","Outside"],device:["显示设备","端末","Display"],tv:["显像管电视","ブラウン管テレビ","CRT television"],desktop:["分体台式机","デスクトップ","Desktop"],portable:["双软驱便携机","ポータブル機","Twin-drive portable"],color:["外壳颜色","筐体色","Enamel"],deskLamp:["台灯","卓上灯","Desk lamp"],banker:["绿玻璃银行灯","緑のバンカーズランプ","Green banker’s lamp"],task:["弯臂工作灯","アームライト","Task light"],switch:["点亮台灯","ランプ点灯","Lamp on"],keyboard:["键盘","キーボード","Keyboard"],mute:["静音","ミュート","Mute"],steady:["减弱闪烁","点滅を抑える","Reduce flicker"],focus:["放大屏幕","画面拡大","Zoom in"],wide:["显示书桌","机に戻る","Desk view"],flat:["当前使用平面阅读模式","平面表示モード","Text-only mode"],lampOff:["熄灯","ランプ消灯","Lamp off"],lampOn:["亮灯","ランプ点灯","Lamp on"],reboot:["电视重启","テレビ再起動","Restart CRT"],loading:["磁带加载","テープ読込","Load tape"],connect:["联机","通信","Connect"],source:["本机照片","端末の写真","Local photos"],resetArt:["还原","元に戻す","Reset"],photos:["相框和杯身图案仅保存在本机，不随剧本或联机发送。","写真とカップの絵柄はこの端末だけに保存されます。","Photos and mug artwork stay on this device, including during multiplayer."],photoError:["请选择 8 MB 以内的 PNG、JPEG 或 WebP，并允许本站保存数据。","8 MB 以下の PNG・JPEG・WebP を選び、保存を許可してください。","Allow local storage and choose PNG, JPEG or WebP up to 8 MB."],locked:["请先离开联机房间。","先に通信を終了してください。","Leave the session first."],sound:["声音","サウンド","Sound"],close:["关闭","閉じる","Close"],boot:["正在读取磁带","テープ読込中","LOADING TAPE"],ready:["等候输入","入力待ち","Ready"],monitor:["终端","端末","Terminal"],remote:["等待其他玩家","ほかの人の番です","Waiting for another player"],press:["点击放大屏幕切近景","画面を押して拡大","Tap screen to zoom"],excerpt:["显示文字稿","本文を表示","Transcript"],leftPhoto:["换左相框","左の写真立て","Left frame"],rightPhoto:["换右相框","右の写真立て","Right frame"],quiet:["无","なし","None"],knock:["两下敲击","ノック 2 回","Two knocks"],lamp:["台灯闪烁","ランプの揺らぎ","Lamp flicker"],signal:["信号干扰","映像の乱れ","Interference"],phone:["电话铃声","電話のベル","Telephone"],dawn:["天亮","夜明け","Dawn"],blackout:["断电","停電","Power cut"]},id=Object.fromEntries(Object.keys(Vn).map((n,e)=>[n,Object.fromEntries(Object.entries(E4).map(([t,i])=>[t,i[e]]))])),kn=(n,e)=>id[n]?.[e]||id.en[e]||e;var rd=420,od=8,_u={version:1,base:"zh-Hans",start:"table",title:{"zh-Hans":"夜间跑团",en:"Night session",ja:"夜の卓"},nodes:[{id:"table",fx:"quiet",text:{"zh-Hans":"线路已接通。等候 GM 开场。",en:"Connected. Waiting for the GM.",ja:"接続しました。GM の開始を待っています。"},choices:[{id:"act",to:"table",words:{"zh-Hans":"行动",en:"act",ja:"行動"}}]}]},mi={lamp:"灯闪",lampOff:"熄灯",lampOn:"亮灯",blackout:"断电",powerCycle:"停电重启",reboot:"电视重启",loading:"读带",signal:"雪花",red:"红光",emerald:"绿光",violet:"紫光",night:"深夜",dawn:"天亮",blueHour:"破晓",noon:"正午",sunset:"夕阳",thunder:"打雷",rain:"下雨",storm:"雷雨",clear:"放晴",knock:"敲门",phone:"来电",wrongLine:"空号",clockSlip:"倒走",footsteps:"脚步",apparition:"人影"},bu=new Map;for(let n of Mi)for(let e of[n,kn("zh-Hans",n),mi[n]])e&&bu.set(e,n);for(let[n,e]of Object.entries({灯灭:"lampOff",台灯熄灭:"lampOff",灯闪烁:"lamp",重启:"reboot",停电:"blackout",房间断电:"blackout",设备重启:"reboot",雷声:"thunder",雨:"rain",夜晚:"night",清晨:"dawn",黄昏:"sunset"}))bu.set(n,e);var Bn=(n,e="protocol")=>{if(!n)throw Error(e)},ad=n=>Number.isInteger(n)&&n>=1&&n<=7,Mu=n=>typeof n=="string"&&!/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(n);function gc(n,e){for(let{to:t,fx:i}of e){if(t)continue;let s=i.startsWith("clock:")?"clock":["lampOn","lampOff"].includes(i)?"lamp":["storm","rain","clear"].includes(i)?"weather":["night","blueHour","dawn","noon","sunset","red","emerald","violet"].includes(i)?"sky":null;s&&n.set(s,i)}return[...n.values()].map(t=>({fx:t,at:0}))}function ld(n){return typeof n=="string"&&(Mi.includes(n)||/^clock:(?:(?:[01]\d|2[0-3]):[0-5]\d|local)$/.test(n))}function Gs(n){Bn(Mu(n)&&n.length<=1200,"size");let e="",t=0,i=[];for(let s of n.matchAll(/〔([^〔〕]*)〕/gu)){let r=n.slice(t,s.index);Bn(!/[〔〕]/.test(r),"marker"),e+=r;let o=s[1].trim().replaceAll("：",":"),a=/^(?:P([2-8]):)?(.+)$/i.exec(o);Bn(a,"marker");let l=a[2].trim(),c=l==="本地时间"?"clock:local":l.startsWith("时间:")?"clock:"+l.slice(3):bu.get(l);Bn(ld(c),"marker"),i.push({at:[...e].length,fx:c,to:a[1]?Number(a[1])-1:0}),t=s.index+s[0].length}return e+=n.slice(t),Bn(!/[〔〕]/u.test(e),"marker"),Bn([...e].length<=rd,"size"),Bn(e.trim()||i.length,"empty"),Bn(i.length<=od,"marks"),{text:e,cues:i}}function Or(n,e,t){return{text:n.text,cues:t?n.cues.filter(i=>!i.to||i.to===e).map(({at:i,fx:s})=>({at:i,fx:s})):[]}}function cd(n,e){Bn(n.type==="line"&&Number.isSafeInteger(n.id)&&n.id===e+1),Bn(Mu(n.text)&&[...n.text].length<=rd&&Array.isArray(n.cues)&&n.cues.length<=od);let t=0,i=[...n.text].length,s=n.cues.map(r=>(Bn(Number.isInteger(r?.at)&&r.at>=t&&r.at<=i&&ld(r.fx)&&Object.keys(r).length===2),t=r.at,{at:r.at,fx:r.fx}));return Bn(n.text.trim()||s.length),{text:n.text,cues:s}}function kr(n){return Mu(n)&&n.trim().length>0&&[...n].length<=140&&!/[\r\n]/u.test(n)}var ud={powerCycle:4770,reboot:3620,blackout:1690,loading:2890};function sd(n,e=46){let t=[...n.text],i=[],s=[],r=0,o=0;for(let a=0;a<=t.length;a++){for(;o<n.cues.length&&n.cues[o].at===a;){let c=n.cues[o++].fx;s.push({fx:c,at:a,ms:r}),r+=ud[c]||0}if(a===t.length)break;let l=t[a];i.push(r),r+=e*(/[。？！…!?]/u.test(l)?5.5:/[，、；：\n,;:]/u.test(l)?2.9:/[a-z0-9 ]/i.test(l)?.56:1)}return{glyphs:t,ticks:i,events:s,duration:r}}function hd({print:n,fire:e,allow:t,slow:i,now:s=()=>performance.now(),request:r=a=>requestAnimationFrame(a),cancel:o=a=>cancelAnimationFrame(a)}){let a,l=null,c=[];function u(){o(a),a=void 0,l=null,c=[]}function h(){let{script:g,author:p,beginCard:b,finished:_}=c.shift(),v=i()?0:46;l={seq:sd(g,v),rate:v,author:p,start:s(),count:0,event:0,drawn:-1,finished:_},b?.(),a=r(f)}function f(){let g=l;if(!g)return;let p=s()-g.start,b=g.seq;for(;g.event<b.events.length&&b.events[g.event].ms<=p;){let _=b.events[g.event++];t()&&p-_.ms<1e3&&e(_.fx)}for(;g.count<b.glyphs.length&&b.ticks[g.count]<=p;)g.count++;if(g.drawn!==g.count&&g.count&&(g.drawn=g.count,n(b.glyphs.slice(0,g.count).join(""),g.author)),p<b.duration+900){a=r(f);return}l=null,g.finished?.(),c.length&&h()}function d(g,p="GM"){c.length>=12&&c.shift(),c.push({script:g,author:p}),l||h()}function m(){for(let p of c)p.script={text:p.script.text,cues:[]};if(!l||!l.seq.events.length)return;let g=s()-l.start;for(let p of l.seq.events){let b=ud[p.fx]||0;l.start+=Math.min(b,Math.max(0,g-p.ms))}l.seq=sd({text:l.seq.glyphs.join(""),cues:[]},l.rate),l.event=0}function x(g,p,b,_){u(),c=g.map(({part:v,index:T},A)=>({script:v,author:"试演 / "+p+" · "+(T+1),beginCard:()=>b(T,A),finished:A===g.length-1?_:null})),c.length&&h()}return{stop:u,add:d,silence:m,rehearse:x}}var fd="nightdesk.gm",xc=64,Jo=512*1024,dd=6e4,Ko=Array.from({length:7},(n,e)=>"P"+(e+2)),Nt=(n,e="format")=>{if(!n)throw Error(e)},Su=(n,e)=>n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)),Ws=(n,e,t=!1)=>typeof n=="string"&&n.length<=e&&!/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(n)&&(t||!n.includes(`
`)),pd=n=>new TextEncoder().encode(n).byteLength,yc=()=>({label:"",to:"all",text:"",note:""}),vc=()=>({type:fd,version:1,title:"",cards:[yc()]});function wu(){return{...vc(),title:"楼道里多出半层",cards:[{label:"门禁",to:"all",text:`〔时间:03:17〕〔下雨〕门禁响了。〔来电〕
听筒里有人说：“帮我按一下四楼半。”`,note:"问每个人站在楼道的哪一层。让他们自由描述，不用预设指令。"},{label:"向上看的人",to:"P2",text:`〔熄灯〕楼上有人举着一支点燃的火柴。
火苗朝下。`,note:"只给 P2。等对方决定是否开口。"},{label:"向下看的人",to:"P3",text:"〔脚步〕下面那个人一直在学你走路。你停下来，他又多走了一级。",note:"只有一名玩家时，跳过这张卡。"},{label:"一扇窗",to:"all",text:`楼道尽头只有一扇窗。〔P2:红光〕〔P3:紫光〕
你们各自看见了什么颜色？`,note:"需要 P2 和 P3。让两人对照自己看到的光。"},{label:"电表",to:"all",text:`〔敲门〕门里的人敲了两下。〔停电重启〕
灯再亮时，你们站在了同一级台阶上。`,note:"可随时结束这段演出。〔本地时间〕恢复机顶钟。"}]}}function Br(n){Nt(Su(n,["label","to","text","note"])),Nt(n.to==="all"||Ko.includes(n.to),"seat"),Nt(Ws(n.label,36)&&Ws(n.note,360,!0)&&Ws(n.text,1200,!0),"length");let e=Gs(n.text),t=new Set(n.to==="all"?[]:[n.to]);for(let i of e.cues)if(i.to){let s="P"+(i.to+1);Nt(n.to==="all"||n.to===s,"conflict"),t.add(s)}return{script:e,wanted:[...t],target:n.to==="all"?"all":String(Number(n.to.slice(1))-1)}}function Tu(n){Nt(Su(n,["type","version","title","cards"])&&n.type===fd&&n.version===1&&Ws(n.title,48)),Nt(Array.isArray(n.cards)&&n.cards.length>0&&n.cards.length<=xc,"count");for(let e of n.cards)Nt(Su(e,["label","to","text","note"])&&(e.to==="all"||Ko.includes(e.to))),Nt(Ws(e.label,36)&&Ws(e.note,360,!0)&&Ws(e.text,1200,!0),"length");return n}function $o(n){return Tu(n),Nt(n.title.trim(),"title"),n.cards.forEach((e,t)=>{try{Br(e)}catch(i){throw i.card=t+1,i}}),n}function _c(n,e=!1){let t=JSON.stringify(e?Tu(n):$o(n),null,e?0:2);return Nt(pd(t)<=Jo,"sizeFile"),t}function Xs(n,e=!1){Nt(typeof n=="string"&&n.length<=Jo&&pd(n)<=Jo,"sizeFile");let t;try{t=JSON.parse(n.replace(/^\uFEFF/u,""))}catch{throw Error("format")}return e?Tu(t):$o(t)}function bc(n){$o(n);let e=[];for(let t of n.cards){if(t.to!=="all")continue;let i=t.text.replace(/〔([^〔〕]*)〕/gu,(s,r)=>/^P[2-8]:/i.test(r.trim().replaceAll("：",":"))?"":s);i.trim()&&e.push({...yc(),text:i})}return Nt(e.length,"noPublic"),$o({...vc(),title:"公开主持稿",cards:e})}function md(n,e){let t=new URL(e);return Nt(/^https?:$/.test(t.protocol),"link"),t.search="",t.hash=new URLSearchParams({gm:JSON.stringify(bc(n))}).toString(),Nt(t.href.length<=dd,"longLink"),t.href}function gd(n){Nt(n.startsWith("#gm=")&&n.length<=dd,"link");let e=new URLSearchParams(n.slice(1));Nt([...e].length===1,"link");let t=Xs(e.get("gm"));return Nt(t.cards.every(i=>i.to==="all"&&!i.label&&!i.note&&!Br(i).wanted.length),"link"),bc(t)}function xd(n,e,t=null){Nt(Ko.includes(e),"seat"),t===null?$o(n):Nt(Number.isInteger(t)&&!!n.cards[t]);let i=[];return n.cards.forEach((s,r)=>{if(t!==null&&t!==r)return;let{script:o}=Br(s);if(s.to!=="all"&&s.to!==e)return;let a=Or(o,Number(e.slice(1))-1,!0);(a.text.trim()||a.cues.length)&&i.push({index:r,part:a})}),Nt(i.length,"notForSeat"),i}var zr="nightdesk.gm.book.v1",Eu="nightdesk.gm.recovery.v1";function yd({shared:n,tab:e,locks:t,report:i}){let s=null,r=0,o=!1;function a(){let h=n.getItem(zr),f=h===null?null:Xs(h,!0),d=null;try{d=e?.getItem(Eu)}catch{}if(s=h,d&&d!==h){let m=Xs(d,!0);return o=!0,i("local"),m}return f}function l(){try{e?.removeItem(Eu)}catch{}}function c(){let h=n.getItem(zr);if(h===null)throw Error("missing");let f=Xs(h,!0);return r++,s=h,o=!1,l(),i("saved"),f}function u(h,f=!1){let d=++r,m;try{m=_c(h,!0)}catch{i("invalid");return}let x=!1;try{e&&(e.setItem(Eu,m),x=!0)}catch{}function g(){o=!0,i(x?"local":"memory")}if(o&&!f)return g();let p;try{p=f?n.getItem(zr):s}catch{return i(x?"temporary":"failed")}function b(){if(r===d)try{let _=n.getItem(zr);if(_!==m&&_!==p)return g();_!==m&&n.setItem(zr,m),s=m,o=!1,l(),i("saved")}catch{i(x?"temporary":"failed")}}if(!t?.request)return b();i("saving");try{return t.request(zr,b).catch(()=>{d===r&&i(x?"temporary":"failed")})}catch{i(x?"temporary":"failed")}}return{load:a,save:u,useSaved:c}}var ve=n=>document.getElementById(n),vd=n=>String(n).padStart(2,"0"),_d={format:"请选择夜班书桌的主持稿 JSON，不是分支剧本或连接码。",seat:"收件人应为全体或 P2–P8。",conflict:"私发段落不能把声光给其他席位。",length:"段名限 36，正文源文本限 1,200，备注限 360 个字符。",title:"请先填写主持稿标题。",count:"主持稿需有 1–64 段。",noPublic:"没有可公开的段落，请改用完整 JSON。",longLink:"公开链接过长，请减少段落或导出文件。",link:"请检查分享链接是否完整、是否只含公开段落。",notForSeat:"该席位收不到所选内容。请换一个试演视角。",sizeFile:"文件上限为 512 KiB。"};function bd({peers:n,openPane:e,end:t,perform:i,base:s,errors:r}){let o=ve("cueBook"),a=ve("cueText"),l=ve("cueJump"),c=ve("cueTarget"),u=ve("cueSeat"),h=ve("cueInfo"),f=ve("cueResult"),d=wu(),m=0,x=!1,g="",p=null,b="",_=0,v=!1,T=!1,A=!0;function w(P,H=!1){f.textContent=P,f.classList.toggle("gm-bad",H)}let R=P=>w((P.card?"第 "+P.card+" 段：":"")+(_d[P.message]||r[P.message]||"操作未完成，请检查文件或浏览器设置。"),!0);function M(P,H=!1){ve("cueLocal").textContent=P,ve("cueLocal").classList.toggle("gm-bad",H)}let S=ve("cueConflict");function U(P){let H=P==="local"||P==="memory";S.hidden=!H,H?(M("两份草稿",!0),ve("cueConflictMessage").textContent="本机已有另一份稿件。"+(P==="local"?"本页改动保留到关闭标签页，刷新后可找回。":"本页改动只在内存中，刷新会丢失。")+"建议先导出全稿，再决定保留哪一份。"):P==="saved"?M("已存本机"):P==="saving"?M("保存中…"):M(P==="temporary"?"仅此页 · 请导出":P==="invalid"?"含无效内容 · 未保存":"未保存 · 请导出",!0)}let B,J,N;try{B=window.localStorage}catch{}try{J=window.sessionStorage}catch{}try{N=navigator.locks}catch{}let Z=yd({shared:B,tab:J,locks:N,report:U});try{let P=Z.load();P&&(d=P,A=!1)}catch{T=!0}S.hidden&&M(T?"本机草稿未读出":A?"示例 · 未保存":"本机草稿",T);function z(){if(_++,A=!1,T){M("待导出备份",!0);return}Z.save(d)}ve("cueUseSaved").onclick=()=>{if(confirm("载入本机稿将舍弃本页改动。已导出需要的版本吗？"))try{d=Z.useSaved(),T=!1,A=!1,_++,Ie(0),ve("cuePrivate").open=!1}catch{w("未读到可用的本机稿，保留了本页内容。",!0)}},ve("cueKeepHere").onclick=()=>{confirm("用本页内容覆盖本机另一份主持稿？此操作不会合并两份内容。")&&(_++,Z.save(d,!0))};let k=()=>d.cards[m],q=(P,H)=>{H&&P.add(new Option(H,"all"));for(let fe of Ko)P.add(new Option(fe,fe))};q(c,"全体玩家"),q(u),q(ve("cueAudience"),"跟随旁白");for(let[P,H]of Object.entries(mi))ve("cueFX").add(new Option(H,P));ve("cueFX").add(new Option("指定时间","clock")),ve("cueFX").add(new Option("本地时间","local")),ve("cueFX").onchange=()=>{ve("cueTime").hidden=ve("cueFX").value!=="clock"};function I(){p=null,b="",h.hidden=!0,ve("cueURL").value="",ve("cueExcerpt").textContent=""}function K(){v&&(v=!1,t())}function oe(P){P&&ve("gmHost").hidden||(t(),v=!1,x=!1,I(),ve("gmFire").checked=!1,ve("gmQuick").classList.remove("gm-live"),ve("gmComposer").hidden=P,o.hidden=!P,ve("cueTabOpen").setAttribute("aria-pressed",String(P)),ve("cueTabQuick").setAttribute("aria-pressed",String(!P)),ve("gmPanel").scrollTop=0,P&&(ge(),w("本段仅在本机编辑。试演不会发给玩家。")))}function ye(P){return JSON.stringify([P.host,P.free,P.seats.map(H=>H.id)])}function W(P=n.sheet()){g!==ye(P)&&(x=!1,g=ye(P),v&&K(),(P.guest||n.active()&&!P.free)&&oe(!1),o.hidden||w("席位有变化，定向内容请重新确认。")),ve("cueAll").disabled=n.active(),ve("cueAll").title=n.active()?"请离桌后连排；本段可单独试演。":"从头试演本视角的所有段落",ve("cueLive").hidden=!(P.free&&P.host),o.hidden||de()}function me(){let P=n.sheet(),H=Br(k()),fe=H.wanted.filter(C=>!P.seats.some(y=>"P"+(y.id+1)===C)),be=P.free&&P.host&&P.seats.length>0&&!fe.length&&g===ye(P);return{...H,ready:be,missing:fe}}function de(){let P=ve("cueSend"),H=ve("cueArm"),fe=ve("cueGuard");P.disabled=!0,H.hidden=!0,P.textContent=k().to==="all"?"发送给全体":"私发给 "+k().to;try{let{wanted:be,missing:C,ready:y}=me(),D=be.join("、");H.hidden=!y||!be.length||x,H.textContent="确认 "+D,fe.textContent=C.length?C.join("、")+" 尚未接入，已锁定发送。":y?be.length?x?"已确认 "+D:"请确认 "+D+" 的实际玩家。":"全体收件 · 不含段名和备注。":"等候玩家接入。",P.disabled=!y||!!be.length&&!x||!h.hidden}catch{fe.textContent="段落尚未填写完整，不能发送。"}}ve("cueArm").onclick=()=>{try{let P=me();P.ready&&P.wanted.length&&(x=!0),de()}catch(P){R(P)}};function X(){try{let{ready:P,wanted:H,target:fe}=me();if(!P||!h.hidden||H.length&&!x){w("先核对收件人和席位。",!0);return}K();let be=n.narrate(fe,k().text);x=!1,de(),w("第 "+(m+1)+" 段已发出 · "+be.count+" 人收件，"+be.withFx+" 人含声光。")}catch(P){R(P)}}ve("cueSend").onclick=X,a.addEventListener("keydown",P=>{P.key==="Enter"&&(P.ctrlKey||P.metaKey)&&!P.isComposing&&P.keyCode!==229&&!P.repeat&&(P.preventDefault(),!ve("cueLive").hidden&&!o.hidden&&X())});function ne(P,H){return vd(H+1)+"  "+(P.to==="all"?"全体":P.to)+"  "+(P.label.trim()||P.text.replace(/〔[^〕]*〕/gu,"").trim().slice(0,19)||"待填写")}function ue(){let P=k(),H=ve("cueChips"),fe=ve("cueCount");H.replaceChildren(),c.dataset.direct=String(P.to!=="all"),ve("cueSummary").textContent=P.note.trim()?"主持备注 · 已填写，仅全稿保留":"主持备注 · 仅本机和全稿";try{let{script:be}=Br(P);fe.textContent=[...be.text].length+" / 420 字　"+be.cues.length+" / 8 效果";for(let C of be.cues){let y=document.createElement("span");y.dataset.fx=C.fx,y.textContent=(C.at?"第"+C.at+"字后":"开头")+" · "+(C.to?"P"+(C.to+1)+" ":"")+(mi[C.fx]||C.fx.slice(6).replace("local","本地时间")),H.append(y)}}catch(be){fe.textContent=_d[be.message]||r[be.message]||"请检查本段"}de()}function ge(){let P=k();ve("cueName").value=d.title,ve("cueLabel").value=P.label,a.value=P.text,ve("cueNote").value=P.note,c.value=P.to,ve("cueAudience").value="all",ve("cueAudience").disabled=P.to!=="all",l.replaceChildren(...d.cards.map((H,fe)=>new Option(ne(H,fe),String(fe)))),l.value=String(m),ve("cuePrev").disabled=ve("cueUp").disabled=m===0,ve("cueNext").disabled=ve("cueDown").disabled=m===d.cards.length-1,ve("cueCopy").disabled=ve("cueAdd").disabled=d.cards.length>=xc,ve("cueRemove").disabled=d.cards.length===1,ve("cueTabOpen").textContent="主持稿 · "+(m+1)+"/"+d.cards.length,ue()}function _e(){K(),I(),x=!1,w("");let P=k();Object.assign(P,{label:ve("cueLabel").value,to:c.value,text:a.value,note:ve("cueNote").value}),d.title=ve("cueName").value,l.options[m].textContent=ne(P,m),z(),ue()}for(let P of["cueName","cueLabel","cueText","cueNote"])ve(P).addEventListener("input",_e);c.onchange=()=>{c.value!=="all"&&(u.value=c.value,ve("cueAudience").value="all"),ve("cueAudience").disabled=c.value!=="all",_e()},ve("cueInsert").onclick=()=>{let P=ve("cueFX").value,H=ve("cueAudience").value;if(P==="clock"&&!ve("cueTime").value){w("先选一个时间。",!0);return}let fe=P==="clock"?"时间:"+ve("cueTime").value:P==="local"?"本地时间":mi[P],be="〔"+(H==="all"?"":H+":")+fe+"〕";if(a.value.length+be.length-a.selectionEnd+a.selectionStart>1200){R(Error("length"));return}a.setRangeText(be,a.selectionStart,a.selectionEnd,"end"),_e(),a.focus()};function Ie(P,H=!1){P<0||P>=d.cards.length||(K(),I(),x=!1,m=P,k().to!=="all"&&(u.value=k().to),H&&z(),ge(),w("第 "+(m+1)+" 段 · "+(k().to==="all"?"全体玩家":"仅 "+k().to)))}l.onchange=()=>Ie(Number(l.value)),ve("cuePrev").onclick=()=>Ie(m-1),ve("cueNext").onclick=()=>Ie(m+1);function He(P){d.cards.length>=xc||(d.cards.splice(m+1,0,P?{...k()}:yc()),Ie(m+1,!0),ve("cueLabel").focus())}ve("cueAdd").onclick=()=>He(!1),ve("cueCopy").onclick=()=>He(!0);function L(P){let H=m+P;if(H<0||H>=d.cards.length)return;let[fe]=d.cards.splice(m,1);d.cards.splice(H,0,fe),Ie(H,!0)}ve("cueUp").onclick=()=>L(-1),ve("cueDown").onclick=()=>L(1),ve("cueRemove").onclick=()=>{d.cards.length<2||!confirm("删除第 "+(m+1)+" 段和这段的备注？")||(d.cards.splice(m,1),Ie(Math.min(m,d.cards.length-1),!0))};function $(P){(T||!A)&&!confirm("用新稿替换本机当前主持稿？请先导出需要保留的全稿。")||(T=!1,d=P,Ie(0,!0),ve("cuePrivate").open=!1)}ve("cueNew").onclick=()=>$(vc()),ve("cueDemo").onclick=()=>$(wu());function Y(P){if(!(P&&n.active()))try{let H=xd(d,u.value,P?null:m);K(),v=!0;let fe=u.value;i(H,fe,(be,C)=>w(fe+" 本机试演 "+(C+1)+"/"+H.length+" · 第 "+(be+1)+" 段，不广播。"),()=>w(fe+" 试演结束 · "+H.length+" 段。点停止回到桌面。"))}catch(H){R(H)}}ve("cuePlay").onclick=()=>Y(!1),ve("cueAll").onclick=()=>Y(!0),ve("cueStop").onclick=()=>{K(),w("已停止试演。")},u.onchange=()=>{K(),w("视角："+u.value)},ve("cueExport").onclick=()=>{try{let P=_c(d);x=!1,K(),I(),b=P,ve("cueHeading").textContent="完整 JSON · 仅交给可信任的主持人",ve("cueExcerpt").textContent=d.title+"　/　"+d.cards.length+` 段
包含所有私发、定向效果和主持备注。若要给玩家看，请取消并选择「分享副本」。`,ve("cueURL").hidden=!0,ve("cueAccept").textContent="下载完整 JSON",h.hidden=!1,ve("gmPanel").scrollTop=0,de()}catch(P){R(P)}};function G(P,H=""){x=!1,K(),I(),p=H?null:P,ve("cueHeading").textContent=(H?"公开链接 · 已去除私发、定向效果、标题、段名和备注":"准备导入 · "+P.title)+" / "+P.cards.length+" 段",ve("cueExcerpt").textContent=P.cards.map((fe,be)=>vd(be+1)+"　"+(fe.to==="all"?"全体":fe.to)+"　"+fe.text).join(`

`),ve("cueURL").hidden=!H,ve("cueURL").value=H,ve("cueAccept").textContent=H?"复制公开链接":"确认载入",h.hidden=!1,ve("gmPanel").scrollTop=0,de()}ve("cueImport").onclick=()=>ve("cueFile").click(),ve("cueFile").onchange=async P=>{let H=P.target.files[0];if(P.target.value="",!H)return;I(),de();let fe=_;try{if(H.size>Jo)throw Error("sizeFile");let be=await H.text();if(o.hidden||!ve("gmPanel").open||ve("gmHost").hidden)return;if(fe!==_){w("本机内容有变化，请再导入一次。",!0);return}G(Xs(be))}catch(be){R(be)}},ve("cueShare").onclick=()=>{try{G(bc(d),md(d,s()))}catch(P){R(P)}},ve("cueDismiss").onclick=()=>{I(),de(),w("保留了当前主持稿。")},ve("cueAccept").onclick=async()=>{if(b){let H=document.createElement("a");H.download="nightdesk-gm.json",H.href=URL.createObjectURL(new Blob([b],{type:"application/json"})),document.body.append(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(H.href),3e4),I(),de(),w("已请求导出完整主持稿 · "+d.cards.length+" 段。");return}if(p){$(p);return}let P=ve("cueURL");if(P.value)try{await navigator.clipboard.writeText(P.value),ve("cueAccept").textContent="已复制"}catch{P.focus(),P.select(),ve("cueAccept").textContent="请手动复制"}};function Q(){n.active()&&!n.sheet().host||(e(),oe(!0))}function he(P){if(!(n.active()||document.querySelector("dialog[open]"))){Q();try{G(gd(P))}catch(H){R(H)}}}return ve("openBook").onclick=Q,ve("cueTabOpen").onclick=()=>oe(!0),ve("cueTabQuick").onclick=()=>oe(!1),ve("gmPanel").addEventListener("close",()=>{K(),I(),x=!1,de()}),ge(),W(),{refresh:W,link:he,open:Q}}var A4=[["灯与设备",["lamp","lampOff","lampOn","blackout","powerCycle","reboot","signal","loading"]],["窗外光线",["red","violet","emerald","night","blueHour","dawn","noon","sunset"]],["天气",["rain","storm","thunder","clear"]],["异响",["knock","footsteps","phone","wrongLine","clockSlip","apparition"]]],Vr={marker:"效果标记未闭合，或找不到此效果。",player:"指定的玩家不在线，或不属于本次收件人。请重新选择。",size:"每条旁白最多 420 字。",marks:"每段最多 8 个效果。",empty:"先输入旁白，或选择一个效果。",room:"请先主持一场自由跑团。",refused:"目标已关闭声光事件。",cooldown:"上一段刚发出，请稍等。"},Mc=`〔时间:03:17〕门外开始下雨。〔下雨〕
你听见有人在楼梯上走。〔脚步〕脚步停在门前。〔灯闪〕
〔红光〕窗外的雨，变成了红色。`,Ke=n=>document.getElementById(n);function Hr(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i&&(s.textContent=i),n.append(s),s}function Md(n,e,t){let i=Hr(n,"button","",e);return i.type="button",i.onclick=t,i}function Sd({peers:n,preview:e,stopPreview:t,getLocale:i,base:s,perform:r}){let o=Ke("gmPanel"),a=Ke("gmText"),l=Ke("gmTarget"),c=Ke("gmRoute"),u=Ke("gmReceipt"),h=Ke("gmHistory"),f=Ke("gmQuick"),d=Ke("gmFire"),m=Ke("gmHost"),x="",g=null,p="",b=!1,_;function v(I,K=!1){u.textContent=I,u.classList.toggle("gm-bad",K)}function T(){try{if(!a.value){Ke("gmCount").textContent="0 / 420 字";return}let I=Gs(a.value);Ke("gmCount").textContent=[...I.text].length+" / 420 字  ·  "+I.cues.length+" / 8 效果"}catch(I){Ke("gmCount").textContent=Vr[I.message]||"请检查旁白。"}}function A(I,K){if(!K)return;let oe=Hr(h,"div","gm-entry");for(Hr(oe,"strong","",I),Hr(oe,"span","",K);h.childElementCount>80;)h.firstElementChild.remove();h.scrollTop=h.scrollHeight}function w(){try{if(!l.value||l.dataset.lost==="1")throw Error("player");b&&(b=!1,t());let I=n.narrate(l.value,a.value);g=Z(),a.value="",T(),v("已发出：旁白或效果 "+I.count+" 人 · 含声光 "+I.withFx+" 人"),a.focus()}catch(I){v(Vr[I.message]||"未发出，请检查席位。",!0)}}function R(I){let K=mi[I]||I;if(!c.value){v(Vr.player,!0);return}let oe=c.value&&c.value!=="all"?"P"+(+c.value+1)+":":"";a.setRangeText("〔"+oe+K+"〕",a.selectionStart,a.selectionEnd,"end"),a.focus(),T()}function M(I){if(!n.active()){b=!0,e({text:"",cues:[{fx:I,at:0}]},!0),v("本机试演 · "+mi[I]);return}b&&(t(),b=!1);let K=c.value==="all"?l.value:c.value;if(!K||!l.value||l.dataset.lost==="1"||l.value!=="all"&&K!==l.value){v(Vr.player,!0);return}let oe=n.direct(K,I);v(oe?"即时触发 · "+mi[I]:"未触发：目标未接收，或仍在冷却。",!oe)}function S(){f.replaceChildren();for(let[I,K]of A4){let oe=Hr(f,"div","gm-group");Hr(oe,"span","",I);for(let ye of K){let W=Md(oe,mi[ye],()=>d.checked?M(ye):R(ye));W.dataset.fx=ye,W.title=kn(i(),ye)}}}function U(I,K,oe){let ye=I.value,W=I.dataset.lost==="1"||!ye&&I.options.length>0;I.replaceChildren(new Option(oe,"all"),...K.map(me=>new Option("P"+(me.id+1)+(me.enable?"":" · 仅文字"),String(me.id)))),W||ye&&![...I.options].some(me=>me.value===ye)?(I.add(new Option("重新选择",""),0),I.value="",I.dataset.lost="1"):I.value=ye||"all"}function B(I=n.sheet()){let K=I.free&&I.host;if(p&&p!==(I.free?"table":"solo")){h.replaceChildren();for(let W of[c,l])I.free&&W===l&&a.value&&W.dataset.lost==="1"||(W.value="all",W.dataset.lost="0");g=null,d.checked=!1,f.classList.remove("gm-live"),I.free||(a.value=""),T(),v("")}p=I.free?"table":"solo";let oe=JSON.stringify([I.host,I.free,I.actor,I.seats]);if(Ke("gmStatus").textContent=K?"GM / "+I.seats.length+" 位玩家"+(I.actor?" · 轮到 P"+(I.actor+1):" · 等候加入"):I.free?"P"+(I.me+1)+" / "+(I.actor===I.me?"轮到你行动":"轮到 P"+(I.actor+1)):"本机排练 · 未广播",Ke("gmStart").hidden=n.active(),Ke("gmInvite").textContent=n.active()?"邀请 / 连接管理":"加入跑团",Ke("gmHost").hidden=I.guest||n.active()&&!K,Ke("gmSend").disabled=!K||!I.seats.length,Ke("gmRecipients").hidden=!K,K&&l.dataset.lost==="1"&&v("请重新选择收件人。此条尚未发送。",!0),Ke("gmSeatRow").hidden=!K||!I.seats.length,Ke("gm").textContent=I.free?I.host?"GM 台":"团录":"GM",_?.refresh(I),x===oe)return;x=oe,U(l,I.seats,"全体玩家"),U(c,I.seats,"跟随旁白");let ye=Ke("gmSeats");ye.replaceChildren();for(let W of I.seats){let me=Md(ye,"P"+(W.id+1)+(I.actor===W.id?" ◂":""),()=>n.choose(W.id));me.setAttribute("aria-pressed",String(I.actor===W.id)),me.title="指定 P"+(W.id+1)+" 行动"}}function J(){Ke("viewer").hidden&&Ke("play").click(),B(),o.open||o.showModal(),!m.hidden&&Ke("gmComposer").hidden===!1&&a.focus({preventScroll:!0}),h.scrollTop=h.scrollHeight}Ke("gm").onclick=J;function N(){b&&(b=!1,t())}Ke("gmInvite").onclick=()=>{N(),o.close(),Ke("connect").click()},Ke("gmStart").onclick=()=>{N(),o.close(),n.openGM(),Ke("connect").click()},Ke("openDesk").onclick=()=>{Ke("session").close(),J()},Ke("gmSend").onclick=w,Ke("gmClockAdd").onclick=()=>{let I=Ke("gmClock").value;I&&R("时间:"+I)},Ke("gmClockBack").onclick=()=>R("本地时间"),Ke("gmTemplate").onchange=()=>{let I={storm:"〔时间:03:17〕〔雷雨〕广播响了。〔灯闪〕今晚最后一班车，已经驶入地下二层。〔红光〕请各位不要下车。",power:`有人把总闸扳了下来。〔停电重启〕
屏幕上只剩一句话：你刚才为什么没有跟着我走？`,violet:"〔破晓〕天色快亮了。〔人影〕玻璃上多了一道你的倒影。〔紫光〕它先眨了眼。",twins:`〔下雨〕你们都收到了同一封信。〔P2:红光〕〔P3:绿光〕
谁先说出窗外的颜色？`},K=Ke("gmTemplate"),oe=I[K.value];oe&&(!a.value||a.value===Mc||confirm("替换当前旁白？"))&&(a.value=oe,T()),K.value=""};function Z(){return{text:a.value,to:l.value||null}}function z(I){!I||a.value&&a.value!==Mc&&!confirm("替换当前旁白？")||(a.value=I.text,T(),I.to!=="all"?([...l.options].some(K=>K.value==="")||l.add(new Option("重选收件人",""),0),l.value="",l.dataset.lost="1",v((I.to?"原目标 P"+(+I.to+1):"未记录原收件人")+" · 请重选收件人后发送。",!0)):(l.value="all",l.dataset.lost="0",v("本条发给全体，请核对。")))}Ke("gmBookmark").onclick=()=>{if(!a.value.trim())return;let I=a.value.replace(/〔[^〕]*〕/gu,"").slice(0,15)||"声光组合";try{let K=Z(),oe=[K,...k.filter(ye=>ye.text!==K.text||ye.to!==K.to)].slice(0,16);localStorage.setItem("nightdesk.gm.cards.v1",JSON.stringify(oe)),k=oe,q(),v("已存到本机 · "+I)}catch{v("浏览器未允许保存。",!0)}};let k=[];try{let I=JSON.parse(localStorage.getItem("nightdesk.gm.cards.v1")||"[]");Array.isArray(I)&&(k=I.map(K=>typeof K=="string"?{text:K,to:null}:K).filter(K=>typeof K?.text=="string"&&K.text.length<=1200&&(K.to===null||K.to==="all"||/^[1-7]$/.test(K.to))).slice(0,16))}catch{}function q(){let I=Ke("gmCards");I.replaceChildren(new Option("本机台词 · "+k.length,"")),k.forEach((K,oe)=>I.add(new Option(String(oe+1)+" / "+(K.to==="all"?"全体":K.to?"P"+(+K.to+1):"待选")+" · "+K.text.slice(0,24),String(oe))))}q(),Ke("gmCards").onchange=I=>{I.target.value!==""&&(z(k[Number(I.target.value)]),I.target.value="")},Ke("gmDemo").onclick=()=>{a.value&&!confirm("替换当前旁白？")||(a.value=Mc,T(),a.focus())},Ke("gmLast").onclick=()=>z(g),Ke("gmPreview").onclick=()=>{try{let I=Gs(a.value),K=Number(c.value)||Number(l.value)||I.cues.find(ye=>ye.to)?.to||1,oe=Or(I,K,!0);if(!oe.text.trim()&&!oe.cues.length)throw Error("player");b=!0,e(oe,!1),v("本机试演 · P"+(K+1)+" 视角，不发送。")}catch(I){v(Vr[I.message]||"请检查旁白。",!0)}},Ke("gmStop").onclick=()=>{b=!1,t(),v("本机已恢复。")},o.addEventListener("close",()=>{N(),d.checked=!1,f.classList.remove("gm-live")}),a.addEventListener("input",T),a.addEventListener("keydown",I=>{I.key==="Enter"&&(I.ctrlKey||I.metaKey)&&!I.isComposing&&I.keyCode!==229&&!I.repeat&&!Ke("gmSend").disabled&&(I.preventDefault(),w())});for(let I of[l,c])I.onchange=()=>{I.dataset.lost=I.value?"0":"1",I.value?I===l&&v(I.value==="all"?"旁白将发送给全体。":"旁白仅发给 P"+(+I.value+1)+"。"):v("请重新选择收件人。此条尚未发送。",!0)};return d.onchange=()=>{f.classList.toggle("gm-live",d.checked),v(d.checked?"即时模式：点击直接触发，不会插入旁白。":"插入模式：在光标处添加效果。")},a.value=Mc,S(),T(),B(),_=bd({peers:n,base:s,openPane:J,errors:Vr,end:N,perform(...I){N(),b=!0,r(...I)}}),{refresh:B,showHistory:A,link:_.link,openBook:_.open}}var qs=8,Au=32768,gn=512*1024,Sc=16384,wd="nightdesk/1",Td=new TextEncoder,sn=n=>{if(!n)throw new Error("protocol")},Ed=n=>Number.isInteger(n)&&n>=0&&n<qs,Ad=(n,e)=>Number.isSafeInteger(e?.turn)&&e.turn>=0&&!!Jt(n,e.node);function Cd({order:n,director:e},t){let i=e?n.slice(1):n;return i[(i.indexOf(t)+1)%i.length]??0}function Rd(n,e){return sn(n?.type==="cue"&&Number.isSafeInteger(n.id)&&n.id===e+1&&Object.keys(n).length===3&&Mi.includes(n.fx)),n.fx}function Id(n,e,t=!1){return sn(Ad(n,e)),{book:n,state:{node:e.node,turn:e.turn},me:0,order:[0],actor:0,director:t}}function Pd(n){let e=Array.from({length:qs},(t,i)=>i).find(t=>!n.order.includes(t));return sn(Ed(e)),n.order.push(e),n.director&&n.actor===0&&(n.actor=e),e}function Ld(n,e){sn(e!==0&&n.order.includes(e)),n.actor===e&&(n.actor=n.order.length===2?0:Cd(n,e)),n.order=n.order.filter(t=>t!==e)}function Dd({order:n,actor:e,state:t,director:i},s){return{type:"seats",director:i,order:[...n],actor:e,state:{...t},me:s}}function Ud(n,e,{order:t,actor:i,state:s,me:r,director:o=!1}){return sn(typeof o=="boolean"&&(!o||i!==0)&&(!e||o===e.director)),sn(Array.isArray(t)&&t.length<=qs&&t.every(Ed)&&t[0]===0&&new Set(t).size===t.length&&r!==0&&t.includes(r)&&t.includes(i)),sn(Ad(n,s)),e&&sn(e.me===r&&e.state.node===s.node&&e.state.turn===s.turn),{book:n,me:r,order:t,director:o,actor:i,state:{node:s.node,turn:s.turn}}}function Cu(n,e){return!!n&&n.order.length>=2&&n.actor===e&&n.state.turn<Number.MAX_SAFE_INTEGER&&Jt(n.book,n.state.node).choices.length>0}function jo(n,e,t){if(!Cu(n,e))return!1;let i=er(n.book,n.state,t);return i?(n.state=i,n.actor=Cd(n,e),!0):!1}function Nd(n,{type:e,sdp:t}){let i=JSON.stringify({protocol:wd,link:n,type:e,sdp:t});return wc(i,e,n),i}function wc(n,e,t){sn(typeof n=="string"&&n.length<=Au);let i=JSON.parse(n);sn(i?.protocol===wd&&typeof i.link=="string"&&/^[0-9a-f]{32}$/.test(i.link)&&(!t||t===i.link)&&i.type===e&&typeof i.sdp=="string");let s=i.sdp.match(/^m=.*$/gm);return sn(s?.length===1&&/^m=application \d+ (?:UDP\/)?DTLS\/SCTP /.test(s[0])),sn(/^a=candidate:/m.test(i.sdp)),{link:i.link,description:{type:e,sdp:i.sdp}}}function Ru(n,e=1024){sn((e===1024||e===4096)&&typeof n=="string"&&n.length<=e&&Td.encode(n).length<=e);let t=JSON.parse(n);return sn(typeof t?.type=="string"),t}function Fd(n){let e=Td.encode(JSON.stringify(n));if(e.length>gn)throw new Error("tooLarge");return e}function Od(n){if(n>gn)throw new Error("tooLarge");sn(Number.isInteger(n)&&n>0);let e=new Uint8Array(n),t=0;return i=>(sn(i instanceof ArrayBuffer&&i.byteLength===Math.min(Sc,n-t)&&t<n),e.set(new Uint8Array(i),t),t+=i.byteLength,t===n?Hi(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))):null)}var C4={table:["主持自由跑团 · GM 写旁白，玩家轮流自由输入","GM セッション：自由入力と演出","Host a GM table · free-text turns"],tableHelp:["开自由团只发送空白桌面。玩家行动全员可见，GM 可发送私信和环境事件。请私下交换连接码，直连会暴露网络地址。","行動は全員に表示。GM の手元の原稿は共有しません。接続コードは非公開で交換してください。","Player actions are public. GM notes are not transmitted. Exchange codes privately; P2P reveals network addresses."],directors:["创建时只当导演，不参与轮流输入","作成時は演出のみ（手番なし）","Host as director only · skip my turns"],roleD:["导演","演出","Director"],receive:["加入时接收房主声光事件（可随时关闭）","ホストの音と光の演出を受け取る（変更可）","Allow host effects when joining (change anytime)"],desk:["分机 317  /  导演台","内線 317  /  演出卓","EXT. 317  /  CUE DESK"],who:["接收者","宛先","To"],which:["环境事件","演出","Cue"],all:["所有已开启的玩家","有効な全員","All opted-in players"],fire:["触发","送信","Send cue"],off:["拒收","受信オフ","Off"],old:["需更新","要更新","Update needed"],tip:["仅改变对方房间，不显示指令、不占回合。每位玩家间隔 3.5 秒。","受信側のみ。手番は進みません。間隔は一人 3.5 秒。","Remote room only. No text or turn spent. 3.5 s cooldown per player."],dispatched:["事件已发出 · 人数 ","送信人数：","Dispatched · players: "],wait:["无人可接收，或事件仍在冷却。","対象なし、または待機中です。","No recipients ready or still cooling down."],layout:["房主逐人邀请，最多 7 位来宾。按加入顺序轮流，离线跳过。房主离开后各自保留当前进度，可重新建房。","招待は一人ずつ、最大 7 名。参加順で、離脱者は飛ばします。ホスト退出後は各自の進行から再開できます。","Invite up to 7 guests individually. Turns follow join order and skip leavers. If the host leaves, continue locally or host again."],solo:["单机 · 可供 2–8 人直连","ソロ · 2～8 人で直接接続","Solo · 2–8 players over a direct connection"],host:["房主","ホスト","Host"],guest:["玩家","プレイヤー","Player"],online:["人在线","人が参加中","online"],yours:["轮到你了","あなたの番","Your turn"],next:["轮到","次の手番：","Playing: "],waiting:["等待玩家加入","参加者を待っています","Waiting for players"],sent:["等待房主确认行动…","ホストの確認待ち…","Waiting for confirmation…"],end:["已到结局 · 离开联机后可重开","終了 · 退出すると再開できます","The end · Leave to restart"],invite:["创建邀请","招待を作る","Create invitation"],another:["再邀请一人","もう一人招待","Invite another player"],join:["生成答复并加入","返信を作って参加","Create reply & join"],accept:["确认答复","返信を確定","Accept reply"],cancel:["取消邀请","招待を取り消す","Cancel invitation"],leave:["退出联机","退出する","Leave session"],input:["收到的邀请","届いた招待","Invitation from host"],reply:["收到的答复","届いた返信","Reply from guest"],offer:["将此邀请私发给一人，再粘贴对方答复。","この招待を一人に送り、届いた返信を貼り付けてください。","Send this invitation privately to one player, then paste their reply."],answer:["将此答复发回房主，等房主确认。","この返信をホストに送り、確認を待ってください。","Send this reply back to the host and wait for confirmation."],copy:["复制","コピー","Copy"],copied:["已复制","コピーしました","Copied"],manual:["请手动复制选中的连接码。","選択されたコードを手動でコピーしてください。","Copy the selected code manually."],stun:["使用 Google 公共 STUN（向其发送 IP 地址）","Google 公開 STUN を使用（IP アドレスを送信）","Use Google public STUN (shares your IP with Google)"],privacy:["仅与信任的人交换连接码，直连会暴露网络地址。房主共享当前完整剧本和进度。加入会替换当前游玩内容，请先保存。","信頼できる相手とだけコードを交換してください。直接接続では通信先に IP アドレスが伝わります。ホストは脚本全体と進行状況を共有します。参加するとプレイ中の作品が置き換わるので、先に保存してください。","Exchange codes only with trusted players. A direct connection can reveal network addresses. Hosting shares the full story and progress. Joining replaces your current game; save it first."],help:["默认无需服务器。跨网络时双方可勾选 STUN 后重试；部分 NAT 下仍可能失败。断线后由房主重新邀请。","初期設定ではサーバー不要。別の回線なら両者で STUN を有効にして再試行できます。NAT によっては接続できません。切断後はホストが再招待します。","No server by default. Across networks, both players can opt into STUN and retry. Some NATs still block direct play. To reconnect, ask the host for a new invitation."],unsupported:["此浏览器缺少 WebRTC 支持。","このブラウザーでは WebRTC が使えません。","WebRTC is unavailable in this browser."],gather:["正在生成连接码…","コードを作成中…","Preparing a connection code…"],connecting:["正在连接…","接続中…","Connecting…"],syncing:["同步剧本中…","脚本を同期中…","Syncing story…"],connected:["玩家已连入","接続しました","Connected"],lost:["连接中断，正在重试…","接続が途切れました。再試行中…","Connection interrupted. Retrying…"],dropped:["有玩家离线。可重新邀请。","参加者が退出しました。再招待できます。","A player disconnected. You can invite them again."],disconnected:["已断线。请向房主索取新邀请。","切断されました。新しい招待を受け取ってください。","Disconnected. Ask the host for a new invitation."],invalid:["连接码无效或与本次邀请不符。","無効なコード、または別の招待への返信です。","Invalid code or a reply to a different invitation."],failed:["连接失败，请用新邀请重试。","接続失敗。新しい招待で再試行してください。","Connection failed. Try a new invitation."],protocol:["联机数据有误，已断开此连接。","受信データが不正なため接続を閉じました。","Invalid session data. Connection closed."],tooLarge:["联机剧本上限为 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Multiplayer stories are limited to 512 KiB (UTF-8)."],rejected:["行动未生效，请核对回合和指令。","手番とコマンドを確認してください。","Move rejected. Check your turn and command."]};function kd(n,e,t){let i=de=>C4[de][{"zh-Hans":0,ja:1,en:2}[e()]??2];function s(de,X,ne,ue){let ge=document.createElement(de);return ne&&(ge.dataset.peer=ne),ue&&(ge.className=ue),X.append(ge),ge}function r(de,X){let ne=s("button",de,X);return ne.type="button",t[X]&&ne.addEventListener("click",t[X]),ne}function o(de,X){let ne=s("div",n,null,"peer-field"),ue=s("label",ne),ge=s("span",ue),_e=s("textarea",ue,de);return Object.assign(_e,{readOnly:X,spellcheck:!1,rows:3,maxLength:Au+1,autocomplete:"off",dir:"ltr"}),_e.setAttribute("autocapitalize","off"),{group:ne,title:ge,area:_e}}let a=s("p",n,"status","peer-status");a.setAttribute("role","status");let l=s("p",n,null,"peer-note"),c=s("p",n,null,"peer-note"),u=(de,X)=>{let ne=s("label",n,null,"peer-stun"),ue=s("input",ne,de),ge=s("span",ne);return ue.type="checkbox",ue.autocomplete="off",ue.checked=X,{row:ne,box:ue,caption:ge}},h=u("table",!1),f=u("director",!1),d=u("receive",!0);d.box.addEventListener("change",t.permission);let m=s("fieldset",n,"desk"),x=s("legend",m),g=s("div",m,"players","peer-line"),p=de=>{let X=s("label",m),ne=s("span",X),ue=s("select",X,de);return{title:ne,menu:ue}},b=p("target"),_=p("effect"),v=r(m,"fire"),T=s("p",m,null,"peer-note"),A=s("output",m,"receipt");A.setAttribute("aria-live","polite");function w(de){A.textContent=de?i("dispatched")+de:i("wait")}function R(de,X,ne){de.title.textContent=i(X);let ue=de.menu,ge=ue.value,_e=ue.dataset.lost==="1"||!!ge&&!ne.some(Ie=>Ie[0]===ge);if(ue.dataset.lost=_e?"1":"0",!!ue.replaceChildren){ue.replaceChildren();for(let[Ie,He,L]of ne){let $=s("option",ue);$.value=Ie,$.textContent=He,$.disabled=!!L}ue.value=_e?"":ge||ne[0][0]}}function M(){v.disabled=!b.menu.value||!!b.menu.selectedOptions?.[0]?.disabled}b.menu.addEventListener("change",()=>{b.menu.dataset.lost="0",M()}),v.onclick=()=>t.direct(b.menu.value,_.menu.value);let S=s("label",n,null,"peer-stun"),U=s("input",S,"stun"),B=s("span",S);U.type="checkbox",U.autocomplete="off";let J=s("div",n,null,"peer-actions"),N=r(J,"invite"),Z=o("output",!0),z=r(Z.group,"copy"),k=o("input",!1),q=s("div",n,null,"peer-actions"),I=r(q,"join"),K=r(q,"accept"),oe=r(q,"cancel"),ye=r(q,"leave"),W=s("p",n,null,"peer-note");function me({role:de,room:X,free:ne,pending:ue,sending:ge,notice:_e,supported:Ie,seats:He}){let L=de==="host",$=!de,Y=ue?.phase,G=Y&&Y!=="offer"&&Y!=="answer",Q=X?.order.length>=qs,he=i("solo");if(X){let P=X.order.length===1?i("waiting"):ge?i("sent"):X.actor===X.me?i("yours"):i("next")+"P"+(X.actor+1);he=i(L&&X.director?"roleD":de)+" P"+(X.me+1)+" · "+X.order.length+" "+i("online")+" · "+P}else $||(he=i(de));if(Ie||(he=i("unsupported")),_e==="end"&&(he=i("end")),a.textContent=[he,G?i(Y):"",_e&&_e!=="end"?i(_e):""].filter(Boolean).join(" · "),c.textContent=i("layout"),h.row.hidden=!$||!Ie,h.caption.textContent=i("table"),f.row.hidden=!$||!Ie||h.box.checked,f.caption.textContent=i("directors"),d.row.hidden=L||!Ie,d.caption.textContent=i("receive"),m.hidden=ne||!L||!He.length,m.hidden)A.textContent="",b.menu.value="",b.menu.dataset.lost="0";else{x.textContent=i("desk"),g.textContent=X.order.map(H=>(X.actor===H?"▶ ":"")+"P"+(H+1)+(H===0?" "+i(X.director?"roleD":"host"):"")).join("  ·  ");let P=He.map(H=>[String(H.id),"P"+(H.id+1)+(H.enabled?"":" / "+i(H.stage?"off":"old")),!H.enabled]);R(b,"who",[["all",i("all"),!He.some(H=>H.enabled)],...P]),R(_,"which",Mi.map(H=>[H,kn(e(),H)])),v.textContent=i("fire"),T.textContent=i("tip"),M()}l.hidden=!$&&!ne,l.textContent=i(ne||h.box.checked?"tableHelp":"privacy"),W.textContent=i("help"),S.hidden=!Ie||!!ue||!$&&!L||Q,B.textContent=i("stun"),J.hidden=S.hidden,N.textContent=i(L?"another":"invite"),Z.group.hidden=!ue?.code,Z.area.value!==(ue?.code||"")&&(Z.area.value=ue?.code||""),Z.title.textContent=i(L?"offer":"answer"),z.textContent=i("copy"),k.group.hidden=!Ie||!$&&Y!=="offer",k.title.textContent=i(L?"reply":"input"),I.hidden=!Ie||!$,K.hidden=Y!=="offer",oe.hidden=!L||!ue,ye.hidden=$;for(let P of[I,K,oe,ye])P.textContent=i(P.dataset.peer);return a.textContent}return h.box.addEventListener("change",()=>{f.row.hidden=h.box.checked,l.textContent=i(h.box.checked?"tableHelp":"privacy")}),{table:h.box,input:k.area,output:Z.area,stun:U,draw:me,director:f.box,receive:d.box,receipt:w}}var Bd="nightdesk/1",R4=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),zd=n=>({turn:n?.turn,from:n?.from,edge:n?.edge}),gi=(n,e)=>{if(n.channel.bufferedAmount>1024*1024)throw new Error("backlog");n.channel.send(JSON.stringify(e))};function Vd({container:n,getLocale:e,getBook:t,getState:i,onState:s,onStatus:r,onCue:o=()=>{},onLine:a=()=>{},onTable:l=()=>{},onSilence:c=()=>{},onAccepted:u=()=>{}}){let h=typeof RTCPeerConnection=="function",f=new Set,d=null,m=null,x=null,g=null,p=!1,b="",_=new Map,v=!1,T="",A=-1/0,w=null,R=()=>v&&!!m,M=()=>({free:R(),host:d==="host",guest:d==="guest",me:m?.me,turn:m?.state.turn,actor:m?.actor,seats:[...f].filter(y=>y.seat!==null).map(y=>({id:y.seat,enable:y.enabled}))}),S=()=>d!==null,U=()=>!S()||!p&&Cu(m,m?.me),B=kd(n,e,{invite:H,join:fe,copy:C,accept:be,leave:X,cancel:ne,direct:q,permission:k});function J(){let y=m&&!Jt(m.book,m.state.node).choices.length,D=Array.from(f).filter(F=>F.seat!==null).map(F=>({id:F.seat,enabled:F.enabled,stage:F.stage}));return B.draw({role:d,room:m,free:v,pending:x,sending:p,seats:D,notice:y?"end":b,supported:h})}function N(y=""){b=y,r(J()),l(M())}function Z(y=""){p=!1,v||s(m.book,{...m.state}),N(y)}function z(){return d!=="guest"||B.receive.checked}function k(){B.receive.checked||c();let[y]=f;if(d==="guest"&&y?.stage&&y.book)try{gi(y,{type:"receive",enabled:B.receive.checked})}catch{ge(y)}}function q(y,D){if(d!=="host"||!m||!Mi.includes(D))return!1;let F=0;for(let se of f){if(!se.stage||!se.enabled||se.seat===null||!(y==="all"||y===String(se.seat)))continue;let ie=performance.now();if(!(ie-se.lastSent<3500))try{gi(se,{type:"cue",fx:D,id:se.sent+1}),se.sent++,se.lastSent=ie,F++}catch{ge(se)}}return F&&v&&y==="all"&&gc(_,[{fx:D}]),B.receipt(F),F>0}function I(y,D){return!D.text.trim()&&!D.cues.length?!1:(gi(y,{type:"line",id:++y.lineSent,text:D.text,cues:D.cues}),!0)}function K(y,D){if(!R()||d!=="host")throw Error("room");let F=Gs(D),ie=[...f].filter(Re=>Re.seat!==null).filter(Re=>y==="all"||String(Re.seat)===y);if(!ie.length)throw Error("player");for(let Re of F.cues)if(Re.to&&!ie.some(xe=>xe.seat===Re.to))throw Error("player");let ae=performance.now();if(ae-A<850)throw Error("cooldown");let ce=0,Se=0;for(let Re of ie){let xe=Or(F,Re.seat,Re.enabled);try{I(Re,xe)&&(ce++,xe.cues.length&&Se++)}catch{ge(Re)}}if(!ce)throw Error("refused");return A=ae,y==="all"&&(F.text.trim()&&(T=F.text),gc(_,F.cues)),a({text:F.text,cues:[]},y==="all"?"GM":"GM → P"+(+y+1)),{count:ce,withFx:Se}}function oe(y){return d!=="host"||!R()||!ad(y)||!m.order.includes(y)?!1:(m.actor=y,_e(),N(),!0)}function ye(y){if(!R()||d!=="guest"||!U()||!kr(y))return!1;let[D]=f;try{gi(D,{type:"action",turn:m.state.turn,text:y})}catch{return ge(D),!1}return w={turn:m.state.turn,text:y},p=!0,G(D,45e3),N(),!0}function W(){return d||!h?!1:(B.table.checked=!0,H())}function me(y){f.delete(y),clearTimeout(y.deadline),clearTimeout(y.grace),y.stopGather?.(),y.channel?.close(),y.pc.close(),y.code="",x===y&&(x=null,B.input.value="")}function de(y){for(let D of f)me(D);d=m=x=g=null,w=null,_.clear(),v=!1,T="",A=-1/0,B.table.checked=!1,p=!1,B.input.value="",N(y)}function X(){de("")}function ne(){x&&ue(x,"")}function ue(y,D){if(!f.has(y))return;let F=y.seat!==null;if(d==="guest"||!F&&f.size===1)return de(D);me(y),F&&(Ld(m,y.seat),_e()),N(D)}function ge(y){ue(y,y.seat===null?"failed":d==="host"?"dropped":"disconnected")}function _e(y){let D=[];for(let F of f)if(F.seat!==null)try{gi(F,y||Dd(m,F.seat))}catch{D.push(F)}for(let F of D)ge(F)}function Ie(y,D){return jo(m,y,D)?(_e({type:"move",event:zd(D)}),Z(),!0):!1}function He(y){if(v||!S()||!U()||!er(m.book,m.state,y))return!1;if(d==="host")return Ie(0,y);let[D]=f;try{gi(D,{type:"move",event:zd(y)})}catch{return ge(D),!1}return p=!0,G(D,45e3),N(),!0}function L(y,D){clearTimeout(y.deadline),y.seat=D,y.code="",x=null,B.input.value=""}function $(y,D){let F=Ru(D);if(y.seat===null&&F.type==="ready"){if(y.stage=F.stage===1,y.enabled=y.stage&&F.enabled===!0,v&&F.table!==1)throw new Error("protocol");if(m.director&&!y.stage)throw new Error("protocol");L(y,Pd(m)),_e(),v&&I(y,{text:T,cues:y.enabled?gc(_,[]):[]}),N("connected")}else if(y.seat!==null&&y.stage&&F.type==="receive"&&typeof F.enabled=="boolean")y.enabled=F.enabled,J(),l(M());else if(v&&y.seat!==null&&F.type==="action"){let se={turn:F.turn,from:"table",edge:"act"};if(!kr(F.text)||!jo(m,y.seat,se)){gi(y,{type:"rejected"});return}_e({type:"action",turn:F.turn,text:F.text,seat:y.seat}),a({text:F.text,cues:[]},"P"+(y.seat+1)),Z()}else if(!v&&y.seat!==null&&F.type==="move")Ie(y.seat,F.event)||gi(y,{type:"rejected"});else throw new Error("protocol")}function Y(y,D){if(y.receive){y.book=y.receive(D),y.book&&(y.receive=null,gi(y,{type:"ready",stage:1,table:1,enabled:B.receive.checked}));return}let F=Ru(D,v?4096:1024);if(!y.book&&F.type==="book")v=F.table===1,y.stage=F.stage===1,y.receive=Od(F.size);else if(y.book&&F.type==="seats"){if(v&&(!F.director||F.state?.node!=="table"))throw Error("protocol");m=Ud(v?_u:y.book,m,F),y.seat===null?(L(y,0),Z("connected")):N()}else if(v&&m&&F.type==="line"){let se=cd(F,y.lineSeen);y.lineSeen++,B.receive.checked||(se.cues=[]),(se.text.trim()||se.cues.length)&&a(se,"GM")}else if(v&&m&&F.type==="action"){if(!kr(F.text)||F.seat!==m.actor||!jo(m,F.seat,{turn:F.turn,from:"table",edge:"act"}))throw Error("protocol");F.seat===m.me&&w?.turn===F.turn&&w.text===F.text&&(clearTimeout(y.deadline),p=!1,w=null,u(F.text)),a({text:F.text,cues:[]},"P"+(F.seat+1)),N()}else if(m&&y.stage&&F.type==="cue"){let se=Rd(F,y.seen);y.seen++;let ie=performance.now();B.receive.checked&&ie-y.lastPlayed>=3200&&(y.lastPlayed=ie,o(se))}else if(!v&&m&&F.type==="move"&&jo(m,m.actor,F.event))clearTimeout(y.deadline),Z();else if(m&&F.type==="rejected")clearTimeout(y.deadline),p=!1,w=null,N("rejected");else throw new Error("protocol")}function G(y,D){clearTimeout(y.deadline),y.deadline=setTimeout(()=>ge(y),D)}function Q(y,D){if(!f.has(y)||y.channel||D.label!==Bd||!D.ordered||D.maxPacketLifeTime!==null||D.maxRetransmits!==null){D.close(),ue(y,"protocol");return}y.channel=D,D.binaryType="arraybuffer",D.onclose=D.onerror=()=>ge(y),D.onopen=()=>{if(f.has(y)&&(y.phase="syncing",G(y,45e3),N(),d==="host"))try{gi(y,{type:"book",table:v?1:0,stage:1,size:g.byteLength});for(let F=0;F<g.byteLength;F+=Sc)D.send(g.subarray(F,F+Sc))}catch{ge(y)}},D.onmessage=({data:F})=>{if(f.has(y))try{d==="host"?$(y,F):Y(y,F)}catch(se){ue(y,se.message==="tooLarge"?"tooLarge":"protocol")}}}function he(y){let D=B.stun.checked?[{urls:"stun:stun.l.google.com:19302"}]:[],F=new RTCPeerConnection({iceServers:D}),se={pc:F,id:y,lineSent:0,lineSeen:0,seen:0,sent:0,lastSent:-1/0,lastPlayed:-1/0,phase:"gather",code:"",seat:null};return f.add(se),x=se,F.ondatachannel=ie=>Q(se,ie.channel),F.onconnectionstatechange=()=>{if(f.has(se))switch(F.connectionState){case"closed":case"failed":ge(se);break;case"disconnected":se.grace||(se.grace=setTimeout(()=>ge(se),1e4)),N("lost");break;case"connected":se.grace&&(clearTimeout(se.grace),se.grace=null,N("connected"))}},B.input.value="",N(),se}async function P(y,D){if(!f.has(y))return;let{pc:F}=y;await F.setLocalDescription(D),f.has(y)&&(F.iceGatheringState!=="complete"&&await new Promise(se=>{function ie(){clearTimeout(ae),F.onicegatheringstatechange=null,y.stopGather=null,se()}let ae=setTimeout(ie,12e3);y.stopGather=ie,F.onicegatheringstatechange=()=>{F.iceGatheringState==="complete"&&ie()}}),!(!f.has(y)||y.phase!=="gather")&&(y.code=Nd(y.id,F.localDescription),y.phase=D.type,d==="guest"&&G(y,12e4),N()))}async function H(){if(!h||x||d==="guest"||m?.order.length>=qs)return;let y;try{if(!S()){v=!!B.table.checked;let D=v?_u:t();g=Fd(D),m=Id(Hi(D),v?{node:"table",turn:0}:i(),v||B.director.checked),d="host"}y=he(R4()),Q(y,y.pc.createDataChannel(Bd,{ordered:!0})),await P(y,await y.pc.createOffer())}catch(D){y?ue(y,"failed"):f.size?N("failed"):de(D.message==="tooLarge"?"tooLarge":"failed")}}async function fe(){if(!h||S())return;let y,D;try{y=wc(B.input.value,"offer")}catch{N("invalid");return}try{d="guest",D=he(y.link),await D.pc.setRemoteDescription(y.description),await P(D,await D.pc.createAnswer())}catch{D?ue(D,"failed"):de("failed")}}async function be(){let y=x;if(d!=="host"||y?.phase!=="offer")return;let D;try{D=wc(B.input.value,"answer",y.id)}catch{N("invalid");return}y.phase="connecting",y.code="",B.input.value="",G(y,45e3),N();try{await y.pc.setRemoteDescription(D.description)}catch{ue(y,"failed")}}async function C(){let y=x;if(y?.code)try{await navigator.clipboard.writeText(y.code),x===y&&N("copied")}catch{x===y&&(B.output.select(),N("manual"))}}return J(),{submit:He,active:S,canPlay:U,leave:X,render:J,direct:q,narrate:K,say:ye,choose:oe,table:R,sheet:M,permissions:z,openGM:W}}var qt={nodes:500,branches:24,title:96,body:1200,words:256},Pu="magius.nightdesk.draft.v1",I4=new TextEncoder,ss=n=>I4.encode(n).byteLength,Iu=n=>typeof n=="string"&&/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(n),Hd=n=>typeof n=="string"&&/^[a-z][a-z0-9_-]{0,39}$/i.test(n);function Lt(n,e,t={}){if(!n)throw Object.assign(new Error(e),t)}function Gd(n,e){Lt(n?.version===1&&Iu(n.base)&&Array.isArray(n.nodes)&&n.nodes.length&&n.nodes.length<=qt.nodes,"format");let{base:t,start:i}=n;function s(l,c,u={}){let h={...u,field:c};Lt(l&&typeof l=="object"&&!Array.isArray(l)&&Object.keys(l).length<=24,"badText",h),e||Lt(Object.hasOwn(l,t),"missingBase",{...h,lang:t});for(let[f,d]of Object.entries(l))Lt(Iu(f)&&typeof d=="string"&&d.length<=qt[c],"badText",{...h,lang:Iu(f)?f:void 0}),Lt(d.trim(),f===t?"missingBase":"badText",{...h,lang:f});return{...l}}let r=s(n.title,"title"),o=new Set;n.nodes.forEach((l,c)=>{Lt(Hd(l?.id)&&!o.has(l.id),"badId",{index:c}),o.add(l.id)}),Lt(o.has(i),"badStart",{field:"first"});let a=n.nodes.map(({id:l,fx:c,text:u,choices:h},f)=>{let d=s(u,"body",{index:f});Lt(hs.includes(c),"badEffect",{index:f,field:"fx"}),Lt(Array.isArray(h)&&h.length<=qt.branches,"badChoices",{index:f});let m=new Set,x=new Map,g=h.map((p,b)=>{let _={index:f,edge:b};Lt(Hd(p?.id)&&!m.has(p.id),"badId",_),m.add(p.id),Lt(o.has(p.to)||e&&p.to==="","badTarget",{..._,field:"to"});let v=s(p.words,"words",_);if(!e)for(let[T,A]of Object.entries(v))for(let w of A.split("|")){let R=zn(w),M=x.get(R),S={..._,lang:T,field:"words",other:M};Lt(R,"emptyAlias",S),Lt(M==null||M===b,"duplicate",S),x.set(R,b)}return{id:p.id,to:p.to,words:v}});return{id:l,fx:c,text:d,choices:g}});return{version:1,base:t,start:i,title:r,nodes:a}}function rs(n){let e=Gd(n,!1),t=new Map(e.nodes.map(r=>[r.id,r])),i=new Set([e.start]);for(let r of i)for(let o of t.get(r).choices)i.add(o.to);let s=e.nodes.findIndex(r=>!i.has(r.id));return Lt(s===-1,"orphan",{index:s}),Lt(ss(JSON.stringify(e))<=gn,"tooLarge"),Hi(e)}function Lu(n,e=!1){Lt(typeof n=="string","format"),Lt(ss(n)<=gn,"tooLarge");let t;try{t=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("badJSON")}return e?Gd(t,!0):rs(t)}async function Wd(n){Lt(n.size<=gn,"tooLarge");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(await n.arrayBuffer())}catch{throw new Error("badJSON")}return Lu(e)}function Xd(n,e){let t=new Set(n.map(s=>s.id)),i=1;for(;t.has(e+i);)i++;return e+i}function Tc(n){Lt(n.nodes.length<qt.nodes,"format");let e={id:Xd(n.nodes,"n"),fx:"quiet",text:{},choices:[]};return n.nodes.push(e),e}function qd(n){let e={version:1,base:n,title:{},nodes:[]};return e.start=Tc(e).id,e}function Yd(n){Lt(n.choices.length<qt.branches,"badChoices");let e={id:Xd(n.choices,"c"),to:"",words:{}};return n.choices.push(e),e}function Zd(n,e){Lt(n.nodes.length>1&&n.nodes[e],"format");let[t]=n.nodes.splice(e,1);n.start===t.id&&(n.start=n.nodes[0].id);for(let i of n.nodes)for(let s of i.choices)s.to===t.id&&(s.to="")}function Jd(n,e,t){t.trim()?n[e]=t:delete n[e]}function Ys(n,e){return!Object.hasOwn(n,e)||!n[e].trim()}function $d(n,e){let t=Number(Ys(n.title,e));for(let i of n.nodes){t+=Number(Ys(i.text,e));for(let s of i.choices)t+=Number(Ys(s.words,e))}return t}var ei="zh-Hans",Kd=`标题：值班室来电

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
效果：天亮`,Du=Object.fromEntries(hs.map(n=>[kn(ei,n),n])),Uu=n=>n.split(/[|｜、]/u).map(e=>e.trim()).join("|"),hn=(n,e)=>{throw Object.assign(new Error(e),{line:n})},jd=/^【([^【】]+)】$/,P4=/^(?:标题|剧名)\s*[:：]\s*(.*)$/,L4=/^效果\s*[:：]\s*(.*)$/,D4=/^(?:[>＞]|指令\s*[:：])\s*(.*?)\s*(?:→|->|=>|⇒)\s*(.*)$/;function Nu(n){(typeof n!="string"||ss(n)>gn)&&hn(1,"文本超过 512 KiB。");let e=n.replace(/^\uFEFF/,"").split(/\r\n?|\n/),t=new Map,i=[],s,r;for(let a=0;a<e.length;a++){let l=a+1,c=e[a].trim();if(!c){r&&r.body.push("");continue}if(!s){s=c.match(P4)?.[1]?.trim(),(!s||s.length>qt.title)&&hn(l,"先写「标题：剧本名」，最多 96 个字。");continue}let u=c.match(jd);if(u){let h=u[1].trim();(!h||t.has(h))&&hn(l,"段落名为空或重复。"),i.length>=qt.nodes&&hn(l,"一个剧本最多 500 段。"),r={number:l,label:h,id:"n"+(i.length+1),body:[],choices:[]},t.set(h,r.id),i.push(r)}else if(!r)hn(l,"用【段落名】开始第一段。");else if(u=c.match(L4)){r.fx&&hn(l,"每段只能设置一种效果。");let h=u[1].trim();Object.hasOwn(Du,h)||hn(l,"找不到效果「"+h+"」，请按效果表填写。"),r.fx=Du[h]}else if(u=c.match(D4)){let h=Uu(u[1]);(!h||h.length>qt.words||!u[2].trim())&&hn(l,"请补全指令与目标段落，指令最多 256 字。"),r.choices.length>=qt.branches&&hn(l,"每段最多 24 个分支。"),r.choices.push({line:l,words:h,link:u[2].trim().replace(jd,"$1").trim()})}else/^(?:[>＞]|指令\s*[:：])/.test(c)?hn(l,"分支写成「> 开门、推门 → 走廊」。"):c.startsWith("【")&&!c.includes("】")?hn(l,"段落名缺少右括号「】」。"):r.body.push(e[a].replace(/^(\s*)\\(?=[>＞【\\]|效果[:：]|指令[:：])/,"$1"))}i.length||hn(1,"需要剧本标题和至少一个【段落名】。");let o=i.map(({number:a,id:l,body:c,fx:u,choices:h})=>{let f=c.join(`
`).trim();return(!f||f.length>qt.body)&&hn(a,"正文需要 1 至 1200 个字。"),{id:l,text:{[ei]:f},fx:u||"quiet",choices:h.map(({link:d,line:m,words:x},g)=>(t.has(d)||hn(m,"找不到目标段落【"+d+"】。"),{id:"c"+(g+1),words:{[ei]:x},to:t.get(d)}))}});try{return rs({version:1,base:ei,start:o[0].id,title:{[ei]:s},nodes:o})}catch(a){let l=i[a.index],c=l?.choices[a.edge]?.line||l?.number||1;hn(c,{orphan:"从开头到不了这段，请补一个指向这里的分支。",duplicate:"这条指令已用于另一个分支。",emptyAlias:"分隔符之间需要有效指令。",tooLarge:"生成的剧本超过 512 KiB。"}[a.message]||"请检查正文和指令。")}}var Qd="magius.nightdesk.sketch.v1";function ep({importBook:n,play:e}){let t=document.createElement("dialog");t.className="sketch",t.lang=ei,t.setAttribute("aria-label","中文速写"),t.innerHTML='<div class="cap"><strong>中文速写</strong><button class="close">关闭</button></div><div class="stack"><p>用【段落名】分场，第一段是开头。用「&gt; 指令、别名 → 目标段落」连接；没有分支就是结局。</p><details><summary>可用效果</summary><p></p></details><textarea data-sketch="text" spellcheck="false" aria-label="速写正文"></textarea><output role="status"></output><div class="sketch-actions"><button data-sketch="check">检查</button><button data-sketch="download">下载 TXT</button><button data-sketch="import">转入编辑器</button><button data-sketch="play" class="primary">▶ 直接试玩</button></div></div>';let i=t.querySelector("textarea"),s=t.querySelector("output");t.querySelector("details p").textContent=Object.keys(Du).join("、")+"。例如「效果：台灯闪烁」。",i.value=Kd;try{i.value=localStorage.getItem(Qd)??Kd}catch{}s.textContent="试玩不会覆盖编辑器草稿。",i.oninput=()=>{try{if(ss(i.value)>gn)throw Error();localStorage.setItem(Qd,i.value),s.textContent="速写已单独保存在本机。"}catch{s.textContent="速写尚未保存，请下载 TXT 备份。"}},t.querySelector(".close").onclick=()=>t.close(),t.onclose=()=>t.remove();for(let r of t.querySelectorAll("[data-sketch]:is(button)"))r.onclick=()=>{if(r.dataset.sketch==="download"){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([i.value],{type:"text/plain;charset=utf-8"})),a.download="夜班书桌-中文速写.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3);return}let o;try{o=Nu(i.value)}catch(a){s.textContent="第 "+(a.line||1)+" 行："+a.message;let l=i.value.split(`
`),c=(a.line||1)-1,u=l.slice(0,c).reduce((h,f)=>h+f.length+1,0);i.focus(),i.setSelectionRange(u,u+(l[c]?.length||0)),i.scrollTop=Math.max(0,(c-3)*parseFloat(getComputedStyle(i).lineHeight));return}r.dataset.sketch==="import"?n(o)&&t.close():r.dataset.sketch==="play"?(t.close(),e(o)):s.textContent="检查通过 · "+o.nodes.length+" 段 · "+o.nodes.filter(a=>!a.choices.length).length+" 个结局"};document.body.append(t),t.showModal(),i.focus(),i.setSelectionRange(0,0)}var tp={optional:["翻译选项","翻訳オプション","Translations"],original:["原文语言","原文の言語","Original language"],writing:["编写语言","執筆言語","Writing in"],missing:["缺译","未訳","Missing"],required:["待填写","未入力","Required"],check:["检查剧本","脚本を確認","Check story"],valid:["检查通过，可以放映。","確認完了。上映できます。","Ready to play."],fresh:["编辑时自动保存到本机","編集時にこの端末に自動保存","Edits autosave on this device"],saved:["草稿已存至本机","この端末に保存済み","Draft saved on this device"],unsaved:["本机保存失败，请下载备份","保存できませんでした。ファイルを保存してください","Not saved locally. Download a backup."],damaged:["本机草稿损坏，已打开范例。","草稿を読めないため、サンプルを開きました。","Unreadable local draft. Showing the example."],imported:["已导入编辑器。放映中的剧本未改变。","読み込み完了。上映中の作品は変わりません。","Imported into the editor. Your game is unchanged."],preview:["预览效果","効果を試す","Preview"],choose:["选择目标…","移動先を選択…","Choose a passage…"],open:["打开目标段落","移動先を編集","Edit destination"],branch:["分支","選択肢","Branch"],ending:["没有分支时，故事在这里结束。","選択肢がなければここで物語が終わります。","The story ends here unless you add a branch."],deleteNode:["删除这个段落？指向它的分支需要重新选择目标。","この場面を削除しますか？この場面への移動先を選び直す必要があります。","Remove this passage? Any links to it will need a new destination."],deleteBranch:["删除这个分支和所有译文？","この選択肢と翻訳を削除しますか？","Remove this branch and its translations?"],tooLarge:["剧本超过 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Story exceeds 512 KiB (UTF-8)."],overLimit:["超出上限，最新更改尚未保存","容量超過のため変更は未保存です","Over the limit. Latest changes are not saved."],format:["需要第 1 版剧本 JSON，含 1–500 个段落。","形式はバージョン 1 の JSON、場面数は 1～500 です。","Expected a version 1 story JSON with 1–500 passages."],badJSON:["请选择有效的 UTF-8 JSON 文件。","UTF-8 の JSON ファイルを選んでください。","Choose a valid UTF-8 JSON file."],badId:["标识重复或格式不正确。","ID が重複しているか形式が違います。","Invalid or duplicate ID."],badText:["请检查语言代码、文本长度和空白译文。","言語コード・文字数・空白の翻訳を確認してください。","Check language codes, length and blank translations."],badStart:["请选择有效的开头段落。","冒頭の場面を選んでください。","Select an existing start passage."],badChoices:["每段最多 24 个分支。","選択肢は各場面 24 個までです。","Expected a list of up to 24 branches."],badTarget:["请重新选择跳转目标。","移動先を選び直してください。","Choose an existing destination."],badEffect:["未知的场景效果。","未対応の効果です。","Unknown scene effect."],missingBase:["请填写原文。","原文を入力してください。","Enter the original text."],duplicate:["指令与另一分支冲突","他の選択肢とコマンドが重複しています","Command already used in"],emptyAlias:["分隔符之间需要有效指令。","区切りごとにコマンドを入力してください。","Enter a command on each side of |."],orphan:["此段与开头尚未连通，请添加指向此处的分支。","冒頭から到達できません。ここへ移動する選択肢を追加してください。","Unreachable from the start. Add a branch leading here."]},xi=n=>String(n+1).padStart(2,"0"),Ec=n=>Vn[n]||n;function rt(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i!=null&&(s.textContent=i),n.append(s),s}var yi=(n,e)=>rt(n,"div","ed-row "+e);function np({container:n,getLocale:e,initial:t,onPlay:i,onShare:s,onEffect:r,onStatus:o,onCueBook:a}){let l=()=>ca(e()),c=$=>tp[$]?.[{"zh-Hans":0,ja:1,en:2}[l()]]??kn(l(),$),u=rs(t),h=rs(u),f="fresh",d=null;try{let $=localStorage.getItem(Pu);if($!=null)try{h=Lu($,!0),f="saved"}catch{d=new Error("damaged")}}catch{f="unsaved"}let m=h.nodes.findIndex($=>$.id===h.start),x=Object.hasOwn(h.title,l())?l():h.base,g=h.base!==ei||x!==h.base,p=ss(JSON.stringify(h)),b,_,v,T,A,w,R,M,S=!1,U=()=>h.nodes[m],B=$=>xi($)+" · "+h.nodes[$].id,J=()=>structuredClone(h);n.classList.add("editor");function N($,Y,G,Q=c(Y),he=""){let P=rt($,"button",he,Q);return P.type="button",P.dataset.edit=Y,P.addEventListener("click",G),P}function Z($,Y,G){return $.dataset.edit=Y,G!=null&&($.dataset.edge=String(G)),M.set(Y+(G??""),$),$}function z($,Y,G,Q,he,P){let H=rt($,"label","ed-field ed-"+Y);rt(H,"span","ed-label",c(Y));let fe=Z(rt(H,"select"),Y,P);for(let[be,C]of G)rt(fe,"option","",C).value=be;return fe.value=Q,fe.addEventListener("change",()=>he(fe.value)),fe}function k($,Y,G,Q){let he=rt($,"label","ed-field ed-"+Y),P=rt(he,"span","ed-label");rt(P,"span","",c(Y));let H=rt(P,"small","ed-marker"),fe=Z(rt(he,Y==="body"?"textarea":"input"),Y,Q);fe.lang=x,fe.maxLength=qt[Y],fe.value=G[x]||"",fe.autocomplete="off",Y==="body"&&(fe.rows=6);let be=x===h.base?"":G[h.base];fe.placeholder=be||c("required"),w.push(()=>{let C=Ys(G,x);H.textContent=C?be?c("missing")+" → "+Ec(h.base):c("required"):Y==="body"?fe.value.length+" / "+qt[Y]:"",H.classList.toggle("ed-needed",C)}),fe.addEventListener("input",()=>{Jd(G,x,Y==="words"&&/^zh/i.test(x)?Uu(fe.value):fe.value),I()})}function q(){v.textContent=c(p>gn?"overLimit":f)+" · "+Math.ceil(p/1024)+" / 512 KiB",v.classList.toggle("ed-warning",f==="unsaved"||p>gn);for(let[Y,G]of R){let Q=$d(h,Y);G.textContent=Q?c(Y===h.base?"required":"missing")+" "+Q:"✓"}for(let Y of w)Y();let $=ge(U());A.textContent=$;for(let Y of M.values()){if(!["first","to"].includes(Y.dataset.edit))continue;let G=Y.children[m+(Y.dataset.edit==="to"?1:0)];G&&(G.textContent=xi(m)+" · "+$.slice(0,20))}A.classList.toggle("ed-fallback",Ys(U().text,x))}function I($=!1){d=null;let Y=JSON.stringify(h);if(p=ss(Y),f="unsaved",p<=gn)try{localStorage.setItem(Pu,Y),f="saved"}catch{}if($)L();else{_.hidden=!0;for(let G of M.values())G.removeAttribute("aria-invalid");q()}}function K($,Y=!1){_.hidden=!1,_.classList.toggle("ed-warning",Y),_.textContent=$,o?.($)}function oe($){let{index:Y,edge:G,field:Q,lang:he,other:P}=$,H=[Y!=null&&c("node")+" "+xi(Y),G!=null&&c("branch")+" "+xi(G),Q&&c(Q),he&&Ec(he)].filter(Boolean),fe=c(Object.hasOwn(tp,$.message)?$.message:"invalid");return[...H,fe+(P!=null?" · "+c("branch")+" "+xi(P):"")].join(" / ")}function ye($,Y){let G=M.get($+(Y??""));return G?.focus(),G}function W($){let Y;try{Y=rs(h)}catch(G){G.index!=null&&(m=G.index),G.lang&&(x=G.lang),x!==h.base&&(g=!0),d=G,L(),ye(G.field||"body",G.edge)?.setAttribute("aria-invalid","true"),K(oe(G),!0);return}d=null,_.hidden=!0,$(Y)}function me($,Y=$.base){return window.confirm(c("confirm"))?(h=$,m=h.nodes.findIndex(G=>G.id===h.start),x=Y,g=h.base!==ei||x!==h.base,T&&(T.scrollTop=0),I(!0),ye("title"),!0):!1}async function de($){let Y=$.currentTarget,G=Y.files[0];if(Y.value="",!!G)try{let Q;if(/\.txt$/i.test(G.name)){if(G.size>gn)throw Error("tooLarge");Q=Nu(new TextDecoder("utf-8",{fatal:!0}).decode(await G.arrayBuffer()))}else Q=await Wd(G);!S&&me(Q)&&K(c("imported"))}catch(Q){S||K(c("import")+" / "+(Q.line?"第 "+Q.line+" 行："+Q.message:oe(Q)),!0)}}function X($){let Y=new Blob([JSON.stringify($)],{type:"application/json;charset=utf-8"}),G=rt(n,"a");G.download="nightdesk-story.json",G.href=URL.createObjectURL(Y);try{G.click()}finally{G.remove(),setTimeout(()=>URL.revokeObjectURL(G.href),1e3)}}function ne(){let $=yi(n,"ed-bar");rt($,"h2","",c("edit")),v=rt($,"span","ed-save"),v.dataset.edit="save";let Y=yi(n,"ed-tools"),G=yi(Y,"ed-files");N(G,"new",()=>me(qd(g?x:ei))),l()===ei&&N(G,"sketch",()=>ep({play:i,importBook:he=>me(he)}),"中文速写","ed-sketch"),a&&N(G,"gmBook",a),N(G,"sample",()=>me(rs(u))),N(G,"import",()=>b.click()),b=rt(G,"input"),b.dataset.edit="file",b.type="file",b.accept=".json,.txt,application/json,text/plain",b.hidden=!0,b.addEventListener("change",de),N(G,"export",()=>W(X));let Q=yi(Y,"ed-actions");N(Q,"check",()=>W(()=>K(c("valid")))),N(Q,"copy",()=>W(async he=>{try{await s(he)}catch{S||K(c("copyFail"),!0)}})),N(Q,"load",()=>W(i),"▶ "+c("load"),"ed-primary"),_=rt(n,"div","ed-notice"),_.dataset.edit="notice",_.setAttribute("role","status"),_.hidden=!d,d&&(_.classList.add("ed-warning"),_.textContent=oe(d))}function ue($){let Y=rt(n,"div","ed-meta ed-primary-meta");if(k(Y,"title",h.title),z(Y,"first",$,h.start,H=>{h.start=H,I(!0)}),N(Y,"optional",()=>{g=!g,g||(x=h.base),L()},c("optional")+(g?"  −":"  +")).setAttribute("aria-expanded",String(g)),!g)return;let Q=yi(n,"ed-languages"),he=[...new Set([...Object.keys(Vn),h.base,x])];rt(Q,"span","ed-caption",c("writing"));for(let H of he){let fe=N(Q,"lang",()=>{x=H,L()},Ec(H));fe.dataset.lang=H,fe.setAttribute("aria-pressed",String(H===x)),R.set(H,rt(fe,"small"))}rt(Q,"span","ed-hint",c("fallback"));let P=z(Q,"original",he.map(H=>[H,Ec(H)]),h.base,H=>{h.base=H,I(!0)});P.dataset.edit="base"}function ge($){return ua($.text,x,h.base).trim().split(`
`)[0]||c("required")}function _e($,Y=!1){m=$,L(),Y&&ye("body")}function Ie($){let Y=rt($,"aside","ed-side"),G=yi(Y,"ed-side-top");rt(G,"strong","",c("node")+" · "+h.nodes.length),N(G,"add",()=>{Tc(h),m=h.nodes.length-1,I(!0),ye("body")},"+ "+c("add")).disabled=h.nodes.length>=qt.nodes;let Q=T?.scrollTop||0;T=rt(Y,"div","ed-rail");let he;h.nodes.forEach((P,H)=>{let fe=N(T,"node",()=>_e(H),"","ed-page");fe.dataset.index=String(H),fe.title=B(H),rt(fe,"b","",xi(H));let be=rt(fe,"span",Ys(P.text,x)?"ed-fallback":"",ge(P));P.id===h.start?rt(fe,"small","",c("first")):P.choices.length||rt(fe,"small","",c("end")),H===m&&(fe.setAttribute("aria-current","true"),he=fe,A=be)}),T.scrollTop=Q,he.offsetTop<T.scrollTop&&(T.scrollTop=he.offsetTop),he.offsetTop+he.offsetHeight>T.scrollTop+T.clientHeight&&(T.scrollTop=he.offsetTop+he.offsetHeight-T.clientHeight)}function He($,Y){let G=rt($,"section","ed-sheet"),Q=U(),he=yi(G,"ed-sheet-top");rt(he,"h3","",c("node")+" "+B(m)),N(he,"removeNode",()=>{window.confirm(c("deleteNode"))&&(Zd(h,m),m=Math.min(m,h.nodes.length-1),I(!0))},c("remove")+" · "+c("node"),"ed-remove").disabled=h.nodes.length<=1,k(G,"body",Q.text);let P=yi(G,"ed-effects");z(P,"fx",hs.map(be=>[be,c(be)]),Q.fx,be=>{Q.fx=be,I()}),N(P,"preview",()=>r(Q.fx));let H=yi(G,"ed-branch-top");rt(H,"strong","",c("branch")+" · "+Q.choices.length),N(H,"link",()=>{Yd(Q),I(!0),ye("words",Q.choices.length-1)},"+ "+c("link")).disabled=Q.choices.length>=qt.branches,Q.choices.length||rt(G,"p","ed-hint",c("ending"));let fe=[["",c("choose")],...Y];h.nodes.length<qt.nodes&&fe.push(["+","+ "+c("add")]),Q.choices.forEach((be,C)=>{let y=rt(G,"div","ed-branch");rt(y,"b","ed-ordinal",xi(C)),k(y,"words",be.words,C),z(y,"to",fe,be.to,ie=>{be.to=ie==="+"?Tc(h).id:ie,I(!0)},C);let D=yi(y,"ed-branch-tools"),F=N(D,"open",()=>_e(h.nodes.findIndex(ie=>ie.id===be.to),!0),"↗");F.title=c("open"),F.setAttribute("aria-label",c("open")+" · "+xi(C)),F.disabled=!be.to;let se=N(D,"removeBranch",()=>{Object.keys(be.words).length&&!window.confirm(c("deleteBranch"))||(Q.choices.splice(C,1),I(!0))},"×","ed-remove");se.title=c("remove")+" · "+c("branch"),se.setAttribute("aria-label",se.title+" "+xi(C))})}function L(){if(S)return;let $=h.nodes.map((G,Q)=>[G.id,xi(Q)+" · "+(ge(G).slice(0,20)||G.id)]);M=new Map,w=[],R=new Map,n.replaceChildren(),ne(),ue($);let Y=rt(n,"div","ed-work");Ie(Y),He(Y,$),q()}return L(),{render:L,snapshot:J,destroy(){S=!0,n.replaceChildren()}}}async function ip(){if(!(!globalThis.isSecureContext||!globalThis.navigator?.serviceWorker))try{return await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})}catch(n){console.warn("NIGHTDESK offline installation unavailable:",n)}}var U4={inspect:["信封的封口还粘着。邮戳被雨水洇开了。","封は閉じたまま。消印は雨ににじんでいる。","The seal is intact. Rain has blurred the postmark."],look:["这里没有你要找的东西。","探しものはここにはない。","You see nothing like that here."],what:["你想查看什么？","何を調べる？","What do you want to examine?"],use:["这东西在这里派不上用场。","ここでは使えそうにない。","You can’t use that here."],move:["那边没有路。","そちらへは行けない。","There is no way through."],take:["那不是你能拿走的东西。","それは持って行けない。","You can’t take that."],wait:["什么也没发生。","何も起こらなかった。","Nothing happens."],reject:["我不明白你想做什么。","どうしたいのか分からない。","I don’t understand that command."],suggest:["你是想说","もしかして","Did you mean"]},N4=n=>n==="ja"?1:n==="en"?2:0;function sp(n,e){return e&&/^(?:(?:查看|看一看|检查|看看|观察|细看|察看|端详|看)(?:这封|那封|这|那)?(?:书信|信封|来信|信件|信)|(?:inspect|examine|lookat)(?:the)?(?:envelope|letter)|(?:手紙|封筒)を(?:見る|調べる))$/u.test(zn(n))}function rp(n,e,t=!1,i=[]){let s=zn(n),r=N4(e),o=t?"inspect":i.length?"suggest":/^(?:看|查看|检查|观察|look|inspect|調べる)$/.test(s)?"what":/^(?:看|查|找|观察|检查|寻找|瞧|look|inspect|search|examine)|を見る$/.test(s)?"look":/^(?:使用|用|拿.+去|use)|を使う$/.test(s)?"use":/^(?:去|走|进|向|go|walk)|へ行く$/.test(s)?"move":/^(?:拿|捡|拾|take|get)|を取る$/.test(s)?"take":/^(?:等|等待|等一下|wait|待つ)$/.test(s)?"wait":"reject",a=U4[o][r];if(o==="suggest"){let c=i.slice(0,2).join(" / ");a+=r===2?" "+c+"?":"「"+c+"」？"}let l=Array.from(n.trim());return{echo:l.length>25?l.slice(0,24).join("")+"…":l.join(""),body:a}}var ki=(n,e,t)=>({"zh-Hans":n,ja:e,en:t}),Oi=(n,e,...t)=>({id:n,to:e,words:ki(...t)}),Zs=(n,e,t,...i)=>({id:n,fx:e,text:t,choices:i}),Ac={version:1,base:"zh-Hans",start:"desk",title:ki("退信处 · 03:17","還付郵便係・03:17","Dead Letters · 03:17"),nodes:[Zs("desk","quiet",ki(`凌晨三点十七分，旧邮局的传送带自己转了起来。

一封湿透的信滑到你面前。收件人一栏，是你小时候的笔迹。`,`午前3時17分。古い郵便局のベルトコンベアがひとりでに動き出した。

ずぶ濡れの封筒が一通、目の前に滑ってくる。宛名は子供の頃の君の字だ。`,`At 03:17 the sorting belt starts by itself.

A soaked envelope slides to a stop. The address is in your childhood handwriting.`),Oi("open","letter","拆信|打开信封|读信|打开信|读书信|阅读书信|打开书信","手紙を開ける|封を切る|てがみをあける|読む","open letter|read letter|open envelope|open"),Oi("stamp","stamp","查看邮戳|看邮戳|检查邮戳","消印を見る|けしいんをみる|消印を調べる","inspect stamp|check postmark|look at stamp")),Zs("stamp","knock",ki(`邮戳是明天。寄件地址写着：分拣台下面。

木板底下，有人轻轻敲了两下。`,`消印は明日。差出人の住所は「仕分け台の下」。

板の向こうから、コツ、コツ、と音がした。`,`Postmarked tomorrow. Return address: UNDER THE SORTING DESK.

Two small knocks come from below.`),Oi("reply","under","敲两下|敲桌子|回应","二回たたく|二度たたく|たたく|ノックする","knock twice|knock|answer"),Oi("open","letter","拆信|读信|打开信封|读书信|阅读书信|打开书信","封を切る|手紙を開ける|読む","open letter|read letter|open")),Zs("letter","signal",ki(`里面只有一张取件单，字迹一点点浮出来：
「如果电话响了，别告诉我你的名字。」

值班室的电话响了。`,`中には引換証が一枚。文字が浮かび上がる。
「電話が鳴っても、ぼくに名前を教えないで」

宿直室の電話が鳴った。`,`One collection slip. Ink rises to the surface:
“If the phone rings, don’t tell me your name.”

The night porter’s phone rings.`),Oi("answer","phone","接电话|接听|拿起听筒","電話に出る|でんわにでる|受話器を取る","answer phone|pick up|answer"),Oi("ignore","dawn","等到天亮|等待|不接","朝まで待つ|待つ|まつ","wait until dawn|ignore|wait")),Zs("under","lamp",ki("一只小手从抽屉缝里伸出来，掌心是颗褪色的糖。你想起第一次值夜班时，爸爸带你来过这里。","引き出しの隙間から小さな手が伸びてきた。手のひらに色あせた飴。そういえば父の初めての宿直の日、ここに連れてきてもらった。","A tiny palm offers a faded sweet through the drawer. You remember being here on Dad’s first night shift."),Oi("give","dawn","递信|把信给他|交出信","手紙を渡す|渡す|わたす","give letter|deliver|hand over letter")),Zs("phone","phone",ki(`「喂？你是来接我的吗？」

你认得自己的声音。`,`「もしもし、迎えに来てくれたの？」

その声は、君自身のものだった。`,`“Have you come to take me home?”

You recognise your own voice.`),Oi("silence","dawn","保持沉默|沉默|不说话","黙る|だまる|黙っている","stay silent|say nothing|silence"),Oi("name","loop","说出名字|报上姓名|回答","名乗る|なのる|名前を言う","say my name|give name|speak")),Zs("loop","blackout",ki(`听筒里传来盖章声。你低头看手背：
「查无此人，退回原处。」`,`受話器の向こうで判を押す音。手の甲に赤い文字がある。
「宛所に尋ねあたらず」`,`A stamp comes down. A red imprint blooms on the back of your hand.
“ADDRESS UNKNOWN. RETURN TO SENDER.”`)),Zs("dawn","dawn",ki("天亮时，邮袋空了。大门外一大一小两串脚印，走向了回家的路。","夜が明けた。郵袋は空っぽだ。門の外に大小二つの足跡が並び、家へと続いていた。","At dawn the mailbag is empty. Two sets of footprints, one large and one small, lead home."))]};var te=n=>document.getElementById(n),ea={tv:"#6e4933",desktop:"#ded8c4",portable:"#cdc8b8"},ti=!1,Ne={flatStyle:"aged",trackingBand:!0,weather:"clear",tvBoard:"cassette",pcBoard:"F",...oh,sky:"night",size:60,font:"pixel",phosphor:"amber",rate:"normal",device:"tv",lamp:"task",keyboard:"cassette",theme:"green",lit:!0,zoom:!1,color:"#6e4933",day:!1,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1},ni="zh-Hans",fn=ni,Et=structuredClone(Ac),Vu=!1,cp="magius.nightdesk.settings.v1";try{let n=JSON.parse(localStorage.getItem(cp));if(n){for(let e in Ne)e!=="zoom"&&typeof n[e]==typeof Ne[e]&&(Ne[e]=n[e]);n.flatStyle!=="aged"&&(Ne.flatStyle="classicDesk"),n.keyboard&&!n.tvBoard&&["F","M"].includes(n.keyboard)&&(Ne.tvBoard=Ne.pcBoard=n.keyboard),!n.sky&&n.day&&(Ne.sky="noon"),n.phosphor||(Ne.phosphor=Ne.theme),Object.hasOwn(Vn,n.lang)&&(ni=n.lang),Object.hasOwn(Vn,n.storyLang)&&(fn=n.storyLang)}}catch{}for(let[n,e]of Object.entries(Vi))n!=="color"&&e.choices&&!e.choices.includes(Ne[n])&&(Ne[n]=e.choices[0]);Object.hasOwn(ea,Ne.device)||(Ne.device="tv");["clear","rain","storm"].includes(Ne.weather)||(Ne.weather="clear");["F","M","cassette"].includes(Ne.tvBoard)||(Ne.tvBoard="cassette");["F","M"].includes(Ne.pcBoard)||(Ne.pcBoard="F");var Ou=()=>Ne.device==="tv"?"tvBoard":"pcBoard";Ne.keyboard=Ne[Ou()];Ne.device!=="tv"&&Ne.color===ea.tv&&(Ne.color=ea[Ne.device]);ii.includes(Ne.sky)||(Ne.sky="night");Ne.day=us(Ne.sky);if(location.hash.startsWith("#s="))try{if(location.hash.length>6e4)throw Error();Et=Hi(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("s"))),!Et.title[fn]&&Et.base==="zh-Hans"&&(fn=Et.base)}catch{Vu=!0}var Rc=!location.hash.startsWith("#s=")||Vu,Qo=()=>Rc&&!ft?.active(),up=()=>Qe("lobbyText"),Ic=()=>{try{localStorage.setItem(cp,JSON.stringify({...Ne,zoom:void 0,lang:ni,storyLang:fn}))}catch{}},Js="",ku,yn=null,Gr="",xn=null,sa,op=!1,Fu="",Cc=!1,Yt={node:Et.start,turn:0},Zt=0,Bi=1,ap,at,Hu,ft,Qe=n=>kn(ni,n),ta=n=>ua(n,fn,Et.base),Pc=ah(Ne,Ic,()=>{at?.update(),Bt()},Qe);te("crt").onclick=()=>{_i.clear(),Pc.open()};var Dt=nd();function hp(){Dt.unlock(),Dt.mute(Ne.mute),Dt.rain(at?.currentWeather()||Ne.weather)}document.addEventListener("pointerdown",hp,{capture:!0});document.addEventListener("keydown",hp,{capture:!0});function vi(n,e=3800){if(document.body.classList.contains("cinema")){Js=n,clearTimeout(ku),ku=setTimeout(()=>{Js="",Bt()},e),Bt();return}let t=te("message");clearTimeout(ap),(document.querySelector("dialog[open]")||document.body).append(t),t.textContent=n,t.hidden=!n,ap=setTimeout(()=>{t.hidden=!0},e)}var fp=(n,e,t,i)=>{n.replaceChildren(...e.map(([s,r])=>new Option(r,s))),n.value=t,n.onchange=()=>i(n.value)};function os(){document.documentElement.lang=ni,document.documentElement.dataset.theme=Ne.theme;for(let n of document.querySelectorAll("[data-t]"))n.textContent=Qe(n.dataset.t);te("locale").setAttribute("aria-label",Qe("ui")),fp(te("locale"),Object.entries(Vn),ni,n=>{ni=n,Ic(),os(),Lc(),Hu.render(),te("seat").textContent=ft.render(),as()}),te("command").placeholder=Qe("input"),te("command").setAttribute("aria-label",Qe("input")),te("command").lang=fn,te("tour").textContent=Qe(ti?"goDesk":"tour"),te("tour").setAttribute("aria-pressed",String(ti)),te("tourStrip").hidden=!ti,te("room").classList.toggle("touring",ti),te("zoom").textContent=Qe(Ne.zoom?"wide":"focus"),te("room").classList.toggle("zoom",Ne.zoom&&!ti),te("immersion").title=Qe("cinemaHelp"),te("fullscreen").title=Qe("cinemaHelp"),te("immersion").textContent=Qe(document.body.classList.contains("cinema")?"exitCinema":"cinema"),te("zoom").setAttribute("aria-pressed",String(Ne.zoom)),Pc.render(),te("transcript").setAttribute("aria-pressed",String(!te("text").hidden))}function F4(){qr(!1),_i.clear(),document.querySelectorAll("#settings label,#settings .frameset").forEach(e=>e.remove());function n(e,t,i,s=t){let r=document.createElement("label");r.textContent=Qe(s);let o=document.createElement(i?"select":"input");o.id="opt-"+t;function a(l){if(t==="device"){Ne.color===ea[Ne.device]&&(Ne.color=ea[l]),Ne.device=l,Ne.keyboard=Ne[Ou()],te("opt-color").value=Ne.color;let c=te("opt-keyboard");l==="tv"&&!c.querySelector("[value=cassette]")?c.add(new Option(Qe("cassette"),"cassette"),0):l!=="tv"&&c.querySelector("[value=cassette]")?.remove(),c.value=Ne.keyboard}t==="keyboard"&&(Ne[Ou()]=l),t==="weather"&&Dt.rain(l),t==="book"?(yn=null,fn=l,Zt=0,Lc()):Ne[t]=t==="size"?Number(l):l,t==="sky"&&(Ne.day=us(l)),t==="theme"&&(Ne.phosphor=l),(t==="size"||t==="font")&&(Zt=0),t==="theme"&&(te("opt-phosphor").value=l),t==="mute"&&Dt.mute(l),t==="lit"&&Dt.fx(l?"lampOn":"lampOff"),os(),Ic(),at?.update(),as()}i?fp(o,i.map(l=>[l,Vn[l]||{M:"IBM Model M · 101",F:"IBM Model F · 83"}[l]||Qe(l)]),t==="book"?fn:Ne[t],a):t==="color"?(o.type="color",o.value=Ne.color,o.onchange=()=>a(o.value)):(o.type="checkbox",o.checked=Ne[t],o.onchange=()=>a(o.checked)),r.append(o),te(e).append(r)}n("look","book",Object.keys(Vn)),n("look","theme",["green","amber","paper"],"appearance"),n("look","font",Nc),n("look","size",Fc.map(String)),n("look","phosphor",Object.keys(bi)),n("look","rate",["instant","fast","normal","slow"]),n("look","steady"),n("look","mute"),n("rig","flatStyle",["aged","classicDesk"]),n("rig","sky",ii),n("rig","weather",["clear","rain","storm"]),n("rig","device",["tv","desktop","portable"]),n("rig","color"),n("rig","lamp",["banker","task"],"deskLamp"),n("rig","lit",null,"switch"),n("rig","keyboard",Ne.device==="tv"?["cassette","F","M"]:["F","M"]);for(let e of[0,1,2]){let t=document.createElement("div"),i=document.createElement("input"),s=document.createElement("button"),r=document.createElement("button");t.className="frameset",i.type="file",i.accept="image/png,image/webp,image/jpeg",i.hidden=!0,s.textContent=Qe(["leftPhoto","rightPhoto","cupPhoto"][e]),r.textContent=Qe("resetArt");async function o(a){s.disabled=r.disabled=!0,t.querySelector(".thumbnail").disabled=!0;try{await at.setPhoto(e,a),vi(Qe("ready"))}catch{vi(Qe("photoError"))}finally{i.value="",s.disabled=r.disabled=!1,t.querySelector(".thumbnail").disabled=!1}}if(i.onchange=()=>{i.files[0]&&o(i.files[0])},s.onclick=()=>i.click(),r.onclick=()=>o(null),at){let a=at.photos[e];a.setAttribute("aria-label",Qe(["leftPhoto","rightPhoto","cupPhoto"][e]));let l=document.createElement("button");l.className="thumbnail",l.type="button",l.append(a),l.title=s.textContent,l.onclick=()=>s.click(),t.append(l)}t.append(s,i,r),te("frames").append(t)}te("frames").hidden=!at,te("settings").showModal(),te("viewer").hidden||(Ne.zoom&&te("zoom").click(),document.body.classList.add("rig-open")),te("settings").scrollTop=0}function Bu(){yn&&(yn=null,te("answer").textContent="",Xr(),Bt())}function Xr(){let n=xn?xn.text:Qo()?up():ta(Jt(Et,Yt.node).text)+(yn?`

> `+yn.echo+`
`+yn.body:"");for(let e of["text","reading"]){let t=te(e);t.textContent=n,t.lang=fn,t.scrollTop=yn?t.scrollHeight:0}}function Bt(){let n=Jt(Et,Yt.node),e=te("matches").hidden?"":[...te("matches").querySelectorAll("button")].map(s=>s.textContent).join(" / "),t=ft?.table(),i=ft?.sheet().guest;if(Bi=at?.paint({reply:xn?null:yn,tips:e,title:xn?.author||(Qo()?Qe("roomTitle"):ta(Et.title)),text:xn?.text||(Qo()?up():ta(n.text)),command:te("command").value,live:!!xn,follow:Cc,info:xn?.author?.startsWith("试演 / ")?"本机试演 · 未广播":Qo()?Qe("standby"):t?i?ft.canPlay()?"轮到你 · 自由输入行动":"等待其他玩家":"GM · 点 GM 台发送旁白":Js||e||(n.choices.length?ft?.canPlay()===!1?Qe("remote"):Qe("ready"):Qe("end")),node:Yt.node,turn:Yt.turn,lang:fn,boot:Qe("boot"),phosphor:Ne.phosphor,size:Ne.size,font:Ne.font,rate:{instant:0,fast:12,normal:25,slow:54}[Ne.rate]??25,page:Zt})||1,Cc&&(Zt=Bi-1),Zt>=Bi)return Zt=0,Bt();te("page").hidden=Bi===1||!te("text").hidden,te("page").textContent=Qe("more")+" "+(Zt+1)+"/"+Bi}function as(){_i.clear();let n=Jt(Et,Yt.node),e=ft?.canPlay()!==!1;Xr();let t=ft?.table(),i=ft?.sheet(),s=Qo();te("waiting").hidden=!s,te("bar").hidden=s||!!(t&&i.host),te("operate").hidden=!(t&&i.host),te("hint").hidden=te("restart").hidden=!!t,te("name").textContent=s?Qe("roomTitle"):t?"夜间跑团":ta(Et.title),te("turn").textContent=s?"":Qe("turn")+" "+String((t?i.turn:Yt.turn)+1).padStart(2,"0"),te("command").disabled=te("hint").disabled=te("submit").disabled=s||!n.choices.length||!e,t&&(te("command").disabled=te("submit").disabled=!e,te("hint").disabled=!0,te("hints").hidden=!0),te("restart").disabled=!!ft?.active(),te("command").placeholder=n.choices.length?Qe(e?"input":"remote"):Qe("end"),t&&(te("command").placeholder=i.host?"通过 GM 台发送旁白":e?"自由描述你的行动，最多 140 字…":"等待其他玩家…"),te("hints").replaceChildren();for(let r of n.choices){let o=document.createElement("button");o.textContent=ta(r.words).split("|")[0],o.onclick=()=>{e&&(te("command").value=o.textContent,Wu())},o.disabled=!e,te("hints").append(o)}te("seat").hidden=!ft?.active(),Bt()}function na(n){["clear","rain","storm"].includes(n)&&(Ne.weather=n,Dt.rain(n)),ii.includes(n)&&(Ne.sky=n,Ne.day=us(n)),(n==="lampOff"||n==="lampOn")&&(Ne.lit=n==="lampOn"),at?.update(),at?.event(n),(!ii.includes(n)||n==="dawn")&&Dt.fx(n)}function Gu(n,e){yn=null,Gr="",te("answer").textContent="",Js="",Et=n,Yt=e,Zt=0,te("command").value="",te("hints").hidden=!0,as(),na(Jt(Et,Yt.node).fx)}function $s(n){qr(!1),_i.clear(),Wr(!1),te("studio").hidden=n!=="edit",te("viewer").hidden=n==="edit";for(let e of["play","edit"])te(e).setAttribute("aria-pressed",String(e===n));Pc.render(),n==="play"&&(Ne.zoom=!1,os(),at?.update(),as())}function dp(n){if(ft?.active()){vi(Qe("locked"));return}!n.title[fn]&&n.base==="zh-Hans"&&(fn=n.base,os(),Lc()),Rc=!1,$s("play"),Gu(n,{node:n.start,turn:0})}function Wu(){if(te("command").disabled||!te("command").value.trim())return;if(ft.table()){let t=te("command").value.trim();if(!kr(t)){vi("行动限 140 字。");return}ft.say(t);return}let n=Qs(Et,Yt.node,te("command").value);if(!n){let t=te("command"),i=Jt(Et,Yt.node);Gr=t.value.trim();let s=sp(Gr,Yt.node==="desk"&&i.text["zh-Hans"]===Ac.nodes[0].text["zh-Hans"]&&Et.title["zh-Hans"]===Ac.title["zh-Hans"]);_i.clear();let r=!s&&_i.refresh(),o=r?[...te("matches").querySelectorAll("button")].map(a=>a.textContent):[];yn=rp(Gr,fn,s,o),te("matches").hidden=!0,r||(t.value=""),te("hints").hidden=!0,te("message").hidden=!0,Js="",te("answer").textContent=yn.body,at?.hit(),at?.finish(),Xr(),Bt(),t.focus({preventScroll:!0});return}let e={turn:Yt.turn,from:Yt.node,edge:n.id};ft.active()?(ft.submit(e)||vi(Qe("remote")),as()):Gu(Et,er(Et,Yt,e))}async function Lc(){let n=new Set([fn,ni].map(e=>e==="ja"?"MagiJP":"MagiCN"));try{await Promise.all([...n].map(e=>document.fonts.load("48px "+e)))}catch{}Bt()}te("command").addEventListener("input",()=>{Js="",Bt()});var ia=new Set;te("command").addEventListener("keydown",n=>{if(!ft.table()&&n.key==="ArrowUp"&&Gr&&!n.target.value&&!n.isComposing&&n.keyCode!==229&&Xu()){n.preventDefault(),n.target.value=Gr,n.target.dispatchEvent(new Event("input"));return}n.repeat||n.ctrlKey||n.altKey||n.metaKey||!n.code||ia.has(n.code)||(!n.isComposing&&n.key==="Enter"&&!te("command").value&&at?.finish(),at?.key(n.code,!0)&&(ia.add(n.code),Dt.key(Ne.keyboard,n.code,!0)))});document.addEventListener("keyup",n=>{ia.delete(n.code)&&(at?.key(n.code,!1),Dt.key(Ne.keyboard,n.code,!1))});function pp(){for(let n of ia)at?.key(n,!1);ia.clear()}te("command").addEventListener("blur",pp);window.addEventListener("blur",pp);var Xu=lh(te("command"),Wu),mp=new MutationObserver(Bt);mp.observe(te("matches"),{childList:!0});var _i=gh({field:te("command"),container:te("matches"),ready:Xu,paint:Bt,caption:()=>Qe("suggest"),context:()=>({book:Et,node:Yt.node,turn:Yt.turn,locale:fn,enabled:!ft?.table()&&!te("viewer").hidden&&te("hints").hidden&&ft?.canPlay()!==!1&&!document.querySelector("dialog[open]")})});te("submit").onclick=()=>{Xu()&&Wu()};te("restart").onclick=()=>dp(Et);te("hint").onclick=()=>{_i.clear(),te("hints").hidden=!te("hints").hidden};te("page").onclick=()=>{Bu(),Zt=(Zt+1)%Bi,Bt()};te("play").onclick=()=>{ft.active()||(Rc=!0,xn=null,yn=null,Zt=0,te("command").value="",te("hints").hidden=!0),$s("play")};te("hostGroup").onclick=()=>{te("gm").click()};te("joinGroup").onclick=()=>{te("connect").click()};te("callGM").onclick=()=>{te("gm").click()};te("linkMore").onclick=()=>{te("connect").click()};te("edit").onclick=()=>$s("edit");te("gear").onclick=F4;te("settings").addEventListener("close",()=>document.body.classList.remove("rig-open"));te("connect").onclick=()=>{if(_i.clear(),!ft.active()){let n=document.querySelector("[data-peer=table]");n.checked=!0}ft.render(),te("session").showModal()};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();te("transcript").onclick=()=>{qr(!1),te("text").hidden=!te("text").hidden,os(),Bt()};function Wr(n){n&&(te("room").querySelector("canvas")?.removeAttribute("title"),te("message").hidden=!0,te("text").hidden=!0,te("hints").hidden=!0,_i.clear(),te("transcript").setAttribute("aria-pressed","false")),document.body.classList.toggle("cinema",n),te("immersion").setAttribute("aria-pressed",String(n)),te("immersion").textContent=Qe(n?"exitCinema":"cinema"),Js="",at&&Bt(),n&&!te("command").disabled&&te("command").focus({preventScroll:!0})}te("immersion").onclick=()=>Wr(!document.body.classList.contains("cinema"));te("fullscreen").hidden=!document.fullscreenEnabled;te("fullscreen").onclick=async()=>{try{await document.documentElement.requestFullscreen(),Wr(!0)}catch{Wr(!0)}};document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Wr(!1)});function qu(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Wr(!1)}te("room").addEventListener("dblclick",n=>{document.body.classList.contains("cinema")&&!n.target.style.cursor&&qu()});var lp=-1/0;te("room").addEventListener("pointerup",n=>{n.pointerType==="touch"&&(document.body.classList.contains("cinema")&&n.timeStamp-lp<330&&qu(),lp=n.timeStamp)});function qr(n){ti!==n&&(n&&(te("text").hidden=!0),ti=n,at?.setTour(n),os())}te("tour").onclick=()=>qr(!ti);te("turnRoom").onclick=()=>at?.turn(2);te("leftView").onclick=()=>at?.turn(-1);te("rightView").onclick=()=>at?.turn(1);te("zoom").onclick=()=>{ti&&(Ne.zoom=!1,qr(!1)),Ne.zoom=!Ne.zoom,os(),at?.update()};te("room").onclick=()=>{!ti&&!document.querySelector("dialog[open]")&&!te("command").disabled&&te("command").focus({preventScroll:!0})};document.addEventListener("keydown",n=>{if(!(n.isComposing||te("viewer").hidden||document.querySelector("dialog[open]"))){if(n.key==="PageUp"||n.key==="PageDown"){Bu(),Bi>1&&te("text").hidden&&(n.preventDefault(),Zt=(Zt+(n.key==="PageUp"?Bi-1:1))%Bi,Bt());return}n.key!=="Escape"||n.keyCode===229||(document.body.classList.contains("cinema")?qu():ti?qr(!1):yn?Bu():Ne.zoom&&te("zoom").click())}});te("text").hidden=!0;function O4(n,e){if(n==="extension"){Dt.key("M","Dial",!0),te("connect").click();return}if(n==="deckPlay"){na("loading");return}if(n==="power"){te("message").hidden=!0,na("reboot");return}Ne[n]=th(Vi[n].choices,Ne[n],e),(n==="font"||n==="size")&&(Zt=0),Dt.key("M","Dial",!0),Ic(),at?.update(),Bt(),document.body.classList.contains("cinema")||vi(Qe(n)+" · "+Qe(String(Ne[n])),1050)}try{at=ed(te("room"),Ne,O4,Qe,()=>Dt.fx("thunder"),n=>Dt.rain(n))}catch(n){console.error(n),te("text").hidden=!1,te("tour").hidden=te("zoom").hidden=te("transcript").hidden=te("immersion").hidden=te("fullscreen").hidden=!0,vi(Qe("flat"))}function Yu(n){document.hidden||te("viewer").hidden||(at?.event(n,!0,!0),Dt.fx(n))}var zi=hd({print(n,e){xn={text:n,author:e},Cc=!0,Xr(),Bt(),Cc=!1},fire:Yu,allow:()=>ft?.permissions()!==!1,slow:()=>Ne.steady}),Zu=null;function zu(n){let e=n.seats.length;return{text:n.host?e?e+" 位玩家已接入。打开 GM 台，输入第一段旁白。":"等候玩家加入。打开 GM 台，输入第一段旁白。":"线路已接通。等候 GM 开场。",author:"GM / 夜间跑团",waiting:!0}}function gp(){zi.stop(),xn=ft?.table()?Zu||zu(ft.sheet()):null,at?.clearDirection(),Dt.cutCues(),Zt=0,Xr(),Bt()}function k4(n){if(op!==n.free)Zu=null,n.free?(at?.clearDirection(),Dt.cutCues(),Fu=te("command").value,te("command").value="",te("studio").hidden===!1&&$s("play"),yn=null,_i.clear(),zi.stop(),xn=zu(n),Zt=0):(te("command").value=Fu,Fu="",gp()),op=n.free,as();else if(n.free&&n.host&&xn?.waiting){let e=zu(n);e.text!==xn.text&&(xn=e,Xr(),Bt())}sa?.refresh(n)}ft=Vd({container:te("peers"),getLocale:()=>ni,getBook:()=>Et,getState:()=>Yt,onTable:k4,onAccepted:n=>{te("command").value.trim()===n&&(te("command").value="")},onLine:(n,e)=>{if(sa?.showHistory(e,n.text),n.text.trim())Zu={text:n.text,author:e},zi.add(n,e);else if(ft.permissions())for(let t of n.cues)Yu(t.fx)},onSilence:()=>{zi.silence(),at?.clearDirection(),Dt.cutCues()},onCue:n=>{te("viewer").hidden||document.hidden||(at?.event(n,!0,!!ft?.table()),Dt.fx(n))},onState:(n,e)=>{Rc=!1,Gu(n,e)},onStatus:n=>{te("seat").textContent=n,as()}});var xp=()=>location.href;sa=Sd({peers:ft,getLocale:()=>ni,base:xp,perform(n,e,t,i){zi.stop(),at?.clearDirection(),Dt.cutCues(),Zt=0,zi.rehearse(n,e,t,i)},preview(n,e){if(te("studio").hidden||$s("play"),e){for(let t of n.cues)Yu(t.fx);return}zi.stop(),at?.clearDirection(),zi.add(n,"GM · 试演")},stopPreview:gp});Hu=np({onCueBook:sa.openBook,container:te("studio"),initial:Et,getLocale:()=>ni,onStatus:vi,onPlay:dp,onEffect:n=>{$s("play"),na(n)},async onShare(n){let e=new URL(xp());if(e.hash=new URLSearchParams({s:JSON.stringify(n)}).toString(),e.hash.length>6e4||!/^https?:$/.test(e.protocol))throw Error();await navigator.clipboard.writeText(e.href),vi(Qe("copied"))}});os();as();Lc();na("reboot");location.hash==="#edit"&&$s("edit");function yp(){if(location.hash.startsWith("#gm=")&&!ft.active()&&!document.querySelector("dialog[open]")){sa.link(location.hash);try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}}}yp();window.addEventListener("hashchange",yp);Vu&&vi(Qe("invalid"));ip();window.addEventListener("pagehide",n=>{n.persisted||(zi.stop(),mp.disconnect(),clearTimeout(ku),ft.leave(),Pc.dispose(),at?.dispose(),Dt.dispose(),Hu.destroy())});

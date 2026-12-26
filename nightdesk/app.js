var bi={green:["#a4ffb2","#011209",5701605],amber:["#ffcd55","#211216",16749635],paper:["#fff4d8","#100d08",16770743],cyan:["#89edff","#01101b",4898047],rose:["#ff9982","#160608",16737857]},Dc=["pixel","sans","serif","mono"],Uc=[42,48,54,60,66,72,78,84],Sp=["#6e4933","#a49d83","#323334","#946a42","#3e5257","#82372c"],Vi={size:{center:[252,321,52],radius:31,choices:Uc},font:{center:[232,247,45],radius:17,choices:Dc},phosphor:{center:[272,247,45],radius:17,choices:Object.keys(bi)},color:{center:[252,419,34],radius:32,choices:Sp},power:{center:[237,65,41],radius:19}},Qu=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t%n.length+n.length)%n.length];function eh(n,e){let t=Vi[n].choices;return 2.26-4.52*Math.max(0,t.indexOf(e))/(t.length-1)}function th(n,e,t,i){let s=null,r="",o=-1/0,a=x=>e(x.clientX,x.clientY);function l(x){r!==x&&(r=x,n.style.cursor=x?["power","color","extension","deckPlay"].includes(x)?"pointer":"grab":"",x&&!document.body.classList.contains("cinema")?n.title=i(x):n.removeAttribute("title"))}function c(x){if(s||!x.isPrimary||x.button!==0)return;let g=a(x);g&&(s={id:x.pointerId,x:x.clientX,y:x.clientY,key:x.shiftKey&&g==="phosphor"?"color":g,moved:!1},x.preventDefault(),n.setPointerCapture(x.pointerId),n.style.cursor="grabbing")}function u(x){if(!s){x.pointerType!=="touch"&&l(a(x));return}if(x.pointerId!==s.id)return;let g=x.clientX-s.x-(x.clientY-s.y);Math.abs(g)<14||(s.moved=!0,s.x=x.clientX,s.y=x.clientY,["power","extension","deckPlay"].includes(s.key)||t(s.key,Math.sign(g)))}function h(x){if(!s||x.pointerId!==s.id)return;let g=s;s=null,n.style.cursor="",r="",!g.moved&&x.type==="pointerup"&&t(g.key,x.shiftKey?-1:1)}function d(x){let g=a(x),p=x.deltaY||x.deltaX;!g||["power","extension","deckPlay"].includes(g)||!p||x.ctrlKey||(x.preventDefault(),!(x.timeStamp-o<85)&&(o=x.timeStamp,t(x.shiftKey&&g==="phosphor"?"color":g,-Math.sign(p))))}let f=new AbortController,m=(x,g)=>n.addEventListener(x,g,{signal:f.signal,passive:!1});return m("pointerdown",c),m("pointermove",u),m("pointerup",h),m("pointercancel",h),m("lostpointercapture",h),m("pointerleave",()=>{s||l("")}),m("wheel",d),()=>f.abort()}var ra={night:[7511763,5421783,.12,.48,7430236,0],blueHour:[6524415,8633087,.64,2.4,5395856,.36],dawn:[16770753,16763779,.82,3.8,9528403,1.37],noon:[14937599,15597311,1.17,4.5,10918019,1.65],sunset:[16746574,16742710,.44,3.45,9458529,1.74],emerald:[2293657,1638278,.51,3.1,2512976,.97],violet:[11750399,13119231,.55,2.87,10047400,.92],red:[16721713,16718101,.55,3.05,8727876,1.12]},ii=Object.keys(ra),us=n=>n==="noon"||n==="dawn",nh=n=>Object.hasOwn(ra,n)?ra[n]:ra.night;var Nc={soft:[22,24,5,12,22,12,23],classic:[51,70,12,59,61,40,44],worn:[79,92,76,80,74,87,86]},Ks=["scan","curve","sync","fringe","bloom","grain","shade"],ih=n=>Object.fromEntries(Ks.map((e,t)=>[e,Nc[n][t]])),sh={editorCRT:!0,tubeCRT:!0,...ih("classic")},qr=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;function oa(n,e){return Object.fromEntries(Ks.map(t=>[t,n[e]?qr(n[t])/100:0]))}function wp(n,e,t,i,s,r){let o=Math.max(Math.abs(n),Math.abs(e)),a=Math.min(1,Math.min(s,r)/650),l=Math.floor((e+1)*Math.min(460,r*.42)),c=Math.sin(l*13.85+.9)*.54+Math.sin(l*.085)*.63+Math.sin(e*12)*.85;return[t*n*(e*e+.15*n*n)*Math.min(10,s*.013)+c*i*(1.55+o*.6)*a,t*e*(n*n+.15*e*e)*Math.min(11,r*.014)]}function Tp(n,e,t,i){let s=document.createElement("canvas");s.width=208,s.height=i?Math.min(880,Math.max(192,Math.round(e))):164;let r=s.getContext("2d"),o=r.createImageData(s.width,s.height);for(let a=0,l=0;a<s.height;a++){let c=a*2/(s.height-1)-1;for(let u=0;u<s.width;u++,l+=4){let[h,d]=wp(u*2/(s.width-1)-1,c,t,i,n,e);o.data[l]=128+h*8,o.data[l+1]=128+d*8,o.data[l+3]=255}}return r.putImageData(o,0,0),s.toDataURL()}function Ep(){let n=document.createElement("canvas");n.width=n.height=160;let e=n.getContext("2d"),t=e.createImageData(160,160),i=341;for(let s=0;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]=t.data[s+1]=t.data[s+2]=i>>>24,t.data[s+3]=255;return e.putImageData(t,0,0),n.toDataURL()}function rh(n,e,t,i){let s=_=>document.getElementById(_),r=s("tube-shell"),o=s("tube-ui"),a=s("optics"),l=(_,v)=>o.style.setProperty("--tube-"+_,v),c=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,h=0,d="",f;function m(){h=0;let _=o.clientWidth,v=o.clientHeight,{curve:E,sync:C}=oa(n,"editorCRT");if(!_||!v||!u||!(E||C)){o.style.removeProperty("filter");return}let T=[_,v,E,C].join("/");d!==T&&(d=T,s("tube-map").setAttribute("href",Tp(_,v,E,C))),o.style.filter='url("#tube-lens")'}function x(){h||(h=requestAnimationFrame(m))}function g(){let _=oa(n,"editorCRT");if(u=!s("studio").hidden&&Object.values(_).some(Boolean),r.classList.toggle("tube-on",u),s("crt").setAttribute("aria-pressed",String(s("studio").hidden?n.tubeCRT&&Ks.some(E=>qr(n[E])>0):u)),s("crt").title=i("optics"),!u){o.style.removeProperty("filter");return}f||(f=Ep());let v=document.documentElement.dataset.theme==="paper";l("grain-map",'url("'+f+'")'),l("fringe",_.fringe*1.95+"px"),l("red","rgba(255,66,21,"+_.fringe*.97+")"),l("blue","rgba(0,204,255,"+_.fringe*.97+")"),l("glow",_.bloom*10+"px"),l("beam","color-mix(in srgb, currentColor "+(v?17:63)*_.bloom+"%, transparent)"),l("grain",_.grain*(v?.083:.102)),l("scan",_.scan*(v?.26:.42)),l("shade",_.shade*(v?.65:1)),l("curve",_.curve),l("edge",Math.round(_.curve*32)+"px"),l("roll",c.matches||n.steady?0:_.sync*.085),o.classList.toggle("tube-still",c.matches||n.steady||!_.sync),x()}function p(){let _=s("optics-controls");_.replaceChildren();let v=(U,Z,V)=>{let H=document.createElement(Z);return U.append(H),V&&(H.textContent=V),H};function E(){e(),g(),t(),q()}let C=v(_,"div");C.className="tube-targets";for(let U of["editorCRT","tubeCRT"]){let Z=v(C,"label",i(U)),V=v(Z,"input");V.type="checkbox",V.id="opt-"+U,V.onchange=()=>{n[U]=V.checked,E()}}let T=v(_,"label",i("animation")),I=v(T,"input");I.type="checkbox",I.id="opt-live",I.onchange=()=>{n.steady=!I.checked,E()};let w=v(_,"label",i("trackingBand")),S=v(w,"input");S.type="checkbox",S.id="opt-trackingBand",S.onchange=()=>{n.trackingBand=S.checked,E()};let L=v(_,"div");L.className="tube-bank";for(let U of["bypass",...Object.keys(Nc)]){let Z=v(L,"button",i(U));Z.dataset.profile=U,Z.onclick=()=>{U==="bypass"?n.editorCRT=n.tubeCRT=!1:(Object.assign(n,ih(U)),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0),E()}}for(let U of Ks){let Z=v(_,"label",i(U));Z.className="tube-slider";let V=v(Z,"input");V.type="range",V.min=0,V.max=100,V.id="opt-"+U,V.setAttribute("aria-label",i(U));let H=v(Z,"output");H.id="value-"+U,H.setAttribute("for",V.id),V.oninput=()=>{n[U]=qr(V.valueAsNumber),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0,E()}}let z=v(_,"p",i("opticsNote"));z.className="tube-tip";function q(){I.checked=!n.steady,S.checked=n.trackingBand,S.disabled=n.steady,z.textContent=i(n.steady?"pausedBeam":"opticsNote");let U=!n.editorCRT&&!n.tubeCRT;for(let Z of["editorCRT","tubeCRT"])s("opt-"+Z).checked=n[Z];for(let Z of L.children){let V=Z.dataset.profile,H=V==="bypass"?U:n[s("studio").hidden?"tubeCRT":"editorCRT"]&&Ks.every((Y,P)=>n[Y]===Nc[V][P]);Z.setAttribute("aria-pressed",String(H))}for(let Z of Ks)s("opt-"+Z).value=qr(n[Z]),s("value-"+Z).textContent=qr(n[Z])+"%"}q(),a.showModal()}let b=new ResizeObserver(()=>{u&&x()});return b.observe(o),c.addEventListener("change",g),{open:p,render:g,dispose(){b.disconnect(),c.removeEventListener("change",g),h&&cancelAnimationFrame(h)}}}var Vn={"zh-Hans":"简体中文",ja:"日本語",en:"English"},Mi=["storm","rain","clear","thunder","lampOff","lampOn","lamp","powerCycle","red","phone","clockSlip","footsteps","apparition","wrongLine","signal","knock","blackout","reboot","loading","violet","emerald","blueHour","night","dawn","noon","sunset"],hs=["quiet","storm","rain","clear","thunder","powerCycle","clockSlip","footsteps","apparition","wrongLine","knock","signal","phone","lamp","dawn","blackout","lampOff","lampOn","reboot","loading",...ii.filter(n=>n!=="dawn")],aa=n=>/^zh(?:-|$)/i.test(n)?"zh-Hans":/^ja(?:-|$)/i.test(n)?"ja":"en",la=(n,e,t="zh-Hans")=>n?.[e]||n?.[t]||n?.en||Object.values(n||{}).find(Boolean)||"",zn=n=>n.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)).replace(/[\s。．、.!！?？“”「」]+/gu,""),Jt=(n,e)=>n.nodes.find(t=>t.id===e);function Hi(n){let e=(a,l)=>{if(!a)throw new Error(l)},t=(a,l)=>typeof a=="string"&&a.length<=l&&!!a.trim(),i=a=>t(a,40)&&/^[a-z][a-z0-9_-]*$/i.test(a),s=(a,l)=>{e(a&&typeof a=="object"&&!Array.isArray(a)&&Object.hasOwn(a,n.base)&&Object.keys(a).length<=24,"text");for(let[c,u]of Object.entries(a))e(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(c)&&t(u,l),"text")};e(n?.version===1&&typeof n.base=="string"&&Array.isArray(n.nodes)&&n.nodes.length>0&&n.nodes.length<=500,"format"),s(n.title,96);let r=new Set;for(let a of n.nodes)e(i(a?.id)&&!r.has(a.id),"id"),r.add(a.id);e(r.has(n.start),"start");for(let a of n.nodes){s(a.text,1200),e(Array.isArray(a.choices)&&a.choices.length<=24,"choices"),e(hs.includes(a.fx),"fx");let l=new Map,c=new Set;for(let u of a.choices){e(i(u?.id)&&!c.has(u.id)&&r.has(u.to),"link"),c.add(u.id),s(u.words,256);for(let h of Object.values(u.words))for(let d of h.split("|")){let f=zn(d);e(f&&(!l.has(f)||l.get(f)===u.id),"ambiguous"),l.set(f,u.id)}}}let o=new Set([n.start]);for(let a of o)for(let l of Jt(n,a).choices)o.add(l.to);return e(o.size===r.size,"unreachable"),n}function js(n,e,t){let i=zn(t);return Jt(n,e)?.choices.find(s=>Object.values(s.words).some(r=>r.split("|").some(o=>zn(o)===i)))}function Qs(n,e,t){if(!t||t.turn!==e.turn||t.from!==e.node)return null;let i=Jt(n,t.from)?.choices.find(s=>s.id===t.edge);return i?{node:i.to,turn:e.turn+1}:null}function oh(n,e){let t=!1,i=-1/0;return n.addEventListener("compositionstart",()=>{t=!0}),n.addEventListener("compositionend",()=>{t=!1,i=performance.now()}),n.addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||s.keyCode===229||t||(s.preventDefault(),!s.repeat&&performance.now()-i>75&&e())}),()=>!t&&performance.now()-i>75}var ch=n=>new Map(n.flatMap(e=>{let t=e.split("|").map(zn);return t.map(i=>[i,t[0]])})),Oc=ch(["查看|看|看看|看一看|瞧|瞧瞧|瞅瞅|察看|观察|检查|检视|细看|查验|调查|查","打开|开启|开|开开","关闭|关|关上|关掉","拆|拆开","读|阅读|读读|念|翻阅","拿起|拿|拾起|捡起|拾取|捡","取出|拿出","放下","放回","敲|敲击|敲敲|叩|叩击|敲响","接听|接|接起|接通|接起来","等待|等|等等|等候","回答|答复|回应|回复","说出|说|报上|报出|告诉","给|递给|交给","递|交出|递出","保持","进入|走进|进","离开|走出|退出","去|前往|走向","走|移动","转身|回头","推|推开","拉|拉开","按|按下","点亮|点燃","听|听听|倾听","搜查|搜索|搜寻","使用|用","寻找|找|找找","放弃","返回|回去","坐下","站起|站起来","躲|躲进","触摸|摸|触碰","向左|往左","向右|往右","向前|往前","丢弃|扔掉|丢掉"]),uh=[...Oc.keys()].sort((n,e)=>e.length-n.length).join("|"),Ap=new RegExp("^("+uh+")(.*)$"),Cp=new RegExp("^(?:把|将)?(.+?)("+uh+")$"),Fc=n=>n.replace(/^(?:这|那)(?:[封个扇本把张台盏只件支枚串])?/,"").replace(/^(?:我的|上面的|个)/,""),ah=ch(["拆信|拆信封|拆信件|拆信看看|拆信封看看|打开信看看|打开信封看看","读信|读书信|查看信|查看信件|读信件|读信封|读信的内容|查看信的内容","查看邮戳|查看信上的邮戳|查看信封上的邮戳|查看邮章","敲桌子|敲桌|敲桌面|敲桌板","回应|回敲|敲回去","接听|接听电话|接听电话筒|接听来电|拿起电话|拿起电话筒|拿起听筒|接听起来","等待|等一等|等一会|等一会儿|等会儿|等会|等片刻|等着","等待到天亮|等待天亮|等待到早上|等待到明天早上","递信|给他信|给他信封|把信给他|把信递给他|把信交给他|递信封|交信|交出信封","沉默|保持沉默|保持安静|安静|闭嘴|闭口|一言不发|一声不吭","说出名字|说出姓名|说出自己的名字|说出他我的名字|说出对方我的名字|自报姓名|报名字|报姓名","手紙を開ける|手紙を開く|手紙をあける|手紙開ける|てがみをあける|手紙を開けて|手紙を開けます","読む|手紙を読む|手紙をよむ|てがみをよむ","消印を見る|消印をみる|消印を確認する|消印を調べる","電話に出る|電話をとる|電話を取る|電話にでる|電話に出て|電話に出ます","黙る|黙っている|黙っておく","名乗る|名前を言う|名前を教える","answer phone|take call|answer call|pick up phone","inspect stamp|check stamp|examine stamp|look at stamp","check postmark|inspect postmark|look at postmark|examine postmark","stay silent|keep quiet|stay quiet|remain silent","give name|say my name|tell my name","open envelope|open up envelope","open letter|open up letter"]),hh=new Map(Object.entries({柴信:"拆信",拆心:"拆信",拆新:"拆信",拆芯:"拆信",信风:"信封",信峰:"信封",邮搓:"邮戳",邮错:"邮戳",邮撮:"邮戳",邮绰:"邮戳",油戳:"邮戳",游戳:"邮戳",电化:"电话",电画:"电话",点话:"电话",电花:"电话",沉墨:"沉默",陈默:"沉默",沉寞:"沉默",名子:"名字",桌字:"桌子",开们:"开门",关们:"关门",开登:"开灯",关登:"关灯"})),Rp=new RegExp([...hh.keys()].sort((n,e)=>e.length-n.length).join("|")),dh=/口令|密码|暗号|谜底|谜题|谜语|答案|暗証|合言葉|パスワード|ぱすわーど|謎解き|正解|\b(?:pin|passcode|password|code|riddle|puzzle|solution)\b/i,Ip=/[\p{N}零〇一二两三四五六七八九十百千万]|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|twice)\b/u,Pp=/不|没|勿|别|禁止|拒绝|然后|接着|之后|还是|或者|并且|再|ない|ません|せず|そして|または|\b(?:not|never|no|dont|without|and|then|or|but)\b/u,Lp=/^(?:answer|ask|call|check|climb|close|deliver|enter|examine|follow|get|give|go|grab|hand|hide|ignore|inspect|keep|knock|leave|light|listen|lock|look|move|open|pick|press|pull|push|read|return|run|say|search|silence|speak|stay|stop|switch|take|tell|turn|unlock|use|wait|walk|write)\b/,Dp=/(?:見る|みる|調べる|開ける|あける|切る|する|聞く|たたく|渡す|わたす|まつ|待つ|でる|取る|だまる|なのる|行く|入る|閉める|出る)$/;function lh(n){let e=n.normalize("NFKC").toLowerCase().trim().replace(/[.!?。！？]+$/u,"").trim();if(!e||e.length>48||dh.test(e)||!/^[\p{L}\p{M} 　]+$/u.test(e))return;e=e.replace(/^(?:please |i want to |could you |can you )/,"").replace(/\b(?:the|an|a) /g,"").replace(/^(?:请|麻烦)?(?:帮我|我想要|我想|我要|让我|我)?(?:先|试着)?/,"").replace(/^等一会/,"等会").replace(/(?:一下子|一下|一看|一等)/,"").replace(/(?:吧|呀|啊|啦|呢|了)$/,"");let t=zn(e);if(!t)return;if(/^(?:不接|不接听)(?:电话|来电)?$/.test(t))return{key:t,intent:"不接",negative:!0};if(/^(?:不说话|不出声|一言不发|一声不吭)$/.test(t))return{key:t,intent:"沉默",negative:!0};if(Ip.test(e)||Pp.test(e))return;let i=t.replace(Rp,c=>hh.get(c)),s=i.replace(/^(?:把|将)(.+)$/,(c,u)=>"把"+Fc(u)).replace(/(拆开|打开)看看$/,"$1"),r=s,o=Ap.exec(s),a=!o&&Cp.exec(s);o&&(r=Oc.get(o[1])+Fc(o[2].replace(/^下(?=.)/,""))),a&&(r=Oc.get(a[2])+Fc(a[1]));let l=ah.get(r)||ah.get(s)||(o||a||Lp.test(e)||Dp.test(i)?r:null);return{key:t,intent:l,typo:i!==t}}function Up(n,e){if(n===e||Math.min(n.length,e.length)<4||Math.abs(n.length-e.length)>1)return!1;if(n.length===e.length&&/^[ぁ-ゖ]+$/.test(n+e)){let i=s=>s.normalize("NFD").replace(/[\u3099\u309a]/g,"");return i(n)===i(e)&&[...n].filter((s,r)=>e[r]!==s).length===1}if(!/^[a-z]+$/.test(n+e))return!1;n.length>e.length&&([n,e]=[e,n]);let t=0;for(;t<n.length&&n[t]===e[t];)t++;return n.length!==e.length?n.slice(t)===e.slice(t+1):n[t]===e[t+1]&&n[t+1]===e[t]&&n.slice(t+2)===e.slice(t+2)}function Np(n,e){if(n.key.length>1&&n.intent===e.intent)return n.typo?"near":"alias";if(!(n.negative||e.negative||n.typo)){if(e.key.startsWith(n.key)){let t=/^[a-z]+$/.test(n.key),i=t?3:/^[拆读敲接等看]$/.test(n.key)?1:2;if(n.key.length>=i&&e.key.length-n.key.length<=(t?10:4))return"prefix"}if(Up(n.key,e.key))return"near"}}function fh(n,e,t,i){if(typeof t!="string"||t.length>256)return[];let s=Jt(n,e);if(!s?.choices.length||Object.values(s.text||{}).some(a=>dh.test(a)))return[];let r=lh(t);if(!r||js(n,e,t))return[];let o=[];for(let a of s.choices){let l=Object.hasOwn(a.words,i)?i:i?aa(i):n.base,c,u;for(let[h,d]of Object.entries(a.words))for(let f of d.split("|")){let m=f.trim(),x=lh(m);if(!x?.intent||x.typo||m.length>(/^[a-z ]+$/i.test(m)?24:10))continue;h===l&&(!u||r.negative&&x.negative&&r.intent===x.intent)&&(u=m);let g=Np(r,x);if(!g)continue;let p=g==="alias"?3:g==="near"?2:r.key.length/x.key.length;(!c||p>c.score)&&(c={score:p,edge:a.id,word:m,reason:g})}c&&o.push({...c,word:u||c.word})}return o.sort((a,l)=>l.score-a.score),o.slice(0,3).filter(a=>a.reason===o[0].reason).map(({edge:a,word:l,reason:c})=>({edge:a,word:l,reason:c}))}function ph({field:n,container:e,context:t,ready:i,paint:s,caption:r}){let o=[],a,l;function c(){clearTimeout(l),o=[],a=null,e.hidden=!0,e.replaceChildren()}function u(){if(!a||n.disabled||!i()||n.value!==a.query)return!1;let{book:f,node:m,turn:x,locale:g,enabled:p}=t();return p&&f===a.book&&x===a.turn&&m===a.node&&g===a.locale}function h(f){if(!u())return c(),!1;let m=o[f];return!m||js(a.book,a.node,m.word)?.id!==m.edge?!1:(n.value=m.word,c(),s(),n.focus({preventScroll:!0}),!0)}function d(){if(c(),n.disabled||!n.value||!i())return!1;let f=t();if(!f.enabled||(o=fh(f.book,f.node,n.value,f.locale),!o.length))return!1;a={...f,query:n.value};let m=e.ownerDocument.createElement("span");return m.textContent=r(),e.append(m),o.forEach(({word:x},g)=>{let p=e.ownerDocument.createElement("button");p.type="button",p.textContent=x,p.lang=f.locale,p.onclick=()=>h(g),e.append(p)}),e.hidden=!1,!0}return n.addEventListener("keydown",f=>{if(!(f.isComposing||f.keyCode===229||!i())){if(f.key==="Escape"){c();return}f.key!=="Tab"||f.shiftKey||f.ctrlKey||f.altKey||f.metaKey||f.repeat||n.selectionStart!==n.value.length||n.selectionEnd!==n.value.length||o.length===1&&h(0)&&f.preventDefault()}}),n.addEventListener("compositionstart",c),n.addEventListener("compositionend",()=>{c(),l=setTimeout(d,100)}),n.addEventListener("input",()=>{c(),i()?d():l=setTimeout(d,100)}),{refresh:d,clear:c}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wh=0,S1=1,Xh=2;var w1=1,al=2,li=3,Ri=0,Wt=1,ci=2,Ui=0,ys=1,No=2,T1=3,E1=4,qh=5,Ki=100,Yh=101,Zh=102,Jh=103,$h=104,Kh=200,jh=201,Qh=202,e0=203,Ua=204,Na=205,t0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,l0=213,c0=214,ll=0,cl=1,ul=2,vs=3,hl=4,dl=5,fl=6,pl=7,ml=0,u0=1,h0=2,Ni=0,d0=1,f0=2,p0=3,m0=4,g0=5,x0=6,y0=7;var A1=300,Is=301,Ps=302,gl=303,xl=304,Fo=306,_s=1e3,$i=1001,Fa=1002,pn=1003,v0=1004;var Oo=1005;var Gt=1006,yl=1007;var ui=1008;var An=1009,C1=1010,R1=1011,Er=1012,vl=1013,ts=1014,Jn=1015,ns=1016,_l=1017,bl=1018,Ar=1020,I1=35902,P1=35899,L1=1021,D1=1022,Un=1023,mr=1026,Cr=1027,Ml=1028,Sl=1029,U1=1030,wl=1031;var Tl=1033,ko=33776,Bo=33777,zo=33778,Vo=33779,El=35840,Al=35841,Cl=35842,Rl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,kl=37813,Bl=37814,zl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,jl=36285,Ql=36286;var ro=2300,Oa=2301,Da=2302,u1=2400,h1=2401,d1=2402;var _0=3200,b0=3201;var ec=0,M0=1,$n="",Ft="srgb",bs="srgb-linear",oo="linear",pt="srgb";var gs=7680;var f1=519,S0=512,w0=513,T0=514,N1=515,E0=516,A0=517,C0=518,R0=519,p1=35044,F1=35048;var O1="300 es",Xn=2e3,ao=2001;var Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,to=Math.PI/180,Ms=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function k1(n,e){return(n%e+e)%e}function Fp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Op(n,e,t){return n!==e?(t-n)/(e-n):0}function no(n,e,t){return(1-t)*n+t*e}function kp(n,e,t,i){return no(n,e,1-Math.exp(-t*i))}function Bp(n,e=1){return e-Math.abs(k1(n,e*2)-e)}function zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gp(n,e){return n+Math.random()*(e-n)}function Wp(n){return n*(.5-Math.random())}function Xp(n){n!==void 0&&(mh=n);let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(n){return n*to}function Yp(n){return n*Ms}function Zp(n){return(n&n-1)===0&&n!==0}function Jp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rr={DEG2RAD:to,RAD2DEG:Ms,generateUUID:Ls,clamp:et,euclideanModulo:k1,mapLinear:Fp,inverseLerp:Op,lerp:no,damp:kp,pingpong:Bp,smoothstep:zp,smootherstep:Vp,randInt:Hp,randFloat:Gp,randFloatSpread:Wp,seededRandom:Xp,degToRad:qp,radToDeg:Yp,isPowerOfTwo:Zp,ceilPowerOfTwo:Jp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:Kp,normalize:on,denormalize:fr},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),C=Math.atan2(E,p*b);g=Math.sin(g*C)/E,a=Math.sin(a*C)/E}let v=a*b;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new O,gh=new Ln,je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],E=s[2],C=s[5],T=s[8];return r[0]=o*x+a*b+l*E,r[3]=o*g+a*_+l*C,r[6]=o*p+a*v+l*T,r[1]=c*x+u*b+h*E,r[4]=c*g+u*_+h*C,r[7]=c*p+u*v+h*T,r[2]=d*x+f*b+m*E,r[5]=d*g+f*_+m*C,r[8]=d*p+f*v+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new je;function B1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){let n=lo("canvas");return n.style.display="block",n}var xh={};function gr(n){n in xh||(xh[n]=!0,console.warn(n))}function P0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var yh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:e,whitePoint:i,transfer:oo,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var ot=jp();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{er===void 0&&(er=lo("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var em=0,Vc=new O,an=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$i,s=$i,r=Gt,o=ui,a=Un,l=An,c=n.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ls(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=A1;an.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,E=(p+1)/2,C=(u+d)/4,T=(h+x)/4,I=(m+g)/4;return _>v&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=C/i,r=T/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=T/r,s=I/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new an(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ba{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},co=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),ua.subVectors(this.max,Yr),tr.subVectors(e.a,Yr),nr.subVectors(e.b,Yr),ir.subVectors(e.c,Yr),Gi.subVectors(nr,tr),Wi.subVectors(ir,nr),ds.subVectors(tr,ir);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return!Hc(t,tr,nr,ir,ua)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,tr,nr,ir,ua))?!1:(ha.crossVectors(Gi,Wi),t=[ha.x,ha.y,ha.z],Hc(t,tr,nr,ir,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,ca=new ri,tr=new O,nr=new O,ir=new O,Gi=new O,Wi=new O,ds=new O,Yr=new O,ua=new O,ha=new O,fs=new O;function Hc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=i.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var tm=new ri,Zr=new O,Gc=new O,Pi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Gc)),this.expandByPoint(Zr.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new O,Wc=new O,da=new O,Xi=new O,Xc=new O,fa=new O,qc=new O,uo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wc.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=Xi.dot(this.direction),l=-Xi.dot(da),c=Xi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wc).addScaledVector(da,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){Xc.subVectors(t,e),fa.subVectors(i,e),qc.crossVectors(Xc,fa);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(fa.crossVectors(Xi,fa));if(l<0)return null;let c=a*this.direction.dot(Xc.cross(Xi));if(c<0||l+c>o)return null;let u=-a*Xi.dot(qc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),qi.crossVectors(i,Sn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),qi.crossVectors(i,Sn)),qi.normalize(),pa.crossVectors(Sn,qi),s[0]=qi.x,s[4]=pa.x,s[8]=Sn.x,s[1]=qi.y,s[5]=pa.y,s[9]=Sn.y,s[2]=qi.z,s[6]=pa.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],_=i[7],v=i[11],E=i[15],C=s[0],T=s[4],I=s[8],w=s[12],S=s[1],L=s[5],z=s[9],q=s[13],U=s[2],Z=s[6],V=s[10],H=s[14],Y=s[3],P=s[7],K=s[11],oe=s[15];return r[0]=o*C+a*S+l*U+c*Y,r[4]=o*T+a*L+l*Z+c*P,r[8]=o*I+a*z+l*V+c*K,r[12]=o*w+a*q+l*H+c*oe,r[1]=u*C+h*S+d*U+f*Y,r[5]=u*T+h*L+d*Z+f*P,r[9]=u*I+h*z+d*V+f*K,r[13]=u*w+h*q+d*H+f*oe,r[2]=m*C+x*S+g*U+p*Y,r[6]=m*T+x*L+g*Z+p*P,r[10]=m*I+x*z+g*V+p*K,r[14]=m*w+x*q+g*H+p*oe,r[3]=b*C+_*S+v*U+E*Y,r[7]=b*T+_*L+v*Z+E*P,r[11]=b*I+_*z+v*V+E*K,r[15]=b*w+_*q+v*H+E*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,_=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,E=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,C=t*b+i*_+s*v+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=b*T,e[1]=(x*d*r-h*g*r-x*s*f+i*g*f+h*s*p-i*d*p)*T,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*T,e[4]=_*T,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*T,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*T,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*T,e[8]=v*T,e[9]=(m*h*r-u*x*r-m*i*f+t*x*f+u*i*p-t*h*p)*T,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*T,e[12]=E*T,e[13]=(u*x*s-m*h*s+m*i*d-t*x*d-u*i*g+t*h*g)*T,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*T,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=l*c,_=l*u,v=l*h,E=i.x,C=i.y,T=i.z;return s[0]=(1-(x+p))*E,s[1]=(f+v)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+p))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(m+_)*T,s[9]=(g-b)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,u=1/o,h=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ao)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ao)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sr=new O,Gn=new st,nm=new O(0,0,0),im=new O(1,1,1),qi=new O,pa=new O,Sn=new O,_h=new st,bh=new Ln,mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sm=0,Mh=new O,rr=new Ln,Ti=new st,ma=new O,Jr=new O,rm=new O,om=new Ln,Sh=new O(1,0,0),wh=new O(0,1,0),Th=new O(0,0,1),Eh={type:"added"},am={type:"removed"},or={type:"childadded",child:null},Yc={type:"childremoved",child:null},At=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new mn,i=new Ln,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new je}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Jr,ma,this.up):Ti.lookAt(ma,Jr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ti),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new O(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new O,Ei=new O,Zc=new O,Ai=new O,ar=new O,lr=new O,Ah=new O,Jc=new O,$c=new O,Kc=new O,jc=new ft,Qc=new ft,e1=new ft,Ji=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),Ei.subVectors(i,t),Zc.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(Ei),l=Wn.dot(Zc),c=Ei.dot(Ei),u=Ei.dot(Zc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return jc.setScalar(0),Qc.setScalar(0),e1.setScalar(0),jc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,i),e1.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(e1,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),Ei.subVectors(e,t),Wn.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Wn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,i),lr.subVectors(r,i),Jc.subVectors(e,i);let l=ar.dot(Jc),c=lr.dot(Jc);if(l<=0&&c<=0)return t.copy(i);$c.subVectors(e,s);let u=ar.dot($c),h=lr.dot($c);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(ar,o);Kc.subVectors(e,r);let f=ar.dot(Kc),m=lr.dot(Kc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(lr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Ah.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Ah,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(ar,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function t1(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=k1(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=t1(o,r,e+1/3),this.g=t1(o,r,e),this.b=t1(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=L0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ot.workingToColorSpace(Kt.copy(this),e),Math.round(et(Kt.r*255,0,255))*65536+Math.round(et(Kt.g*255,0,255))*256+Math.round(et(Kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ft){ot.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ga);let i=no(Yi.h,ga.h,t),s=no(Yi.s,ga.s,t),r=no(Yi.l,ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Xe;Xe.NAMES=L0;var lm=0,oi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=ys,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ua&&(i.blendSrc=this.blendSrc),this.blendDst!==Na&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fo=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new O,xa=new Se,cm=0,Ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=p1,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==p1&&(e.usage=this.usage),e}};var po=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var mo=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},um=0,Pn=new st,n1=new At,cr=new O,wn=new ri,$r=new ri,zt=new O,xt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B1(e)?mo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return n1.lookAt(e),n1.updateMatrix(),this.applyMatrix4(n1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(wn.min,$r.min),wn.expandByPoint(zt),zt.addVectors(wn.max,$r.max),wn.expandByPoint(zt)):(wn.expandByPoint($r.min),wn.expandByPoint($r.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zt.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(e,c),zt.add(cr)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new O,l[I]=new O;let c=new O,u=new O,h=new O,d=new Se,f=new Se,m=new Se,x=new O,g=new O;function p(I,w,S){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),a[I].add(x),a[w].add(x),a[S].add(x),l[I].add(g),l[w].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){let S=b[I],L=S.start,z=S.count;for(let q=L,U=L+z;q<U;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let _=new O,v=new O,E=new O,C=new O;function T(I){E.fromBufferAttribute(s,I),C.copy(E);let w=a[I];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(C,w);let L=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,w=b.length;I<w;++I){let S=b[I],L=S.start,z=S.count;for(let q=L,U=L+z;q<U;q+=3)T(e.getX(q+0)),T(e.getX(q+1)),T(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new st,ps=new uo,ya=new Pi,Rh=new O,va=new O,_a=new O,ba=new O,i1=new O,Ma=new O,Ih=new O,Sa=new O,$e=class extends At{constructor(e=new xt,t=new fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(i1.fromBufferAttribute(h,e),o?Ma.addScaledVector(i1,u):Ma.addScaledVector(i1.sub(t),u))}t.add(Ma)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(ya.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ya,Rh)===null||ps.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,E=_;v<E;v+=3){let C=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=wa(this,p,e,i,c,u,h,C,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=wa(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,E=_;v<E;v+=3){let C=v,T=v+1,I=v+2;s=wa(this,p,e,i,c,u,h,C,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,v=g+2;s=wa(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hm(n,e,t,i,s,r,o,a){let l;if(e.side===Wt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:n}}function wa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,va),n.getVertexPosition(l,_a),n.getVertexPosition(c,ba);let u=hm(n,e,t,i,va,_a,ba,Ih);if(u){let h=new O;Ji.getBarycoord(Ih,va,_a,ba,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,l,c,h,new Se)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,l,c,h,new Se)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Ji.getNormal(va,_a,ba,d.normal),u.face=d,u.barycoord=h}return u}var Ct=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function m(x,g,p,b,_,v,E,C,T,I,w){let S=v/T,L=E/I,z=v/2,q=E/2,U=C/2,Z=T+1,V=I+1,H=0,Y=0,P=new O;for(let K=0;K<V;K++){let oe=K*L-q;for(let xe=0;xe<Z;xe++){let W=xe*S-z;P[x]=W*b,P[g]=oe*_,P[p]=U,c.push(P.x,P.y,P.z),P[x]=0,P[g]=0,P[p]=C>0?1:-1,u.push(P.x,P.y,P.z),h.push(xe/T),h.push(1-K/I),H+=1}}for(let K=0;K<I;K++)for(let oe=0;oe<T;oe++){let xe=d+oe+Z*K,W=d+oe+Z*(K+1),pe=d+(oe+1)+Z*(K+1),fe=d+(oe+1)+Z*K;l.push(xe,W,fe),l.push(W,pe,fe),Y+=6}a.addGroup(f,Y,w),f+=Y,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function dm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function z1(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var D0={clone:Ds,merge:en},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},go=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new O,Ph=new Se,Lh=new Se,Vt=class extends go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Lh),t.subVectors(Lh,Ph)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,hr=1,Va=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ur,hr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ur,hr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(ur,hr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(ur,hr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(ur,hr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ur,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xo=class extends an{constructor(e=[],t=Is,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Ui});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Gt),new Va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ss=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ji=class extends an{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,u=pn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new st,Dh=new st,Ta=[],Uh=new ri,gm=new st,Kr=new $e,jr=new Pi,yo=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),Uh.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),jr.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Dh.multiplyMatrices(i,dr),Kr.matrixWorld=Dh,Kr.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let l=Ta[o];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,Ml,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},s1=new O,xm=new O,ym=new je,si=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=s1.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(s1),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ym.getNormalMatrix(e),s=this.coplanarPoint(s1).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Pi,vm=new Se(.5,.5),Ea=new O,_r=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,p-m,E-b).normalize(),s[1].setComponents(c+o,f+u,p+m,E+b).normalize(),s[2].setComponents(c+a,f+h,p+x,E+_).normalize(),s[3].setComponents(c-a,f-h,p-x,E-_).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,E-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,E-v).normalize(),t===Xn)s[5].setComponents(c+l,f+d,p+g,E+v).normalize();else if(t===ao)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=vm.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ga=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new st,m1=new uo,Aa=new Pi,Ca=new O,vo=class extends At{constructor(e=new xt,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Nh.copy(s).invert(),m1.copy(e.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Ca.fromBufferAttribute(h,g),Fh(Ca,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ca.fromBufferAttribute(h,m),Fh(Ca,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(n,e,t,i,s,r,o){let a=m1.distanceSqToPoint(n);if(a<t){let l=new O;m1.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class extends an{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends an{constructor(e,t,i=ts,s,r,o,a=pn,l=pn,c,u=mr,h=1){if(u!==mr&&u!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_o=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ai=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=i/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function b(){let v=new O,E=new O,C=0,T=(t-e)/i;for(let I=0;I<=r;I++){let w=[],S=I/r,L=S*(t-e)+e;for(let z=0;z<=s;z++){let q=z/s,U=q*l+a,Z=Math.sin(U),V=Math.cos(U);E.x=L*Z,E.y=-S*i+g,E.z=L*V,h.push(E.x,E.y,E.z),v.set(Z,T,V).normalize(),d.push(v.x,v.y,v.z),f.push(q,1-S),w.push(m++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let S=x[w][I],L=x[w+1][I],z=x[w+1][I+1],q=x[w][I+1];(e>0||w!==0)&&(u.push(S,L,q),C+=3),(t>0||w!==r-1)&&(u.push(L,z,q),C+=3)}c.addGroup(p,C,0),p+=C}function _(v){let E=m,C=new Se,T=new O,I=0,w=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let L=m;for(let z=0;z<=s;z++){let U=z/s*l+a,Z=Math.cos(U),V=Math.sin(U);T.x=w*V,T.y=g*S,T.z=w*Z,h.push(T.x,T.y,T.z),d.push(0,S,0),C.x=Z*.5+.5,C.y=V*.5*S+.5,f.push(C.x,C.y),m++}for(let z=0;z<s;z++){let q=E+z,U=L+z;v===!0?u.push(U,U+1,q):u.push(U+1,U,q),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new st;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},br=class extends Tn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends br{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function V1(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ra=new O,r1=new V1,o1=new V1,a1=new V1,Dn=class extends Tn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),r1.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),o1.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),a1.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(r1.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),o1.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),a1.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(r1.calc(l),o1.calc(l),a1.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function _m(n,e){let t=1-n;return t*t*e}function bm(n,e){return 2*(1-n)*n*e}function Mm(n,e){return n*n*e}function io(n,e,t,i){return _m(n,e)+bm(n,t)+Mm(n,i)}function Sm(n,e){let t=1-n;return t*t*t*e}function wm(n,e){let t=1-n;return 3*t*t*n*e}function Tm(n,e){return 3*(1-n)*n*n*e}function Em(n,e){return n*n*n*e}function so(n,e,t,i,s){return Sm(n,e)+wm(n,t)+Tm(n,i)+Em(n,s)}var bo=class extends Tn{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Tn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y),so(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Tn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Tn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Tn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Tn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y),io(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Oh(a,l.x,c.x,u.x,h.x),Oh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Dn,CubicBezierCurve:bo,CubicBezierCurve3:Xa,EllipseCurve:br,LineCurve:Mo,LineCurve3:qa,QuadraticBezierCurve:So,QuadraticBezierCurve3:wo,SplineCurve:To}),Za=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ya[s.type]().fromJSON(s))}return this}},Ts=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Mo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new So(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new bo(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new To(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new br(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class extends Ts{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ts().fromJSON(s))}return this}};function Am(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=U0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Lm(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function U0(n,e,t,i,s){let r;if(s===Gm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=kh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=kh(o/i|0,n[o],n[o+1],r);return r&&Sr(r,r.next)&&(Co(r),r=r.next),r}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Co(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Eo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Om(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Rm(n,i,s,r):Cm(n)){e.push(l.i,n.i,c.i),Co(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Im(Es(n),e),Eo(n,e,t,i,s,r,2)):o===2&&Pm(n,e,t,i,s,r):Eo(Es(n),e,t,i,s,r,1);break}}}function Cm(n){let e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&eo(s,a,r,l,o,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=g1(f,m,e,t,i),b=g1(x,g,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&eo(a,u,l,h,c,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eo(a,u,l,h,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&eo(a,u,l,h,c,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eo(a,u,l,h,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Im(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Sr(i,s)&&F0(i,t,t.next,s)&&Ao(i,s)&&Ao(s,i)&&(e.push(i.i,t.i,s.i),Co(t),Co(t.next),t=n=s),t=t.next}while(t!==n);return Es(t)}function Pm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zm(o,a)){let l=O0(o,a);o=Es(o,o.next),l=Es(l,l.next),Eo(o,e,t,i,s,r,0),Eo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Lm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=U0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Bm(c))}s.sort(Dm);for(let r=0;r<s.length;r++)t=Um(s[r],t);return t}function Dm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Um(n,e){let t=Nm(n,e);if(!t)return e;let i=O0(t,n);return Es(i,i.next),Es(t,t.next)}function Nm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Sr(n,t))return t;do{if(Sr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&N0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Ao(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Fm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Fm(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function Om(n,e,t,i){let s=n;do s.z===0&&(s.z=g1(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function g1(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function N0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function eo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&N0(n,e,t,i,s,r,o,a)}function zm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vm(n,e)&&(Ao(n,e)&&Ao(e,n)&&Hm(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||Sr(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sr(n,e){return n.x===e.x&&n.y===e.y}function F0(n,e,t,i){let s=Pa(Mt(n,e,t)),r=Pa(Mt(n,e,i)),o=Pa(Mt(t,i,n)),a=Pa(Mt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ia(n,t,e)||r===0&&Ia(n,i,e)||o===0&&Ia(t,n,i)||a===0&&Ia(t,e,i))}function Ia(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pa(n){return n>0?1:n<0?-1:0}function Vm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&F0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ao(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function Hm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function O0(n,e){let t=x1(n.i,n.x,n.y),i=x1(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function kh(n,e,t,i){let s=x1(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function x1(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var y1=class{static triangulate(e,t,i=2){return Am(e,t,i)}},xs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bh(e),zh(i,e);let o=e.length;t.forEach(Bh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,zh(i,t[l]);let a=y1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ro=class n extends xt{constructor(e=new Mr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Wm,_,v=!1,E,C,T,I;p&&(_=p.getSpacedPoints(u),v=!0,d=!1,E=p.computeFrenetFrames(u,!1),C=new O,T=new O,I=new O),d||(g=0,f=0,m=0,x=0);let w=a.extractPoints(c),S=w.shape,L=w.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let N=0,B=L.length;N<B;N++){let k=L[N];xs.isClockWise(k)&&(L[N]=k.reverse())}}function q(N){let k=10000000000000001e-36,J=N[0];for(let ce=1;ce<=N.length;ce++){let ae=ce%N.length,le=N[ae],Ae=le.x-J.x,Ne=le.y-J.y,R=Ae*Ae+Ne*Ne,y=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(J.x),Math.abs(J.y)),D=k*y*y;if(R<=D){N.splice(ae,1),ce--;continue}J=le}}q(S),L.forEach(q);let U=L.length,Z=S;for(let N=0;N<U;N++){let B=L[N];S=S.concat(B)}function V(N,B,k){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(B,k)}let H=S.length;function Y(N,B,k){let J,ce,ae,le=N.x-B.x,Ae=N.y-B.y,Ne=k.x-N.x,R=k.y-N.y,y=le*le+Ae*Ae,D=le*R-Ae*Ne;if(Math.abs(D)>Number.EPSILON){let F=Math.sqrt(y),ne=Math.sqrt(Ne*Ne+R*R),te=B.x-Ae/F,se=B.y+le/F,he=k.x-R/ne,be=k.y+Ne/ne,Ce=((he-te)*R-(be-se)*Ne)/(le*R-Ae*Ne);J=te+le*Ce-N.x,ce=se+Ae*Ce-N.y;let ge=J*J+ce*ce;if(ge<=2)return new Se(J,ce);ae=Math.sqrt(ge/2)}else{let F=!1;le>Number.EPSILON?Ne>Number.EPSILON&&(F=!0):le<-Number.EPSILON?Ne<-Number.EPSILON&&(F=!0):Math.sign(Ae)===Math.sign(R)&&(F=!0),F?(J=-Ae,ce=le,ae=Math.sqrt(y)):(J=le,ce=Ae,ae=Math.sqrt(y/2))}return new Se(J/ae,ce/ae)}let P=[];for(let N=0,B=Z.length,k=B-1,J=N+1;N<B;N++,k++,J++)k===B&&(k=0),J===B&&(J=0),P[N]=Y(Z[N],Z[k],Z[J]);let K=[],oe,xe=P.concat();for(let N=0,B=U;N<B;N++){let k=L[N];oe=[];for(let J=0,ce=k.length,ae=ce-1,le=J+1;J<ce;J++,ae++,le++)ae===ce&&(ae=0),le===ce&&(le=0),oe[J]=Y(k[J],k[ae],k[le]);K.push(oe),xe=xe.concat(oe)}let W;if(g===0)W=xs.triangulateShape(Z,L);else{let N=[],B=[];for(let k=0;k<g;k++){let J=k/g,ce=f*Math.cos(J*Math.PI/2),ae=m*Math.sin(J*Math.PI/2)+x;for(let le=0,Ae=Z.length;le<Ae;le++){let Ne=V(Z[le],P[le],ae);me(Ne.x,Ne.y,-ce),J===0&&N.push(Ne)}for(let le=0,Ae=U;le<Ae;le++){let Ne=L[le];oe=K[le];let R=[];for(let y=0,D=Ne.length;y<D;y++){let F=V(Ne[y],oe[y],ae);me(F.x,F.y,-ce),J===0&&R.push(F)}J===0&&B.push(R)}}W=xs.triangulateShape(N,B)}let pe=W.length,fe=m+x;for(let N=0;N<H;N++){let B=d?V(S[N],xe[N],fe):S[N];v?(T.copy(E.normals[0]).multiplyScalar(B.x),C.copy(E.binormals[0]).multiplyScalar(B.y),I.copy(_[0]).add(T).add(C),me(I.x,I.y,I.z)):me(B.x,B.y,0)}for(let N=1;N<=u;N++)for(let B=0;B<H;B++){let k=d?V(S[B],xe[B],fe):S[B];v?(T.copy(E.normals[N]).multiplyScalar(k.x),C.copy(E.binormals[N]).multiplyScalar(k.y),I.copy(_[N]).add(T).add(C),me(I.x,I.y,I.z)):me(k.x,k.y,h/u*N)}for(let N=g-1;N>=0;N--){let B=N/g,k=f*Math.cos(B*Math.PI/2),J=m*Math.sin(B*Math.PI/2)+x;for(let ce=0,ae=Z.length;ce<ae;ce++){let le=V(Z[ce],P[ce],J);me(le.x,le.y,h+k)}for(let ce=0,ae=L.length;ce<ae;ce++){let le=L[ce];oe=K[ce];for(let Ae=0,Ne=le.length;Ae<Ne;Ae++){let R=V(le[Ae],oe[Ae],J);v?me(R.x,R.y+_[u-1].y,_[u-1].x+k):me(R.x,R.y,h+k)}}}X(),ee();function X(){let N=s.length/3;if(d){let B=0,k=H*B;for(let J=0;J<pe;J++){let ce=W[J];ye(ce[2]+k,ce[1]+k,ce[0]+k)}B=u+g*2,k=H*B;for(let J=0;J<pe;J++){let ce=W[J];ye(ce[0]+k,ce[1]+k,ce[2]+k)}}else{for(let B=0;B<pe;B++){let k=W[B];ye(k[2],k[1],k[0])}for(let B=0;B<pe;B++){let k=W[B];ye(k[0]+H*u,k[1]+H*u,k[2]+H*u)}}i.addGroup(N,s.length/3-N,0)}function ee(){let N=s.length/3,B=0;ue(Z,B),B+=Z.length;for(let k=0,J=L.length;k<J;k++){let ce=L[k];ue(ce,B),B+=ce.length}i.addGroup(N,s.length/3-N,1)}function ue(N,B){let k=N.length;for(;--k>=0;){let J=k,ce=k-1;ce<0&&(ce=N.length-1);for(let ae=0,le=u+g*2;ae<le;ae++){let Ae=H*ae,Ne=H*(ae+1),R=B+J+Ae,y=B+ce+Ae,D=B+ce+Ne,F=B+J+Ne;Ie(R,y,D,F)}}}function me(N,B,k){l.push(N),l.push(B),l.push(k)}function ye(N,B,k){Ge(N),Ge(B),Ge(k);let J=s.length/3,ce=b.generateTopUV(i,s,J-3,J-2,J-1);M(ce[0]),M(ce[1]),M(ce[2])}function Ie(N,B,k,J){Ge(N),Ge(B),Ge(J),Ge(B),Ge(k),Ge(J);let ce=s.length/3,ae=b.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);M(ae[0]),M(ae[1]),M(ae[3]),M(ae[1]),M(ae[2]),M(ae[3])}function Ge(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function M(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Xm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ya[s.type]().fromJSON(s)),new n(i,e.options)}},Wm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-h),new Se(d,1-m),new Se(x,1-p)]:[new Se(a,1-l),new Se(u,1-h),new Se(f,1-m),new Se(g,1-p)]}};function Xm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yn=class n extends xt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new Se,f=new O,m=new O,x=new O,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let _=i+b*u*s,v=Math.sin(_),E=Math.cos(_);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*v,h.y=e[C].y,h.z=e[C].x*E,o.push(h.x,h.y,h.z),d.x=b/t,d.y=C/(e.length-1),a.push(d.x,d.y);let T=l[3*C+0]*v,I=l[3*C+1],w=l[3*C+0]*E;c.push(T,I,w)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,E=v,C=v+e.length,T=v+e.length+1,I=v+1;r.push(E,C,I),r.push(T,I,C)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*d-o;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,v=b+c*(p+1),E=b+1+c*(p+1),C=b+1+c*p;f.push(_,v,C),f.push(v,E,C)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var As=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],_=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let C=E/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-_),b.push(c++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=u[p][b+1],v=u[p][b],E=u[p+1][b],C=u[p+1][b+1];(p!==0||o>0)&&f.push(_,v,C),(p!==i-1||l<Math.PI)&&f.push(v,E,C)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Io=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new O,h=new O,d=new O;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zn=class n extends xt{constructor(e=new wo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Se,u=new O,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),p()}function g(_){u=e.getPointAt(_/t,u);let v=o.normals[_],E=o.binormals[_];for(let C=0;C<=s;C++){let T=C/s*Math.PI*2,I=Math.sin(T),w=-Math.cos(T);l.x=w*v.x+I*E.x,l.y=w*v.y+I*E.y,l.z=w*v.z+I*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let E=(s+1)*(_-1)+(v-1),C=(s+1)*_+(v-1),T=(s+1)*_+v,I=(s+1)*(_-1)+v;m.push(E,C,I),m.push(C,T,I)}}function b(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ut=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wr=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Po=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:u1,endingEnd:u1}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case h1:r=e,a=2*t-i;break;case d1:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case h1:o=e,l=2*i-t;break;case d1:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+b*o[c+E]+_*o[l+E]+v*o[h+E];return r}},ja=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Qa=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Oa;var Qi=class extends En{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ro;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var nl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends En{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends En{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ro;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends En{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},k0=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Do=class extends Rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},l1=new st,Vh=new O,Hh=new O,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),l1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l1,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(l1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},v1=class extends Uo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Tr=class extends Rs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new v1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gh=new st,Qr=new O,c1=new O,_1=class extends Uo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qr),c1.copy(i.position),c1.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(c1),i.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Gh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,i.coordinateSystem,i.reversedDepth)}},Qt=class extends Rs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Li=class extends go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},b1=class extends Uo{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new b1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ol=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var H1="\\[\\]\\.:\\/",Ym=new RegExp("["+H1+"]","g"),G1="[^"+H1+"]",Zm="[^"+H1.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",G1),$m=/(WCOD+)?/.source.replace("WCOD",Zm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G1),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G1),Qm=new RegExp("^"+Jm+$m+Km+jm+"$"),e2=["material","materials","bones","map"],M1=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=M1;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y4=new Float32Array(1);function W1(n,e,t,i){let s=t2(i);switch(t){case L1:return n*e;case Ml:return n*e/s.components*s.byteLength;case Sl:return n*e/s.components*s.byteLength;case U1:return n*e*2/s.components*s.byteLength;case wl:return n*e*2/s.components*s.byteLength;case D1:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case Tl:return n*e*4/s.components*s.byteLength;case ko:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:case Rl:return Math.max(n,16)*Math.max(e,8)/4;case El:case Cl:return Math.max(n,8)*Math.max(e,8)/2;case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $l:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t2(n){switch(n){case An:case C1:return{byteLength:1,components:1};case Er:case R1:case ns:return{byteLength:2,components:1};case _l:case bl:return{byteLength:2,components:4};case ts:case vl:case Jn:return{byteLength:4,components:1};case I1:case P1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l2(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u2=`#ifdef USE_ALPHAHASH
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
#endif`,h2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m2=`#ifdef USE_AOMAP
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
#endif`,g2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M2=`#ifdef USE_IRIDESCENCE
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
#endif`,S2=`#ifdef USE_BUMPMAP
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
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L2=`#define PI 3.141592653589793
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
} // validated`,D2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,N2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B2="gl_FragColor = linearToOutputTexel( gl_FragColor );",z2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V2=`#ifdef USE_ENVMAP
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
#endif`,H2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$2=`#ifdef USE_GRADIENTMAP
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
}`,K2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e5=`uniform bool receiveShadow;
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
#endif`,t5=`#ifdef USE_ENVMAP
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
#endif`,n5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o5=`PhysicalMaterial material;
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
#endif`,a5=`struct PhysicalMaterial {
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
}`,l5=`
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
#endif`,c5=`#if defined( RE_IndirectDiffuse )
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
#endif`,u5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y5=`#if defined( USE_POINTS_UV )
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
#endif`,v5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w5=`#ifdef USE_MORPHTARGETS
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
#endif`,T5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P5=`#ifdef USE_NORMALMAP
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
#endif`,L5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y5=`float getShadowMask() {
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
}`,Z5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J5=`#ifdef USE_SKINNING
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
#endif`,$5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K5=`#ifdef USE_SKINNING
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
#endif`,j5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n3=`#ifdef USE_TRANSMISSION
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
#endif`,i3=`#ifdef USE_TRANSMISSION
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
#endif`,s3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c3=`uniform sampler2D t2D;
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
}`,u3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p3=`#include <common>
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
}`,m3=`#if DEPTH_PACKING == 3200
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
}`,g3=`#define DISTANCE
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
}`,x3=`#define DISTANCE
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`uniform float scale;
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
}`,b3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,S3=`uniform vec3 diffuse;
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
}`,w3=`#define LAMBERT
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
}`,T3=`#define LAMBERT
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
}`,E3=`#define MATCAP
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
}`,A3=`#define MATCAP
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
}`,C3=`#define NORMAL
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
}`,R3=`#define NORMAL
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
}`,I3=`#define PHONG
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
}`,P3=`#define PHONG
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
}`,L3=`#define STANDARD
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
}`,D3=`#define STANDARD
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
}`,U3=`#define TOON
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
}`,N3=`#define TOON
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
}`,F3=`uniform float size;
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
}`,O3=`uniform vec3 diffuse;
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
}`,k3=`#include <common>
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
}`,B3=`uniform vec3 color;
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
}`,z3=`uniform float rotation;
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
}`,V3=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:c2,alphahash_pars_fragment:u2,alphamap_fragment:h2,alphamap_pars_fragment:d2,alphatest_fragment:f2,alphatest_pars_fragment:p2,aomap_fragment:m2,aomap_pars_fragment:g2,batching_pars_vertex:x2,batching_vertex:y2,begin_vertex:v2,beginnormal_vertex:_2,bsdfs:b2,iridescence_fragment:M2,bumpmap_pars_fragment:S2,clipping_planes_fragment:w2,clipping_planes_pars_fragment:T2,clipping_planes_pars_vertex:E2,clipping_planes_vertex:A2,color_fragment:C2,color_pars_fragment:R2,color_pars_vertex:I2,color_vertex:P2,common:L2,cube_uv_reflection_fragment:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:N2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:k2,colorspace_fragment:B2,colorspace_pars_fragment:z2,envmap_fragment:V2,envmap_common_pars_fragment:H2,envmap_pars_fragment:G2,envmap_pars_vertex:W2,envmap_physical_pars_fragment:t5,envmap_vertex:X2,fog_vertex:q2,fog_pars_vertex:Y2,fog_fragment:Z2,fog_pars_fragment:J2,gradientmap_pars_fragment:$2,lightmap_pars_fragment:K2,lights_lambert_fragment:j2,lights_lambert_pars_fragment:Q2,lights_pars_begin:e5,lights_toon_fragment:n5,lights_toon_pars_fragment:i5,lights_phong_fragment:s5,lights_phong_pars_fragment:r5,lights_physical_fragment:o5,lights_physical_pars_fragment:a5,lights_fragment_begin:l5,lights_fragment_maps:c5,lights_fragment_end:u5,logdepthbuf_fragment:h5,logdepthbuf_pars_fragment:d5,logdepthbuf_pars_vertex:f5,logdepthbuf_vertex:p5,map_fragment:m5,map_pars_fragment:g5,map_particle_fragment:x5,map_particle_pars_fragment:y5,metalnessmap_fragment:v5,metalnessmap_pars_fragment:_5,morphinstance_vertex:b5,morphcolor_vertex:M5,morphnormal_vertex:S5,morphtarget_pars_vertex:w5,morphtarget_vertex:T5,normal_fragment_begin:E5,normal_fragment_maps:A5,normal_pars_fragment:C5,normal_pars_vertex:R5,normal_vertex:I5,normalmap_pars_fragment:P5,clearcoat_normal_fragment_begin:L5,clearcoat_normal_fragment_maps:D5,clearcoat_pars_fragment:U5,iridescence_pars_fragment:N5,opaque_fragment:F5,packing:O5,premultiplied_alpha_fragment:k5,project_vertex:B5,dithering_fragment:z5,dithering_pars_fragment:V5,roughnessmap_fragment:H5,roughnessmap_pars_fragment:G5,shadowmap_pars_fragment:W5,shadowmap_pars_vertex:X5,shadowmap_vertex:q5,shadowmask_pars_fragment:Y5,skinbase_vertex:Z5,skinning_pars_vertex:J5,skinning_vertex:$5,skinnormal_vertex:K5,specularmap_fragment:j5,specularmap_pars_fragment:Q5,tonemapping_fragment:e3,tonemapping_pars_fragment:t3,transmission_fragment:n3,transmission_pars_fragment:i3,uv_pars_fragment:s3,uv_pars_vertex:r3,uv_vertex:o3,worldpos_vertex:a3,background_vert:l3,background_frag:c3,backgroundCube_vert:u3,backgroundCube_frag:h3,cube_vert:d3,cube_frag:f3,depth_vert:p3,depth_frag:m3,distanceRGBA_vert:g3,distanceRGBA_frag:x3,equirect_vert:y3,equirect_frag:v3,linedashed_vert:_3,linedashed_frag:b3,meshbasic_vert:M3,meshbasic_frag:S3,meshlambert_vert:w3,meshlambert_frag:T3,meshmatcap_vert:E3,meshmatcap_frag:A3,meshnormal_vert:C3,meshnormal_frag:R3,meshphong_vert:I3,meshphong_frag:P3,meshphysical_vert:L3,meshphysical_frag:D3,meshtoon_vert:U3,meshtoon_frag:N3,points_vert:F3,points_frag:O3,shadow_vert:k3,shadow_frag:B3,sprite_vert:z3,sprite_frag:V3},De={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},hi={basic:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([De.points,De.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([De.common,De.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([De.sprite,De.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:en([De.common,De.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:en([De.lights,De.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};hi.physical={uniforms:en([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var tc={r:0,b:0,g:0},Us=new mn,H3=new st;function G3(n,e,t,i,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,E=m(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let E=m(v);E&&(E.isCubeTexture||E.mapping===Fo)?(u===void 0&&(u=new $e(new Ct(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ds(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(v.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(H3.makeRotationFromEuler(Us)),u.material.toneMapped=ot.getTransfer(E.colorSpace)!==pt,(h!==E||d!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new $e(new It(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ds(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(E.colorSpace)!==pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(tc,z1(n)),i.buffers.color.setClear(tc.r,tc.g,tc.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:b}}function W3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,L,z,q,U){let Z=!1,V=h(q,z,L);r!==V&&(r=V,c(r.object)),Z=f(S,q,z,U),Z&&m(S,q,z,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(S,L,z,q),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,z){let q=z.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let Z=U[L.id];Z===void 0&&(Z={},U[L.id]=Z);let V=Z[q];return V===void 0&&(V=d(l()),Z[q]=V),V}function d(S){let L=[],z=[],q=[];for(let U=0;U<t;U++)L[U]=0,z[U]=0,q[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:q,object:S,attributes:{},index:null}}function f(S,L,z,q){let U=r.attributes,Z=L.attributes,V=0,H=z.getAttributes();for(let Y in H)if(H[Y].location>=0){let K=U[Y],oe=Z[Y];if(oe===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function m(S,L,z,q){let U={},Z=L.attributes,V=0,H=z.getAttributes();for(let Y in H)if(H[Y].location>=0){let K=Z[Y];K===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),U[Y]=oe,V++}r.attributes=U,r.attributesNum=V,r.index=q}function x(){let S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){let z=r.newAttributes,q=r.enabledAttributes,U=r.attributeDivisors;z[S]=1,q[S]===0&&(n.enableVertexAttribArray(S),q[S]=1),U[S]!==L&&(n.vertexAttribDivisor(S,L),U[S]=L)}function b(){let S=r.newAttributes,L=r.enabledAttributes;for(let z=0,q=L.length;z<q;z++)L[z]!==S[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function _(S,L,z,q,U,Z,V){V===!0?n.vertexAttribIPointer(S,L,z,U,Z):n.vertexAttribPointer(S,L,z,q,U,Z)}function v(S,L,z,q){x();let U=q.attributes,Z=z.getAttributes(),V=L.defaultAttributeValues;for(let H in Z){let Y=Z[H];if(Y.location>=0){let P=U[H];if(P===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),P!==void 0){let K=P.normalized,oe=P.itemSize,xe=e.get(P);if(xe===void 0)continue;let W=xe.buffer,pe=xe.type,fe=xe.bytesPerElement,X=pe===n.INT||pe===n.UNSIGNED_INT||P.gpuType===vl;if(P.isInterleavedBufferAttribute){let ee=P.data,ue=ee.stride,me=P.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<Y.locationSize;ye++)p(Y.location+ye,ee.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<Y.locationSize;ye++)g(Y.location+ye);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ye=0;ye<Y.locationSize;ye++)_(Y.location+ye,oe/Y.locationSize,pe,K,ue*fe,(me+oe/Y.locationSize*ye)*fe,X)}else{if(P.isInstancedBufferAttribute){for(let ee=0;ee<Y.locationSize;ee++)p(Y.location+ee,P.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ee=0;ee<Y.locationSize;ee++)g(Y.location+ee);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ee=0;ee<Y.locationSize;ee++)_(Y.location+ee,oe/Y.locationSize,pe,K,oe*fe,oe/Y.locationSize*ee*fe,X)}}else if(V!==void 0){let K=V[H];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(Y.location,K);break;case 3:n.vertexAttrib3fv(Y.location,K);break;case 4:n.vertexAttrib4fv(Y.location,K);break;default:n.vertexAttrib1fv(Y.location,K)}}}}b()}function E(){I();for(let S in i){let L=i[S];for(let z in L){let q=L[z];for(let U in q)u(q[U].object),delete q[U];delete L[z]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let z in L){let q=L[z];for(let U in q)u(q[U].object),delete q[U];delete L[z]}delete i[S.id]}function T(S){for(let L in i){let z=i[L];if(z[S.id]===void 0)continue;let q=z[S.id];for(let U in q)u(q[U].object),delete q[U];delete z[S.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function X3(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function q3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Un&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==An&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:C}}function Y3(n){let e=this,t=null,i=0,s=!1,r=!1,o=new si,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,_=b*4,v=p.clippingState||null;l.value=v,v=u(m,d,_,f);for(let E=0;E!==_;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Z3(n){let e=new WeakMap;function t(o,a){return a===gl?o.mapping=Is:a===xl&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===xl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ha(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Pr=4,B0=[.125,.215,.35,.446,.526,.582],Os=20,X1=new Li,z0=new Xe,q1=null,Y1=0,Z1=0,J1=!1,Fs=(1+Math.sqrt(5))/2,Ir=1/Fs,V0=[new O(-Fs,Ir,0),new O(Fs,Ir,0),new O(-Ir,0,Fs),new O(Ir,0,Fs),new O(0,Fs,-Ir),new O(0,Fs,Ir),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],J3=new O,Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=J3}=r;q1=this._renderer.getRenderTarget(),Y1=this._renderer.getActiveCubeFace(),Z1=this._renderer.getActiveMipmapLevel(),J1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(q1,Y1,Z1),this._renderer.xr.enabled=J1,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),q1=this._renderer.getRenderTarget(),Y1=this._renderer.getActiveCubeFace(),Z1=this._renderer.getActiveMipmapLevel(),J1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:ns,format:Un,colorSpace:bs,depthBuffer:!1},s=H0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$3(r)),this._blurMaterial=K3(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,X1)}_sceneToCubeUV(e,t,i,s,r){let l=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(z0),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new fo({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new $e(new Ct,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(z0),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let E=this._cubeSize;nc(s,v*E,_>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,X1)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=V0[(s-r-1)%V0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $e(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Os-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let p=[],b=0;for(let T=0;T<Os;++T){let I=T/x,w=Math.exp(-I*I/2);p.push(w),T===0?b+=w:T<g&&(b+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let v=this._sizeLods[s],E=3*v*(s>_-Pr?s-_+Pr:0),C=4*(this._cubeSize-v);nc(t,E,C,3*v,2*v),l.setRenderTarget(t),l.render(h,X1)}};function $3(n){let e=[],t=[],i=[],s=n,r=n-Pr+1+B0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Pr?l=B0[o-n+Pr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let C=0;C<f;C++){let T=C%3*2/3-1,I=C>2?0:-1,w=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];b.set(w,x*m*C),_.set(d,g*m*C);let S=[C,C,C,C,C,C];v.set(S,p*m*C)}let E=new xt;E.setAttribute("position",new Ht(b,x)),E.setAttribute("uv",new Ht(_,g)),E.setAttribute("faceIndex",new Ht(v,p)),e.push(E),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function H0(n,e,t){let i=new ln(n,e,t);return i.texture.mapping=Fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function K3(n,e,t){let i=new Float32Array(Os),s=new O(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function G0(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function W0(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function j3(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===gl||l===xl,u=l===Is||l===Ps;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Dr(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Dr(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Q3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function eg(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,v=b.length;_<v;_+=3){let E=b[_+0],C=b[_+1],T=b[_+2];d.push(E,C,C,T,T,E)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let E=_+0,C=_+1,T=_+2;d.push(E,C,C,T,T,E)}}else return;let g=new(B1(d)?mo:po)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function tg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ng(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ig(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*E*4*h),T=new co(C,v,E,h);T.type=Jn,T.needsUpdate=!0;let I=_*4;for(let S=0;S<h;S++){let L=g[S],z=p[S],q=b[S],U=v*E*4*S;for(let Z=0;Z<L.count;Z++){let V=Z*I;f===!0&&(s.fromBufferAttribute(L,Z),C[U+V+0]=s.x,C[U+V+1]=s.y,C[U+V+2]=s.z,C[U+V+3]=0),m===!0&&(s.fromBufferAttribute(z,Z),C[U+V+4]=s.x,C[U+V+5]=s.y,C[U+V+6]=s.z,C[U+V+7]=0),x===!0&&(s.fromBufferAttribute(q,Z),C[U+V+8]=s.x,C[U+V+9]=s.y,C[U+V+10]=s.z,C[U+V+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Se(v,E)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function sg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cd=new an,X0=new ws(1,1),ud=new co,hd=new za,dd=new xo,q0=[],Y0=[],Z0=new Float32Array(16),J0=new Float32Array(9),$0=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rc(n,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;$0.set(i),n.uniformMatrix2fv(this.addr,!1,$0),kt(t,i)}}function ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;J0.set(i),n.uniformMatrix3fv(this.addr,!1,J0),kt(t,i)}}function hg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;Z0.set(i),n.uniformMatrix4fv(this.addr,!1,Z0),kt(t,i)}}function dg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function gg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function _g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(X0.compareFunction=N1,r=X0):r=cd,t.setTexture2D(e||r,s)}function bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hd,s)}function Mg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dd,s)}function Sg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ud,s)}function wg(n){switch(n){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return ug;case 35676:return hg;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return yg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(n,e){n.uniform1fv(this.addr,e)}function Eg(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Ag(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Cg(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Rg(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ig(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pg(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lg(n,e){n.uniform1iv(this.addr,e)}function Dg(n,e){n.uniform2iv(this.addr,e)}function Ug(n,e){n.uniform3iv(this.addr,e)}function Ng(n,e){n.uniform4iv(this.addr,e)}function Fg(n,e){n.uniform1uiv(this.addr,e)}function Og(n,e){n.uniform2uiv(this.addr,e)}function kg(n,e){n.uniform3uiv(this.addr,e)}function Bg(n,e){n.uniform4uiv(this.addr,e)}function zg(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cd,r[o])}function Vg(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hd,r[o])}function Hg(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dd,r[o])}function Gg(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ud,r[o])}function Wg(n){switch(n){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return kg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var K1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}},j1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wg(t.type)}},Q1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},$1=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function Xg(n,e,t){let i=n.name,s=i.length;for($1.lastIndex=0;;){let r=$1.exec(i),o=$1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){K0(t,c===void 0?new K1(a,n,e):new j1(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Q1(a),K0(t,h)),t=h}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function j0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var qg=37297,Yg=0;function Zg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Q0=new je;function Jg(n){ot._getMatrix(Q0,ot.workingColorSpace,n);let e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case oo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ed(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zg(n.getShaderSource(e),a)}else return r}function $g(n,e){let t=Jg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kg(n,e){let t;switch(e){case d0:t="Linear";break;case f0:t="Reinhard";break;case p0:t="Cineon";break;case m0:t="ACESFilmic";break;case x0:t="AgX";break;case y0:t="Neutral";break;case g0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new O;function jg(){ot.getLuminanceCoefficients(ic);let n=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function e6(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function t6(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ho(n){return n!==""}function td(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n6=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(n){return n.replace(n6,s6)}var i6=new Map;function s6(n,e){let t=tt[e];if(t===void 0){let i=i6.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var r6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(n){return n.replace(r6,o6)}function o6(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function a6(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===w1?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===al?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function l6(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c6(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function u6(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ml:e="ENVMAP_BLENDING_MULTIPLY";break;case u0:e="ENVMAP_BLENDING_MIX";break;case h0:e="ENVMAP_BLENDING_ADD";break}return e}function h6(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d6(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=a6(t),c=l6(t),u=c6(t),h=u6(t),d=h6(t),f=Qg(t),m=e6(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(g=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=eu(o),o=td(o,t),o=nd(o,t),a=eu(a),a=td(a,t),a=nd(a,t),o=id(o),a=id(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===O1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===O1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,v=b+p+a,E=j0(s,s.VERTEX_SHADER,_),C=j0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(C)||"",Z=z.trim(),V=q.trim(),H=U.trim(),Y=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,C);else{let K=ed(s,E,"vertex"),oe=ed(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+K+`
`+oe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(V===""||H==="")&&(P=!1);P&&(L.diagnostics={runnable:Y,programLog:Z,vertexShader:{log:V,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(E),s.deleteShader(C),I=new Lr(s,x),w=t6(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,qg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var f6=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nu(e),t.set(e,i)),i}},nu=class{constructor(e){this.id=f6++,this.code=e,this.usedTimes=0}};function p6(n,e,t,i,s,r,o){let a=new ho,l=new tu,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,L,z,q){let U=z.fog,Z=q.geometry,V=w.isMeshStandardMaterial?z.environment:null,H=(w.isMeshStandardMaterial?t:e).get(w.envMap||V),Y=H&&H.mapping===Fo?H.image.height:null,P=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let K=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oe=K!==void 0?K.length:0,xe=0;Z.morphAttributes.position!==void 0&&(xe=1),Z.morphAttributes.normal!==void 0&&(xe=2),Z.morphAttributes.color!==void 0&&(xe=3);let W,pe,fe,X;if(P){let lt=hi[P];W=lt.vertexShader,pe=lt.fragmentShader}else W=w.vertexShader,pe=w.fragmentShader,l.update(w),fe=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let ee=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),me=q.isInstancedMesh===!0,ye=q.isBatchedMesh===!0,Ie=!!w.map,Ge=!!w.matcap,M=!!H,N=!!w.aoMap,B=!!w.lightMap,k=!!w.bumpMap,J=!!w.normalMap,ce=!!w.displacementMap,ae=!!w.emissiveMap,le=!!w.metalnessMap,Ae=!!w.roughnessMap,Ne=w.anisotropy>0,R=w.clearcoat>0,y=w.dispersion>0,D=w.iridescence>0,F=w.sheen>0,ne=w.transmission>0,te=Ne&&!!w.anisotropyMap,se=R&&!!w.clearcoatMap,he=R&&!!w.clearcoatNormalMap,be=R&&!!w.clearcoatRoughnessMap,Ce=D&&!!w.iridescenceMap,ge=D&&!!w.iridescenceThicknessMap,Re=F&&!!w.sheenColorMap,Le=F&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,Ee=!!w.specularColorMap,Ye=!!w.specularIntensityMap,G=ne&&!!w.transmissionMap,Me=ne&&!!w.thicknessMap,Te=!!w.gradientMap,Pe=!!w.alphaMap,_e=w.alphaTest>0,de=!!w.alphaHash,ke=!!w.extensions,qe=Ni;w.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(qe=n.toneMapping);let ht={shaderID:P,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:pe,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ye,batchingColor:ye&&q._colorsTexture!==null,instancing:me,instancingColor:me&&q.instanceColor!==null,instancingMorph:me&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bs,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:Ge,envMap:M,envMapMode:M&&H.mapping,envMapCubeUVHeight:Y,aoMap:N,lightMap:B,bumpMap:k,normalMap:J,displacementMap:d&&ce,emissiveMap:ae,normalMapObjectSpace:J&&w.normalMapType===M0,normalMapTangentSpace:J&&w.normalMapType===ec,metalnessMap:le,roughnessMap:Ae,anisotropy:Ne,anisotropyMap:te,clearcoat:R,clearcoatMap:se,clearcoatNormalMap:he,clearcoatRoughnessMap:be,dispersion:y,iridescence:D,iridescenceMap:Ce,iridescenceThicknessMap:ge,sheen:F,sheenColorMap:Re,sheenRoughnessMap:Le,specularMap:Oe,specularColorMap:Ee,specularIntensityMap:Ye,transmission:ne,transmissionMap:G,thicknessMap:Me,gradientMap:Te,opaque:w.transparent===!1&&w.blending===ys&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:_e,alphaHash:de,combine:w.combine,mapUv:Ie&&x(w.map.channel),aoMapUv:N&&x(w.aoMap.channel),lightMapUv:B&&x(w.lightMap.channel),bumpMapUv:k&&x(w.bumpMap.channel),normalMapUv:J&&x(w.normalMap.channel),displacementMapUv:ce&&x(w.displacementMap.channel),emissiveMapUv:ae&&x(w.emissiveMap.channel),metalnessMapUv:le&&x(w.metalnessMap.channel),roughnessMapUv:Ae&&x(w.roughnessMap.channel),anisotropyMapUv:te&&x(w.anisotropyMap.channel),clearcoatMapUv:se&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(w.sheenRoughnessMap.channel),specularMapUv:Oe&&x(w.specularMap.channel),specularColorMapUv:Ee&&x(w.specularColorMap.channel),specularIntensityMapUv:Ye&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:Me&&x(w.thicknessMap.channel),alphaMapUv:Pe&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(J||Ne),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(Ie||Pe),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:q.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ci,flipSided:w.side===Wt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(b(S,w),_(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function b(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let S=m[w.type],L;if(S){let z=hi[S];L=D0.clone(z.uniforms)}else L=w.uniforms;return L}function E(w,S){let L;for(let z=0,q=u.length;z<q;z++){let U=u[z];if(U.cacheKey===S){L=U,++L.usedTimes;break}}return L===void 0&&(L=new d6(n,S,w,r),u.push(L)),L}function C(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function T(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:C,releaseShaderCache:T,programs:u,dispose:I}}function m6(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function g6(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function od(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||g6),i.length>1&&i.sort(d||rd),s.length>1&&s.sort(d||rd)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function x6(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new od,n.set(i,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function y6(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function v6(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _6=0;function b6(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M6(n){let e=new y6,t=v6(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new st,o=new st;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,_=0,v=0,E=0,C=0,T=0;c.sort(b6);for(let w=0,S=c.length;w<S;w++){let L=c[w],z=L.color,q=L.intensity,U=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*q,h+=z.g*q,d+=z.b*q;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],q);T++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=L.shadow.matrix,b++}i.directional[f]=V,f++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(z).multiplyScalar(q),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;let H=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,H.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[x]=H.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=Z,v++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(z).multiplyScalar(q),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let H=L.shadow,Y=t.get(L);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=L.shadow.matrix,_++}i.point[m]=V,m++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(q),V.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=T,i.version=_6++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function ad(n){let e=new M6(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function S6(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ad(n),e.set(s,[a])):r>=o.length?(a=new ad(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var w6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T6=`uniform sampler2D shadow_pass;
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
}`;function E6(n,e,t){let i=new _r,s=new Se,r=new Se,o=new ft,a=new Ja({depthPacking:b0}),l=new $a,c={},u=t.maxTextureSize,h={[Ri]:Wt,[Wt]:Ri,[ci]:ci},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:w6,fragmentShader:T6}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w1;let p=this.type;this.render=function(C,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=p!==li&&this.type===li,U=p===li&&this.type!==li;for(let Z=0,V=C.length;Z<V;Z++){let H=C[Z],Y=H.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let P=Y.getFrameExtents();if(s.multiply(P),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,Y.mapSize.y=r.y)),Y.map===null||q===!0||U===!0){let oe=this.type!==li?{minFilter:pn,magFilter:pn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ln(s.x,s.y,oe),Y.map.texture.name=H.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let K=Y.getViewportCount();for(let oe=0;oe<K;oe++){let xe=Y.getViewport(oe);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),z.viewport(o),Y.updateMatrices(H,oe),i=Y.getFrustum(),v(T,I,Y.camera,H,this.type)}Y.isPointLightShadow!==!0&&this.type===li&&b(Y,I),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,S,L)};function b(C,T){let I=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,I,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,I,f,x,null)}function _(C,T,I,w){let S=null,L=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let z=S.uuid,q=T.uuid,U=c[z];U===void 0&&(U={},c[z]=U);let Z=U[q];Z===void 0&&(Z=S.clone(),U[q]=Z,T.addEventListener("dispose",E)),S=Z}if(S.visible=T.visible,S.wireframe=T.wireframe,w===li?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=I}return S}function v(C,T,I,w,S){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===li)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let q=e.update(C),U=C.material;if(Array.isArray(U)){let Z=q.groups;for(let V=0,H=Z.length;V<H;V++){let Y=Z[V],P=U[Y.materialIndex];if(P&&P.visible){let K=_(C,P,w,S);C.onBeforeShadow(n,C,T,I,q,K,Y),n.renderBufferDirect(I,null,q,K,C,Y),C.onAfterShadow(n,C,T,I,q,K,Y)}}}else if(U.visible){let Z=_(C,U,w,S);C.onBeforeShadow(n,C,T,I,q,Z,null),n.renderBufferDirect(I,null,q,Z,C,null),C.onAfterShadow(n,C,T,I,q,Z,null)}}let z=C.children;for(let q=0,U=z.length;q<U;q++)v(z[q],T,I,w,S)}function E(C){C.target.removeEventListener("dispose",E);for(let I in c){let w=c[I],S=C.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var A6={[ll]:cl,[ul]:fl,[hl]:pl,[vs]:dl,[cl]:ll,[fl]:ul,[pl]:hl,[dl]:vs};function C6(n,e){function t(){let G=!1,Me=new ft,Te=null,Pe=new ft(0,0,0,0);return{setMask:function(_e){Te!==_e&&!G&&(n.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){G=_e},setClear:function(_e,de,ke,qe,ht){ht===!0&&(_e*=qe,de*=qe,ke*=qe),Me.set(_e,de,ke,qe),Pe.equals(Me)===!1&&(n.clearColor(_e,de,ke,qe),Pe.copy(Me))},reset:function(){G=!1,Te=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,Me=!1,Te=null,Pe=null,_e=null;return{setReversed:function(de){if(Me!==de){let ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Me=de;let qe=_e;_e=null,this.setClear(qe)}},getReversed:function(){return Me},setTest:function(de){de?ee(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(de){Te!==de&&!G&&(n.depthMask(de),Te=de)},setFunc:function(de){if(Me&&(de=A6[de]),Pe!==de){switch(de){case ll:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=de}},setLocked:function(de){G=de},setClear:function(de){_e!==de&&(Me&&(de=1-de),n.clearDepth(de),_e=de)},reset:function(){G=!1,Te=null,Pe=null,_e=null,Me=!1}}}function s(){let G=!1,Me=null,Te=null,Pe=null,_e=null,de=null,ke=null,qe=null,ht=null;return{setTest:function(lt){G||(lt?ee(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(lt){Me!==lt&&!G&&(n.stencilMask(lt),Me=lt)},setFunc:function(lt,vn,_n){(Te!==lt||Pe!==vn||_e!==_n)&&(n.stencilFunc(lt,vn,_n),Te=lt,Pe=vn,_e=_n)},setOp:function(lt,vn,_n){(de!==lt||ke!==vn||qe!==_n)&&(n.stencilOp(lt,vn,_n),de=lt,ke=vn,qe=_n)},setLocked:function(lt){G=lt},setClear:function(lt){ht!==lt&&(n.clearStencil(lt),ht=lt)},reset:function(){G=!1,Me=null,Te=null,Pe=null,_e=null,de=null,ke=null,qe=null,ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,E=null,C=null,T=new Xe(0,0,0),I=0,w=!1,S=null,L=null,z=null,q=null,U=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=H>=2);let P=null,K={},oe=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),W=new ft().fromArray(oe),pe=new ft().fromArray(xe);function fe(G,Me,Te,Pe){let _e=new Uint8Array(4),de=n.createTexture();n.bindTexture(G,de),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<Te;ke++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Me+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return de}let X={};X[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(vs),k(!1),J(S1),ee(n.CULL_FACE),N(Ui);function ee(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function ue(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function me(G,Me){return h[G]!==Me?(n.bindFramebuffer(G,Me),h[G]=Me,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Me),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ye(G,Me){let Te=f,Pe=!1;if(G){Te=d.get(Me),Te===void 0&&(Te=[],d.set(Me,Te));let _e=G.textures;if(Te.length!==_e.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let de=0,ke=_e.length;de<ke;de++)Te[de]=n.COLOR_ATTACHMENT0+de;Te.length=_e.length,Pe=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Te)}function Ie(G){return m!==G?(n.useProgram(G),m=G,!0):!1}let Ge={[Ki]:n.FUNC_ADD,[Yh]:n.FUNC_SUBTRACT,[Zh]:n.FUNC_REVERSE_SUBTRACT};Ge[Jh]=n.MIN,Ge[$h]=n.MAX;let M={[Kh]:n.ZERO,[jh]:n.ONE,[Qh]:n.SRC_COLOR,[Ua]:n.SRC_ALPHA,[r0]:n.SRC_ALPHA_SATURATE,[i0]:n.DST_COLOR,[t0]:n.DST_ALPHA,[e0]:n.ONE_MINUS_SRC_COLOR,[Na]:n.ONE_MINUS_SRC_ALPHA,[s0]:n.ONE_MINUS_DST_COLOR,[n0]:n.ONE_MINUS_DST_ALPHA,[o0]:n.CONSTANT_COLOR,[a0]:n.ONE_MINUS_CONSTANT_COLOR,[l0]:n.CONSTANT_ALPHA,[c0]:n.ONE_MINUS_CONSTANT_ALPHA};function N(G,Me,Te,Pe,_e,de,ke,qe,ht,lt){if(G===Ui){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),G!==qh){if(G!==g||lt!==w){if((p!==Ki||v!==Ki)&&(n.blendEquation(n.FUNC_ADD),p=Ki,v=Ki),lt)switch(G){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case T1:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case E1:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case T1:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E1:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,_=null,E=null,C=null,T.set(0,0,0),I=0,g=G,w=lt}return}_e=_e||Me,de=de||Te,ke=ke||Pe,(Me!==p||_e!==v)&&(n.blendEquationSeparate(Ge[Me],Ge[_e]),p=Me,v=_e),(Te!==b||Pe!==_||de!==E||ke!==C)&&(n.blendFuncSeparate(M[Te],M[Pe],M[de],M[ke]),b=Te,_=Pe,E=de,C=ke),(qe.equals(T)===!1||ht!==I)&&(n.blendColor(qe.r,qe.g,qe.b,ht),T.copy(qe),I=ht),g=G,w=!1}function B(G,Me){G.side===ci?ue(n.CULL_FACE):ee(n.CULL_FACE);let Te=G.side===Wt;Me&&(Te=!Te),k(Te),G.blending===ys&&G.transparent===!1?N(Ui):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Pe=G.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function k(G){S!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),S=G)}function J(G){G!==Wh?(ee(n.CULL_FACE),G!==L&&(G===S1?n.cullFace(n.BACK):G===Xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),L=G}function ce(G){G!==z&&(V&&n.lineWidth(G),z=G)}function ae(G,Me,Te){G?(ee(n.POLYGON_OFFSET_FILL),(q!==Me||U!==Te)&&(n.polygonOffset(Me,Te),q=Me,U=Te)):ue(n.POLYGON_OFFSET_FILL)}function le(G){G?ee(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function Ae(G){G===void 0&&(G=n.TEXTURE0+Z-1),P!==G&&(n.activeTexture(G),P=G)}function Ne(G,Me,Te){Te===void 0&&(P===null?Te=n.TEXTURE0+Z-1:Te=P);let Pe=K[Te];Pe===void 0&&(Pe={type:void 0,texture:void 0},K[Te]=Pe),(Pe.type!==G||Pe.texture!==Me)&&(P!==Te&&(n.activeTexture(Te),P=Te),n.bindTexture(G,Me||X[G]),Pe.type=G,Pe.texture=Me)}function R(){let G=K[P];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(G){W.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function Le(G){pe.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),pe.copy(G))}function Oe(G,Me){let Te=c.get(Me);Te===void 0&&(Te=new WeakMap,c.set(Me,Te));let Pe=Te.get(G);Pe===void 0&&(Pe=n.getUniformBlockIndex(Me,G.name),Te.set(G,Pe))}function Ee(G,Me){let Pe=c.get(Me).get(G);l.get(Me)!==Pe&&(n.uniformBlockBinding(Me,Pe,G.__bindingPointIndex),l.set(Me,Pe))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},P=null,K={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,E=null,C=null,T=new Xe(0,0,0),I=0,w=!1,S=null,L=null,z=null,q=null,U=null,W.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ue,bindFramebuffer:me,drawBuffers:ye,useProgram:Ie,setBlending:N,setMaterial:B,setFlipSided:k,setCullFace:J,setLineWidth:ce,setPolygonOffset:ae,setScissorTest:le,activeTexture:Ae,bindTexture:Ne,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:D,texImage2D:Ce,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:Ee,texStorage2D:he,texStorage3D:be,texSubImage2D:F,texSubImage3D:ne,compressedTexSubImage2D:te,compressedTexSubImage3D:se,scissor:Re,viewport:Le,reset:Ye}}function R6(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return f?new OffscreenCanvas(R,y):lo("canvas")}function x(R,y,D){let F=1,ne=Ne(R);if((ne.width>D||ne.height>D)&&(F=D/Math.max(ne.width,ne.height)),F<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let te=Math.floor(F*ne.width),se=Math.floor(F*ne.height);h===void 0&&(h=m(te,se));let he=y?m(te,se):h;return he.width=te,he.height=se,he.getContext("2d").drawImage(R,0,0,te,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+te+"x"+se+")."),he}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,y,D,F,ne=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=y;if(y===n.RED&&(D===n.FLOAT&&(te=n.R32F),D===n.HALF_FLOAT&&(te=n.R16F),D===n.UNSIGNED_BYTE&&(te=n.R8)),y===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.R8UI),D===n.UNSIGNED_SHORT&&(te=n.R16UI),D===n.UNSIGNED_INT&&(te=n.R32UI),D===n.BYTE&&(te=n.R8I),D===n.SHORT&&(te=n.R16I),D===n.INT&&(te=n.R32I)),y===n.RG&&(D===n.FLOAT&&(te=n.RG32F),D===n.HALF_FLOAT&&(te=n.RG16F),D===n.UNSIGNED_BYTE&&(te=n.RG8)),y===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RG8UI),D===n.UNSIGNED_SHORT&&(te=n.RG16UI),D===n.UNSIGNED_INT&&(te=n.RG32UI),D===n.BYTE&&(te=n.RG8I),D===n.SHORT&&(te=n.RG16I),D===n.INT&&(te=n.RG32I)),y===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RGB8UI),D===n.UNSIGNED_SHORT&&(te=n.RGB16UI),D===n.UNSIGNED_INT&&(te=n.RGB32UI),D===n.BYTE&&(te=n.RGB8I),D===n.SHORT&&(te=n.RGB16I),D===n.INT&&(te=n.RGB32I)),y===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),D===n.UNSIGNED_INT&&(te=n.RGBA32UI),D===n.BYTE&&(te=n.RGBA8I),D===n.SHORT&&(te=n.RGBA16I),D===n.INT&&(te=n.RGBA32I)),y===n.RGB&&(D===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),y===n.RGBA){let se=ne?oo:ot.getTransfer(F);D===n.FLOAT&&(te=n.RGBA32F),D===n.HALF_FLOAT&&(te=n.RGBA16F),D===n.UNSIGNED_BYTE&&(te=se===pt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(R,y){let D;return R?y===null||y===ts||y===Ar?D=n.DEPTH24_STENCIL8:y===Jn?D=n.DEPTH32F_STENCIL8:y===Er&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ts||y===Ar?D=n.DEPTH_COMPONENT24:y===Jn?D=n.DEPTH_COMPONENT32F:y===Er&&(D=n.DEPTH_COMPONENT16),D}function E(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function C(R){let y=R.target;y.removeEventListener("dispose",C),I(y),y.isVideoTexture&&u.delete(y)}function T(R){let y=R.target;y.removeEventListener("dispose",T),S(y)}function I(R){let y=i.get(R);if(y.__webglInit===void 0)return;let D=R.source,F=d.get(D);if(F){let ne=F[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(R),Object.keys(F).length===0&&d.delete(D)}i.remove(R)}function w(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let D=R.source,F=d.get(D);delete F[y.__cacheKey],o.memory.textures--}function S(R){let y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(y.__webglFramebuffer[F]))for(let ne=0;ne<y.__webglFramebuffer[F].length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[F][ne]);else n.deleteFramebuffer(y.__webglFramebuffer[F]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[F])}else{if(Array.isArray(y.__webglFramebuffer))for(let F=0;F<y.__webglFramebuffer.length;F++)n.deleteFramebuffer(y.__webglFramebuffer[F]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let F=0;F<y.__webglColorRenderbuffer.length;F++)y.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[F]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let D=R.textures;for(let F=0,ne=D.length;F<ne;F++){let te=i.get(D[F]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(D[F])}i.remove(R)}let L=0;function z(){L=0}function q(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function U(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Z(R,y){let D=i.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&D.__version!==R.version){let F=R.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(D,R,y);return}}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+y)}function V(R,y){let D=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){X(D,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+y)}function H(R,y){let D=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){X(D,R,y);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+y)}function Y(R,y){let D=i.get(R);if(R.version>0&&D.__version!==R.version){ee(D,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+y)}let P={[_s]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},K={[pn]:n.NEAREST,[v0]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[Gt]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},oe={[S0]:n.NEVER,[R0]:n.ALWAYS,[w0]:n.LESS,[N1]:n.LEQUAL,[T0]:n.EQUAL,[C0]:n.GEQUAL,[E0]:n.GREATER,[A0]:n.NOTEQUAL};function xe(R,y){if(y.type===Jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Gt||y.magFilter===yl||y.magFilter===Oo||y.magFilter===ui||y.minFilter===Gt||y.minFilter===yl||y.minFilter===Oo||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,P[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,P[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,P[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,K[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,K[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==Oo&&y.minFilter!==ui||y.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function W(R,y){let D=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",C));let F=y.source,ne=d.get(F);ne===void 0&&(ne={},d.set(F,ne));let te=U(y);if(te!==R.__cacheKey){ne[te]===void 0&&(ne[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),ne[te].usedTimes++;let se=ne[R.__cacheKey];se!==void 0&&(ne[R.__cacheKey].usedTimes--,se.usedTimes===0&&w(y)),R.__cacheKey=te,R.__webglTexture=ne[te].texture}return D}function pe(R,y,D){return Math.floor(Math.floor(R/D)/y)}function fe(R,y,D,F){let te=R.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,D,F,y.data);else{te.sort((ge,Re)=>ge.start-Re.start);let se=0;for(let ge=1;ge<te.length;ge++){let Re=te[se],Le=te[ge],Oe=Re.start+Re.count,Ee=pe(Le.start,y.width,4),Ye=pe(Re.start,y.width,4);Le.start<=Oe+1&&Ee===Ye&&pe(Le.start+Le.count-1,y.width,4)===Ee?Re.count=Math.max(Re.count,Le.start+Le.count-Re.start):(++se,te[se]=Le)}te.length=se+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ge=0,Re=te.length;ge<Re;ge++){let Le=te[ge],Oe=Math.floor(Le.start/4),Ee=Math.ceil(Le.count/4),Ye=Oe%y.width,G=Math.floor(Oe/y.width),Me=Ee,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Ye,G,Me,Te,D,F,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function X(R,y,D){let F=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(F=n.TEXTURE_3D);let ne=W(R,y),te=y.source;t.bindTexture(F,R.__webglTexture,n.TEXTURE0+D);let se=i.get(te);if(te.version!==se.__version||ne===!0){t.activeTexture(n.TEXTURE0+D);let he=ot.getPrimaries(ot.workingColorSpace),be=y.colorSpace===$n?null:ot.getPrimaries(y.colorSpace),Ce=y.colorSpace===$n||he===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ge=x(y.image,!1,s.maxTextureSize);ge=Ae(y,ge);let Re=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Oe=_(y.internalFormat,Re,Le,y.colorSpace,y.isVideoTexture);xe(F,y);let Ee,Ye=y.mipmaps,G=y.isVideoTexture!==!0,Me=se.__version===void 0||ne===!0,Te=te.dataReady,Pe=E(y,ge);if(y.isDepthTexture)Oe=v(y.format===Cr,y.type),Me&&(G?t.texStorage2D(n.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,Le,null));else if(y.isDataTexture)if(Ye.length>0){G&&Me&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Ye[0].width,Ye[0].height);for(let _e=0,de=Ye.length;_e<de;_e++)Ee=Ye[_e],G?Te&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,Re,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,_e,Oe,Ee.width,Ee.height,0,Re,Le,Ee.data);y.generateMipmaps=!1}else G?(Me&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,ge.width,ge.height),Te&&fe(y,ge,Re,Le)):t.texImage2D(n.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,Le,ge.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){G&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,Ye[0].width,Ye[0].height,ge.depth);for(let _e=0,de=Ye.length;_e<de;_e++)if(Ee=Ye[_e],y.format!==Un)if(Re!==null)if(G){if(Te)if(y.layerUpdates.size>0){let ke=W1(Ee.width,Ee.height,y.format,y.type);for(let qe of y.layerUpdates){let ht=Ee.data.subarray(qe*ke/Ee.data.BYTES_PER_ELEMENT,(qe+1)*ke/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,qe,Ee.width,Ee.height,1,Re,ht)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ge.depth,Re,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,Oe,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ge.depth,Re,Le,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,Oe,Ee.width,Ee.height,ge.depth,0,Re,Le,Ee.data)}else{G&&Me&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Ye[0].width,Ye[0].height);for(let _e=0,de=Ye.length;_e<de;_e++)Ee=Ye[_e],y.format!==Un?Re!==null?G?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,Re,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,Re,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,_e,Oe,Ee.width,Ee.height,0,Re,Le,Ee.data)}else if(y.isDataArrayTexture)if(G){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,ge.width,ge.height,ge.depth),Te)if(y.layerUpdates.size>0){let _e=W1(ge.width,ge.height,y.format,y.type);for(let de of y.layerUpdates){let ke=ge.data.subarray(de*_e/ge.data.BYTES_PER_ELEMENT,(de+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,ge.width,ge.height,1,Re,Le,ke)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,Le,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,Re,Le,ge.data);else if(y.isData3DTexture)G?(Me&&t.texStorage3D(n.TEXTURE_3D,Pe,Oe,ge.width,ge.height,ge.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,Le,ge.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,Re,Le,ge.data);else if(y.isFramebufferTexture){if(Me)if(G)t.texStorage2D(n.TEXTURE_2D,Pe,Oe,ge.width,ge.height);else{let _e=ge.width,de=ge.height;for(let ke=0;ke<Pe;ke++)t.texImage2D(n.TEXTURE_2D,ke,Oe,_e,de,0,Re,Le,null),_e>>=1,de>>=1}}else if(Ye.length>0){if(G&&Me){let _e=Ne(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,_e.width,_e.height)}for(let _e=0,de=Ye.length;_e<de;_e++)Ee=Ye[_e],G?Te&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Re,Le,Ee):t.texImage2D(n.TEXTURE_2D,_e,Oe,Re,Le,Ee);y.generateMipmaps=!1}else if(G){if(Me){let _e=Ne(ge);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,_e.width,_e.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Le,ge)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Re,Le,ge);g(y)&&p(F),se.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ee(R,y,D){if(y.image.length!==6)return;let F=W(R,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+D);let te=i.get(ne);if(ne.version!==te.__version||F===!0){t.activeTexture(n.TEXTURE0+D);let se=ot.getPrimaries(ot.workingColorSpace),he=y.colorSpace===$n?null:ot.getPrimaries(y.colorSpace),be=y.colorSpace===$n||se===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,ge=y.image[0]&&y.image[0].isDataTexture,Re=[];for(let de=0;de<6;de++)!Ce&&!ge?Re[de]=x(y.image[de],!0,s.maxCubemapSize):Re[de]=ge?y.image[de].image:y.image[de],Re[de]=Ae(y,Re[de]);let Le=Re[0],Oe=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type),Ye=_(y.internalFormat,Oe,Ee,y.colorSpace),G=y.isVideoTexture!==!0,Me=te.__version===void 0||F===!0,Te=ne.dataReady,Pe=E(y,Le);xe(n.TEXTURE_CUBE_MAP,y);let _e;if(Ce){G&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ye,Le.width,Le.height);for(let de=0;de<6;de++){_e=Re[de].mipmaps;for(let ke=0;ke<_e.length;ke++){let qe=_e[ke];y.format!==Un?Oe!==null?G?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,qe.width,qe.height,Oe,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,qe.width,qe.height,Oe,Ee,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,Ye,qe.width,qe.height,0,Oe,Ee,qe.data)}}}else{if(_e=y.mipmaps,G&&Me){_e.length>0&&Pe++;let de=Ne(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ye,de.width,de.height)}for(let de=0;de<6;de++)if(ge){G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Re[de].width,Re[de].height,Oe,Ee,Re[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,Re[de].width,Re[de].height,0,Oe,Ee,Re[de].data);for(let ke=0;ke<_e.length;ke++){let ht=_e[ke].image[de].image;G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,ht.width,ht.height,Oe,Ee,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,Ye,ht.width,ht.height,0,Oe,Ee,ht.data)}}else{G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe,Ee,Re[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,Oe,Ee,Re[de]);for(let ke=0;ke<_e.length;ke++){let qe=_e[ke];G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,Oe,Ee,qe.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,Ye,Oe,Ee,qe.image[de])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),te.__version=ne.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ue(R,y,D,F,ne,te){let se=r.convert(D.format,D.colorSpace),he=r.convert(D.type),be=_(D.internalFormat,se,he,D.colorSpace),Ce=i.get(y),ge=i.get(D);if(ge.__renderTarget=y,!Ce.__hasExternalTextures){let Re=Math.max(1,y.width>>te),Le=Math.max(1,y.height>>te);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,te,be,Re,Le,y.depth,0,se,he,null):t.texImage2D(ne,te,be,Re,Le,0,se,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,ne,ge.__webglTexture,0,ce(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,ne,ge.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,y,D){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let F=y.depthTexture,ne=F&&F.isDepthTexture?F.type:null,te=v(y.stencilBuffer,ne),se=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=ce(y);ae(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,te,y.width,y.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,te,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,R)}else{let F=y.textures;for(let ne=0;ne<F.length;ne++){let te=F[ne],se=r.convert(te.format,te.colorSpace),he=r.convert(te.type),be=_(te.internalFormat,se,he,te.colorSpace),Ce=ce(y);D&&ae(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,be,y.width,y.height):ae(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(y.depthTexture);F.__renderTarget=y,(!F.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let ne=F.__webglTexture,te=ce(y);if(y.depthTexture.format===mr)ae(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(y.depthTexture.format===Cr)ae(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ie(R){let y=i.get(R),D=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let F=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),F){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,F.removeEventListener("dispose",ne)};F.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=F}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let F=R.texture.mipmaps;F&&F.length>0?ye(y.__webglFramebuffer[0],R):ye(y.__webglFramebuffer,R)}else if(D){y.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[F]),y.__webglDepthbuffer[F]===void 0)y.__webglDepthbuffer[F]=n.createRenderbuffer(),me(y.__webglDepthbuffer[F],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,te)}}else{let F=R.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),me(y.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(R,y,D){let F=i.get(R);y!==void 0&&ue(F.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Ie(R)}function M(R){let y=R.texture,D=i.get(R),F=i.get(y);R.addEventListener("dispose",T);let ne=R.textures,te=R.isWebGLCubeRenderTarget===!0,se=ne.length>1;if(se||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=y.version,o.memory.textures++),te){D.__webglFramebuffer=[];for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[he]=[];for(let be=0;be<y.mipmaps.length;be++)D.__webglFramebuffer[he][be]=n.createFramebuffer()}else D.__webglFramebuffer[he]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)D.__webglFramebuffer[he]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(se)for(let he=0,be=ne.length;he<be;he++){let Ce=i.get(ne[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let he=0;he<ne.length;he++){let be=ne[he];D.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[he]);let Ce=r.convert(be.format,be.colorSpace),ge=r.convert(be.type),Re=_(be.internalFormat,Ce,ge,be.colorSpace,R.isXRRenderTarget===!0),Le=ce(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,D.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),me(D.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),xe(n.TEXTURE_CUBE_MAP,y);for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)ue(D.__webglFramebuffer[he][be],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,be);else ue(D.__webglFramebuffer[he],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let he=0,be=ne.length;he<be;he++){let Ce=ne[he],ge=i.get(Ce),Re=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),xe(Re,Ce),ue(D.__webglFramebuffer,R,Ce,n.COLOR_ATTACHMENT0+he,Re,0),g(Ce)&&p(Re)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,F.__webglTexture),xe(he,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)ue(D.__webglFramebuffer[be],R,y,n.COLOR_ATTACHMENT0,he,be);else ue(D.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,he,0);g(y)&&p(he),t.unbindTexture()}R.depthBuffer&&Ie(R)}function N(R){let y=R.textures;for(let D=0,F=y.length;D<F;D++){let ne=y[D];if(g(ne)){let te=b(R),se=i.get(ne).__webglTexture;t.bindTexture(te,se),p(te),t.unbindTexture()}}}let B=[],k=[];function J(R){if(R.samples>0){if(ae(R)===!1){let y=R.textures,D=R.width,F=R.height,ne=n.COLOR_BUFFER_BIT,te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(R),he=y.length>1;if(he)for(let Ce=0;Ce<y.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Ce=0;Ce<y.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[Ce]);let ge=i.get(y[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,D,F,0,0,D,F,ne,n.NEAREST),l===!0&&(B.length=0,k.length=0,B.push(n.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.resolveDepthBuffer===!1&&(B.push(te),k.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<y.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,se.__webglColorRenderbuffer[Ce]);let ge=i.get(y[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ce(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function le(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Ae(R,y){let D=R.colorSpace,F=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||D!==bs&&D!==$n&&(ot.getTransfer(D)===pt?(F!==Un||ne!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),y}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=Y,this.rebindTextures=Ge,this.setupRenderTarget=M,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ae}function I6(n,e){function t(i,s=$n){let r,o=ot.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===I1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===P1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===C1)return n.BYTE;if(i===R1)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===L1)return n.ALPHA;if(i===D1)return n.RGB;if(i===Un)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===U1)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===ko||i===Bo||i===zo||i===Vo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Al||i===Cl||i===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Pl||i===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===Pl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===kl||i===Bl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Zl||i===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Kl||i===jl||i===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var P6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L6=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:P6,fragmentShader:L6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new iu,p={},b=t.getContextAttributes(),_=null,v=null,E=[],C=[],T=new Se,I=null,w=new Vt;w.viewport=new ft;let S=new Vt;S.viewport=new ft;let L=[w,S],z=new ol,q=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=E[X];return ee===void 0&&(ee=new yr,E[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=E[X];return ee===void 0&&(ee=new yr,E[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=E[X];return ee===void 0&&(ee=new yr,E[X]=ee),ee.getHandSpace()};function Z(X){let ee=C.indexOf(X.inputSource);if(ee===-1)return;let ue=E[ee];ue!==void 0&&(ue.update(X.inputSource,X.frame,c||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let X=0;X<E.length;X++){let ee=C[X];ee!==null&&(C[X]=null,E[X].disconnect(ee))}q=null,U=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(_),f=null,d=null,h=null,s=null,v=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,me=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?Cr:mr,me=b.stencil?Ar:ts);let Ie={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ln(d.textureWidth,d.textureHeight,{format:Un,type:An,depthTexture:new ws(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ln(f.framebufferWidth,f.framebufferHeight,{format:Un,type:An,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(X){for(let ee=0;ee<X.removed.length;ee++){let ue=X.removed[ee],me=C.indexOf(ue);me>=0&&(C[me]=null,E[me].disconnect(ue))}for(let ee=0;ee<X.added.length;ee++){let ue=X.added[ee],me=C.indexOf(ue);if(me===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=C.length){C.push(ue),me=Ie;break}else if(C[Ie]===null){C[Ie]=ue,me=Ie;break}if(me===-1)break}let ye=E[me];ye&&ye.connect(ue)}}let Y=new O,P=new O;function K(X,ee,ue){Y.setFromMatrixPosition(ee.matrixWorld),P.setFromMatrixPosition(ue.matrixWorld);let me=Y.distanceTo(P),ye=ee.projectionMatrix.elements,Ie=ue.projectionMatrix.elements,Ge=ye[14]/(ye[10]-1),M=ye[14]/(ye[10]+1),N=(ye[9]+1)/ye[5],B=(ye[9]-1)/ye[5],k=(ye[8]-1)/ye[0],J=(Ie[8]+1)/Ie[0],ce=Ge*k,ae=Ge*J,le=me/(-k+J),Ae=le*-k;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ae),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ye[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ne=Ge+le,R=M+le,y=ce-Ae,D=ae+(me-Ae),F=N*M/R*Ne,ne=B*M/R*Ne;X.projectionMatrix.makePerspective(y,D,F,ne,Ne,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function oe(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,ue=X.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),z.near=S.near=w.near=ee,z.far=S.far=w.far=ue,(q!==z.near||U!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,U=z.far),z.layers.mask=X.layers.mask|6,w.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let me=X.parent,ye=z.cameras;oe(z,me);for(let Ie=0;Ie<ye.length;Ie++)oe(ye[Ie],me);ye.length===2?K(z,w,S):z.projectionMatrix.copy(w.projectionMatrix),xe(X,z,me)};function xe(X,ee,ue){ue===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(X){return p[X]};let W=null;function pe(X,ee){if(u=ee.getViewerPose(c||o),m=ee,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let me=!1;ue.length!==z.cameras.length&&(z.cameras.length=0,me=!0);for(let M=0;M<ue.length;M++){let N=ue[M],B=null;if(f!==null)B=f.getViewport(N);else{let J=h.getViewSubImage(d,N);B=J.viewport,M===0&&(e.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(v))}let k=L[M];k===void 0&&(k=new Vt,k.layers.enable(M),k.viewport=new ft,L[M]=k),k.matrix.fromArray(N.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(N.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(B.x,B.y,B.width,B.height),M===0&&(z.matrix.copy(k.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),me===!0&&z.cameras.push(k)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let M=h.getDepthInformation(ue[0]);M&&M.isValid&&M.texture&&g.init(M,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let M=0;M<ue.length;M++){let N=ue[M].camera;if(N){let B=p[N];B||(B=new _o,p[N]=B);let k=h.getCameraImage(N);B.sourceTexture=k}}}}for(let ue=0;ue<E.length;ue++){let me=C[ue],ye=E[ue];me!==null&&ye!==void 0&&ye.update(me,ee,c||o)}W&&W(X,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let fe=new ld;fe.setAnimationLoop(pe),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Ns=new mn,D6=new st;function U6(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,z1(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Wt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Wt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,Ns.copy(v),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(D6.makeRotationFromEuler(Ns)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N6(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;i.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(m(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(b,E);let C=e.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function u(b){let _=h();b.__bindingPointIndex=_;let v=n.createBuffer(),E=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],v=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let C=0,T=v.length;C<T;C++){let I=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,S=I.length;w<S;w++){let L=I[w];if(f(L,C,w,E)===!0){let z=L.__offset,q=Array.isArray(L.value)?L.value:[L.value],U=0;for(let Z=0;Z<q.length;Z++){let V=q[Z],H=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,z+U,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,_,v,E){let C=b.value,T=_+"_"+v;if(E[T]===void 0)return typeof C=="number"||typeof C=="boolean"?E[T]=C:E[T]=C.clone(),!0;{let I=E[T];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return E[T]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(b){let _=b.uniforms,v=0,E=16;for(let T=0,I=_.length;T<I;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,L=w.length;S<L;S++){let z=w[S],q=Array.isArray(z.value)?z.value:[z.value];for(let U=0,Z=q.length;U<Z;U++){let V=q[U],H=x(V),Y=v%E,P=Y%H.boundary,K=Y+P;v+=P,K!==0&&E-K<H.storage&&(v+=E-K),z.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=H.storage}}}let C=v%E;return C>0&&(v+=E-C),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sc=class{constructor(e={}){let{canvas:t=I0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=Ft;let C=0,T=0,I=null,w=-1,S=null,L=new ft,z=new ft,q=null,U=new Xe(0),Z=0,V=t.width,H=t.height,Y=1,P=null,K=null,oe=new ft(0,0,V,H),xe=new ft(0,0,V,H),W=!1,pe=new _r,fe=!1,X=!1,ee=new st,ue=new O,me=new ft,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ge(){return I===null?Y:1}let M=i;function N(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),M===null){let $="webgl2";if(M=N($,A),M===null)throw N($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let B,k,J,ce,ae,le,Ae,Ne,R,y,D,F,ne,te,se,he,be,Ce,ge,Re,Le,Oe,Ee,Ye;function G(){B=new Q3(M),B.init(),Oe=new I6(M,B),k=new q3(M,B,e,Oe),J=new C6(M,B),k.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ce=new ng(M),ae=new m6,le=new R6(M,B,J,ae,k,Oe,ce),Ae=new Z3(v),Ne=new j3(v),R=new l2(M),Ee=new W3(M,R),y=new eg(M,R,ce,Ee),D=new sg(M,y,R,ce),ge=new ig(M,k,le),he=new Y3(ae),F=new p6(v,Ae,Ne,B,k,Ee,he),ne=new U6(v,ae),te=new x6,se=new S6(B),Ce=new G3(v,Ae,Ne,J,D,f,l),be=new E6(v,D,k),Ye=new N6(M,ce,k,J),Re=new X3(M,B,ce),Le=new tg(M,B,ce),ce.programs=F.programs,v.capabilities=k,v.extensions=B,v.properties=ae,v.renderLists=te,v.shadowMap=be,v.state=J,v.info=ce}G();let Me=new su(v,M);this.xr=Me,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let A=B.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=B.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(V,H,!1))},this.getSize=function(A){return A.set(V,H)},this.setSize=function(A,$,ie=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,H=$,t.width=Math.floor(A*Y),t.height=Math.floor($*Y),ie===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(V*Y,H*Y).floor()},this.setDrawingBufferSize=function(A,$,ie){V=A,H=$,Y=ie,t.width=Math.floor(A*ie),t.height=Math.floor($*ie),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,$,ie,re){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,$,ie,re),J.viewport(L.copy(oe).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,$,ie,re){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,$,ie,re),J.scissor(z.copy(xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){J.setScissorTest(W=A)},this.setOpaqueSort=function(A){P=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ie=!0){let re=0;if(A){let j=!1;if(I!==null){let we=I.texture.format;j=we===Tl||we===wl||we===Sl}if(j){let we=I.texture.type,Fe=we===An||we===ts||we===Er||we===Ar||we===_l||we===bl,ze=Ce.getClearColor(),Be=Ce.getClearAlpha(),Ze=ze.r,Je=ze.g,Ve=ze.b;Fe?(m[0]=Ze,m[1]=Je,m[2]=Ve,m[3]=Be,M.clearBufferuiv(M.COLOR,0,m)):(x[0]=Ze,x[1]=Je,x[2]=Ve,x[3]=Be,M.clearBufferiv(M.COLOR,0,x))}else re|=M.COLOR_BUFFER_BIT}$&&(re|=M.DEPTH_BUFFER_BIT),ie&&(re|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ce.dispose(),te.dispose(),se.dispose(),ae.dispose(),Ae.dispose(),Ne.dispose(),D.dispose(),Ee.dispose(),Ye.dispose(),F.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",_n),Me.removeEventListener("sessionend",Yu),ls.stop()};function Te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=ce.autoReset,$=be.enabled,ie=be.autoUpdate,re=be.needsUpdate,j=be.type;G(),ce.autoReset=A,be.enabled=$,be.autoUpdate=ie,be.needsUpdate=re,be.type=j}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function de(A){let $=A.target;$.removeEventListener("dispose",de),ke($)}function ke(A){qe(A),ae.remove(A)}function qe(A){let $=ae.get(A).programs;$!==void 0&&($.forEach(function(ie){F.releaseProgram(ie)}),A.isShaderMaterial&&F.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ie,re,j,we){$===null&&($=ye);let Fe=j.isMesh&&j.matrixWorld.determinant()<0,ze=xp(A,$,ie,re,j);J.setMaterial(re,Fe);let Be=ie.index,Ze=1;if(re.wireframe===!0){if(Be=y.getWireframeAttribute(ie),Be===void 0)return;Ze=2}let Je=ie.drawRange,Ve=ie.attributes.position,it=Je.start*Ze,mt=(Je.start+Je.count)*Ze;we!==null&&(it=Math.max(it,we.start*Ze),mt=Math.min(mt,(we.start+we.count)*Ze)),Be!==null?(it=Math.max(it,0),mt=Math.min(mt,Be.count)):Ve!=null&&(it=Math.max(it,0),mt=Math.min(mt,Ve.count));let St=mt-it;if(St<0||St===1/0)return;Ee.setup(j,re,ze,ie,Be);let yt,gt=Re;if(Be!==null&&(yt=R.get(Be),gt=Le,gt.setIndex(yt)),j.isMesh)re.wireframe===!0?(J.setLineWidth(re.wireframeLinewidth*Ge()),gt.setMode(M.LINES)):gt.setMode(M.TRIANGLES);else if(j.isLine){let We=re.linewidth;We===void 0&&(We=1),J.setLineWidth(We*Ge()),j.isLineSegments?gt.setMode(M.LINES):j.isLineLoop?gt.setMode(M.LINE_LOOP):gt.setMode(M.LINE_STRIP)}else j.isPoints?gt.setMode(M.POINTS):j.isSprite&&gt.setMode(M.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))gt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,_t=j._multiDrawCounts,ct=j._multiDrawCount,bn=Be?R.get(Be).bytesPerElement:1,$s=ae.get(re).currentProgram.getUniforms();for(let Mn=0;Mn<ct;Mn++)$s.setValue(M,"_gl_DrawID",Mn),gt.render(We[Mn]/bn,_t[Mn])}else if(j.isInstancedMesh)gt.renderInstances(it,St,j.count);else if(ie.isInstancedBufferGeometry){let We=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,_t=Math.min(ie.instanceCount,We);gt.renderInstances(it,St,_t)}else gt.render(it,St)};function ht(A,$,ie){A.transparent===!0&&A.side===ci&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,sa(A,$,ie),A.side=Ri,A.needsUpdate=!0,sa(A,$,ie),A.side=ci):sa(A,$,ie)}this.compile=function(A,$,ie=null){ie===null&&(ie=A),p=se.get(ie),p.init($),_.push(p),ie.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),A!==ie&&A.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let re=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let ze=we[Fe];ht(ze,ie,j),re.add(ze)}else ht(we,ie,j),re.add(we)}),p=_.pop(),re},this.compileAsync=function(A,$,ie=null){let re=this.compile(A,$,ie);return new Promise(j=>{function we(){if(re.forEach(function(Fe){ae.get(Fe).currentProgram.isReady()&&re.delete(Fe)}),re.size===0){j(A);return}setTimeout(we,10)}B.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let lt=null;function vn(A){lt&&lt(A)}function _n(){ls.stop()}function Yu(){ls.start()}let ls=new ld;ls.setAnimationLoop(vn),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(A){lt=A,Me.setAnimationLoop(A),A===null?ls.stop():ls.start()},Me.addEventListener("sessionstart",_n),Me.addEventListener("sessionend",Yu),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera($),$=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,$,I),p=se.get(A,_.length),p.init($),_.push(p),ee.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),pe.setFromProjectionMatrix(ee,Xn,$.reversedDepth),X=this.localClippingEnabled,fe=he.init(this.clippingPlanes,X),g=te.get(A,b.length),g.init(),b.push(g),Me.enabled===!0&&Me.isPresenting===!0){let we=v.xr.getDepthSensingMesh();we!==null&&Pc(we,$,-1/0,v.sortObjects)}Pc(A,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(P,K),Ie=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ie&&Ce.addToRenderList(g,A),this.info.render.frame++,fe===!0&&he.beginShadows();let ie=p.state.shadowsArray;be.render(ie,A,$),fe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,j=g.transmissive;if(p.setupLights(),$.isArrayCamera){let we=$.cameras;if(j.length>0)for(let Fe=0,ze=we.length;Fe<ze;Fe++){let Be=we[Fe];Ju(re,j,A,Be)}Ie&&Ce.render(A);for(let Fe=0,ze=we.length;Fe<ze;Fe++){let Be=we[Fe];Zu(g,A,Be,Be.viewport)}}else j.length>0&&Ju(re,j,A,$),Ie&&Ce.render(A),Zu(g,A,$);I!==null&&T===0&&(le.updateMultisampleRenderTarget(I),le.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(v,A,$),Ee.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],fe===!0&&he.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Pc(A,$,ie,re){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pe.intersectsSprite(A)){re&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let Fe=D.update(A),ze=A.material;ze.visible&&g.push(A,Fe,ze,ie,me.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pe.intersectsObject(A))){let Fe=D.update(A),ze=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),me.copy(Fe.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(ze)){let Be=Fe.groups;for(let Ze=0,Je=Be.length;Ze<Je;Ze++){let Ve=Be[Ze],it=ze[Ve.materialIndex];it&&it.visible&&g.push(A,Fe,it,ie,me.z,Ve)}}else ze.visible&&g.push(A,Fe,ze,ie,me.z,null)}}let we=A.children;for(let Fe=0,ze=we.length;Fe<ze;Fe++)Pc(we[Fe],$,ie,re)}function Zu(A,$,ie,re){let j=A.opaque,we=A.transmissive,Fe=A.transparent;p.setupLightsView(ie),fe===!0&&he.setGlobalState(v.clippingPlanes,ie),re&&J.viewport(L.copy(re)),j.length>0&&ia(j,$,ie),we.length>0&&ia(we,$,ie),Fe.length>0&&ia(Fe,$,ie),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ju(A,$,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new ln(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?ns:An,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let we=p.state.transmissionRenderTarget[re.id],Fe=re.viewport||L;we.setSize(Fe.z*v.transmissionResolutionScale,Fe.w*v.transmissionResolutionScale);let ze=v.getRenderTarget(),Be=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(we),v.getClearColor(U),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&Ce.render(ie);let Je=v.toneMapping;v.toneMapping=Ni;let Ve=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),fe===!0&&he.setGlobalState(v.clippingPlanes,re),ia(A,ie,re),le.updateMultisampleRenderTarget(we),le.updateRenderTargetMipmap(we),B.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,St=$.length;mt<St;mt++){let yt=$[mt],gt=yt.object,We=yt.geometry,_t=yt.material,ct=yt.group;if(_t.side===ci&&gt.layers.test(re.layers)){let bn=_t.side;_t.side=Wt,_t.needsUpdate=!0,$u(gt,ie,re,We,_t,ct),_t.side=bn,_t.needsUpdate=!0,it=!0}}it===!0&&(le.updateMultisampleRenderTarget(we),le.updateRenderTargetMipmap(we))}v.setRenderTarget(ze,Be,Ze),v.setClearColor(U,Z),Ve!==void 0&&(re.viewport=Ve),v.toneMapping=Je}function ia(A,$,ie){let re=$.isScene===!0?$.overrideMaterial:null;for(let j=0,we=A.length;j<we;j++){let Fe=A[j],ze=Fe.object,Be=Fe.geometry,Ze=Fe.group,Je=Fe.material;Je.allowOverride===!0&&re!==null&&(Je=re),ze.layers.test(ie.layers)&&$u(ze,$,ie,Be,Je,Ze)}}function $u(A,$,ie,re,j,we){A.onBeforeRender(v,$,ie,re,j,we),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(v,$,ie,re,A,we),j.transparent===!0&&j.side===ci&&j.forceSinglePass===!1?(j.side=Wt,j.needsUpdate=!0,v.renderBufferDirect(ie,$,re,j,A,we),j.side=Ri,j.needsUpdate=!0,v.renderBufferDirect(ie,$,re,j,A,we),j.side=ci):v.renderBufferDirect(ie,$,re,j,A,we),A.onAfterRender(v,$,ie,re,j,we)}function sa(A,$,ie){$.isScene!==!0&&($=ye);let re=ae.get(A),j=p.state.lights,we=p.state.shadowsArray,Fe=j.state.version,ze=F.getParameters(A,j.state,we,$,ie),Be=F.getProgramCacheKey(ze),Ze=re.programs;re.environment=A.isMeshStandardMaterial?$.environment:null,re.fog=$.fog,re.envMap=(A.isMeshStandardMaterial?Ne:Ae).get(A.envMap||re.environment),re.envMapRotation=re.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",de),Ze=new Map,re.programs=Ze);let Je=Ze.get(Be);if(Je!==void 0){if(re.currentProgram===Je&&re.lightsStateVersion===Fe)return ju(A,ze),Je}else ze.uniforms=F.getUniforms(A),A.onBeforeCompile(ze,v),Je=F.acquireProgram(ze,Be),Ze.set(Be,Je),re.uniforms=ze.uniforms;let Ve=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=he.uniform),ju(A,ze),re.needsLights=vp(A),re.lightsStateVersion=Fe,re.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.directionalShadowMap.value=j.state.directionalShadowMap,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotShadowMap.value=j.state.spotShadowMap,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMap.value=j.state.pointShadowMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),re.currentProgram=Je,re.uniformsList=null,Je}function Ku(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function ju(A,$){let ie=ae.get(A);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function xp(A,$,ie,re,j){$.isScene!==!0&&($=ye),le.resetTextureUnits();let we=$.fog,Fe=re.isMeshStandardMaterial?$.environment:null,ze=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bs,Be=(re.isMeshStandardMaterial?Ne:Ae).get(re.envMap||Fe),Ze=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Je=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ve=!!ie.morphAttributes.position,it=!!ie.morphAttributes.normal,mt=!!ie.morphAttributes.color,St=Ni;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(St=v.toneMapping);let yt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,gt=yt!==void 0?yt.length:0,We=ae.get(re),_t=p.state.lights;if(fe===!0&&(X===!0||A!==S)){let rn=A===S&&re.id===w;he.setState(re,A,rn)}let ct=!1;re.version===We.__version?(We.needsLights&&We.lightsStateVersion!==_t.state.version||We.outputColorSpace!==ze||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Be||re.fog===!0&&We.fog!==we||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==he.numPlanes||We.numIntersection!==he.numIntersection)||We.vertexAlphas!==Ze||We.vertexTangents!==Je||We.morphTargets!==Ve||We.morphNormals!==it||We.morphColors!==mt||We.toneMapping!==St||We.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,We.__version=re.version);let bn=We.currentProgram;ct===!0&&(bn=sa(re,$,j));let $s=!1,Mn=!1,Xr=!1,bt=bn.getUniforms(),Rn=We.uniforms;if(J.useProgram(bn.program)&&($s=!0,Mn=!0,Xr=!0),re.id!==w&&(w=re.id,Mn=!0),$s||S!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(M,"projectionMatrix",A.projectionMatrix),bt.setValue(M,"viewMatrix",A.matrixWorldInverse);let fn=bt.map.cameraPosition;fn!==void 0&&fn.setValue(M,ue.setFromMatrixPosition(A.matrixWorld)),k.logarithmicDepthBuffer&&bt.setValue(M,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&bt.setValue(M,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Mn=!0,Xr=!0)}if(j.isSkinnedMesh){bt.setOptional(M,j,"bindMatrix"),bt.setOptional(M,j,"bindMatrixInverse");let rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),bt.setValue(M,"boneTexture",rn.boneTexture,le))}j.isBatchedMesh&&(bt.setOptional(M,j,"batchingTexture"),bt.setValue(M,"batchingTexture",j._matricesTexture,le),bt.setOptional(M,j,"batchingIdTexture"),bt.setValue(M,"batchingIdTexture",j._indirectTexture,le),bt.setOptional(M,j,"batchingColorTexture"),j._colorsTexture!==null&&bt.setValue(M,"batchingColorTexture",j._colorsTexture,le));let In=ie.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ge.update(j,ie,bn),(Mn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,bt.setValue(M,"receiveShadow",j.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Rn.envMap.value=Be,Rn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&$.environment!==null&&(Rn.envMapIntensity.value=$.environmentIntensity),Mn&&(bt.setValue(M,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&yp(Rn,Xr),we&&re.fog===!0&&ne.refreshFogUniforms(Rn,we),ne.refreshMaterialUniforms(Rn,re,Y,H,p.state.transmissionRenderTarget[A.id]),Lr.upload(M,Ku(We),Rn,le)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Lr.upload(M,Ku(We),Rn,le),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&bt.setValue(M,"center",j.center),bt.setValue(M,"modelViewMatrix",j.modelViewMatrix),bt.setValue(M,"normalMatrix",j.normalMatrix),bt.setValue(M,"modelMatrix",j.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let rn=re.uniformsGroups;for(let fn=0,Lc=rn.length;fn<Lc;fn++){let cs=rn[fn];Ye.update(cs,bn),Ye.bind(cs,bn)}}return bn}function yp(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function vp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,$,ie){let re=ae.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=$,ae.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ie=ae.get(A);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0};let _p=M.createFramebuffer();this.setRenderTarget=function(A,$=0,ie=0){I=A,C=$,T=ie;let re=!0,j=null,we=!1,Fe=!1;if(A){let Be=ae.get(A);if(Be.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(M.FRAMEBUFFER,null),re=!1;else if(Be.__webglFramebuffer===void 0)le.setupRenderTarget(A);else if(Be.__hasExternalTextures)le.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(Be.__boundDepthTexture!==Ve){if(Ve!==null&&ae.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(A)}}let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Fe=!0);let Je=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?j=Je[$][ie]:j=Je[$],we=!0):A.samples>0&&le.useMultisampledRTT(A)===!1?j=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?j=Je[ie]:j=Je,L.copy(A.viewport),z.copy(A.scissor),q=A.scissorTest}else L.copy(oe).multiplyScalar(Y).floor(),z.copy(xe).multiplyScalar(Y).floor(),q=W;if(ie!==0&&(j=_p),J.bindFramebuffer(M.FRAMEBUFFER,j)&&re&&J.drawBuffers(A,j),J.viewport(L),J.scissor(z),J.setScissorTest(q),we){let Be=ae.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,ie)}else if(Fe){let Be=$;for(let Ze=0;Ze<A.textures.length;Ze++){let Je=ae.get(A.textures[Ze]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,ie,Be)}}else if(A!==null&&ie!==0){let Be=ae.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Be.__webglTexture,ie)}w=-1},this.readRenderTargetPixels=function(A,$,ie,re,j,we,Fe,ze=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be){J.bindFramebuffer(M.FRAMEBUFFER,Be);try{let Ze=A.textures[ze],Je=Ze.format,Ve=Ze.type;if(!k.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-re&&ie>=0&&ie<=A.height-j&&(A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+ze),M.readPixels($,ie,re,j,Oe.convert(Je),Oe.convert(Ve),we))}finally{let Ze=I!==null?ae.get(I).__webglFramebuffer:null;J.bindFramebuffer(M.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,$,ie,re,j,we,Fe,ze=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be)if($>=0&&$<=A.width-re&&ie>=0&&ie<=A.height-j){J.bindFramebuffer(M.FRAMEBUFFER,Be);let Ze=A.textures[ze],Je=Ze.format,Ve=Ze.type;if(!k.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,it),M.bufferData(M.PIXEL_PACK_BUFFER,we.byteLength,M.STREAM_READ),A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+ze),M.readPixels($,ie,re,j,Oe.convert(Je),Oe.convert(Ve),0);let mt=I!==null?ae.get(I).__webglFramebuffer:null;J.bindFramebuffer(M.FRAMEBUFFER,mt);let St=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await P0(M,St,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,it),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,we),M.deleteBuffer(it),M.deleteSync(St),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ie=0){let re=Math.pow(2,-ie),j=Math.floor(A.image.width*re),we=Math.floor(A.image.height*re),Fe=$!==null?$.x:0,ze=$!==null?$.y:0;le.setTexture2D(A,0),M.copyTexSubImage2D(M.TEXTURE_2D,ie,0,0,Fe,ze,j,we),J.unbindTexture()};let bp=M.createFramebuffer(),Mp=M.createFramebuffer();this.copyTextureToTexture=function(A,$,ie=null,re=null,j=0,we=null){we===null&&(j!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=j,j=0):we=0);let Fe,ze,Be,Ze,Je,Ve,it,mt,St,yt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ie!==null)Fe=ie.max.x-ie.min.x,ze=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,Ze=ie.min.x,Je=ie.min.y,Ve=ie.isBox3?ie.min.z:0;else{let In=Math.pow(2,-j);Fe=Math.floor(yt.width*In),ze=Math.floor(yt.height*In),A.isDataArrayTexture?Be=yt.depth:A.isData3DTexture?Be=Math.floor(yt.depth*In):Be=1,Ze=0,Je=0,Ve=0}re!==null?(it=re.x,mt=re.y,St=re.z):(it=0,mt=0,St=0);let gt=Oe.convert($.format),We=Oe.convert($.type),_t;$.isData3DTexture?(le.setTexture3D($,0),_t=M.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(le.setTexture2DArray($,0),_t=M.TEXTURE_2D_ARRAY):(le.setTexture2D($,0),_t=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,$.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,$.unpackAlignment);let ct=M.getParameter(M.UNPACK_ROW_LENGTH),bn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),$s=M.getParameter(M.UNPACK_SKIP_PIXELS),Mn=M.getParameter(M.UNPACK_SKIP_ROWS),Xr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,yt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,yt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ze),M.pixelStorei(M.UNPACK_SKIP_ROWS,Je),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ve);let bt=A.isDataArrayTexture||A.isData3DTexture,Rn=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let In=ae.get(A),rn=ae.get($),fn=ae.get(In.__renderTarget),Lc=ae.get(rn.__renderTarget);J.bindFramebuffer(M.READ_FRAMEBUFFER,fn.__webglFramebuffer),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let cs=0;cs<Be;cs++)bt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,j,Ve+cs),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ae.get($).__webglTexture,we,St+cs)),M.blitFramebuffer(Ze,Je,Fe,ze,it,mt,Fe,ze,M.DEPTH_BUFFER_BIT,M.NEAREST);J.bindFramebuffer(M.READ_FRAMEBUFFER,null),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ae.has(A)){let In=ae.get(A),rn=ae.get($);J.bindFramebuffer(M.READ_FRAMEBUFFER,bp),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,Mp);for(let fn=0;fn<Be;fn++)bt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,In.__webglTexture,j,Ve+fn):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,In.__webglTexture,j),Rn?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,rn.__webglTexture,we,St+fn):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,rn.__webglTexture,we),j!==0?M.blitFramebuffer(Ze,Je,Fe,ze,it,mt,Fe,ze,M.COLOR_BUFFER_BIT,M.NEAREST):Rn?M.copyTexSubImage3D(_t,we,it,mt,St+fn,Ze,Je,Fe,ze):M.copyTexSubImage2D(_t,we,it,mt,Ze,Je,Fe,ze);J.bindFramebuffer(M.READ_FRAMEBUFFER,null),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?M.texSubImage3D(_t,we,it,mt,St,Fe,ze,Be,gt,We,yt.data):$.isCompressedArrayTexture?M.compressedTexSubImage3D(_t,we,it,mt,St,Fe,ze,Be,gt,yt.data):M.texSubImage3D(_t,we,it,mt,St,Fe,ze,Be,gt,We,yt):A.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,we,it,mt,Fe,ze,gt,We,yt.data):A.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,we,it,mt,yt.width,yt.height,gt,yt.data):M.texSubImage2D(M.TEXTURE_2D,we,it,mt,Fe,ze,gt,We,yt);M.pixelStorei(M.UNPACK_ROW_LENGTH,ct),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,bn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,$s),M.pixelStorei(M.UNPACK_SKIP_ROWS,Mn),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Xr),we===0&&$.generateMipmaps&&M.generateMipmap(_t),J.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?le.setTextureCube(A,0):A.isData3DTexture?le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?le.setTexture2DArray(A,0):le.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,J.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function ou(n,e,t){return new Rt({uniforms:n,vertexShader:e,fragmentShader:t,transparent:!0,blending:No,depthWrite:!1,toneMapped:!1})}function F6(){let n=new xt,e=[];for(let s=0;s<15;s++)e.push((s+.5)/15,s*.618034%1,s*.414214%1);n.setAttribute("position",new nt(e,3));let t=ou({clock:{value:0},source:{value:new O},gain:{value:0}},`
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
  }`),i=new vo(n,t);return i.frustumCulled=!1,i}function O6(){let n=new xt,e=[];function t(s,r,o,a,l){e.push(s,o,l,r,o,l,r,a,l,s,o,l,r,a,l,s,a,l)}t(-1.418,-.442,.28,.67,-.459),t(-.402,1.32,.04,.85,-.512),n.setAttribute("position",new nt(e,3));let i=ou({travel:{value:0},gain:{value:0},tint:{value:new Xe}},`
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
  }`);return new $e(n,i)}function k6(){let n=ou({clock:{value:0},gain:{value:0}},`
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
  }`),e=new $e(new It(.13,.17),n);return e.position.set(.232,.203,.013),e}function fd(n){let e=F6(),t=O6(),i=k6(),s=e.material.uniforms,r=t.material.uniforms;e.visible=t.visible=!1,n.add(e,t,i);function o(l,c,u,h,d,f=c.sky){let m=!c.steady&&!c.zoom&&d>.05&&h>.025,x=f==="noon"||f==="dawn";if(i.visible=e.visible=m,i.material.uniforms.clock.value=l,i.material.uniforms.gain.value=h*d*(x?.066:.095),t.visible=!1,!m||(s.source.value.copy(u.lampPoint),s.clock.value=l,s.gain.value=h*d*(x?.28:1),x))return;let g=Math.floor(l/22),p=(l%22-1-7*(g*.618034%1))/(4.4+.5*Math.cos(g*2.1));p<=0||p>=1||(t.visible=!0,r.travel.value=g%2?1-p:p,r.tint.value.setHex(g%2?16759432:12639743),r.gain.value=Math.sin(Math.PI*p)**2*h*d*(f==="night"?1:.42))}function a(){for(let l of[e,t,i])l.removeFromParent(),l.geometry.dispose(),l.material.dispose()}return{update:o,dispose:a}}function pd(n,e){let t={value:0},i={value:0},s={value:-1},r={value:0},o=new Rt({uniforms:{time:t,rain:i,visitor:s,flash:r,city:{value:e.material.emissiveMap},tint:{value:e.material.emissive},light:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 }`}),a=new $e(new It(.98,1.05),o);a.position.copy(e.position),a.position.z+=.017,n.add(a);let l=new Di(11586815,0);l.position.set(-1,.72,-.58),n.add(l);let c=0,u="clear",h=-1e4,d=-1e4;return(f,m,x,g,p,b)=>{m!==u&&(c=f+.5,u=m,h=-1e4),m==="storm"&&f>=c&&(c=f+10+Math.random()*13,f-d>5&&(h=f,d=f,b()));let _=g==="thunder"?x:f-h,v=p?0:Math.max(0,1-_/.41)**2;l.intensity=v*3.1,r.value=v,o.uniforms.light.value=e.material.emissiveIntensity,i.value=m==="storm"?1.45:m==="rain"?1:0,t.value=p?0:f,s.value=g==="apparition"&&x<4?p?.5:x/4:-1,a.visible=!!(i.value||v||s.value>=0)}}var oc=class extends Ss{constructor(){super();let e=new Ct;e.deleteAttribute("uv");let t=new ut({side:Wt}),i=new ut,s=new Qt(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new yo(e,i,6),a=new At;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new $e(e,Nr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $e(e,Nr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new $e(e,Nr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new $e(e,Nr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new $e(e,Nr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new $e(e,Nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nr(n){return new Po({color:0,emissive:16777215,emissiveIntensity:n})}var Go=new O;function Nn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(e),Go[i]=0,Go.normalize();let c=.5*o/(o+a),u=1-Go.angleTo(n)/l;return Math.sign(Go[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Fn=class n extends Ct{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new O,g=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=Nn(x,c,"z","y",r,i),f[b+1]=1-Nn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Nn(x,c,"z","y",r,i),f[b+1]=1-Nn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-Nn(x,c,"x","z",r,e),f[b+1]=Nn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[b+0]=1-Nn(x,c,"x","z",r,e),f[b+1]=1-Nn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[b+0]=1-Nn(x,c,"x","y",r,e),f[b+1]=1-Nn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=Nn(x,c,"x","y",r,e),f[b+1]=1-Nn(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ac(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=md(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function md(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ht(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var di=[-Math.PI/2,0,0],wt=[Math.PI/2,0,0],Xt=Math.PI*2,tn=(n,e,t)=>new O(n,e,t);function au(n,e,t,i){let s=new xt;return s.setAttribute("position",new nt(n,3)),s.setIndex(e),s.setAttribute("uv",new nt(t||new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),i&&(s.userData.tones=i),s}function Tt(n,e=5,t=!1,i=0){let s=[],r=[],o=[],a=4*(e+1)+i*2;if(n.forEach(([l,c,u,h,d=1],f)=>{let m=Math.min(u,l/2-.001,c/2-.001);for(let x=0;x<4;x++){let g=(l/2-m)*(x===0||x===3?1:-1),p=(c/2-m)*(x<2?1:-1);for(let b=0;b<=e;b++){let _=(x+b/e)*Xt/4;s.push(g+m*Math.cos(_),p+m*Math.sin(_),h),o.push(d)}if(x%2===0)for(let b=1;b<=i;b++)s.push(g*(1-2*b/(i+1)),(1-x)*c/2,h),o.push(d)}if(f)for(let x=0;x<a;++x){let g=(f-1)*a+x,p=(f-1)*a+(x+1)%a;r.push(g,p,g+a,g+a,p,p+a)}}),t&&i){let l=(n.length-1)*a;for(let c=0;c<a/2-1;c++){let u=l+c,h=l+a-1-c;r.push(u,u+1,h,h,u+1,h-1)}}else if(t){let l=(n.length-1)*a,c=s.length/3;s.push(0,0,n.at(-1)[3]),o.push(n.at(-1)[4]??1);for(let u=0;u<a;u++)r.push(l+u,l+(u+1)%a,c)}return au(s,r,null,o)}function Kn(n,e,t=!1){if(typeof document>"u")return{};let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return{};t&&(s.fillStyle="#ffffff",s.fillRect(0,0,n,e));let r=new qn(i);return r.colorSpace=Ft,r.anisotropy=4,{ctx:s,map:r}}function B6(){let n=new Uint8Array(65536),e=127;for(let i=0;i<n.length;i+=4)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=n[i+1]=n[i+2]=234+Math.floor(22*e/4294967296),n[i+3]=255;let t=new ji(n,128,128);return t.wrapS=t.wrapT=_s,t.generateMipmaps=!0,t.minFilter=ui,t.magFilter=Gt,t.needsUpdate=!0,t}var is=class{constructor(){this.group=new jt,this.group.name="MAGIUS / Desk hardware",this.batches=new Map,this.mesh={},this.ink=Kn(2048,1024),this.labelID=0;let e=B6(),t=Kn(768,320);if(t.ctx){let i=t.ctx;i.fillStyle="#efe6d9",i.fillRect(0,0,768,320);let s=42731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<3700;o++){let a=r()*329-4,l=r()*920-230;i.strokeStyle=r()<.52?"rgba(75,30,9,.16)":"rgba(255,251,242,.23)",i.beginPath(),i.lineWidth=.21+r()*.95;let c=r()*390;for(let u=0;u<c;u+=6)i.lineTo(l+u,a+Math.sin((l+u)*.021+a*.08)*1.6+Math.cos(u*.05)*.44);i.stroke()}t.map.wrapS=t.map.wrapT=_s,t.map.anisotropy=4}this.finish={veneerBody:{roughness:.425,map:t.map||null,bumpMap:t.map||null,bumpScale:17e-5},resin:{roughness:.52,map:e,bumpMap:e,bumpScale:12e-5},rubber:{roughness:.78},steel:{roughness:.32,metalness:.65},gold:{roughness:.24,metalness:.84,emissive:3283200,emissiveIntensity:.35},enamel:{roughness:.24,metalness:.24},bulb:{roughness:.3,emissive:16766369},jade:{roughness:.14,metalness:.1,emissive:1483363},pilot:{roughness:.22,emissive:16734224,emissiveIntensity:1.6},ink:{roughness:.64,map:this.ink.map,transparent:!0,depthWrite:!1}}}put(e,t,i,s=0,r=0,o=0,a){this.capture&&(t=this.capture),a&&(a.isQuaternion?e.applyQuaternion(a):e.applyMatrix4(new st().makeRotationFromEuler(new mn(...a)))),e.translate(s,r,o);let{position:l,uv:c}=e.attributes;if(e.index||e.setIndex(Array.from({length:l.count},(f,m)=>m)),t==="veneerBody")for(let f=0;f<l.count;f++)c.setXY(f,(l.getX(f)+.9*l.getZ(f))/640,(l.getY(f)-.6*l.getZ(f))/224);if(t==="resin")for(let f=0;f<l.count;f++){let m=l.getZ(f);c.setXY(f,(l.getX(f)+m*.71)/64,(l.getY(f)-m*.83)/64)}let u=new Xe(i),h=new Ht(new Float32Array(l.count*3),3),d=e.userData.tones;for(let f=0;f<l.count;f++){let m=d?.[f]??1;h.setXYZ(f,u.r*m,u.g*m,u.b*m)}e.setAttribute("color",h),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(e)}box(e,t,i,s,r,o,a,l,c=0,u){let h=c?new Fn(o,a,l,c>=6?3:1,c):new Ct(o,a,l);this.put(h,e,t,i,s,r,u)}turn(e,t,i,s,r,o,a,l=32){let c=new Yn(o.map(([u,h])=>new Se(u,h)),l);this.put(c,e,t,i,s,r,a)}tube(e,t,i,s,r=42,o=8){let a=new Dn(s.map(l=>tn(...l)));this.put(new Zn(a,r,i,o),e,t)}mark(e,t,i,s,r,o,a,l,c=700){let u=this.ink.ctx;if(!u)return;let h=this.labelID++,d=h%8*256,f=Math.floor(h/8)*64;if(f>=1024)throw new RangeError("Panel label atlas full");u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.font=c+" 47px Arial, sans-serif";let m=Math.min(244,u.measureText(e).width+3);u.fillText(e,d+128,f+34,m);let x=new It(o,a),g=x.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,(d+128+(g.getX(p)-.5)*m)/2048,1-(f+4+56*(1-g.getY(p)))/1024);this.put(x,"ink",t,i,s,r,l)}bake(){for(let[e,t]of this.batches){let i=ac(t);i.scale(.001,.001,.001);let s=new ut({vertexColors:!0,...this.finish[e]});s.name="Hardware / "+e;let r=new $e(i,s);r.name=e,r.receiveShadow=!["bulb","pilot"].includes(e),r.castShadow=!["ink","bulb","pilot","jade"].includes(e),this.group.add(r),this.mesh[e]=r;for(let o of t)o.dispose()}this.mesh.veneerBody||this.finish.veneerBody.map?.dispose(),this.batches.clear()}};var ks=2630693,gd=n=>(e,t,i)=>tn(e,t,i).multiplyScalar(.001).applyMatrix4(n).multiplyScalar(1e3).toArray();function xd(n,e){let t=e==="tv",i=e==="desktop",s=t?-408:i?-372:-371,r=t?158:211,o=t?113:58;for(let a of[r,-110])n.box("steel",6052435,a,o,s,38,32,5,2),n.turn("steel",9209469,a,o,s,[[12,1],[12,6],[9,7],[0,7]],di,16),n.turn("rubber",ks,a,o,s,[[9,6],[9,20],[6,22],[5,31],[0,31]],di,16);return i&&n.tube("rubber",ks,4,[[46,197,-357],[46,197,-393],[35,176,-420],[19,86,-420],[15,66,-403],[15,66,-369]]),{x:r,y:o,back:s}}function yd(n,e,t,i,s,r){let o=gd(e),a=gd(t),{x:l,y:c,back:u}=n.sockets,[h,d,f]=i,m=n.staged?-1:1,x=n.staged?48:-43,g=n.staged?156:136;if(s&&!r){let v=o(l+4,c,u-55);n.box("resin",3157545,...v,115,79,36,4,[0,.435,0]),n.tube("rubber",ks,3.5,[o(l,c,u-30),o(l,c,u-39)])}let p=[];for(let v=0;v<=272;++v){let E=v/272,C=17*Xt*E,T=(r?0:6.7)*Math.min(1,16*E,16*(1-E));p.push([x+m*136*E,3+T*(1+Math.sin(C)),g+T*Math.cos(C)])}n.tube("rubber",ks,2.85,[a(h,d,f-14),a(h,d,f-24),[x-m*51,5,g-1],[x-m*16,3.3,g],p[0]],24),n.tube("rubber",ks,2.85,p,306,7);let b=n.staged?[[-107,3.2,147],[-106,3.2,129],[-63,3.2,100]]:[[183,3.2,127],[272,3.2,112]];n.tube("rubber",ks,2.85,[p.at(-1),...b,o(319,3.2,85),o(333,3.2,35),o(334,3.2,-85),o(331,3.2,-256),o(325,3.6,-330),o(318,7,-353),...s&&!r?[o(l+76,c*.44,u-72),o(l+34,c-5,u-95),o(l+18,c,u-72)]:[o(l+69,c*.44,u-46),o(l+18,c-5,u-62),o(l,c,u-47),o(l,c,u-29)]],100);let _=n.staged?[[-486,13,-349],[-471,4.3,-365],[-455,4.3,-385],[-443,8,-423],[-431,38,-471],[-431,40,-490],[-431,33,-506],[-431,7,-507],[-431,-125,-507]]:[[-83,11,-516],[-84,5,-536],[-88,5,-553],[-114,4.2,-617]];n.tube("rubber",ks,3.9,[o(-110,c,u-29),o(-110,c,u-46),o(-84,c*.65,u-75),..._],64)}var nn=2302758,jn=921617,Pt=4605765,Cn=12236200,fi=15458500,z6=16760896;function uu(n,e,t,i,s,r,o,a=!1){let l=s*.75,c=s*.071,u=(m,x,g=1)=>[s+m*2,l+m*2,c+m*.57,x,g];a||(n.put(Tt([u(19,3,.24),u(19,29,.55),u(18,35,.83),u(16,38),u(14,39),u(10,39),u(8,38.5),u(7.5,37,.68),u(7.5,26,.46)],10),"resin",r,t,i),n.put(Tt([u(11.5,38.9),u(11,39.4),u(9.8,39.4),u(9.3,38.8)],10),"steel",o,t,i)),n.put(Tt([u(8,36,.5),u(7,37.5),u(6,37.4),u(0,34,.75),u(-1.3,32,.48),u(-1.3,17,.2)],10),"enamel",nn,t,i),n.box("rubber",jn,t,i,10,s+15,l+15,10,4);let h=new It(s,l,88,66),d=h.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m),g=d.getY(m),p=Math.max(0,Math.abs(x)-s/2+c),b=Math.max(0,Math.abs(g)-l/2+c),_=Math.hypot(p,b)/c,v=_?_*c/Math.max(p,b):1,E=Math.max(0,(_-.72)/(v-.72)),C=_?(v-1)*E**1.5/_:0,T=x-Math.sign(x)*C*p,I=g-Math.sign(g)*C*b,w=-10*(T/(s/2))**2-8*(I/(l/2))**2;d.setXYZ(m,T*.001,I*.001,w*.001)}h.computeVertexNormals(),h.computeBoundingBox();let f=new $e(h,e);return f.name="CRT / Phosphor",f.position.set(t*.001,i*.001,.04),f.userData.size={width:s/1e3,height:l/1e3},n.group.add(f),f}function V6(n,e,t,i,s){let r=s/628,o=new Mr;o.moveTo(-248,152),o.lineTo(248,152),o.bezierCurveTo(248,113,231,110,193,95),o.bezierCurveTo(145,7,69,-56,0,-55),o.bezierCurveTo(-69,-56,-145,7,-193,95),o.bezierCurveTo(-231,110,-248,113,-248,152);for(let h of[-1,1])for(let[d,f,m,x,g,p,b,_,v,E,C,T]of[[79,122,161,119,170,114,154,96,142,83,125,97],[66,100,89,49,103,27,116,44,131,62,97,77],[49,85,49,21,58,-4,71,5,87,16,65,50]]){let I=new Ts;I.moveTo(h*d,f),I.bezierCurveTo(h*m,x,h*g,p,h*b,_),I.bezierCurveTo(h*v,E,h*C,T,h*d,f),o.holes.push(I)}let a=new Ro(o,{depth:16,bevelEnabled:!0,bevelSize:3,bevelThickness:3.5,bevelSegments:3,curveSegments:9}),l=n.staged?"medal":"gold";n.staged&&(n.finish.medal={roughness:.43,metalness:.66});let c=n.staged?9537394:z6;n.put(a.scale(r,r,n.staged?r*1.6:r),l,c,e,t,i);let u=i+(n.staged?27:16)*r;n.turn(l,c,e,t,u,[[0,-314],[48,-314],[49,-311],[49,-297],[19,-278],[19,-260],[47,-236],[47,-223],[36,-54],[38,-51],[12,285],[9,304],[5,312],[0,314]].map(([h,d])=>[h*r,d*r]));for(let h=0;h<10;h++){let d=h*Xt/10;n.tube(l,n.staged?c:4796943,3.7*r,[-220,-57].map(f=>{let m=r*(36+(-f-54)*.065);return[e+Math.sin(d)*m,t+f*r,u+Math.cos(d)*m]}),2,5)}}function _d(n,e,t,i,s=.4){n.turn("steel",Pt,e,t,i,[[3.5,-.5],[3.4,.4],[2.4,1],[0,1]],wt,12),n.box("rubber",jn,e,t,i+1.15,4.3,.75,.4,0,[0,0,s])}function hu(n,e,t,i){for(let s of[-e,e])for(let r of[t,-46])n.box("rubber",nn,s,i/2,r,51,i,47,3)}function du(n,e,t,i,s,r,o=6){for(let a=0;a<s;a++)n.box("rubber",nn,e+o*(a-(s-1)/2),t,i,o*.53,.6,r)}function H6(n,e,t,i,s,r,o=4.35){let a=s*o+7,l=r*o+7;n.box("rubber",jn,e,t,i-1,a+3,l+3,2.5,1),n.box("resin",Pt,e,t,i,a,l,2,.9);let c=new Yn([[1.73,1.01],[1.4,1.29],[1.15,1.07],[0,1.07]].map(h=>new Se(...h)),8);c.rotateX(Math.PI/2);let u=Array.from({length:36},(h,d)=>[1.1,.66,.08,.025][d%4]);for(let h=0;h<r;h++)for(let d=0;d<s;d++){let f=c.clone();f.userData.tones=u,n.put(f,"rubber",Pt,e+(d-(s-1)/2)*o,t+(h-(r-1)/2)*o,i)}c.dispose()}function lu(n,e,t,i,s,r,o=!1){let a=o?20:13;n.turn("steel",Cn,e,t,i,[[s+3,0],[s+3,1],[s+2,2],[s,2],[s,0]],wt),n.staged&&(n.capture=o?"size":e===232?"font":"phosphor",n.finish[n.capture]={roughness:.33,metalness:.36},r=0),n.turn("resin",nn,e,t,i,[[s-1,0],[s,4],[s,a-2],[s-1.5,a],[0,a]],wt,48);let l=o?48:24;for(let c=0;c<l;++c){let u=Xt*c/l;n.box("resin",Pt,e+Math.sin(u)*s,t+Math.cos(u)*s,i+a/2+1,1.08,.95,a-6,0,[0,0,-u])}n.turn("steel",o?Cn:8750719,e,t,i+a,[[s*.83,0],[s*.79,1.5],[s*.68,1.85],[0,1.85]],wt,40),o&&n.turn("steel",Pt,e,t,i+a,[[s*.63,1.8],[s*.62,2.5],[s*.6,2.8],[0,2.8]],wt),n.box("resin",o?15972180:fi,e+Math.sin(r)*s*.59,t+Math.cos(r)*s*.59,i+a+2.7,2.25,s*.62,.95,.35,[0,0,-r]),n.capture=null;for(let c=0;c<12;++c){let u=(c-5.5)*(o?Xt/12:.41),h=s+5.6;n.box("steel",Cn,e+Math.sin(u)*h,t+Math.cos(u)*h,i+.34,c%3?.65:1.3,3,.55,0,[0,0,-u]),o&&n.mark(""+(c+1),fi,e+Math.sin(u)*(s+11),t+Math.cos(u)*(s+11),i+.48,c<9?3.5:6,7)}}function vd(n,e,t){hu(n,223,-286,21),n.box("rubber",nn,0,24,-152,540,17,303,6),n.box("resin",Pt,0,249,-208,589,428,329,34),n.box("resin",nn,0,246,-366,436,339,84,31),n.box("rubber",nn,0,250,-95,617,452,49,18),n.box(n.staged?"veneerBody":"resin",e,0,250,-33,624,460,92,17);for(let i of[-157,157])du(n,i,463,-221,36,104);n.put(Tt([[610,446,18,9],[610,446,18,21],[607,443,17,26],[603,439,16,28],[599,435,14,28],[596,432,12,24],[596,432,12,11,.5]]),n.staged?"veneerBody":"resin",e,0,250),n.put(Tt([[602,438,14,27.8],[601,437,13,28.5],[599,435,13,27.8]]),"steel",Cn,0,250),n.box("resin",nn,252,250,20,84,422,18,5),n.put(Tt([[87,425,5,13],[87,425,5,30],[86,424,5,31],[83,421,4,31],[82,420,4,29]]),"steel",9603445,252,250),V6(n,252,419,29.5,59),n.mark("M A G I U S",12827556,252,378,29.55,60,12),n.box("steel",Cn,252,367,29.4,66,.8,.6),lu(n,252,321,29,24.5,-Math.PI/4,!0),n.mark("SIZE",fi,252,276,29.5,35,7),lu(n,232,247,29,11.6,-.61),lu(n,272,247,29,11.6,.45),n.mark("FONT",Cn,232,223,29.5,16,7),n.mark("TINT",Cn,272,223,29.5,20,7),H6(n,252,155,30.5,15,25),n.box("rubber",jn,237,64,30,35,22,4,1.5),n.box("resin",9911081,237,65,34,31,17,9,1,[-.16,0,0]),n.mark("POWER",fi,237,65,39,23,6.7,[-.16,0,0]),n.turn("pilot",14496275,263,65,29,[[3.2,0],[3,2],[0,3]],wt,16),n.turn("steel",Cn,280,65,29,[[7,0],[7,3],[5,4],[4,3],[4,0]],wt,18),n.turn("rubber",jn,280,65,29,[[4,.2],[0,.2]],wt,18),n.box("steel",Pt,-224,51,15.5,111,15,6,1.5),n.mark("S T E R E O    /    CT-84",fi,-224,51,18.8,94,8);for(let i of[-283,191])_d(n,i,452,13);return uu(n,t,-46,260,454,Pt,Cn)}function cu(n,e,t,i,s,r,o){let c=t+6,u=s-19;n.box("rubber",jn,e,t,i-2,s,r,4,1),n.put(Tt([[s,r,2,i-1],[s,r,2,i+5],[s-3,r-3,1,i+7],[s-6,r-6,1,i+7],[s-7,r-7,1,i+5,.57]]),"resin",3158062,e,t);let h=r/2-3;n.box("resin",1907996,e,t+(h+12)/2,i+2,s-6,h-12,7,.6),n.box("resin",1907996,e,t-h/2,i+2,s-6,h,7,.6);for(let x of[-1,1])n.box("resin",1907996,e+x*(s/2-6),c,i+2,6,12,7);n.put(Tt([[u,12,2,i],[u,12,2,i+5],[u-2,11,1,i+6],[u-5,6,1,i+3,.6],[u-5,6,1,i,.2]],3),"resin",4736834,e,c),n.box("rubber",328709,e,c,i+.4,u-3,7,1),n.box("resin",3158062,e-5,c+7,i+6,32,5,4,1),n.box("rubber",jn,e-5,c-7,i+6,32,5,3,1);let d=o==="A"?0:-Math.PI/2,f=e+16,m=t-10;n.turn("resin",3158062,f,m,i+5,[[10,0],[10,6],[9,7],[0,7]],wt,20),n.box("resin",4473920,f-Math.sin(d)*11,m+Math.cos(d)*11,i+14,11,37,8,2,[0,0,d]);for(let x=0;x<4;x++){let g=15+3*x;n.box("resin",6841950,f-Math.sin(d)*g,m+Math.cos(d)*g,i+18,8,1,1,0,[0,0,d])}n.mark(o+":",Cn,e-s/2+17,t-r*.28,i+6,10,8),n.box("rubber",jn,e+s/2-21,t-r*.28,i+6,20,8,2,1),n.box(o==="A"?"pilot":"enamel",12461078,e+s/2-21,t-r*.28,i+7,15,4,2,.8)}function G6(n,e,t){hu(n,242,-305,19),n.box("resin",e,0,204,-194,595,378,354,23),n.box("rubber",Pt,0,204,-25,602,382,28,12),n.box("resin",e,0,204,-6,606,386,36,13),n.put(Tt([[606,386,16,-4],[606,386,16,53],[602,382,14,60],[597,377,12,62],[585,365,10,62],[581,361,8,58],[576,356,7,13,.4]]),"resin",e,0,204),n.put(Tt([[590,370,11,62],[588,368,10,63],[586,366,10,62]]),"rubber",Pt,0,204),n.box("resin",Pt,0,204,12,564,335,11,4),n.box("resin",e,178,205,24,201,309,22,5),n.box("rubber",nn,178,252,36,187,157,6,2),cu(n,178,290,40,179,69,"A"),cu(n,178,214,40,179,69,"B"),n.box("rubber",Pt,119,111,37,44,92,8,2),n.turn("steel",Cn,119,135,41,[[11,0],[11,4],[9,6],[0,6]],wt,24),n.box("rubber",jn,119,135,47,3,13,1),n.box("rubber",jn,119,91,43,26,34,5,2),n.box("resin",10106145,119,91,47,20,28,8,2,[-.19,0,0]),n.mark("I",fi,119,97,50.3,2,8,[-.19,0,0]),n.mark("O",fi,119,84,52.8,7,8,[-.19,0,0]),n.box("resin",nn,207,146,36,106,21,3,1),n.mark("P O R T A B L E   /   08",fi,207,146,38,89,11);for(let i=0;i<6;i++)n.box("rubber",Pt,208,122-i*6,35,102,2.4,2);n.turn("pilot",14239267,160,74,35,[[3,0],[3,1],[0,2]],wt,12),n.mark("POWER",Pt,186,74,35.6,32,8);for(let i of[-262,264])for(let s of[45,361])_d(n,i,s,17.6);for(let i of[-241,241])n.box("steel",Pt,i,23,61,43,12,9,2),n.box("steel",Cn,i,23,66,34,9,6,2);n.box("resin",e,0,392,-49,590,10,112,4);for(let i of[-190,190])du(n,i,393,-207,24,128);n.box("rubber",Pt,0,392,-177,183,8,64,4),n.box("resin",nn,0,404,-177,155,17,29,6);for(let i of[-73,73])n.box("steel",Cn,i,398,-177,21,17,38,4);return uu(n,t,-109,206,321,5855568,nn)}function W6(n,e,t){hu(n,244,-322,14),n.box("resin",e,0,66,-172,584,108,400,5),n.box("rubber",Pt,0,66,28,581,105,6,2),n.box("resin",e,0,66,37,584,108,15,4),n.put(Tt([[580,104,4,42],[580,104,4,47],[577,101,3,49],[563,88,2,49],[560,86,2,44,.53]]),"resin",e,0,66),n.box("rubber",jn,99,66,45,362,87,3,1);for(let[s,r]of[[10,"A"],[188,"B"]])cu(n,s,66,47,175,81,r);n.box("rubber",4210489,-181,66,45,187,78,2,1);for(let s=0;s<26;s++)n.box("resin",e,-272+s*7.26,66,48,3.8,79,6);n.box("resin",e,-251,82,52,49,32,3,1),n.box("steel",4670524,-251,82,54,43,26,2,1),n.mark("16   /   XT",fi,-251,82,55.3,34,10);for(let s of[-151,188])n.box("rubber",nn,s,125,-153,62,10,294,2),n.box("resin",e,s,133,-153,70,12,304,3);n.box("resin",e,20,321,-183,516,351,358,16),n.box("rubber",6512469,24,321,-106,529,362,12,6),n.box("resin",e,24,321,-45,532,366,114,7);for(let s of[-115,155])du(n,s,496.5,-233,32,112);n.put(Tt([[532,366,7,4],[532,366,7,51],[530,364,6,55],[525,359,5,57],[516,350,4,57],[514,348,3,54,.68],[514,348,3,8,.35]]),"resin",e,24,321),n.box("resin",e,24,321,12,517,350,8,3),n.put(Tt([[461,343,9,15],[461,343,9,53],[460,342,8,56],[458,340,7,57],[450,332,6,57],[447,329,6,56],[444,326,5,50,.62]]),"resin",4407096,0,320),n.put(Tt([[451,333,6,55],[446,328,5,55],[439,322,7,54],[411,310,25,38,.68],[407,307,27,36,.42]]),"resin",8486e3,0,320);let i=255;n.box("resin",e,i,321,30,50,348,30,2),n.box("steel",Pt,i,469,45,43,19,4,1),n.box("enamel",nn,i,469,47,39,15,1);for(let s=0;s<3;s++)n.box("resin",[12534834,14651937,4560029][s],i+9-s*6,469,48,4,10,1);for(let s=0;s<3;s++){let r=206+54*s,o=[.12,-.55,.7][s];n.turn("resin",6117711,i,r,44,[[16,0],[16,2],[15,4],[13,4],[11,2],[0,2]],wt),n.turn("resin",nn,i,r,46,[[10,0],[11,12],[9,14],[0,14]],wt);for(let a=0;a<16;a++){let l=Xt*a/16;n.box("resin",Pt,i+10.7*Math.sin(l),r+10.7*Math.cos(l),52,1.4,1.3,10,0,[0,0,-l])}n.box("resin",fi,i+5*Math.sin(o),r+5*Math.cos(o),60,1.6,7,1,0,[0,0,-o]),n.mark(["V HOLD","BRIGHT","CONTR"][s],Pt,i,r-22,45.3,30,6)}return n.turn("rubber",nn,i,168,45,[[5,0],[5,4],[0,4]],wt,16),n.turn("pilot",13971220,i,168,49,[[3,0],[3,1],[0,2]],wt,16),uu(n,t,0,320,394,6315605,Pt,!0)}function bd(n,e,t,i){let r=({tv:vd,portable:G6,desktop:W6}[e]??vd)(n,t,i);return n.sockets=xd(n,e),r}function Md(n,e,t){let o=[e,0,0],a=[e-Math.PI/2,0,0],l=(d,f,m,x,g,p,b=0,_="resin")=>n.box(_,p,d,t(f)+b+g/2,f,m,g,x,1,o),c=(d,f,m,x,g,p,b)=>n.mark(d,p,f,t(m)+b,m,x,g,a),u=(d,f,m,x,g,p="resin")=>n.turn(p,x,d,t(f)+g,f,[[0,0],[m,0],[m,.75],[0,.75]],o,24),h=175;l(h,292,133,128,2,1382683),l(h,282,129,100,3,3355704,2),l(h,281,118,81,1,7560005,5,"steel"),l(h,281,114,78,1.2,2105119,6),l(h,278,102,64,1,16046744,7.2),l(h,279,78,25,1,1382683,8.2),l(h,279,25,13,1,7159850,9.3);for(let d of[-1,1]){let f=h+d*24;u(f,279,12,7687985,9.3),u(f,279,9,13878946,10.2),u(f,279,5,1382683,11);for(let m=0;m<6;m++)u(f+6*Math.cos(m*Xt/6),279+6*Math.sin(m*Xt/6),1.45,2105377,11);for(let m of[250,305])u(h+d*46,m,1.7,1382683,8.3,"steel")}c("A     /     NIGHT   REGISTER            60",h,257,83,8,1382683,8.7);for(let d=0;d<4;d++)l(h,294+d*4,101,4,.45,[8333095,15493684,14329911,3372416][d],8.24);for(let d=0;d<6;d++){let f=122+21*d;l(f,344,19,19,6,d===1?9802113:d===5?11813671:4803146,2),c(["■","▶","◀◀","▶▶","Ⅱ","●"][d],f,344,9,7,d===1?1382683:16046744,8.35)}n.finish.tapeLed={emissive:16730890,emissiveIntensity:.1},l(228,323,11,4,2,11150347,5,"tapeLed"),c("DATA   /   LOAD",156,324,58,6,15389600,5.45);for(let d=0;d<34;d++)l(-134+d*6,232,3,15,1,1316116);c("M84    /    HOME  COMPUTER",-192,232,102,9,14914625,1.2)}var un=19.05,Wo=26,Xo=300,fu=2631720,X6=2368294,He=(n,e,t=1,i="mod",s=1)=>({code:n,legend:e,w:t,style:i,h:s}),pu=n=>Array.from(n,e=>He("Key"+e,e,1,"light")),mu=n=>He("F"+n,"F"+n,1,Math.floor((n-1)/4)%2?"mod":"light"),pi=(n,e,t=1)=>He("Numpad"+n,n+`
`+e,t,"light");function q6(n,e){let t=[],i=[],s=-(n?21.9:22.8)*un/2,r=n?2.5:0,o=Xo+(e?20:0)-(n?1.94:1.35)*un,a=(d,f,m)=>{for(let x of m){if(typeof x=="number"){d+=x;continue}t.push({...x,row:f,x:s+(d+x.w/2)*un,z:o+(f+(x.h-1)/2)*un}),d+=x.w}},l=[];function c(d,f,m,x){i.push({x:s+(d+m/2)*un,z:o+(f+(x-1)/2)*un,w:m*un+4,d:x*un+4})}c(r,0,15,5);let u="!@#$%^&*()";a(r,0,[n?He("Escape","Esc",1,"accent"):He("Backquote","~\n`",1,"light"),...Array.from("1234567890",(d,f)=>He("Digit"+d,u[f]+`
`+d,1,"light")),He("Minus",`_
-`,1,"light"),He("Equal",`+
=`,1,"light"),He("Backspace","← Backspace",2)]),a(r,1,[He("Tab","Tab",1.5),...pu("QWERTYUIOP"),He("BracketLeft",`{
[`,1,"light"),He("BracketRight",`}
]`,1,"light"),He("Backslash",`|
\\`,1.5,"light")]),a(r,2,[n?He("ControlLeft","Ctrl",1.75):He("CapsLock","Caps Lock",1.75),...pu("ASDFGHJKL"),He("Semicolon",`:
;`,1,"light"),He("Quote",`"
'`,1,"light"),He("Enter","Enter ↵",2.25,n?"accent":"mod")]),a(r,3,[He("ShiftLeft","⇧ Shift",2.25),...pu("ZXCVBNM"),He("Comma",`<
,`,1,"light"),He("Period",`>
.`,1,"light"),He("Slash",`?
/`,1,"light"),He("ShiftRight","Shift ⇧",2.75)]),a(r,4,n?[1.5,He("AltLeft","Alt",1.75),He("Space","",8.5,"light"),He("CapsLock","Caps Lock",1.75)]:[He("ControlLeft","Ctrl",1.5),1.5,He("AltLeft","Alt",1.5),He("Space","",6,"light"),He("AltRight","Alt",1.5),1.5,He("ControlRight","Ctrl",1.5)]);for(let d of n?[0,13.5]:[1.5,12])l.push({x:s+(r+d+.75)*un,z:o+4*un});if(n){c(0,0,2,5);for(let d=0;d<5;d++)a(0,d,[mu(d*2+1),mu(d*2+2)])}else{c(0,-1.42,1,1),a(0,-1.42,[He("Escape","Esc",1,"accent")]);for(let m=0;m<3;m++){let x=2+m*4.5;c(x,-1.42,4,1),a(x,-1.42,Array.from({length:4},(g,p)=>mu(m*4+p+1)))}c(15.4,-1.42,3,1),a(15.4,-1.42,[He("PrintScreen",`Print
Scrn`),He("ScrollLock",`Scroll
Lock`),He("Pause","Pause")]),c(15.4,0,3,2),a(15.4,0,[He("Insert","Ins"),He("Home","Home"),He("PageUp",`Page
Up`)]),a(15.4,1,[He("Delete","Del"),He("End","End"),He("PageDown",`Page
Dn`)]),c(15.4+1,3,1,1),c(15.4,4,3,1),a(15.4+1,3,[He("ArrowUp","↑",1,"light")]),a(15.4,4,[He("ArrowLeft","←",1,"light"),He("ArrowDown","↓",1,"light"),He("ArrowRight","→",1,"light")])}let h=n?17.9:18.8;return c(h,0,4,5),a(h,0,[He("NumLock",`Num
Lock`),He("NumpadDivide","/"),He("NumpadMultiply","*"),He("NumpadSubtract","−")]),a(h,1,[pi(7,"Home"),pi(8,"↑"),pi(9,"PgUp"),He("NumpadAdd","+",1,"mod",2)]),a(h,2,[pi(4,"←"),pi(5,""),pi(6,"→")]),a(h,3,[pi(1,"End"),pi(2,"↓"),pi(3,"PgDn"),He("NumpadEnter","Enter",1,"mod",2)]),a(h,4,[pi(0,"Ins",2),He("NumpadDecimal",`.
Del`,1,"light")]),{keys:t,wells:i,plugs:l,rear:o}}function Y6(n,e,t){let i=t%16*128+64,s=Math.floor(t/16)*128+64;if(n){n.save();let r=n.createRadialGradient(i-9,s-11,4,i,s,81);r.addColorStop(0,"#fffefa"),r.addColorStop(.74,"#f6f2e9"),r.addColorStop(1,"#cfc9bd"),n.fillStyle=r,n.fillRect(i-64,s-64,128,128);for(let a=0;a<410;a++){let l=(a*83+t*41)%127,c=Math.imul(a+1,3319+t*17)%1237*.103;n.fillStyle=a%3?"#3e2e1320":"#fff4d940",n.fillRect(i-64+l,s-64+c,1.35,1.35)}n.fillStyle="#222124",n.translate(i,s),n.scale(1/e.w,1/e.h),n.textAlign="center",n.textBaseline="middle";let o=e.legend.split(`
`);o.forEach((a,l)=>{let c=o.length===2?40:a.length===1?62:a.length===2?50:40;n.font="bold "+c+"px Arial, sans-serif",n.fillText(a,0,3+(l-(o.length-1)/2)*46,e.w*103)}),n.restore()}return(r,o,a)=>{let{position:l,uv:c}=r.attributes;for(let u=0;u<l.count;u++){let h=Rr.clamp(l.getX(u)/o,-.5,.5),d=Rr.clamp(l.getY(u)/a,-.5,.5);c.setXY(u,(i+h*122)/2048,1-(s-d*122)/1024)}}}function Sd(n,e,t){let i=e==="cassette",s=i||e==="F",r=i?.164:s?.115:.084,o=i?510:t?556:s?451:471,a=i?178:t?214:s?165:188,l=H=>Wo+(Xo-H)*r,c=i?3750459:t?13289142:s?12038039:14539211,h={mod:s?11906718:12039337,light:s?15787982:15657696,accent:s?11781060:12108489},{keys:d,wells:f,plugs:m,rear:x}=q6(s,t);if(i){d.splice(66),f.pop();for(let H of[...d,...f,...m])H.x-=30;Object.assign(h,{light:11710103,mod:9012601,accent:15561524})}let g=Tt([[o-14,a-14,8,0,.4],[o-5,a-5,9,4,.75],[o-3,a-3,9,7,.5],[o,a,10,9,.8],[o,a,10,Wo-4],[o-3,a-3,9,Wo-1],[o-9,a-9,8,Wo],[o-14,a-14,6,Wo]],6,!0),p=g.attributes.position;for(let H=0;H<p.count;H++)p.getZ(H)>10&&p.setZ(H,p.getZ(H)+p.getY(H)*r);g.computeVertexNormals(),n.put(g,"resin",c,0,0,Xo,di);let b=Math.atan(r);for(let H of f){let Y=H.w,P=H.d/Math.cos(b);n.box("rubber",fu,H.x,l(H.z),H.z,Y,2.2,P,.8,[b,0,0]),H.d>=2*un&&n.put(Tt([[Y+3,P+3,4,0],[Y+2.5,P+2.5,3.5,1.8],[Y+1,P+1,3,2.2],[Y-1,P-1,2.5,2.2,.78],[Y-2,P-2,2,1,.32]],3),"resin",c,H.x,l(H.z),H.z,[b-Math.PI/2,0,0])}for(let H of m)n.box("resin",c,H.x,l(H.z)+1.1,H.z,un*1.43,3.3,un,1,[b,0,0]);if(i)Md(n,b,l);else{let H=t?193:s?163:-174,Y=t?221:s?232:218;if(n.box("steel",7697776,H,l(Y)+1,Y,61,2,13,.8,[b,0,0]),n.mark("M A G I U S",16182740,H,l(Y)+2.45,Y,50,8,[b-Math.PI/2,0,0]),!s)for(let K=0;K<3;++K){let oe=155+K*24,xe=x-25;n.box(K===0?"pilot":"enamel",6629143,oe,l(xe)+1,xe,6,2,3.7,.6,[b,0,0]),n.mark(["NUM","CAPS","SCROLL"][K],4999489,oe,l(xe-7)+.4,xe-7,17,4.8,[b-Math.PI/2,0,0])}if(t)for(let K of[-249,249]){for(let oe=0;oe<7;oe++){let xe=266+oe*6;n.box("resin",8748914,K,l(xe),xe,27,1.2,2,.3,[b,0,0])}n.box("steel",9604737,K,l(402)+1.5,402,25,8,17,2),n.box("resin",fu,K,l(402)+.5,409,16,5,8,1)}let P=Xo+a/2-13;n.mark(s?"SERIES   F   /   83":"SERIES   M   /   101",5525058,o/2-(t?88:48),l(P)+.42,P,48,5.2,[b-Math.PI/2,0,0])}let _=[-85,18,Xo-a/2];n.turn("rubber",X6,..._,[[8,-1],[8,2],[6.3,3],[6,9],[5,11],[4.4,16],[0,16]],di,16);for(let H of[5,8,11])n.turn("rubber",fu,..._,[[5,H-1],[6.8,H],[5,H+1]],di,12);let{ctx:v,map:E}=Kn(2048,1024,!0);n.finish.keycaps={roughness:.47,...E?{map:E}:{}};let C=new Map,T=new Map,I=0;d.forEach((H,Y)=>{let P=un*H.w-1.5,K=un*H.h-1.5,oe=P-(s?4.6:3.7),xe=K-(s?3.5:2.9),W=Tt([[P-1,K-1,1.5,0,.24],[P,K,1.5,1.7,.55],[P-.3,K-.3,1.4,3,.73],[oe+1.6,xe+1.5,1.6,10.1,.88],[oe+.9,xe+.9,1.6,11.4],[oe,xe,1.5,11.9],[oe-1.5,xe-1.5,1,12.1]],2,!0,H.code==="Space"?0:3),pe=W.attributes.position;for(let X=0;X<pe.count;X++){let ee=pe.getZ(X)/12,ue=H.code==="Space"?-.68*(pe.getY(X)/(xe/2))**2:.78*(pe.getX(X)/(oe/2))**2;pe.setZ(X,pe.getZ(X)+ee*ue)}W.computeVertexNormals(),Y6(v,H,Y)(W,oe,xe);let fe=b+(2-H.row)*.039;n.put(W,"keycaps",new Xe(h[H.style]).multiplyScalar(.935+.062*(Y*33%29/28)),H.x,l(H.z)+1.2,H.z,[fe-Math.PI/2,0,0]),C.set(H.code,{first:I,count:pe.count,held:new Set}),I+=pe.count});let w=s?{ControlRight:"ControlLeft",AltRight:"AltLeft",ArrowLeft:"Numpad4",ArrowRight:"Numpad6",ArrowUp:"Numpad8",ArrowDown:"Numpad2",Delete:"NumpadDecimal",Insert:"Numpad0",Home:"Numpad7",End:"Numpad1",PageUp:"Numpad9",PageDown:"Numpad3"}:{},S=s?.0048:.00365,L,z;function q(H,Y){for(let P=H.first;P<H.first+H.count;P++)L.setY(P,z[P]+Y);L.needsUpdate=!0}function U(){let H=n.mesh.keycaps;H.userData.layout=e,H.userData.keys=Array.from(C.keys()),L=H.geometry.attributes.position,L.setUsage(F1),z=Float32Array.from({length:L.count},(Y,P)=>L.getY(P))}function Z(H,Y=!0){let P=C.get(w[H]||H);if(!P)return!1;let K=!!Y,oe=P.held.size>0;return K?P.held.add(H):P.held.delete(H),oe===P.held.size>0||(q(P,K?-S:0),K?T.delete(P):T.set(P,0)),!0}function V(H){if(!(!Number.isFinite(H)||H<=0))for(let[Y,P]of T){let K=P+H,oe=s?.16:.11;if(K>=oe)q(Y,0),T.delete(Y);else{let xe=K/oe;q(Y,S*(s?.27:.18)*Math.sin(xe*Xt*1.6)*Math.exp(-4*xe)),T.set(Y,K)}}}return{bind:U,keyDown:Z,update:V,jack:_}}var qo=12884312,Bs=15187575,lc=8414276,gu=2434601,Z6=8947332,wd=[0,0,-Math.PI/2];function Td(n,e,t,i){n.turn("rubber",gu,e,0,t,[[0,0],[96,0],[99,2],[99,6],[95,10]],null,64),n.turn(i?"gold":"enamel",i?qo:3158840,e,0,t,[[94,5],[101,7],[101,10],[98,13],[89,15],[88,17],[89,19],[85,23],[77,26],[57,30],[40,31],[0,31]],null,64),n.turn("gold",i?Bs:lc,e,0,t,[[88,16],[90,17],[90,18],[88,19]],null,64),n.tube("rubber",gu,3.2,[[e,7,t-91],[e-30,4,t-158],[e-131,3.3,t-204],[e-160,3.3,t-337],[e-118,3.3,-493],[e-143,4,-648]])}function J6(n,e,t,i){let s=new Uint8Array(8192);for(let u=0;u<32;u++)for(let h=0;h<64;h++){let d=Math.abs(h/31.5-1),f=Math.abs(u/15.5-1),m=4*(u*64+h),x=(1-.89*d**4)*(1-.78*f**6);s[m]=s[m+1]=s[m+2]=18+Math.round(237*x),s[m+3]=255}let r=new ji(s,64,32);r.magFilter=r.minFilter=Gt,r.needsUpdate=!0,n.finish.jade.emissiveMap=r;let o=44,a=[[-142,.015],[-142,.79],[-141.5,.86],[-140,.91],[-137,.95],[-132,.98],[-123,1],[-104,1.01],[0,1.015]];a.push(...a.slice(0,-1).reverse().map(([u,h])=>[-u,h]));let l=(u,h,d,f)=>{let m=f?.955:1;return[u*(f?.978:1),h*Math.cos(d)*70*m,h*Math.sin(d)*81*m]},c=1.94;for(let u of[!1,!0]){let h=[],d=[],f=[],m=[];a.forEach(([x,g],p)=>{for(let b=0;b<=o;++b){let _=(2*b/o-1)*c;if(h.push(...l(x,g,_,u)),m.push(.5+x/284,b/o),f.push((.6+.4*g)*(1-.38*(Math.abs(_)/c)**4)),b&&p){let v=p*(o+1)+b,E=v-o-1;u?d.push(E-1,v-1,v,E-1,v,E):d.push(E-1,E,v,E-1,v,v-1)}}}),n.put(au(h,d,m,f),u?"bulb":"jade",u?15785915:297312,e,t,i)}for(let u of[-1,1]){let h=a.map(([f,m])=>l(f,m,u*c,!1)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("jade",288068,3.2,h,44);let d=a.map(([f,m])=>l(f,m,u*c,!0)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("bulb",16772308,1.8,d,44)}}function $6(n){Td(n,-562,-5,!0),n.turn("gold",qo,-562,0,-5,[[42,30],[43,33],[40,36],[28,38],[24,42],[21,48],[17,61],[16,63],[16,71],[12,72],[10,78],[10,252],[13,253],[14,256],[14,262],[18,268],[21,274],[22,283],[20,292],[13,299],[0,301]],null,44);for(let o of[61,71,253,261])n.turn("gold",Bs,-562,o,-5,[[12,-2],[17,-1],[17,1],[12,2]]);for(let o of[-1,1]){let a=[[0,281],[51,286],[110,307],[144,341],[156,383],[157,425]];n.tube("gold",qo,6.5,a.map(([l,c])=>[-562+o*l,c,-5]),42,12),n.turn("gold",qo,-562,425,-5,[[15,140],[16,143],[16,145],[11,147],[11,151],[14,153],[14,160],[11,164],[0,164]],[0,0,-o*Math.PI/2]),n.turn("gold",Bs,-562,425,-5,[[7,163],[7,171],[5,173],[0,173]],[0,0,-o*Math.PI/2],8)}J6(n,-562,425,-5),n.turn("bulb",16772304,-562,430,-5,[[0,-91],[14,-88],[22,-80],[25,-68],[25,68],[22,80],[14,88],[0,91]],wd),n.turn("gold",lc,-562,430,-5,[[22,87],[22,106],[16,109],[16,141]],wd);for(let o of[-1,1])for(let a of[142,149])n.turn("gold",Bs,-562,425,-5,[[11,a],[17,a+1],[16,a+3],[11,a+4]],[0,0,-o*Math.PI/2],40);let s=-461,r=37;n.tube("gold",lc,.74,[[s,445,r],[s,335,r],[s,263,r]],6,5);for(let o=0;o<29;o++)n.put(new As(1.86,6,4),"gold",Bs,s,408-o*5,r);return n.turn("gold",Bs,s,262,r,[[0,-20],[4,-18],[6,-12],[5,-4],[2,0],[2,6],[0,6]]),tn(-562,377,11)}function K6(n){Td(n,-599,-75,!1),n.box("rubber",gu,-591,31,-19,23,8,34,3),n.box("enamel",10763814,-591,36,-19,18,8,26,2,[-.18,0,0]),n.turn("steel",Z6,-599,0,-75,[[27,30],[27,34],[18,39],[15,43],[15,87],[13,91],[10,92],[10,102]]);let i=tn(-510,496,34),s=new Dn([tn(-599,87,-75),tn(-619,243,-87),tn(-640,418,-59),tn(-606,505,-40),tn(-542,531,3),i]),r=new Zn(s,308,10,12),o=r.attributes.position;for(let u=0;u<=308;u+=2){let h=s.getPointAt(u/308);for(let d=u*13;d<u*13+13;d++){let f=tn().fromBufferAttribute(o,d).lerp(h,.145);o.setXYZ(d,f.x,f.y,f.z)}}r.computeVertexNormals(),n.put(r,"steel",5856094);let a=tn(-.52,.743,-.426).normalize(),l=new Ln().setFromUnitVectors(tn(0,1,0),a),c=(u,h,d)=>n.turn(u,h,i.x,i.y,i.z,d,l,64);c("gold",qo,[[20,-8],[20,10],[17,15],[11,16],[8,9]]),c("enamel",4289641,[[92,-155],[93,-151],[91,-148],[87,-144],[86,-132],[78,-102],[68,-82],[56,-68],[39,-57],[36,-52],[36,-10],[32,-4],[22,-2],[13,-2]]);for(let u of[-51,-46,-11])c("gold",lc,[[35,u],[37,u-.5],[37,u+1.5],[35,u+2]]);for(let u=0;u<20;u++){let h=Xt*u/20,d=tn(35.9*Math.sin(h),-30,35.9*Math.cos(h)).applyQuaternion(l).add(i),f=l.clone().multiply(new Ln().setFromAxisAngle(tn(0,1,0),h));n.box("rubber",1515037,d.x,d.y,d.z,3.8,20,1.45,.64,f)}return c("enamel",2381648,[[86,-139],[89,-140],[90,-142],[89,-144],[87,-145]]),c("gold",Bs,[[88,-157],[93,-156],[94,-152],[92,-149],[87,-152]]),c("bulb",15261899,[[14,-49],[48,-71],[64,-84],[76,-111],[88,-155]]),c("bulb",16770753,[[0,-163],[14,-159],[27,-149],[32,-132],[32,-119],[28,-108],[18,-97],[15,-90],[15,-57]]),i.clone().addScaledVector(a,-183)}function Ed(n,e){let t=(e==="task"?K6:$6)(n).multiplyScalar(.001);function i(s){let r=s===!0?1:Math.max(0,Number(s)||0);n.mesh.bulb.material.emissiveIntensity=1.8*r,n.mesh.jade&&(n.mesh.jade.material.emissiveIntensity=.49*r)}return{position:t,setLamp:i}}function Ad({device:n="tv",color:e,lamp:t="banker",keyboard:i="F",screenMaterial:s,staged:r=!1}={}){let o=new is,a=o.group;o.staged=r;let l=e??(n==="tv"?7824985:13420207),c=new Map;function u(T,I,w,S=0,L=0,z=1){let q=new st().makeTranslation(T,0,I).multiply(new st().makeRotationY(w)).multiply(new st().makeScale(z,z,z)).multiply(new st().makeTranslation(-S,0,-L));for(let[Z,V]of o.batches){for(let H=c.get(Z)||0;H<V.length;++H)V[H].applyMatrix4(q);c.set(Z,V.length)}let U=q.clone();return U.elements[12]/=1e3,U.elements[14]/=1e3,U}let h=bd(o,n,l,s??new ut({color:1649190,roughness:.13,metalness:.16})),d=r?u(-302,94,.435):new st;r&&h.applyMatrix4(d);let f=Sd(o,i,n==="portable"),m=r?u(248,313,-.105,0,300,n==="portable"?1:1.14):d,x=Ed(o,t);if(r){let T=t==="banker"?u(177,-154,-.16,-562,-5,.9):u(104,-108,.12,-599,-75,1.02);x.position.applyMatrix4(T)}yd(o,d,m,f.jack,n==="tv",i==="cassette"),o.bake(),f.bind();let g=[],p=h.quaternion.clone();for(let T of["size","font","phosphor"]){let I=o.mesh[T];if(!I)continue;let w=new O(...Vi[T].center).multiplyScalar(.001).applyMatrix4(d);I.geometry.translate(-w.x,-w.y,-w.z),I.geometry.applyQuaternion(p.clone().invert()),I.position.copy(w),g.push({id:T,obj:I})}function b(T){for(let{id:I,obj:w}of g)w.quaternion.copy(p),w.rotateZ(eh(I,T[I]))}x.setLamp(!0);let _=Object.values(o.mesh).concat(h),v=new Set(_.map(T=>T.geometry));for(let{material:T}of _)if(T!==s){v.add(T);for(let I of Object.values(T))I?.isTexture&&v.add(I)}let E=!1;function C(){if(!E){E=!0;for(let T of v)T.dispose();v.clear(),a.removeFromParent(),a.remove(..._)}}return{group:a,screen:h,receiver:d,board:m,tune:b,transport(T){o.mesh.tapeLed&&(o.mesh.tapeLed.material.emissiveIntensity=T?6:.06)},lampPoint:x.position,keyDown:f.keyDown,update:f.update,setLamp:x.setLamp,dispose:C}}var Cd=["M108 194 H357 L349 386 C316 383 280 371 248 350 C214 329 188 300 169 242 L128 231 C116 228 108 218 108 204 Z M204 223 C224 221 259 222 300 226 L235 254 C216 262 204 253 203 241 C202 232 207 227 218 225 Z M236 274 L310 246 L259 311 C249 324 233 322 227 310 C222 299 225 287 236 274 Z M283 292 L330 251 L307 343 C303 359 289 363 279 355 C270 348 270 335 276 321 Z","M383 194 H632 V204 C632 218 624 228 612 231 L571 242 C552 300 526 329 492 350 C460 371 424 383 391 386 Z M536 223 C516 221 481 222 440 226 L505 254 C524 262 536 253 537 241 C538 232 533 227 522 225 Z M504 274 L430 246 L481 311 C491 324 507 322 513 310 C518 299 515 287 504 274 Z M457 292 L410 251 L433 343 C437 359 451 363 461 355 C470 348 470 335 464 321 Z","M366 60 L374 60 L388 390 H352 Z","M352 390 H388 L399 571 L370 594 L341 571 Z","M354 594 H386 L385 617 H355 Z","M334 617 H406 V631 H334 Z","M320 631 H420 V644 H320 Z","M351 398 L359 398 L357 553 L348 553 Z","M363 398 L369 398 L369 553 L361 553 Z","M371 398 L377 398 L379 553 L371 553 Z","M381 398 L389 398 L392 553 L383 553 Z","M366 60 L370 45 L374 60 Z"],Rd=["M17.697 6.15H29.447Q35.797 6.15 37.756 9.4Q38.824 11.2 39.938 19.6L44.046 50.85L62.309 17.15Q65.584 11.15 70.019 8.4Q73.747 6.15 79.797 6.15H89.397L74.89 74.4H61.24L72.633 20.8L43.54 74.4H33.79L28.095 21.45L16.84 74.4H3.19ZM126.199 56.45H108.599L106.807 48.65L92.884 74.4H77.734L115.491 6.15H122.441Q126.341 6.15 130.266 8.15Q134.698 10.35 135.816 18.5L143.734 74.4H128.434ZM107.779 46.9H125.029L123.939 38.15L121.856 20.9ZM209.891 16.0H186.441Q179.541 16.0 178.296 16.45Q175.715 17.3 173.626 19.6Q170.311 23.2 169.259 28.15L164.434 50.85Q163.169 56.8 163.978 60.05Q164.327 61.7 165.651 63.0Q167.765 65.05 170.765 65.05H177.765Q181.915 65.05 184.579 62.4Q186.604 60.4 187.167 57.75L189.473 46.9H176.673L175.003 37.35H205.153L200.254 60.4Q198.373 69.25 191.206 72.15Q185.185 74.6 177.285 74.6H168.285Q152.585 74.6 150.107 66.5Q148.562 61.3 150.369 52.8L155.343 29.4Q158.457 14.75 167.044 9.4Q171.721 6.45 179.321 6.45H202.121Q209.621 6.45 209.891 16.0ZM215.893 74.3H202.243L216.697 6.3H230.347ZM234.262 6.2H247.912L237.731 54.1Q236.509 59.85 238.28 62.1Q240.073 64.25 243.117 64.75Q243.985 64.9 247.185 64.9H249.585Q254.485 64.9 256.919 63.8Q259.745 62.5 261.12 60.5Q262.77 58.15 263.631 54.1L273.791 6.3H287.441L276.898 55.9Q274.411 67.6 264.765 72.05Q261.768 73.45 258.587 73.95Q255.405 74.45 249.555 74.45H243.155Q235.605 74.45 232.547 73.55Q227.065 72.05 224.797 67.9Q222.168 63.1 223.698 55.9ZM277.011 64.75H303.361Q310.711 64.75 312.961 62.4Q314.611 60.75 315.919 54.6Q317.725 46.1 316.755 44.55Q315.931 43.25 312.281 43.25H297.531Q287.731 43.25 285.281 39.25Q283.018 35.55 284.882 27.25Q285.719 23.55 285.931 22.55Q287.121 16.95 289.138 14.05Q292.601 9.05 297.691 7.45Q301.806 6.2 309.006 6.2H328.156Q335.656 6.2 335.927 15.75H308.827Q303.627 15.75 301.559 17.95Q300.079 19.5 298.9 25.05Q297.933 29.6 298.389 31.45Q298.961 33.7 304.411 33.7H320.311Q331.161 33.7 331.539 41.8Q331.702 44.8 329.895 53.3Q327.992 62.25 326.669 64.95Q324.359 69.7 318.006 72.3Q313.231 74.3 304.331 74.3H284.781Q277.281 74.3 277.011 64.75Z","M107.097 85.15H120.747L108.27 143.85H140.17L138.14 153.4H106.24Q100.49 153.4 98.421 152.55Q93.217 150.45 95.034 141.9ZM157.055 153.3H143.405L157.859 85.3H171.509ZM161.528 153.4 176.035 85.15H187.835Q192.435 85.15 193.851 86.25Q195.654 87.65 196.806 93.05L205.703 134.7L216.235 85.15H229.185L214.678 153.4L201.649 153.3Q198.949 153.3 197.314 151.35Q195.886 149.6 194.478 143.05L185.52 101.45L174.478 153.4ZM240.417 111.55H250.767L270.897 85.3H285.797L260.511 118.4L271.311 153.45H256.661L247.738 121.1H238.388L231.511 153.45H217.861L232.347 85.3H245.997Z"];function Id(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function cc(n,e=!1){let t="#fff6db",i="#093e3d",s="#997043";n.fillStyle=t,n.fillRect(0,0,1536,512);for(let[r,o,a]of[[22,7,i],[35,3,s],[459,3,s],[468,9,i]])n.fillStyle=a,n.fillRect(0,r,1536,o);if(n.save(),e===!0){n.restore();return}n.translate(768,48),n.scale(.38,.38),n.translate(-370,0),n.lineWidth=3,n.lineJoin="round",n.strokeStyle=i,Cd.forEach((r,o)=>{let a=new Path2D(r);n.fillStyle=o>=7&&o<11?t:i,n.fill(a,"evenodd"),o<7&&n.stroke(a)}),n.restore(),n.save(),n.translate(768-341.927/2,296),Rd.forEach((r,o)=>{n.fillStyle=o?"#196958":i,n.fill(new Path2D(r))}),n.restore()}function uc(n){let e=Id(108);n.fillStyle="#713a21",n.fillRect(0,0,512,96);for(let t=0;t<360;t++){let i=e()*110-7;n.strokeStyle=e()<.5?"#1b090733":"#ffc68d29",n.lineWidth=.4+e()*1.5,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,i+4*Math.sin(.012*s+i*.065)+.4*Math.cos(s*.1+i));n.stroke()}}function Pd(n,e){let t=n.getContext("2d"),{width:i,height:s}=n,r=e===1,o=Id(613+e),a=s*.61,l=i*(r?.36:.63),c=s*(r?.39:.26);function u(d,f,m){let x=t.createLinearGradient(0,d,0,f);m.forEach((g,p)=>x.addColorStop(p/(m.length-1),g)),t.fillStyle=x,t.fillRect(0,d,i,f-d)}function h(d,f){t.fillStyle=d,t.beginPath();for(let[m,x]of f)t.lineTo(m,x);t.closePath(),t.fill()}if(t.save(),u(0,s,r?["#5b4264","#ed8670","#ffe69a","#f28b62"]:["#142040","#317997","#e4e6bb","#426b80"]),!r){t.fillStyle="#fff2ca";for(let d=0;d<80;d++)t.fillRect(o()*i,o()*s*.41,2,2)}t.beginPath(),t.arc(l,c,r?64:44,0,Math.PI*2),t.fillStyle=r?"#ffe9aa":"#fff6d8",t.fill();for(let d=0;d<27;d++)t.fillStyle=r?"#ffe3ba38":"#e5faff22",t.fillRect(o()*i-80,o()*s*.45,o()*220+20,1+o()*7);for(let d=0;d<3;d++){let f=[[0,a+1]];for(let m=0;m<i+83;m+=82)f.push([m,a-(1-d*.29)*(o()*.15+.057)*s]);f.push([i,a+1]),h((r?["#bb6968","#834768","#553458"]:["#6597a3","#3b637e","#274258"])[d],f)}u(a,s,r?["#ffc088","#80445f"]:["#8dced1","#1d395f"]);for(let d=0;d<390;d++){let f=o()*i,m=o()*(s-a);t.fillStyle=Math.abs(f-l)<14+o()*57?"#fff5c3c4":"#241f501f",t.fillRect(f-16,a+m,o()*48+4,o()*3+1)}if(r){h("#302138",[[0,s],[0,397],[289,412],[475,355],[i,322],[i,s]]);for(let d=0;d<3;d++){let f=71+226*d,m=282-67*d;t.fillStyle="#302138",t.fillRect(f-5,m,10,s-m),t.fillRect(f-34,m+12,68,6);for(let x of[-23,23])t.beginPath(),t.strokeStyle="#302138",t.lineWidth=2.8,t.moveTo(f+x,m+10),t.quadraticCurveTo(f+x+119,m+48,f+x+226,m-57),t.stroke()}}else{h("#142b3a",[[0,s],[0,375],[113,419],[261,500],[i,611],[i,s]]),h("#224459",[[i,366],[425,374],[373,414],[i,438]]),h("#ffe5ae",[[424,380],[432,280],[450,280],[459,381]]),t.fillStyle="#b04a34",t.fillRect(429,317,24,21),t.fillStyle="#162d40",t.fillRect(421,256,40,30),t.fillStyle="#fff4af",t.fillRect(427,258,28,21),h("#162d40",[[416,256],[441,233],[466,256]]);for(let d=0;d<21;d++){let f=o()*250,m=400+f*.49,x=40+o()*(252-f*.8);for(let g=0;g<4;g++){let p=m-g*x*.2,b=x*(.22-g*.035);h("#142b3a",[[f-b,p],[f,p-x*.52],[f+b,p]])}}}t.restore()}var j6={index:"Choose the left or right frame, or the mug.",type:"Choose a PNG, JPEG or WebP photograph.",size:"Choose a non-empty image of at most 8 MiB.",decode:"This image could not be opened. Try a different photograph.",storage:"Local photo storage is unavailable. The previous print is unchanged.",disposed:"The desk is closed."},Qn=n=>Object.assign(new Error(j6[n]),{code:n}),Ld=new Map([["image/png",[137,80,78,71,13,10,26,10]],["image/jpeg",[255,216,255]],["image/webp",[82,73,70,70,null,null,null,null,87,69,66,80]]]);async function Q6(n,{width:e,height:t}){if(!(n instanceof Blob)||!Ld.has(n.type))throw Qn("type");if(!n.size||n.size>8*1024*1024)throw Qn("size");let i=await n.slice(0,12).arrayBuffer().catch(()=>{throw Qn("decode")}),s=new Uint8Array(i);if(!Ld.get(n.type).every((o,a)=>o===null||s[a]===o))throw Qn("type");let r;try{r=await createImageBitmap(n,{imageOrientation:"from-image"});let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),l=Math.min(r.width/e,r.height/t),c=e*l,u=t*l;if(a.fillStyle="#fff6db",a.fillRect(0,0,e,t),a.imageSmoothingQuality="high",e===1536){cc(a,!0);let h=Math.min(440/r.width,392/r.height),d=r.width*h,f=r.height*h;a.drawImage(r,0,0,r.width,r.height,(e-d)/2,250-f/2,d,f)}else a.drawImage(r,(r.width-c)/2,(r.height-u)/2,c,u,0,0,e,t);return a.getImageData(0,0,e,t).data}catch{throw Qn("decode")}finally{r?.close()}}function e4(){return new Promise((n,e)=>{let t=indexedDB.open("magius-nightdesk-album",1);t.onupgradeneeded=()=>t.result.createObjectStore("prints");let i=!1;t.onerror=t.onblocked=()=>{i=!0,e(Qn("storage"))},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>s.close(),i?s.close():n(s)}}).catch(()=>null)}function Dd(n,e){let t=e4(),i=new Set,s=!1;function r(){if(s)throw Qn("disposed")}async function o(h,d){let f=await t;if(r(),!f)throw Qn("storage");try{return await new Promise((m,x)=>{let g=f.transaction("prints",d===void 0?"readonly":"readwrite");i.add(g);let p=g.objectStore("prints");g.onabort=()=>{i.delete(g),x(Qn("storage"))};let b=d===void 0?p.get(h):d===null?p.delete(h):p.put(d,h);g.oncomplete=()=>{i.delete(g),m(b.result)}})}catch{throw r(),Qn("storage")}}function a(h,d){r();let f=n[h],m=f.image;if(d===null)e(m,h);else{if(!(d instanceof Uint8ClampedArray)||d.length!==4*m.width*m.height)return;let x=m.getContext("2d"),g=x.createImageData(m.width,m.height);g.data.set(d),x.putImageData(g,0,0)}f.needsUpdate=!0}let l=n.map((h,d)=>o(d).then(f=>a(d,f)).catch(()=>{}));async function c(h,d){if(r(),!Number.isInteger(h)||h<0||h>=n.length)throw Qn("index");let f=l[h].then(async()=>{r();let m=d===null?null:await Q6(d,n[h].image);await o(h,m),a(h,m)});return l[h]=f.catch(()=>{}),f}function u(){s=!0;for(let h of i)try{h.abort()}catch{}i.clear(),t.then(h=>h?.close())}return{setPhoto:c,dispose:u}}function xu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),i);let s=new qn(i);return s.colorSpace=Ft,s.anisotropy=4,s}function Fi(n,e,t,i,s=0,r=0,o=0){let a=new $e(t,i);return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function Ud(n){return new Yn(n.map(([e,t])=>new Se(e,t)),80,-Math.PI)}function t4(n){let e=new jt;e.name="MAGIUS LINK / Porcelain",e.position.set(.232,0,.013),e.rotation.y=-.14,n.add(e);let t=[[0,.002],[.037,.002],[.039,1e-4],[.043,1e-4],[.045,.004],[.051,.007],[.054,.012],[.055,.018],[.058,.112],[.058,.12],[.057,.122],[.055,.123],[.053,.122],[.052,.12],[.051,.018],[.048,.013],[.043,.011],[0,.011]],i=Ud(t),{uv:s}=i.attributes;for(let l=0;l<s.count;l++){let c=l%t.length;s.setXY(l,s.getX(l),c>11?1:t[c][1]/.123)}let r={roughness:.23,metalness:0},o=xu(1536,512,cc);Fi(e,"Winged lance / MAGIUS LINK",i,new ut({...r,map:o}));let a=new Dn([[-.053,.095],[-.073,.098],[-.088,.09],[-.091,.073],[-.085,.056],[-.071,.039],[-.052,.032]].map(([l,c])=>new O(l,c,0)));return Fi(e,"Loop handle",new Zn(a,36,.0065,12,!1),new ut({...r,color:16774875})),Fi(e,"Gilt lip",new Io(.055,.00105,8,80),new ut({color:15185503,metalness:.83,roughness:.24}),0,.1227).rotation.x=Math.PI/2,Fi(e,"Amber tea",Ud([[.052,.117],[.051,.116],[.049,.1155],[0,.1155]]),new wr({color:8204555,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:5249797,emissiveIntensity:.27})),o}function Nd(n,e,t){let i=[],s=[],r=[];for(let a=0;a<4;a++)for(let l=0;l<t.length;l++){let[c,u]=t[l],h=n/2-c,d=e/2-c,f=[[-h,-d],[h,-d],[h,d],[-h,d]],m=i.length/3,x=l/(t.length-1);i.push(...f[a],u,...f[(a+1)%4],u),s.push(0,x,1,x),l&&r.push(m-2,m-1,m+1,m-2,m+1,m)}let o=new xt;return o.setAttribute("position",new nt(i,3)),o.setAttribute("uv",new nt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function n4(n,e,t,i){let s=new jt,r=new jt,[o,a]=e?[640,480]:[512,640],l=o/4e3,c=a/4e3,u=l+.038,h=c+.038;s.name=e?"Right / Copper":"Left / Walnut",e?s.position.set(.62,0,-.142):s.position.set(.412,0,-.076),s.rotation.y=e?-.5:-.24,n.add(s),Fi(s,"Plinth",new Fn(u*.86,.01,.052,2,.003),t,0,.005),r.rotation.x=-.14,r.position.set(0,.008+h/2*Math.cos(.14),-h/2*Math.sin(.14)),s.add(r),Fi(r,"Mitred rails",Nd(u,h,[[0,-.009],[0,.006],[.001,.009],[.003,.01],[.008,.01],[.011,.007],[.012,.005],[.012,0]]),e?i:t),Fi(r,"Inlay",Nd(u,h,[[.004,.0099],[.005,.0108],[.006,.0108],[.007,.0099]]),e?t:i).castShadow=!1,Fi(r,"Ivory mount",new Ct(u-.018,h-.018,.011),new ut({color:15390383,roughness:.91}),0,0,-.0035);let f=xu(o,a,(x,g)=>Pd(g,e)),m=Fi(r,"Print",new It(l,c),new wr({map:f,roughness:.72,clearcoat:.3,clearcoatRoughness:.19,emissive:16777215,emissiveMap:f,emissiveIntensity:.18}),0,0,.0026);return m.userData.photoIndex=e,m.castShadow=!1,f}function Fd(n){let e=new jt;e.name="Desk keepsakes";let t=t4(e),i=xu(512,96,uc),s=new ut({map:i,bumpMap:i,bumpScale:35e-5,roughness:.4}),r=new ut({color:15113569,metalness:.71,roughness:.33}),o=[0,1].map(u=>n4(e,u,s,r));o.push(t);let a=o.map(({image:u})=>u.getContext("2d").getImageData(0,0,u.width,u.height)),l=Dd(o,(u,h)=>u.getContext("2d").putImageData(a[h],0,0));n.add(e);function c(){l.dispose(),e.removeFromParent();let u=new Set;e.traverse(h=>{h.isMesh&&(u.add(h.geometry),u.add(h.material),h.material.map&&u.add(h.material.map))});for(let h of u)h.dispose();e.clear()}return{setPhoto:l.setPhoto,prints:o,dispose:c}}function Od(){let n=document.createElement("canvas");n.width=320,n.height=240;let e=n.getContext("2d");function t(l,c,u,h,d){e.fillStyle=l,e.fillRect(c,u,h,d)}let i="#07101c",s="#47d5d3",r="#ff9254",o="#ffe8a6",a=["#142042","#203568","#3f5b88","#93778d","#dd7665","#ff9953","#ffc66d"];t(i,0,0,320,240);for(let l=0;l<110;l++)t(a[Math.floor(l/16)],16,24+l,288,1);for(let l=0;l<83;l++)t(l%2?o:s,17+l*947%282,25+l*733%51,1,1);for(let l=-31;l<=31;l++){let c=Math.round(Math.sqrt(961-l*l));(l<0||l%4)&&t(o,203-c,86+l,2*c,1)}for(let l=16;l<304;l++){let c=Math.floor(110+7*Math.sin(l*.076)+9*Math.cos(l*.033));t("#38405b",l,c,1,147-c);let u=12+Math.floor(l/9)*131%27;if(t("#0c1e34",l,147-u,1,u),l%6<2)for(let h=2;h<u-4;h+=6)l*h%11>5&&t(r,l,146-h,1,2)}for(let l=0;l<4;l++){let c=38+72*l,u=80+l*7;t(i,c,u,3,155-u),t(i,c-9,u+7,21,3);for(let h=0;h<2;h++)for(let d=0;d<72&&l<3;d++)t(i,c+d,Math.round(u+7+4*h+7*d/72+11*Math.sin(d/72*Math.PI)),1,1)}t(i,16,146,288,73);for(let l=0;l<43;l++){let c=Math.round(Math.max(0,21-Math.abs(l-21)));t(s,l+59,114-c,1,12+c),t(i,l+59,115-c,1,11+c)}t(s,63,118,36,22),t(i,65,120,32,20),t(r,69,123,24,16);for(let l=71;l<=88;l+=8)t(i,l,126,4,9);return e.fillStyle=o,e.font="900 30px monospace",e.fillText("N I G H T D E S K",31,176,258),t(s,32,185,256,1),n}function kd(n,e,t,i,s,r){let o=t/56;n.save(),n.imageSmoothingEnabled=!1,n.fillStyle="#050910",n.fillRect(0,0,1280,960);let a=r?0:Math.min(1,o*5);for(let c=0;c<960;c+=24)n.fillStyle=(Math.floor(c/24)+(r?0:t>>2))%2?"#ee622d":"#ffd584",n.fillRect(0,c,1280,24);n.fillStyle="#050810",n.fillRect(64,58,1152,844);let l=r?190:Math.min(190,Math.max(0,Math.floor((o-.1)*338)));l>0&&n.drawImage(e,16,16,288,l,64,64,1152,l*4),n.font="44px "+s,n.fillStyle="#8cfff6",n.fillText("M-84  /  "+i.boot,128,834,753),n.fillText(Math.floor(100*o)+"%",1012,834),n.fillStyle="#ffe9b5",n.fillRect(128,852,1024*o,9),a<1&&!r&&(n.fillStyle="#ffe2ad",n.fillRect(0,460,1280,7)),n.restore()}function Bd(n,e=0){let t=Math.floor(n/4.65),i=n-t*4.65,s=l=>Math.abs(Math.sin(91.317*t+e+l)*7452.418)%1,r=i-.08-.54*s(1),o=1.43+.62*s(2);if(r<0)return-1;if(r<=o){let l=r/o;return 1-l-.033*Math.sin(l*6.283185)*Math.sin(e+t*9.33)}let a=(r-o-.18)/.86;return s(3)>.58&&a>=0&&a<1?a:-1}var i4=`
 varying vec2 v;
 void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,s4=`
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
 }`;function zd(n){let e=[0,1].map(()=>new ln(1280,960,{depthBuffer:!1,stencilBuffer:!1}));Object.assign(n,{fieldIndex:{value:0},previous:{value:null},decay:{value:0},raster:{value:null},touch:{value:0}});let t=new Rt({uniforms:n,vertexShader:i4,fragmentShader:s4,depthTest:!1,depthWrite:!1}),i=new $e(new It(2,2),t);i.frustumCulled=!1;let s=new Li(-1,1,1,-1,0,1),r=0,o=0,a=-1/0,l=-1/0;function c(u,h){let d=u.getRenderTarget();n.previous.value=e[1-r].texture,n.fieldIndex.value=o++%16384,n.decay.value=n.steady.value||!n.fringe.value?0:Math.exp(-Math.max(0,h-a)/67),n.touch.value=Math.exp(-Math.max(0,h-l)/145),u.setRenderTarget(e[r]),u.render(i,s),u.setRenderTarget(d),n.raster.value=e[r].texture,a=h,r=1-r}return{draw:c,hit(){l=performance.now()},dispose(){e.forEach(u=>u.dispose()),i.geometry.dispose(),t.dispose()}}}function r4(n,e){let t=[],i=0;for(let[s,r]of n.entries()){for(let o of Array.from(r))t.push({glyph:o,i:s,at:i}),i+=e*(/[，。？！：、；….,?!:;]/u.test(o)?3.1:/[\x00-\x7f]/.test(o)?.6:1);i+=e*1.35}return t}function Vd(){let n=document.createElement("canvas");n.width=1280,n.height=960;let e=n.getContext("2d"),t=Od(),i=new qn(n);i.minFilter=Gt,i.generateMipmaps=!1;let s=Math.random()*200,r={sweep:{value:-1},warm:{value:0},face:{value:i},time:{value:0},pulse:{value:0},steady:{value:0},day:{value:0},power:{value:1},lock:{value:-1},lamp:{value:0},sky:{value:new Xe},lampPos:{value:new O}};for(let T of["scan","curve","sync","fringe","bloom","grain","shade"])r[T]={value:0};let o=zd(r),a=new Rt({uniforms:r,vertexShader:`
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
  }`}),l,c=0,u="",h,d,f=-1,m="",x,g=0,p=-1,b=!1;function _(T){let I=[];for(let w of T.split(`
`)){let S="",L=/^[。、，？！：；…」』）.,!?:;]/u;for(let z of w.match(/[A-Za-z0-9’'-]+\s?|./gu)||[])for(S&&e.measureText(S+z).width>1090&&!L.test(z)&&(I.push(S),S=""),S+=z;e.measureText(S).width>1140&&!L.test(z);){let q=Array.from(S),U=q.length-1;for(;U>1&&e.measureText(q.slice(0,U).join("")).width>1100;)U--;I.push(q.slice(0,U).join("")),S=q.slice(U).join("")}I.push(S)}return I}function v(T){T.reply!==l&&(l=T.reply,c=performance.now(),u=""),d=T,r.warm.value=+(T.phosphor==="amber");let{size:I=60,lang:w,text:S,page:L=0}=d,z=(w==="ja"?"MagiJP":"MagiCN")+', Consolas, "Microsoft YaHei", "Yu Gothic", monospace';h={pixel:z,sans:'"Microsoft YaHei", "Yu Gothic", sans-serif',serif:'SimSun, "Yu Mincho", serif',mono:'Consolas, "NSimSun", monospace'}[T.font]||z;let q=JSON.stringify([T.node,T.turn,T.title,S,L,w,I,h,T.rate,document.fonts.status]);if(q!==m){e.font=I+"px "+h;let U=_(S),Z=Math.round(I*1.32),V=Math.max(1,Math.floor(564/Z)),H=T.follow?Math.ceil(U.length/V)-1:L,Y=U.slice(H*V,H*V+V);x={activePage:H,rows:Y,lead:Z,pages:Math.ceil(U.length/V),events:r4(Y,T.rate)},g=performance.now(),b=!!T.live||!T.rate||!!r.steady.value||!!T.command,m=q}return(T.command||T.reply)&&(b=!0),p=-1,f<0&&E(performance.now()),x.pages}function E(T){if(f>=0||!x)return;let{title:I,command:w,info:S,phosphor:L,page:z=0,size:q}=d,{events:U,pages:Z,rows:V,lead:H,activePage:Y}=x,P=T-g,K=U.length;if(!b&&!r.steady.value)for(;K>0&&U[K-1].at>P;)K--;K===U.length&&(b=!0);let oe=d.reply,xe=oe?Array.from(oe.body).slice(0,r.steady.value||!d.rate?1/0:Math.floor((T-c)/Math.min(34,d.rate))+1).join(""):"",W=!!w||r.steady.value||Math.floor(T/535)%2===0,pe=xe+"|"+!!W;if(K===p&&u===pe)return;u=pe,p=K;let fe=V.map(()=>""),[X,ee]=bi[L]||bi.green;for(let ye=0;ye<K;ye++){let Ie=U[ye];fe[Ie.i]+=Ie.glyph}e.shadowBlur=0,e.fillStyle=ee,e.fillRect(0,0,1280,960),e.fillStyle=X,e.fillRect(77,68,1126,67),e.fillStyle="#0d0a0a",e.font="46px "+h,e.fillText("▸ "+I,98,117,850),e.fillText(String(Y+1).padStart(2,"0")+" / "+String(Z).padStart(2,"0"),985,117,205),e.fillStyle=X,e.font=q+"px "+h,e.shadowColor=X,e.shadowBlur=6*r.bloom.value;let ue=oe?Math.max(0,156+q+Math.max(0,V.length-1)*H-582):0;e.save(),e.beginPath(),e.rect(72,142,1136,565),e.clip(),fe.forEach((ye,Ie)=>e.fillText(ye,84,156+q+Ie*H-ue,1124)),e.restore(),oe&&(e.fillStyle="#ecf5ff",e.font="44px "+h,e.fillText("> "+oe.echo,85,649,1100),e.fillStyle=X,e.font="50px "+h,e.fillText(xe,85,722,1100)),e.font="39px "+h,(!oe||d.tips)&&e.fillText(S,86,776,1090),e.shadowBlur=0,e.fillStyle="#31383b",e.fillRect(79,801,1122,98),e.fillStyle=X,e.fillRect(79,797,1122,5),e.fillRect(79,898,1122,4),e.fillStyle="#f1fbff",e.shadowColor="#86cfff",e.shadowBlur=6*r.bloom.value,e.font=Math.min(q,69)+"px "+h;let me="> "+Array.from(w).slice(-20).join("");e.fillText(me,84,877,1054),W&&e.fillRect(88+Math.min(1054,e.measureText(me).width),879-Math.min(q,69)*.83,Math.min(q*.47,28),Math.min(q,69)*.85),i.needsUpdate=!0}function C(T,I){r.sweep.value=Bd(I/1e3,s);let w=Math.floor(T*56);if(r.lock.value=T<0?-1:T*2.8,!!d){if(w<0){f>=0&&(g=I,p=-1,b=!!d.live||!d.rate||!!d.command),f=-1,E(I);return}f!==w&&(f=w,e.shadowBlur=0,kd(e,t,w,d,h,r.steady.value||!r.sync.value),i.needsUpdate=!0)}}return{material:a,paint:v,boot:C,draw:o.draw,hit:o.hit,uniforms:r,finish(){b=!0},dispose(){o.dispose(),i.dispose(),a.dispose()}}}var zs=1184532,hc=3618615,Vs=14141097,dc=16180934,o4=[63,6,91,79,102,109,125,7,127,111];function a4(n,e,t=!0){let i=n.createLinearGradient(0,0,0,272);i.addColorStop(0,"#130a0b"),i.addColorStop(.47,"#2a1010"),i.addColorStop(1,"#100608"),n.fillStyle=i,n.fillRect(0,0,816,272),n.save(),n.translate(408,136),n.transform(1,0,-.076,1,0,0);let s=new Path2D,r=new Path2D;for(let[o,a]of[-269,-107,107,269].entries()){let l=o4[e[o]],c=(u,h,d,f=!1)=>{let m=l&u?s:r,x=f?43:48;m.moveTo(a+h+(f?0:-x),d+(f?-x:0));for(let[g,p]of[[12-x,-12],[x-12,-12],[x,0],[x-12,12],[12-x,12]])m.lineTo(a+h+(f?-p:g),d+(f?g:p));m.closePath()};c(1,0,-94),c(2,53,-47,!0),c(4,53,47,!0),c(8,0,94),c(16,-53,47,!0),c(32,-53,-47,!0),c(64,0,0)}for(let o of[-42,42])(t?s:r).rect(-12,o-12,24,24);n.fillStyle="#391615",n.fill(r),n.shadowColor="#ff300a",n.shadowBlur=33,n.fillStyle="#ff3310",n.fill(s),n.shadowBlur=10,n.fillStyle="#ff7241",n.fill(s),n.restore(),n.fillStyle="#ffdfba0a",n.beginPath(),n.moveTo(0,0),n.lineTo(816,0),n.lineTo(816,58),n.lineTo(0,114),n.fill()}function l4(n){let e=n.createLinearGradient(0,0,0,192);e.addColorStop(0,"#071617"),e.addColorStop(.5,"#165050"),e.addColorStop(1,"#041313"),n.fillStyle=e,n.fillRect(0,0,688,192),n.textAlign="center",n.shadowColor="#40ffc0",n.shadowBlur=7;for(let[t,i]of[[!0,[88,92,96,100,104,108]],[!1,[53,60,75,95,120,160]]]){n.fillStyle=t?"#b7ffe1":"#74c8b3",n.font="bold 29px Arial, sans-serif",n.fillText(t?"FM":"AM",42,t?48:164),n.font="bold 30px Arial, sans-serif",i.forEach((s,r)=>n.fillText(s,104+108*r,t?48:164));for(let s=0;s<=50;s++){let r=s%5===0?31:s%2===0?19:12;n.fillRect(104+10.8*s,t?90:102,s%5?2:5,t?-r:r)}n.fillRect(23,t?90:99,640,3)}n.shadowBlur=0,n.fillStyle="#01060789",n.fillRect(478,0,13,192),n.shadowColor="#ff5b23",n.shadowBlur=13,n.fillStyle="#ff8443",n.fillRect(468,0,10,192),n.fillStyle="#ffe4ad",n.fillRect(471,0,3,192)}function Hd(n,e,t,i,s,r){n.put(Tt([[s+5,r+5,2,61],[s+4,r+4,2,62.7],[s+3,r+3,1.5,63],[s-.6,r-.6,1,61.6,.18]]),"steel",9995113,t,i);let{ctx:o,map:a}=Kn(s*8,r*8);return n.finish[e]=a?{map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:e==="clock"?1.55:.86,roughness:.28,envMapIntensity:.12}:{roughness:.3},n.put(new It(s,r),e,a?16777215:zs,t,i,61.9),o}function c4(n){n.turn("steel",Vs,100,28,61,[[14,0],[14,1],[13.5,2],[11,2],[11,0]],wt),n.turn("rubber",hc,100,28,62,[[12,0],[12,7],[11,8],[0,8]],wt,48);for(let i=0;i<36;i++){let s=i*Xt/36;n.box("resin",5789006,100+Math.sin(s)*12,28+Math.cos(s)*12,66,.88,.68,5.5,0,[0,0,-s])}n.turn("steel",Vs,100,28,69,[[10.5,0],[10,1.6],[9,2],[0,2]],wt,48);for(let i=-7;i<=7;i++){let s=i*.32;n.box("resin",dc,100+Math.sin(s)*16.5,28+Math.cos(s)*16.5,61.55,i%2?.6:1,i%2?1.6:2.8,.4,0,[0,0,-s])}n.mark("TUNING",dc,100,12,61.65,20,4.2)}function u4(n){n.box("rubber",zs,-63,50.8,-5,103,1.7,101,.8);for(let t=0;t<25;t++)n.box("resin",hc,-111+t*4,52,-5,2.3,1.6,98,.48);n.box("resin",hc,55,50.8,-5,117,2,101,1);let e=(t,i,s,r,o)=>{n.box("rubber",zs,t,52,i,s+2,1,16,.45),n.box("resin",r,t,53.55,i,s,4.5,14,1.1),n.mark(o,zs,t,56,i,Math.min(s-3,o.length*2.8),4.8,di)};e(43,30,75,Vs,"S N O O Z E"),e(94,30,21,15234360,"SLEEP");for(let[t,i]of["ALARM","TIME","HOUR","MIN"].entries())e(17.5+25*t,6,21,10722189,i);for(let[t,i,s]of[[28,"AM      FM",11],[82,"VOLUME",-6]])n.box("rubber",zs,t,52,-26,42,1,6),n.box("resin",9012605,t+s,53.5,-26,11,4,10,.8),n.box("steel",Vs,t+s,55.7,-26,1.4,.6,8),n.mark(i,dc,t,52.1,-40,27,5,di)}function Gd(){let n=new is,{group:e}=n;e.name="MAGIUS / CR-85";let t=Kn(512,96);t.ctx&&uc(t.ctx),n.finish.veneer={roughness:.4,map:t.map??null};for(let h of[-103,103])for(let d of[-48,41])n.box("rubber",zs,h,2.5,d,22,5,19,1.6);n.box("rubber",hc,0,6,-6,249,5,122,2),n.box("veneer",13350821,0,28,-6,258,46,130,3.2),n.box("resin",zs,0,28,58.5,249,42,6,1.7),n.put(Tt([[252,43,3,56],[252,43,3,60],[251,42,3,62],[248,39,2,62],[247,38,2,61]]),"steel",Vs,0,28);let i=Hd(n,"clock",-66,28,102,34),s=Hd(n,"dial",34,23.5,86,24);s&&l4(s),n.mark("M A G I U S",dc,9,41.8,61.7,32,6.2),n.box("steel",Vs,31,41.8,61.6,.7,4,.4),n.mark("CR-85     FM / AM",Vs,54,41.8,61.7,37,4.7),c4(n),u4(n),n.bake();for(let h of["clock","dial"])n.mesh[h].castShadow=n.mesh[h].receiveShadow=!1;let r=-1,o=!0,a=0,l=!1;function c(h,d=0,f=!1,m=!1,x=null){for(let E of[n.mesh.clock,n.mesh.dial])E.visible=!f;if(l||h<a)return;a=h+200;let g=new Date(Date.now()-6e4*d),p=x==null?g.getHours()*60+g.getMinutes():(x-d+1440)%1440,b=m||g.getMilliseconds()<620;if(r===p&&b===o)return;o=b,r=p;let _=String(Math.floor(p/60)).padStart(2,"0"),v=String(p%60).padStart(2,"0");n.mesh.clock.name="Clock / "+_+":"+v,i&&(a4(i,_+v,o),n.mesh.clock.material.map.needsUpdate=!0)}c(0);function u(){if(!l){l=!0,e.removeFromParent();for(let h of Object.values(n.mesh))h.geometry.dispose(),h.material.map?.dispose(),h.material.dispose();e.clear()}}return{group:e,update:c,dispose:u}}var Wd=[[120,5350,715,1063,5227,-658,208,5262,692,1120,400,-535,120,1080,-535,1063,277,658,208,1057,-623,4343,277,-658,120,5170,-535,120,5850,715,208,5193,-623,1940,5350,535,1883,5227,-658,120,5850,-715,1848,5262,692,3557,988,-623,1097,312,-623,2668,5938,692,1028,312,692,2737,5938,623,2737,5262,-623,4400,400,-535,520,900,-535,1120,5350,535,520,5850,-535,3557,5262,-623,2217,5227,658,3523,5227,-658,2340,1080,-535,520,400,535,2252,6007,623,1883,5973,658,3488,988,692,-300,5350,-535,3400,1080,-535,1883,5973,-658,3488,5262,-692,-243,5227,-658,1940,900,535,1917,5938,623,1397,1023,-658,2760,900,-535,1760,400,715,543,988,623,1883,1023,658,1097,5262,-623,1917,988,623,940,5850,715,2340,1080,535,2580,5850,-715,1120,5850,-535,2668,5938,-692,2760,5850,-535,2760,5850,535,2703,5973,658,940,5170,535,2668,312,692,6317,1023,-658,2737,312,-623,3488,6007,-623,940,5170,-535,6317,5973,-658,4377,312,623,6352,243,623,5440,5350,-535,6352,5193,623,3400,5350,-715,6860,5350,-535,1940,400,-535,6317,5227,-658,3523,1023,658,3857,1023,-658,6352,988,692,5040,5350,-715,612,5193,-623,5128,5262,-692,3400,5850,715,1940,900,-535,6040,900,-535,5220,5350,-535,4220,220,-535,2252,5262,692,4308,243,623,4800,5170,535,6440,5170,-535,5197,5938,-623,6352,5193,-623,3523,5973,658,6803,5227,-658,3400,6030,-535,5860,900,715,3400,6030,535,4377,5938,-623,3523,5973,-658,4400,900,535,3488,6007,623,5163,5227,658,5860,5850,-715,6040,900,535,1760,5350,715,3160,400,-715,1520,5850,-715,5040,5850,715,4620,5850,535,5040,5850,-715,3488,5938,692,5860,900,-715,3557,988,623,6317,5973,658,4800,220,-535,5532,5262,-692,5163,5227,-658,4800,400,-715,6283,5938,-623,5620,1080,-535,5197,312,623,3072,312,-692,5860,5350,715,3857,5973,658,5948,5262,692,5163,277,658,5197,5262,623,6317,1023,658,4800,900,-715,2252,1057,623,5220,400,535,6680,220,-535,5220,5350,535,4308,243,-623,5163,1023,-658,4220,6030,535,5197,988,-623,6440,5350,715,6680,1080,535,6317,5227,658,6680,1080,-535,4220,220,535,5860,5850,715,4343,5973,658,5440,400,535,4343,5973,-658,5620,400,715,4308,5938,-692,6680,5350,-715,1848,5262,-692,5497,1023,-658,4308,5262,-692,3072,988,692,5040,5350,715,5128,5262,692,3557,5938,623,5128,312,692,3557,5938,-623,612,988,-692,1063,5227,658,3488,5938,-692,5040,400,715,4220,5350,-715,5040,400,-715,5128,312,-692,4800,6030,535,6283,5938,623,5532,312,692,5620,5350,-715,6768,5193,-623,2160,400,535,5497,5227,-658,6260,400,-535,940,400,-715,3580,900,-535,2580,400,-715,2760,400,535,1940,5350,-535,2760,400,-535,2703,5227,-658,2668,5262,-692,5532,5938,-692,940,5850,-715,1883,5227,658,6017,988,-623,6440,5170,535,6040,5350,-535,3580,5850,535,2703,5973,-658,2760,900,535,2580,5170,-535,1917,5262,-623,-120,5350,715,5860,5170,-535,1097,5262,623,3400,5850,-715,5128,243,623,5948,5193,-623,6040,5350,535,5128,243,-623,4712,5938,692,4220,400,715,4220,400,-715,543,988,-623,4620,900,535,5220,400,-535,5197,5262,-623,5983,5227,658,1760,900,715,6283,988,623,5948,5193,623,6680,5170,535,6768,243,-623,3800,900,535,6680,6030,-535,1848,988,692,3400,220,-535,5860,5170,535,5860,5350,-715,5983,5227,-658,5948,5262,-692,612,5262,-692,700,5170,535,-208,5262,692,3523,5227,658,3557,5262,623,277,5262,623,3523,1023,-658,2703,277,658,-300,400,535,-120,6030,535,1028,5193,623,1917,5938,-623,5497,277,658,3400,5350,715,3580,5350,-535,2217,1023,-658,6260,900,-535,700,5350,-715,2668,5193,623,3488,5262,692,-120,5170,535,2760,5350,-535,3980,5850,-715,-120,1080,535,-208,988,692,2217,277,-658,6440,900,715,3580,5350,535,1848,6007,623,2737,312,623,1120,5350,-535,-277,5262,-623,120,5170,535,243,5227,658,543,5262,-623,243,5227,-658,1917,988,-623,3400,400,715,6768,312,692,6768,5262,692,6803,277,658,6803,5227,658,6768,5193,623,6680,400,-715,3488,243,623,3488,243,-623,3400,220,535,1848,6007,-623,5948,312,692,5860,400,715,1760,6030,535,1760,6030,-535,5860,400,-715,6352,5938,692,6283,988,-623,5948,243,-623,5948,243,623,5983,277,658,5860,220,535,5860,220,-535,5948,312,-692,5983,277,-658,3857,1023,658,5532,5262,692,3823,988,623,5620,900,-715,3980,1080,535,3980,1080,-535,6260,5850,535,3892,5938,692,4712,312,692,6860,400,-535,577,5227,-658,3400,900,-715,3488,988,-692,1940,5850,535,1760,5350,-715,700,6030,535,612,1057,-623,4343,277,658,3400,900,715,4377,312,-623,1063,277,-658,2980,900,-535,208,5262,-692,120,5350,-715,-208,6007,623,3400,1080,535,1940,400,535,3160,220,-535,-208,243,-623,940,400,715,1028,312,-692,2737,5938,-623,1520,5850,715,3580,900,535,277,5262,-623,208,5193,623,1760,220,-535,1120,5850,535,3980,6030,-535,1760,220,535,1028,5193,-623,4400,400,535,520,400,-535,-300,5350,535,2580,5170,535,-208,5262,-692,3892,5938,-692,300,5350,-535,5532,6007,623,3980,6030,535,2703,277,-658,2217,5973,658,2668,312,-692,5532,5938,692,-120,6030,-535,2580,400,715,577,1023,-658,2668,5193,-623,6317,277,-658,4400,5850,535,5620,5350,715,6352,243,-623,6352,312,-692,6440,400,-715,6440,220,-535,6352,5262,692,6352,5262,-692,4377,988,623,6440,5350,-715,6260,400,535,4677,277,-658,4712,312,-692,6017,5262,-623,6017,5262,623,6040,400,-535,6040,400,535,6017,312,-623,6017,312,623,5197,312,-623,5163,277,-658,5040,220,535,5040,220,-535,2183,5262,623,6017,988,623,700,900,715,3160,5350,715,5983,1023,658,5948,1057,623,5948,1057,-623,5983,1023,-658,4343,5227,-658,4377,5262,-623,3857,5973,-658,5860,6030,-535,3037,277,-658,612,988,692,3580,5850,-535,577,1023,658,3003,988,-623,1432,5938,-692,1760,400,-715,2980,900,535,5040,5170,-535,5040,5170,535,5128,5193,-623,5128,5193,623,5620,400,-715,6352,312,692,5220,5850,535,5620,6030,-535,6680,400,715,4677,5973,-658,5040,900,-715,6260,900,535,6440,6030,535,6680,6030,535,4800,6030,-535,1520,6030,535,6440,6030,-535,2340,6030,535,6440,5850,715,2340,400,-715,2160,400,-535,5128,5938,692,6440,400,715,5220,5850,-535,5463,5262,-623,6352,988,-692,5163,5973,-658,5128,5938,-692,1917,5262,623,1848,312,-692,1883,277,-658,1917,312,-623,1848,312,692,1883,277,658,1917,312,623,208,5938,-692,243,5973,-658,277,5938,-623,300,5850,-535,208,5938,692,120,6030,-535,700,1080,-535,543,5938,-623,120,6030,535,243,5973,658,277,5938,623,300,5850,535,3160,5850,715,1848,5193,-623,1848,5193,623,1848,243,-623,1848,243,623,3160,6030,-535,1363,5938,623,1363,988,-623,3160,6030,535,1363,5938,-623,1340,900,-535,1340,5850,-535,3003,988,623,208,6007,-623,208,6007,623,3488,1057,-623,3488,1057,623,-120,5170,-535,-300,400,-535,-120,220,-535,-120,400,715,1432,988,692,1760,5170,-535,1760,5170,535,577,5973,658,1397,5973,-658,612,5938,692,700,5850,715,612,6007,623,120,1080,535,208,1057,623,120,900,-715,120,900,715,208,988,-692,243,1023,-658,277,988,-623,300,900,-535,208,988,692,243,1023,658,277,988,623,300,900,535,6680,5350,715,5860,6030,535,4400,5350,-535,5128,988,-692,4800,220,535,5163,5973,658,6040,5850,-535,6040,5850,535,4220,5350,715,4308,5262,692,4343,5227,658,4377,5262,623,4400,5350,535,5948,5938,-692,5983,5973,-658,6017,5938,-623,5948,5938,692,5983,5973,658,6017,5938,623,5948,988,-692,5948,988,692,4220,5170,-535,4308,5193,-623,4308,5193,623,4220,5170,535,5860,1080,-535,6768,243,623,6680,220,535,5860,1080,535,3072,243,623,6803,277,-658,6768,312,-692,6768,5262,-692,6680,5170,-535,4800,5170,-535,6860,400,535,5440,400,-535,5620,900,715,5220,900,-535,5197,5938,623,5040,900,715,5128,988,692,5948,6007,-623,5948,6007,623,5220,900,535,5163,1023,658,5440,5350,535,5197,988,623,520,5850,535,2580,900,-715,2580,900,715,3160,5170,-535,4308,312,-692,4308,312,692,2737,988,-623,2737,988,623,3037,1023,-658,3072,1057,623,3037,1023,658,3160,1080,535,1520,6030,-535,700,900,-715,-120,1080,-535,-243,5973,-658,2252,1057,-623,520,900,535,-208,6007,-623,-120,900,715,940,5350,-715,940,5350,715,2668,988,-692,2703,1023,-658,2668,988,692,2703,1023,658,1028,5262,-692,1028,5262,692,2580,6030,-535,2160,5350,-535,2160,5350,535,2580,6030,535,3072,988,-692,700,5850,-715,2183,5262,-623,3160,900,-715,2580,1080,-535,2580,1080,535,2252,312,-692,3160,900,715,3072,1057,-623,1520,900,715,3160,1080,-535,2668,6007,-623,2668,6007,623,2580,5850,715,2668,1057,-623,2668,1057,623,1097,312,623,1120,400,535,940,220,-535,1028,243,-623,1028,243,623,940,220,535,-208,988,-692,2252,5938,692,2252,988,-692,-208,1057,623,2160,5850,-535,-120,900,-715,1520,1080,-535,4377,5938,623,4220,5850,715,4400,5850,-535,4308,5938,692,4308,6007,623,4220,6030,-535,6317,277,658,4308,6007,-623,6440,220,535,5128,6007,-623,5040,6030,-535,5040,6030,535,5128,6007,623,5128,1057,-623,5040,1080,-535,5040,1080,535,5128,1057,623,3160,220,535,3037,277,658,3072,312,692,3160,400,715,5620,6030,535,5532,1057,-623,1940,5850,-535,1848,1057,-623,1760,1080,-535,1760,1080,535,1848,1057,623,3037,5227,-658,3072,5193,-623,3160,5170,535,3072,5193,623,700,5170,-535,3160,5350,-715,3072,5262,-692,2252,243,-623,2340,220,-535,577,5973,-658,612,5938,-692,3072,5938,692,1397,5973,658,2340,220,535,2252,243,623,1883,1023,-658,3072,5262,692,2980,5350,-535,3523,277,-658,3557,312,-623,3557,312,623,3523,277,658,3580,400,535,3580,400,-535,3400,5170,-535,3400,5170,535,3037,5227,658,2340,5850,-715,2252,5938,-692,700,6030,-535,612,6007,-623,2980,5350,535,3488,5193,-623,3488,5193,623,3488,312,-692,3400,400,-715,1760,5850,-715,1760,5850,715,3488,312,692,1760,900,-715,1848,5938,-692,1848,5938,692,1848,988,-692,520,5350,-535,300,5350,535,120,400,-715,120,400,715,208,312,-692,243,277,-658,277,312,-623,300,400,-535,208,312,692,243,277,658,277,312,623,300,400,535,120,220,-535,208,243,-623,208,243,623,120,220,535,-208,5938,-692,-120,5350,-715,700,400,-715,-120,400,-715,700,400,715,-120,5850,715,-208,5938,692,-243,5973,658,4400,900,-535,4308,1057,-623,4220,1080,-535,4220,1080,535,4308,1057,623,2217,5227,-658,4220,900,-715,4220,900,715,3892,988,-692,4343,1023,-658,4343,1023,658,4377,988,-623,1397,1023,658,4220,5850,-715,2183,312,-623,1340,900,535,1363,988,623,1432,5938,692,2252,5193,623,2340,5170,535,1520,900,-715,6283,5262,-623,6283,5262,623,6260,5350,-535,6260,5350,535,6283,312,-623,6283,312,623,4712,243,623,4620,900,-535,5463,5262,623,4712,1057,-623,4800,5850,715,4712,5938,-692,4712,6007,-623,2340,400,715,4800,5850,-715,4712,6007,623,4677,5973,658,1520,1080,535,4712,243,-623,543,5938,623,1340,5850,535,1432,988,-692,3823,5938,623,2252,5262,-692,2340,5350,715,4308,988,-692,4308,988,692,1028,5938,-692,1063,5973,-658,1097,5938,-623,1028,5938,692,1063,5973,658,1097,5938,623,2340,900,-715,940,900,-715,940,900,715,-243,1023,658,1028,988,-692,1063,1023,-658,1097,988,-623,1120,900,-535,1028,988,692,1063,1023,658,1097,988,623,1120,900,535,2737,5262,623,2703,5227,658,2760,5350,535,6440,900,-715,5497,5973,658,5620,5850,715,5532,988,-692,3800,900,-535,6260,5850,-535,-243,1023,-658,2160,5850,535,2340,5850,715,-208,1057,-623,-120,5850,-715,3072,243,-623,2580,220,-535,2668,243,-623,2668,243,623,2580,220,535,2580,5350,715,2668,5262,692,1028,1057,-623,940,1080,-535,940,1080,535,1028,1057,623,2580,5350,-715,940,6030,-535,940,6030,535,1028,6007,-623,1028,6007,623,6860,5350,535,3980,5850,715,3823,5938,-623,5532,243,623,6680,900,-715,4677,277,658,5497,5227,658,4620,5850,-535,6837,5262,-623,6837,5262,623,6837,312,-623,6837,312,623,3800,5850,-535,3800,5850,535,6440,1080,-535,6440,1080,535,4800,1080,-535,3892,988,692,3980,900,715,4800,1080,535,4620,5350,535,3823,988,-623,3980,900,-715,4620,5350,-535,5620,5850,-715,5463,5938,-623,5497,5973,-658,5440,5850,-535,4800,400,715,4712,5193,-623,4677,5227,-658,4712,5262,-692,4800,5350,-715,4620,400,-535,4620,400,535,4712,5193,623,4677,5227,658,4712,5262,692,4800,5350,715,5463,5938,623,5440,5850,535,5620,1080,535,5532,1057,623,5497,1023,658,5532,988,692,5440,900,535,5440,900,-535,5463,988,-623,4643,5262,-623,4643,5262,623,4643,312,-623,4643,312,623,5532,6007,-623,5463,988,623,3892,6007,-623,3892,6007,623,3892,1057,-623,3892,1057,623,6440,5850,-715,6352,5938,-692,2217,1023,658,2252,988,692,2340,900,715,2183,988,623,2160,900,535,2340,6030,-535,3003,5262,-623,3003,5262,623,2980,400,-535,2980,400,535,1340,400,-535,1340,400,535,700,1080,535,612,1057,623,1520,5170,-535,1432,5193,-623,1340,5350,-535,1340,5350,535,1397,5227,-658,1432,5262,-692,1520,5350,-715,1432,5193,623,1520,5170,535,1397,5227,658,1432,5262,692,1520,5350,715,1520,220,535,1520,220,-535,1432,243,-623,1397,277,-658,1432,312,-692,1520,400,-715,1520,400,715,1432,243,623,1397,277,658,1432,312,692,2183,5938,-623,2217,5973,-658,2183,5938,623,2160,900,-535,3003,312,-623,3003,312,623,1363,5262,-623,1363,5262,623,1363,312,-623,1363,312,623,2183,988,-623,2252,6007,-623,-243,277,-658,-208,312,-692,-208,243,623,-120,220,535,-243,277,658,-208,312,692,-277,5262,623,-243,5227,658,-208,5193,-623,-277,312,-623,-277,312,623,-208,5193,623,5532,312,-692,5497,277,-658,5463,312,-623,4643,5938,-623,4643,5938,623,4712,988,-692,4643,988,-623,4677,1023,-658,4800,900,715,4712,988,692,4677,1023,658,4643,988,623,6860,900,-535,6860,900,535,4712,1057,623,5463,312,623,5532,5193,623,5620,5170,535,5620,5170,-535,5620,220,535,5620,220,-535,5532,5193,-623,6352,6007,-623,6352,6007,623,6352,1057,-623,6352,1057,623,6680,5850,-715,6768,5938,-692,6680,900,715,6803,5973,-658,6837,5938,-623,6680,5850,715,6860,5850,-535,6768,5938,692,6803,5973,658,6837,5938,623,6860,5850,535,6768,988,-692,6803,1023,-658,6837,988,-623,6768,988,692,6803,1023,658,6837,988,623,6768,6007,-623,6768,6007,623,6768,1057,-623,6768,1057,623,5532,243,-623,3072,6007,-623,2980,5850,535,2980,5850,-535,3980,400,-715,3980,400,715,3980,5350,-715,3980,5350,715,3037,5973,-658,3072,5938,-692,3160,5850,-715,3072,6007,623,3037,5973,658,2217,277,658,2252,312,692,2340,5170,-535,3892,5262,-692,3892,5193,623,3980,5170,535,3980,220,-535,3892,243,-623,3857,277,-658,3892,312,-692,3892,243,623,3980,220,535,3857,277,658,3892,312,692,3800,5350,-535,3800,5350,535,3857,5227,658,3892,5262,692,3980,5170,-535,3892,5193,-623,3857,5227,-658,3800,400,-535,3800,400,535,3823,5262,-623,3823,5262,623,3823,312,-623,2252,5193,-623,2183,312,623,3823,312,623,2340,5350,-715,3003,5938,-623,3003,5938,623,1432,6007,-623,1432,6007,623,1432,1057,-623,1432,1057,623,612,5262,692,700,5350,715,543,5262,623,577,5227,658,520,5350,535,612,312,-692,577,277,-658,543,312,-623,612,312,692,-277,5938,-623,-300,5850,-535,-300,5850,535,543,312,623,577,277,658,-300,900,535,-300,900,-535,612,5193,623,700,220,535,700,220,-535,-277,5938,623,612,243,-623,-277,988,-623,-277,988,623,612,243,623,-65,5565,-685,235,5565,-515,1405,5565,365,4335,5565,-365,-65,695,-685,1492,695,-663,1405,695,365,3215,5565,195,4772,5565,-217,1405,695,-365,-235,5565,515,1405,5565,515,-235,5565,-365,2673,5565,-282,-235,695,515,1405,695,515,607,695,-598,5675,5565,-195,672,5565,217,968,5565,217,585,5565,-515,5592,5565,-217,5975,5565,-365,5975,695,515,3515,5565,-365,3493,5565,-598,1853,5565,598,5505,5565,-365,3493,5565,-282,3515,5565,-515,1788,5565,663,5527,5565,-282,1405,695,-515,672,695,-663,2673,5565,282,4335,695,-365,1575,695,-685,1705,5565,685,2608,695,217,4313,695,-282,3865,5565,365,3067,5565,-282,1427,695,-598,585,695,-515,2673,695,-282,3045,5565,-365,235,695,-515,755,695,-685,2247,5565,-598,2525,5565,-685,4985,5565,-195,2673,695,282,2225,5565,-515,5155,695,-515,2395,5565,195,2695,695,365,4855,695,-195,2695,695,-365,5592,695,-217,6325,695,-515,4855,5565,-195,3865,695,365,5505,695,-365,6347,695,-598,6625,695,-685,4707,5565,-282,3215,695,195,885,5565,195,6625,5565,685,4685,5565,-365,235,5565,365,1055,5565,365,755,5565,195,4985,695,-195,4165,5565,-685,-235,695,-365,5975,695,-365,2225,5565,365,4248,5565,-663,3493,695,-598,4985,695,-685,4313,5565,-598,2608,695,-217,2525,695,195,5133,695,-598,3215,695,-685,2525,695,-195,2525,5565,195,2395,695,-685,1705,5565,195,5068,695,-663,6795,695,-515,2312,695,-663,235,695,365,2525,695,-685,4335,5565,-515,2247,695,-598,6412,695,-663,3215,5565,-195,4985,5565,195,2225,695,-515,6495,695,-685,3132,5565,-217,4985,695,195,3345,695,-685,2247,5565,282,2695,5565,-365,6325,5565,-515,3428,695,-663,2312,5565,217,1405,5565,-365,6495,695,685,4335,695,515,5975,5565,515,2608,5565,217,4248,695,-217,4335,5565,515,1033,5565,282,2695,5565,365,4165,695,-195,5675,695,-195,585,5565,365,6708,695,-663,3345,5565,-685,5527,695,-282,607,5565,282,6773,695,-598,3428,5565,-663,6495,5565,685,5505,5565,515,3345,5565,-195,3345,5565,685,4985,5565,-685,5505,695,515,3428,5565,-217,3345,695,685,2608,5565,-217,2312,5565,-663,5155,695,515,3215,5565,-685,2525,5565,-195,2395,5565,-685,5155,5565,515,6625,695,685,5068,695,217,5133,695,282,5155,695,365,5155,5565,365,5068,5565,217,5133,5565,282,3428,5565,217,3345,5565,195,3515,5565,365,3493,5565,282,3345,695,195,3428,695,217,3493,695,282,3515,695,365,5805,695,685,5805,5565,685,5888,5565,663,5953,5565,598,5888,695,663,5953,695,598,885,695,195,968,695,217,1033,695,282,1055,695,365,1575,695,195,1575,5565,195,5675,5565,195,5592,5565,217,5527,5565,282,5505,5565,365,5592,695,217,5675,695,195,5505,695,365,5527,695,282,-235,5565,365,-235,695,365,4335,695,365,4335,5565,365,1492,5565,217,1427,5565,282,4165,5565,195,4165,695,195,1492,695,217,1427,695,282,4248,5565,217,4313,5565,282,4248,695,217,4313,695,282,-65,695,195,-65,5565,195,-148,695,217,-213,695,282,-148,5565,217,-213,5565,282,1705,695,195,5888,5565,217,5805,5565,195,5975,5565,365,5953,5565,282,5805,695,195,5888,695,217,5953,695,282,5975,695,365,1875,695,365,1875,5565,365,1788,5565,217,1853,5565,282,3132,5565,217,3067,5565,282,3045,5565,365,3132,695,217,3045,695,365,3067,695,282,1788,695,217,1853,695,282,4165,5565,-195,65,5565,195,65,695,195,148,695,217,213,695,282,4248,5565,-217,4313,5565,-282,148,5565,217,213,5565,282,755,695,195,672,695,217,585,695,365,607,695,282,3215,695,-195,3132,695,-217,3067,695,-282,3045,695,-365,1788,695,-217,1705,695,-195,1875,695,-365,1853,695,-282,5805,695,-195,5805,5565,-195,5888,5565,-217,5953,5565,-282,5888,695,-217,5953,695,-282,1705,5565,-195,1788,5565,-217,1853,5565,-282,1875,5565,-365,4855,695,195,4855,5565,195,4772,695,217,4685,695,365,4707,695,282,4685,5565,365,4772,5565,217,4707,5565,282,2312,695,217,2395,695,195,2225,695,365,2247,695,282,5068,5565,-217,5133,5565,-282,5155,5565,-365,3428,695,-217,3345,695,-195,3515,695,-365,3493,695,-282,5068,695,-217,5155,695,-365,5133,695,-282,585,695,-365,585,5565,-365,6325,5565,365,6325,695,365,6495,695,195,6495,5565,195,755,695,-195,672,695,-217,607,695,-282,6412,5565,217,6347,5565,282,6412,695,217,6347,695,282,755,5565,-195,672,5565,-217,607,5565,-282,3515,695,-515,4772,695,-217,4707,695,-282,4685,695,-365,6795,695,365,6795,5565,365,2225,695,-365,2225,5565,-365,6625,5565,195,6625,695,195,968,695,-217,885,695,-195,1055,695,-365,1033,695,-282,6708,5565,217,6773,5565,282,6708,695,217,6773,695,282,885,5565,-195,5975,695,-515,5975,5565,-515,1055,5565,-365,5805,5565,-685,5805,695,-685,968,5565,-217,1033,5565,-282,2395,5565,-195,2395,695,-195,5888,5565,-663,5953,5565,-598,5888,695,-663,5953,695,-598,3428,5565,663,3493,5565,598,3515,5565,515,2312,5565,-217,2247,5565,-282,3428,695,663,3515,695,515,3493,695,598,2312,695,-217,2247,695,-282,-65,695,-195,-148,695,-217,-213,695,-282,-65,5565,-195,-148,5565,-217,-213,5565,-282,4855,5565,-685,4772,5565,-663,4707,5565,-598,4685,5565,-515,148,695,-217,65,695,-195,235,695,-365,213,695,-282,4772,695,-663,4855,695,-685,4685,695,-515,4707,695,-598,65,5565,-195,148,5565,-217,213,5565,-282,235,5565,-365,6325,695,-365,6325,5565,-365,6495,5565,-195,6495,695,-195,6412,5565,-217,6347,5565,-282,1575,695,-195,1492,695,-217,1427,695,-282,4035,695,195,4035,5565,195,3952,5565,217,3887,5565,282,1575,5565,-195,1492,5565,-217,1427,5565,-282,3952,695,217,3887,695,282,6412,695,-217,6347,695,-282,4685,695,515,4685,5565,515,4772,5565,663,4855,5565,685,4707,5565,598,4855,695,685,3865,695,-365,3865,5565,-365,885,5565,-685,885,695,-685,4035,695,-195,3952,695,-217,3887,695,-282,885,695,685,885,5565,685,2312,5565,663,2395,5565,685,2225,5565,515,2247,5565,598,2395,695,685,2312,695,663,2247,695,598,2225,695,515,6625,695,-195,6625,5565,-195,6708,5565,-217,6773,5565,-282,6795,5565,-365,4035,5565,-195,6795,695,-365,968,5565,663,1033,5565,598,1055,5565,515,968,695,663,1055,695,515,1033,695,598,968,695,-663,1033,695,-598,1055,695,-515,6708,695,-217,6773,695,-282,3952,5565,-217,3887,5565,-282,1055,5565,-515,968,5565,-663,1033,5565,-598,4772,695,663,4707,695,598,-235,5565,-515,-235,695,-515,-148,695,-663,-213,695,-598,-65,695,685,-148,695,663,-213,695,598,-148,5565,663,-65,5565,685,-213,5565,598,-148,5565,-663,-213,5565,-598,4035,5565,-685,3952,5565,-663,3887,5565,-598,3865,5565,-515,2525,695,685,2525,5565,685,2695,695,-515,2695,5565,-515,6412,5565,663,6325,5565,515,6347,5565,598,6412,695,663,6347,695,598,6325,695,515,3952,5565,663,4035,5565,685,3865,5565,515,3887,5565,598,5068,695,663,4985,695,685,5133,695,598,2608,5565,-663,2673,5565,-598,4035,695,-685,2608,695,-663,2673,695,-598,4035,695,685,4985,5565,685,5068,5565,663,5133,5565,598,3865,695,-515,5155,5565,-515,3952,695,-663,3887,695,-598,3952,695,663,3887,695,598,3865,695,515,2608,5565,663,2673,5565,598,2695,5565,515,2608,695,663,2695,695,515,2673,695,598,6495,5565,-685,6412,5565,-663,6347,5565,-598,5068,5565,-663,5133,5565,-598,1575,695,685,1492,695,663,1427,695,598,235,5565,515,235,695,515,1575,5565,-685,1492,5565,-663,1427,5565,-598,1405,5565,-515,1575,5565,685,65,5565,-685,65,695,-685,1492,5565,663,1427,5565,598,148,695,-663,213,695,-598,148,695,663,65,695,685,213,695,598,65,5565,685,148,5565,663,213,5565,598,148,5565,-663,213,5565,-598,6708,5565,663,6773,5565,598,6795,5565,515,6708,695,663,6795,695,515,6773,695,598,4165,5565,685,4248,5565,663,4313,5565,598,4335,695,-515,5505,5565,-515,5505,695,-515,4165,695,-685,3132,5565,-663,3067,5565,-598,3045,5565,-515,3045,695,515,3045,5565,515,4165,695,685,3215,5565,685,3215,695,685,5675,5565,-685,5592,5565,-663,5527,5565,-598,5592,695,-663,5675,695,-685,5527,695,-598,3132,695,-663,3045,695,-515,3067,695,-598,4248,695,-663,4313,695,-598,4248,695,663,4313,695,598,5592,5565,663,5675,5565,685,5527,5565,598,6625,5565,-685,6708,5565,-663,6795,5565,-515,6773,5565,-598,5675,695,685,5592,695,663,5527,695,598,3132,5565,663,3067,5565,598,3132,695,663,3067,695,598,1875,5565,515,755,5565,-685,755,5565,685,755,695,685,585,695,515,585,5565,515,1875,695,-515,1875,5565,-515,672,5565,-663,607,5565,-598,672,5565,663,607,5565,598,1705,695,-685,1788,695,-663,1853,695,-598,1875,695,515,1788,695,663,1705,695,685,1853,695,598,672,695,663,607,695,598,1705,5565,-685,1788,5565,-663,1853,5565,-598,-55,830,450,55,830,450,-55,830,-450,55,830,-450,-55,5430,450,55,5430,450,-55,5430,-450,55,5430,-450,765,830,450,875,830,450,765,830,-450,875,830,-450,765,5430,450,875,5430,450,765,5430,-450,875,5430,-450,1585,830,450,1695,830,450,1585,830,-450,1695,830,-450,1585,5430,450,1695,5430,450,1585,5430,-450,1695,5430,-450,2405,830,450,2515,830,450,2405,830,-450,2515,830,-450,2405,5430,450,2515,5430,450,2405,5430,-450,2515,5430,-450,3225,830,450,3335,830,450,3225,830,-450,3335,830,-450,3225,5430,450,3335,5430,450,3225,5430,-450,3335,5430,-450,4045,830,450,4155,830,450,4045,830,-450,4155,830,-450,4045,5430,450,4155,5430,450,4045,5430,-450,4155,5430,-450,4865,830,450,4975,830,450,4865,830,-450,4975,830,-450,4865,5430,450,4975,5430,450,4865,5430,-450,4975,5430,-450,5685,830,450,5795,830,450,5685,830,-450,5795,830,-450,5685,5430,450,5795,5430,450,5685,5430,-450,5795,5430,-450,6505,830,450,6615,830,450,6505,830,-450,6615,830,-450,6505,5430,450,6615,5430,450,6505,5430,-450,6615,5430,-450,-720,400,0,-720,419,-96,-720,473,-177,-720,554,-231,-720,650,-250,-720,746,-231,-720,827,-177,-720,881,-96,-720,900,0,-720,881,96,-720,827,177,-720,746,231,-720,650,250,-720,554,231,-720,473,177,-720,419,96,7200,400,0,7200,419,-96,7200,473,-177,7200,554,-231,7200,650,-250,7200,746,-231,7200,827,-177,7200,881,-96,7200,900,0,7200,881,96,7200,827,177,7200,746,231,7200,650,250,7200,554,231,7200,473,177,7200,419,96,-720,5350,0,-720,5369,-96,-720,5423,-177,-720,5504,-231,-720,5600,-250,-720,5696,-231,-720,5777,-177,-720,5831,-96,-720,5850,0,-720,5831,96,-720,5777,177,-720,5696,231,-720,5600,250,-720,5504,231,-720,5423,177,-720,5369,96,7200,5350,0,7200,5369,-96,7200,5423,-177,7200,5504,-231,7200,5600,-250,7200,5696,-231,7200,5777,-177,7200,5831,-96,7200,5850,0,7200,5831,96,7200,5777,177,7200,5696,231,7200,5600,250,7200,5504,231,7200,5423,177,7200,5369,96,-695,350,0,-695,438,-212,-695,650,-300,-695,862,-212,-695,950,0,-695,862,212,-695,650,300,-695,438,212,-345,350,0,-345,438,-212,-345,650,-300,-345,862,-212,-345,950,0,-345,862,212,-345,650,300,-345,438,212,-695,5300,0,-695,5388,-212,-695,5600,-300,-695,5812,-212,-695,5900,0,-695,5812,212,-695,5600,300,-695,5388,212,-345,5300,0,-345,5388,-212,-345,5600,-300,-345,5812,-212,-345,5900,0,-345,5812,212,-345,5600,300,-345,5388,212,6885,350,0,6885,438,-212,6885,650,-300,6885,862,-212,6885,950,0,6885,862,212,6885,650,300,6885,438,212,7235,350,0,7235,438,-212,7235,650,-300,7235,862,-212,7235,950,0,7235,862,212,7235,650,300,7235,438,212,6885,5300,0,6885,5388,-212,6885,5600,-300,6885,5812,-212,6885,5900,0,6885,5812,212,6885,5600,300,6885,5388,212,7235,5300,0,7235,5388,-212,7235,5600,-300,7235,5812,-212,7235,5900,0,7235,5812,212,7235,5600,300,7235,5388,212,7175,5410,0,7175,5424,-73,7175,5466,-134,7175,5527,-176,7175,5600,-190,7175,5673,-176,7175,5734,-134,7175,5776,-73,7175,5790,0,7175,5776,73,7175,5734,134,7175,5673,176,7175,5600,190,7175,5527,176,7175,5466,134,7175,5424,73,8425,5410,0,8425,5424,-73,8425,5466,-134,8425,5527,-176,8425,5600,-190,8425,5673,-176,8425,5734,-134,8425,5776,-73,8425,5790,0,8425,5776,73,8425,5734,134,8425,5673,176,8425,5600,190,8425,5527,176,8425,5466,134,8425,5424,73,7960,5600,-25,7943,5665,-25,7895,5713,-25,7830,5730,-25,7765,5713,-25,7717,5665,-25,7700,5600,-25,7717,5535,-25,7765,5487,-25,7830,5470,-25,7895,5487,-25,7943,5535,-25,7960,5600,925,7943,5665,925,7895,5713,925,7830,5730,925,7765,5713,925,7717,5665,925,7700,5600,925,7717,5535,925,7765,5487,925,7830,5470,925,7895,5487,925,7943,5535,925,8380,5600,910,8369,5600,950,8340,5600,979,8300,5600,990,8260,5600,979,8231,5600,950,8220,5600,910,8231,5600,870,8260,5600,841,8300,5600,830,8340,5600,841,8369,5600,870,8338,5810,910,8328,5806,950,8301,5795,979,8264,5780,990,8227,5765,979,8200,5753,950,8190,5749,910,8200,5753,870,8227,5765,841,8264,5780,830,8301,5795,841,8328,5806,870,8219,5989,910,8211,5981,950,8191,5961,979,8162,5932,990,8134,5904,979,8113,5883,950,8106,5876,910,8113,5883,870,8134,5904,841,8162,5932,830,8191,5961,841,8211,5981,870,8040,6108,910,8036,6098,950,8025,6071,979,8010,6034,990,7995,5997,979,7983,5970,950,7979,5960,910,7983,5970,870,7995,5997,841,8010,6034,830,8025,6071,841,8036,6098,870,7830,6150,910,7830,6139,950,7830,6110,979,7830,6070,990,7830,6030,979,7830,6001,950,7830,5990,910,7830,6001,870,7830,6030,841,7830,6070,830,7830,6110,841,7830,6139,870,7620,6108,910,7624,6098,950,7635,6071,979,7650,6034,990,7665,5997,979,7677,5970,950,7681,5960,910,7677,5970,870,7665,5997,841,7650,6034,830,7635,6071,841,7624,6098,870,7441,5989,910,7449,5981,950,7469,5961,979,7498,5932,990,7526,5904,979,7547,5883,950,7554,5876,910,7547,5883,870,7526,5904,841,7498,5932,830,7469,5961,841,7449,5981,870,7322,5810,910,7332,5806,950,7359,5795,979,7396,5780,990,7433,5765,979,7460,5753,950,7470,5749,910,7460,5753,870,7433,5765,841,7396,5780,830,7359,5795,841,7332,5806,870,7280,5600,910,7291,5600,950,7320,5600,979,7360,5600,990,7400,5600,979,7429,5600,950,7440,5600,910,7429,5600,870,7400,5600,841,7360,5600,830,7320,5600,841,7291,5600,870,7322,5390,910,7332,5394,950,7359,5405,979,7396,5420,990,7433,5435,979,7460,5447,950,7470,5451,910,7460,5447,870,7433,5435,841,7396,5420,830,7359,5405,841,7332,5394,870,7441,5211,910,7449,5219,950,7469,5239,979,7498,5268,990,7526,5296,979,7547,5317,950,7554,5324,910,7547,5317,870,7526,5296,841,7498,5268,830,7469,5239,841,7449,5219,870,7620,5092,910,7624,5102,950,7635,5129,979,7650,5166,990,7665,5203,979,7677,5230,950,7681,5240,910,7677,5230,870,7665,5203,841,7650,5166,830,7635,5129,841,7624,5102,870,7830,5050,910,7830,5061,950,7830,5090,979,7830,5130,990,7830,5170,979,7830,5199,950,7830,5210,910,7830,5199,870,7830,5170,841,7830,5130,830,7830,5090,841,7830,5061,870,8040,5092,910,8036,5102,950,8025,5129,979,8010,5166,990,7995,5203,979,7983,5230,950,7979,5240,910,7983,5230,870,7995,5203,841,8010,5166,830,8025,5129,841,8036,5102,870,8219,5211,910,8211,5219,950,8191,5239,979,8162,5268,990,8134,5296,979,8113,5317,950,8106,5324,910,8113,5317,870,8134,5296,841,8162,5268,830,8191,5239,841,8211,5219,870,8338,5390,910,8328,5394,950,8301,5405,979,8264,5420,990,8227,5435,979,8200,5447,950,8190,5451,910,8200,5447,870,8227,5435,841,8264,5420,830,8301,5405,841,8328,5394,870,7355,5545,965,8305,5545,965,7355,5545,855,8305,5545,855,7355,5655,965,8305,5655,965,7355,5655,855,8305,5655,855,7775,5125,965,7885,5125,965,7775,5125,855,7885,5125,855,7775,6075,965,7885,6075,965,7775,6075,855,7885,6075,855,7940,5600,915,7885,5695,915,7775,5695,915,7720,5600,915,7775,5505,915,7885,5505,915,7940,5600,1085,7885,5695,1085,7775,5695,1085,7720,5600,1085,7775,5505,1085,7885,5505,1085],[354,352,353,354,353,355,277,354,355,277,355,273,277,273,272,277,272,271,275,271,272,275,272,274,350,181,193,350,193,351,214,350,351,214,351,202,214,202,205,214,205,192,188,192,205,188,205,212,382,111,201,382,201,121,382,121,96,382,96,383,380,382,383,380,383,381,356,200,125,356,125,115,194,357,356,194,356,115,194,115,120,194,120,191,359,194,191,359,191,358,201,79,127,201,127,121,150,182,374,150,374,152,93,59,95,93,95,87,93,87,150,93,150,152,59,89,91,59,91,95,449,428,429,449,429,450,107,311,169,107,169,15,222,442,443,222,443,70,222,70,107,222,107,15,442,34,303,442,303,443,425,426,418,425,418,417,416,440,441,416,441,424,416,424,425,416,425,417,440,420,423,440,423,441,304,414,411,304,411,68,430,410,411,430,411,414,430,414,413,430,413,431,314,430,431,314,431,317,11,408,186,11,186,172,428,12,186,428,186,408,428,408,178,428,178,429,466,467,463,466,463,462,461,6,457,461,457,465,461,465,466,461,466,462,6,4,456,6,456,457,366,493,496,366,496,365,486,475,474,486,474,483,482,510,511,482,511,485,482,485,486,482,486,483,510,371,469,510,469,511,98,361,355,98,355,353,480,479,369,480,369,470,490,368,369,490,369,479,490,479,478,490,478,491,489,490,491,489,491,492,364,488,264,364,264,273,364,273,355,364,355,361,488,90,265,488,265,264,179,78,352,179,352,354,487,367,179,487,179,354,487,354,277,487,277,276,106,487,276,106,276,268,475,486,351,475,351,193,485,484,119,485,119,202,485,202,351,485,351,486,484,137,117,484,117,119,483,474,181,483,181,350,481,482,483,481,483,350,481,350,214,481,214,215,97,481,215,97,215,213,474,475,193,474,193,181,78,98,353,78,353,352,361,98,78,361,78,179,367,366,365,367,365,364,367,364,361,367,361,179,539,562,563,539,563,541,539,541,523,539,523,522,562,552,553,562,553,563,52,309,19,52,19,53,183,559,560,183,560,54,183,54,19,183,19,309,559,544,547,559,547,560,41,522,523,41,523,184,23,189,45,23,45,246,319,62,297,319,297,21,128,7,297,128,297,62,128,62,295,128,295,82,80,128,82,80,82,136,318,1,45,318,45,189,318,189,154,318,154,226,60,318,226,60,226,55,565,564,16,565,16,3,567,298,16,567,16,564,567,564,5,567,5,568,566,567,568,566,568,569,104,407,75,104,75,73,506,512,125,506,125,200,506,131,515,506,515,512,129,590,593,129,593,513,129,513,515,129,515,131,590,591,592,590,592,593,507,386,403,507,403,85,406,586,589,406,589,473,406,473,507,406,507,85,586,587,588,586,588,589,403,386,127,403,127,79,512,515,115,512,115,125,513,509,151,513,151,120,513,120,115,513,115,515,509,508,156,509,156,151,131,506,200,131,200,356,471,129,131,471,131,356,471,356,357,471,357,159,390,471,159,390,159,158,386,507,121,386,121,127,473,401,149,473,149,96,473,96,121,473,121,507,401,102,148,401,148,149,85,403,79,85,79,201,407,406,85,407,85,201,407,201,111,407,111,75,647,620,252,647,252,411,647,411,410,647,410,409,644,647,409,644,409,378,291,39,408,291,408,11,31,646,14,31,14,178,31,178,408,31,408,39,646,642,99,646,99,14,227,600,172,227,172,186,645,35,227,645,227,186,645,186,12,645,12,144,641,645,144,641,144,292,169,311,627,169,627,628,243,220,25,243,25,230,311,107,625,311,625,627,643,626,625,643,625,107,643,107,70,643,70,32,77,38,304,77,304,68,637,27,25,637,25,220,637,220,219,637,219,638,253,643,32,253,32,296,15,169,628,15,628,624,600,291,11,600,11,172,623,639,290,623,290,222,623,222,15,623,15,624,639,640,289,639,289,290,629,637,638,629,638,630,374,182,243,374,243,230,627,625,624,627,624,628,261,623,624,261,624,625,261,625,626,261,626,260,46,38,77,46,77,252,620,601,604,620,604,44,620,44,46,620,46,252,601,602,603,601,603,604,39,291,600,39,600,227,35,263,244,35,244,31,35,31,39,35,39,227,263,267,266,263,266,244,211,261,260,211,260,262,182,150,220,182,220,243,235,219,220,235,220,150,235,150,87,235,87,105,229,235,105,229,105,76,152,374,230,152,230,25,27,36,155,27,155,93,27,93,152,27,152,25,36,66,190,36,190,155,38,46,414,38,414,304,44,210,412,44,412,413,44,413,414,44,414,46,210,203,42,210,42,412,252,77,68,252,68,411,659,658,654,659,654,655,661,653,654,661,654,658,661,658,657,661,657,662,418,426,649,418,649,325,660,661,662,660,662,663,426,425,221,426,221,649,2,249,221,2,221,425,2,425,424,2,424,419,463,467,659,463,659,655,467,466,658,467,658,659,656,657,658,656,658,466,656,466,465,656,465,464,651,656,464,651,464,459,462,463,655,462,655,654,653,652,460,653,460,461,653,461,462,653,462,654,652,650,458,652,458,460,649,221,312,649,312,325,0,2,419,0,419,9,417,418,325,417,325,312,251,300,415,251,415,416,251,416,417,251,417,312,300,301,13,300,13,415,10,251,312,10,312,221,10,221,249,10,249,313,8,10,313,8,313,248,685,142,146,685,146,157,682,719,521,682,521,295,682,295,62,682,62,345,719,679,196,719,196,521,21,297,683,21,683,672,718,681,683,718,683,297,718,297,7,718,7,520,678,718,520,678,520,197,480,470,579,480,579,337,167,697,698,167,698,347,697,336,339,697,339,63,697,63,583,697,583,698,339,342,585,339,585,63,695,693,694,695,694,696,693,69,86,693,86,65,693,65,134,693,134,694,86,84,180,86,180,65,345,94,672,345,672,683,681,673,676,681,676,682,681,682,345,681,345,683,673,674,675,673,675,676,319,21,672,319,672,94,577,337,579,577,579,92,479,480,337,479,337,577,138,580,477,138,477,478,138,478,479,138,479,577,580,578,476,580,476,477,140,584,581,140,581,138,140,138,577,140,577,92,470,369,92,470,92,579,584,582,130,584,130,581,62,319,94,62,94,345,142,140,92,142,92,369,142,369,368,142,368,146,721,766,767,721,767,724,721,724,725,721,725,722,766,764,765,766,765,767,175,763,49,175,49,51,738,740,53,738,53,19,758,739,738,758,738,19,758,19,54,758,54,17,740,237,52,740,52,53,736,737,733,736,733,732,731,759,762,731,762,735,731,735,736,731,736,732,759,760,761,759,761,762,725,315,50,725,50,722,171,245,58,171,58,173,757,758,17,757,17,561,754,328,58,754,58,245,754,245,223,754,223,755,565,3,733,565,733,737,753,754,755,753,755,756,740,738,20,740,20,237,335,174,20,335,20,738,335,738,739,335,739,234,564,565,737,564,737,736,735,734,18,735,18,5,735,5,564,735,564,736,734,728,307,734,307,18,3,16,732,3,732,733,730,731,732,730,732,16,730,16,298,730,298,308,727,730,308,727,308,168,189,23,315,189,315,725,724,723,543,724,543,154,724,154,189,724,189,725,723,47,537,723,537,543,246,45,722,246,722,50,720,721,722,720,722,45,720,45,1,720,1,542,177,720,542,177,542,536,245,171,184,245,184,523,56,223,245,56,245,523,56,523,541,56,541,540,333,56,540,333,540,518,173,58,522,173,522,41,328,330,538,328,538,539,328,539,522,328,522,58,330,170,517,330,517,538,23,246,50,23,50,315,237,20,309,237,309,52,185,335,234,185,234,322,174,175,51,174,51,183,174,183,309,174,309,20,171,173,41,171,41,184,778,287,503,778,503,779,498,778,779,498,779,256,498,256,494,498,494,207,126,207,494,126,494,495,776,67,768,776,768,777,88,776,777,88,777,257,88,257,258,88,258,164,501,164,258,501,258,206,254,388,402,254,402,385,256,254,385,256,385,583,256,583,63,256,63,494,342,126,495,342,495,585,84,501,206,84,206,180,63,585,495,63,495,494,259,499,340,259,340,341,499,498,207,499,207,339,499,339,336,499,336,340,342,339,207,342,207,126,255,468,132,255,132,343,257,255,343,257,343,134,257,134,65,257,65,258,65,180,206,65,206,258,143,500,344,143,344,346,500,88,164,500,164,86,500,86,69,500,69,344,84,86,164,84,164,501,208,280,789,208,789,745,280,278,825,280,825,824,280,824,71,280,71,789,825,282,283,825,283,824,781,715,770,781,770,780,715,118,823,715,823,822,715,822,370,715,370,770,823,327,316,823,316,822,819,802,801,819,801,818,699,773,819,699,819,818,699,818,348,699,348,711,472,699,711,472,711,109,817,788,791,817,791,816,803,804,817,803,817,816,803,816,798,803,798,797,83,803,797,83,797,502,813,821,815,813,815,814,815,821,811,815,811,810,815,810,599,815,599,145,810,809,114,810,114,599,808,807,793,808,793,795,820,794,793,820,793,807,820,807,742,820,742,326,326,598,387,326,387,820,785,786,679,785,679,719,825,278,785,825,785,719,825,719,682,825,682,676,282,825,676,282,676,675,790,680,718,790,718,678,71,824,673,71,673,681,71,681,718,71,718,680,824,283,674,824,674,673,285,769,578,285,578,580,823,118,285,823,285,580,823,580,138,823,138,581,327,823,581,327,581,130,238,324,142,238,142,685,370,822,584,370,584,140,370,140,142,370,142,324,822,316,582,822,582,584,598,326,511,598,511,469,792,176,481,792,481,97,794,820,510,794,510,482,794,482,481,794,481,176,820,387,371,820,371,510,812,505,90,812,90,488,114,809,496,114,496,493,810,811,812,810,812,488,810,488,364,810,364,365,809,810,365,809,365,496,806,805,149,806,149,148,804,803,383,804,383,96,804,96,149,804,149,805,803,83,381,803,381,383,799,800,73,799,73,75,797,798,799,797,799,75,797,75,111,797,111,382,502,797,382,502,382,380,796,286,151,796,151,156,281,744,487,281,487,106,145,599,366,145,366,367,145,367,487,145,487,744,599,114,493,599,493,366,331,743,137,331,137,484,387,598,469,387,469,371,283,282,675,283,675,674,773,699,191,773,191,120,773,120,151,773,151,286,472,109,359,472,359,358,326,742,331,326,331,484,326,484,485,326,485,511,316,327,130,316,130,582,83,502,380,83,380,381,699,472,358,699,358,191,349,112,158,349,158,159,711,348,349,711,349,159,711,159,357,711,357,194,109,711,194,109,194,359,533,43,198,533,198,22,43,375,841,43,841,294,43,294,334,43,334,198,841,840,421,841,421,294,516,712,422,516,422,24,422,712,451,422,451,455,422,455,635,422,635,614,455,293,634,455,634,635,873,839,838,873,838,872,861,862,873,861,873,872,861,872,857,861,857,856,854,861,856,854,856,855,871,845,844,871,844,870,849,851,871,849,871,870,849,870,846,849,846,843,850,849,843,850,843,842,874,867,832,874,832,831,874,831,828,874,828,124,874,124,532,874,532,231,124,48,28,124,28,532,748,866,864,748,864,574,875,865,864,875,864,866,875,866,329,875,329,30,833,875,30,833,30,397,869,837,836,869,836,868,497,595,869,497,869,868,497,868,372,497,372,752,594,497,752,594,752,305,835,636,622,835,622,834,608,631,835,608,835,834,608,834,605,608,605,606,607,608,606,607,606,519,865,875,559,865,559,183,865,183,51,865,51,633,421,840,761,421,761,760,875,833,544,875,544,559,634,293,765,634,765,764,850,842,449,850,449,450,860,863,412,860,412,42,862,861,431,862,431,413,862,413,412,862,412,863,861,854,317,861,317,431,858,859,378,858,378,409,856,857,858,856,858,409,856,409,410,856,410,430,855,856,430,855,430,314,373,362,728,373,728,734,854,855,314,854,314,317,853,852,14,853,14,99,851,849,429,851,429,178,851,178,14,851,14,852,849,850,450,849,450,429,847,848,292,847,292,144,843,846,847,843,847,144,843,144,12,843,12,428,594,305,211,594,211,262,842,843,428,842,428,449,841,375,373,841,373,734,841,734,735,841,735,762,840,841,762,840,762,761,529,153,730,529,730,727,334,294,759,334,759,731,334,731,730,334,730,153,833,397,547,833,547,544,829,830,518,829,518,540,124,828,829,124,829,540,124,540,541,124,541,563,48,124,563,48,563,553,597,596,643,597,643,253,595,497,260,595,260,626,595,626,643,595,643,596,497,594,262,497,262,260,116,100,640,116,640,639,752,372,116,752,116,639,752,639,623,752,623,261,305,752,261,305,261,211,726,572,538,726,538,517,231,532,562,231,562,539,231,539,538,231,538,572,532,28,552,532,552,562,571,749,561,571,561,17,30,329,571,30,571,17,30,17,54,30,54,560,397,30,560,397,560,547,607,519,629,607,629,630,28,48,553,28,553,552,363,621,235,363,235,229,294,421,760,294,760,759,453,454,47,453,47,723,455,451,453,455,453,723,455,723,724,455,724,767,293,455,767,293,767,765,549,615,720,549,720,177,614,635,766,614,766,721,614,721,720,614,720,615,635,634,764,635,764,766,632,633,51,632,51,49,631,608,638,631,638,219,631,219,235,631,235,621,608,607,630,608,630,638,611,610,66,611,66,36,606,605,611,606,611,36,606,36,27,606,27,637,519,606,637,519,637,629,886,224,445,886,445,885,878,880,886,878,886,885,878,885,876,878,876,306,879,878,306,879,306,446,882,321,33,882,33,247,884,887,883,884,883,882,884,882,247,884,247,37,236,887,884,236,884,444,187,218,2,187,2,0,883,887,313,883,313,249,883,249,2,883,2,218,887,236,248,887,248,313,323,665,301,323,301,300,884,37,323,884,323,300,884,300,251,884,251,10,879,446,660,879,660,663,444,884,10,444,10,8,447,881,656,447,656,651,880,878,662,880,662,657,880,657,656,880,656,881,878,879,663,878,663,662,877,667,650,877,650,652,306,876,877,306,877,652,306,652,653,306,653,661,446,306,661,446,661,660,236,444,8,236,8,248,199,899,894,199,894,700,899,898,902,899,902,702,899,702,895,899,895,894,902,787,784,902,784,702,103,892,891,103,891,775,891,892,709,891,709,708,891,708,705,891,705,389,708,160,394,708,394,705,903,139,504,903,504,890,903,890,889,903,889,935,903,935,771,903,771,228,907,771,935,907,935,908,701,514,64,701,64,404,909,904,774,909,774,701,909,701,404,909,404,166,909,906,905,909,905,904,916,928,72,916,72,242,928,929,934,928,934,913,928,913,122,928,122,72,934,133,783,934,783,913,925,772,741,925,741,405,912,933,926,912,926,925,912,925,405,912,405,57,135,933,912,135,912,782,919,921,269,919,269,398,921,922,932,921,932,911,921,911,108,921,108,269,932,393,392,932,392,911,915,914,826,915,826,827,910,931,917,910,917,915,910,915,827,910,827,61,209,931,910,209,910,396,771,907,274,771,274,272,888,384,268,888,268,276,935,889,888,935,888,276,935,276,277,935,277,271,908,935,271,908,271,275,930,901,900,930,900,927,926,933,934,926,934,929,926,929,930,926,930,927,933,135,133,933,133,934,920,918,923,920,923,924,743,338,117,743,117,137,920,924,768,920,768,67,901,930,779,901,779,503,917,931,932,917,932,922,917,922,923,917,923,918,931,209,393,931,393,932,929,928,254,929,254,256,929,256,779,929,779,930,928,916,388,928,388,254,927,900,287,927,287,778,925,926,927,925,927,778,925,778,498,925,498,499,772,925,499,772,499,259,924,923,777,924,777,768,922,921,255,922,255,257,922,257,777,922,777,923,921,919,468,921,468,255,896,796,156,896,156,508,918,920,67,918,67,776,338,279,119,338,119,117,919,398,132,919,132,468,826,914,143,826,143,346,774,904,205,774,205,202,774,202,119,774,119,279,915,917,918,915,918,776,915,776,88,915,88,500,916,242,402,916,402,388,914,915,500,914,500,143,391,204,270,391,270,232,912,57,270,912,270,204,912,204,122,912,122,913,782,912,913,782,913,783,284,161,113,284,113,746,910,61,113,910,113,161,910,161,108,910,108,911,396,910,911,396,911,392,909,166,110,909,110,215,909,215,214,909,214,192,906,909,192,906,192,188,907,908,275,907,275,274,391,232,167,391,167,347,905,906,188,905,188,212,904,905,212,904,212,205,110,163,213,110,213,215,897,896,508,897,508,509,139,903,821,139,821,813,903,228,162,903,162,812,903,812,811,903,811,821,163,792,97,163,97,213,902,898,897,902,897,509,902,509,513,902,513,593,787,902,593,787,593,592,900,901,503,900,503,287,123,893,471,123,471,390,895,702,590,895,590,129,895,129,471,895,471,893,899,199,802,899,802,819,898,899,819,898,819,773,898,773,286,898,286,897,286,796,896,286,896,897,700,894,818,700,818,801,894,895,893,894,893,349,894,349,348,894,348,818,893,123,112,893,112,349,892,103,788,892,788,817,709,892,817,709,817,804,709,804,805,709,805,195,805,806,703,805,703,195,775,891,816,775,816,791,891,389,704,891,704,799,891,799,798,891,798,816,800,799,704,800,704,707,505,812,162,505,162,141,890,504,814,890,814,815,889,890,815,889,815,145,889,145,744,889,744,888,744,281,384,744,384,888,64,514,808,64,808,795,504,139,813,504,813,814,703,806,148,703,148,102,800,707,104,800,104,73,112,123,390,112,390,158,702,784,591,702,591,590,195,703,102,195,102,401,708,709,195,708,195,401,708,401,473,708,473,589,160,708,589,160,589,588,514,701,807,514,807,808,701,774,279,701,279,331,701,331,742,701,742,807,743,331,279,743,279,338,707,704,407,707,407,104,389,705,586,389,586,406,389,406,407,389,407,704,705,394,587,705,587,586,199,700,801,199,801,802,394,160,588,394,588,587,135,782,783,135,783,133,209,396,392,209,392,393,784,787,592,784,592,591,204,391,347,204,347,698,72,122,204,72,204,698,72,698,583,72,583,385,404,64,795,404,795,793,166,404,793,166,793,794,166,794,176,166,176,110,163,110,176,163,176,792,242,72,385,242,385,402,232,270,697,232,697,167,57,405,340,57,340,336,57,336,697,57,697,270,405,741,341,405,341,340,161,284,696,161,696,694,505,141,265,505,265,90,384,281,106,384,106,268,269,108,161,269,161,694,269,694,134,269,134,343,398,269,343,398,343,132,746,113,693,746,693,695,61,827,344,61,344,69,61,69,693,61,693,113,741,772,259,741,259,341,827,826,346,827,346,344,284,746,695,284,695,696,103,775,791,103,791,788,141,162,264,141,264,265,228,771,272,228,272,273,228,273,264,228,264,162,687,688,434,687,434,437,688,684,983,688,983,982,688,982,40,688,40,434,983,710,576,983,576,982,713,433,436,713,436,438,433,617,981,433,981,980,433,980,452,433,452,436,981,395,528,981,528,980,975,165,400,975,400,686,612,619,948,612,948,975,612,975,686,612,686,241,618,619,612,618,612,613,360,546,545,360,545,550,974,690,26,974,26,360,974,360,550,974,550,677,974,950,691,974,691,690,379,439,376,379,376,299,376,439,526,376,526,525,376,525,556,376,556,524,558,556,525,558,525,527,937,979,978,937,978,938,978,979,947,978,947,946,978,946,936,978,936,943,946,435,432,946,432,936,976,970,969,976,969,973,958,960,976,958,976,973,958,973,956,958,956,955,959,958,955,959,955,954,972,963,962,972,962,971,972,971,968,972,968,967,972,967,952,972,952,964,967,966,953,967,953,952,556,558,34,556,34,442,448,557,203,448,203,210,983,684,448,983,448,210,983,210,44,983,44,604,710,983,604,710,604,603,310,853,99,310,99,642,848,101,641,848,641,292,692,714,647,692,647,644,40,982,601,40,601,620,40,620,647,40,647,714,982,576,602,982,602,601,689,310,642,689,642,646,981,617,689,981,689,646,981,646,31,981,31,244,395,981,244,395,244,266,713,438,844,713,844,845,101,377,645,101,645,641,452,980,263,452,263,35,452,35,645,452,645,377,980,528,267,980,267,263,716,977,763,716,763,175,974,677,716,974,716,175,974,175,174,974,174,335,970,976,280,970,280,208,979,937,636,979,636,835,687,437,838,687,838,839,379,299,836,379,836,837,947,979,835,947,835,631,947,631,621,947,621,616,621,363,427,621,427,616,938,978,834,938,834,622,978,943,944,978,944,611,978,611,605,978,605,834,944,945,610,944,610,611,555,597,253,555,253,296,633,632,977,633,977,716,977,632,49,977,49,763,976,960,961,976,961,785,976,785,278,976,278,280,165,975,831,165,831,832,975,948,949,975,949,829,975,829,828,975,828,831,830,829,949,830,949,706,786,785,961,786,961,940,749,717,757,749,757,561,973,969,745,973,745,789,950,974,335,950,335,185,618,613,753,618,753,756,956,973,789,956,789,71,956,71,680,956,680,957,680,790,939,680,939,957,963,972,715,963,715,781,972,964,965,972,965,285,972,285,118,972,118,715,965,942,769,965,769,285,971,962,780,971,780,770,968,971,770,968,770,370,968,370,324,968,324,951,324,238,941,324,941,951,545,546,748,545,748,574,427,363,229,427,229,76,610,945,190,610,190,66,953,966,489,953,489,492,969,970,208,969,208,745,967,968,951,967,951,146,967,146,368,967,368,490,966,967,490,966,490,489,942,965,477,942,477,476,959,954,80,959,80,136,964,952,491,964,491,478,964,478,477,964,477,965,940,961,521,940,521,196,962,963,781,962,781,780,960,958,82,960,82,295,960,295,521,960,521,961,958,959,136,958,136,82,957,939,197,957,197,520,955,956,957,955,957,520,955,520,7,955,7,128,954,955,128,954,128,80,952,953,492,952,492,491,951,941,157,951,157,146,691,950,185,691,185,322,706,949,56,706,56,333,948,619,755,948,755,223,948,223,56,948,56,949,946,947,616,946,616,105,946,105,87,946,87,95,435,946,95,435,95,91,945,944,155,945,155,190,943,936,59,943,59,93,943,93,155,943,155,944,769,942,476,769,476,578,941,238,685,941,685,157,786,940,196,786,196,679,939,790,678,939,678,197,937,938,622,937,622,636,936,432,89,936,89,59,432,435,91,432,91,89,616,427,76,616,76,105,619,618,756,619,756,755,554,399,170,554,170,330,612,241,554,612,554,330,612,330,328,612,328,754,613,612,754,613,754,753,717,81,758,717,758,757,26,690,234,26,234,739,26,739,758,26,758,81,690,691,322,690,322,234,686,400,867,686,867,874,241,686,874,241,874,231,241,231,572,241,572,554,572,726,399,572,399,554,688,687,839,688,839,873,684,688,873,684,873,862,684,862,863,684,863,448,863,860,557,863,557,448,437,434,872,437,872,838,434,40,714,434,714,858,434,858,857,434,857,872,859,858,714,859,714,692,433,713,845,433,845,871,617,433,871,617,871,851,617,851,852,617,852,689,852,853,310,852,310,689,438,436,870,438,870,844,436,452,377,436,377,847,436,847,846,436,846,870,848,847,377,848,377,101,439,379,837,439,837,869,526,439,869,526,869,595,526,595,596,526,596,147,555,147,596,555,596,597,299,376,868,299,868,836,376,524,548,376,548,116,376,116,372,376,372,868,548,551,100,548,100,116,546,360,866,546,866,748,558,527,303,558,303,34,147,555,296,147,296,32,400,165,832,400,832,867,576,710,603,576,603,602,528,395,266,528,266,267,360,26,81,360,81,571,360,571,329,360,329,866,749,571,81,749,81,717,830,706,333,830,333,518,399,726,517,399,517,170,550,545,574,550,574,864,677,550,864,677,864,865,677,865,633,677,633,716,525,526,147,525,147,32,525,32,70,525,70,443,100,551,289,100,289,640,527,525,443,527,443,303,551,548,290,551,290,289,524,556,442,524,442,222,524,222,290,524,290,548,557,860,42,557,42,203,859,692,644,859,644,378,998,1006,1005,998,1005,999,1005,1006,729,1005,729,573,1005,573,750,1005,750,747,530,750,573,530,573,239,995,1003,993,995,993,994,993,1003,671,993,671,302,993,302,534,993,534,531,302,225,332,302,332,534,996,29,320,996,320,991,1004,1007,997,1004,997,996,1004,996,991,1004,991,990,1001,1007,1004,1001,1004,1002,986,988,648,986,648,250,74,1e3,987,74,987,986,74,986,250,74,250,288,217,1e3,74,217,74,609,668,992,18,668,18,307,997,1007,568,997,568,5,997,5,18,997,18,992,1007,1001,569,1007,569,568,989,666,168,989,168,308,454,985,537,454,537,47,233,549,177,233,177,536,1004,990,989,1004,989,308,1004,308,298,1004,298,567,1006,998,224,1006,224,886,729,1006,886,729,886,880,729,880,881,729,881,240,535,240,881,535,881,447,999,1005,885,999,885,445,1005,747,570,1005,570,877,1005,877,876,1005,876,885,667,877,570,667,570,575,648,988,516,648,516,24,1002,1004,567,1002,567,566,669,187,0,669,0,9,665,751,13,665,13,301,1003,995,321,1003,321,882,671,1003,882,671,882,883,671,883,218,671,218,670,1001,1002,566,1001,566,569,985,984,543,985,543,537,987,1e3,226,987,226,154,987,154,543,987,543,984,1e3,217,55,1e3,55,226,216,233,536,216,536,542,29,996,43,29,43,533,535,447,651,535,651,459,667,575,458,667,458,650,669,670,218,669,218,187,998,999,445,998,445,224,996,997,992,996,992,373,996,373,375,996,375,43,995,994,33,995,33,321,994,993,247,994,247,33,993,531,664,993,664,323,993,323,37,993,37,247,664,751,665,664,665,323,992,668,362,992,362,373,991,320,22,991,22,198,990,991,198,990,198,334,990,334,153,990,153,989,666,989,153,666,153,529,988,986,712,988,712,516,986,987,984,986,984,453,986,453,451,986,451,712,454,453,984,454,984,985,74,288,216,74,216,542,74,542,1,74,1,318,250,648,24,250,24,422,288,250,422,288,422,614,288,614,615,288,615,216,615,549,233,615,233,216,217,609,60,217,60,55,320,29,533,320,533,22,609,74,318,609,318,60,670,669,9,670,9,419,362,668,307,362,307,728,666,529,727,666,727,168,302,671,670,302,670,419,302,419,424,302,424,441,225,302,441,225,441,423,751,664,415,751,415,13,531,534,440,531,440,416,531,416,415,531,415,664,534,332,420,534,420,440,332,225,423,332,423,420,750,530,4,750,4,6,240,535,459,240,459,464,530,239,456,530,456,4,573,729,240,573,240,464,573,464,465,573,465,457,239,573,457,239,457,456,575,570,460,575,460,458,747,750,6,747,6,461,747,461,460,747,460,570,1157,1155,1154,1157,1154,1153,1156,1157,1153,1156,1153,1152,1107,1156,1152,1107,1152,1111,1175,1174,1125,1175,1125,1079,1174,1173,1027,1174,1027,1125,1173,1172,1075,1173,1075,1027,1165,1164,1161,1165,1161,1160,1164,1163,1158,1164,1158,1161,1163,1162,1159,1163,1159,1158,1171,1031,1121,1171,1121,1169,1170,1171,1169,1170,1169,1168,1166,1170,1168,1166,1168,1167,1186,1205,1203,1186,1203,1187,1205,1204,1202,1205,1202,1203,1204,1201,1200,1204,1200,1202,1195,1014,1010,1195,1010,1191,1194,1195,1191,1194,1191,1190,1176,1194,1190,1176,1190,1177,1063,1059,1042,1063,1042,1126,1059,1046,1122,1059,1122,1042,1046,1091,1095,1046,1095,1122,1188,1199,1197,1188,1197,1189,1199,1198,1196,1199,1196,1197,1198,1193,1192,1198,1192,1196,1185,1184,1181,1185,1181,1180,1182,1185,1180,1182,1180,1179,1183,1182,1179,1183,1179,1178,1235,1078,1101,1235,1101,1231,1234,1235,1231,1234,1231,1230,1228,1234,1230,1228,1230,1229,1215,1226,1218,1215,1218,1216,1226,1225,1217,1226,1217,1218,1225,1206,1097,1225,1097,1217,1224,1223,1221,1224,1221,1220,1222,1224,1220,1222,1220,1219,1074,1222,1219,1074,1219,1015,1011,1233,1047,1011,1047,1043,1233,1232,1123,1233,1123,1047,1232,1227,1127,1232,1127,1123,1214,1213,1210,1214,1210,1209,1213,1212,1207,1213,1207,1210,1212,1211,1208,1212,1208,1207,1228,1229,1200,1228,1200,1201,1208,1211,1183,1208,1183,1178,1214,1209,1121,1214,1121,1031,1097,1206,1176,1097,1176,1177,1074,1015,1159,1074,1159,1162,1239,1238,1129,1239,1129,1133,1237,1239,1133,1237,1133,1026,1236,1237,1026,1236,1026,1080,1257,1256,1247,1257,1247,1246,1256,1255,1244,1256,1244,1247,1255,1254,1245,1255,1245,1244,1243,1242,1049,1243,1049,1053,1242,1241,1110,1242,1110,1049,1241,1240,1106,1241,1106,1110,1263,1265,1262,1263,1262,1261,1265,1264,1260,1265,1260,1262,1264,1259,1258,1264,1258,1260,1253,1084,1030,1253,1030,1251,1252,1253,1251,1252,1251,1250,1248,1252,1250,1248,1250,1249,1258,1259,1107,1258,1107,1111,1236,1080,1075,1236,1075,1172,1295,1281,1280,1295,1280,1288,1294,1295,1288,1294,1288,1287,1293,1294,1287,1293,1287,1286,1269,1268,1085,1269,1085,1113,1266,1269,1113,1266,1113,1117,1267,1266,1117,1267,1117,1062,1276,1275,1032,1276,1032,1036,1273,1276,1036,1273,1036,1142,1274,1273,1142,1274,1142,1138,1279,1278,1272,1279,1272,1271,1277,1279,1271,1277,1271,1270,1081,1277,1270,1081,1270,1058,1292,1283,1282,1292,1282,1290,1291,1292,1290,1291,1290,1289,1284,1291,1289,1284,1289,1285,1267,1062,1095,1267,1095,1091,1274,1138,1106,1274,1106,1240,1343,1020,1083,1343,1083,1340,1342,1343,1340,1342,1340,1339,1341,1342,1339,1341,1339,1338,1317,1321,1309,1317,1309,1308,1321,1320,1306,1321,1306,1309,1320,1314,1307,1320,1307,1306,1302,1337,1332,1302,1332,1303,1337,1336,1331,1337,1331,1332,1336,1323,1322,1336,1322,1331,1335,1334,1330,1335,1330,1329,1333,1335,1329,1333,1329,1328,1143,1333,1328,1143,1328,1139,1296,1087,1033,1296,1033,1037,1087,1116,1135,1087,1135,1033,1116,1112,1131,1116,1131,1135,1299,1298,1073,1299,1073,1077,1298,1297,1016,1298,1016,1073,1297,1064,1068,1297,1068,1016,1315,1327,1325,1315,1325,1316,1327,1326,1324,1327,1324,1325,1326,1319,1318,1326,1318,1324,1300,1313,1311,1300,1311,1301,1313,1312,1310,1313,1310,1311,1312,1305,1304,1312,1304,1310,1330,1334,1165,1330,1165,1160,1296,1037,1032,1296,1032,1275,1315,1316,1030,1315,1030,1084,1307,1314,1293,1307,1293,1286,1304,1305,1284,1304,1284,1285,1068,1064,1081,1068,1081,1058,1359,1358,1351,1359,1351,1350,1358,1357,1348,1358,1348,1351,1357,1356,1349,1357,1349,1348,1375,1118,1017,1375,1017,1368,1374,1375,1368,1374,1368,1367,1373,1374,1367,1373,1367,1366,1052,1065,1114,1052,1114,1021,1090,1052,1021,1090,1021,1144,1094,1090,1144,1094,1144,1148,1377,1069,1048,1377,1048,1372,1376,1377,1372,1376,1372,1371,1369,1376,1371,1369,1371,1370,1355,1354,1347,1355,1347,1346,1352,1355,1346,1352,1346,1345,1353,1352,1345,1353,1345,1344,1360,1379,1365,1360,1365,1361,1379,1378,1364,1379,1364,1365,1378,1363,1362,1378,1362,1364,1094,1148,1322,1094,1322,1323,1347,1354,1299,1347,1299,1077,1373,1366,1245,1373,1245,1254,1369,1370,1192,1369,1192,1193,1349,1356,1341,1349,1341,1338,1415,1414,1412,1415,1412,1411,1413,1415,1411,1413,1411,1410,1393,1413,1410,1393,1410,1394,1425,1423,1418,1425,1418,1417,1424,1425,1417,1424,1417,1416,1388,1424,1416,1388,1416,1389,1402,1401,1398,1402,1398,1397,1401,1400,1395,1401,1395,1398,1400,1399,1396,1400,1396,1395,1104,1108,1060,1104,1060,1056,1100,1104,1056,1100,1056,1145,1096,1100,1145,1096,1145,1149,1422,1387,1386,1422,1386,1392,1421,1422,1392,1421,1392,1391,1408,1421,1391,1408,1391,1390,1380,1427,1384,1380,1384,1381,1427,1426,1382,1427,1382,1384,1426,1385,1383,1426,1383,1382,1070,1132,1039,1070,1039,1035,1132,1066,1029,1132,1029,1039,1066,1128,1025,1066,1025,1029,1420,1409,1407,1420,1407,1406,1419,1420,1406,1419,1406,1405,1403,1419,1405,1403,1405,1404,1418,1423,1317,1418,1317,1308,1412,1414,1175,1412,1175,1079,1025,1128,1248,1025,1248,1249,1060,1108,1302,1060,1302,1303,1402,1397,1085,1402,1085,1268,1408,1390,1127,1408,1127,1227,1403,1404,1362,1403,1362,1363,1380,1381,1263,1380,1263,1261,1437,1018,1022,1437,1022,1434,1435,1437,1434,1435,1434,1433,1436,1435,1433,1436,1433,1432,1428,1439,1431,1428,1431,1429,1439,1438,1430,1439,1430,1431,1438,1008,1012,1438,1012,1430,1428,1429,1083,1428,1083,1020,1022,1018,1186,1022,1186,1187,1482,1481,1479,1482,1479,1478,1480,1482,1478,1480,1478,1477,1444,1480,1477,1444,1477,1445,1446,1465,1462,1446,1462,1447,1465,1464,1461,1465,1461,1462,1464,1102,1057,1464,1057,1461,1476,1475,1457,1476,1457,1456,1475,1474,1454,1475,1454,1457,1474,1466,1455,1474,1455,1454,1473,1470,1443,1473,1443,1442,1472,1473,1442,1472,1442,1441,1463,1472,1441,1463,1441,1440,1150,1469,1460,1150,1460,1146,1469,1468,1458,1469,1458,1460,1468,1467,1459,1468,1459,1458,1487,1471,1061,1487,1061,1092,1486,1487,1092,1486,1092,1098,1140,1486,1098,1140,1098,1088,1453,1452,1450,1453,1450,1449,1452,1451,1448,1452,1448,1450,1451,1119,1136,1451,1136,1448,1115,1485,1071,1115,1071,1067,1485,1484,1105,1485,1105,1071,1484,1483,1109,1484,1109,1105,1486,1140,1344,1486,1344,1345,1486,1345,1346,1486,1346,1347,1486,1347,1077,1486,1077,1073,1486,1073,1016,1486,1016,1068,1486,1068,1058,1486,1058,1270,1486,1270,1271,1486,1271,1272,1486,1272,1471,1486,1471,1487,1476,1456,1048,1476,1048,1069,1479,1481,1063,1479,1063,1126,1480,1444,1399,1480,1399,1400,1480,1400,1401,1480,1401,1402,1480,1402,1268,1480,1268,1269,1480,1269,1266,1480,1266,1267,1480,1267,1091,1480,1091,1046,1480,1046,1059,1480,1059,1063,1480,1063,1481,1480,1481,1482,1445,1477,1478,1445,1478,1479,1445,1479,1126,1445,1126,1042,1445,1042,1122,1445,1122,1095,1445,1095,1062,1445,1062,1117,1445,1117,1113,1445,1113,1085,1445,1085,1397,1445,1397,1398,1445,1398,1395,1445,1395,1396,1061,1471,1272,1061,1272,1278,1443,1470,1386,1443,1386,1387,1459,1467,1383,1459,1383,1385,1467,1468,1469,1467,1469,1150,1467,1150,1155,1467,1155,1157,1467,1157,1156,1467,1156,1107,1467,1107,1259,1467,1259,1264,1467,1264,1265,1467,1265,1263,1467,1263,1381,1467,1381,1384,1467,1384,1382,1467,1382,1383,1453,1449,1282,1453,1282,1283,1102,1464,1465,1102,1465,1446,1102,1446,1065,1102,1065,1052,1102,1052,1090,1102,1090,1094,1102,1094,1323,1102,1323,1336,1102,1336,1337,1102,1337,1302,1102,1302,1108,1102,1108,1104,1102,1104,1100,1102,1100,1096,1461,1057,1149,1461,1149,1145,1461,1145,1056,1461,1056,1060,1461,1060,1303,1461,1303,1332,1461,1332,1331,1461,1331,1322,1461,1322,1148,1461,1148,1144,1461,1144,1021,1461,1021,1114,1461,1114,1447,1461,1447,1462,1458,1459,1385,1458,1385,1426,1458,1426,1427,1458,1427,1380,1458,1380,1261,1458,1261,1262,1458,1262,1260,1458,1260,1258,1458,1258,1111,1458,1111,1152,1458,1152,1153,1458,1153,1154,1458,1154,1146,1458,1146,1460,1446,1447,1114,1446,1114,1065,1444,1445,1396,1444,1396,1399,1115,1067,1360,1115,1360,1361,1140,1088,1353,1140,1353,1344,1150,1146,1154,1150,1154,1155,1057,1102,1096,1057,1096,1149,1088,1098,1092,1088,1092,1061,1088,1061,1278,1088,1278,1279,1088,1279,1277,1088,1277,1081,1088,1081,1064,1088,1064,1297,1088,1297,1298,1088,1298,1299,1088,1299,1354,1088,1354,1355,1088,1355,1352,1088,1352,1353,1491,1509,1506,1491,1506,1492,1509,1508,1504,1509,1504,1506,1508,1507,1505,1508,1505,1504,1511,1009,1054,1511,1054,1503,1510,1511,1503,1510,1503,1502,1498,1510,1502,1498,1502,1499,1501,1019,1023,1501,1023,1490,1500,1501,1490,1500,1490,1489,1497,1500,1489,1497,1489,1488,1496,1495,1050,1496,1050,1040,1495,1494,1013,1495,1013,1050,1494,1493,1044,1494,1044,1013,1505,1507,1436,1505,1436,1432,1510,1498,1008,1510,1008,1438,1510,1438,1439,1510,1439,1428,1510,1428,1020,1510,1020,1343,1510,1343,1342,1510,1342,1341,1510,1341,1356,1510,1356,1357,1510,1357,1358,1510,1358,1359,1510,1359,1009,1510,1009,1511,1507,1508,1509,1507,1509,1491,1507,1491,1078,1507,1078,1235,1507,1235,1234,1507,1234,1228,1507,1228,1201,1507,1201,1204,1507,1204,1205,1507,1205,1186,1507,1186,1018,1507,1018,1437,1507,1437,1435,1507,1435,1436,1504,1505,1432,1504,1432,1433,1504,1433,1434,1504,1434,1022,1504,1022,1187,1504,1187,1203,1504,1203,1202,1504,1202,1200,1504,1200,1229,1504,1229,1230,1504,1230,1231,1504,1231,1101,1504,1101,1492,1504,1492,1506,1499,1502,1503,1499,1503,1054,1499,1054,1350,1499,1350,1351,1499,1351,1348,1499,1348,1349,1499,1349,1338,1499,1338,1339,1499,1339,1340,1499,1340,1083,1499,1083,1429,1499,1429,1431,1499,1431,1430,1499,1430,1012,1498,1499,1012,1498,1012,1008,1496,1040,1017,1496,1017,1118,1491,1492,1101,1491,1101,1078,1023,1019,1010,1023,1010,1014,1054,1009,1359,1054,1359,1350,1528,1559,1557,1528,1557,1529,1559,1558,1556,1559,1556,1557,1558,1532,1531,1558,1531,1556,1541,1540,1527,1541,1527,1526,1539,1541,1526,1539,1526,1525,1093,1539,1525,1093,1525,1147,1545,1120,1124,1545,1124,1520,1544,1545,1520,1544,1520,1519,1530,1544,1519,1530,1519,1518,1521,1543,1089,1521,1089,1103,1543,1542,1086,1543,1086,1089,1542,1524,1082,1542,1082,1086,1141,1555,1548,1141,1548,1137,1555,1554,1546,1555,1546,1548,1554,1553,1547,1554,1547,1546,1538,1523,1522,1538,1522,1535,1536,1538,1535,1536,1535,1534,1537,1536,1534,1537,1534,1533,1517,1516,1514,1517,1514,1513,1515,1517,1513,1515,1513,1512,1151,1515,1512,1151,1512,1076,1552,1551,1099,1552,1099,1134,1550,1552,1134,1550,1134,1130,1549,1550,1130,1549,1130,1072,1532,1558,1559,1532,1559,1528,1532,1528,1223,1532,1223,1224,1532,1224,1222,1532,1222,1074,1532,1074,1162,1532,1162,1163,1532,1163,1164,1532,1164,1165,1532,1165,1334,1532,1334,1335,1532,1335,1333,1532,1333,1143,1556,1531,1139,1556,1139,1328,1556,1328,1329,1556,1329,1330,1556,1330,1160,1556,1160,1161,1556,1161,1158,1556,1158,1159,1556,1159,1015,1556,1015,1219,1556,1219,1220,1556,1220,1221,1556,1221,1529,1556,1529,1557,1547,1553,1166,1547,1166,1167,1537,1533,1318,1537,1318,1319,1099,1551,1407,1099,1407,1409,1553,1554,1555,1553,1555,1141,1553,1141,1184,1553,1184,1185,1553,1185,1182,1553,1182,1183,1553,1183,1211,1553,1211,1212,1553,1212,1213,1553,1213,1214,1553,1214,1031,1553,1031,1171,1553,1171,1170,1553,1170,1166,1527,1540,1243,1527,1243,1053,1550,1549,1483,1550,1483,1484,1550,1484,1485,1550,1485,1115,1550,1115,1361,1550,1361,1365,1550,1365,1364,1550,1364,1362,1550,1362,1404,1550,1404,1405,1550,1405,1406,1550,1406,1407,1550,1407,1551,1550,1551,1552,1549,1072,1109,1549,1109,1483,1546,1547,1167,1546,1167,1168,1546,1168,1169,1546,1169,1121,1546,1121,1209,1546,1209,1210,1546,1210,1207,1546,1207,1208,1546,1208,1178,1546,1178,1179,1546,1179,1180,1546,1180,1181,1546,1181,1137,1546,1137,1548,1514,1516,1300,1514,1300,1301,1544,1530,1466,1544,1466,1474,1544,1474,1475,1544,1475,1476,1544,1476,1069,1544,1069,1377,1544,1377,1376,1544,1376,1369,1544,1369,1193,1544,1193,1198,1544,1198,1199,1544,1199,1188,1544,1188,1120,1544,1120,1545,1524,1542,1543,1524,1543,1521,1524,1521,1043,1524,1043,1047,1524,1047,1123,1524,1123,1127,1524,1127,1390,1524,1390,1391,1524,1391,1392,1524,1392,1386,1524,1386,1470,1524,1470,1473,1524,1473,1472,1524,1472,1463,1539,1093,1112,1539,1112,1116,1539,1116,1087,1539,1087,1296,1539,1296,1275,1539,1275,1276,1539,1276,1273,1539,1273,1274,1539,1274,1240,1539,1240,1241,1539,1241,1242,1539,1242,1243,1539,1243,1540,1539,1540,1541,1536,1537,1319,1536,1319,1326,1536,1326,1327,1536,1327,1315,1536,1315,1084,1536,1084,1253,1536,1253,1252,1536,1252,1248,1536,1248,1128,1536,1128,1066,1536,1066,1132,1536,1132,1070,1536,1070,1523,1536,1523,1538,1533,1534,1535,1533,1535,1522,1533,1522,1035,1533,1035,1039,1533,1039,1029,1533,1029,1025,1533,1025,1249,1533,1249,1250,1533,1250,1251,1533,1251,1030,1533,1030,1316,1533,1316,1325,1533,1325,1324,1533,1324,1318,1531,1532,1143,1531,1143,1139,1530,1518,1455,1530,1455,1466,1528,1529,1221,1528,1221,1223,1147,1525,1526,1147,1526,1527,1147,1527,1053,1147,1053,1049,1147,1049,1110,1147,1110,1106,1147,1106,1138,1147,1138,1142,1147,1142,1036,1147,1036,1032,1147,1032,1037,1147,1037,1033,1147,1033,1135,1147,1135,1131,1082,1524,1463,1082,1463,1440,1522,1523,1070,1522,1070,1035,1521,1103,1011,1521,1011,1043,1518,1519,1520,1518,1520,1124,1518,1124,1189,1518,1189,1197,1518,1197,1196,1518,1196,1192,1518,1192,1370,1518,1370,1371,1518,1371,1372,1518,1372,1048,1518,1048,1456,1518,1456,1457,1518,1457,1454,1518,1454,1455,1515,1151,1119,1515,1119,1451,1515,1451,1452,1515,1452,1453,1515,1453,1283,1515,1283,1292,1515,1292,1291,1515,1291,1284,1515,1284,1305,1515,1305,1312,1515,1312,1313,1515,1313,1300,1515,1300,1516,1515,1516,1517,1076,1512,1513,1076,1513,1514,1076,1514,1301,1076,1301,1311,1076,1311,1310,1076,1310,1304,1076,1304,1285,1076,1285,1289,1076,1289,1290,1076,1290,1282,1076,1282,1449,1076,1449,1450,1076,1450,1448,1076,1448,1136,1141,1137,1181,1141,1181,1184,1093,1147,1131,1093,1131,1112,1086,1082,1440,1086,1440,1441,1086,1441,1442,1086,1442,1443,1086,1443,1387,1086,1387,1422,1086,1422,1421,1086,1421,1408,1086,1408,1227,1086,1227,1232,1086,1232,1233,1086,1233,1011,1086,1011,1103,1086,1103,1089,1124,1120,1188,1124,1188,1189,1072,1130,1134,1072,1134,1099,1072,1099,1409,1072,1409,1420,1072,1420,1419,1072,1419,1403,1072,1403,1363,1072,1363,1378,1072,1378,1379,1072,1379,1360,1072,1360,1067,1072,1067,1071,1072,1071,1105,1072,1105,1109,1151,1076,1136,1151,1136,1119,1564,1580,1571,1564,1571,1565,1580,1579,1570,1580,1570,1571,1579,1563,1562,1579,1562,1570,1028,1569,1024,1028,1024,1051,1569,1568,1041,1569,1041,1024,1568,1561,1055,1568,1055,1041,1578,1575,1560,1578,1560,1034,1576,1578,1034,1576,1034,1038,1577,1576,1038,1577,1038,1045,1583,1567,1566,1583,1566,1574,1582,1583,1574,1582,1574,1573,1581,1582,1573,1581,1573,1572,1577,1045,1497,1577,1497,1488,1582,1581,1493,1582,1493,1494,1582,1494,1495,1582,1495,1496,1582,1496,1118,1582,1118,1375,1582,1375,1374,1582,1374,1373,1582,1373,1254,1582,1254,1255,1582,1255,1256,1582,1256,1257,1582,1257,1567,1582,1567,1583,1581,1572,1044,1581,1044,1493,1563,1579,1580,1563,1580,1564,1563,1564,1238,1563,1238,1239,1563,1239,1237,1563,1237,1236,1563,1236,1172,1563,1172,1173,1563,1173,1174,1563,1174,1175,1563,1175,1414,1563,1414,1415,1563,1415,1413,1563,1413,1393,1576,1577,1488,1576,1488,1489,1576,1489,1490,1576,1490,1023,1576,1023,1014,1576,1014,1195,1576,1195,1194,1576,1194,1176,1576,1176,1206,1576,1206,1225,1576,1225,1226,1576,1226,1215,1576,1215,1575,1576,1575,1578,1560,1575,1215,1560,1215,1216,1572,1573,1574,1572,1574,1566,1572,1566,1246,1572,1246,1247,1572,1247,1244,1572,1244,1245,1572,1245,1366,1572,1366,1367,1572,1367,1368,1572,1368,1017,1572,1017,1040,1572,1040,1050,1572,1050,1013,1572,1013,1044,1570,1562,1394,1570,1394,1410,1570,1410,1411,1570,1411,1412,1570,1412,1079,1570,1079,1125,1570,1125,1027,1570,1027,1075,1570,1075,1080,1570,1080,1026,1570,1026,1133,1570,1133,1129,1570,1129,1565,1570,1565,1571,1561,1568,1569,1561,1569,1028,1561,1028,1281,1561,1281,1295,1561,1295,1294,1561,1294,1293,1561,1293,1314,1561,1314,1320,1561,1320,1321,1561,1321,1317,1561,1317,1423,1561,1423,1425,1561,1425,1424,1561,1424,1388,1566,1567,1257,1566,1257,1246,1564,1565,1129,1564,1129,1238,1562,1563,1393,1562,1393,1394,1055,1561,1388,1055,1388,1389,1045,1038,1034,1045,1034,1560,1045,1560,1216,1045,1216,1218,1045,1218,1217,1045,1217,1097,1045,1097,1177,1045,1177,1190,1045,1190,1191,1045,1191,1010,1045,1010,1019,1045,1019,1501,1045,1501,1500,1045,1500,1497,1028,1051,1280,1028,1280,1281,1041,1055,1389,1041,1389,1416,1041,1416,1417,1041,1417,1418,1041,1418,1308,1041,1308,1309,1041,1309,1306,1041,1306,1307,1041,1307,1286,1041,1286,1287,1041,1287,1288,1041,1288,1280,1041,1280,1051,1041,1051,1024,1584,1586,1587,1584,1587,1585,1588,1589,1591,1588,1591,1590,1584,1585,1589,1584,1589,1588,1586,1590,1591,1586,1591,1587,1584,1588,1590,1584,1590,1586,1585,1587,1591,1585,1591,1589,1592,1594,1595,1592,1595,1593,1596,1597,1599,1596,1599,1598,1592,1593,1597,1592,1597,1596,1594,1598,1599,1594,1599,1595,1592,1596,1598,1592,1598,1594,1593,1595,1599,1593,1599,1597,1600,1602,1603,1600,1603,1601,1604,1605,1607,1604,1607,1606,1600,1601,1605,1600,1605,1604,1602,1606,1607,1602,1607,1603,1600,1604,1606,1600,1606,1602,1601,1603,1607,1601,1607,1605,1608,1610,1611,1608,1611,1609,1612,1613,1615,1612,1615,1614,1608,1609,1613,1608,1613,1612,1610,1614,1615,1610,1615,1611,1608,1612,1614,1608,1614,1610,1609,1611,1615,1609,1615,1613,1616,1618,1619,1616,1619,1617,1620,1621,1623,1620,1623,1622,1616,1617,1621,1616,1621,1620,1618,1622,1623,1618,1623,1619,1616,1620,1622,1616,1622,1618,1617,1619,1623,1617,1623,1621,1624,1626,1627,1624,1627,1625,1628,1629,1631,1628,1631,1630,1624,1625,1629,1624,1629,1628,1626,1630,1631,1626,1631,1627,1624,1628,1630,1624,1630,1626,1625,1627,1631,1625,1631,1629,1632,1634,1635,1632,1635,1633,1636,1637,1639,1636,1639,1638,1632,1633,1637,1632,1637,1636,1634,1638,1639,1634,1639,1635,1632,1636,1638,1632,1638,1634,1633,1635,1639,1633,1639,1637,1640,1642,1643,1640,1643,1641,1644,1645,1647,1644,1647,1646,1640,1641,1645,1640,1645,1644,1642,1646,1647,1642,1647,1643,1640,1644,1646,1640,1646,1642,1641,1643,1647,1641,1647,1645,1648,1650,1651,1648,1651,1649,1652,1653,1655,1652,1655,1654,1648,1649,1653,1648,1653,1652,1650,1654,1655,1650,1655,1651,1648,1652,1654,1648,1654,1650,1649,1651,1655,1649,1655,1653,1656,1657,1673,1656,1673,1672,1657,1658,1674,1657,1674,1673,1658,1659,1675,1658,1675,1674,1659,1660,1676,1659,1676,1675,1660,1661,1677,1660,1677,1676,1661,1662,1678,1661,1678,1677,1662,1663,1679,1662,1679,1678,1663,1664,1680,1663,1680,1679,1664,1665,1681,1664,1681,1680,1665,1666,1682,1665,1682,1681,1666,1667,1683,1666,1683,1682,1667,1668,1684,1667,1684,1683,1668,1669,1685,1668,1685,1684,1669,1670,1686,1669,1686,1685,1670,1671,1687,1670,1687,1686,1671,1656,1672,1671,1672,1687,1671,1670,1669,1671,1669,1668,1671,1668,1667,1671,1667,1666,1671,1666,1665,1671,1665,1664,1671,1664,1663,1671,1663,1662,1671,1662,1661,1671,1661,1660,1671,1660,1659,1671,1659,1658,1671,1658,1657,1671,1657,1656,1672,1673,1674,1672,1674,1675,1672,1675,1676,1672,1676,1677,1672,1677,1678,1672,1678,1679,1672,1679,1680,1672,1680,1681,1672,1681,1682,1672,1682,1683,1672,1683,1684,1672,1684,1685,1672,1685,1686,1672,1686,1687,1688,1689,1705,1688,1705,1704,1689,1690,1706,1689,1706,1705,1690,1691,1707,1690,1707,1706,1691,1692,1708,1691,1708,1707,1692,1693,1709,1692,1709,1708,1693,1694,1710,1693,1710,1709,1694,1695,1711,1694,1711,1710,1695,1696,1712,1695,1712,1711,1696,1697,1713,1696,1713,1712,1697,1698,1714,1697,1714,1713,1698,1699,1715,1698,1715,1714,1699,1700,1716,1699,1716,1715,1700,1701,1717,1700,1717,1716,1701,1702,1718,1701,1718,1717,1702,1703,1719,1702,1719,1718,1703,1688,1704,1703,1704,1719,1703,1702,1701,1703,1701,1700,1703,1700,1699,1703,1699,1698,1703,1698,1697,1703,1697,1696,1703,1696,1695,1703,1695,1694,1703,1694,1693,1703,1693,1692,1703,1692,1691,1703,1691,1690,1703,1690,1689,1703,1689,1688,1704,1705,1706,1704,1706,1707,1704,1707,1708,1704,1708,1709,1704,1709,1710,1704,1710,1711,1704,1711,1712,1704,1712,1713,1704,1713,1714,1704,1714,1715,1704,1715,1716,1704,1716,1717,1704,1717,1718,1704,1718,1719,1720,1721,1729,1720,1729,1728,1721,1722,1730,1721,1730,1729,1722,1723,1731,1722,1731,1730,1723,1724,1732,1723,1732,1731,1724,1725,1733,1724,1733,1732,1725,1726,1734,1725,1734,1733,1726,1727,1735,1726,1735,1734,1727,1720,1728,1727,1728,1735,1727,1726,1725,1727,1725,1724,1727,1724,1723,1727,1723,1722,1727,1722,1721,1727,1721,1720,1728,1729,1730,1728,1730,1731,1728,1731,1732,1728,1732,1733,1728,1733,1734,1728,1734,1735,1736,1737,1745,1736,1745,1744,1737,1738,1746,1737,1746,1745,1738,1739,1747,1738,1747,1746,1739,1740,1748,1739,1748,1747,1740,1741,1749,1740,1749,1748,1741,1742,1750,1741,1750,1749,1742,1743,1751,1742,1751,1750,1743,1736,1744,1743,1744,1751,1743,1742,1741,1743,1741,1740,1743,1740,1739,1743,1739,1738,1743,1738,1737,1743,1737,1736,1744,1745,1746,1744,1746,1747,1744,1747,1748,1744,1748,1749,1744,1749,1750,1744,1750,1751,1752,1753,1761,1752,1761,1760,1753,1754,1762,1753,1762,1761,1754,1755,1763,1754,1763,1762,1755,1756,1764,1755,1764,1763,1756,1757,1765,1756,1765,1764,1757,1758,1766,1757,1766,1765,1758,1759,1767,1758,1767,1766,1759,1752,1760,1759,1760,1767,1759,1758,1757,1759,1757,1756,1759,1756,1755,1759,1755,1754,1759,1754,1753,1759,1753,1752,1760,1761,1762,1760,1762,1763,1760,1763,1764,1760,1764,1765,1760,1765,1766,1760,1766,1767,1768,1769,1777,1768,1777,1776,1769,1770,1778,1769,1778,1777,1770,1771,1779,1770,1779,1778,1771,1772,1780,1771,1780,1779,1772,1773,1781,1772,1781,1780,1773,1774,1782,1773,1782,1781,1774,1775,1783,1774,1783,1782,1775,1768,1776,1775,1776,1783,1775,1774,1773,1775,1773,1772,1775,1772,1771,1775,1771,1770,1775,1770,1769,1775,1769,1768,1776,1777,1778,1776,1778,1779,1776,1779,1780,1776,1780,1781,1776,1781,1782,1776,1782,1783,1784,1785,1801,1784,1801,1800,1785,1786,1802,1785,1802,1801,1786,1787,1803,1786,1803,1802,1787,1788,1804,1787,1804,1803,1788,1789,1805,1788,1805,1804,1789,1790,1806,1789,1806,1805,1790,1791,1807,1790,1807,1806,1791,1792,1808,1791,1808,1807,1792,1793,1809,1792,1809,1808,1793,1794,1810,1793,1810,1809,1794,1795,1811,1794,1811,1810,1795,1796,1812,1795,1812,1811,1796,1797,1813,1796,1813,1812,1797,1798,1814,1797,1814,1813,1798,1799,1815,1798,1815,1814,1799,1784,1800,1799,1800,1815,1799,1798,1797,1799,1797,1796,1799,1796,1795,1799,1795,1794,1799,1794,1793,1799,1793,1792,1799,1792,1791,1799,1791,1790,1799,1790,1789,1799,1789,1788,1799,1788,1787,1799,1787,1786,1799,1786,1785,1799,1785,1784,1800,1801,1802,1800,1802,1803,1800,1803,1804,1800,1804,1805,1800,1805,1806,1800,1806,1807,1800,1807,1808,1800,1808,1809,1800,1809,1810,1800,1810,1811,1800,1811,1812,1800,1812,1813,1800,1813,1814,1800,1814,1815,1816,1817,1829,1816,1829,1828,1817,1818,1830,1817,1830,1829,1818,1819,1831,1818,1831,1830,1819,1820,1832,1819,1832,1831,1820,1821,1833,1820,1833,1832,1821,1822,1834,1821,1834,1833,1822,1823,1835,1822,1835,1834,1823,1824,1836,1823,1836,1835,1824,1825,1837,1824,1837,1836,1825,1826,1838,1825,1838,1837,1826,1827,1839,1826,1839,1838,1827,1816,1828,1827,1828,1839,1827,1826,1825,1827,1825,1824,1827,1824,1823,1827,1823,1822,1827,1822,1821,1827,1821,1820,1827,1820,1819,1827,1819,1818,1827,1818,1817,1827,1817,1816,1828,1829,1830,1828,1830,1831,1828,1831,1832,1828,1832,1833,1828,1833,1834,1828,1834,1835,1828,1835,1836,1828,1836,1837,1828,1837,1838,1828,1838,1839,1840,1852,1853,1840,1853,1841,1841,1853,1854,1841,1854,1842,1842,1854,1855,1842,1855,1843,1843,1855,1856,1843,1856,1844,1844,1856,1857,1844,1857,1845,1845,1857,1858,1845,1858,1846,1846,1858,1859,1846,1859,1847,1847,1859,1860,1847,1860,1848,1848,1860,1861,1848,1861,1849,1849,1861,1862,1849,1862,1850,1850,1862,1863,1850,1863,1851,1851,1863,1852,1851,1852,1840,1852,1864,1865,1852,1865,1853,1853,1865,1866,1853,1866,1854,1854,1866,1867,1854,1867,1855,1855,1867,1868,1855,1868,1856,1856,1868,1869,1856,1869,1857,1857,1869,1870,1857,1870,1858,1858,1870,1871,1858,1871,1859,1859,1871,1872,1859,1872,1860,1860,1872,1873,1860,1873,1861,1861,1873,1874,1861,1874,1862,1862,1874,1875,1862,1875,1863,1863,1875,1864,1863,1864,1852,1864,1876,1877,1864,1877,1865,1865,1877,1878,1865,1878,1866,1866,1878,1879,1866,1879,1867,1867,1879,1880,1867,1880,1868,1868,1880,1881,1868,1881,1869,1869,1881,1882,1869,1882,1870,1870,1882,1883,1870,1883,1871,1871,1883,1884,1871,1884,1872,1872,1884,1885,1872,1885,1873,1873,1885,1886,1873,1886,1874,1874,1886,1887,1874,1887,1875,1875,1887,1876,1875,1876,1864,1876,1888,1889,1876,1889,1877,1877,1889,1890,1877,1890,1878,1878,1890,1891,1878,1891,1879,1879,1891,1892,1879,1892,1880,1880,1892,1893,1880,1893,1881,1881,1893,1894,1881,1894,1882,1882,1894,1895,1882,1895,1883,1883,1895,1896,1883,1896,1884,1884,1896,1897,1884,1897,1885,1885,1897,1898,1885,1898,1886,1886,1898,1899,1886,1899,1887,1887,1899,1888,1887,1888,1876,1888,1900,1901,1888,1901,1889,1889,1901,1902,1889,1902,1890,1890,1902,1903,1890,1903,1891,1891,1903,1904,1891,1904,1892,1892,1904,1905,1892,1905,1893,1893,1905,1906,1893,1906,1894,1894,1906,1907,1894,1907,1895,1895,1907,1908,1895,1908,1896,1896,1908,1909,1896,1909,1897,1897,1909,1910,1897,1910,1898,1898,1910,1911,1898,1911,1899,1899,1911,1900,1899,1900,1888,1900,1912,1913,1900,1913,1901,1901,1913,1914,1901,1914,1902,1902,1914,1915,1902,1915,1903,1903,1915,1916,1903,1916,1904,1904,1916,1917,1904,1917,1905,1905,1917,1918,1905,1918,1906,1906,1918,1919,1906,1919,1907,1907,1919,1920,1907,1920,1908,1908,1920,1921,1908,1921,1909,1909,1921,1922,1909,1922,1910,1910,1922,1923,1910,1923,1911,1911,1923,1912,1911,1912,1900,1912,1924,1925,1912,1925,1913,1913,1925,1926,1913,1926,1914,1914,1926,1927,1914,1927,1915,1915,1927,1928,1915,1928,1916,1916,1928,1929,1916,1929,1917,1917,1929,1930,1917,1930,1918,1918,1930,1931,1918,1931,1919,1919,1931,1932,1919,1932,1920,1920,1932,1933,1920,1933,1921,1921,1933,1934,1921,1934,1922,1922,1934,1935,1922,1935,1923,1923,1935,1924,1923,1924,1912,1924,1936,1937,1924,1937,1925,1925,1937,1938,1925,1938,1926,1926,1938,1939,1926,1939,1927,1927,1939,1940,1927,1940,1928,1928,1940,1941,1928,1941,1929,1929,1941,1942,1929,1942,1930,1930,1942,1943,1930,1943,1931,1931,1943,1944,1931,1944,1932,1932,1944,1945,1932,1945,1933,1933,1945,1946,1933,1946,1934,1934,1946,1947,1934,1947,1935,1935,1947,1936,1935,1936,1924,1936,1948,1949,1936,1949,1937,1937,1949,1950,1937,1950,1938,1938,1950,1951,1938,1951,1939,1939,1951,1952,1939,1952,1940,1940,1952,1953,1940,1953,1941,1941,1953,1954,1941,1954,1942,1942,1954,1955,1942,1955,1943,1943,1955,1956,1943,1956,1944,1944,1956,1957,1944,1957,1945,1945,1957,1958,1945,1958,1946,1946,1958,1959,1946,1959,1947,1947,1959,1948,1947,1948,1936,1948,1960,1961,1948,1961,1949,1949,1961,1962,1949,1962,1950,1950,1962,1963,1950,1963,1951,1951,1963,1964,1951,1964,1952,1952,1964,1965,1952,1965,1953,1953,1965,1966,1953,1966,1954,1954,1966,1967,1954,1967,1955,1955,1967,1968,1955,1968,1956,1956,1968,1969,1956,1969,1957,1957,1969,1970,1957,1970,1958,1958,1970,1971,1958,1971,1959,1959,1971,1960,1959,1960,1948,1960,1972,1973,1960,1973,1961,1961,1973,1974,1961,1974,1962,1962,1974,1975,1962,1975,1963,1963,1975,1976,1963,1976,1964,1964,1976,1977,1964,1977,1965,1965,1977,1978,1965,1978,1966,1966,1978,1979,1966,1979,1967,1967,1979,1980,1967,1980,1968,1968,1980,1981,1968,1981,1969,1969,1981,1982,1969,1982,1970,1970,1982,1983,1970,1983,1971,1971,1983,1972,1971,1972,1960,1972,1984,1985,1972,1985,1973,1973,1985,1986,1973,1986,1974,1974,1986,1987,1974,1987,1975,1975,1987,1988,1975,1988,1976,1976,1988,1989,1976,1989,1977,1977,1989,1990,1977,1990,1978,1978,1990,1991,1978,1991,1979,1979,1991,1992,1979,1992,1980,1980,1992,1993,1980,1993,1981,1981,1993,1994,1981,1994,1982,1982,1994,1995,1982,1995,1983,1983,1995,1984,1983,1984,1972,1984,1996,1997,1984,1997,1985,1985,1997,1998,1985,1998,1986,1986,1998,1999,1986,1999,1987,1987,1999,2e3,1987,2e3,1988,1988,2e3,2001,1988,2001,1989,1989,2001,2002,1989,2002,1990,1990,2002,2003,1990,2003,1991,1991,2003,2004,1991,2004,1992,1992,2004,2005,1992,2005,1993,1993,2005,2006,1993,2006,1994,1994,2006,2007,1994,2007,1995,1995,2007,1996,1995,1996,1984,1996,2008,2009,1996,2009,1997,1997,2009,2010,1997,2010,1998,1998,2010,2011,1998,2011,1999,1999,2011,2012,1999,2012,2e3,2e3,2012,2013,2e3,2013,2001,2001,2013,2014,2001,2014,2002,2002,2014,2015,2002,2015,2003,2003,2015,2016,2003,2016,2004,2004,2016,2017,2004,2017,2005,2005,2017,2018,2005,2018,2006,2006,2018,2019,2006,2019,2007,2007,2019,2008,2007,2008,1996,2008,2020,2021,2008,2021,2009,2009,2021,2022,2009,2022,2010,2010,2022,2023,2010,2023,2011,2011,2023,2024,2011,2024,2012,2012,2024,2025,2012,2025,2013,2013,2025,2026,2013,2026,2014,2014,2026,2027,2014,2027,2015,2015,2027,2028,2015,2028,2016,2016,2028,2029,2016,2029,2017,2017,2029,2030,2017,2030,2018,2018,2030,2031,2018,2031,2019,2019,2031,2020,2019,2020,2008,2020,1840,1841,2020,1841,2021,2021,1841,1842,2021,1842,2022,2022,1842,1843,2022,1843,2023,2023,1843,1844,2023,1844,2024,2024,1844,1845,2024,1845,2025,2025,1845,1846,2025,1846,2026,2026,1846,1847,2026,1847,2027,2027,1847,1848,2027,1848,2028,2028,1848,1849,2028,1849,2029,2029,1849,1850,2029,1850,2030,2030,1850,1851,2030,1851,2031,2031,1851,1840,2031,1840,2020,2032,2034,2035,2032,2035,2033,2036,2037,2039,2036,2039,2038,2032,2033,2037,2032,2037,2036,2034,2038,2039,2034,2039,2035,2032,2036,2038,2032,2038,2034,2033,2035,2039,2033,2039,2037,2040,2042,2043,2040,2043,2041,2044,2045,2047,2044,2047,2046,2040,2041,2045,2040,2045,2044,2042,2046,2047,2042,2047,2043,2040,2044,2046,2040,2046,2042,2041,2043,2047,2041,2047,2045,2048,2049,2055,2048,2055,2054,2049,2050,2056,2049,2056,2055,2050,2051,2057,2050,2057,2056,2051,2052,2058,2051,2058,2057,2052,2053,2059,2052,2059,2058,2053,2048,2054,2053,2054,2059,2053,2052,2051,2053,2051,2050,2053,2050,2049,2053,2049,2048,2054,2055,2056,2054,2056,2057,2054,2057,2058,2054,2058,2059],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]];function fc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d"),r=3102904;t(s,n,e,()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);let a=new qn(i);return a.colorSpace=Ft,a.anisotropy=4,a}function Hs(n,e,t,i,s,r,o=1){n.lineWidth=o,n.strokeStyle=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke()}function h4(n,e,t,i){let s=n.createImageData(e,t),r=new Float32Array(e*t);for(let o of[242,79,28,9,3,1]){let a=Math.ceil(e/o)+2,l=Float32Array.from({length:a*(2+Math.ceil(t/o))},()=>i()-.5),c=o>20?1:.63;for(let u=0,h=0;u<t;u++){let d=Math.floor(u/o)*a,f=u%o/o;for(let m=0;m<e;m++,h++){let x=d+Math.floor(m/o),g=m%o/o;r[h]+=c*((l[x]*(1-g)+l[x+1]*g)*(1-f)+(l[x+a]*(1-g)+l[x+a+1]*g)*f)}}}for(let o=0,a=0;o<t;o++)for(let l=0;l<e;l++,a++){let c=r[a],u=t*.568+1.4*c+Math.sin(l*.014),h=o>u,d=1-Math.pow(Math.abs(2*o/t-1),9)*.32,m=c<-.83+.32*Math.abs(o/t-.5)+.28*Math.exp(-Math.abs(o-u)*.09)?c<-1.06?[83,78,72]:[151,133,110]:h?[54,103,97]:[165,169,149],x=(1+.28*c+(i()-.5)*.13)*d;for(let g=0;g<3;g++)s.data[4*a+g]=m[g]*x;s.data[4*a+3]=255}n.putImageData(s,0,0);for(let o=0;o<230;o++){let a=e*i(),l=t*i()*.7;Hs(n,a,l,a+i()*2,l+20+i()**4*300,"#45352e14",i()*4)}for(let o=0;o<26;o++){let a=e*i(),l=i()*t*.85,c=(i()-.5)*6;for(let u=0;u<60;u++){let h=a+c+(i()-.5)*9,d=l+i()*6;Hs(n,a+1,l,h+1,d,"#dbd0be55",1.4),Hs(n,a,l,h,d,"#32292699",1.58-u*.02),a=h,l=d,i()<.08&&(c=-c)}}Hs(n,0,t*.561,e,t*.561,"#293e37c9",4)}function d4(n,e,t,i){n.fillStyle="#291f1b",n.fillRect(0,0,e,t);for(let s=0;s<26;s++)for(let r=-1;r<6;r++){let o=r*200+s%3*67,a=s*40;n.fillStyle="hsl("+(21+i()*8)+" 26% "+(22+i()*14)+"%)",n.fillRect(o,a,199,39);for(let l=0;l<25;l++){let c=o+i()*58,u=a+i()*36;Hs(n,c,u,c+i()*134,u+i()*2,"#24170e35",.5+i())}}}function f4(n,e,t,i){n.fillStyle="#542b2b",n.fillRect(0,0,e,t);let s=(r,o,a,l)=>{n.fillStyle=l,n.beginPath(),n.moveTo(r-a,o),n.lineTo(r,o-a),n.lineTo(r+a,o),n.lineTo(r,o+a),n.fill()};for(let r=0;r<7;r++)n.strokeStyle=["#2b2523","#c0a077","#86533f","#393e42"][r%4],n.lineWidth=r===3?18:4,n.strokeRect(7+r*10,7+r*10,e-14-r*20,t-14-r*20);for(let r=30;r<e;r+=32)for(let o of[37,t-37])s(r,o,8,"#c19364");for(let r=37;r<t;r+=32)for(let o of[37,e-37])s(o,r,8,"#c19364");for(let r=95;r<e-75;r+=45)for(let o=98;o<t-70;o+=45)s(r,o,9,"#905444");for(let r of[e*.235,e*.5,e*.765]){for(let[o,a]of[[132,"#aa7d53"],[125,"#242b31"],[110,"#7d4135"],[95,"#d1ab7c"],[76,"#372c26"],[55,"#4b5854"],[29,"#dbba85"]])s(r,t/2,o,a);for(let o=0;o<8;o++)s(r+54*Math.sin(o*.785),t/2+54*Math.cos(o*.785),9,"#822d22")}for(let r=0;r<t;r+=2)Hs(n,0,r,e,r,"#1c161655",1);for(let r=0;r<7e3;r++)n.fillRect(i()*e,i()*t,1+i()*4,.7)}function p4(n,e,t){n.fillStyle="#dfceac",n.fillRect(0,0,e,t),n.fillStyle="#822e1e",n.fillRect(0,0,e,63),n.fillStyle="#eddcb3",n.font="bold 30px monospace",n.fillText("1989   /   XI",17,44),n.fillStyle="#814028",n.font="bold 182px serif",n.fillText("17",38,225),Hs(n,25,245,e-25,245,"#91684d",3),n.font="bold 22px monospace",n.fillText("П Я Т Н И Ц А",25,279),n.fillStyle="#476059",n.font="18px monospace";for(let i=0;i<30;i++)n.fillText((i+1).toString(),20+32*((i+2)%7),323+23*Math.floor((i+2)/7))}function Xd(n,{wall:e,desk:t}){let i=new jt;i.name="Block 17 / 1989",n.add(i);let s=fc(1536,1024,h4),r=fc(1024,1024,d4),o=fc(1024,600,f4),a=fc(256,448,p4),l=t.material.color.clone(),c=e.material,u=new ut({map:s,bumpMap:s,bumpScale:.003,roughness:.97}),h=new ut({map:r,bumpMap:r,bumpScale:.003,roughness:.72}),d=new ut({map:o,roughness:1}),f=new Map,m=new Map;function x(W){return W?.isMaterial?W:(f.has(W)||f.set(W,new ut({color:W,roughness:.74})),f.get(W))}function g(W,pe,fe,X,ee,ue=0,me=0,ye=0){let Ie=x(ee),Ge=W.index?W.toNonIndexed():W;Ge!==W&&W.dispose(),Ge.rotateX(ue),Ge.rotateY(me),Ge.rotateZ(ye),Ge.translate(pe,fe,X),m.has(Ie)||m.set(Ie,[]),m.get(Ie).push(Ge)}function p(W,pe,fe,X,ee,ue,me,ye=0,Ie=0){g(ye?new Fn(X,ee,ue,2,ye):new Ct(X,ee,ue),W,pe,fe,me,0,Ie)}function b(W,pe,fe){g(new Zn(new Dn(W.map(X=>new O(...X))),32,pe,10),0,0,0,fe)}let _=11378816,v=4796455,E=4739147,C=9597013;p(0,.525,-.556,4.2,2.65,.04,u),p(0,.525,3.69,4.2,2.65,.055,u);for(let W of[-1,1])p(W*2.058,.525,1.57,.044,2.65,4.22,u),p(W*2.017,-.733,1.57,.04,.105,4.2,v),p(W*2.004,1.786,1.57,.067,.075,4.2,_);p(0,-.809,1.57,4.12,.05,4.22,h),p(0,1.85,1.57,4.12,.044,4.22,10393991),p(0,-.727,3.63,4.11,.108,.038,v),p(-.1,-.779,1.631,2.08,.012,2.92,d,.004);for(let W of[-.89,.89])p(W,-.61,-.007,.137,.35,.82,v);let T=new ut({emissive:16748873,emissiveIntensity:.88,color:7357999});p(1.26,.245,3.62,1.055,2.105,.09,v,.008),p(1.266,.225,3.558,.904,1.99,.04,T),p(1.27,.237,3.544,.897,1.965,.067,7163964,.006);for(let W of[-.25,.703])p(1.27,W,3.504,.702,.753,.032,5585711,.012),p(1.27,W,3.478,.647,.692,.026,7952962,.018);p(.914,.215,3.475,.052,.178,.025,C,.006),p(.962,.245,3.43,.131,.024,.026,_,.01),p(1.28,.847,3.451,.091,.045,.019,E,.012),p(1.256,1.421,3.608,.367,.134,.056,E,.022),p(1.256,1.421,3.549,.317,.103,.084,T,.032);for(let W=0;W<7;W++)p(1.132+W*.041,1.421,3.501,.007,.102,.015,E);for(let W of[-1,1])p(1.256,1.421+.035*W,3.501,.315,.006,.014,E);b([[1.418,1.427,3.59],[1.654,1.449,3.59],[1.695,1.234,3.59],[1.715,.802,3.59],[1.718,.232,3.59]],.008,E),p(1.716,.212,3.593,.103,.122,.057,C,.009),p(1.716,.207,3.556,.048,.062,.029,_,.006);let I=new $e(new Ct(.013,1.78,.013),x(1512725));I.position.set(.818,.134,3.522),I.visible=!1,i.add(I);for(let W of[.2,1.44])p(1.788,.216,W,.447,2.011,.046,v,.005);for(let W=0;W<6;W++)p(1.79,-.74+W*.389,.82,.45,.038,1.28,6044715,.006);for(let W=0;W<5;W++)for(let pe=0;pe<14;pe++){if(pe>=9&&W===3||pe<6&&W===1)continue;let fe=.204+.102*Math.abs(Math.sin(pe*8.2+W)),X=.291+pe*.081;p(1.74,-.72+W*.389+fe*.5,X,.26,fe,.072,[6896949,5328438,3424322,2572871,7758410][(pe+2*W)%5],.004),p(1.605,-.72+W*.389+fe*.72,X,.009,.021,.052,C)}p(-.456,.776,3.622,2.18,1.31,.023,d),p(-.456,.776,3.6,2.181,1.308,.019,d,0,Math.PI);for(let W=0;W<54;W++)p(-1.5+W*.039,.095,3.593,.012,.071,.008,11965811);for(let W=0;W<4;W++)p(-1.29+.54*W,-.676,3.15,.082,.212,.39,v);p(-.46,-.504,3.147,2.03,.21,.782,v,.03);for(let W=0;W<3;W++){let pe=-1.087+.63*W;p(pe,-.336,3.072,.629,.184,.691,6705995,.057),p(pe,-.101,3.421,.627,.574,.166,6048576,.061);for(let fe=0;fe<3;fe++)p(pe-.164+.164*fe,-.068,3.333,.017,.017,.024,v,.008)}for(let W of[-1.502,.582])p(W,-.26,3.138,.157,.478,.825,4404785,.055);for(let W of[-1.087,-.457,.173])p(W,-.298,2.731,.583,.008,.011,9794652,.004),p(W,.16,3.406,.571,.009,.021,8873048,.003);g(new Fn(.43,.39,.172,3,.082),.272,-.042,3.139,d,-.2,.328,.176),g(new Fn(.39,.41,.128,3,.06),-.984,-.061,3.183,3426382,-.23,-.151,-.221),p(-1.767,-.29,2.018,.501,.956,1.452,3619379,.012),p(-1.754,.214,2.018,.552,.076,1.49,C,.006);for(let W=0;W<3;W++)p(-1.504,-.284,1.544+W*.474,.041,.82,.447,6705472,.008),p(-1.47,-.184,1.694+W*.474,.043,.144,.031,_);p(-1.99,.872,2.054,.101,1.055,.81,v,.016),p(-1.923,.872,2.054,.038,.974,.746,6585471,.018);let w=3296850;b([[-1.9,1.354,2.328],[-1.9,1.199,2.187],[-1.9,.991,2.231],[-1.9,.804,2.154],[-1.9,.749,2.031]],.003,w),b([[-1.9,.989,2.23],[-1.9,.937,2.273],[-1.9,.817,2.355],[-1.9,.771,2.407]],.002,w);for(let W=0;W<3;W++){let pe=1.674+.112*W,fe=.347+.016*W;g(new ai(.038,.04,fe-.251,18),-1.763,(fe+.251)/2,pe,2444098),g(new ai(.024,.038,.029,18),-1.763,fe+.014,pe,2444098),g(new ai(.017,.017,.044,18),-1.763,fe+.043,pe,2444098),g(new ai(.02,.02,.02,18),-1.763,fe+.067,pe,C),g(new ai(.04,.041,.059,18),-1.763,fe-.047,pe,_)}for(let W=0;W<3;W++)p(-1.722,.266+W*.037,2.342,.26,.036,.28,6830632,.003,.07*W),p(-1.716,.266+W*.037,2.342,.257,.026,.267,_,0,.07*W);let[S,L,z]=Wd,q=new nt(S.map(W=>W/1e4),3);for(let[W,pe]of[[[0,1,2],8622472],[[3,4],E],[[5,6,10],C],[[7,8,9],7744540]]){let fe=new xt;fe.setAttribute("position",q.clone());let X=[];z.forEach((ue,me)=>{W.includes(ue)&&X.push(L[3*me],L[3*me+1],L[3*me+2])}),fe.setIndex(X),fe.computeVertexNormals();let ee=new $e(fe,new ut({color:pe,roughness:.74,metalness:.24}));ee.position.set(-1.89,-.699,.935),ee.rotation.y=Math.PI/2,ee.name="District radiator / Bob",i.add(ee)}for(let W of[-.634,-.14])b([[-1.89,W,.985],[-1.89,W,1.115],[-1.896,W-.04,1.22],[-1.898,W-.042,1.465]],.016,E);b([[-1.89,-.79,1.13],[-1.89,.13,1.13],[-1.89,1.2,1.13],[-1.89,1.85,1.13]],.015,E),b([[.16,1.81,1.45],[.16,1.67,1.45],[.16,1.51,1.45],[.16,1.42,1.45]],.005,E),g(new ai(.058,.28,.2,36),.16,1.36,1.45,3299162);let U=new ut({color:_,emissive:15319187,emissiveIntensity:.4});g(new As(.064,16,12),.16,1.259,1.45,U),p(1.177,.457,-.462,.335,.531,.045,v,.01);let Z=new ut({map:a,roughness:.93});p(1.177,.444,-.431,.31,.478,.03,Z),b([[-.02,.76,-.48],[.34,.685,-.48],[.719,.694,-.48],[1.4,.8,-.48],[1.95,.746,-.48]],.006,2303779);for(let[W,pe]of[[.02,.751],[.34,.685],[.719,.694],[1.4,.8],[1.915,.753]])p(W,pe,-.479,.016,.046,.024,E);for(let W of[.014,.04])p(W,.691,-.483,.012,2.22,.012,4804162);p(1.722,.31,-.45,.166,.208,.101,6651512,.016),p(1.722,.308,-.385,.091,.135,.048,3223336,.009),p(1.722,.321,-.344,.066,.076,.05,_,.008);for(let[W,pe]of m){let fe=new $e(ac(pe),W);fe.receiveShadow=!0,i.add(fe),pe.forEach(X=>X.dispose())}let V=new Qt(9161706,.85,4.6,2);V.position.set(-1.32,.37,.81);let H=new Qt(16749914,.41,1.93,2);H.position.set(1.02,-.586,3.042);let Y=new Qt(16757353,.56,2.36,2);Y.position.set(1.184,1.313,3.224);let P=new Qt(14070673,.73,3.7,2);P.position.set(.16,1.186,1.45),n.add(V,H,P,Y);let K=t.material.roughness;function oe(W,pe){i.visible=pe||W,e.visible=!W,t.material.color.copy(l).multiplyScalar(W?.44:1),t.material.roughness=W?.93:K,V.visible=H.visible=P.visible=Y.visible=pe||W}function xe(W,pe,fe,X,ee){if(!i.visible)return;V.color.set(pe),V.intensity=.94;let me=!ee&&(fe==="footsteps"&&X<3.6||fe==="knock"&&X<1.92)?Math.min(1,X*4,((fe==="knock"?1.92:3.6)-X)*3):0;I.visible=me>.28,H.intensity=.76*W*(1-.97*me),Y.intensity=.894*W*(1-.56*me),P.intensity=.74*W,U.emissiveIntensity=.57*W,T.emissiveIntensity=1.5*W*(1-.57*me)}return{apply:oe,light:xe,dispose(){n.remove(V,H,P,Y,i);let W=new Set([a,s,o,r,c]);i.traverse(pe=>{pe.isMesh&&(W.add(pe.geometry),W.add(pe.material))}),W.delete(c);for(let pe of W)pe.dispose()}}}function Yd(n){let e=n;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function qd(n,e,t=!1){let{ctx:i,map:s}=Kn(n,e),r=Yd(4786),o=n,a=e;t&&(i.translate(n,0),i.rotate(Math.PI/2),o=e,a=n),i.fillStyle=t?"#794535":"#95543b",i.fillRect(0,0,o,a);let l=a/(t?45:8);for(let c=0;c<a-.01;c+=l){let u=t?r()*.28:.06+r()*.18;i.fillStyle="rgba(20,6,6,"+u+")",i.fillRect(0,c,o,l),i.save(),i.beginPath(),i.rect(0,c,o,l),i.clip();let h=r()*o,d=c+r()*l;for(let f=0;f<l*5;f++){let m=c+r()*l,x=r()*o*1.35-o*.35,g=r()**2*o*.75+21;i.beginPath(),i.strokeStyle=r()<.46?"rgba(246,192,132,.12)":"rgba(46,12,2,.19)",i.lineWidth=.2+r()*1.23;for(let p=0;p<g;p+=9){let b=x+p,_=(b-h)*.004,v=(m-d)/l;i.lineTo(b,m+Math.sin(b*.01+m*.063)*1.5+Math.cos(b*.015+m*.12)+33*v*Math.exp(-_*_-5*v*v)+Math.sin(b*.064)*.47)}i.stroke()}if(i.restore(),t){let f=i.createLinearGradient(0,c,0,c+l);for(let[m,x]of[[0,"#1c0d0aee"],[.047,"#120602cc"],[.081,"#19080377"],[.23,"#c581560a"],[.68,"#ffb88612"],[.9,"#ffca8530"],[.96,"#ffbf853f"],[1,"#341606dd"]])f.addColorStop(m,x);i.fillStyle=f,i.fillRect(0,c,o,l)}else i.fillStyle="#280f0cc0",i.fillRect(0,c,o,1.4),i.fillStyle="#e7ae8266",i.fillRect(0,c+1.6,o,1.2)}for(let c=0;c<o*a/22;c++)i.fillStyle=r()<.55?"#ffe9b528":"#0a01053a",i.fillRect(r()*o,r()*a,r()*5+.3,r()*1.5);return s.anisotropy=8,s}function m4(){let{ctx:n,map:e}=Kn(768,896),t=Yd(945),i=n.createLinearGradient(0,0,0,896);i.addColorStop(0,"#16263d"),i.addColorStop(.53,"#418793"),i.addColorStop(1,"#112127"),n.fillStyle=i,n.fillRect(0,0,768,896);for(let s=0;s<16;++s){let r=s*58,o=176+t()*330;n.fillStyle=t()<.5?"#162131":"#0a1622",n.fillRect(r,896-o,72,540);for(let a=0;a<4;++a)for(let l=0;l<15;++l)t()>.21||(n.fillStyle=t()<.7?"#90bfc1":"#ffe6a9",n.shadowColor=n.fillStyle,n.shadowBlur=16,n.fillRect(r+a*16+4,911-o+l*26,8,11),n.shadowBlur=0)}return e}function g4(){let{ctx:n,map:e}=Kn(2048,1024);n.fillStyle="#fff",n.fillRect(0,0,2048,1024),n.translate(1024,512),n.scale(1024,1024);function t(i,s,r,o,a,l,c){n.save(),n.translate(i,s),n.rotate(a),n.filter="blur("+l+"px)",n.fillStyle="rgba(14,3,5,"+c+")",n.beginPath(),n.roundRect(-r/2,-o/2,r,o,Math.min(r,o)*.15),n.fill(),n.restore()}for(let[i,s,r,o,a]of[[-.36,-.049,.6,.37,-.435],[.248,.313,.526,.202,.105],[.232,.013,.092,.092,0],[.413,-.075,.145,.041,.24],[.621,-.14,.176,.04,.5],[.65,.18,.18,.121,.22]])t(i,s,r*1.06,o*1.09,a,26,.66),t(i,s,r*.98,o*.98,a,6,.86);return t(0,-.483,2,.13,0,47,.95),e.colorSpace=$n,e}function x4(n){let e=new is,t=13943195,i=5849397,s=4404010;e.box("rubber",1907481,0,0,5,144,254,15,7),e.box("resin",t,0,0,26,144,253,42,12),e.box("resin",11377527,0,2,47,135,237,6,4),e.box("resin",t,0,0,51,133,234,7,5),e.box("rubber",s,30,-5,55,60,78,3,2);for(let o=0;o<12;o++){let a=12+o%3*18,l=22-Math.floor(o/3)*18;e.box("resin",o===11?10893600:10128241,a,l,59,15.2,15,7,2),e.mark("123456789*0#"[o],16773076,a,l,62.6,6,8)}e.box("steel",8216893,30,51,56,60,20,3,1),e.box("resin",15981997,30,51,58,56,16,2),e.mark("EXT.   317",s,30,51,59.15,44,10);for(let o=0;o<5;o++)e.box("rubber",s,30,-65-o*5,55,47,1.9,1.9,.65);e.box("pilot",14102549,31,86,56,25,7,4,2);for(let o of[-1,1]){let a=o*89;e.box("rubber",s,-34,a,55,58,60,12,6),e.box("resin",t,-34,a,76,61,64,43,12),e.box("resin",12035714,-34,a,61,62,62,3,1),e.turn("resin",11179894,-34,a,49,[[24,0],[27,4],[27,8],[23,10]],wt)}for(let o=0;o<21;o++){let a=(o-10)*.1;o||e.tube("resin",15256994,22,[[-34,-98,88],[-34,-58,94],[-34,0,99],[-34,58,94],[-34,98,88]],32,20),o>=3&&o<=17&&e.box("resin",11244916,-34,a*78,77-a*a*8,25,2.4,6,1)}let r=[];for(let o=0;o<=380;o++){let a=o/380,l=a*2*Math.PI*38;r.push([-34+70*a+.7*Math.sin(a*6)+6*Math.cos(l)*Math.cos(a*Math.PI),-120-144*Math.sin(a*Math.PI)+6*Math.cos(l)*Math.sin(a*Math.PI),75-40*a+6*Math.sin(l)])}return e.tube("rubber",i,2.4,r,450,6),e.box("rubber",i,-32,-123,75,10,15,10,2),e.tube("resin",i,3.8,[[0,120,14],[0,178,11],[0,275,10],[0,560,11]]),e.bake(),e.group.position.set(.731,.474,-.505),e.group.name="Extension 317",n.add(e.group),o=>{e.mesh.pilot.material.emissiveIntensity=o?8:.07,e.group.rotation.z=o?.005:0}}function Zd(n){let e=[];function t(d,f,m,x,g,p,b,_=.68,v=0){let E=new $e(v?new Fn(d,f,m,2,v):new Ct(d,f,m),new ut({color:b,roughness:_}));return E.position.set(x,g,p),E.castShadow=E.receiveShadow=!0,n.add(E),E}function i(d,f,m){e.push(f),Object.assign(d.material,{map:f,bumpMap:f,bumpScale:m})}let s=t(3.2,2,.04,0,.68,-.534,14732986,.71);i(s,qd(2048,1024,!0),.0032);let r=t(2,.055,1,0,-.0275,0,15982028,.355,.009);i(r,qd(2048,1024),82e-5);let o=g4();e.push(o),r.material.aoMap=o,r.material.aoMapIntensity=1,r.material.roughnessMap=r.material.map,r.material.roughness=1.06,t(2,.007,.98,0,-.043,.014,5581853,.36,.003),t(1.95,.49,.935,0,-.307,-.008,3152921,.82,.006);for(let d=-1;d<=1;d++){let f=d*.637,m=t(.627,.24,.048,f,-.187,.463,6961450,.6,.005);m.material.map=r.material.map,t(.189,.049,.016,f,-.128,.49,10251322,.38,.005).material.metalness=.72,t(.155,.024,.024,f,-.13,.507,4534563,.32,.005)}t(2,.031,.023,0,.016,-.488,3284761,.37,.004);let a=t(.98,1.05,.023,-.93,.648,-.478,2111566);a.castShadow=!1;let l=m4();e.push(l),a.material.emissive.set(13762303),a.material.emissiveMap=l;for(let d=0;d<16;d++){let f=t(1.03,.024,.05,-.93,.172+d*.061,-.426,2368809);f.rotation.x=-.27}for(let d=0;d<2;d++)t(.044,1.085,.102,-1.445+d*1.022,.64,-.437,2694941,.51,.002);t(1.095,.035,.16,-.934,.115,-.44,6044715,.54,.003);for(let d=0;d<2;d++)t(.003,.945,.005,-.55-d*.296,.627,-.397,6640709);for(let d=0;d<6;d++)t(.201,.0019,.124,.671+d*.002,.002+d*.0017,.182,15652006).rotation.y=-.09-d*.031;let c=t(.061,.014,.038,.679,.02,.204,7483942,.47,.003);c.rotation.y=.27;let u=new $e(new Yn([[.016,0],[.016,.005],[.009,.013],[.007,.036],[.019,.043],[.022,.052],[.018,.066],[0,.071]].map(([d,f])=>new Se(d,f)),28),new ut({color:6501921,roughness:.36}));u.position.set(.679,.027,.204),u.castShadow=!0,n.add(u);let h=x4(n);return{panes:a,ring:h,wall:s,desk:r,dispose(){for(let d of e)d.dispose()}}}var y4=`
 varying vec2 uv0;
 void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,v4=`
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
`,_4=`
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
`;function Jd(n,e){let t=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new Rt({uniforms:t,vertexShader:y4,fragmentShader:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function $d(n){let e=n.extensions.has("EXT_color_buffer_float")?ns:An,t=new ws(1,1),i=new ln(1,1,{type:e,depthTexture:t,samples:Math.min(4,n.capabilities.maxSamples)}),s=[4,12,30].map(()=>new ln(1,1,{type:e,depthBuffer:!1})),r=Jd(v4,{frame:null,px:new Se,first:1}),o=Jd(_4,{frame:i.texture,zbuf:t,px:new Se,day:0,clock:0,grain:0,focal:1.55,exposure:1,tight:s[0].texture,mid:s[1].texture,haze:s[2].texture}),a=new $e(new It(2,2),o);a.frustumCulled=!1;let l=new Li(-1,1,1,-1,0,1),c=new Se;function u(){n.getDrawingBufferSize(c),i.setSize(c.x,c.y),s.forEach((d,f)=>{let m=[4,12,30][f];d.setSize(Math.ceil(c.x/m),Math.ceil(c.y/m))}),o.uniforms.px.value.set(1/c.x,1/c.y)}function h(d,f,m,x,g){n.setRenderTarget(i),n.render(d,f);let p=i;a.material=r;for(let _ of s){let v=r.uniforms;v.px.value.set(1.38/p.width,1.38/p.height),v.frame.value=p.texture,v.first.value=+(p===i),n.setRenderTarget(_),n.render(a,l),p=_}let b=o.uniforms;b.clock.value=g.steady?0:x*.001,b.day.value=+g.day,b.grain.value=g.steady?.018:.044,b.exposure.value=g.flatStyle==="aged"?g.day?.74:.92:g.day?.84:1.11,b.focal.value=m,a.material=o,n.setRenderTarget(null),n.render(a,l)}return{resize:u,render:h,dispose(){a.geometry.dispose(),o.dispose(),r.dispose(),i.dispose(),t.dispose(),s.forEach(d=>d.dispose())}}}function Kd(n,e,t,i,s,r){let o=new sc({antialias:!1,alpha:!1,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=al,n.append(o.domElement);let a=new Ss,l=new Vt(26,1,.025,9),c=new oc,u=new Dr(o),h=u.fromScene(c,.04);a.environment=h.texture,c.dispose(),u.dispose(),a.background=new Xe("#100c0d");let d=Vd(),f=Fd(a),m=Zd(a),x=$d(o),g=Xd(a,m),p=fd(a),b=pd(a,m.panes),_=Gd();a.add(_.group);let v=new $e(new Ct(.251,.017,.066),new ut({color:2367003}));v.position.set(0,-.0085,-.039),_.group.add(v);let E=new Do(10201561,8479310,.25),C=new Di(8900351,.88);C.position.set(-1.3,1.35,-1.7);let T=new Tr(16759672,1,1.88,.97,.74,2);T.castShadow=!0,T.shadow.mapSize.set(1024,1024),T.shadow.camera.near=.04,T.shadow.camera.far=2.3,T.shadow.bias=-2e-4,T.shadow.normalBias=.0011;let I=new Qt(16751197,.06,.93,2),w=new Tr(16760689,.74,1.36,.705,.73,2);w.castShadow=!0,w.shadow.mapSize.set(512,512),w.shadow.camera.near=.08,w.shadow.bias=-4e-4,w.shadow.normalBias=.001;let S=new Qt(16756057,.12,.87,2),L=new Qt(4441054,.13,1.22,2);L.position.set(-.775,.56,-.11);let z=new Qt(16760713,.22,1.15,2);z.position.set(.47,.37,.025);let q=new Qt(6807020,.048,1.35,2);q.position.set(.012,.43,.115);let U=new Di(16768437,0);U.target.position.set(.03,0,.12),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),Object.assign(U.shadow.camera,{left:-1.45,right:1.45,top:1.1,bottom:-1.1,near:.06,far:5}),U.shadow.camera.updateProjectionMatrix(),U.shadow.bias=-2e-4,U.shadow.normalBias=8e-4,U.shadow.autoUpdate=!1,a.add(U,U.target);let Z=new Di(16768697,.3);Z.position.set(1,1,1),a.add(E,C,T,T.target,w,w.target,I,S,L,Z,z,q);let V,H,Y=0,P="quiet",K=0,oe=!0,xe=new O,W=new O,pe=new O,fe=new O,X=new O,ee=o.domElement,ue=!1,me=0,ye=-.12,Ie=null;function Ge(se){if(!Ie||se&&se.pointerId!==Ie.id)return;let{id:he}=Ie;Ie=null,ee.hasPointerCapture(he)&&ee.releasePointerCapture(he)}function M(se){!ue||!se.isPrimary||se.button!==0||(Ie={id:se.pointerId,x:se.clientX,y:se.clientY},ee.setPointerCapture(se.pointerId))}function N(se){if(!ue||Ie?.id!==se.pointerId)return;let he=2.2/Math.max(250,Math.min(ee.clientHeight,ee.clientWidth));me-=(se.clientX-Ie.x)*he,ye=Rr.clamp(ye+(se.clientY-Ie.y)*he,-1.31,1.31),Ie.x=se.clientX,Ie.y=se.clientY}let B={pointerdown:M,pointermove:N,pointercancel:Ge,pointerup:Ge,lostpointercapture:Ge};for(let[se,he]of Object.entries(B))ee.addEventListener(se,he);function k(se){Ge(),ue=se,oe=!0,me=0,ye=-.12,F(),D()}function J(se){ue&&(me+=se*Math.PI/2,ye=-.12)}let ce=th(o.domElement,(se,he)=>{if(ue||!V)return"";let be=o.domElement.getBoundingClientRect(),Ce=(Le,Oe,Ee)=>{let[Ye,G,Me]=Le;if(X.set(Ye,G,Me).project(l),Math.abs(X.z)>1)return!1;let Te=.025*9/(9-(X.z+1)*.5*(9-.025)),Pe=be.height*.5*l.projectionMatrix.elements[5]/Te;return Math.abs(se-be.left-be.width*(.5+.5*X.x))<Math.max(Oe*Pe,15)&&Math.abs(he-be.top-be.height*(.5-.5*X.y))<Math.max(Ee*Pe,15)};if(Ce([.731,.474,-.43],.076,.128))return"extension";if(e.device!=="tv")return"";if(e.keyboard==="cassette"&&Ce(new O(.175,.038,.289).applyMatrix4(V.board).toArray(),.08,.036))return"deckPlay";let ge=1/0,Re="";for(let[Le,Oe]of Object.entries(Vi)){if(X.set(...Oe.center).multiplyScalar(.001).applyMatrix4(V.receiver).project(l),Math.abs(X.z)>1)continue;let Ee=be.left+be.width*(.5+.5*X.x),Ye=be.top+be.height*(.5-.5*X.y),G=Math.hypot(se-Ee,he-Ye),Me=.025*9/(9-(X.z+1)*.5*(9-.025)),Te=Math.max(13,be.height*Oe.radius*5e-4*l.projectionMatrix.elements[5]/Me);G<=Te&&G<ge&&(Re=Le,ge=G)}return Re},t,i),ae=null,le,Ae,Ne,R,y=0;function D(){let{color:se,device:he,keyboard:be,lamp:Ce}=e,ge=us(Ae||e.sky),Re=[se,he,be,Ce].join("/");if(H!==Re){let _e=Ad({device:he,color:se,keyboard:be,lamp:Ce,screenMaterial:d.material,staged:!0});V?.dispose(),V=_e,H=Re,a.add(V.group),T.position.copy(V.lampPoint),I.position.copy(V.lampPoint),T.target.position.set(.225,-.025,.082),w.position.copy(T.position),w.position.z-=.105,w.position.y-=.292,w.position.x-=.182,w.target.position.set(.468,.436,-.52);let{position:de,quaternion:ke}=V.screen;fe.set(0,0,1).applyQuaternion(ke),S.position.copy(de).addScaledVector(fe,.139),S.position.y-=.156;let qe=he==="tv";_.group.position.set(qe?.116:he==="desktop"?.055:.148,qe?.48:he==="desktop"?.504:.397,qe?-.059:he==="desktop"?-.045:-.026),_.group.position.applyMatrix4(V.receiver),_.group.quaternion.copy(ke),v.visible=qe;for(let ht of[T,w])ht.shadow.autoUpdate=!1,ht.shadow.needsUpdate=!0}r?.(Ne||e.weather);let Le=Ae||e.sky,[Oe,Ee,Ye,G,Me,Te]=nh(Le),Pe=e.flatStyle==="aged";g.apply(Pe,ue),V.tune(e),a.environmentIntensity=ge?.4:Le==="night"?.065:.092,m.panes.material.emissiveIntensity=G,m.panes.material.emissive.set(Ee),E.intensity=Ye,E.color.set(Oe),E.groundColor.set(Me),C.intensity=ge?1.25:Le==="night"?.26:.68,C.color.set(Oe),Z.color.set(Le==="night"?16772046:Oe),Z.intensity=ge?.46:Le==="night"?.094:.36,L.color.set(Ee),L.intensity=.151+Te*.18+(Le==="blueHour"?.132:0),U.position.set(-1.68,Le==="noon"?1.42:Le==="dawn"?.92:.56,-1.23),U.color.set(Ee),U.intensity=Te*1.6,(le!==Le||T.shadow.needsUpdate)&&(U.shadow.needsUpdate=!0),le=Le,d.uniforms.sky.value.set(Ee),S.color.set((bi[e.phosphor]||bi.green)[2]);for(let[_e,de]of Object.entries(oa(e,"tubeCRT")))d.uniforms[_e].value=de;d.uniforms.steady.value=+e.steady,d.uniforms.day.value=+ge}function F(){let se=n.clientWidth,he=n.clientHeight;!se||!he||(o.setPixelRatio(Math.min(window.devicePixelRatio,1.8,Math.sqrt(4608e3/(se*he)))),l.aspect=se/he,l.fov=ue?Math.min(86,Math.max(71,84/l.aspect)):2*Math.atan(Math.max(.231,.445/l.aspect))*180/Math.PI,l.updateProjectionMatrix(),o.setSize(se,he,!1),x.resize())}let ne=new ResizeObserver(F);ne.observe(n),D(),F();function te(se){if(!n.clientWidth||!n.clientHeight){Y=se;return}let he=Math.min(.09,Math.max(0,(se-Y)/1e3));Y=se;let be=(se-K)/1e3;y&&se>y&&(y=0,Ae=Ne=R=void 0,D());let Ce=P==="powerCycle",ge=Ce||P==="reboot",Re=ge||P==="loading",Le=be-(Ce?1.88:ge?.73:0);V.transport(Re&&Le>=0&&Le<2.8),d.boot(Re&&Le>=0&&Le<2.8?Le/2.8:-1,se),e.trackingBand||(d.uniforms.sweep.value=-1);let Oe=P==="wrongLine"&&be>1.8&&be<3.3?.62:Re&&Le<.49&&Le>=0?.97-Le*1.6:P==="signal"?Math.max(0,1-be/1.26):0,Ee=ge&&Le<0?0:P==="blackout"&&be<1.6&&!e.steady?.045:1,Ye=P==="lamp"&&be<1.65&&!e.steady?.56+.43*Math.cos(16*be):1,G=Ce&&be<2.13||P==="blackout"&&be<1.6,Me=e.steady?1:1+.016*Math.sin(3.7*se*.001)+.01*Math.sin(11.78*se*.001)+.007*Math.sin(16.12*se*.001),Te=e.flatStyle==="aged";g.light(G?.015:1,d.uniforms.sky.value,P,be,e.steady);let Pe=R??e.lit?Me*Ye*(G?.012:1):0;p.update(se*.001,e,V,Pe,Ee,le),b(se*.001,Ne||e.weather,be,P,e.steady,s);let _e=e.lamp==="banker";V.setLamp(Pe*(Te?_e?.92:1.21:_e?1.67:2.85)),T.intensity=Pe*(us(le)?.23:_e?.67:1.13),z.intensity=Pe*(_e?.021:.045),q.intensity=Ee*(e.day?.008:.025),w.intensity=Pe*(_e?1.4:5.75),I.intensity=Pe*.112,S.intensity=Ee*(.098+Oe*.043+(Re&&Le>=0&&Le<2.8&&!e.steady?.163:0)),Te&&(T.intensity*=.32,w.intensity*=.11,z.intensity*=.43,I.intensity*=.49,S.intensity*=.71),d.uniforms.lamp.value=Pe,d.uniforms.lampPos.value.copy(T.position),d.uniforms.pulse.value=Oe,d.uniforms.time.value=se*.001,d.uniforms.power.value=Ee,d.draw(o,se),S.intensity*=1+d.uniforms.touch.value*.38*(e.steady?0:1);let de=e.steady?1:1-Math.exp(-he*8),ke=e.zoom;if(ue)W.set(-.035,.465,1.479),xe.set(Math.sin(me)*Math.cos(ye),Math.sin(ye),-Math.cos(me)*Math.cos(ye)).multiplyScalar(2.15).add(W);else if(ke){let{width:ht,height:lt}=V.screen.userData.size,vn=e.device==="tv"&&l.aspect>1.08,_n=Math.max(lt,ht/l.aspect)*(vn?.865:.686)/Math.tan(l.fov*Math.PI/360);xe.copy(V.screen.position),vn&&(xe.x+=.056,xe.y+=.008),W.copy(xe).addScaledVector(fe,_n),vn?(W.x-=.254*_n,W.y-=.051,W.z+=.048):W.y+=.014}else xe.set(-.012,.224,0),W.set(-.035,.407,1.795);ue||oe||l.position.distanceToSquared(W)<1e-9&&pe.distanceToSquared(xe)<1e-9?(l.position.copy(W),pe.copy(xe),oe=!1):(l.position.lerp(W,de),pe.lerp(xe,de)),l.lookAt(pe),_.update(se,P==="clockSlip"&&be<5?e.steady?17:Math.floor(be*11):0,G,e.steady,ae);let qe=P==="phone"||P==="wrongLine";m.ring(qe&&be<2.12&&(e.steady||be%1.14<.52)),V.update(he),x.render(a,l,pe.distanceTo(l.position)-.05,se,e)}return o.setAnimationLoop(te),{update:D,setTour:k,turn:J,currentWeather:()=>Ne||e.weather,finish:d.finish,hit:d.hit,setPhoto:f.setPhoto,photos:f.prints.map(se=>se.image),paint:d.paint,key:(se,he)=>V.keyDown(se,he),clearDirection(){ae=null,Ae=Ne=R=void 0,y=0,P="quiet",D()},event(se,he=!1,be=!1){if(be&&se.startsWith("clock:")){let[,Ce,ge]=se.split(":");ae=Ce==="local"?null:Number(Ce)*60+Number(ge);return}if(!(se==="quiet"&&y)){if(he&&(y=be?1/0:performance.now()+8500,ii.includes(se)&&(Ae=se),["clear","rain","storm"].includes(se)&&(Ne=se),(se==="lampOff"||se==="lampOn")&&(R=se==="lampOn"),D(),be&&(ii.includes(se)||["clear","rain","storm","lampOn","lampOff"].includes(se)))){(se==="lampOn"||se==="lampOff")&&P==="lamp"&&(P="quiet");return}P=se,K=performance.now()}},dispose(){o.setAnimationLoop(null),ce(),Ge();for(let[he,be]of Object.entries(B))ee.removeEventListener(he,be);g.dispose(),p.dispose(),f.dispose(),ne.disconnect(),V.dispose(),d.dispose(),h.dispose(),m.dispose(),_.dispose(),x.dispose(),T.shadow.dispose(),w.shadow.dispose(),U.shadow.dispose(),v.geometry.dispose(),v.material.dispose();let se=new Set;a.traverse(he=>{he.isMesh&&(se.add(he.geometry),se.add(he.material),he.material.map&&se.add(he.material.map))});for(let he of se)he.dispose();o.dispose(),o.domElement.remove()}}}var jd=Math.PI*2;function On(n,e,t){let i=n.createBuffer(1,Math.ceil(e*32e3),32e3),s=i.getChannelData(0),r=55919;function o(l,c,u,h,d=h,f=6,m=55e-5){let x=Math.round(l*32e3),g=Math.min(Math.round(c*32e3),s.length-x),p=0,b=0,_=0,v=u,E=Math.exp(-f/g);for(let C=0;C<g;C++){let T=h+(d-h)*C/g,I;h<0?(r=Math.imul(r,1664525)+1013904223>>>0,b+=(r/2147483648-1-b)*Math.min(.95,-jd*T/32e3),_+=(b-_)*.043,I=b-_):(p+=jd*T/32e3,I=Math.sin(p)),s[x+C]+=I*v*Math.min(1,C/(m*32e3),(g-C-1)/100),v*=E}}function a(l,c,u){o(l,.033,.58*u,-4400,-800),o(l,.052,.34*u,c,c*.72),o(l+.004,.11,.26*u,c*.42,c*.39)}return t(o,a),i}function b4(n,e,t,i){let s=t!=="normal",r=t==="space",o=(e?1.13:.93)*(r?.69:s?.82:1);return On(n,.34,(a,l)=>{let c=i?.007:.002,u=i?s?1.13:.92:.59;a(0,.018,.15,-2300,-700),l(c,(i?720:1030)*o,u),a(c,.021,.16*u,1740*o,980*o),a(c,e?.19:.101,.088*u,1370*o,1358*o),a(c+.001,e?.23:.12,(e?.056:.027)*u,2130*o),i?(l(.014,434*o,.63*u),a(.015,.118,s?.28:.13,184*o,152*o)):(a(.004,.044,.093,785*o,1520*o),a(.01,.16,.049,1756*o,1764*o),a(.012,.018,.19,-3700,-840)),s&&(l(.019,r?319:378,.4*u),a(.025,.098,.075*u,r?520:806),i&&!r&&l(.035,680,.28)),a(.018,.29,(s?.12:.061)*u,102,99),a(.023,.16,.05*u,251)})}function M4(n,e){e(0,525,.61),n(.003,.42,.16,74,124,3,.017),n(.007,.38,.061,156,239,2),n(.016,.447,.22,-980,-3700,2,.01),n(.18,.28,.049,925,1128,3,.032),e(.49,346,.67),e(.522,528,.31),n(.5,2.12,.04,71,72.6,.18,.055),n(.53,2.09,.052,-3450,-2580,.27,.046),n(.56,.26,.06,808,818,.1,.008),n(.56,.26,.016,1616,1636,.2,.008);for(let t=0;t<7;t++){let i=.845+t*.25;n(i,.19,.035,-1650,-4480,.6);for(let s=0;s<10;s++){let r=t*83+617>>s&1?1390:895;n(i+s*.0185,.0185,.047,r,r+6,.08,.002)}}e(2.61,460,.46),n(2.65,.148,.105,932,932,4),n(2.65,.13,.024,1864)}function S4(n,e){if(e==="thunder")return On(n,4.8,(t,i)=>{i(.43,112,.48),t(.42,1,.6,-980,-140,5,.013),t(.54,3.4,.38,76,27,4,.041);for(let s=0;s<11;s++)t(.5+s*.21,1.75,.72/(s+1)**.46,-270-105*(s%3),-56,4,.08)});if(e==="footsteps"||e==="apparition")return On(n,3.52,(t,i)=>{for(let s=0;s<5;s++){let r=[0,.74,1.3,2.12,2.64][s],o=s%2?88:74;i(r,o*2,.28+s*.1),t(r,.48,.11+s*.04,o,o*.8),t(r+.1,.23,.17,-820,-270,5,.042)}});if(e==="clockSlip")return On(n,4.88,(t,i)=>{for(let s=0;s<25;s++)i(.19*s,960-18*s,.31)});if(e==="wrongLine")return On(n,3.6,(t,i)=>{for(let s of[0,.17,.33,.5,1.12,1.28,1.44,1.6])t(s,.39,.21,1132,1102);i(1.84,345,.85),t(1.89,1.59,.25,-2755,-322);for(let s of[425,479])t(2.07,1.4,.069,s,s,1)});if(e==="loading")return On(n,2.8,M4);if(e==="reboot"||e==="blackout")return On(n,.73,(t,i)=>{i(0,416,.94),i(.019,257,.65),t(.01,.36,.12,618,48),e==="reboot"&&(t(.024,.67,.35,57,48,4,.022),t(.024,.58,.22,114,96,4,.014),t(.027,.34,.085,228,192,4,.01),t(.02,.38,.31,-1220,-330,4))});if(e==="knock")return On(n,.76,(t,i)=>{for(let[s,r]of[[0,142],[.32,129]])i(s,r*2.3,.72),t(s,.34,.39,r,r*.85),t(s+.013,.22,.17,r*1.57)});if(e==="signal")return On(n,1.28,t=>{t(0,1.26,.41,-3800,-290,3);for(let i=0;i<8;i++){let s=58+i%3;t(i*.15,.16,.105-.011*i,s*2,s*1.8,2),t(i*.15,.14,.06-.006*i,s*4,s*3.6,3)}});if(e==="lamp"||e==="lampOn"||e==="lampOff")return On(n,e==="lamp"?1.58:.2,(t,i)=>{if(i(0,e==="lampOff"?443:618,.84),i(.029,373,.37),e==="lamp")for(let s of[.18,.52,.86,1.22])t(s,.24,.12,100,89),t(s,.16,.09,-2050,-700)});if(e==="phone")return On(n,2.12,(t,i)=>{for(let s of[0,.16,.32,.48,1.12,1.28,1.44,1.6])i(s,602,.16),t(s,.48,.135,1010,1008),t(s,.37,.1,1272,1274)});if(e==="dawn")return On(n,1.02,t=>{for(let i of[0,.33,.66])t(i,.24,.066,1510,2450,3,.021)})}function Qd(){let n,e,t=!1,i=!1,s=new Map,r=new Set;function o(){if(!(i||!window.AudioContext)){if(!n){n=new window.AudioContext,e=n.createGain(),e.gain.value=t?0:.33;let g=n.createWaveShaper();g.curve=Float32Array.from({length:1025},(p,b)=>.71*Math.tanh((b-512)/364)),e.connect(g).connect(n.destination)}n.state==="suspended"&&n.resume().catch(()=>{})}}function a(g,p,b,_=1,v=!1){let E=n.createBufferSource(),C=n.createStereoPanner();E.buffer=g,E.playbackRate.value=_,C.pan.value=b,E.connect(C).connect(e);let T={source:E,transport:v};r.add(T),E.onended=()=>{r.delete(T),E.disconnect(),C.disconnect()},E.start(p)}function l(g,p="",b=!0){if(!n||t||i)return;let _=p==="Space"?"space":/^(Enter|NumpadEnter|Return)$/.test(p)?"return":"normal",v=[g==="F",_,b].join("/");s.has(v)||s.set(v,b4(n,g==="F",_,b));let E=p.startsWith("Key")?"QAZWSXEDCRFVTGBYHNUJMIKOLP".indexOf(p[3]):-1,C=_==="return"?.26:E<0?0:(E-12)*.019,T=1+.21*C+(Math.random()-.5)*.05;a(s.get(v),n.currentTime,C,T)}let c,u="clear";function h(g){if(!(!n||i)&&!(u===g&&(c||g==="clear"))&&(u=g,c&&(c.stop(),c.disconnect(),c=null),!(g==="clear"||t))){if(!s.has("rain")){let p=n.createBuffer(1,192e3,32e3),b=p.getChannelData(0),_=0;for(let v=0;v<b.length;v++)_=_*.78+(Math.random()-.5)*.073,b[v]=_+.013*(Math.random()-.5);for(let v=0;v<800;v++){let E=Math.floor(Math.random()*b.length),C=.1+Math.random()*.55;for(let T=0;T<870;T++)b[(E+T)%b.length]+=.026*Math.sin(C*T)*Math.exp(-T/173)}s.set("rain",p)}c=n.createBufferSource(),c.loop=!0,c.buffer=s.get("rain"),c.playbackRate.value=g==="storm"?1.16:.88,c.connect(e),c.start()}}function d(g){if(!n||t||i||g==="quiet")return;let p=g==="powerCycle";p&&(g="reboot");let b=g==="reboot",_=g==="loading",v=b?[g,"loading"]:[g];for(let T of v)if(!s.has(T)){let I=S4(n,T);if(!I)return;s.set(T,I)}let E=n.currentTime;if(b||_||g==="blackout")for(let T of r)T.transport&&T.source.stop(E);let C={knock:-.77,phone:.52,dawn:-.58,lamp:-.62,lampOn:-.62,lampOff:-.62};a(s.get(g),E,C[g]??0,1,b||_),b&&a(s.get("loading"),E+(p?1.88:.73),0,1,!0)}function f(g){if(t!==g&&(t=g,t&&c&&(c.stop(),c.disconnect(),c=null),t||h(u),!(!n||i)&&(e.gain.setTargetAtTime(t?0:.33,n.currentTime,.005),t)))for(let p of r)p.source.stop(n.currentTime+.025)}function m(){i||(i=!0,r.clear(),s.clear(),n?.close().catch(()=>{}))}function x(){if(n&&!i)for(let g of r)g.source.stop(n.currentTime)}return{unlock:o,fx:d,key:l,mute:f,dispose:m,rain:h,cutCues:x}}var w4={gmBook:["主持稿","進行台本","GM script"],flatStyle:["房间","部屋","Room"],aged:["旧公寓 · 1989","団地 · 1989","Apartment · 1989"],classicDesk:["原书桌 · 木墙","木の机","Wood panelled desk"],tour:["环顾","見回す","Look around"],goDesk:["回桌","机に戻る","Back to desk"],lookHelp:["拖动画面环顾 · Esc 回桌","ドラッグで見回す · Esc で戻る","Drag to look around · Esc to return"],turnRoom:["转身","振り返る","Turn around"],leftView:["向左","左","Left"],rightView:["向右","右","Right"],roomTitle:["夜间跑团","夜の卓","Night session"],lobbyText:[`线路 317　／　等待接入

一人主持，其他人轮流行动。
你可以说出任何想做的事。

故事从你们开口时开始。`,`回線 317　／　接続待ち

GM と仲間のための卓。
あなたの行動を自由に書こう。`,`LINE 317  /  STANDBY

One GM, up to seven players.
Describe an action in your own words.`],standby:["等待主持或加入","ホストまたは参加","Host or join"],roomSub:["1 位 GM ＋ 1–7 位玩家 · 自由文字行动","GM 1人 ＋ プレイヤー 1～7人","1 GM + 1–7 players · free text"],hostGroup:["主持跑团","GM になる","Host a table"],joinGroup:["加入跑团","参加する","Join a table"],gmSub:["写旁白、插入声光、指定下一位行动","ナレーション・演出・手番","Narrate, cue the room and assign turns"],gmWrite:["GM 跑团台","GM 卓","GM desk"],inviteMore:["管理玩家","参加者","Players"],trackingBand:["局部扫带（仅色偏和噪点）","局所走査帯（色ずれとノイズ）","Tracking band · colour and noise only"],animation:["动态信号与场景","映像と室内の動き","Animate signal & room"],pausedBeam:["减弱动态已开启：噪点静止，扫带暂停。","動きを抑えています。走査の乱れは停止中です。","Motion reduced: grain is still and tracking is paused."],weather:["窗外天气","窓の天気","Weather"],clear:["晴朗","晴れ","Clear"],rain:["下雨","雨","Rain"],storm:["雷雨","雷雨","Thunderstorm"],thunder:["一声惊雷","雷鳴","Thunderclap"],cassette:["磁带电脑 · M84","カセット一体型 M84","M84 tape computer"],deckPlay:["播放磁带","テープ再生","Play tape"],powerCycle:["房间断电重启","停電と復電","Room power cycle"],clockSlip:["时钟倒走","時計の逆行","Rewinding clock"],footsteps:["走廊脚步","廊下の足音","Hallway footsteps"],apparition:["窗边人影","窓の人影","Figure at window"],wrongLine:["空号回拨","無人の折り返し","Dead line callback"],extension:["分机 317 · 联机","内線 317 · 通信","Extension 317 · Connect"],cupPhoto:["换杯身图案","カップの絵柄","Mug artwork"],sky:["窗外光线","窓の光","Window"],blueHour:["破晓冷蓝","薄明","Blue hour"],noon:["正午","正午","Noon"],sunset:["夕阳","夕暮れ","Sunset"],emerald:["窗外绿光","緑の光","Green spill"],violet:["窗外紫光","紫の光","Violet spill"],red:["窗外红光","赤い光","Red spill"],size:["字号","文字サイズ","Size"],font:["字体","書体","Font"],phosphor:["荧光色","発光色","Phosphor"],pixel:["像素","ピクセル","Pixel"],sans:["黑体","ゴシック","Sans"],serif:["宋体","明朝","Serif"],mono:["等宽","等幅","Mono"],cyan:["冰蓝","アイスブルー","Ice"],rose:["珊瑚红","珊瑚色","Coral"],power:["重启电视","再起動","Reboot TV"],rate:["出字速度","表示速度","Text speed"],instant:["立即","即時","Instant"],slow:["慢","低速","Slow"],normal:["标准","標準","Normal"],fast:["快","高速","Fast"],dialHelp:["点墙上电话可联机。电视可配 M84 磁带电脑，点磁带读带。转动旋钮：大旋钮调字号，左下换字体，右下换荧光色。点羽翼或按住 Shift 转右下旋钮换壳色，红键重启。","大：文字サイズ／左：書体／右：発光色。翼は本体色、赤ボタンは再起動。","Turn the large dial for size, left for font, right for phosphor. Click the wings for case colour or red for reboot."],full:["全屏","全画面","Fullscreen"],cinemaHelp:["隐藏界面，直接打字 · Esc 或双击退出 · PgDn 翻页","Esc またはダブルクリックで戻る","Type directly · Esc or double-click to return · PgDn for next page"],cinema:["沉浸","没入","Immersive"],exitCinema:["退出沉浸","戻る","Exit"],album:["桌面相册","写真立て","Desk album"],equipment:["书桌设备","機材設定","Equipment"],optics:["显像管调校","ブラウン管の調整","CRT tuning"],editorCRT:["编辑器","エディター","Editor"],tubeCRT:["小电视","テレビ","TV"],bypass:["全关","オフ","Off"],soft:["柔和","ソフト","Soft"],classic:["经典","標準","Classic"],worn:["旧磁带","古いテープ","Worn"],scan:["扫描线","走査線","Scanlines"],curve:["屏幕曲率","画面の湾曲","Curvature"],sync:["信号失真","信号の乱れ","Distortion"],fringe:["色散","色ずれ","RGB split"],bloom:["辉光强度","発光","Glow"],grain:["颗粒噪点","粒状ノイズ","Grain"],shade:["边缘暗角","周辺減光","Vignette"],opticsNote:["编辑器和电视可分别开关，共用强度。设为 0 即可单独关闭。只保存在本机，不随剧本分享。","適用先ごとに切り替えられます。強さは共通で、0 はオフ。この端末にのみ保存します。","Separate switches, shared levels. Set any slider to zero to disable it. Stored on this device, not in the story."],suggest:["你是说？ · 选词后再发送","候補 · 選んでから送信","Did you mean? · Fill, then send"],play:["跑团室","セッション","Table"],edit:["剧本编辑","脚本編集","Write"],gear:["设备与相册","機材","Rig"],book:["剧本语言","物語の言語","Story language"],ui:["界面语言","表示言語","Interface language"],load:["载入放映室","上映する","Load & play"],export:["下载剧本","脚本を保存","Download"],import:["导入剧本","脚本を開く","Import"],copy:["复制分享链接","共有リンクをコピー","Share link"],copied:["分享链接已复制","共有リンクをコピーしました","Link copied"],copyFail:["请先下载剧本文件分享","ファイルを保存して共有してください","Share the downloaded file instead"],title:["剧本名称","作品名","Title"],node:["段落","場面","Passage"],body:["正文","本文","Story text"],words:["指令与别名（用 、 或 | 分隔）","コマンドと別名（| 区切り）","Command aliases (separate with |)"],to:["跳转至","移動先","Go to"],fx:["进入时触发","開始時の効果","On entry"],add:["添加段落","場面を追加","Add passage"],link:["添加分支","選択肢を追加","Add branch"],remove:["删除","削除","Remove"],new:["新建剧本","新規作成","New story"],confirm:["替换当前剧本？请先下载想保留的内容。","編集中の作品を置き換えますか？必要な場合は先に保存してください。","Replace this story? Download it first to keep it."],sample:["载入范例","サンプル","Example"],invalid:["检查空白、重复指令、孤立段落或缺失目标。","空欄・重複した指示・未接続の場面・移動先を確認してください。","Check empty fields, duplicate commands and broken or unreachable links."],fallback:["缺译时显示原文","未翻訳は原文を表示","Missing text uses the original"],lang:["译文","翻訳","Translation"],first:["开头","冒頭","Start"],turn:["回合","ターン","Turn"],again:["重新开始","最初から","Restart"],send:["发送","送信","Send"],input:["输入你的行动…","行動を入力…","What do you do?"],end:["完","終","End"],hint:["提示","ヒント","Hints"],more:["翻页","次へ","Next page"],appearance:["外观","外観","Appearance"],day:["日间","昼","Day"],night:["夜间","夜","Night"],green:["荧光绿","蛍光グリーン","Phosphor"],amber:["琥珀黄","琥珀色","Amber"],paper:["象牙白","アイボリー","Ivory"],mode:["窗外","窓の外","Outside"],device:["显示设备","端末","Display"],tv:["显像管电视","ブラウン管テレビ","CRT television"],desktop:["分体台式机","デスクトップ","Desktop"],portable:["双软驱便携机","ポータブル機","Twin-drive portable"],color:["外壳颜色","筐体色","Enamel"],deskLamp:["台灯","卓上灯","Desk lamp"],banker:["绿玻璃银行灯","緑のバンカーズランプ","Green banker’s lamp"],task:["弯臂工作灯","アームライト","Task light"],switch:["点亮台灯","ランプ点灯","Lamp on"],keyboard:["键盘","キーボード","Keyboard"],mute:["静音","ミュート","Mute"],steady:["减弱闪烁","点滅を抑える","Reduce flicker"],focus:["放大屏幕","画面拡大","Zoom in"],wide:["显示书桌","机に戻る","Desk view"],flat:["当前使用平面阅读模式","平面表示モード","Text-only mode"],lampOff:["熄灯","ランプ消灯","Lamp off"],lampOn:["亮灯","ランプ点灯","Lamp on"],reboot:["电视重启","テレビ再起動","Restart CRT"],loading:["磁带加载","テープ読込","Load tape"],connect:["联机","通信","Connect"],source:["本机照片","端末の写真","Local photos"],resetArt:["还原","元に戻す","Reset"],photos:["相框和杯身图案仅保存在本机，不随剧本或联机发送。","写真とカップの絵柄はこの端末だけに保存されます。","Photos and mug artwork stay on this device, including during multiplayer."],photoError:["请选择 8 MB 以内的 PNG、JPEG 或 WebP，并允许本站保存数据。","8 MB 以下の PNG・JPEG・WebP を選び、保存を許可してください。","Allow local storage and choose PNG, JPEG or WebP up to 8 MB."],locked:["请先离开联机房间。","先に通信を終了してください。","Leave the session first."],sound:["声音","サウンド","Sound"],close:["关闭","閉じる","Close"],boot:["正在读取磁带","テープ読込中","LOADING TAPE"],ready:["等候输入","入力待ち","Ready"],monitor:["终端","端末","Terminal"],remote:["等待其他玩家","ほかの人の番です","Waiting for another player"],press:["点击放大屏幕切近景","画面を押して拡大","Tap screen to zoom"],excerpt:["显示文字稿","本文を表示","Transcript"],leftPhoto:["换左相框","左の写真立て","Left frame"],rightPhoto:["换右相框","右の写真立て","Right frame"],quiet:["无","なし","None"],knock:["两下敲击","ノック 2 回","Two knocks"],lamp:["台灯闪烁","ランプの揺らぎ","Lamp flicker"],signal:["信号干扰","映像の乱れ","Interference"],phone:["电话铃声","電話のベル","Telephone"],dawn:["天亮","夜明け","Dawn"],blackout:["断电","停電","Power cut"]},ef=Object.fromEntries(Object.keys(Vn).map((n,e)=>[n,Object.fromEntries(Object.entries(w4).map(([t,i])=>[t,i[e]]))])),kn=(n,e)=>ef[n]?.[e]||ef.en[e]||e;var nf=420,sf=8,yu={version:1,base:"zh-Hans",start:"table",title:{"zh-Hans":"夜间跑团",en:"Night session",ja:"夜の卓"},nodes:[{id:"table",fx:"quiet",text:{"zh-Hans":"线路已接通。等候 GM 开场。",en:"Connected. Waiting for the GM.",ja:"接続しました。GM の開始を待っています。"},choices:[{id:"act",to:"table",words:{"zh-Hans":"行动",en:"act",ja:"行動"}}]}]},mi={lamp:"灯闪",lampOff:"熄灯",lampOn:"亮灯",blackout:"断电",powerCycle:"停电重启",reboot:"电视重启",loading:"读带",signal:"雪花",red:"红光",emerald:"绿光",violet:"紫光",night:"深夜",dawn:"天亮",blueHour:"破晓",noon:"正午",sunset:"夕阳",thunder:"打雷",rain:"下雨",storm:"雷雨",clear:"放晴",knock:"敲门",phone:"来电",wrongLine:"空号",clockSlip:"倒走",footsteps:"脚步",apparition:"人影"},vu=new Map;for(let n of Mi)for(let e of[n,kn("zh-Hans",n),mi[n]])e&&vu.set(e,n);for(let[n,e]of Object.entries({灯灭:"lampOff",台灯熄灭:"lampOff",灯闪烁:"lamp",重启:"reboot",停电:"blackout",房间断电:"blackout",设备重启:"reboot",雷声:"thunder",雨:"rain",夜晚:"night",清晨:"dawn",黄昏:"sunset"}))vu.set(n,e);var Bn=(n,e="protocol")=>{if(!n)throw Error(e)},rf=n=>Number.isInteger(n)&&n>=1&&n<=7,_u=n=>typeof n=="string"&&!/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(n);function pc(n,e){for(let{to:t,fx:i}of e){if(t)continue;let s=i.startsWith("clock:")?"clock":["lampOn","lampOff"].includes(i)?"lamp":["storm","rain","clear"].includes(i)?"weather":["night","blueHour","dawn","noon","sunset","red","emerald","violet"].includes(i)?"sky":null;s&&n.set(s,i)}return[...n.values()].map(t=>({fx:t,at:0}))}function of(n){return typeof n=="string"&&(Mi.includes(n)||/^clock:(?:(?:[01]\d|2[0-3]):[0-5]\d|local)$/.test(n))}function Gs(n){Bn(_u(n)&&n.length<=1200,"size");let e="",t=0,i=[];for(let s of n.matchAll(/〔([^〔〕]*)〕/gu)){let r=n.slice(t,s.index);Bn(!/[〔〕]/.test(r),"marker"),e+=r;let o=s[1].trim().replaceAll("：",":"),a=/^(?:P([2-8]):)?(.+)$/i.exec(o);Bn(a,"marker");let l=a[2].trim(),c=l==="本地时间"?"clock:local":l.startsWith("时间:")?"clock:"+l.slice(3):vu.get(l);Bn(of(c),"marker"),i.push({at:[...e].length,fx:c,to:a[1]?Number(a[1])-1:0}),t=s.index+s[0].length}return e+=n.slice(t),Bn(!/[〔〕]/u.test(e),"marker"),Bn([...e].length<=nf,"size"),Bn(e.trim()||i.length,"empty"),Bn(i.length<=sf,"marks"),{text:e,cues:i}}function Fr(n,e,t){return{text:n.text,cues:t?n.cues.filter(i=>!i.to||i.to===e).map(({at:i,fx:s})=>({at:i,fx:s})):[]}}function af(n,e){Bn(n.type==="line"&&Number.isSafeInteger(n.id)&&n.id===e+1),Bn(_u(n.text)&&[...n.text].length<=nf&&Array.isArray(n.cues)&&n.cues.length<=sf);let t=0,i=[...n.text].length,s=n.cues.map(r=>(Bn(Number.isInteger(r?.at)&&r.at>=t&&r.at<=i&&of(r.fx)&&Object.keys(r).length===2),t=r.at,{at:r.at,fx:r.fx}));return Bn(n.text.trim()||s.length),{text:n.text,cues:s}}function Or(n){return _u(n)&&n.trim().length>0&&[...n].length<=140&&!/[\r\n]/u.test(n)}var lf={powerCycle:4770,reboot:3620,blackout:1690,loading:2890};function tf(n,e=46){let t=[...n.text],i=[],s=[],r=0,o=0;for(let a=0;a<=t.length;a++){for(;o<n.cues.length&&n.cues[o].at===a;){let c=n.cues[o++].fx;s.push({fx:c,at:a,ms:r}),r+=lf[c]||0}if(a===t.length)break;let l=t[a];i.push(r),r+=e*(/[。？！…!?]/u.test(l)?5.5:/[，、；：\n,;:]/u.test(l)?2.9:/[a-z0-9 ]/i.test(l)?.56:1)}return{glyphs:t,ticks:i,events:s,duration:r}}function cf({print:n,fire:e,allow:t,slow:i,now:s=()=>performance.now(),request:r=a=>requestAnimationFrame(a),cancel:o=a=>cancelAnimationFrame(a)}){let a,l=null,c=[];function u(){o(a),a=void 0,l=null,c=[]}function h(){let{script:g,author:p,beginCard:b,finished:_}=c.shift(),v=i()?0:46;l={seq:tf(g,v),rate:v,author:p,start:s(),count:0,event:0,drawn:-1,finished:_},b?.(),a=r(d)}function d(){let g=l;if(!g)return;let p=s()-g.start,b=g.seq;for(;g.event<b.events.length&&b.events[g.event].ms<=p;){let _=b.events[g.event++];t()&&p-_.ms<1e3&&e(_.fx)}for(;g.count<b.glyphs.length&&b.ticks[g.count]<=p;)g.count++;if(g.drawn!==g.count&&g.count&&(g.drawn=g.count,n(b.glyphs.slice(0,g.count).join(""),g.author)),p<b.duration+900){a=r(d);return}l=null,g.finished?.(),c.length&&h()}function f(g,p="GM"){c.length>=12&&c.shift(),c.push({script:g,author:p}),l||h()}function m(){for(let p of c)p.script={text:p.script.text,cues:[]};if(!l||!l.seq.events.length)return;let g=s()-l.start;for(let p of l.seq.events){let b=lf[p.fx]||0;l.start+=Math.min(b,Math.max(0,g-p.ms))}l.seq=tf({text:l.seq.glyphs.join(""),cues:[]},l.rate),l.event=0}function x(g,p,b,_){u(),c=g.map(({part:v,index:E},C)=>({script:v,author:"试演 / "+p+" · "+(E+1),beginCard:()=>b(E,C),finished:C===g.length-1?_:null})),c.length&&h()}return{stop:u,add:f,silence:m,rehearse:x}}var uf="nightdesk.gm",mc=64,Yo=512*1024,hf=6e4,Jo=Array.from({length:7},(n,e)=>"P"+(e+2)),Nt=(n,e="format")=>{if(!n)throw Error(e)},bu=(n,e)=>n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)),Ws=(n,e,t=!1)=>typeof n=="string"&&n.length<=e&&!/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(n)&&(t||!n.includes(`
`)),df=n=>new TextEncoder().encode(n).byteLength,gc=()=>({label:"",to:"all",text:"",note:""}),xc=()=>({type:uf,version:1,title:"",cards:[gc()]});function Mu(){return{...xc(),title:"楼道里多出半层",cards:[{label:"门禁",to:"all",text:`〔时间:03:17〕〔下雨〕门禁响了。〔来电〕
听筒里有人说：“帮我按一下四楼半。”`,note:"问每个人站在楼道的哪一层。让他们自由描述，不用预设指令。"},{label:"向上看的人",to:"P2",text:`〔熄灯〕楼上有人举着一支点燃的火柴。
火苗朝下。`,note:"只给 P2。等对方决定是否开口。"},{label:"向下看的人",to:"P3",text:"〔脚步〕下面那个人一直在学你走路。你停下来，他又多走了一级。",note:"只有一名玩家时，跳过这张卡。"},{label:"一扇窗",to:"all",text:`楼道尽头只有一扇窗。〔P2:红光〕〔P3:紫光〕
你们各自看见了什么颜色？`,note:"需要 P2 和 P3。让两人对照自己看到的光。"},{label:"电表",to:"all",text:`〔敲门〕门里的人敲了两下。〔停电重启〕
灯再亮时，你们站在了同一级台阶上。`,note:"可随时结束这段演出。〔本地时间〕恢复机顶钟。"}]}}function kr(n){Nt(bu(n,["label","to","text","note"])),Nt(n.to==="all"||Jo.includes(n.to),"seat"),Nt(Ws(n.label,36)&&Ws(n.note,360,!0)&&Ws(n.text,1200,!0),"length");let e=Gs(n.text),t=new Set(n.to==="all"?[]:[n.to]);for(let i of e.cues)if(i.to){let s="P"+(i.to+1);Nt(n.to==="all"||n.to===s,"conflict"),t.add(s)}return{script:e,wanted:[...t],target:n.to==="all"?"all":String(Number(n.to.slice(1))-1)}}function Su(n){Nt(bu(n,["type","version","title","cards"])&&n.type===uf&&n.version===1&&Ws(n.title,48)),Nt(Array.isArray(n.cards)&&n.cards.length>0&&n.cards.length<=mc,"count");for(let e of n.cards)Nt(bu(e,["label","to","text","note"])&&(e.to==="all"||Jo.includes(e.to))),Nt(Ws(e.label,36)&&Ws(e.note,360,!0)&&Ws(e.text,1200,!0),"length");return n}function Zo(n){return Su(n),Nt(n.title.trim(),"title"),n.cards.forEach((e,t)=>{try{kr(e)}catch(i){throw i.card=t+1,i}}),n}function wu(n,e=!1){let t=JSON.stringify(e?Su(n):Zo(n),null,e?0:2);return Nt(df(t)<=Yo,"sizeFile"),t}function yc(n,e=!1){Nt(typeof n=="string"&&n.length<=Yo&&df(n)<=Yo,"sizeFile");let t;try{t=JSON.parse(n.replace(/^\uFEFF/u,""))}catch{throw Error("format")}return e?Su(t):Zo(t)}function vc(n){Zo(n);let e=[];for(let t of n.cards){if(t.to!=="all")continue;let i=t.text.replace(/〔([^〔〕]*)〕/gu,(s,r)=>/^P[2-8]:/i.test(r.trim().replaceAll("：",":"))?"":s);i.trim()&&e.push({...gc(),text:i})}return Nt(e.length,"noPublic"),Zo({...xc(),title:"公开主持稿",cards:e})}function ff(n,e){let t=new URL(e);return Nt(/^https?:$/.test(t.protocol),"link"),t.search="",t.hash=new URLSearchParams({gm:JSON.stringify(vc(n))}).toString(),Nt(t.href.length<=hf,"longLink"),t.href}function pf(n){Nt(n.startsWith("#gm=")&&n.length<=hf,"link");let e=new URLSearchParams(n.slice(1));Nt([...e].length===1,"link");let t=yc(e.get("gm"));return Nt(t.cards.every(i=>i.to==="all"&&!i.label&&!i.note&&!kr(i).wanted.length),"link"),vc(t)}function mf(n,e,t=null){Nt(Jo.includes(e),"seat"),t===null?Zo(n):Nt(Number.isInteger(t)&&!!n.cards[t]);let i=[];return n.cards.forEach((s,r)=>{if(t!==null&&t!==r)return;let{script:o}=kr(s);if(s.to!=="all"&&s.to!==e)return;let a=Fr(o,Number(e.slice(1))-1,!0);(a.text.trim()||a.cues.length)&&i.push({index:r,part:a})}),Nt(i.length,"notForSeat"),i}var ve=n=>document.getElementById(n),gf="nightdesk.gm.book.v1",xf=n=>String(n).padStart(2,"0"),yf={format:"请选择夜班书桌的主持稿 JSON，不是分支剧本或连接码。",seat:"收件人应为全体或 P2–P8。",conflict:"私发段落不能把声光给其他席位。",length:"段名限 36，正文源文本限 1,200，备注限 360 个字符。",title:"请先填写主持稿标题。",count:"主持稿需有 1–64 段。",noPublic:"没有可公开的段落，请改用完整 JSON。",longLink:"公开链接过长，请减少段落或导出文件。",link:"请检查分享链接是否完整、是否只含公开段落。",notForSeat:"该席位收不到所选内容。请换一个试演视角。",sizeFile:"文件上限为 512 KiB。"};function vf({peers:n,openPane:e,end:t,perform:i,base:s,errors:r}){let o=ve("cueBook"),a=ve("cueText"),l=ve("cueJump"),c=ve("cueTarget"),u=ve("cueSeat"),h=ve("cueInfo"),d=ve("cueResult"),f=Mu(),m=0,x=!1,g="",p=null,b="",_=0,v=!1,E=!1,C=!0;function T(M,N=!1){d.textContent=M,d.classList.toggle("gm-bad",N)}let I=M=>T((M.card?"第 "+M.card+" 段：":"")+(yf[M.message]||r[M.message]||"操作未完成，请检查文件或浏览器设置。"),!0);try{let M=localStorage.getItem(gf);M!==null&&(f=yc(M,!0),C=!1)}catch{E=!0}function w(M,N=!1){ve("cueLocal").textContent=M,ve("cueLocal").classList.toggle("gm-bad",N)}w(E?"本机草稿未读出":C?"示例 · 未保存":"本机草稿",E);function S(){if(_++,C=!1,E){w("待导出备份",!0);return}try{localStorage.setItem(gf,wu(f,!0)),w("已存本机")}catch{w("未保存 · 请导出",!0)}}let L=()=>f.cards[m],z=(M,N)=>{N&&M.add(new Option(N,"all"));for(let B of Jo)M.add(new Option(B,B))};z(c,"全体玩家"),z(u),z(ve("cueAudience"),"跟随旁白");for(let[M,N]of Object.entries(mi))ve("cueFX").add(new Option(N,M));ve("cueFX").add(new Option("指定时间","clock")),ve("cueFX").add(new Option("本地时间","local")),ve("cueFX").onchange=()=>{ve("cueTime").hidden=ve("cueFX").value!=="clock"};function q(){p=null,b="",h.hidden=!0,ve("cueURL").value="",ve("cueExcerpt").textContent=""}function U(){v&&(v=!1,t())}function Z(M){M&&ve("gmHost").hidden||(t(),v=!1,x=!1,q(),ve("gmFire").checked=!1,ve("gmQuick").classList.remove("gm-live"),ve("gmComposer").hidden=M,o.hidden=!M,ve("cueTabOpen").setAttribute("aria-pressed",String(M)),ve("cueTabQuick").setAttribute("aria-pressed",String(!M)),ve("gmPanel").scrollTop=0,M&&(W(),T("本段仅在本机编辑。试演不会发给玩家。")))}function V(M){return JSON.stringify([M.host,M.free,M.seats.map(N=>N.id)])}function H(M=n.sheet()){g!==V(M)&&(x=!1,g=V(M),v&&U(),(M.guest||n.active()&&!M.free)&&Z(!1),o.hidden||T("席位有变化，定向内容请重新确认。")),ve("cueAll").disabled=n.active(),ve("cueAll").title=n.active()?"请离桌后连排；本段可单独试演。":"从头试演本视角的所有段落",ve("cueLive").hidden=!(M.free&&M.host),o.hidden||P()}function Y(){let M=n.sheet(),N=kr(L()),B=N.wanted.filter(J=>!M.seats.some(ce=>"P"+(ce.id+1)===J)),k=M.free&&M.host&&M.seats.length>0&&!B.length&&g===V(M);return{...N,ready:k,missing:B}}function P(){let M=ve("cueSend"),N=ve("cueArm"),B=ve("cueGuard");M.disabled=!0,N.hidden=!0,M.textContent=L().to==="all"?"发送给全体":"私发给 "+L().to;try{let{wanted:k,missing:J,ready:ce}=Y(),ae=k.join("、");N.hidden=!ce||!k.length||x,N.textContent="确认 "+ae,B.textContent=J.length?J.join("、")+" 尚未接入，已锁定发送。":ce?k.length?x?"已确认 "+ae:"请确认 "+ae+" 的实际玩家。":"全体收件 · 不含段名和备注。":"等候玩家接入。",M.disabled=!ce||!!k.length&&!x||!h.hidden}catch{B.textContent="段落尚未填写完整，不能发送。"}}ve("cueArm").onclick=()=>{try{let M=Y();M.ready&&M.wanted.length&&(x=!0),P()}catch(M){I(M)}};function K(){try{let{ready:M,wanted:N,target:B}=Y();if(!M||!h.hidden||N.length&&!x){T("先核对收件人和席位。",!0);return}U();let k=n.narrate(B,L().text);x=!1,P(),T("第 "+(m+1)+" 段已发出 · "+k.count+" 人收件，"+k.withFx+" 人含声光。")}catch(M){I(M)}}ve("cueSend").onclick=K,a.addEventListener("keydown",M=>{M.key==="Enter"&&(M.ctrlKey||M.metaKey)&&!M.isComposing&&M.keyCode!==229&&!M.repeat&&(M.preventDefault(),!ve("cueLive").hidden&&!o.hidden&&K())});function oe(M,N){return xf(N+1)+"  "+(M.to==="all"?"全体":M.to)+"  "+(M.label.trim()||M.text.replace(/〔[^〕]*〕/gu,"").trim().slice(0,19)||"待填写")}function xe(){let M=L(),N=ve("cueChips"),B=ve("cueCount");N.replaceChildren(),c.dataset.direct=String(M.to!=="all"),ve("cueSummary").textContent=M.note.trim()?"主持备注 · 已填写，仅全稿保留":"主持备注 · 仅本机和全稿";try{let{script:k}=kr(M);B.textContent=[...k.text].length+" / 420 字　"+k.cues.length+" / 8 效果";for(let J of k.cues){let ce=document.createElement("span");ce.dataset.fx=J.fx,ce.textContent=(J.at?"第"+J.at+"字后":"开头")+" · "+(J.to?"P"+(J.to+1)+" ":"")+(mi[J.fx]||J.fx.slice(6).replace("local","本地时间")),N.append(ce)}}catch(k){B.textContent=yf[k.message]||r[k.message]||"请检查本段"}P()}function W(){let M=L();ve("cueName").value=f.title,ve("cueLabel").value=M.label,a.value=M.text,ve("cueNote").value=M.note,c.value=M.to,ve("cueAudience").value="all",ve("cueAudience").disabled=M.to!=="all",l.replaceChildren(...f.cards.map((N,B)=>new Option(oe(N,B),String(B)))),l.value=String(m),ve("cuePrev").disabled=ve("cueUp").disabled=m===0,ve("cueNext").disabled=ve("cueDown").disabled=m===f.cards.length-1,ve("cueCopy").disabled=ve("cueAdd").disabled=f.cards.length>=mc,ve("cueRemove").disabled=f.cards.length===1,ve("cueTabOpen").textContent="主持稿 · "+(m+1)+"/"+f.cards.length,xe()}function pe(){U(),q(),x=!1,T("");let M=L();Object.assign(M,{label:ve("cueLabel").value,to:c.value,text:a.value,note:ve("cueNote").value}),f.title=ve("cueName").value,l.options[m].textContent=oe(M,m),S(),xe()}for(let M of["cueName","cueLabel","cueText","cueNote"])ve(M).addEventListener("input",pe);c.onchange=()=>{c.value!=="all"&&(u.value=c.value,ve("cueAudience").value="all"),ve("cueAudience").disabled=c.value!=="all",pe()},ve("cueInsert").onclick=()=>{let M=ve("cueFX").value,N=ve("cueAudience").value;if(M==="clock"&&!ve("cueTime").value){T("先选一个时间。",!0);return}let B=M==="clock"?"时间:"+ve("cueTime").value:M==="local"?"本地时间":mi[M],k="〔"+(N==="all"?"":N+":")+B+"〕";if(a.value.length+k.length-a.selectionEnd+a.selectionStart>1200){I(Error("length"));return}a.setRangeText(k,a.selectionStart,a.selectionEnd,"end"),pe(),a.focus()};function fe(M,N=!1){M<0||M>=f.cards.length||(U(),q(),x=!1,m=M,L().to!=="all"&&(u.value=L().to),N&&S(),W(),T("第 "+(m+1)+" 段 · "+(L().to==="all"?"全体玩家":"仅 "+L().to)))}l.onchange=()=>fe(Number(l.value)),ve("cuePrev").onclick=()=>fe(m-1),ve("cueNext").onclick=()=>fe(m+1);function X(M){f.cards.length>=mc||(f.cards.splice(m+1,0,M?{...L()}:gc()),fe(m+1,!0),ve("cueLabel").focus())}ve("cueAdd").onclick=()=>X(!1),ve("cueCopy").onclick=()=>X(!0);function ee(M){let N=m+M;if(N<0||N>=f.cards.length)return;let[B]=f.cards.splice(m,1);f.cards.splice(N,0,B),fe(N,!0)}ve("cueUp").onclick=()=>ee(-1),ve("cueDown").onclick=()=>ee(1),ve("cueRemove").onclick=()=>{f.cards.length<2||!confirm("删除第 "+(m+1)+" 段和这段的备注？")||(f.cards.splice(m,1),fe(Math.min(m,f.cards.length-1),!0))};function ue(M){(E||!C)&&!confirm("用新稿替换本机当前主持稿？请先导出需要保留的全稿。")||(E=!1,f=M,fe(0,!0),ve("cuePrivate").open=!1)}ve("cueNew").onclick=()=>ue(xc()),ve("cueDemo").onclick=()=>ue(Mu());function me(M){if(!(M&&n.active()))try{let N=mf(f,u.value,M?null:m);U(),v=!0;let B=u.value;i(N,B,(k,J)=>T(B+" 本机试演 "+(J+1)+"/"+N.length+" · 第 "+(k+1)+" 段，不广播。"),()=>T(B+" 试演结束 · "+N.length+" 段。点停止回到桌面。"))}catch(N){I(N)}}ve("cuePlay").onclick=()=>me(!1),ve("cueAll").onclick=()=>me(!0),ve("cueStop").onclick=()=>{U(),T("已停止试演。")},u.onchange=()=>{U(),T("视角："+u.value)},ve("cueExport").onclick=()=>{try{let M=wu(f);x=!1,U(),q(),b=M,ve("cueHeading").textContent="完整 JSON · 仅交给可信任的主持人",ve("cueExcerpt").textContent=f.title+"　/　"+f.cards.length+` 段
包含所有私发、定向效果和主持备注。若要给玩家看，请取消并选择「分享副本」。`,ve("cueURL").hidden=!0,ve("cueAccept").textContent="下载完整 JSON",h.hidden=!1,ve("gmPanel").scrollTop=0,P()}catch(M){I(M)}};function ye(M,N=""){x=!1,U(),q(),p=N?null:M,ve("cueHeading").textContent=(N?"公开链接 · 已去除私发、定向效果、标题、段名和备注":"准备导入 · "+M.title)+" / "+M.cards.length+" 段",ve("cueExcerpt").textContent=M.cards.map((B,k)=>xf(k+1)+"　"+(B.to==="all"?"全体":B.to)+"　"+B.text).join(`

`),ve("cueURL").hidden=!N,ve("cueURL").value=N,ve("cueAccept").textContent=N?"复制公开链接":"确认载入",h.hidden=!1,ve("gmPanel").scrollTop=0,P()}ve("cueImport").onclick=()=>ve("cueFile").click(),ve("cueFile").onchange=async M=>{let N=M.target.files[0];if(M.target.value="",!N)return;q(),P();let B=_;try{if(N.size>Yo)throw Error("sizeFile");let k=await N.text();if(o.hidden||!ve("gmPanel").open||ve("gmHost").hidden)return;if(B!==_){T("本机内容有变化，请再导入一次。",!0);return}ye(yc(k))}catch(k){I(k)}},ve("cueShare").onclick=()=>{try{ye(vc(f),ff(f,s()))}catch(M){I(M)}},ve("cueDismiss").onclick=()=>{q(),P(),T("保留了当前主持稿。")},ve("cueAccept").onclick=async()=>{if(b){let N=document.createElement("a");N.download="nightdesk-gm.json",N.href=URL.createObjectURL(new Blob([b],{type:"application/json"})),document.body.append(N),N.click(),N.remove(),setTimeout(()=>URL.revokeObjectURL(N.href),3e4),q(),P(),T("已请求导出完整主持稿 · "+f.cards.length+" 段。");return}if(p){ue(p);return}let M=ve("cueURL");if(M.value)try{await navigator.clipboard.writeText(M.value),ve("cueAccept").textContent="已复制"}catch{M.focus(),M.select(),ve("cueAccept").textContent="请手动复制"}};function Ie(){n.active()&&!n.sheet().host||(e(),Z(!0))}function Ge(M){if(!(n.active()||document.querySelector("dialog[open]"))){Ie();try{ye(pf(M))}catch(N){I(N)}}}return ve("openBook").onclick=Ie,ve("cueTabOpen").onclick=()=>Z(!0),ve("cueTabQuick").onclick=()=>Z(!1),ve("gmPanel").addEventListener("close",()=>{U(),q(),x=!1,P()}),W(),H(),{refresh:H,link:Ge,open:Ie}}var T4=[["灯与设备",["lamp","lampOff","lampOn","blackout","powerCycle","reboot","signal","loading"]],["窗外光线",["red","violet","emerald","night","blueHour","dawn","noon","sunset"]],["天气",["rain","storm","thunder","clear"]],["异响",["knock","footsteps","phone","wrongLine","clockSlip","apparition"]]],Br={marker:"效果标记未闭合，或找不到此效果。",player:"指定的玩家不在线，或不属于本次收件人。请重新选择。",size:"每条旁白最多 420 字。",marks:"每段最多 8 个效果。",empty:"先输入旁白，或选择一个效果。",room:"请先主持一场自由跑团。",refused:"目标已关闭声光事件。",cooldown:"上一段刚发出，请稍等。"},_c=`〔时间:03:17〕门外开始下雨。〔下雨〕
你听见有人在楼梯上走。〔脚步〕脚步停在门前。〔灯闪〕
〔红光〕窗外的雨，变成了红色。`,Ke=n=>document.getElementById(n);function zr(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i&&(s.textContent=i),n.append(s),s}function _f(n,e,t){let i=zr(n,"button","",e);return i.type="button",i.onclick=t,i}function bf({peers:n,preview:e,stopPreview:t,getLocale:i,base:s,perform:r}){let o=Ke("gmPanel"),a=Ke("gmText"),l=Ke("gmTarget"),c=Ke("gmRoute"),u=Ke("gmReceipt"),h=Ke("gmHistory"),d=Ke("gmQuick"),f=Ke("gmFire"),m=Ke("gmHost"),x="",g=null,p="",b=!1,_;function v(P,K=!1){u.textContent=P,u.classList.toggle("gm-bad",K)}function E(){try{if(!a.value){Ke("gmCount").textContent="0 / 420 字";return}let P=Gs(a.value);Ke("gmCount").textContent=[...P.text].length+" / 420 字  ·  "+P.cues.length+" / 8 效果"}catch(P){Ke("gmCount").textContent=Br[P.message]||"请检查旁白。"}}function C(P,K){if(!K)return;let oe=zr(h,"div","gm-entry");for(zr(oe,"strong","",P),zr(oe,"span","",K);h.childElementCount>80;)h.firstElementChild.remove();h.scrollTop=h.scrollHeight}function T(){try{if(!l.value)throw Error("player");b&&(b=!1,t());let P=n.narrate(l.value,a.value);g=Z(),a.value="",E(),v("已发出：旁白或效果 "+P.count+" 人 · 含声光 "+P.withFx+" 人"),a.focus()}catch(P){v(Br[P.message]||"未发出，请检查席位。",!0)}}function I(P){let K=mi[P]||P;if(!c.value){v(Br.player,!0);return}let oe=c.value&&c.value!=="all"?"P"+(+c.value+1)+":":"";a.setRangeText("〔"+oe+K+"〕",a.selectionStart,a.selectionEnd,"end"),a.focus(),E()}function w(P){if(!n.active()){b=!0,e({text:"",cues:[{fx:P,at:0}]},!0),v("本机试演 · "+mi[P]);return}b&&(t(),b=!1);let K=c.value==="all"?l.value:c.value;if(!K||!l.value||l.value!=="all"&&K!==l.value){v(Br.player,!0);return}let oe=n.direct(K,P);v(oe?"即时触发 · "+mi[P]:"未触发：目标未接收，或仍在冷却。",!oe)}function S(){d.replaceChildren();for(let[P,K]of T4){let oe=zr(d,"div","gm-group");zr(oe,"span","",P);for(let xe of K){let W=_f(oe,mi[xe],()=>f.checked?w(xe):I(xe));W.dataset.fx=xe,W.title=kn(i(),xe)}}}function L(P,K,oe){let xe=P.value,W=P.dataset.lost==="1";P.replaceChildren(new Option(oe,"all"),...K.map(pe=>new Option("P"+(pe.id+1)+(pe.enable?"":" · 仅文字"),String(pe.id)))),W||xe&&![...P.options].some(pe=>pe.value===xe)?(P.add(new Option("重新选择",""),0),P.value="",P.dataset.lost="1"):P.value=xe||"all"}function z(P=n.sheet()){let K=P.free&&P.host;if(p&&p!==(P.free?"table":"solo")){h.replaceChildren();for(let W of[c,l])P.free&&W===l&&a.value&&W.dataset.lost==="1"||(W.value="all",W.dataset.lost="0");g=null,f.checked=!1,d.classList.remove("gm-live"),P.free||(a.value=""),E(),v("")}p=P.free?"table":"solo";let oe=JSON.stringify([P.host,P.free,P.actor,P.seats]);if(Ke("gmStatus").textContent=K?"GM / "+P.seats.length+" 位玩家"+(P.actor?" · 轮到 P"+(P.actor+1):" · 等候加入"):P.free?"P"+(P.me+1)+" / "+(P.actor===P.me?"轮到你行动":"轮到 P"+(P.actor+1)):"本机排练 · 未广播",Ke("gmStart").hidden=n.active(),Ke("gmInvite").textContent=n.active()?"邀请 / 连接管理":"加入跑团",Ke("gmHost").hidden=P.guest||n.active()&&!K,Ke("gmSend").disabled=!K||!P.seats.length,Ke("gmRecipients").hidden=!K,K&&l.dataset.lost==="1"&&v("待选收件人 · 原台词未按全体发送。",!0),Ke("gmSeatRow").hidden=!K||!P.seats.length,Ke("gm").textContent=P.free?P.host?"GM 台":"团录":"GM",_?.refresh(P),x===oe)return;x=oe,L(l,P.seats,"全体玩家"),L(c,P.seats,"跟随旁白");let xe=Ke("gmSeats");xe.replaceChildren();for(let W of P.seats){let pe=_f(xe,"P"+(W.id+1)+(P.actor===W.id?" ◂":""),()=>n.choose(W.id));pe.setAttribute("aria-pressed",String(P.actor===W.id)),pe.title="指定 P"+(W.id+1)+" 行动"}}function q(){Ke("viewer").hidden&&Ke("play").click(),z(),o.open||o.showModal(),!m.hidden&&Ke("gmComposer").hidden===!1&&a.focus({preventScroll:!0}),h.scrollTop=h.scrollHeight}Ke("gm").onclick=q;function U(){b&&(b=!1,t())}Ke("gmInvite").onclick=()=>{U(),o.close(),Ke("connect").click()},Ke("gmStart").onclick=()=>{U(),o.close(),n.openGM(),Ke("connect").click()},Ke("openDesk").onclick=()=>{Ke("session").close(),q()},Ke("gmSend").onclick=T,Ke("gmClockAdd").onclick=()=>{let P=Ke("gmClock").value;P&&I("时间:"+P)},Ke("gmClockBack").onclick=()=>I("本地时间"),Ke("gmTemplate").onchange=()=>{let P={storm:"〔时间:03:17〕〔雷雨〕广播响了。〔灯闪〕今晚最后一班车，已经驶入地下二层。〔红光〕请各位不要下车。",power:`有人把总闸扳了下来。〔停电重启〕
屏幕上只剩一句话：你刚才为什么没有跟着我走？`,violet:"〔破晓〕天色快亮了。〔人影〕玻璃上多了一道你的倒影。〔紫光〕它先眨了眼。",twins:`〔下雨〕你们都收到了同一封信。〔P2:红光〕〔P3:绿光〕
谁先说出窗外的颜色？`},K=Ke("gmTemplate"),oe=P[K.value];oe&&(!a.value||a.value===_c||confirm("替换当前旁白？"))&&(a.value=oe,E()),K.value=""};function Z(){return{text:a.value,to:l.value||null}}function V(P){!P||a.value&&a.value!==_c&&!confirm("替换当前旁白？")||(a.value=P.text,E(),P.to!=="all"?([...l.options].some(K=>K.value==="")||l.add(new Option("重选收件人",""),0),l.value="",l.dataset.lost="1",v((P.to?"原目标 P"+(+P.to+1):"未记录原收件人")+" · 请重选收件人后发送。",!0)):(l.value="all",l.dataset.lost="0",v("本条发给全体，请核对。")))}Ke("gmBookmark").onclick=()=>{if(!a.value.trim())return;let P=a.value.replace(/〔[^〕]*〕/gu,"").slice(0,15)||"声光组合";try{let K=Z(),oe=[K,...H.filter(xe=>xe.text!==K.text||xe.to!==K.to)].slice(0,16);localStorage.setItem("nightdesk.gm.cards.v1",JSON.stringify(oe)),H=oe,Y(),v("已存到本机 · "+P)}catch{v("浏览器未允许保存。",!0)}};let H=[];try{let P=JSON.parse(localStorage.getItem("nightdesk.gm.cards.v1")||"[]");Array.isArray(P)&&(H=P.map(K=>typeof K=="string"?{text:K,to:null}:K).filter(K=>typeof K?.text=="string"&&K.text.length<=1200&&(K.to===null||K.to==="all"||/^[1-7]$/.test(K.to))).slice(0,16))}catch{}function Y(){let P=Ke("gmCards");P.replaceChildren(new Option("本机台词 · "+H.length,"")),H.forEach((K,oe)=>P.add(new Option(String(oe+1)+" / "+(K.to==="all"?"全体":K.to?"P"+(+K.to+1):"待选")+" · "+K.text.slice(0,24),String(oe))))}Y(),Ke("gmCards").onchange=P=>{P.target.value!==""&&(V(H[Number(P.target.value)]),P.target.value="")},Ke("gmDemo").onclick=()=>{a.value&&!confirm("替换当前旁白？")||(a.value=_c,E(),a.focus())},Ke("gmLast").onclick=()=>V(g),Ke("gmPreview").onclick=()=>{try{let P=Gs(a.value),K=Number(c.value)||Number(l.value)||P.cues.find(xe=>xe.to)?.to||1,oe=Fr(P,K,!0);if(!oe.text.trim()&&!oe.cues.length)throw Error("player");b=!0,e(oe,!1),v("本机试演 · P"+(K+1)+" 视角，不发送。")}catch(P){v(Br[P.message]||"请检查旁白。",!0)}},Ke("gmStop").onclick=()=>{b=!1,t(),v("本机已恢复。")},o.addEventListener("close",()=>{U(),f.checked=!1,d.classList.remove("gm-live")}),a.addEventListener("input",E),a.addEventListener("keydown",P=>{P.key==="Enter"&&(P.ctrlKey||P.metaKey)&&!P.isComposing&&P.keyCode!==229&&!P.repeat&&!Ke("gmSend").disabled&&(P.preventDefault(),T())});for(let P of[l,c])P.onchange=()=>{P.dataset.lost="0"};return f.onchange=()=>{d.classList.toggle("gm-live",f.checked),v(f.checked?"即时模式：点击直接触发，不会插入旁白。":"插入模式：在光标处添加效果。")},a.value=_c,S(),E(),z(),_=vf({peers:n,base:s,openPane:q,errors:Br,end:U,perform(...P){U(),b=!0,r(...P)}}),{refresh:z,showHistory:C,link:_.link,openBook:_.open}}var Xs=8,Tu=32768,gn=512*1024,bc=16384,Mf="nightdesk/1",Sf=new TextEncoder,sn=n=>{if(!n)throw new Error("protocol")},wf=n=>Number.isInteger(n)&&n>=0&&n<Xs,Tf=(n,e)=>Number.isSafeInteger(e?.turn)&&e.turn>=0&&!!Jt(n,e.node);function Ef({order:n,director:e},t){let i=e?n.slice(1):n;return i[(i.indexOf(t)+1)%i.length]??0}function Af(n,e){return sn(n?.type==="cue"&&Number.isSafeInteger(n.id)&&n.id===e+1&&Object.keys(n).length===3&&Mi.includes(n.fx)),n.fx}function Cf(n,e,t=!1){return sn(Tf(n,e)),{book:n,state:{node:e.node,turn:e.turn},me:0,order:[0],actor:0,director:t}}function Rf(n){let e=Array.from({length:Xs},(t,i)=>i).find(t=>!n.order.includes(t));return sn(wf(e)),n.order.push(e),n.director&&n.actor===0&&(n.actor=e),e}function If(n,e){sn(e!==0&&n.order.includes(e)),n.actor===e&&(n.actor=n.order.length===2?0:Ef(n,e)),n.order=n.order.filter(t=>t!==e)}function Pf({order:n,actor:e,state:t,director:i},s){return{type:"seats",director:i,order:[...n],actor:e,state:{...t},me:s}}function Lf(n,e,{order:t,actor:i,state:s,me:r,director:o=!1}){return sn(typeof o=="boolean"&&(!o||i!==0)&&(!e||o===e.director)),sn(Array.isArray(t)&&t.length<=Xs&&t.every(wf)&&t[0]===0&&new Set(t).size===t.length&&r!==0&&t.includes(r)&&t.includes(i)),sn(Tf(n,s)),e&&sn(e.me===r&&e.state.node===s.node&&e.state.turn===s.turn),{book:n,me:r,order:t,director:o,actor:i,state:{node:s.node,turn:s.turn}}}function Eu(n,e){return!!n&&n.order.length>=2&&n.actor===e&&n.state.turn<Number.MAX_SAFE_INTEGER&&Jt(n.book,n.state.node).choices.length>0}function $o(n,e,t){if(!Eu(n,e))return!1;let i=Qs(n.book,n.state,t);return i?(n.state=i,n.actor=Ef(n,e),!0):!1}function Df(n,{type:e,sdp:t}){let i=JSON.stringify({protocol:Mf,link:n,type:e,sdp:t});return Mc(i,e,n),i}function Mc(n,e,t){sn(typeof n=="string"&&n.length<=Tu);let i=JSON.parse(n);sn(i?.protocol===Mf&&typeof i.link=="string"&&/^[0-9a-f]{32}$/.test(i.link)&&(!t||t===i.link)&&i.type===e&&typeof i.sdp=="string");let s=i.sdp.match(/^m=.*$/gm);return sn(s?.length===1&&/^m=application \d+ (?:UDP\/)?DTLS\/SCTP /.test(s[0])),sn(/^a=candidate:/m.test(i.sdp)),{link:i.link,description:{type:e,sdp:i.sdp}}}function Au(n,e=1024){sn((e===1024||e===4096)&&typeof n=="string"&&n.length<=e&&Sf.encode(n).length<=e);let t=JSON.parse(n);return sn(typeof t?.type=="string"),t}function Uf(n){let e=Sf.encode(JSON.stringify(n));if(e.length>gn)throw new Error("tooLarge");return e}function Nf(n){if(n>gn)throw new Error("tooLarge");sn(Number.isInteger(n)&&n>0);let e=new Uint8Array(n),t=0;return i=>(sn(i instanceof ArrayBuffer&&i.byteLength===Math.min(bc,n-t)&&t<n),e.set(new Uint8Array(i),t),t+=i.byteLength,t===n?Hi(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))):null)}var E4={table:["主持自由跑团 · GM 写旁白，玩家轮流自由输入","GM セッション：自由入力と演出","Host a GM table · free-text turns"],tableHelp:["开自由团只发送空白桌面。玩家行动全员可见，GM 可发送私信和环境事件。请私下交换连接码，直连会暴露网络地址。","行動は全員に表示。GM の手元の原稿は共有しません。接続コードは非公開で交換してください。","Player actions are public. GM notes are not transmitted. Exchange codes privately; P2P reveals network addresses."],directors:["创建时只当导演，不参与轮流输入","作成時は演出のみ（手番なし）","Host as director only · skip my turns"],roleD:["导演","演出","Director"],receive:["加入时接收房主声光事件（可随时关闭）","ホストの音と光の演出を受け取る（変更可）","Allow host effects when joining (change anytime)"],desk:["分机 317  /  导演台","内線 317  /  演出卓","EXT. 317  /  CUE DESK"],who:["接收者","宛先","To"],which:["环境事件","演出","Cue"],all:["所有已开启的玩家","有効な全員","All opted-in players"],fire:["触发","送信","Send cue"],off:["拒收","受信オフ","Off"],old:["需更新","要更新","Update needed"],tip:["仅改变对方房间，不显示指令、不占回合。每位玩家间隔 3.5 秒。","受信側のみ。手番は進みません。間隔は一人 3.5 秒。","Remote room only. No text or turn spent. 3.5 s cooldown per player."],dispatched:["事件已发出 · 人数 ","送信人数：","Dispatched · players: "],wait:["无人可接收，或事件仍在冷却。","対象なし、または待機中です。","No recipients ready or still cooling down."],layout:["房主逐人邀请，最多 7 位来宾。按加入顺序轮流，离线跳过。房主离开后各自保留当前进度，可重新建房。","招待は一人ずつ、最大 7 名。参加順で、離脱者は飛ばします。ホスト退出後は各自の進行から再開できます。","Invite up to 7 guests individually. Turns follow join order and skip leavers. If the host leaves, continue locally or host again."],solo:["单机 · 可供 2–8 人直连","ソロ · 2～8 人で直接接続","Solo · 2–8 players over a direct connection"],host:["房主","ホスト","Host"],guest:["玩家","プレイヤー","Player"],online:["人在线","人が参加中","online"],yours:["轮到你了","あなたの番","Your turn"],next:["轮到","次の手番：","Playing: "],waiting:["等待玩家加入","参加者を待っています","Waiting for players"],sent:["等待房主确认行动…","ホストの確認待ち…","Waiting for confirmation…"],end:["已到结局 · 离开联机后可重开","終了 · 退出すると再開できます","The end · Leave to restart"],invite:["创建邀请","招待を作る","Create invitation"],another:["再邀请一人","もう一人招待","Invite another player"],join:["生成答复并加入","返信を作って参加","Create reply & join"],accept:["确认答复","返信を確定","Accept reply"],cancel:["取消邀请","招待を取り消す","Cancel invitation"],leave:["退出联机","退出する","Leave session"],input:["收到的邀请","届いた招待","Invitation from host"],reply:["收到的答复","届いた返信","Reply from guest"],offer:["将此邀请私发给一人，再粘贴对方答复。","この招待を一人に送り、届いた返信を貼り付けてください。","Send this invitation privately to one player, then paste their reply."],answer:["将此答复发回房主，等房主确认。","この返信をホストに送り、確認を待ってください。","Send this reply back to the host and wait for confirmation."],copy:["复制","コピー","Copy"],copied:["已复制","コピーしました","Copied"],manual:["请手动复制选中的连接码。","選択されたコードを手動でコピーしてください。","Copy the selected code manually."],stun:["使用 Google 公共 STUN（向其发送 IP 地址）","Google 公開 STUN を使用（IP アドレスを送信）","Use Google public STUN (shares your IP with Google)"],privacy:["仅与信任的人交换连接码，直连会暴露网络地址。房主共享当前完整剧本和进度。加入会替换当前游玩内容，请先保存。","信頼できる相手とだけコードを交換してください。直接接続では通信先に IP アドレスが伝わります。ホストは脚本全体と進行状況を共有します。参加するとプレイ中の作品が置き換わるので、先に保存してください。","Exchange codes only with trusted players. A direct connection can reveal network addresses. Hosting shares the full story and progress. Joining replaces your current game; save it first."],help:["默认无需服务器。跨网络时双方可勾选 STUN 后重试；部分 NAT 下仍可能失败。断线后由房主重新邀请。","初期設定ではサーバー不要。別の回線なら両者で STUN を有効にして再試行できます。NAT によっては接続できません。切断後はホストが再招待します。","No server by default. Across networks, both players can opt into STUN and retry. Some NATs still block direct play. To reconnect, ask the host for a new invitation."],unsupported:["此浏览器缺少 WebRTC 支持。","このブラウザーでは WebRTC が使えません。","WebRTC is unavailable in this browser."],gather:["正在生成连接码…","コードを作成中…","Preparing a connection code…"],connecting:["正在连接…","接続中…","Connecting…"],syncing:["同步剧本中…","脚本を同期中…","Syncing story…"],connected:["玩家已连入","接続しました","Connected"],lost:["连接中断，正在重试…","接続が途切れました。再試行中…","Connection interrupted. Retrying…"],dropped:["有玩家离线。可重新邀请。","参加者が退出しました。再招待できます。","A player disconnected. You can invite them again."],disconnected:["已断线。请向房主索取新邀请。","切断されました。新しい招待を受け取ってください。","Disconnected. Ask the host for a new invitation."],invalid:["连接码无效或与本次邀请不符。","無効なコード、または別の招待への返信です。","Invalid code or a reply to a different invitation."],failed:["连接失败，请用新邀请重试。","接続失敗。新しい招待で再試行してください。","Connection failed. Try a new invitation."],protocol:["联机数据有误，已断开此连接。","受信データが不正なため接続を閉じました。","Invalid session data. Connection closed."],tooLarge:["联机剧本上限为 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Multiplayer stories are limited to 512 KiB (UTF-8)."],rejected:["行动未生效，请核对回合和指令。","手番とコマンドを確認してください。","Move rejected. Check your turn and command."]};function Ff(n,e,t){let i=fe=>E4[fe][{"zh-Hans":0,ja:1,en:2}[e()]??2];function s(fe,X,ee,ue){let me=document.createElement(fe);return ee&&(me.dataset.peer=ee),ue&&(me.className=ue),X.append(me),me}function r(fe,X){let ee=s("button",fe,X);return ee.type="button",t[X]&&ee.addEventListener("click",t[X]),ee}function o(fe,X){let ee=s("div",n,null,"peer-field"),ue=s("label",ee),me=s("span",ue),ye=s("textarea",ue,fe);return Object.assign(ye,{readOnly:X,spellcheck:!1,rows:3,maxLength:Tu+1,autocomplete:"off",dir:"ltr"}),ye.setAttribute("autocapitalize","off"),{group:ee,title:me,area:ye}}let a=s("p",n,"status","peer-status");a.setAttribute("role","status");let l=s("p",n,null,"peer-note"),c=s("p",n,null,"peer-note"),u=(fe,X)=>{let ee=s("label",n,null,"peer-stun"),ue=s("input",ee,fe),me=s("span",ee);return ue.type="checkbox",ue.autocomplete="off",ue.checked=X,{row:ee,box:ue,caption:me}},h=u("table",!1),d=u("director",!1),f=u("receive",!0);f.box.addEventListener("change",t.permission);let m=s("fieldset",n,"desk"),x=s("legend",m),g=s("div",m,"players","peer-line"),p=fe=>{let X=s("label",m),ee=s("span",X),ue=s("select",X,fe);return{title:ee,menu:ue}},b=p("target"),_=p("effect"),v=r(m,"fire"),E=s("p",m,null,"peer-note"),C=s("output",m,"receipt");C.setAttribute("aria-live","polite");function T(fe){C.textContent=fe?i("dispatched")+fe:i("wait")}function I(fe,X,ee){fe.title.textContent=i(X);let ue=fe.menu,me=ue.value,ye=ue.dataset.lost==="1"||!!me&&!ee.some(Ie=>Ie[0]===me);if(ue.dataset.lost=ye?"1":"0",!!ue.replaceChildren){ue.replaceChildren();for(let[Ie,Ge,M]of ee){let N=s("option",ue);N.value=Ie,N.textContent=Ge,N.disabled=!!M}ue.value=ye?"":me||ee[0][0]}}function w(){v.disabled=!b.menu.value||!!b.menu.selectedOptions?.[0]?.disabled}b.menu.addEventListener("change",()=>{b.menu.dataset.lost="0",w()}),v.onclick=()=>t.direct(b.menu.value,_.menu.value);let S=s("label",n,null,"peer-stun"),L=s("input",S,"stun"),z=s("span",S);L.type="checkbox",L.autocomplete="off";let q=s("div",n,null,"peer-actions"),U=r(q,"invite"),Z=o("output",!0),V=r(Z.group,"copy"),H=o("input",!1),Y=s("div",n,null,"peer-actions"),P=r(Y,"join"),K=r(Y,"accept"),oe=r(Y,"cancel"),xe=r(Y,"leave"),W=s("p",n,null,"peer-note");function pe({role:fe,room:X,free:ee,pending:ue,sending:me,notice:ye,supported:Ie,seats:Ge}){let M=fe==="host",N=!fe,B=ue?.phase,k=B&&B!=="offer"&&B!=="answer",J=X?.order.length>=Xs,ce=i("solo");if(X){let ae=X.order.length===1?i("waiting"):me?i("sent"):X.actor===X.me?i("yours"):i("next")+"P"+(X.actor+1);ce=i(M&&X.director?"roleD":fe)+" P"+(X.me+1)+" · "+X.order.length+" "+i("online")+" · "+ae}else N||(ce=i(fe));if(Ie||(ce=i("unsupported")),ye==="end"&&(ce=i("end")),a.textContent=[ce,k?i(B):"",ye&&ye!=="end"?i(ye):""].filter(Boolean).join(" · "),c.textContent=i("layout"),h.row.hidden=!N||!Ie,h.caption.textContent=i("table"),d.row.hidden=!N||!Ie||h.box.checked,d.caption.textContent=i("directors"),f.row.hidden=M||!Ie,f.caption.textContent=i("receive"),m.hidden=ee||!M||!Ge.length,m.hidden)C.textContent="",b.menu.value="",b.menu.dataset.lost="0";else{x.textContent=i("desk"),g.textContent=X.order.map(le=>(X.actor===le?"▶ ":"")+"P"+(le+1)+(le===0?" "+i(X.director?"roleD":"host"):"")).join("  ·  ");let ae=Ge.map(le=>[String(le.id),"P"+(le.id+1)+(le.enabled?"":" / "+i(le.stage?"off":"old")),!le.enabled]);I(b,"who",[["all",i("all"),!Ge.some(le=>le.enabled)],...ae]),I(_,"which",Mi.map(le=>[le,kn(e(),le)])),v.textContent=i("fire"),E.textContent=i("tip"),w()}l.hidden=!N&&!ee,l.textContent=i(ee||h.box.checked?"tableHelp":"privacy"),W.textContent=i("help"),S.hidden=!Ie||!!ue||!N&&!M||J,z.textContent=i("stun"),q.hidden=S.hidden,U.textContent=i(M?"another":"invite"),Z.group.hidden=!ue?.code,Z.area.value!==(ue?.code||"")&&(Z.area.value=ue?.code||""),Z.title.textContent=i(M?"offer":"answer"),V.textContent=i("copy"),H.group.hidden=!Ie||!N&&B!=="offer",H.title.textContent=i(M?"reply":"input"),P.hidden=!Ie||!N,K.hidden=B!=="offer",oe.hidden=!M||!ue,xe.hidden=N;for(let ae of[P,K,oe,xe])ae.textContent=i(ae.dataset.peer);return a.textContent}return h.box.addEventListener("change",()=>{d.row.hidden=h.box.checked,l.textContent=i(h.box.checked?"tableHelp":"privacy")}),{table:h.box,input:H.area,output:Z.area,stun:L,draw:pe,director:d.box,receive:f.box,receipt:T}}var Of="nightdesk/1",A4=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),kf=n=>({turn:n?.turn,from:n?.from,edge:n?.edge}),gi=(n,e)=>{if(n.channel.bufferedAmount>1024*1024)throw new Error("backlog");n.channel.send(JSON.stringify(e))};function Bf({container:n,getLocale:e,getBook:t,getState:i,onState:s,onStatus:r,onCue:o=()=>{},onLine:a=()=>{},onTable:l=()=>{},onSilence:c=()=>{},onAccepted:u=()=>{}}){let h=typeof RTCPeerConnection=="function",d=new Set,f=null,m=null,x=null,g=null,p=!1,b="",_=new Map,v=!1,E="",C=-1/0,T=null,I=()=>v&&!!m,w=()=>({free:I(),host:f==="host",guest:f==="guest",me:m?.me,turn:m?.state.turn,actor:m?.actor,seats:[...d].filter(y=>y.seat!==null).map(y=>({id:y.seat,enable:y.enabled}))}),S=()=>f!==null,L=()=>!S()||!p&&Eu(m,m?.me),z=Ff(n,e,{invite:le,join:Ae,copy:R,accept:Ne,leave:X,cancel:ee,direct:Y,permission:H});function q(){let y=m&&!Jt(m.book,m.state.node).choices.length,D=Array.from(d).filter(F=>F.seat!==null).map(F=>({id:F.seat,enabled:F.enabled,stage:F.stage}));return z.draw({role:f,room:m,free:v,pending:x,sending:p,seats:D,notice:y?"end":b,supported:h})}function U(y=""){b=y,r(q()),l(w())}function Z(y=""){p=!1,v||s(m.book,{...m.state}),U(y)}function V(){return f!=="guest"||z.receive.checked}function H(){z.receive.checked||c();let[y]=d;if(f==="guest"&&y?.stage&&y.book)try{gi(y,{type:"receive",enabled:z.receive.checked})}catch{me(y)}}function Y(y,D){if(f!=="host"||!m||!Mi.includes(D))return!1;let F=0;for(let ne of d){if(!ne.stage||!ne.enabled||ne.seat===null||!(y==="all"||y===String(ne.seat)))continue;let te=performance.now();if(!(te-ne.lastSent<3500))try{gi(ne,{type:"cue",fx:D,id:ne.sent+1}),ne.sent++,ne.lastSent=te,F++}catch{me(ne)}}return F&&v&&y==="all"&&pc(_,[{fx:D}]),z.receipt(F),F>0}function P(y,D){return!D.text.trim()&&!D.cues.length?!1:(gi(y,{type:"line",id:++y.lineSent,text:D.text,cues:D.cues}),!0)}function K(y,D){if(!I()||f!=="host")throw Error("room");let F=Gs(D),te=[...d].filter(Ce=>Ce.seat!==null).filter(Ce=>y==="all"||String(Ce.seat)===y);if(!te.length)throw Error("player");for(let Ce of F.cues)if(Ce.to&&!te.some(ge=>ge.seat===Ce.to))throw Error("player");let se=performance.now();if(se-C<850)throw Error("cooldown");let he=0,be=0;for(let Ce of te){let ge=Fr(F,Ce.seat,Ce.enabled);try{P(Ce,ge)&&(he++,ge.cues.length&&be++)}catch{me(Ce)}}if(!he)throw Error("refused");return C=se,y==="all"&&(F.text.trim()&&(E=F.text),pc(_,F.cues)),a({text:F.text,cues:[]},y==="all"?"GM":"GM → P"+(+y+1)),{count:he,withFx:be}}function oe(y){return f!=="host"||!I()||!rf(y)||!m.order.includes(y)?!1:(m.actor=y,ye(),U(),!0)}function xe(y){if(!I()||f!=="guest"||!L()||!Or(y))return!1;let[D]=d;try{gi(D,{type:"action",turn:m.state.turn,text:y})}catch{return me(D),!1}return T={turn:m.state.turn,text:y},p=!0,k(D,45e3),U(),!0}function W(){return f||!h?!1:(z.table.checked=!0,le())}function pe(y){d.delete(y),clearTimeout(y.deadline),clearTimeout(y.grace),y.stopGather?.(),y.channel?.close(),y.pc.close(),y.code="",x===y&&(x=null,z.input.value="")}function fe(y){for(let D of d)pe(D);f=m=x=g=null,T=null,_.clear(),v=!1,E="",C=-1/0,z.table.checked=!1,p=!1,z.input.value="",U(y)}function X(){fe("")}function ee(){x&&ue(x,"")}function ue(y,D){if(!d.has(y))return;let F=y.seat!==null;if(f==="guest"||!F&&d.size===1)return fe(D);pe(y),F&&(If(m,y.seat),ye()),U(D)}function me(y){ue(y,y.seat===null?"failed":f==="host"?"dropped":"disconnected")}function ye(y){let D=[];for(let F of d)if(F.seat!==null)try{gi(F,y||Pf(m,F.seat))}catch{D.push(F)}for(let F of D)me(F)}function Ie(y,D){return $o(m,y,D)?(ye({type:"move",event:kf(D)}),Z(),!0):!1}function Ge(y){if(v||!S()||!L()||!Qs(m.book,m.state,y))return!1;if(f==="host")return Ie(0,y);let[D]=d;try{gi(D,{type:"move",event:kf(y)})}catch{return me(D),!1}return p=!0,k(D,45e3),U(),!0}function M(y,D){clearTimeout(y.deadline),y.seat=D,y.code="",x=null,z.input.value=""}function N(y,D){let F=Au(D);if(y.seat===null&&F.type==="ready"){if(y.stage=F.stage===1,y.enabled=y.stage&&F.enabled===!0,v&&F.table!==1)throw new Error("protocol");if(m.director&&!y.stage)throw new Error("protocol");M(y,Rf(m)),ye(),v&&P(y,{text:E,cues:y.enabled?pc(_,[]):[]}),U("connected")}else if(y.seat!==null&&y.stage&&F.type==="receive"&&typeof F.enabled=="boolean")y.enabled=F.enabled,q(),l(w());else if(v&&y.seat!==null&&F.type==="action"){let ne={turn:F.turn,from:"table",edge:"act"};if(!Or(F.text)||!$o(m,y.seat,ne)){gi(y,{type:"rejected"});return}ye({type:"action",turn:F.turn,text:F.text,seat:y.seat}),a({text:F.text,cues:[]},"P"+(y.seat+1)),Z()}else if(!v&&y.seat!==null&&F.type==="move")Ie(y.seat,F.event)||gi(y,{type:"rejected"});else throw new Error("protocol")}function B(y,D){if(y.receive){y.book=y.receive(D),y.book&&(y.receive=null,gi(y,{type:"ready",stage:1,table:1,enabled:z.receive.checked}));return}let F=Au(D,v?4096:1024);if(!y.book&&F.type==="book")v=F.table===1,y.stage=F.stage===1,y.receive=Nf(F.size);else if(y.book&&F.type==="seats"){if(v&&(!F.director||F.state?.node!=="table"))throw Error("protocol");m=Lf(v?yu:y.book,m,F),y.seat===null?(M(y,0),Z("connected")):U()}else if(v&&m&&F.type==="line"){let ne=af(F,y.lineSeen);y.lineSeen++,z.receive.checked||(ne.cues=[]),(ne.text.trim()||ne.cues.length)&&a(ne,"GM")}else if(v&&m&&F.type==="action"){if(!Or(F.text)||F.seat!==m.actor||!$o(m,F.seat,{turn:F.turn,from:"table",edge:"act"}))throw Error("protocol");F.seat===m.me&&T?.turn===F.turn&&T.text===F.text&&(clearTimeout(y.deadline),p=!1,T=null,u(F.text)),a({text:F.text,cues:[]},"P"+(F.seat+1)),U()}else if(m&&y.stage&&F.type==="cue"){let ne=Af(F,y.seen);y.seen++;let te=performance.now();z.receive.checked&&te-y.lastPlayed>=3200&&(y.lastPlayed=te,o(ne))}else if(!v&&m&&F.type==="move"&&$o(m,m.actor,F.event))clearTimeout(y.deadline),Z();else if(m&&F.type==="rejected")clearTimeout(y.deadline),p=!1,T=null,U("rejected");else throw new Error("protocol")}function k(y,D){clearTimeout(y.deadline),y.deadline=setTimeout(()=>me(y),D)}function J(y,D){if(!d.has(y)||y.channel||D.label!==Of||!D.ordered||D.maxPacketLifeTime!==null||D.maxRetransmits!==null){D.close(),ue(y,"protocol");return}y.channel=D,D.binaryType="arraybuffer",D.onclose=D.onerror=()=>me(y),D.onopen=()=>{if(d.has(y)&&(y.phase="syncing",k(y,45e3),U(),f==="host"))try{gi(y,{type:"book",table:v?1:0,stage:1,size:g.byteLength});for(let F=0;F<g.byteLength;F+=bc)D.send(g.subarray(F,F+bc))}catch{me(y)}},D.onmessage=({data:F})=>{if(d.has(y))try{f==="host"?N(y,F):B(y,F)}catch(ne){ue(y,ne.message==="tooLarge"?"tooLarge":"protocol")}}}function ce(y){let D=z.stun.checked?[{urls:"stun:stun.l.google.com:19302"}]:[],F=new RTCPeerConnection({iceServers:D}),ne={pc:F,id:y,lineSent:0,lineSeen:0,seen:0,sent:0,lastSent:-1/0,lastPlayed:-1/0,phase:"gather",code:"",seat:null};return d.add(ne),x=ne,F.ondatachannel=te=>J(ne,te.channel),F.onconnectionstatechange=()=>{if(d.has(ne))switch(F.connectionState){case"closed":case"failed":me(ne);break;case"disconnected":ne.grace||(ne.grace=setTimeout(()=>me(ne),1e4)),U("lost");break;case"connected":ne.grace&&(clearTimeout(ne.grace),ne.grace=null,U("connected"))}},z.input.value="",U(),ne}async function ae(y,D){if(!d.has(y))return;let{pc:F}=y;await F.setLocalDescription(D),d.has(y)&&(F.iceGatheringState!=="complete"&&await new Promise(ne=>{function te(){clearTimeout(se),F.onicegatheringstatechange=null,y.stopGather=null,ne()}let se=setTimeout(te,12e3);y.stopGather=te,F.onicegatheringstatechange=()=>{F.iceGatheringState==="complete"&&te()}}),!(!d.has(y)||y.phase!=="gather")&&(y.code=Df(y.id,F.localDescription),y.phase=D.type,f==="guest"&&k(y,12e4),U()))}async function le(){if(!h||x||f==="guest"||m?.order.length>=Xs)return;let y;try{if(!S()){v=!!z.table.checked;let D=v?yu:t();g=Uf(D),m=Cf(Hi(D),v?{node:"table",turn:0}:i(),v||z.director.checked),f="host"}y=ce(A4()),J(y,y.pc.createDataChannel(Of,{ordered:!0})),await ae(y,await y.pc.createOffer())}catch(D){y?ue(y,"failed"):d.size?U("failed"):fe(D.message==="tooLarge"?"tooLarge":"failed")}}async function Ae(){if(!h||S())return;let y,D;try{y=Mc(z.input.value,"offer")}catch{U("invalid");return}try{f="guest",D=ce(y.link),await D.pc.setRemoteDescription(y.description),await ae(D,await D.pc.createAnswer())}catch{D?ue(D,"failed"):fe("failed")}}async function Ne(){let y=x;if(f!=="host"||y?.phase!=="offer")return;let D;try{D=Mc(z.input.value,"answer",y.id)}catch{U("invalid");return}y.phase="connecting",y.code="",z.input.value="",k(y,45e3),U();try{await y.pc.setRemoteDescription(D.description)}catch{ue(y,"failed")}}async function R(){let y=x;if(y?.code)try{await navigator.clipboard.writeText(y.code),x===y&&U("copied")}catch{x===y&&(z.output.select(),U("manual"))}}return q(),{submit:Ge,active:S,canPlay:L,leave:X,render:q,direct:Y,narrate:K,say:xe,choose:oe,table:I,sheet:w,permissions:V,openGM:W}}var qt={nodes:500,branches:24,title:96,body:1200,words:256},Ru="magius.nightdesk.draft.v1",C4=new TextEncoder,ss=n=>C4.encode(n).byteLength,Cu=n=>typeof n=="string"&&/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(n),zf=n=>typeof n=="string"&&/^[a-z][a-z0-9_-]{0,39}$/i.test(n);function Lt(n,e,t={}){if(!n)throw Object.assign(new Error(e),t)}function Vf(n,e){Lt(n?.version===1&&Cu(n.base)&&Array.isArray(n.nodes)&&n.nodes.length&&n.nodes.length<=qt.nodes,"format");let{base:t,start:i}=n;function s(l,c,u={}){let h={...u,field:c};Lt(l&&typeof l=="object"&&!Array.isArray(l)&&Object.keys(l).length<=24,"badText",h),e||Lt(Object.hasOwn(l,t),"missingBase",{...h,lang:t});for(let[d,f]of Object.entries(l))Lt(Cu(d)&&typeof f=="string"&&f.length<=qt[c],"badText",{...h,lang:Cu(d)?d:void 0}),Lt(f.trim(),d===t?"missingBase":"badText",{...h,lang:d});return{...l}}let r=s(n.title,"title"),o=new Set;n.nodes.forEach((l,c)=>{Lt(zf(l?.id)&&!o.has(l.id),"badId",{index:c}),o.add(l.id)}),Lt(o.has(i),"badStart",{field:"first"});let a=n.nodes.map(({id:l,fx:c,text:u,choices:h},d)=>{let f=s(u,"body",{index:d});Lt(hs.includes(c),"badEffect",{index:d,field:"fx"}),Lt(Array.isArray(h)&&h.length<=qt.branches,"badChoices",{index:d});let m=new Set,x=new Map,g=h.map((p,b)=>{let _={index:d,edge:b};Lt(zf(p?.id)&&!m.has(p.id),"badId",_),m.add(p.id),Lt(o.has(p.to)||e&&p.to==="","badTarget",{..._,field:"to"});let v=s(p.words,"words",_);if(!e)for(let[E,C]of Object.entries(v))for(let T of C.split("|")){let I=zn(T),w=x.get(I),S={..._,lang:E,field:"words",other:w};Lt(I,"emptyAlias",S),Lt(w==null||w===b,"duplicate",S),x.set(I,b)}return{id:p.id,to:p.to,words:v}});return{id:l,fx:c,text:f,choices:g}});return{version:1,base:t,start:i,title:r,nodes:a}}function rs(n){let e=Vf(n,!1),t=new Map(e.nodes.map(r=>[r.id,r])),i=new Set([e.start]);for(let r of i)for(let o of t.get(r).choices)i.add(o.to);let s=e.nodes.findIndex(r=>!i.has(r.id));return Lt(s===-1,"orphan",{index:s}),Lt(ss(JSON.stringify(e))<=gn,"tooLarge"),Hi(e)}function Iu(n,e=!1){Lt(typeof n=="string","format"),Lt(ss(n)<=gn,"tooLarge");let t;try{t=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("badJSON")}return e?Vf(t,!0):rs(t)}async function Hf(n){Lt(n.size<=gn,"tooLarge");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(await n.arrayBuffer())}catch{throw new Error("badJSON")}return Iu(e)}function Gf(n,e){let t=new Set(n.map(s=>s.id)),i=1;for(;t.has(e+i);)i++;return e+i}function Sc(n){Lt(n.nodes.length<qt.nodes,"format");let e={id:Gf(n.nodes,"n"),fx:"quiet",text:{},choices:[]};return n.nodes.push(e),e}function Wf(n){let e={version:1,base:n,title:{},nodes:[]};return e.start=Sc(e).id,e}function Xf(n){Lt(n.choices.length<qt.branches,"badChoices");let e={id:Gf(n.choices,"c"),to:"",words:{}};return n.choices.push(e),e}function qf(n,e){Lt(n.nodes.length>1&&n.nodes[e],"format");let[t]=n.nodes.splice(e,1);n.start===t.id&&(n.start=n.nodes[0].id);for(let i of n.nodes)for(let s of i.choices)s.to===t.id&&(s.to="")}function Yf(n,e,t){t.trim()?n[e]=t:delete n[e]}function qs(n,e){return!Object.hasOwn(n,e)||!n[e].trim()}function Zf(n,e){let t=Number(qs(n.title,e));for(let i of n.nodes){t+=Number(qs(i.text,e));for(let s of i.choices)t+=Number(qs(s.words,e))}return t}var ei="zh-Hans",Jf=`标题：值班室来电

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
效果：天亮`,Pu=Object.fromEntries(hs.map(n=>[kn(ei,n),n])),Lu=n=>n.split(/[|｜、]/u).map(e=>e.trim()).join("|"),hn=(n,e)=>{throw Object.assign(new Error(e),{line:n})},$f=/^【([^【】]+)】$/,R4=/^(?:标题|剧名)\s*[:：]\s*(.*)$/,I4=/^效果\s*[:：]\s*(.*)$/,P4=/^(?:[>＞]|指令\s*[:：])\s*(.*?)\s*(?:→|->|=>|⇒)\s*(.*)$/;function Du(n){(typeof n!="string"||ss(n)>gn)&&hn(1,"文本超过 512 KiB。");let e=n.replace(/^\uFEFF/,"").split(/\r\n?|\n/),t=new Map,i=[],s,r;for(let a=0;a<e.length;a++){let l=a+1,c=e[a].trim();if(!c){r&&r.body.push("");continue}if(!s){s=c.match(R4)?.[1]?.trim(),(!s||s.length>qt.title)&&hn(l,"先写「标题：剧本名」，最多 96 个字。");continue}let u=c.match($f);if(u){let h=u[1].trim();(!h||t.has(h))&&hn(l,"段落名为空或重复。"),i.length>=qt.nodes&&hn(l,"一个剧本最多 500 段。"),r={number:l,label:h,id:"n"+(i.length+1),body:[],choices:[]},t.set(h,r.id),i.push(r)}else if(!r)hn(l,"用【段落名】开始第一段。");else if(u=c.match(I4)){r.fx&&hn(l,"每段只能设置一种效果。");let h=u[1].trim();Object.hasOwn(Pu,h)||hn(l,"找不到效果「"+h+"」，请按效果表填写。"),r.fx=Pu[h]}else if(u=c.match(P4)){let h=Lu(u[1]);(!h||h.length>qt.words||!u[2].trim())&&hn(l,"请补全指令与目标段落，指令最多 256 字。"),r.choices.length>=qt.branches&&hn(l,"每段最多 24 个分支。"),r.choices.push({line:l,words:h,link:u[2].trim().replace($f,"$1").trim()})}else/^(?:[>＞]|指令\s*[:：])/.test(c)?hn(l,"分支写成「> 开门、推门 → 走廊」。"):c.startsWith("【")&&!c.includes("】")?hn(l,"段落名缺少右括号「】」。"):r.body.push(e[a].replace(/^(\s*)\\(?=[>＞【\\]|效果[:：]|指令[:：])/,"$1"))}i.length||hn(1,"需要剧本标题和至少一个【段落名】。");let o=i.map(({number:a,id:l,body:c,fx:u,choices:h})=>{let d=c.join(`
`).trim();return(!d||d.length>qt.body)&&hn(a,"正文需要 1 至 1200 个字。"),{id:l,text:{[ei]:d},fx:u||"quiet",choices:h.map(({link:f,line:m,words:x},g)=>(t.has(f)||hn(m,"找不到目标段落【"+f+"】。"),{id:"c"+(g+1),words:{[ei]:x},to:t.get(f)}))}});try{return rs({version:1,base:ei,start:o[0].id,title:{[ei]:s},nodes:o})}catch(a){let l=i[a.index],c=l?.choices[a.edge]?.line||l?.number||1;hn(c,{orphan:"从开头到不了这段，请补一个指向这里的分支。",duplicate:"这条指令已用于另一个分支。",emptyAlias:"分隔符之间需要有效指令。",tooLarge:"生成的剧本超过 512 KiB。"}[a.message]||"请检查正文和指令。")}}var Kf="magius.nightdesk.sketch.v1";function jf({importBook:n,play:e}){let t=document.createElement("dialog");t.className="sketch",t.lang=ei,t.setAttribute("aria-label","中文速写"),t.innerHTML='<div class="cap"><strong>中文速写</strong><button class="close">关闭</button></div><div class="stack"><p>用【段落名】分场，第一段是开头。用「&gt; 指令、别名 → 目标段落」连接；没有分支就是结局。</p><details><summary>可用效果</summary><p></p></details><textarea data-sketch="text" spellcheck="false" aria-label="速写正文"></textarea><output role="status"></output><div class="sketch-actions"><button data-sketch="check">检查</button><button data-sketch="download">下载 TXT</button><button data-sketch="import">转入编辑器</button><button data-sketch="play" class="primary">▶ 直接试玩</button></div></div>';let i=t.querySelector("textarea"),s=t.querySelector("output");t.querySelector("details p").textContent=Object.keys(Pu).join("、")+"。例如「效果：台灯闪烁」。",i.value=Jf;try{i.value=localStorage.getItem(Kf)??Jf}catch{}s.textContent="试玩不会覆盖编辑器草稿。",i.oninput=()=>{try{if(ss(i.value)>gn)throw Error();localStorage.setItem(Kf,i.value),s.textContent="速写已单独保存在本机。"}catch{s.textContent="速写尚未保存，请下载 TXT 备份。"}},t.querySelector(".close").onclick=()=>t.close(),t.onclose=()=>t.remove();for(let r of t.querySelectorAll("[data-sketch]:is(button)"))r.onclick=()=>{if(r.dataset.sketch==="download"){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([i.value],{type:"text/plain;charset=utf-8"})),a.download="夜班书桌-中文速写.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3);return}let o;try{o=Du(i.value)}catch(a){s.textContent="第 "+(a.line||1)+" 行："+a.message;let l=i.value.split(`
`),c=(a.line||1)-1,u=l.slice(0,c).reduce((h,d)=>h+d.length+1,0);i.focus(),i.setSelectionRange(u,u+(l[c]?.length||0)),i.scrollTop=Math.max(0,(c-3)*parseFloat(getComputedStyle(i).lineHeight));return}r.dataset.sketch==="import"?n(o)&&t.close():r.dataset.sketch==="play"?(t.close(),e(o)):s.textContent="检查通过 · "+o.nodes.length+" 段 · "+o.nodes.filter(a=>!a.choices.length).length+" 个结局"};document.body.append(t),t.showModal(),i.focus(),i.setSelectionRange(0,0)}var Qf={optional:["翻译选项","翻訳オプション","Translations"],original:["原文语言","原文の言語","Original language"],writing:["编写语言","執筆言語","Writing in"],missing:["缺译","未訳","Missing"],required:["待填写","未入力","Required"],check:["检查剧本","脚本を確認","Check story"],valid:["检查通过，可以放映。","確認完了。上映できます。","Ready to play."],fresh:["编辑时自动保存到本机","編集時にこの端末に自動保存","Edits autosave on this device"],saved:["草稿已存至本机","この端末に保存済み","Draft saved on this device"],unsaved:["本机保存失败，请下载备份","保存できませんでした。ファイルを保存してください","Not saved locally. Download a backup."],damaged:["本机草稿损坏，已打开范例。","草稿を読めないため、サンプルを開きました。","Unreadable local draft. Showing the example."],imported:["已导入编辑器。放映中的剧本未改变。","読み込み完了。上映中の作品は変わりません。","Imported into the editor. Your game is unchanged."],preview:["预览效果","効果を試す","Preview"],choose:["选择目标…","移動先を選択…","Choose a passage…"],open:["打开目标段落","移動先を編集","Edit destination"],branch:["分支","選択肢","Branch"],ending:["没有分支时，故事在这里结束。","選択肢がなければここで物語が終わります。","The story ends here unless you add a branch."],deleteNode:["删除这个段落？指向它的分支需要重新选择目标。","この場面を削除しますか？この場面への移動先を選び直す必要があります。","Remove this passage? Any links to it will need a new destination."],deleteBranch:["删除这个分支和所有译文？","この選択肢と翻訳を削除しますか？","Remove this branch and its translations?"],tooLarge:["剧本超过 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Story exceeds 512 KiB (UTF-8)."],overLimit:["超出上限，最新更改尚未保存","容量超過のため変更は未保存です","Over the limit. Latest changes are not saved."],format:["需要第 1 版剧本 JSON，含 1–500 个段落。","形式はバージョン 1 の JSON、場面数は 1～500 です。","Expected a version 1 story JSON with 1–500 passages."],badJSON:["请选择有效的 UTF-8 JSON 文件。","UTF-8 の JSON ファイルを選んでください。","Choose a valid UTF-8 JSON file."],badId:["标识重复或格式不正确。","ID が重複しているか形式が違います。","Invalid or duplicate ID."],badText:["请检查语言代码、文本长度和空白译文。","言語コード・文字数・空白の翻訳を確認してください。","Check language codes, length and blank translations."],badStart:["请选择有效的开头段落。","冒頭の場面を選んでください。","Select an existing start passage."],badChoices:["每段最多 24 个分支。","選択肢は各場面 24 個までです。","Expected a list of up to 24 branches."],badTarget:["请重新选择跳转目标。","移動先を選び直してください。","Choose an existing destination."],badEffect:["未知的场景效果。","未対応の効果です。","Unknown scene effect."],missingBase:["请填写原文。","原文を入力してください。","Enter the original text."],duplicate:["指令与另一分支冲突","他の選択肢とコマンドが重複しています","Command already used in"],emptyAlias:["分隔符之间需要有效指令。","区切りごとにコマンドを入力してください。","Enter a command on each side of |."],orphan:["此段与开头尚未连通，请添加指向此处的分支。","冒頭から到達できません。ここへ移動する選択肢を追加してください。","Unreachable from the start. Add a branch leading here."]},xi=n=>String(n+1).padStart(2,"0"),wc=n=>Vn[n]||n;function rt(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i!=null&&(s.textContent=i),n.append(s),s}var yi=(n,e)=>rt(n,"div","ed-row "+e);function ep({container:n,getLocale:e,initial:t,onPlay:i,onShare:s,onEffect:r,onStatus:o,onCueBook:a}){let l=()=>aa(e()),c=N=>Qf[N]?.[{"zh-Hans":0,ja:1,en:2}[l()]]??kn(l(),N),u=rs(t),h=rs(u),d="fresh",f=null;try{let N=localStorage.getItem(Ru);if(N!=null)try{h=Iu(N,!0),d="saved"}catch{f=new Error("damaged")}}catch{d="unsaved"}let m=h.nodes.findIndex(N=>N.id===h.start),x=Object.hasOwn(h.title,l())?l():h.base,g=h.base!==ei||x!==h.base,p=ss(JSON.stringify(h)),b,_,v,E,C,T,I,w,S=!1,L=()=>h.nodes[m],z=N=>xi(N)+" · "+h.nodes[N].id,q=()=>structuredClone(h);n.classList.add("editor");function U(N,B,k,J=c(B),ce=""){let ae=rt(N,"button",ce,J);return ae.type="button",ae.dataset.edit=B,ae.addEventListener("click",k),ae}function Z(N,B,k){return N.dataset.edit=B,k!=null&&(N.dataset.edge=String(k)),w.set(B+(k??""),N),N}function V(N,B,k,J,ce,ae){let le=rt(N,"label","ed-field ed-"+B);rt(le,"span","ed-label",c(B));let Ae=Z(rt(le,"select"),B,ae);for(let[Ne,R]of k)rt(Ae,"option","",R).value=Ne;return Ae.value=J,Ae.addEventListener("change",()=>ce(Ae.value)),Ae}function H(N,B,k,J){let ce=rt(N,"label","ed-field ed-"+B),ae=rt(ce,"span","ed-label");rt(ae,"span","",c(B));let le=rt(ae,"small","ed-marker"),Ae=Z(rt(ce,B==="body"?"textarea":"input"),B,J);Ae.lang=x,Ae.maxLength=qt[B],Ae.value=k[x]||"",Ae.autocomplete="off",B==="body"&&(Ae.rows=6);let Ne=x===h.base?"":k[h.base];Ae.placeholder=Ne||c("required"),T.push(()=>{let R=qs(k,x);le.textContent=R?Ne?c("missing")+" → "+wc(h.base):c("required"):B==="body"?Ae.value.length+" / "+qt[B]:"",le.classList.toggle("ed-needed",R)}),Ae.addEventListener("input",()=>{Yf(k,x,B==="words"&&/^zh/i.test(x)?Lu(Ae.value):Ae.value),P()})}function Y(){v.textContent=c(p>gn?"overLimit":d)+" · "+Math.ceil(p/1024)+" / 512 KiB",v.classList.toggle("ed-warning",d==="unsaved"||p>gn);for(let[B,k]of I){let J=Zf(h,B);k.textContent=J?c(B===h.base?"required":"missing")+" "+J:"✓"}for(let B of T)B();let N=me(L());C.textContent=N;for(let B of w.values()){if(!["first","to"].includes(B.dataset.edit))continue;let k=B.children[m+(B.dataset.edit==="to"?1:0)];k&&(k.textContent=xi(m)+" · "+N.slice(0,20))}C.classList.toggle("ed-fallback",qs(L().text,x))}function P(N=!1){f=null;let B=JSON.stringify(h);if(p=ss(B),d="unsaved",p<=gn)try{localStorage.setItem(Ru,B),d="saved"}catch{}if(N)M();else{_.hidden=!0;for(let k of w.values())k.removeAttribute("aria-invalid");Y()}}function K(N,B=!1){_.hidden=!1,_.classList.toggle("ed-warning",B),_.textContent=N,o?.(N)}function oe(N){let{index:B,edge:k,field:J,lang:ce,other:ae}=N,le=[B!=null&&c("node")+" "+xi(B),k!=null&&c("branch")+" "+xi(k),J&&c(J),ce&&wc(ce)].filter(Boolean),Ae=c(Object.hasOwn(Qf,N.message)?N.message:"invalid");return[...le,Ae+(ae!=null?" · "+c("branch")+" "+xi(ae):"")].join(" / ")}function xe(N,B){let k=w.get(N+(B??""));return k?.focus(),k}function W(N){let B;try{B=rs(h)}catch(k){k.index!=null&&(m=k.index),k.lang&&(x=k.lang),x!==h.base&&(g=!0),f=k,M(),xe(k.field||"body",k.edge)?.setAttribute("aria-invalid","true"),K(oe(k),!0);return}f=null,_.hidden=!0,N(B)}function pe(N,B=N.base){return window.confirm(c("confirm"))?(h=N,m=h.nodes.findIndex(k=>k.id===h.start),x=B,g=h.base!==ei||x!==h.base,E&&(E.scrollTop=0),P(!0),xe("title"),!0):!1}async function fe(N){let B=N.currentTarget,k=B.files[0];if(B.value="",!!k)try{let J;if(/\.txt$/i.test(k.name)){if(k.size>gn)throw Error("tooLarge");J=Du(new TextDecoder("utf-8",{fatal:!0}).decode(await k.arrayBuffer()))}else J=await Hf(k);!S&&pe(J)&&K(c("imported"))}catch(J){S||K(c("import")+" / "+(J.line?"第 "+J.line+" 行："+J.message:oe(J)),!0)}}function X(N){let B=new Blob([JSON.stringify(N)],{type:"application/json;charset=utf-8"}),k=rt(n,"a");k.download="nightdesk-story.json",k.href=URL.createObjectURL(B);try{k.click()}finally{k.remove(),setTimeout(()=>URL.revokeObjectURL(k.href),1e3)}}function ee(){let N=yi(n,"ed-bar");rt(N,"h2","",c("edit")),v=rt(N,"span","ed-save"),v.dataset.edit="save";let B=yi(n,"ed-tools"),k=yi(B,"ed-files");U(k,"new",()=>pe(Wf(g?x:ei))),l()===ei&&U(k,"sketch",()=>jf({play:i,importBook:ce=>pe(ce)}),"中文速写","ed-sketch"),a&&U(k,"gmBook",a),U(k,"sample",()=>pe(rs(u))),U(k,"import",()=>b.click()),b=rt(k,"input"),b.dataset.edit="file",b.type="file",b.accept=".json,.txt,application/json,text/plain",b.hidden=!0,b.addEventListener("change",fe),U(k,"export",()=>W(X));let J=yi(B,"ed-actions");U(J,"check",()=>W(()=>K(c("valid")))),U(J,"copy",()=>W(async ce=>{try{await s(ce)}catch{S||K(c("copyFail"),!0)}})),U(J,"load",()=>W(i),"▶ "+c("load"),"ed-primary"),_=rt(n,"div","ed-notice"),_.dataset.edit="notice",_.setAttribute("role","status"),_.hidden=!f,f&&(_.classList.add("ed-warning"),_.textContent=oe(f))}function ue(N){let B=rt(n,"div","ed-meta ed-primary-meta");if(H(B,"title",h.title),V(B,"first",N,h.start,le=>{h.start=le,P(!0)}),U(B,"optional",()=>{g=!g,g||(x=h.base),M()},c("optional")+(g?"  −":"  +")).setAttribute("aria-expanded",String(g)),!g)return;let J=yi(n,"ed-languages"),ce=[...new Set([...Object.keys(Vn),h.base,x])];rt(J,"span","ed-caption",c("writing"));for(let le of ce){let Ae=U(J,"lang",()=>{x=le,M()},wc(le));Ae.dataset.lang=le,Ae.setAttribute("aria-pressed",String(le===x)),I.set(le,rt(Ae,"small"))}rt(J,"span","ed-hint",c("fallback"));let ae=V(J,"original",ce.map(le=>[le,wc(le)]),h.base,le=>{h.base=le,P(!0)});ae.dataset.edit="base"}function me(N){return la(N.text,x,h.base).trim().split(`
`)[0]||c("required")}function ye(N,B=!1){m=N,M(),B&&xe("body")}function Ie(N){let B=rt(N,"aside","ed-side"),k=yi(B,"ed-side-top");rt(k,"strong","",c("node")+" · "+h.nodes.length),U(k,"add",()=>{Sc(h),m=h.nodes.length-1,P(!0),xe("body")},"+ "+c("add")).disabled=h.nodes.length>=qt.nodes;let J=E?.scrollTop||0;E=rt(B,"div","ed-rail");let ce;h.nodes.forEach((ae,le)=>{let Ae=U(E,"node",()=>ye(le),"","ed-page");Ae.dataset.index=String(le),Ae.title=z(le),rt(Ae,"b","",xi(le));let Ne=rt(Ae,"span",qs(ae.text,x)?"ed-fallback":"",me(ae));ae.id===h.start?rt(Ae,"small","",c("first")):ae.choices.length||rt(Ae,"small","",c("end")),le===m&&(Ae.setAttribute("aria-current","true"),ce=Ae,C=Ne)}),E.scrollTop=J,ce.offsetTop<E.scrollTop&&(E.scrollTop=ce.offsetTop),ce.offsetTop+ce.offsetHeight>E.scrollTop+E.clientHeight&&(E.scrollTop=ce.offsetTop+ce.offsetHeight-E.clientHeight)}function Ge(N,B){let k=rt(N,"section","ed-sheet"),J=L(),ce=yi(k,"ed-sheet-top");rt(ce,"h3","",c("node")+" "+z(m)),U(ce,"removeNode",()=>{window.confirm(c("deleteNode"))&&(qf(h,m),m=Math.min(m,h.nodes.length-1),P(!0))},c("remove")+" · "+c("node"),"ed-remove").disabled=h.nodes.length<=1,H(k,"body",J.text);let ae=yi(k,"ed-effects");V(ae,"fx",hs.map(Ne=>[Ne,c(Ne)]),J.fx,Ne=>{J.fx=Ne,P()}),U(ae,"preview",()=>r(J.fx));let le=yi(k,"ed-branch-top");rt(le,"strong","",c("branch")+" · "+J.choices.length),U(le,"link",()=>{Xf(J),P(!0),xe("words",J.choices.length-1)},"+ "+c("link")).disabled=J.choices.length>=qt.branches,J.choices.length||rt(k,"p","ed-hint",c("ending"));let Ae=[["",c("choose")],...B];h.nodes.length<qt.nodes&&Ae.push(["+","+ "+c("add")]),J.choices.forEach((Ne,R)=>{let y=rt(k,"div","ed-branch");rt(y,"b","ed-ordinal",xi(R)),H(y,"words",Ne.words,R),V(y,"to",Ae,Ne.to,te=>{Ne.to=te==="+"?Sc(h).id:te,P(!0)},R);let D=yi(y,"ed-branch-tools"),F=U(D,"open",()=>ye(h.nodes.findIndex(te=>te.id===Ne.to),!0),"↗");F.title=c("open"),F.setAttribute("aria-label",c("open")+" · "+xi(R)),F.disabled=!Ne.to;let ne=U(D,"removeBranch",()=>{Object.keys(Ne.words).length&&!window.confirm(c("deleteBranch"))||(J.choices.splice(R,1),P(!0))},"×","ed-remove");ne.title=c("remove")+" · "+c("branch"),ne.setAttribute("aria-label",ne.title+" "+xi(R))})}function M(){if(S)return;let N=h.nodes.map((k,J)=>[k.id,xi(J)+" · "+(me(k).slice(0,20)||k.id)]);w=new Map,T=[],I=new Map,n.replaceChildren(),ee(),ue(N);let B=rt(n,"div","ed-work");Ie(B),Ge(B,N),Y()}return M(),{render:M,snapshot:q,destroy(){S=!0,n.replaceChildren()}}}async function tp(){if(!(!globalThis.isSecureContext||!globalThis.navigator?.serviceWorker))try{return await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})}catch(n){console.warn("NIGHTDESK offline installation unavailable:",n)}}var L4={inspect:["信封的封口还粘着。邮戳被雨水洇开了。","封は閉じたまま。消印は雨ににじんでいる。","The seal is intact. Rain has blurred the postmark."],look:["这里没有你要找的东西。","探しものはここにはない。","You see nothing like that here."],what:["你想查看什么？","何を調べる？","What do you want to examine?"],use:["这东西在这里派不上用场。","ここでは使えそうにない。","You can’t use that here."],move:["那边没有路。","そちらへは行けない。","There is no way through."],take:["那不是你能拿走的东西。","それは持って行けない。","You can’t take that."],wait:["什么也没发生。","何も起こらなかった。","Nothing happens."],reject:["我不明白你想做什么。","どうしたいのか分からない。","I don’t understand that command."],suggest:["你是想说","もしかして","Did you mean"]},D4=n=>n==="ja"?1:n==="en"?2:0;function np(n,e){return e&&/^(?:(?:查看|看一看|检查|看看|观察|细看|察看|端详|看)(?:这封|那封|这|那)?(?:书信|信封|来信|信件|信)|(?:inspect|examine|lookat)(?:the)?(?:envelope|letter)|(?:手紙|封筒)を(?:見る|調べる))$/u.test(zn(n))}function ip(n,e,t=!1,i=[]){let s=zn(n),r=D4(e),o=t?"inspect":i.length?"suggest":/^(?:看|查看|检查|观察|look|inspect|調べる)$/.test(s)?"what":/^(?:看|查|找|观察|检查|寻找|瞧|look|inspect|search|examine)|を見る$/.test(s)?"look":/^(?:使用|用|拿.+去|use)|を使う$/.test(s)?"use":/^(?:去|走|进|向|go|walk)|へ行く$/.test(s)?"move":/^(?:拿|捡|拾|take|get)|を取る$/.test(s)?"take":/^(?:等|等待|等一下|wait|待つ)$/.test(s)?"wait":"reject",a=L4[o][r];if(o==="suggest"){let c=i.slice(0,2).join(" / ");a+=r===2?" "+c+"?":"「"+c+"」？"}let l=Array.from(n.trim());return{echo:l.length>25?l.slice(0,24).join("")+"…":l.join(""),body:a}}var ki=(n,e,t)=>({"zh-Hans":n,ja:e,en:t}),Oi=(n,e,...t)=>({id:n,to:e,words:ki(...t)}),Ys=(n,e,t,...i)=>({id:n,fx:e,text:t,choices:i}),Tc={version:1,base:"zh-Hans",start:"desk",title:ki("退信处 · 03:17","還付郵便係・03:17","Dead Letters · 03:17"),nodes:[Ys("desk","quiet",ki(`凌晨三点十七分，旧邮局的传送带自己转了起来。

一封湿透的信滑到你面前。收件人一栏，是你小时候的笔迹。`,`午前3時17分。古い郵便局のベルトコンベアがひとりでに動き出した。

ずぶ濡れの封筒が一通、目の前に滑ってくる。宛名は子供の頃の君の字だ。`,`At 03:17 the sorting belt starts by itself.

A soaked envelope slides to a stop. The address is in your childhood handwriting.`),Oi("open","letter","拆信|打开信封|读信|打开信|读书信|阅读书信|打开书信","手紙を開ける|封を切る|てがみをあける|読む","open letter|read letter|open envelope|open"),Oi("stamp","stamp","查看邮戳|看邮戳|检查邮戳","消印を見る|けしいんをみる|消印を調べる","inspect stamp|check postmark|look at stamp")),Ys("stamp","knock",ki(`邮戳是明天。寄件地址写着：分拣台下面。

木板底下，有人轻轻敲了两下。`,`消印は明日。差出人の住所は「仕分け台の下」。

板の向こうから、コツ、コツ、と音がした。`,`Postmarked tomorrow. Return address: UNDER THE SORTING DESK.

Two small knocks come from below.`),Oi("reply","under","敲两下|敲桌子|回应","二回たたく|二度たたく|たたく|ノックする","knock twice|knock|answer"),Oi("open","letter","拆信|读信|打开信封|读书信|阅读书信|打开书信","封を切る|手紙を開ける|読む","open letter|read letter|open")),Ys("letter","signal",ki(`里面只有一张取件单，字迹一点点浮出来：
「如果电话响了，别告诉我你的名字。」

值班室的电话响了。`,`中には引換証が一枚。文字が浮かび上がる。
「電話が鳴っても、ぼくに名前を教えないで」

宿直室の電話が鳴った。`,`One collection slip. Ink rises to the surface:
“If the phone rings, don’t tell me your name.”

The night porter’s phone rings.`),Oi("answer","phone","接电话|接听|拿起听筒","電話に出る|でんわにでる|受話器を取る","answer phone|pick up|answer"),Oi("ignore","dawn","等到天亮|等待|不接","朝まで待つ|待つ|まつ","wait until dawn|ignore|wait")),Ys("under","lamp",ki("一只小手从抽屉缝里伸出来，掌心是颗褪色的糖。你想起第一次值夜班时，爸爸带你来过这里。","引き出しの隙間から小さな手が伸びてきた。手のひらに色あせた飴。そういえば父の初めての宿直の日、ここに連れてきてもらった。","A tiny palm offers a faded sweet through the drawer. You remember being here on Dad’s first night shift."),Oi("give","dawn","递信|把信给他|交出信","手紙を渡す|渡す|わたす","give letter|deliver|hand over letter")),Ys("phone","phone",ki(`「喂？你是来接我的吗？」

你认得自己的声音。`,`「もしもし、迎えに来てくれたの？」

その声は、君自身のものだった。`,`“Have you come to take me home?”

You recognise your own voice.`),Oi("silence","dawn","保持沉默|沉默|不说话","黙る|だまる|黙っている","stay silent|say nothing|silence"),Oi("name","loop","说出名字|报上姓名|回答","名乗る|なのる|名前を言う","say my name|give name|speak")),Ys("loop","blackout",ki(`听筒里传来盖章声。你低头看手背：
「查无此人，退回原处。」`,`受話器の向こうで判を押す音。手の甲に赤い文字がある。
「宛所に尋ねあたらず」`,`A stamp comes down. A red imprint blooms on the back of your hand.
“ADDRESS UNKNOWN. RETURN TO SENDER.”`)),Ys("dawn","dawn",ki("天亮时，邮袋空了。大门外一大一小两串脚印，走向了回家的路。","夜が明けた。郵袋は空っぽだ。門の外に大小二つの足跡が並び、家へと続いていた。","At dawn the mailbag is empty. Two sets of footprints, one large and one small, lead home."))]};var Q=n=>document.getElementById(n),jo={tv:"#6e4933",desktop:"#ded8c4",portable:"#cdc8b8"},ti=!1,Ue={flatStyle:"aged",trackingBand:!0,weather:"clear",tvBoard:"cassette",pcBoard:"F",...sh,sky:"night",size:60,font:"pixel",phosphor:"amber",rate:"normal",device:"tv",lamp:"task",keyboard:"cassette",theme:"green",lit:!0,zoom:!1,color:"#6e4933",day:!1,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1},ni="zh-Hans",dn=ni,Et=structuredClone(Tc),Bu=!1,ap="magius.nightdesk.settings.v1";try{let n=JSON.parse(localStorage.getItem(ap));if(n){for(let e in Ue)e!=="zoom"&&typeof n[e]==typeof Ue[e]&&(Ue[e]=n[e]);n.flatStyle!=="aged"&&(Ue.flatStyle="classicDesk"),n.keyboard&&!n.tvBoard&&["F","M"].includes(n.keyboard)&&(Ue.tvBoard=Ue.pcBoard=n.keyboard),!n.sky&&n.day&&(Ue.sky="noon"),n.phosphor||(Ue.phosphor=Ue.theme),Object.hasOwn(Vn,n.lang)&&(ni=n.lang),Object.hasOwn(Vn,n.storyLang)&&(dn=n.storyLang)}}catch{}for(let[n,e]of Object.entries(Vi))n!=="color"&&e.choices&&!e.choices.includes(Ue[n])&&(Ue[n]=e.choices[0]);Object.hasOwn(jo,Ue.device)||(Ue.device="tv");["clear","rain","storm"].includes(Ue.weather)||(Ue.weather="clear");["F","M","cassette"].includes(Ue.tvBoard)||(Ue.tvBoard="cassette");["F","M"].includes(Ue.pcBoard)||(Ue.pcBoard="F");var Nu=()=>Ue.device==="tv"?"tvBoard":"pcBoard";Ue.keyboard=Ue[Nu()];Ue.device!=="tv"&&Ue.color===jo.tv&&(Ue.color=jo[Ue.device]);ii.includes(Ue.sky)||(Ue.sky="night");Ue.day=us(Ue.sky);if(location.hash.startsWith("#s="))try{if(location.hash.length>6e4)throw Error();Et=Hi(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("s"))),!Et.title[dn]&&Et.base==="zh-Hans"&&(dn=Et.base)}catch{Bu=!0}var Ac=!location.hash.startsWith("#s=")||Bu,Ko=()=>Ac&&!dt?.active(),lp=()=>Qe("lobbyText"),Cc=()=>{try{localStorage.setItem(ap,JSON.stringify({...Ue,zoom:void 0,lang:ni,storyLang:dn}))}catch{}},Zs="",Fu,yn=null,Vr="",xn=null,na,sp=!1,Uu="",Ec=!1,Yt={node:Et.start,turn:0},Zt=0,Bi=1,rp,at,zu,dt,Qe=n=>kn(ni,n),Qo=n=>la(n,dn,Et.base),Rc=rh(Ue,Cc,()=>{at?.update(),Bt()},Qe);Q("crt").onclick=()=>{_i.clear(),Rc.open()};var Dt=Qd();function cp(){Dt.unlock(),Dt.mute(Ue.mute),Dt.rain(at?.currentWeather()||Ue.weather)}document.addEventListener("pointerdown",cp,{capture:!0});document.addEventListener("keydown",cp,{capture:!0});function vi(n,e=3800){if(document.body.classList.contains("cinema")){Zs=n,clearTimeout(Fu),Fu=setTimeout(()=>{Zs="",Bt()},e),Bt();return}let t=Q("message");clearTimeout(rp),(document.querySelector("dialog[open]")||document.body).append(t),t.textContent=n,t.hidden=!n,rp=setTimeout(()=>{t.hidden=!0},e)}var up=(n,e,t,i)=>{n.replaceChildren(...e.map(([s,r])=>new Option(r,s))),n.value=t,n.onchange=()=>i(n.value)};function os(){document.documentElement.lang=ni,document.documentElement.dataset.theme=Ue.theme;for(let n of document.querySelectorAll("[data-t]"))n.textContent=Qe(n.dataset.t);Q("locale").setAttribute("aria-label",Qe("ui")),up(Q("locale"),Object.entries(Vn),ni,n=>{ni=n,Cc(),os(),Ic(),zu.render(),Q("seat").textContent=dt.render(),as()}),Q("command").placeholder=Qe("input"),Q("command").setAttribute("aria-label",Qe("input")),Q("command").lang=dn,Q("tour").textContent=Qe(ti?"goDesk":"tour"),Q("tour").setAttribute("aria-pressed",String(ti)),Q("tourStrip").hidden=!ti,Q("room").classList.toggle("touring",ti),Q("zoom").textContent=Qe(Ue.zoom?"wide":"focus"),Q("room").classList.toggle("zoom",Ue.zoom&&!ti),Q("immersion").title=Qe("cinemaHelp"),Q("fullscreen").title=Qe("cinemaHelp"),Q("immersion").textContent=Qe(document.body.classList.contains("cinema")?"exitCinema":"cinema"),Q("zoom").setAttribute("aria-pressed",String(Ue.zoom)),Rc.render(),Q("transcript").setAttribute("aria-pressed",String(!Q("text").hidden))}function U4(){Wr(!1),_i.clear(),document.querySelectorAll("#settings label,#settings .frameset").forEach(e=>e.remove());function n(e,t,i,s=t){let r=document.createElement("label");r.textContent=Qe(s);let o=document.createElement(i?"select":"input");o.id="opt-"+t;function a(l){if(t==="device"){Ue.color===jo[Ue.device]&&(Ue.color=jo[l]),Ue.device=l,Ue.keyboard=Ue[Nu()],Q("opt-color").value=Ue.color;let c=Q("opt-keyboard");l==="tv"&&!c.querySelector("[value=cassette]")?c.add(new Option(Qe("cassette"),"cassette"),0):l!=="tv"&&c.querySelector("[value=cassette]")?.remove(),c.value=Ue.keyboard}t==="keyboard"&&(Ue[Nu()]=l),t==="weather"&&Dt.rain(l),t==="book"?(yn=null,dn=l,Zt=0,Ic()):Ue[t]=t==="size"?Number(l):l,t==="sky"&&(Ue.day=us(l)),t==="theme"&&(Ue.phosphor=l),(t==="size"||t==="font")&&(Zt=0),t==="theme"&&(Q("opt-phosphor").value=l),t==="mute"&&Dt.mute(l),t==="lit"&&Dt.fx(l?"lampOn":"lampOff"),os(),Cc(),at?.update(),as()}i?up(o,i.map(l=>[l,Vn[l]||{M:"IBM Model M · 101",F:"IBM Model F · 83"}[l]||Qe(l)]),t==="book"?dn:Ue[t],a):t==="color"?(o.type="color",o.value=Ue.color,o.onchange=()=>a(o.value)):(o.type="checkbox",o.checked=Ue[t],o.onchange=()=>a(o.checked)),r.append(o),Q(e).append(r)}n("look","book",Object.keys(Vn)),n("look","theme",["green","amber","paper"],"appearance"),n("look","font",Dc),n("look","size",Uc.map(String)),n("look","phosphor",Object.keys(bi)),n("look","rate",["instant","fast","normal","slow"]),n("look","steady"),n("look","mute"),n("rig","flatStyle",["aged","classicDesk"]),n("rig","sky",ii),n("rig","weather",["clear","rain","storm"]),n("rig","device",["tv","desktop","portable"]),n("rig","color"),n("rig","lamp",["banker","task"],"deskLamp"),n("rig","lit",null,"switch"),n("rig","keyboard",Ue.device==="tv"?["cassette","F","M"]:["F","M"]);for(let e of[0,1,2]){let t=document.createElement("div"),i=document.createElement("input"),s=document.createElement("button"),r=document.createElement("button");t.className="frameset",i.type="file",i.accept="image/png,image/webp,image/jpeg",i.hidden=!0,s.textContent=Qe(["leftPhoto","rightPhoto","cupPhoto"][e]),r.textContent=Qe("resetArt");async function o(a){s.disabled=r.disabled=!0,t.querySelector(".thumbnail").disabled=!0;try{await at.setPhoto(e,a),vi(Qe("ready"))}catch{vi(Qe("photoError"))}finally{i.value="",s.disabled=r.disabled=!1,t.querySelector(".thumbnail").disabled=!1}}if(i.onchange=()=>{i.files[0]&&o(i.files[0])},s.onclick=()=>i.click(),r.onclick=()=>o(null),at){let a=at.photos[e];a.setAttribute("aria-label",Qe(["leftPhoto","rightPhoto","cupPhoto"][e]));let l=document.createElement("button");l.className="thumbnail",l.type="button",l.append(a),l.title=s.textContent,l.onclick=()=>s.click(),t.append(l)}t.append(s,i,r),Q("frames").append(t)}Q("frames").hidden=!at,Q("settings").showModal(),Q("viewer").hidden||(Ue.zoom&&Q("zoom").click(),document.body.classList.add("rig-open")),Q("settings").scrollTop=0}function Ou(){yn&&(yn=null,Q("answer").textContent="",Gr(),Bt())}function Gr(){let n=xn?xn.text:Ko()?lp():Qo(Jt(Et,Yt.node).text)+(yn?`

> `+yn.echo+`
`+yn.body:"");for(let e of["text","reading"]){let t=Q(e);t.textContent=n,t.lang=dn,t.scrollTop=yn?t.scrollHeight:0}}function Bt(){let n=Jt(Et,Yt.node),e=Q("matches").hidden?"":[...Q("matches").querySelectorAll("button")].map(s=>s.textContent).join(" / "),t=dt?.table(),i=dt?.sheet().guest;if(Bi=at?.paint({reply:xn?null:yn,tips:e,title:xn?.author||(Ko()?Qe("roomTitle"):Qo(Et.title)),text:xn?.text||(Ko()?lp():Qo(n.text)),command:Q("command").value,live:!!xn,follow:Ec,info:xn?.author?.startsWith("试演 / ")?"本机试演 · 未广播":Ko()?Qe("standby"):t?i?dt.canPlay()?"轮到你 · 自由输入行动":"等待其他玩家":"GM · 点 GM 台发送旁白":Zs||e||(n.choices.length?dt?.canPlay()===!1?Qe("remote"):Qe("ready"):Qe("end")),node:Yt.node,turn:Yt.turn,lang:dn,boot:Qe("boot"),phosphor:Ue.phosphor,size:Ue.size,font:Ue.font,rate:{instant:0,fast:12,normal:25,slow:54}[Ue.rate]??25,page:Zt})||1,Ec&&(Zt=Bi-1),Zt>=Bi)return Zt=0,Bt();Q("page").hidden=Bi===1||!Q("text").hidden,Q("page").textContent=Qe("more")+" "+(Zt+1)+"/"+Bi}function as(){_i.clear();let n=Jt(Et,Yt.node),e=dt?.canPlay()!==!1;Gr();let t=dt?.table(),i=dt?.sheet(),s=Ko();Q("waiting").hidden=!s,Q("bar").hidden=s||!!(t&&i.host),Q("operate").hidden=!(t&&i.host),Q("hint").hidden=Q("restart").hidden=!!t,Q("name").textContent=s?Qe("roomTitle"):t?"夜间跑团":Qo(Et.title),Q("turn").textContent=s?"":Qe("turn")+" "+String((t?i.turn:Yt.turn)+1).padStart(2,"0"),Q("command").disabled=Q("hint").disabled=Q("submit").disabled=s||!n.choices.length||!e,t&&(Q("command").disabled=Q("submit").disabled=!e,Q("hint").disabled=!0,Q("hints").hidden=!0),Q("restart").disabled=!!dt?.active(),Q("command").placeholder=n.choices.length?Qe(e?"input":"remote"):Qe("end"),t&&(Q("command").placeholder=i.host?"通过 GM 台发送旁白":e?"自由描述你的行动，最多 140 字…":"等待其他玩家…"),Q("hints").replaceChildren();for(let r of n.choices){let o=document.createElement("button");o.textContent=Qo(r.words).split("|")[0],o.onclick=()=>{e&&(Q("command").value=o.textContent,Hu())},o.disabled=!e,Q("hints").append(o)}Q("seat").hidden=!dt?.active(),Bt()}function ea(n){["clear","rain","storm"].includes(n)&&(Ue.weather=n,Dt.rain(n)),ii.includes(n)&&(Ue.sky=n,Ue.day=us(n)),(n==="lampOff"||n==="lampOn")&&(Ue.lit=n==="lampOn"),at?.update(),at?.event(n),(!ii.includes(n)||n==="dawn")&&Dt.fx(n)}function Vu(n,e){yn=null,Vr="",Q("answer").textContent="",Zs="",Et=n,Yt=e,Zt=0,Q("command").value="",Q("hints").hidden=!0,as(),ea(Jt(Et,Yt.node).fx)}function Js(n){Wr(!1),_i.clear(),Hr(!1),Q("studio").hidden=n!=="edit",Q("viewer").hidden=n==="edit";for(let e of["play","edit"])Q(e).setAttribute("aria-pressed",String(e===n));Rc.render(),n==="play"&&(Ue.zoom=!1,os(),at?.update(),as())}function hp(n){if(dt?.active()){vi(Qe("locked"));return}!n.title[dn]&&n.base==="zh-Hans"&&(dn=n.base,os(),Ic()),Ac=!1,Js("play"),Vu(n,{node:n.start,turn:0})}function Hu(){if(Q("command").disabled||!Q("command").value.trim())return;if(dt.table()){let t=Q("command").value.trim();if(!Or(t)){vi("行动限 140 字。");return}dt.say(t);return}let n=js(Et,Yt.node,Q("command").value);if(!n){let t=Q("command"),i=Jt(Et,Yt.node);Vr=t.value.trim();let s=np(Vr,Yt.node==="desk"&&i.text["zh-Hans"]===Tc.nodes[0].text["zh-Hans"]&&Et.title["zh-Hans"]===Tc.title["zh-Hans"]);_i.clear();let r=!s&&_i.refresh(),o=r?[...Q("matches").querySelectorAll("button")].map(a=>a.textContent):[];yn=ip(Vr,dn,s,o),Q("matches").hidden=!0,r||(t.value=""),Q("hints").hidden=!0,Q("message").hidden=!0,Zs="",Q("answer").textContent=yn.body,at?.hit(),at?.finish(),Gr(),Bt(),t.focus({preventScroll:!0});return}let e={turn:Yt.turn,from:Yt.node,edge:n.id};dt.active()?(dt.submit(e)||vi(Qe("remote")),as()):Vu(Et,Qs(Et,Yt,e))}async function Ic(){let n=new Set([dn,ni].map(e=>e==="ja"?"MagiJP":"MagiCN"));try{await Promise.all([...n].map(e=>document.fonts.load("48px "+e)))}catch{}Bt()}Q("command").addEventListener("input",()=>{Zs="",Bt()});var ta=new Set;Q("command").addEventListener("keydown",n=>{if(!dt.table()&&n.key==="ArrowUp"&&Vr&&!n.target.value&&!n.isComposing&&n.keyCode!==229&&Gu()){n.preventDefault(),n.target.value=Vr,n.target.dispatchEvent(new Event("input"));return}n.repeat||n.ctrlKey||n.altKey||n.metaKey||!n.code||ta.has(n.code)||(!n.isComposing&&n.key==="Enter"&&!Q("command").value&&at?.finish(),at?.key(n.code,!0)&&(ta.add(n.code),Dt.key(Ue.keyboard,n.code,!0)))});document.addEventListener("keyup",n=>{ta.delete(n.code)&&(at?.key(n.code,!1),Dt.key(Ue.keyboard,n.code,!1))});function dp(){for(let n of ta)at?.key(n,!1);ta.clear()}Q("command").addEventListener("blur",dp);window.addEventListener("blur",dp);var Gu=oh(Q("command"),Hu),fp=new MutationObserver(Bt);fp.observe(Q("matches"),{childList:!0});var _i=ph({field:Q("command"),container:Q("matches"),ready:Gu,paint:Bt,caption:()=>Qe("suggest"),context:()=>({book:Et,node:Yt.node,turn:Yt.turn,locale:dn,enabled:!dt?.table()&&!Q("viewer").hidden&&Q("hints").hidden&&dt?.canPlay()!==!1&&!document.querySelector("dialog[open]")})});Q("submit").onclick=()=>{Gu()&&Hu()};Q("restart").onclick=()=>hp(Et);Q("hint").onclick=()=>{_i.clear(),Q("hints").hidden=!Q("hints").hidden};Q("page").onclick=()=>{Ou(),Zt=(Zt+1)%Bi,Bt()};Q("play").onclick=()=>{dt.active()||(Ac=!0,xn=null,yn=null,Zt=0,Q("command").value="",Q("hints").hidden=!0),Js("play")};Q("hostGroup").onclick=()=>{Q("gm").click()};Q("joinGroup").onclick=()=>{Q("connect").click()};Q("callGM").onclick=()=>{Q("gm").click()};Q("linkMore").onclick=()=>{Q("connect").click()};Q("edit").onclick=()=>Js("edit");Q("gear").onclick=U4;Q("settings").addEventListener("close",()=>document.body.classList.remove("rig-open"));Q("connect").onclick=()=>{if(_i.clear(),!dt.active()){let n=document.querySelector("[data-peer=table]");n.checked=!0}dt.render(),Q("session").showModal()};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();Q("transcript").onclick=()=>{Wr(!1),Q("text").hidden=!Q("text").hidden,os(),Bt()};function Hr(n){n&&(Q("room").querySelector("canvas")?.removeAttribute("title"),Q("message").hidden=!0,Q("text").hidden=!0,Q("hints").hidden=!0,_i.clear(),Q("transcript").setAttribute("aria-pressed","false")),document.body.classList.toggle("cinema",n),Q("immersion").setAttribute("aria-pressed",String(n)),Q("immersion").textContent=Qe(n?"exitCinema":"cinema"),Zs="",at&&Bt(),n&&!Q("command").disabled&&Q("command").focus({preventScroll:!0})}Q("immersion").onclick=()=>Hr(!document.body.classList.contains("cinema"));Q("fullscreen").hidden=!document.fullscreenEnabled;Q("fullscreen").onclick=async()=>{try{await document.documentElement.requestFullscreen(),Hr(!0)}catch{Hr(!0)}};document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Hr(!1)});function Wu(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Hr(!1)}Q("room").addEventListener("dblclick",n=>{document.body.classList.contains("cinema")&&!n.target.style.cursor&&Wu()});var op=-1/0;Q("room").addEventListener("pointerup",n=>{n.pointerType==="touch"&&(document.body.classList.contains("cinema")&&n.timeStamp-op<330&&Wu(),op=n.timeStamp)});function Wr(n){ti!==n&&(n&&(Q("text").hidden=!0),ti=n,at?.setTour(n),os())}Q("tour").onclick=()=>Wr(!ti);Q("turnRoom").onclick=()=>at?.turn(2);Q("leftView").onclick=()=>at?.turn(-1);Q("rightView").onclick=()=>at?.turn(1);Q("zoom").onclick=()=>{ti&&(Ue.zoom=!1,Wr(!1)),Ue.zoom=!Ue.zoom,os(),at?.update()};Q("room").onclick=()=>{!ti&&!document.querySelector("dialog[open]")&&!Q("command").disabled&&Q("command").focus({preventScroll:!0})};document.addEventListener("keydown",n=>{if(!(n.isComposing||Q("viewer").hidden||document.querySelector("dialog[open]"))){if(n.key==="PageUp"||n.key==="PageDown"){Ou(),Bi>1&&Q("text").hidden&&(n.preventDefault(),Zt=(Zt+(n.key==="PageUp"?Bi-1:1))%Bi,Bt());return}n.key!=="Escape"||n.keyCode===229||(document.body.classList.contains("cinema")?Wu():ti?Wr(!1):yn?Ou():Ue.zoom&&Q("zoom").click())}});Q("text").hidden=!0;function N4(n,e){if(n==="extension"){Dt.key("M","Dial",!0),Q("connect").click();return}if(n==="deckPlay"){ea("loading");return}if(n==="power"){Q("message").hidden=!0,ea("reboot");return}Ue[n]=Qu(Vi[n].choices,Ue[n],e),(n==="font"||n==="size")&&(Zt=0),Dt.key("M","Dial",!0),Cc(),at?.update(),Bt(),document.body.classList.contains("cinema")||vi(Qe(n)+" · "+Qe(String(Ue[n])),1050)}try{at=Kd(Q("room"),Ue,N4,Qe,()=>Dt.fx("thunder"),n=>Dt.rain(n))}catch(n){console.error(n),Q("text").hidden=!1,Q("tour").hidden=Q("zoom").hidden=Q("transcript").hidden=Q("immersion").hidden=Q("fullscreen").hidden=!0,vi(Qe("flat"))}function Xu(n){document.hidden||Q("viewer").hidden||(at?.event(n,!0,!0),Dt.fx(n))}var zi=cf({print(n,e){xn={text:n,author:e},Ec=!0,Gr(),Bt(),Ec=!1},fire:Xu,allow:()=>dt?.permissions()!==!1,slow:()=>Ue.steady}),qu=null;function ku(n){let e=n.seats.length;return{text:n.host?e?e+" 位玩家已接入。打开 GM 台，输入第一段旁白。":"等候玩家加入。打开 GM 台，输入第一段旁白。":"线路已接通。等候 GM 开场。",author:"GM / 夜间跑团",waiting:!0}}function pp(){zi.stop(),xn=dt?.table()?qu||ku(dt.sheet()):null,at?.clearDirection(),Dt.cutCues(),Zt=0,Gr(),Bt()}function F4(n){if(sp!==n.free)qu=null,n.free?(at?.clearDirection(),Dt.cutCues(),Uu=Q("command").value,Q("command").value="",Q("studio").hidden===!1&&Js("play"),yn=null,_i.clear(),zi.stop(),xn=ku(n),Zt=0):(Q("command").value=Uu,Uu="",pp()),sp=n.free,as();else if(n.free&&n.host&&xn?.waiting){let e=ku(n);e.text!==xn.text&&(xn=e,Gr(),Bt())}na?.refresh(n)}dt=Bf({container:Q("peers"),getLocale:()=>ni,getBook:()=>Et,getState:()=>Yt,onTable:F4,onAccepted:n=>{Q("command").value.trim()===n&&(Q("command").value="")},onLine:(n,e)=>{if(na?.showHistory(e,n.text),n.text.trim())qu={text:n.text,author:e},zi.add(n,e);else if(dt.permissions())for(let t of n.cues)Xu(t.fx)},onSilence:()=>{zi.silence(),at?.clearDirection(),Dt.cutCues()},onCue:n=>{Q("viewer").hidden||document.hidden||(at?.event(n,!0,!!dt?.table()),Dt.fx(n))},onState:(n,e)=>{Ac=!1,Vu(n,e)},onStatus:n=>{Q("seat").textContent=n,as()}});var mp=()=>location.href;na=bf({peers:dt,getLocale:()=>ni,base:mp,perform(n,e,t,i){zi.stop(),at?.clearDirection(),Dt.cutCues(),Zt=0,zi.rehearse(n,e,t,i)},preview(n,e){if(Q("studio").hidden||Js("play"),e){for(let t of n.cues)Xu(t.fx);return}zi.stop(),at?.clearDirection(),zi.add(n,"GM · 试演")},stopPreview:pp});zu=ep({onCueBook:na.openBook,container:Q("studio"),initial:Et,getLocale:()=>ni,onStatus:vi,onPlay:hp,onEffect:n=>{Js("play"),ea(n)},async onShare(n){let e=new URL(mp());if(e.hash=new URLSearchParams({s:JSON.stringify(n)}).toString(),e.hash.length>6e4||!/^https?:$/.test(e.protocol))throw Error();await navigator.clipboard.writeText(e.href),vi(Qe("copied"))}});os();as();Ic();ea("reboot");location.hash==="#edit"&&Js("edit");function gp(){if(location.hash.startsWith("#gm=")&&!dt.active()&&!document.querySelector("dialog[open]")){na.link(location.hash);try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}}}gp();window.addEventListener("hashchange",gp);Bu&&vi(Qe("invalid"));tp();window.addEventListener("pagehide",n=>{n.persisted||(zi.stop(),fp.disconnect(),clearTimeout(Fu),dt.leave(),Rc.dispose(),at?.dispose(),Dt.dispose(),zu.destroy())});

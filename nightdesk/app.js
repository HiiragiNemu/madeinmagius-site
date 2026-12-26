var ii={green:["#a4ffb2","#011209",5701605],amber:["#ffcd55","#211216",16749635],paper:["#fff4d8","#100d08",16770743],cyan:["#89edff","#01101b",4898047],rose:["#ff9982","#160608",16737857]},Gc=["pixel","sans","serif","mono"],Wc=[42,48,54,60,66,72,78,84],Gp=["#6e4933","#a49d83","#323334","#946a42","#3e5257","#82372c"],Mi={size:{center:[252,321,52],radius:31,choices:Wc},font:{center:[232,247,45],radius:17,choices:Gc},phosphor:{center:[272,247,45],radius:17,choices:Object.keys(ii)},color:{center:[252,419,34],radius:32,choices:Gp},power:{center:[237,65,41],radius:19}},Ju=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t%n.length+n.length)%n.length];function $u(n,e){let t=Mi[n].choices;return 2.26-4.52*Math.max(0,t.indexOf(e))/(t.length-1)}function Ku(n,e,t,i){let s=null,r="",o=-1/0,a=x=>e(x.clientX,x.clientY);function c(x){r!==x&&(r=x,n.style.cursor=x?["power","color","extension","deckPlay"].includes(x)?"pointer":"grab":"",x&&!document.body.classList.contains("cinema")?n.title=i(x):n.removeAttribute("title"))}function l(x){if(s||!x.isPrimary||x.button!==0)return;let g=a(x);g&&(s={id:x.pointerId,x:x.clientX,y:x.clientY,key:x.shiftKey&&g==="phosphor"?"color":g,moved:!1},x.preventDefault(),n.setPointerCapture(x.pointerId),n.style.cursor="grabbing")}function u(x){if(!s){x.pointerType!=="touch"&&c(a(x));return}if(x.pointerId!==s.id)return;let g=x.clientX-s.x-(x.clientY-s.y);Math.abs(g)<14||(s.moved=!0,s.x=x.clientX,s.y=x.clientY,["power","extension","deckPlay"].includes(s.key)||t(s.key,Math.sign(g)))}function h(x){if(!s||x.pointerId!==s.id)return;let g=s;s=null,n.style.cursor="",r="",!g.moved&&x.type==="pointerup"&&t(g.key,x.shiftKey?-1:1)}function d(x){let g=a(x),p=x.deltaY||x.deltaX;!g||["power","extension","deckPlay"].includes(g)||!p||x.ctrlKey||(x.preventDefault(),!(x.timeStamp-o<85)&&(o=x.timeStamp,t(x.shiftKey&&g==="phosphor"?"color":g,-Math.sign(p))))}let f=new AbortController,m=(x,g)=>n.addEventListener(x,g,{signal:f.signal,passive:!1});return m("pointerdown",l),m("pointermove",u),m("pointerup",h),m("pointercancel",h),m("lostpointercapture",h),m("pointerleave",()=>{s||c("")}),m("wheel",d),()=>f.abort()}var Co={night:[7511763,5421783,.12,.48,7430236,0],blueHour:[6524415,8633087,.64,2.4,5395856,.36],dawn:[16770753,16763779,.82,3.8,9528403,1.37],noon:[14937599,15597311,1.17,4.5,10918019,1.65],sunset:[16746574,16742710,.44,3.45,9458529,1.74],emerald:[2293657,1638278,.51,3.1,2512976,.97],violet:[11750399,13119231,.55,2.87,10047400,.92],red:[16721713,16718101,.55,3.05,8727876,1.12]},si=Object.keys(Co),Ds=n=>n==="noon"||n==="dawn",ju=n=>Object.hasOwn(Co,n)?Co[n]:Co.night;var Xc={soft:[22,24,5,12,22,12,23],classic:[51,70,12,59,61,40,44],worn:[79,92,76,80,74,87,86]},Us=["scan","curve","sync","fringe","bloom","grain","shade"],Qu=n=>Object.fromEntries(Us.map((e,t)=>[e,Xc[n][t]])),eh={editorCRT:!0,tubeCRT:!0,...Qu("classic")},Sr=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;function Ro(n,e){return Object.fromEntries(Us.map(t=>[t,n[e]?Sr(n[t])/100:0]))}function Wp(n,e,t,i,s,r){let o=Math.max(Math.abs(n),Math.abs(e)),a=Math.min(1,Math.min(s,r)/650),c=Math.floor((e+1)*Math.min(460,r*.42)),l=Math.sin(c*13.85+.9)*.54+Math.sin(c*.085)*.63+Math.sin(e*12)*.85;return[t*n*(e*e+.15*n*n)*Math.min(10,s*.013)+l*i*(1.55+o*.6)*a,t*e*(n*n+.15*e*e)*Math.min(11,r*.014)]}function Xp(n,e,t,i){let s=document.createElement("canvas");s.width=208,s.height=i?Math.min(880,Math.max(192,Math.round(e))):164;let r=s.getContext("2d"),o=r.createImageData(s.width,s.height);for(let a=0,c=0;a<s.height;a++){let l=a*2/(s.height-1)-1;for(let u=0;u<s.width;u++,c+=4){let[h,d]=Wp(u*2/(s.width-1)-1,l,t,i,n,e);o.data[c]=128+h*8,o.data[c+1]=128+d*8,o.data[c+3]=255}}return r.putImageData(o,0,0),s.toDataURL()}function qp(){let n=document.createElement("canvas");n.width=n.height=160;let e=n.getContext("2d"),t=e.createImageData(160,160),i=341;for(let s=0;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]=t.data[s+1]=t.data[s+2]=i>>>24,t.data[s+3]=255;return e.putImageData(t,0,0),n.toDataURL()}function th(n,e,t,i){let s=_=>document.getElementById(_),r=s("tube-shell"),o=s("tube-ui"),a=s("optics"),c=(_,y)=>o.style.setProperty("--tube-"+_,y),l=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,h=0,d="",f;function m(){h=0;let _=o.clientWidth,y=o.clientHeight,{curve:E,sync:A}=Ro(n,"editorCRT");if(!_||!y||!u||!(E||A)){o.style.removeProperty("filter");return}let R=[_,y,E,A].join("/");d!==R&&(d=R,s("tube-map").setAttribute("href",Xp(_,y,E,A))),o.style.filter='url("#tube-lens")'}function x(){h||(h=requestAnimationFrame(m))}function g(){let _=Ro(n,"editorCRT");if(u=!s("studio").hidden&&Object.values(_).some(Boolean),r.classList.toggle("tube-on",u),s("crt").setAttribute("aria-pressed",String(s("studio").hidden?n.tubeCRT&&Us.some(E=>Sr(n[E])>0):u)),s("crt").title=i("optics"),!u){o.style.removeProperty("filter");return}f||(f=qp());let y=document.documentElement.dataset.theme==="paper";c("grain-map",'url("'+f+'")'),c("fringe",_.fringe*1.95+"px"),c("red","rgba(255,66,21,"+_.fringe*.97+")"),c("blue","rgba(0,204,255,"+_.fringe*.97+")"),c("glow",_.bloom*10+"px"),c("beam","color-mix(in srgb, currentColor "+(y?17:63)*_.bloom+"%, transparent)"),c("grain",_.grain*(y?.083:.102)),c("scan",_.scan*(y?.26:.42)),c("shade",_.shade*(y?.65:1)),c("curve",_.curve),c("edge",Math.round(_.curve*32)+"px"),c("roll",l.matches||n.steady?0:_.sync*.085),o.classList.toggle("tube-still",l.matches||n.steady||!_.sync),x()}function p(){let _=s("optics-controls");_.replaceChildren();let y=(M,P,N)=>{let H=document.createElement(P);return M.append(H),N&&(H.textContent=N),H};function E(){e(),g(),t(),S()}let A=y(_,"div");A.className="tube-targets";for(let M of["editorCRT","tubeCRT"]){let P=y(A,"label",i(M)),N=y(P,"input");N.type="checkbox",N.id="opt-"+M,N.onchange=()=>{n[M]=N.checked,E()}}let R=y(_,"div");R.className="tube-bank";for(let M of["bypass",...Object.keys(Xc)]){let P=y(R,"button",i(M));P.dataset.profile=M,P.onclick=()=>{M==="bypass"?n.editorCRT=n.tubeCRT=!1:(Object.assign(n,Qu(M)),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0),E()}}for(let M of Us){let P=y(_,"label",i(M));P.className="tube-slider";let N=y(P,"input");N.type="range",N.min=0,N.max=100,N.id="opt-"+M,N.setAttribute("aria-label",i(M));let H=y(P,"output");H.id="value-"+M,H.setAttribute("for",N.id),N.oninput=()=>{n[M]=Sr(N.valueAsNumber),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0,E()}}let L=y(_,"p",i("opticsNote"));L.className="tube-tip";function S(){let M=!n.editorCRT&&!n.tubeCRT;for(let P of["editorCRT","tubeCRT"])s("opt-"+P).checked=n[P];for(let P of R.children){let N=P.dataset.profile,H=N==="bypass"?M:n[s("studio").hidden?"tubeCRT":"editorCRT"]&&Us.every((q,j)=>n[q]===Xc[N][j]);P.setAttribute("aria-pressed",String(H))}for(let P of Us)s("opt-"+P).value=Sr(n[P]),s("value-"+P).textContent=Sr(n[P])+"%"}S(),a.showModal()}let b=new ResizeObserver(()=>{u&&x()});return b.observe(o),l.addEventListener("change",g),{open:p,render:g,dispose(){b.disconnect(),l.removeEventListener("change",g),h&&cancelAnimationFrame(h)}}}var Cn={"zh-Hans":"简体中文",ja:"日本語",en:"English"},Ns=["storm","rain","clear","thunder","lampOff","lampOn","lamp","powerCycle","red","phone","clockSlip","footsteps","apparition","wrongLine","signal","knock","blackout","reboot","loading","violet","emerald","blueHour","night","dawn","noon","sunset"],Ji=["quiet","storm","rain","clear","thunder","powerCycle","clockSlip","footsteps","apparition","wrongLine","knock","signal","phone","lamp","dawn","blackout","lampOff","lampOn","reboot","loading",...si.filter(n=>n!=="dawn")],Io=n=>/^zh(?:-|$)/i.test(n)?"zh-Hans":/^ja(?:-|$)/i.test(n)?"ja":"en",Po=(n,e,t="zh-Hans")=>n?.[e]||n?.[t]||n?.en||Object.values(n||{}).find(Boolean)||"",Si=n=>n.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)).replace(/[\s。．、.!！?？“”「」]+/gu,""),tn=(n,e)=>n.nodes.find(t=>t.id===e);function wi(n){let e=(a,c)=>{if(!a)throw new Error(c)},t=(a,c)=>typeof a=="string"&&a.length<=c&&!!a.trim(),i=a=>t(a,40)&&/^[a-z][a-z0-9_-]*$/i.test(a),s=(a,c)=>{e(a&&typeof a=="object"&&!Array.isArray(a)&&Object.hasOwn(a,n.base)&&Object.keys(a).length<=24,"text");for(let[l,u]of Object.entries(a))e(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(l)&&t(u,c),"text")};e(n?.version===1&&typeof n.base=="string"&&Array.isArray(n.nodes)&&n.nodes.length>0&&n.nodes.length<=500,"format"),s(n.title,96);let r=new Set;for(let a of n.nodes)e(i(a?.id)&&!r.has(a.id),"id"),r.add(a.id);e(r.has(n.start),"start");for(let a of n.nodes){s(a.text,1200),e(Array.isArray(a.choices)&&a.choices.length<=24,"choices"),e(Ji.includes(a.fx),"fx");let c=new Map,l=new Set;for(let u of a.choices){e(i(u?.id)&&!l.has(u.id)&&r.has(u.to),"link"),l.add(u.id),s(u.words,256);for(let h of Object.values(u.words))for(let d of h.split("|")){let f=Si(d);e(f&&(!c.has(f)||c.get(f)===u.id),"ambiguous"),c.set(f,u.id)}}}let o=new Set([n.start]);for(let a of o)for(let c of tn(n,a).choices)o.add(c.to);return e(o.size===r.size,"unreachable"),n}function Fs(n,e,t){let i=Si(t);return tn(n,e)?.choices.find(s=>Object.values(s.words).some(r=>r.split("|").some(o=>Si(o)===i)))}function Os(n,e,t){if(!t||t.turn!==e.turn||t.from!==e.node)return null;let i=tn(n,t.from)?.choices.find(s=>s.id===t.edge);return i?{node:i.to,turn:e.turn+1}:null}function nh(n,e){let t=!1,i=-1/0;return n.addEventListener("compositionstart",()=>{t=!0}),n.addEventListener("compositionend",()=>{t=!1,i=performance.now()}),n.addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||s.keyCode===229||t||(s.preventDefault(),!s.repeat&&performance.now()-i>75&&e())}),()=>!t&&performance.now()-i>75}var rh=n=>new Map(n.flatMap(e=>{let t=e.split("|").map(Si);return t.map(i=>[i,t[0]])})),Yc=rh(["查看|看|看看|看一看|瞧|瞧瞧|瞅瞅|察看|观察|检查|检视|细看|查验|调查|查","打开|开启|开|开开","关闭|关|关上|关掉","拆|拆开","读|阅读|读读|念|翻阅","拿起|拿|拾起|捡起|拾取|捡","取出|拿出","放下","放回","敲|敲击|敲敲|叩|叩击|敲响","接听|接|接起|接通|接起来","等待|等|等等|等候","回答|答复|回应|回复","说出|说|报上|报出|告诉","给|递给|交给","递|交出|递出","保持","进入|走进|进","离开|走出|退出","去|前往|走向","走|移动","转身|回头","推|推开","拉|拉开","按|按下","点亮|点燃","听|听听|倾听","搜查|搜索|搜寻","使用|用","寻找|找|找找","放弃","返回|回去","坐下","站起|站起来","躲|躲进","触摸|摸|触碰","向左|往左","向右|往右","向前|往前","丢弃|扔掉|丢掉"]),oh=[...Yc.keys()].sort((n,e)=>e.length-n.length).join("|"),Yp=new RegExp("^("+oh+")(.*)$"),Zp=new RegExp("^(?:把|将)?(.+?)("+oh+")$"),qc=n=>n.replace(/^(?:这|那)(?:[封个扇本把张台盏只件支枚串])?/,"").replace(/^(?:我的|上面的|个)/,""),ih=rh(["拆信|拆信封|拆信件|拆信看看|拆信封看看|打开信看看|打开信封看看","读信|查看信|查看信件|读信件|读信封|读信的内容|查看信的内容","查看邮戳|查看信上的邮戳|查看信封上的邮戳|查看邮章","敲桌子|敲桌|敲桌面|敲桌板","回应|回敲|敲回去","接听|接听电话|接听电话筒|接听来电|拿起电话|拿起电话筒|拿起听筒|接听起来","等待|等一等|等一会|等一会儿|等会儿|等会|等片刻|等着","等待到天亮|等待天亮|等待到早上|等待到明天早上","递信|给他信|给他信封|把信给他|把信递给他|把信交给他|递信封|交信|交出信封","沉默|保持沉默|保持安静|安静|闭嘴|闭口|一言不发|一声不吭","说出名字|说出姓名|说出自己的名字|说出他我的名字|说出对方我的名字|自报姓名|报名字|报姓名","手紙を開ける|手紙を開く|手紙をあける|手紙開ける|てがみをあける|手紙を開けて|手紙を開けます","読む|手紙を読む|手紙をよむ|てがみをよむ","消印を見る|消印をみる|消印を確認する|消印を調べる","電話に出る|電話をとる|電話を取る|電話にでる|電話に出て|電話に出ます","黙る|黙っている|黙っておく","名乗る|名前を言う|名前を教える","answer phone|take call|answer call|pick up phone","inspect stamp|check stamp|examine stamp|look at stamp","check postmark|inspect postmark|look at postmark|examine postmark","stay silent|keep quiet|stay quiet|remain silent","give name|say my name|tell my name","open envelope|open up envelope","open letter|open up letter"]),ah=new Map(Object.entries({柴信:"拆信",拆心:"拆信",拆新:"拆信",拆芯:"拆信",信风:"信封",信峰:"信封",邮搓:"邮戳",邮错:"邮戳",邮撮:"邮戳",邮绰:"邮戳",油戳:"邮戳",游戳:"邮戳",电化:"电话",电画:"电话",点话:"电话",电花:"电话",沉墨:"沉默",陈默:"沉默",沉寞:"沉默",名子:"名字",桌字:"桌子",开们:"开门",关们:"关门",开登:"开灯",关登:"关灯"})),Jp=new RegExp([...ah.keys()].sort((n,e)=>e.length-n.length).join("|")),ch=/口令|密码|暗号|谜底|谜题|谜语|答案|暗証|合言葉|パスワード|ぱすわーど|謎解き|正解|\b(?:pin|passcode|password|code|riddle|puzzle|solution)\b/i,$p=/[\p{N}零〇一二两三四五六七八九十百千万]|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|twice)\b/u,Kp=/不|没|勿|别|禁止|拒绝|然后|接着|之后|还是|或者|并且|再|ない|ません|せず|そして|または|\b(?:not|never|no|dont|without|and|then|or|but)\b/u,jp=/^(?:answer|ask|call|check|climb|close|deliver|enter|examine|follow|get|give|go|grab|hand|hide|ignore|inspect|keep|knock|leave|light|listen|lock|look|move|open|pick|press|pull|push|read|return|run|say|search|silence|speak|stay|stop|switch|take|tell|turn|unlock|use|wait|walk|write)\b/,Qp=/(?:見る|みる|調べる|開ける|あける|切る|する|聞く|たたく|渡す|わたす|まつ|待つ|でる|取る|だまる|なのる|行く|入る|閉める|出る)$/;function sh(n){let e=n.normalize("NFKC").toLowerCase().trim().replace(/[.!?。！？]+$/u,"").trim();if(!e||e.length>48||ch.test(e)||!/^[\p{L}\p{M} 　]+$/u.test(e))return;e=e.replace(/^(?:please |i want to |could you |can you )/,"").replace(/\b(?:the|an|a) /g,"").replace(/^(?:请|麻烦)?(?:帮我|我想要|我想|我要|让我|我)?(?:先|试着)?/,"").replace(/^等一会/,"等会").replace(/(?:一下子|一下|一看|一等)/,"").replace(/(?:吧|呀|啊|啦|呢|了)$/,"");let t=Si(e);if(!t)return;if(/^(?:不接|不接听)(?:电话|来电)?$/.test(t))return{key:t,intent:"不接",negative:!0};if(/^(?:不说话|不出声|一言不发|一声不吭)$/.test(t))return{key:t,intent:"沉默",negative:!0};if($p.test(e)||Kp.test(e))return;let i=t.replace(Jp,l=>ah.get(l)),s=i.replace(/^(?:把|将)(.+)$/,(l,u)=>"把"+qc(u)).replace(/(拆开|打开)看看$/,"$1"),r=s,o=Yp.exec(s),a=!o&&Zp.exec(s);o&&(r=Yc.get(o[1])+qc(o[2].replace(/^下(?=.)/,""))),a&&(r=Yc.get(a[2])+qc(a[1]));let c=ih.get(r)||ih.get(s)||(o||a||jp.test(e)||Qp.test(i)?r:null);return{key:t,intent:c,typo:i!==t}}function em(n,e){if(n===e||Math.min(n.length,e.length)<4||Math.abs(n.length-e.length)>1)return!1;if(n.length===e.length&&/^[ぁ-ゖ]+$/.test(n+e)){let i=s=>s.normalize("NFD").replace(/[\u3099\u309a]/g,"");return i(n)===i(e)&&[...n].filter((s,r)=>e[r]!==s).length===1}if(!/^[a-z]+$/.test(n+e))return!1;n.length>e.length&&([n,e]=[e,n]);let t=0;for(;t<n.length&&n[t]===e[t];)t++;return n.length!==e.length?n.slice(t)===e.slice(t+1):n[t]===e[t+1]&&n[t+1]===e[t]&&n.slice(t+2)===e.slice(t+2)}function tm(n,e){if(n.key.length>1&&n.intent===e.intent)return n.typo?"near":"alias";if(!(n.negative||e.negative||n.typo)){if(e.key.startsWith(n.key)){let t=/^[a-z]+$/.test(n.key),i=t?3:/^[拆读敲接等看]$/.test(n.key)?1:2;if(n.key.length>=i&&e.key.length-n.key.length<=(t?10:4))return"prefix"}if(em(n.key,e.key))return"near"}}function lh(n,e,t,i){if(typeof t!="string"||t.length>256)return[];let s=tn(n,e);if(!s?.choices.length||Object.values(s.text||{}).some(a=>ch.test(a)))return[];let r=sh(t);if(!r||Fs(n,e,t))return[];let o=[];for(let a of s.choices){let c=Object.hasOwn(a.words,i)?i:i?Io(i):n.base,l,u;for(let[h,d]of Object.entries(a.words))for(let f of d.split("|")){let m=f.trim(),x=sh(m);if(!x?.intent||x.typo||m.length>(/^[a-z ]+$/i.test(m)?24:10))continue;h===c&&(!u||r.negative&&x.negative&&r.intent===x.intent)&&(u=m);let g=tm(r,x);if(!g)continue;let p=g==="alias"?3:g==="near"?2:r.key.length/x.key.length;(!l||p>l.score)&&(l={score:p,edge:a.id,word:m,reason:g})}l&&o.push({...l,word:u||l.word})}return o.sort((a,c)=>c.score-a.score),o.slice(0,3).filter(a=>a.reason===o[0].reason).map(({edge:a,word:c,reason:l})=>({edge:a,word:c,reason:l}))}function uh({field:n,container:e,context:t,ready:i,paint:s,caption:r}){let o=[],a,c;function l(){clearTimeout(c),o=[],a=null,e.hidden=!0,e.replaceChildren()}function u(){if(!a||n.disabled||!i()||n.value!==a.query)return!1;let{book:f,node:m,turn:x,locale:g,enabled:p}=t();return p&&f===a.book&&x===a.turn&&m===a.node&&g===a.locale}function h(f){if(!u())return l(),!1;let m=o[f];return!m||Fs(a.book,a.node,m.word)?.id!==m.edge?!1:(n.value=m.word,l(),s(),n.focus({preventScroll:!0}),!0)}function d(){if(l(),n.disabled||!n.value||!i())return!1;let f=t();if(!f.enabled||(o=lh(f.book,f.node,n.value,f.locale),!o.length))return!1;a={...f,query:n.value};let m=e.ownerDocument.createElement("span");return m.textContent=r(),e.append(m),o.forEach(({word:x},g)=>{let p=e.ownerDocument.createElement("button");p.type="button",p.textContent=x,p.lang=f.locale,p.onclick=()=>h(g),e.append(p)}),e.hidden=!1,!0}return n.addEventListener("keydown",f=>{if(!(f.isComposing||f.keyCode===229||!i())){if(f.key==="Escape"){l();return}f.key!=="Tab"||f.shiftKey||f.ctrlKey||f.altKey||f.metaKey||f.repeat||n.selectionStart!==n.value.length||n.selectionEnd!==n.value.length||o.length===1&&h(0)&&f.preventDefault()}}),n.addEventListener("compositionstart",l),n.addEventListener("compositionend",()=>{l(),c=setTimeout(d,100)}),n.addEventListener("input",()=>{l(),i()?d():c=setTimeout(d,100)}),{refresh:d,clear:l}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bh=0,Ll=1,kh=2;var Dl=1,Ca=2,Xn=3,hi=0,Bt=1,qn=2,xi=0,ns=1,Ul=2,Nl=3,Fl=4,zh=5,Di=100,Vh=101,Hh=102,Gh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,ta=204,na=205,Jh=206,$h=207,Kh=208,jh=209,Qh=210,ed=211,td=212,nd=213,id=214,Ra=0,Ia=1,Pa=2,is=3,La=4,Da=5,Ua=6,Na=7,Fa=0,sd=1,rd=2,yi=0,od=1,ad=2,cd=3,ld=4,ud=5,hd=6,dd=7;var Ol=300,ps=301,ms=302,Oa=303,Ba=304,uo=306,ss=1e3,Li=1001,ia=1002,sn=1003,fd=1004;var ho=1005;var Nt=1006,ka=1007;var Yn=1008;var gn=1009,Bl=1010,kl=1011,ur=1012,za=1013,Bi=1014,Nn=1015,ki=1016,Va=1017,Ha=1018,hr=1020,zl=35902,Vl=35899,Hl=1021,Gl=1022,Mn=1023,Qs=1026,dr=1027,Ga=1028,Wa=1029,Wl=1030,Xa=1031;var qa=1033,fo=33776,po=33777,mo=33778,go=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,cc=37816,lc=37817,uc=37818,hc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,yc=36284,_c=36285,vc=36286;var Fr=2300,sa=2301,ea=2302,vl=2400,bl=2401,Ml=2402;var pd=3200,md=3201;var bc=0,gd=1,Fn="",Ut="srgb",rs="srgb-linear",Or="linear",ct="srgb";var es=7680;var Sl=519,xd=512,yd=513,_d=514,Xl=515,vd=516,bd=517,Md=518,Sd=519,wl=35044,ql=35048;var Yl="300 es",Ln=2e3,Br=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,Lr=Math.PI/180,os=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Zl(n,e){return(n%e+e)%e}function nm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function im(n,e,t){return n!==e?(t-n)/(e-n):0}function Dr(n,e,t){return(1-t)*n+t*e}function sm(n,e,t,i){return Dr(n,e,1-Math.exp(-t*i))}function rm(n,e=1){return e-Math.abs(Zl(n,e*2)-e)}function om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function am(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lm(n,e){return n+Math.random()*(e-n)}function um(n){return n*(.5-Math.random())}function hm(n){n!==void 0&&(hh=n);let e=hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(n){return n*Lr}function fm(n){return n*os}function pm(n){return(n&n-1)===0&&n!==0}function mm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Mc={DEG2RAD:Lr,RAD2DEG:os,generateUUID:gs,clamp:$e,euclideanModulo:Zl,mapLinear:nm,inverseLerp:im,lerp:Dr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:cm,randFloat:lm,randFloatSpread:um,seededRandom:hm,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:gm,setQuaternionFromProperEuler:xm,normalize:Jt,denormalize:Ks},fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==m){let g=1-a,p=c*d+l*f+u*m+h*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),A=Math.atan2(E,p*b);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}let y=a*b;if(c=c*g+d*y,l=l*g+f*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new D,dh=new bn,Ze=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],y=s[7],E=s[2],A=s[5],R=s[8];return r[0]=o*x+a*b+c*E,r[3]=o*g+a*_+c*A,r[6]=o*p+a*y+c*R,r[1]=l*x+u*b+h*E,r[4]=l*g+u*_+h*A,r[7]=l*p+u*y+h*R,r[2]=d*x+f*b+m*E,r[5]=d*g+f*_+m*A,r[8]=d*p+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new Ze;function Jl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wd(){let n=kr("canvas");return n.style.display="block",n}var fh={};function er(n){n in fh||(fh[n]=!0,console.warn(n))}function Td(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ph=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:e,whitePoint:i,transfer:Or,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var it=ym();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=kr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,Kc=new D,$t=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Li,s=Li,r=Nt,o=Yn,a=Mn,c=gn,l=n.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=gs(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Ol;$t.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,E=(p+1)/2,A=(u+d)/4,R=(h+x)/4,L=(m+g)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=R/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=L/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=L/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new $t(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Do.subVectors(this.max,wr),ks.subVectors(e.a,wr),zs.subVectors(e.b,wr),Vs.subVectors(e.c,wr),Ti.subVectors(zs,ks),Ei.subVectors(Vs,zs),$i.subVectors(ks,Vs);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-$i.z,$i.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,$i.z,0,-$i.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-$i.y,$i.x,0];return!jc(t,ks,zs,Vs,Do)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,ks,zs,Vs,Do))?!1:(Uo.crossVectors(Ti,Ei),t=[Uo.x,Uo.y,Uo.z],jc(t,ks,zs,Vs,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,Lo=new Gn,ks=new D,zs=new D,Vs=new D,Ti=new D,Ei=new D,$i=new D,wr=new D,Do=new D,Uo=new D,Ki=new D;function jc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ki.fromArray(n,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),u=i.dot(Ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var bm=new Gn,Tr=new D,Qc=new D,Ui=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Qc)),this.expandByPoint(Tr.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new D,el=new D,No=new D,Ai=new D,tl=new D,Fo=new D,nl=new D,ca=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){el.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(el);let r=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=Ai.dot(this.direction),c=-Ai.dot(No),l=Ai.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(el).addScaledVector(No,d),f}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,s,r){tl.subVectors(t,e),Fo.subVectors(i,e),nl.crossVectors(tl,Fo);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let c=a*this.direction.dot(Fo.crossVectors(Ai,Fo));if(c<0)return null;let l=a*this.direction.dot(tl.cross(Ai));if(l<0||c+l>o)return null;let u=-a*Ai.dot(nl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,Sm)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ci.crossVectors(i,hn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ci.crossVectors(i,hn)),Ci.normalize(),Oo.crossVectors(hn,Ci),s[0]=Ci.x,s[4]=Oo.x,s[8]=hn.x,s[1]=Ci.y,s[5]=Oo.y,s[9]=hn.y,s[2]=Ci.z,s[6]=Oo.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],_=i[7],y=i[11],E=i[15],A=s[0],R=s[4],L=s[8],S=s[12],M=s[1],P=s[5],N=s[9],H=s[13],q=s[2],j=s[6],K=s[10],O=s[14],z=s[3],ie=s[7],ae=s[11],ue=s[15];return r[0]=o*A+a*M+c*q+l*z,r[4]=o*R+a*P+c*j+l*ie,r[8]=o*L+a*N+c*K+l*ae,r[12]=o*S+a*H+c*O+l*ue,r[1]=u*A+h*M+d*q+f*z,r[5]=u*R+h*P+d*j+f*ie,r[9]=u*L+h*N+d*K+f*ae,r[13]=u*S+h*H+d*O+f*ue,r[2]=m*A+x*M+g*q+p*z,r[6]=m*R+x*P+g*j+p*ie,r[10]=m*L+x*N+g*K+p*ae,r[14]=m*S+x*H+g*O+p*ue,r[3]=b*A+_*M+y*q+E*z,r[7]=b*R+_*P+y*j+E*ie,r[11]=b*L+_*N+y*K+E*ae,r[15]=b*S+_*H+y*O+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*f-i*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+i*o*f+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*l-x*d*l+x*c*f-a*g*f-h*c*p+a*d*p,_=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,y=u*x*l-m*h*l+m*a*f-o*x*f-u*a*p+o*h*p,E=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,A=t*b+i*_+s*y+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=b*R,e[1]=(x*d*r-h*g*r-x*s*f+i*g*f+h*s*p-i*d*p)*R,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*R,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*f-i*c*f)*R,e[4]=_*R,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=y*R,e[9]=(m*h*r-u*x*r-m*i*f+t*x*f+u*i*p-t*h*p)*R,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*f-t*a*f)*R,e[12]=E*R,e[13]=(u*x*s-m*h*s+m*i*d-t*x*d-u*i*g+t*h*g)*R,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*R,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=c*l,_=c*u,y=c*h,E=i.x,A=i.y,R=i.z;return s[0]=(1-(x+p))*E,s[1]=(f+y)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+_)*R,s[9]=(g-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);let l=1/r,u=1/o,h=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ln,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Ln)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ln,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Ln)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new D,In=new tt,Mm=new D(0,0,0),Sm=new D(1,1,1),Ci=new D,Oo=new D,hn=new D,gh=new tt,xh=new bn,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,yh=new D,Gs=new bn,ai=new tt,Bo=new D,Er=new D,Tm=new D,Em=new bn,_h=new D(1,0,0),vh=new D(0,1,0),bh=new D(0,0,1),Mh={type:"added"},Am={type:"removed"},Ws={type:"childadded",child:null},il={type:"childremoved",child:null},Tt=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new rn,i=new bn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Er,Bo,this.up):ai.lookAt(Bo,Er,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(ai),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new D(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new D,ci=new D,sl=new D,li=new D,Xs=new D,qs=new D,Sh=new D,rl=new D,ol=new D,al=new D,cl=new at,ll=new at,ul=new at,Pi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pn.subVectors(s,t),ci.subVectors(i,t),sl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ci),c=Pn.dot(sl),l=ci.dot(ci),u=ci.dot(sl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return cl.setScalar(0),ll.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,i),ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(e,t,i,s){return Pn.subVectors(i,t),ci.subVectors(e,t),Pn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Pn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,i),qs.subVectors(r,i),rl.subVectors(e,i);let c=Xs.dot(rl),l=qs.dot(rl);if(c<=0&&l<=0)return t.copy(i);ol.subVectors(e,s);let u=Xs.dot(ol),h=qs.dot(ol);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Xs,o);al.subVectors(e,r);let f=Xs.dot(al),m=qs.dot(al);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(qs,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Sh.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Sh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ko={h:0,s:0,l:0};function hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Zl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=hl(o,r,e+1/3),this.g=hl(o,r,e),this.b=hl(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=Ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return it.workingToColorSpace(Ht.copy(this),e),Math.round($e(Ht.r*255,0,255))*65536+Math.round($e(Ht.g*255,0,255))*256+Math.round($e(Ht.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ht.copy(this),t);let i=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ut){it.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,s=Ht.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ko);let i=Dr(Ri.h,ko.h,t),s=Dr(Ri.s,ko.s,t),r=Dr(Ri.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Xe;Xe.NAMES=Ed;var Cm=0,fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=ns,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ta&&(i.blendSrc=this.blendSrc),this.blendDst!==na&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new D,zo=new fe,Rm=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}};var Gr=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Im=0,vn=new tt,dl=new Tt,Ys=new D,dn=new Gn,Ar=new Gn,It=new D,Et=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(dn.min,Ar.min),dn.expandByPoint(It),It.addVectors(dn.max,Ar.max),dn.expandByPoint(It)):(dn.expandByPoint(Ar.min),dn.expandByPoint(Ar.max))}dn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)It.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(e,l),It.add(Ys)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new D,c[L]=new D;let l=new D,u=new D,h=new D,d=new fe,f=new fe,m=new fe,x=new D,g=new D;function p(L,S,M){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),a[L].add(x),a[S].add(x),a[M].add(x),c[L].add(g),c[S].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,N=M.count;for(let H=P,q=P+N;H<q;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new D,y=new D,E=new D,A=new D;function R(L){E.fromBufferAttribute(s,L),A.copy(E);let S=a[L];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),y.crossVectors(A,S);let P=y.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,N=M.count;for(let H=P,q=P+N;H<q;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new Lt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new tt,ji=new ca,Vo=new Ui,Th=new D,Ho=new D,Go=new D,Wo=new D,fl=new D,Xo=new D,Eh=new D,qo=new D,je=class extends Tt{constructor(e=new Et,t=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(fl.fromBufferAttribute(h,e),o?Xo.addScaledVector(fl,u):Xo.addScaledVector(fl.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Vo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Vo,Th)===null||ji.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(wh.copy(r).invert(),ji.copy(e.ray).applyMatrix4(wh),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,E=_;y<E;y+=3){let A=a.getX(y),R=a.getX(y+1),L=a.getX(y+2);s=Yo(this,p,e,i,l,u,h,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Yo(this,o,e,i,l,u,h,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,E=_;y<E;y+=3){let A=y,R=y+1,L=y+2;s=Yo(this,p,e,i,l,u,h,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,y=g+2;s=Yo(this,o,e,i,l,u,h,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pm(n,e,t,i,s,r,o,a){let c;if(e.side===Bt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===hi,a),c===null)return null;qo.copy(a),qo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:n}}function Yo(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ho),n.getVertexPosition(c,Go),n.getVertexPosition(l,Wo);let u=Pm(n,e,t,i,Ho,Go,Wo,Eh);if(u){let h=new D;Pi.getBarycoord(Eh,Ho,Go,Wo,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,a,c,l,h,new fe)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,a,c,l,h,new fe)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Pi.getNormal(Ho,Go,Wo,d.normal),u.face=d,u.barycoord=h}return u}var Dt=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function m(x,g,p,b,_,y,E,A,R,L,S){let M=y/R,P=E/L,N=y/2,H=E/2,q=A/2,j=R+1,K=L+1,O=0,z=0,ie=new D;for(let ae=0;ae<K;ae++){let ue=ae*P-H;for(let be=0;be<j;be++){let Be=be*M-N;ie[x]=Be*b,ie[g]=ue*_,ie[p]=q,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(be/R),h.push(1-ae/L),O+=1}}for(let ae=0;ae<L;ae++)for(let ue=0;ue<R;ue++){let be=d+ue+j*ae,Be=d+ue+j*(ae+1),Ce=d+(ue+1)+j*(ae+1),ve=d+(ue+1)+j*ae;c.push(be,Be,ve),c.push(Be,Ce,ve),z+=6}a.addGroup(f,z,S),f+=z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Gt(n){let e={};for(let t=0;t<n.length;t++){let i=xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Lm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $l(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Ad={clone:xs,merge:Gt},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new D,Ah=new fe,Ch=new fe,Pt=class extends Xr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Ch),t.subVectors(Ch,Ah)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Js=1,la=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Zs,Js,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Zs,Js,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Zs,Js,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Zs,Js,e,t);a.layers=this.layers,this.add(a);let c=new Pt(Zs,Js,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Zs,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qr=class extends $t{constructor(e=[],t=ps,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:xi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Nt),new la(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},nn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var as=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ni=class extends $t{constructor(e=null,t=1,i=1,s,r,o,a,c,l=sn,u=sn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new tt,Rh=new tt,Zo=[],Ih=new Gn,Fm=new tt,Cr=new je,Rr=new Ui,Yr=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Ih.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Rr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Rh.multiplyMatrices(i,$s),Cr.matrixWorld=Rh,Cr.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let c=Zo[o];c.instanceId=r,c.object=this,t.push(c)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,Ga,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new D,Om=new D,Bm=new Ze,Hn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pl.subVectors(i,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bm.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Ui,km=new fe(.5,.5),Jo=new D,sr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],_=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,f-u,p-m,E-b).normalize(),s[1].setComponents(l+o,f+u,p+m,E+b).normalize(),s[2].setComponents(l+a,f+h,p+x,E+_).normalize(),s[3].setComponents(l-a,f-h,p-x,E-_).normalize(),i)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,p-g,E-y).normalize();else if(s[4].setComponents(l-c,f-d,p-g,E-y).normalize(),t===Ln)s[5].setComponents(l+c,f+d,p+g,E+y).normalize();else if(t===Br)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=km.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pi=class extends $t{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends $t{constructor(e,t,i=Bi,s,r,o,a=sn,c=sn,l,u=Qs,h=1){if(u!==Qs&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new fe:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rr=class extends pn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends rr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $o=new D,ml=new Kl,gl=new Kl,xl=new Kl,Wn=class extends pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),l=$o);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ml.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),gl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),xl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),gl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),xl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(ml.calc(c),gl.calc(c),xl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function zm(n,e){let t=1-n;return t*t*e}function Vm(n,e){return 2*(1-n)*n*e}function Hm(n,e){return n*n*e}function Ur(n,e,t,i){return zm(n,e)+Vm(n,t)+Hm(n,i)}function Gm(n,e){let t=1-n;return t*t*t*e}function Wm(n,e){let t=1-n;return 3*t*t*n*e}function Xm(n,e){return 3*(1-n)*n*n*e}function qm(n,e){return n*n*n*e}function Nr(n,e,t,i,s){return Gm(n,e)+Wm(n,t)+Xm(n,i)+qm(n,s)}var Jr=class extends pn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(e,s.x,r.x,o.x,a.x),Nr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends pn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(e,s.x,r.x,o.x,a.x),Nr(e,s.y,r.y,o.y,a.y),Nr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends pn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends pn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends pn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends pn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Ph(a,c.x,l.x,u.x,h.x),Ph(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:Wn,CubicBezierCurve:Jr,CubicBezierCurve3:da,EllipseCurve:rr,LineCurve:$r,LineCurve3:fa,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:jr,SplineCurve:Qr}),ma=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},ls=class extends ma{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $r(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Kr(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Jr(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new rr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},or=class extends ls{constructor(e){super(e),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ls().fromJSON(s))}return this}};function Ym(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Cd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=jm(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return eo(r,o,t,a,c,l,0),o}function Cd(n,e,t,i,s){let r;if(s===l0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Lh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Lh(o/i|0,n[o],n[o+1],r);return r&&ar(r,r.next)&&(no(r),r=r.next),r}function us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ar(t,t.next)||gt(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function eo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&i0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Jm(n,i,s,r):Zm(n)){e.push(c.i,n.i,l.i),no(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=$m(us(n),e),eo(n,e,t,i,s,r,2)):o===2&&Km(n,e,t,i,s,r):eo(us(n),e,t,i,s,r,1);break}}}function Zm(n){let e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Pr(s,a,r,c,o,l,m.x,m.y)&&gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(gt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),g=Math.max(u,h,d),p=Tl(f,m,e,t,i),b=Tl(x,g,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pr(a,u,c,h,l,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Pr(a,u,c,h,l,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pr(a,u,c,h,l,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Pr(a,u,c,h,l,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $m(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ar(i,s)&&Id(i,t,t.next,s)&&to(i,s)&&to(s,i)&&(e.push(i.i,t.i,s.i),no(t),no(t.next),t=n=s),t=t.next}while(t!==n);return us(t)}function Km(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o0(o,a)){let c=Pd(o,a);o=us(o,o.next),c=us(c,c.next),eo(o,e,t,i,s,r,0),eo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function jm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Cd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(r0(l))}s.sort(Qm);for(let r=0;r<s.length;r++)t=e0(s[r],t);return t}function Qm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function e0(n,e){let t=t0(n,e);if(!t)return e;let i=Pd(t,n);return us(i,i.next),us(t,t.next)}function t0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ar(n,t))return t;do{if(ar(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Rd(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);to(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&n0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function n0(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function i0(n,e,t,i){let s=n;do s.z===0&&(s.z=Tl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,s0(s)}function s0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Tl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function r0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rd(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Pr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Rd(n,e,t,i,s,r,o,a)}function o0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!a0(n,e)&&(to(n,e)&&to(e,n)&&c0(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||ar(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ar(n,e){return n.x===e.x&&n.y===e.y}function Id(n,e,t,i){let s=jo(gt(n,e,t)),r=jo(gt(n,e,i)),o=jo(gt(t,i,n)),a=jo(gt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ko(n,t,e)||r===0&&Ko(n,i,e)||o===0&&Ko(t,n,i)||a===0&&Ko(t,e,i))}function Ko(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jo(n){return n>0?1:n<0?-1:0}function a0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Id(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function to(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function c0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pd(n,e){let t=El(n.i,n.x,n.y),i=El(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lh(n,e,t,i){let s=El(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function El(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Al=class{static triangulate(e,t,i=2){return Ym(e,t,i)}},ts=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Dh(e),Uh(i,e);let o=e.length;t.forEach(Dh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Uh(i,t[c]);let a=Al.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Dh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var io=class n extends Et{constructor(e=new or([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:u0,_,y=!1,E,A,R,L;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,E=p.computeFrenetFrames(u,!1),A=new D,R=new D,L=new D),d||(g=0,f=0,m=0,x=0);let S=a.extractPoints(l),M=S.shape,P=S.holes;if(!ts.isClockWise(M)){M=M.reverse();for(let W=0,B=P.length;W<B;W++){let U=P[W];ts.isClockWise(U)&&(P[W]=U.reverse())}}function H(W){let U=10000000000000001e-36,k=W[0];for(let J=1;J<=W.length;J++){let se=J%W.length,re=W[se],we=re.x-k.x,ye=re.y-k.y,C=we*we+ye*ye,v=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(k.x),Math.abs(k.y)),V=U*v*v;if(C<=V){W.splice(se,1),J--;continue}k=re}}H(M),P.forEach(H);let q=P.length,j=M;for(let W=0;W<q;W++){let B=P[W];M=M.concat(B)}function K(W,B,U){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(B,U)}let O=M.length;function z(W,B,U){let k,J,se,re=W.x-B.x,we=W.y-B.y,ye=U.x-W.x,C=U.y-W.y,v=re*re+we*we,V=re*C-we*ye;if(Math.abs(V)>Number.EPSILON){let $=Math.sqrt(v),oe=Math.sqrt(ye*ye+C*C),te=B.x-we/$,Re=B.y+re/$,pe=U.x-C/oe,Le=U.y+ye/oe,Pe=((pe-te)*C-(Le-Re)*ye)/(re*C-we*ye);k=te+re*Pe-W.x,J=Re+we*Pe-W.y;let de=k*k+J*J;if(de<=2)return new fe(k,J);se=Math.sqrt(de/2)}else{let $=!1;re>Number.EPSILON?ye>Number.EPSILON&&($=!0):re<-Number.EPSILON?ye<-Number.EPSILON&&($=!0):Math.sign(we)===Math.sign(C)&&($=!0),$?(k=-we,J=re,se=Math.sqrt(v)):(k=re,J=we,se=Math.sqrt(v/2))}return new fe(k/se,J/se)}let ie=[];for(let W=0,B=j.length,U=B-1,k=W+1;W<B;W++,U++,k++)U===B&&(U=0),k===B&&(k=0),ie[W]=z(j[W],j[U],j[k]);let ae=[],ue,be=ie.concat();for(let W=0,B=q;W<B;W++){let U=P[W];ue=[];for(let k=0,J=U.length,se=J-1,re=k+1;k<J;k++,se++,re++)se===J&&(se=0),re===J&&(re=0),ue[k]=z(U[k],U[se],U[re]);ae.push(ue),be=be.concat(ue)}let Be;if(g===0)Be=ts.triangulateShape(j,P);else{let W=[],B=[];for(let U=0;U<g;U++){let k=U/g,J=f*Math.cos(k*Math.PI/2),se=m*Math.sin(k*Math.PI/2)+x;for(let re=0,we=j.length;re<we;re++){let ye=K(j[re],ie[re],se);ee(ye.x,ye.y,-J),k===0&&W.push(ye)}for(let re=0,we=q;re<we;re++){let ye=P[re];ue=ae[re];let C=[];for(let v=0,V=ye.length;v<V;v++){let $=K(ye[v],ue[v],se);ee($.x,$.y,-J),k===0&&C.push($)}k===0&&B.push(C)}}Be=ts.triangulateShape(W,B)}let Ce=Be.length,ve=m+x;for(let W=0;W<O;W++){let B=d?K(M[W],be[W],ve):M[W];y?(R.copy(E.normals[0]).multiplyScalar(B.x),A.copy(E.binormals[0]).multiplyScalar(B.y),L.copy(_[0]).add(R).add(A),ee(L.x,L.y,L.z)):ee(B.x,B.y,0)}for(let W=1;W<=u;W++)for(let B=0;B<O;B++){let U=d?K(M[B],be[B],ve):M[B];y?(R.copy(E.normals[W]).multiplyScalar(U.x),A.copy(E.binormals[W]).multiplyScalar(U.y),L.copy(_[W]).add(R).add(A),ee(L.x,L.y,L.z)):ee(U.x,U.y,h/u*W)}for(let W=g-1;W>=0;W--){let B=W/g,U=f*Math.cos(B*Math.PI/2),k=m*Math.sin(B*Math.PI/2)+x;for(let J=0,se=j.length;J<se;J++){let re=K(j[J],ie[J],k);ee(re.x,re.y,h+U)}for(let J=0,se=P.length;J<se;J++){let re=P[J];ue=ae[J];for(let we=0,ye=re.length;we<ye;we++){let C=K(re[we],ue[we],k);y?ee(C.x,C.y+_[u-1].y,_[u-1].x+U):ee(C.x,C.y,h+U)}}}Z(),I();function Z(){let W=s.length/3;if(d){let B=0,U=O*B;for(let k=0;k<Ce;k++){let J=Be[k];he(J[2]+U,J[1]+U,J[0]+U)}B=u+g*2,U=O*B;for(let k=0;k<Ce;k++){let J=Be[k];he(J[0]+U,J[1]+U,J[2]+U)}}else{for(let B=0;B<Ce;B++){let U=Be[B];he(U[2],U[1],U[0])}for(let B=0;B<Ce;B++){let U=Be[B];he(U[0]+O*u,U[1]+O*u,U[2]+O*u)}}i.addGroup(W,s.length/3-W,0)}function I(){let W=s.length/3,B=0;Y(j,B),B+=j.length;for(let U=0,k=P.length;U<k;U++){let J=P[U];Y(J,B),B+=J.length}i.addGroup(W,s.length/3-W,1)}function Y(W,B){let U=W.length;for(;--U>=0;){let k=U,J=U-1;J<0&&(J=W.length-1);for(let se=0,re=u+g*2;se<re;se++){let we=O*se,ye=O*(se+1),C=B+k+we,v=B+J+we,V=B+J+ye,$=B+k+ye;Ie(C,v,V,$)}}}function ee(W,B,U){c.push(W),c.push(B),c.push(U)}function he(W,B,U){Ve(W),Ve(B),Ve(U);let k=s.length/3,J=b.generateTopUV(i,s,k-3,k-2,k-1);T(J[0]),T(J[1]),T(J[2])}function Ie(W,B,U,k){Ve(W),Ve(B),Ve(k),Ve(B),Ve(U),Ve(k);let J=s.length/3,se=b.generateSideWallUV(i,s,J-6,J-3,J-2,J-1);T(se[0]),T(se[1]),T(se[3]),T(se[1]),T(se[2]),T(se[3])}function Ve(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function T(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return h0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pa[s.type]().fromJSON(s)),new n(i,e.options)}},u0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new fe(r,o),new fe(a,c),new fe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new fe(o,1-c),new fe(l,1-h),new fe(d,1-m),new fe(x,1-p)]:[new fe(a,1-c),new fe(u,1-h),new fe(f,1-m),new fe(g,1-p)]}};function h0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dn=class n extends Et{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,d=new fe,f=new D,m=new D,x=new D,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let _=i+b*u*s,y=Math.sin(_),E=Math.cos(_);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*y,h.y=e[A].y,h.z=e[A].x*E,o.push(h.x,h.y,h.z),d.x=b/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=c[3*A+0]*y,L=c[3*A+1],S=c[3*A+0]*E;l.push(R,L,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,E=y,A=y+e.length,R=y+e.length+1,L=y+1;r.push(E,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*d-o;for(let _=0;_<l;_++){let y=_*h-r;m.push(y,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let _=b+l*p,y=b+l*(p+1),E=b+1+l*(p+1),A=b+1+l*p;f.push(_,y,A),f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class n extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],_=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let A=E/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(A+y,1-_),b.push(l++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=u[p][b+1],y=u[p][b],E=u[p+1][b],A=u[p+1][b+1];(p!==0||o>0)&&f.push(_,y,A),(p!==i-1||c<Math.PI)&&f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ro=class n extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new D,h=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mi=class n extends Et{constructor(e=new jr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new fe,u=new D,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),p()}function g(_){u=e.getPointAt(_/t,u);let y=o.normals[_],E=o.binormals[_];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,L=Math.sin(R),S=-Math.cos(R);c.x=S*y.x+L*E.x,c.y=S*y.y+L*E.y,c.z=S*y.z+L*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let E=(s+1)*(_-1)+(y-1),A=(s+1)*_+(y-1),R=(s+1)*_+y,L=(s+1)*(_-1)+y;m.push(E,A,L),m.push(A,R,L)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xt=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cr=class extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oo=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ga=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function d0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bl:r=e,a=2*t-i;break;case Ml:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bl:o=e,c=2*i-t;break;case Ml:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+b*o[l+E]+_*o[c+E]+y*o[h+E];return r}},_a=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},va=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&d0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=sa;var Fi=class extends mn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Fr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};ba.prototype.ValueTypeName="color";var Ma=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};Ma.prototype.ValueTypeName="number";var Sa=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ao=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends mn{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Fr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ld=new Ta,Ea=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},co=class extends ds{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yl=new tt,Nh=new D,Fh=new D,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=class extends lo{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},lr=class extends ds{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Oh=new tt,Ir=new D,_l=new D,Rl=class extends lo{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ir),_l.copy(i.position),_l.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_l),i.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Oh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,i.coordinateSystem,i.reversedDepth)}},Un=class extends ds{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fs=class extends Xr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends lo{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Aa=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jl="\\[\\]\\.:\\/",f0=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",p0="[^"+jl.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",Ql),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),_0=new RegExp("^"+m0+g0+x0+y0+"$"),v0=["material","materials","bones","map"],Pl=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){let t=_0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Pl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);function eu(n,e,t,i){let s=b0(i);switch(t){case Hl:return n*e;case Ga:return n*e/s.components*s.byteLength;case Wa:return n*e/s.components*s.byteLength;case Wl:return n*e*2/s.components*s.byteLength;case Xa:return n*e*2/s.components*s.byteLength;case Gl:return n*e*3/s.components*s.byteLength;case Mn:return n*e*4/s.components*s.byteLength;case qa:return n*e*4/s.components*s.byteLength;case fo:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(n,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(n,8)*Math.max(e,8)/2;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(n){switch(n){case gn:case Bl:return{byteLength:1,components:1};case ur:case kl:case ki:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Bi:case za:case Nn:return{byteLength:4,components:1};case zl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function C0(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,t1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:R0,alphahash_pars_fragment:I0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:U0,aomap_fragment:N0,aomap_pars_fragment:F0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:z0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:$0,color_vertex:K0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:bg,envmap_vertex:hg,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:cx,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:hx,shadowmap_vertex:dx,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:yx,specularmap_pars_fragment:_x,tonemapping_fragment:vx,tonemapping_pars_fragment:bx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:wx,uv_pars_vertex:Tx,uv_vertex:Ex,worldpos_vertex:Ax,background_vert:Cx,background_frag:Rx,backgroundCube_vert:Ix,backgroundCube_frag:Px,cube_vert:Lx,cube_frag:Dx,depth_vert:Ux,depth_frag:Nx,distanceRGBA_vert:Fx,distanceRGBA_frag:Ox,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:zx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:e1,meshtoon_frag:t1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},Me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Zn={basic:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Gt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Gt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Gt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Gt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Gt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Gt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Gt([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Gt([Me.lights,Me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Zn.physical={uniforms:Gt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Sc={r:0,b:0,g:0},ys=new rn,c1=new tt;function l1(n,e,t,i,s,r,o){let a=new Xe(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,E=m(_);E===null?p(a,c):E&&E.isColor&&(p(E,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let E=m(y);E&&(E.isCubeTexture||E.mapping===uo)?(u===void 0&&(u=new je(new Dt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:xs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(ys)),u.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,(h!==E||d!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new je(new Ot(2,2),new Ft({name:"BackgroundMaterial",uniforms:xs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Sc,$l(n)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,y,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:b}}function u1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,P,N,H,q){let j=!1,K=h(H,N,P);r!==K&&(r=K,l(r.object)),j=f(M,H,N,q),j&&m(M,H,N,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(M,P,N,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,N){let H=N.wireframe===!0,q=i[M.id];q===void 0&&(q={},i[M.id]=q);let j=q[P.id];j===void 0&&(j={},q[P.id]=j);let K=j[H];return K===void 0&&(K=d(c()),j[H]=K),K}function d(M){let P=[],N=[],H=[];for(let q=0;q<t;q++)P[q]=0,N[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,P,N,H){let q=r.attributes,j=P.attributes,K=0,O=N.getAttributes();for(let z in O)if(O[z].location>=0){let ae=q[z],ue=j[z];if(ue===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ae===void 0||ae.attribute!==ue||ue&&ae.data!==ue.data)return!0;K++}return r.attributesNum!==K||r.index!==H}function m(M,P,N,H){let q={},j=P.attributes,K=0,O=N.getAttributes();for(let z in O)if(O[z].location>=0){let ae=j[z];ae===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let ue={};ue.attribute=ae,ae&&ae.data&&(ue.data=ae.data),q[z]=ue,K++}r.attributes=q,r.attributesNum=K,r.index=H}function x(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){let N=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;N[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),q[M]!==P&&(n.vertexAttribDivisor(M,P),q[M]=P)}function b(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,H=P.length;N<H;N++)P[N]!==M[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function _(M,P,N,H,q,j,K){K===!0?n.vertexAttribIPointer(M,P,N,q,j):n.vertexAttribPointer(M,P,N,H,q,j)}function y(M,P,N,H){x();let q=H.attributes,j=N.getAttributes(),K=P.defaultAttributeValues;for(let O in j){let z=j[O];if(z.location>=0){let ie=q[O];if(ie===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let ae=ie.normalized,ue=ie.itemSize,be=e.get(ie);if(be===void 0)continue;let Be=be.buffer,Ce=be.type,ve=be.bytesPerElement,Z=Ce===n.INT||Ce===n.UNSIGNED_INT||ie.gpuType===za;if(ie.isInterleavedBufferAttribute){let I=ie.data,Y=I.stride,ee=ie.offset;if(I.isInstancedInterleavedBuffer){for(let he=0;he<z.locationSize;he++)p(z.location+he,I.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let he=0;he<z.locationSize;he++)g(z.location+he);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let he=0;he<z.locationSize;he++)_(z.location+he,ue/z.locationSize,Ce,ae,Y*ve,(ee+ue/z.locationSize*he)*ve,Z)}else{if(ie.isInstancedBufferAttribute){for(let I=0;I<z.locationSize;I++)p(z.location+I,ie.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let I=0;I<z.locationSize;I++)g(z.location+I);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let I=0;I<z.locationSize;I++)_(z.location+I,ue/z.locationSize,Ce,ae,ue*ve,ue/z.locationSize*I*ve,Z)}}else if(K!==void 0){let ae=K[O];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(z.location,ae);break;case 3:n.vertexAttrib3fv(z.location,ae);break;case 4:n.vertexAttrib4fv(z.location,ae);break;default:n.vertexAttrib1fv(z.location,ae)}}}}b()}function E(){L();for(let M in i){let P=i[M];for(let N in P){let H=P[N];for(let q in H)u(H[q].object),delete H[q];delete P[N]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let N in P){let H=P[N];for(let q in H)u(H[q].object),delete H[q];delete P[N]}delete i[M.id]}function R(M){for(let P in i){let N=i[P];if(N[M.id]===void 0)continue;let H=N[M.id];for(let q in H)u(H[q].object),delete H[q];delete N[M.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function h1(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function d1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!L)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function f1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let b=r?0:i,_=b*4,y=p.clippingState||null;c.value=y,y=u(m,d,_,f);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function p1(n){let e=new WeakMap;function t(o,a){return a===Oa?o.mapping=ps:a===Ba&&(o.mapping=ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===Ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ua(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var pr=4,Dd=[.125,.215,.35,.446,.526,.582],bs=20,tu=new fs,Ud=new Xe,nu=null,iu=0,su=0,ru=!1,vs=(1+Math.sqrt(5))/2,fr=1/vs,Nd=[new D(-vs,fr,0),new D(vs,fr,0),new D(-fr,0,vs),new D(fr,0,vs),new D(0,vs,-fr),new D(0,vs,fr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],m1=new D,gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=m1}=r;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:ki,format:Mn,colorSpace:rs,depthBuffer:!1},s=Fd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g1(r)),this._blurMaterial=x1(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,i,s,r){let c=new Pt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ud),h.toneMapping=yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Hr({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new je(new Dt,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Ud),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let E=this._cubeSize;wc(s,y*E,_>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,tu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nd[(s-r-1)%Nd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let p=[],b=0;for(let R=0;R<bs;++R){let L=R/x,S=Math.exp(-L*L/2);p.push(S),R===0?b+=S:R<g&&(b+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let y=this._sizeLods[s],E=3*y*(s>_-pr?s-_+pr:0),A=4*(this._cubeSize-y);wc(t,E,A,3*y,2*y),c.setRenderTarget(t),c.render(h,tu)}};function g1(n){let e=[],t=[],i=[],s=n,r=n-pr+1+Dd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-pr?c=Dd[o-n+pr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),_=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,L=A>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];b.set(S,x*m*A),_.set(d,g*m*A);let M=[A,A,A,A,A,A];y.set(M,p*m*A)}let E=new Et;E.setAttribute("position",new Lt(b,x)),E.setAttribute("uv",new Lt(_,g)),E.setAttribute("faceIndex",new Lt(y,p)),e.push(E),s>pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fd(n,e,t){let i=new fn(n,e,t);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function x1(n,e,t){let i=new Float32Array(bs),s=new D(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Od(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Bd(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function mu(){return`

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
	`}function y1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===Ba,u=c===ps||c===ms;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gr(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new gr(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function v1(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,y=b.length;_<y;_+=3){let E=b[_+0],A=b[_+1],R=b[_+2];d.push(E,A,A,R,R,E)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let E=_+0,A=_+1,R=_+2;d.push(E,A,A,R,R,E)}}else return;let g=new(Jl(d)?Wr:Gr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function b1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function M1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function S1(n,e,t){let i=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*E*4*h),R=new zr(A,y,E,h);R.type=Nn,R.needsUpdate=!0;let L=_*4;for(let M=0;M<h;M++){let P=g[M],N=p[M],H=b[M],q=y*E*4*M;for(let j=0;j<P.count;j++){let K=j*L;f===!0&&(s.fromBufferAttribute(P,j),A[q+K+0]=s.x,A[q+K+1]=s.y,A[q+K+2]=s.z,A[q+K+3]=0),m===!0&&(s.fromBufferAttribute(N,j),A[q+K+4]=s.x,A[q+K+5]=s.y,A[q+K+6]=s.z,A[q+K+7]=0),x===!0&&(s.fromBufferAttribute(H,j),A[q+K+8]=s.x,A[q+K+9]=s.y,A[q+K+10]=s.z,A[q+K+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new fe(y,E)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function w1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var sf=new $t,kd=new cs(1,1),rf=new zr,of=new aa,af=new qr,zd=[],Vd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Wd=new Float32Array(4);function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function R1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Wd.set(i),n.uniformMatrix2fv(this.addr,!1,Wd),Ct(t,i)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),Ct(t,i)}}function P1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),Ct(t,i)}}function L1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=Xl,r=kd):r=sf,t.setTexture2D(e||r,s)}function V1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||of,s)}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||af,s)}function G1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rf,s)}function W1(n){switch(n){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}function X1(n,e){n.uniform1fv(this.addr,e)}function q1(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function Y1(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function Z1(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function J1(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $1(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K1(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j1(n,e){n.uniform1iv(this.addr,e)}function Q1(n,e){n.uniform2iv(this.addr,e)}function ey(n,e){n.uniform3iv(this.addr,e)}function ty(n,e){n.uniform4iv(this.addr,e)}function ny(n,e){n.uniform1uiv(this.addr,e)}function iy(n,e){n.uniform2uiv(this.addr,e)}function sy(n,e){n.uniform3uiv(this.addr,e)}function ry(n,e){n.uniform4uiv(this.addr,e)}function oy(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||sf,r[o])}function ay(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||of,r[o])}function cy(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||af,r[o])}function ly(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rf,r[o])}function uy(n){switch(n){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return Z1;case 35674:return J1;case 35675:return $1;case 35676:return K1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}var au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W1(t.type)}},cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Xd(n,e){n.seq.push(e),n.map[e.id]=e}function hy(n,e,t){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),o=ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xd(t,l===void 0?new au(a,n,e):new cu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new lu(a),Xd(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var dy=37297,fy=0;function py(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Yd=new Ze;function my(n){it._getMatrix(Yd,it.workingColorSpace,n);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Or:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+py(n.getShaderSource(e),a)}else return r}function gy(n,e){let t=my(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xy(n,e){let t;switch(e){case od:t="Linear";break;case ad:t="Reinhard";break;case cd:t="Cineon";break;case ld:t="ACESFilmic";break;case hd:t="AgX";break;case dd:t="Neutral";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new D;function yy(){it.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function vy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function by(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xo(n){return n!==""}function Jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $d(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(n){return n.replace(My,wy)}var Sy=new Map;function wy(n,e){let t=Ke[e];if(t===void 0){let i=Sy.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return uu(t)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(n){return n.replace(Ty,Ey)}function Ey(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ay(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ca?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Cy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ry(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function Iy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fa:e="ENVMAP_BLENDING_MULTIPLY";break;case sd:e="ENVMAP_BLENDING_MIX";break;case rd:e="ENVMAP_BLENDING_ADD";break}return e}function Py(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ly(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ay(t),l=Cy(t),u=Ry(t),h=Iy(t),d=Py(t),f=_y(t),m=vy(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(g=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==yi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gy("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=uu(o),o=Jd(o,t),o=$d(o,t),a=uu(a),a=Jd(a,t),a=$d(a,t),o=Kd(o),a=Kd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,y=b+p+a,E=qd(s,s.VERTEX_SHADER,_),A=qd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(E)||"",q=s.getShaderInfoLog(A)||"",j=N.trim(),K=H.trim(),O=q.trim(),z=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let ae=Zd(s,E,"vertex"),ue=Zd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+ae+`
`+ue)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||O==="")&&(ie=!1);ie&&(P.diagnostics={runnable:z,programLog:j,vertexShader:{log:K,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(E),s.deleteShader(A),L=new mr(s,x),S=by(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,dy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Dy=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new du(e),t.set(e,i)),i}},du=class{constructor(e){this.id=Dy++,this.code=e,this.usedTimes=0}};function Uy(n,e,t,i,s,r,o){let a=new Vr,c=new hu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,P,N,H){let q=N.fog,j=H.geometry,K=S.isMeshStandardMaterial?N.environment:null,O=(S.isMeshStandardMaterial?t:e).get(S.envMap||K),z=O&&O.mapping===uo?O.image.height:null,ie=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ue=ae!==void 0?ae.length:0,be=0;j.morphAttributes.position!==void 0&&(be=1),j.morphAttributes.normal!==void 0&&(be=2),j.morphAttributes.color!==void 0&&(be=3);let Be,Ce,ve,Z;if(ie){let ot=Zn[ie];Be=ot.vertexShader,Ce=ot.fragmentShader}else Be=S.vertexShader,Ce=S.fragmentShader,c.update(S),ve=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let I=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ee=H.isInstancedMesh===!0,he=H.isBatchedMesh===!0,Ie=!!S.map,Ve=!!S.matcap,T=!!O,W=!!S.aoMap,B=!!S.lightMap,U=!!S.bumpMap,k=!!S.normalMap,J=!!S.displacementMap,se=!!S.emissiveMap,re=!!S.metalnessMap,we=!!S.roughnessMap,ye=S.anisotropy>0,C=S.clearcoat>0,v=S.dispersion>0,V=S.iridescence>0,$=S.sheen>0,oe=S.transmission>0,te=ye&&!!S.anisotropyMap,Re=C&&!!S.clearcoatMap,pe=C&&!!S.clearcoatNormalMap,Le=C&&!!S.clearcoatRoughnessMap,Pe=V&&!!S.iridescenceMap,de=V&&!!S.iridescenceThicknessMap,Se=$&&!!S.sheenColorMap,We=$&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Te=!!S.specularColorMap,Je=!!S.specularIntensityMap,F=oe&&!!S.transmissionMap,xe=oe&&!!S.thicknessMap,_e=!!S.gradientMap,Ue=!!S.alphaMap,me=S.alphaTest>0,le=!!S.alphaHash,Fe=!!S.extensions,Ye=yi;S.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let ht={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Be,fragmentShader:Ce,defines:S.defines,customVertexShaderID:ve,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:he,batchingColor:he&&H._colorsTexture!==null,instancing:ee,instancingColor:ee&&H.instanceColor!==null,instancingMorph:ee&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:I===null?n.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:Ve,envMap:T,envMapMode:T&&O.mapping,envMapCubeUVHeight:z,aoMap:W,lightMap:B,bumpMap:U,normalMap:k,displacementMap:d&&J,emissiveMap:se,normalMapObjectSpace:k&&S.normalMapType===gd,normalMapTangentSpace:k&&S.normalMapType===bc,metalnessMap:re,roughnessMap:we,anisotropy:ye,anisotropyMap:te,clearcoat:C,clearcoatMap:Re,clearcoatNormalMap:pe,clearcoatRoughnessMap:Le,dispersion:v,iridescence:V,iridescenceMap:Pe,iridescenceThicknessMap:de,sheen:$,sheenColorMap:Se,sheenRoughnessMap:We,specularMap:Oe,specularColorMap:Te,specularIntensityMap:Je,transmission:oe,transmissionMap:F,thicknessMap:xe,gradientMap:_e,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:Ue,alphaTest:me,alphaHash:le,combine:S.combine,mapUv:Ie&&x(S.map.channel),aoMapUv:W&&x(S.aoMap.channel),lightMapUv:B&&x(S.lightMap.channel),bumpMapUv:U&&x(S.bumpMap.channel),normalMapUv:k&&x(S.normalMap.channel),displacementMapUv:J&&x(S.displacementMap.channel),emissiveMapUv:se&&x(S.emissiveMap.channel),metalnessMapUv:re&&x(S.metalnessMap.channel),roughnessMapUv:we&&x(S.roughnessMap.channel),anisotropyMapUv:te&&x(S.anisotropyMap.channel),clearcoatMapUv:Re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:Te&&x(S.specularColorMap.channel),specularIntensityMapUv:Je&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:xe&&x(S.thicknessMap.channel),alphaMapUv:Ue&&x(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(k||ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(Ie||Ue),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===Bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=m[S.type],P;if(M){let N=Zn[M];P=Ad.clone(N.uniforms)}else P=S.uniforms;return P}function E(S,M){let P;for(let N=0,H=u.length;N<H;N++){let q=u[N];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Ly(n,M,S,r),u.push(P)),P}function A(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:L}}function Ny(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ef(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Fy),i.length>1&&i.sort(d||Qd),s.length>1&&s.sort(d||Qd)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Oy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ef,n.set(i,[o])):s>=r.length?(o=new ef,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function By(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Xe};break;case"SpotLight":t={position:new D,direction:new D,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function ky(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zy=0;function Vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hy(n){let e=new By,t=ky(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new tt,o=new tt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,_=0,y=0,E=0,A=0,R=0;l.sort(Vy);for(let S=0,M=l.length;S<M;S++){let P=l[S],N=P.color,H=P.intensity,q=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*H,h+=N.g*H,d+=N.b*H;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],H);R++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,z=t.get(P);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=P.shadow.matrix,b++}i.directional[f]=K,f++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(N).multiplyScalar(H),K.distance=q,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[x]=K;let O=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,O.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=O.matrix,P.castShadow){let z=t.get(P);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=j,y++}x++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(N).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=K,g++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let O=P.shadow,z=t.get(P);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=P.shadow.matrix,_++}i.point[m]=K,m++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[p]=K,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=R,i.version=zy++)}function c(l,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function tf(n){let e=new Hy(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tf(n),e.set(s,[a])):r>=o.length?(a=new tf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function qy(n,e,t){let i=new sr,s=new fe,r=new fe,o=new at,a=new ga({depthPacking:md}),c=new xa,l={},u=t.maxTextureSize,h={[hi]:Bt,[Bt]:hi,[qn]:qn},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let p=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(xi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==Xn&&this.type===Xn,q=p===Xn&&this.type!==Xn;for(let j=0,K=A.length;j<K;j++){let O=A[j],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ie=z.getFrameExtents();if(s.multiply(ie),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y)),z.map===null||H===!0||q===!0){let ue=this.type!==Xn?{minFilter:sn,magFilter:sn}:{};z.map!==null&&z.map.dispose(),z.map=new fn(s.x,s.y,ue),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ae=z.getViewportCount();for(let ue=0;ue<ae;ue++){let be=z.getViewport(ue);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),N.viewport(o),z.updateMatrices(O,ue),i=z.getFrustum(),y(R,L,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Xn&&b(z,L),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,P)};function b(A,R){let L=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,L,f,x,null)}function _(A,R,L,S){let M=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=M.uuid,H=R.uuid,q=l[N];q===void 0&&(q={},l[N]=q);let j=q[H];j===void 0&&(j=M.clone(),q[H]=j,R.addEventListener("dispose",E)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Xn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=L}return M}function y(A,R,L,S,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Xn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let H=e.update(A),q=A.material;if(Array.isArray(q)){let j=H.groups;for(let K=0,O=j.length;K<O;K++){let z=j[K],ie=q[z.materialIndex];if(ie&&ie.visible){let ae=_(A,ie,S,M);A.onBeforeShadow(n,A,R,L,H,ae,z),n.renderBufferDirect(L,null,H,ae,A,z),A.onAfterShadow(n,A,R,L,H,ae,z)}}}else if(q.visible){let j=_(A,q,S,M);A.onBeforeShadow(n,A,R,L,H,j,null),n.renderBufferDirect(L,null,H,j,A,null),A.onAfterShadow(n,A,R,L,H,j,null)}}let N=A.children;for(let H=0,q=N.length;H<q;H++)y(N[H],R,L,S,M)}function E(A){A.target.removeEventListener("dispose",E);for(let L in l){let S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Yy={[Ra]:Ia,[Pa]:Ua,[La]:Na,[is]:Da,[Ia]:Ra,[Ua]:Pa,[Na]:La,[Da]:is};function Zy(n,e){function t(){let F=!1,xe=new at,_e=null,Ue=new at(0,0,0,0);return{setMask:function(me){_e!==me&&!F&&(n.colorMask(me,me,me,me),_e=me)},setLocked:function(me){F=me},setClear:function(me,le,Fe,Ye,ht){ht===!0&&(me*=Ye,le*=Ye,Fe*=Ye),xe.set(me,le,Fe,Ye),Ue.equals(xe)===!1&&(n.clearColor(me,le,Fe,Ye),Ue.copy(xe))},reset:function(){F=!1,_e=null,Ue.set(-1,0,0,0)}}}function i(){let F=!1,xe=!1,_e=null,Ue=null,me=null;return{setReversed:function(le){if(xe!==le){let Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return xe},setTest:function(le){le?I(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(le){_e!==le&&!F&&(n.depthMask(le),_e=le)},setFunc:function(le){if(xe&&(le=Yy[le]),Ue!==le){switch(le){case Ra:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=le}},setLocked:function(le){F=le},setClear:function(le){me!==le&&(xe&&(le=1-le),n.clearDepth(le),me=le)},reset:function(){F=!1,_e=null,Ue=null,me=null,xe=!1}}}function s(){let F=!1,xe=null,_e=null,Ue=null,me=null,le=null,Fe=null,Ye=null,ht=null;return{setTest:function(ot){F||(ot?I(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(ot){xe!==ot&&!F&&(n.stencilMask(ot),xe=ot)},setFunc:function(ot,ni,Vn){(_e!==ot||Ue!==ni||me!==Vn)&&(n.stencilFunc(ot,ni,Vn),_e=ot,Ue=ni,me=Vn)},setOp:function(ot,ni,Vn){(le!==ot||Fe!==ni||Ye!==Vn)&&(n.stencilOp(ot,ni,Vn),le=ot,Fe=ni,Ye=Vn)},setLocked:function(ot){F=ot},setClear:function(ot){ht!==ot&&(n.clearStencil(ot),ht=ot)},reset:function(){F=!1,xe=null,_e=null,Ue=null,me=null,le=null,Fe=null,Ye=null,ht=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,y=null,E=null,A=null,R=new Xe(0,0,0),L=0,S=!1,M=null,P=null,N=null,H=null,q=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,O=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),K=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),K=O>=2);let ie=null,ae={},ue=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Be=new at().fromArray(ue),Ce=new at().fromArray(be);function ve(F,xe,_e,Ue){let me=new Uint8Array(4),le=n.createTexture();n.bindTexture(F,le),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<_e;Fe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(xe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return le}let Z={};Z[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(n.DEPTH_TEST),o.setFunc(is),U(!1),k(Ll),I(n.CULL_FACE),W(xi);function I(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Y(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ee(F,xe){return h[F]!==xe?(n.bindFramebuffer(F,xe),h[F]=xe,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=xe),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function he(F,xe){let _e=f,Ue=!1;if(F){_e=d.get(xe),_e===void 0&&(_e=[],d.set(xe,_e));let me=F.textures;if(_e.length!==me.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Fe=me.length;le<Fe;le++)_e[le]=n.COLOR_ATTACHMENT0+le;_e.length=me.length,Ue=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(_e)}function Ie(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let Ve={[Di]:n.FUNC_ADD,[Vh]:n.FUNC_SUBTRACT,[Hh]:n.FUNC_REVERSE_SUBTRACT};Ve[Gh]=n.MIN,Ve[Wh]=n.MAX;let T={[Xh]:n.ZERO,[qh]:n.ONE,[Yh]:n.SRC_COLOR,[ta]:n.SRC_ALPHA,[Qh]:n.SRC_ALPHA_SATURATE,[Kh]:n.DST_COLOR,[Jh]:n.DST_ALPHA,[Zh]:n.ONE_MINUS_SRC_COLOR,[na]:n.ONE_MINUS_SRC_ALPHA,[jh]:n.ONE_MINUS_DST_COLOR,[$h]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function W(F,xe,_e,Ue,me,le,Fe,Ye,ht,ot){if(F===xi){x===!0&&(Y(n.BLEND),x=!1);return}if(x===!1&&(I(n.BLEND),x=!0),F!==zh){if(F!==g||ot!==S){if((p!==Di||y!==Di)&&(n.blendEquation(n.FUNC_ADD),p=Di,y=Di),ot)switch(F){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFunc(n.ONE,n.ONE);break;case Nl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,_=null,E=null,A=null,R.set(0,0,0),L=0,g=F,S=ot}return}me=me||xe,le=le||_e,Fe=Fe||Ue,(xe!==p||me!==y)&&(n.blendEquationSeparate(Ve[xe],Ve[me]),p=xe,y=me),(_e!==b||Ue!==_||le!==E||Fe!==A)&&(n.blendFuncSeparate(T[_e],T[Ue],T[le],T[Fe]),b=_e,_=Ue,E=le,A=Fe),(Ye.equals(R)===!1||ht!==L)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ht),R.copy(Ye),L=ht),g=F,S=!1}function B(F,xe){F.side===qn?Y(n.CULL_FACE):I(n.CULL_FACE);let _e=F.side===Bt;xe&&(_e=!_e),U(_e),F.blending===ns&&F.transparent===!1?W(xi):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ue=F.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?I(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function U(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function k(F){F!==Bh?(I(n.CULL_FACE),F!==P&&(F===Ll?n.cullFace(n.BACK):F===kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),P=F}function J(F){F!==N&&(K&&n.lineWidth(F),N=F)}function se(F,xe,_e){F?(I(n.POLYGON_OFFSET_FILL),(H!==xe||q!==_e)&&(n.polygonOffset(xe,_e),H=xe,q=_e)):Y(n.POLYGON_OFFSET_FILL)}function re(F){F?I(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function we(F){F===void 0&&(F=n.TEXTURE0+j-1),ie!==F&&(n.activeTexture(F),ie=F)}function ye(F,xe,_e){_e===void 0&&(ie===null?_e=n.TEXTURE0+j-1:_e=ie);let Ue=ae[_e];Ue===void 0&&(Ue={type:void 0,texture:void 0},ae[_e]=Ue),(Ue.type!==F||Ue.texture!==xe)&&(ie!==_e&&(n.activeTexture(_e),ie=_e),n.bindTexture(F,xe||Z[F]),Ue.type=F,Ue.texture=xe)}function C(){let F=ae[ie];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(F){Be.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function We(F){Ce.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Ce.copy(F))}function Oe(F,xe){let _e=l.get(xe);_e===void 0&&(_e=new WeakMap,l.set(xe,_e));let Ue=_e.get(F);Ue===void 0&&(Ue=n.getUniformBlockIndex(xe,F.name),_e.set(F,Ue))}function Te(F,xe){let Ue=l.get(xe).get(F);c.get(xe)!==Ue&&(n.uniformBlockBinding(xe,Ue,F.__bindingPointIndex),c.set(xe,Ue))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ae={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,y=null,E=null,A=null,R=new Xe(0,0,0),L=0,S=!1,M=null,P=null,N=null,H=null,q=null,Be.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:Y,bindFramebuffer:ee,drawBuffers:he,useProgram:Ie,setBlending:W,setMaterial:B,setFlipSided:U,setCullFace:k,setLineWidth:J,setPolygonOffset:se,setScissorTest:re,activeTexture:we,bindTexture:ye,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:Pe,texImage3D:de,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:pe,texStorage3D:Le,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:te,compressedTexSubImage3D:Re,scissor:Se,viewport:We,reset:Je}}function Jy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,v){return f?new OffscreenCanvas(C,v):kr("canvas")}function x(C,v,V){let $=1,oe=ye(C);if((oe.width>V||oe.height>V)&&($=V/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let te=Math.floor($*oe.width),Re=Math.floor($*oe.height);h===void 0&&(h=m(te,Re));let pe=v?m(te,Re):h;return pe.width=te,pe.height=Re,pe.getContext("2d").drawImage(C,0,0,te,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+Re+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,v,V,$,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=v;if(v===n.RED&&(V===n.FLOAT&&(te=n.R32F),V===n.HALF_FLOAT&&(te=n.R16F),V===n.UNSIGNED_BYTE&&(te=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.R8UI),V===n.UNSIGNED_SHORT&&(te=n.R16UI),V===n.UNSIGNED_INT&&(te=n.R32UI),V===n.BYTE&&(te=n.R8I),V===n.SHORT&&(te=n.R16I),V===n.INT&&(te=n.R32I)),v===n.RG&&(V===n.FLOAT&&(te=n.RG32F),V===n.HALF_FLOAT&&(te=n.RG16F),V===n.UNSIGNED_BYTE&&(te=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RG8UI),V===n.UNSIGNED_SHORT&&(te=n.RG16UI),V===n.UNSIGNED_INT&&(te=n.RG32UI),V===n.BYTE&&(te=n.RG8I),V===n.SHORT&&(te=n.RG16I),V===n.INT&&(te=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGB8UI),V===n.UNSIGNED_SHORT&&(te=n.RGB16UI),V===n.UNSIGNED_INT&&(te=n.RGB32UI),V===n.BYTE&&(te=n.RGB8I),V===n.SHORT&&(te=n.RGB16I),V===n.INT&&(te=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),V===n.UNSIGNED_INT&&(te=n.RGBA32UI),V===n.BYTE&&(te=n.RGBA8I),V===n.SHORT&&(te=n.RGBA16I),V===n.INT&&(te=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),v===n.RGBA){let Re=oe?Or:it.getTransfer($);V===n.FLOAT&&(te=n.RGBA32F),V===n.HALF_FLOAT&&(te=n.RGBA16F),V===n.UNSIGNED_BYTE&&(te=Re===ct?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(C,v){let V;return C?v===null||v===Bi||v===hr?V=n.DEPTH24_STENCIL8:v===Nn?V=n.DEPTH32F_STENCIL8:v===ur&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Bi||v===hr?V=n.DEPTH_COMPONENT24:v===Nn?V=n.DEPTH_COMPONENT32F:v===ur&&(V=n.DEPTH_COMPONENT16),V}function E(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=C.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&u.delete(v)}function R(C){let v=C.target;v.removeEventListener("dispose",R),M(v)}function L(C){let v=i.get(C);if(v.__webglInit===void 0)return;let V=C.source,$=d.get(V);if($){let oe=$[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(C),Object.keys($).length===0&&d.delete(V)}i.remove(C)}function S(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let V=C.source,$=d.get(V);delete $[v.__cacheKey],o.memory.textures--}function M(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let oe=0;oe<v.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(v.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=C.textures;for(let $=0,oe=V.length;$<oe;$++){let te=i.get(V[$]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(C)}let P=0;function N(){P=0}function H(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function q(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function j(C,v){let V=i.get(C);if(C.isVideoTexture&&re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,C,v);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function K(C,v){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Z(V,C,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function O(C,v){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Z(V,C,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function z(C,v){let V=i.get(C);if(C.version>0&&V.__version!==C.version){I(V,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let ie={[ss]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},ae={[sn]:n.NEAREST,[fd]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},ue={[xd]:n.NEVER,[Sd]:n.ALWAYS,[yd]:n.LESS,[Xl]:n.LEQUAL,[_d]:n.EQUAL,[Md]:n.GEQUAL,[vd]:n.GREATER,[bd]:n.NOTEQUAL};function be(C,v){if(v.type===Nn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Nt||v.magFilter===ka||v.magFilter===ho||v.magFilter===Yn||v.minFilter===Nt||v.minFilter===ka||v.minFilter===ho||v.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ie[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ie[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ae[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ae[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==ho&&v.minFilter!==Yn||v.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Be(C,v){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));let $=v.source,oe=d.get($);oe===void 0&&(oe={},d.set($,oe));let te=q(v);if(te!==C.__cacheKey){oe[te]===void 0&&(oe[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[te].usedTimes++;let Re=oe[C.__cacheKey];Re!==void 0&&(oe[C.__cacheKey].usedTimes--,Re.usedTimes===0&&S(v)),C.__cacheKey=te,C.__webglTexture=oe[te].texture}return V}function Ce(C,v,V){return Math.floor(Math.floor(C/V)/v)}function ve(C,v,V,$){let te=C.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,$,v.data);else{te.sort((de,Se)=>de.start-Se.start);let Re=0;for(let de=1;de<te.length;de++){let Se=te[Re],We=te[de],Oe=Se.start+Se.count,Te=Ce(We.start,v.width,4),Je=Ce(Se.start,v.width,4);We.start<=Oe+1&&Te===Je&&Ce(We.start+We.count-1,v.width,4)===Te?Se.count=Math.max(Se.count,We.start+We.count-Se.start):(++Re,te[Re]=We)}te.length=Re+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let de=0,Se=te.length;de<Se;de++){let We=te[de],Oe=Math.floor(We.start/4),Te=Math.ceil(We.count/4),Je=Oe%v.width,F=Math.floor(Oe/v.width),xe=Te,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Je,F,xe,_e,V,$,v.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Z(C,v,V){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let oe=Be(C,v),te=v.source;t.bindTexture($,C.__webglTexture,n.TEXTURE0+V);let Re=i.get(te);if(te.version!==Re.__version||oe===!0){t.activeTexture(n.TEXTURE0+V);let pe=it.getPrimaries(it.workingColorSpace),Le=v.colorSpace===Fn?null:it.getPrimaries(v.colorSpace),Pe=v.colorSpace===Fn||pe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let de=x(v.image,!1,s.maxTextureSize);de=we(v,de);let Se=r.convert(v.format,v.colorSpace),We=r.convert(v.type),Oe=_(v.internalFormat,Se,We,v.colorSpace,v.isVideoTexture);be($,v);let Te,Je=v.mipmaps,F=v.isVideoTexture!==!0,xe=Re.__version===void 0||oe===!0,_e=te.dataReady,Ue=E(v,de);if(v.isDepthTexture)Oe=y(v.format===dr,v.type),xe&&(F?t.texStorage2D(n.TEXTURE_2D,1,Oe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,We,null));else if(v.isDataTexture)if(Je.length>0){F&&xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Oe,Je[0].width,Je[0].height);for(let me=0,le=Je.length;me<le;me++)Te=Je[me],F?_e&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Se,We,Te.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Se,We,Te.data);v.generateMipmaps=!1}else F?(xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Oe,de.width,de.height),_e&&ve(v,de,Se,We)):t.texImage2D(n.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,We,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Oe,Je[0].width,Je[0].height,de.depth);for(let me=0,le=Je.length;me<le;me++)if(Te=Je[me],v.format!==Mn)if(Se!==null)if(F){if(_e)if(v.layerUpdates.size>0){let Fe=eu(Te.width,Te.height,v.format,v.type);for(let Ye of v.layerUpdates){let ht=Te.data.subarray(Ye*Fe/Te.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ye,Te.width,Te.height,1,Se,ht)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Te.width,Te.height,de.depth,Se,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Te.width,Te.height,de.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Te.width,Te.height,de.depth,Se,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Te.width,Te.height,de.depth,0,Se,We,Te.data)}else{F&&xe&&t.texStorage2D(n.TEXTURE_2D,Ue,Oe,Je[0].width,Je[0].height);for(let me=0,le=Je.length;me<le;me++)Te=Je[me],v.format!==Mn?Se!==null?F?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Se,We,Te.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Se,We,Te.data)}else if(v.isDataArrayTexture)if(F){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Oe,de.width,de.height,de.depth),_e)if(v.layerUpdates.size>0){let me=eu(de.width,de.height,v.format,v.type);for(let le of v.layerUpdates){let Fe=de.data.subarray(le*me/de.data.BYTES_PER_ELEMENT,(le+1)*me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,de.width,de.height,1,Se,We,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,We,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,de.width,de.height,de.depth,0,Se,We,de.data);else if(v.isData3DTexture)F?(xe&&t.texStorage3D(n.TEXTURE_3D,Ue,Oe,de.width,de.height,de.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,We,de.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,de.width,de.height,de.depth,0,Se,We,de.data);else if(v.isFramebufferTexture){if(xe)if(F)t.texStorage2D(n.TEXTURE_2D,Ue,Oe,de.width,de.height);else{let me=de.width,le=de.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,Oe,me,le,0,Se,We,null),me>>=1,le>>=1}}else if(Je.length>0){if(F&&xe){let me=ye(Je[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Oe,me.width,me.height)}for(let me=0,le=Je.length;me<le;me++)Te=Je[me],F?_e&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Se,We,Te):t.texImage2D(n.TEXTURE_2D,me,Oe,Se,We,Te);v.generateMipmaps=!1}else if(F){if(xe){let me=ye(de);t.texStorage2D(n.TEXTURE_2D,Ue,Oe,me.width,me.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,We,de)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Se,We,de);g(v)&&p($),Re.__version=te.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function I(C,v,V){if(v.image.length!==6)return;let $=Be(C,v),oe=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let te=i.get(oe);if(oe.version!==te.__version||$===!0){t.activeTexture(n.TEXTURE0+V);let Re=it.getPrimaries(it.workingColorSpace),pe=v.colorSpace===Fn?null:it.getPrimaries(v.colorSpace),Le=v.colorSpace===Fn||Re===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Pe=v.isCompressedTexture||v.image[0].isCompressedTexture,de=v.image[0]&&v.image[0].isDataTexture,Se=[];for(let le=0;le<6;le++)!Pe&&!de?Se[le]=x(v.image[le],!0,s.maxCubemapSize):Se[le]=de?v.image[le].image:v.image[le],Se[le]=we(v,Se[le]);let We=Se[0],Oe=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),Je=_(v.internalFormat,Oe,Te,v.colorSpace),F=v.isVideoTexture!==!0,xe=te.__version===void 0||$===!0,_e=oe.dataReady,Ue=E(v,We);be(n.TEXTURE_CUBE_MAP,v);let me;if(Pe){F&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Je,We.width,We.height);for(let le=0;le<6;le++){me=Se[le].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let Ye=me[Fe];v.format!==Mn?Oe!==null?F?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,Ye.width,Ye.height,Oe,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,Ye.width,Ye.height,Oe,Te,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Je,Ye.width,Ye.height,0,Oe,Te,Ye.data)}}}else{if(me=v.mipmaps,F&&xe){me.length>0&&Ue++;let le=ye(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Je,le.width,le.height)}for(let le=0;le<6;le++)if(de){F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Se[le].width,Se[le].height,Oe,Te,Se[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Se[le].width,Se[le].height,0,Oe,Te,Se[le].data);for(let Fe=0;Fe<me.length;Fe++){let ht=me[Fe].image[le].image;F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,ht.width,ht.height,Oe,Te,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Je,ht.width,ht.height,0,Oe,Te,ht.data)}}else{F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe,Te,Se[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Oe,Te,Se[le]);for(let Fe=0;Fe<me.length;Fe++){let Ye=me[Fe];F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,Oe,Te,Ye.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Je,Oe,Te,Ye.image[le])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),te.__version=oe.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Y(C,v,V,$,oe,te){let Re=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Le=_(V.internalFormat,Re,pe,V.colorSpace),Pe=i.get(v),de=i.get(V);if(de.__renderTarget=v,!Pe.__hasExternalTextures){let Se=Math.max(1,v.width>>te),We=Math.max(1,v.height>>te);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,Le,Se,We,v.depth,0,Re,pe,null):t.texImage2D(oe,te,Le,Se,We,0,Re,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,oe,de.__webglTexture,0,J(v)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,oe,de.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(C,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let $=v.depthTexture,oe=$&&$.isDepthTexture?$.type:null,te=y(v.stencilBuffer,oe),Re=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=J(v);se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,te,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,C)}else{let $=v.textures;for(let oe=0;oe<$.length;oe++){let te=$[oe],Re=r.convert(te.format,te.colorSpace),pe=r.convert(te.type),Le=_(te.internalFormat,Re,pe,te.colorSpace),Pe=J(v);V&&se(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Le,v.width,v.height):se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Le,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Le,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);let oe=$.__webglTexture,te=J(v);if(v.depthTexture.format===Qs)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(v.depthTexture.format===dr)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let v=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=$}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?he(v.__webglFramebuffer[0],C):he(v.__webglFramebuffer,C)}else if(V){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),ee(v.__webglDepthbuffer[$],C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,te)}}else{let $=C.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ee(v.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(C,v,V){let $=i.get(C);v!==void 0&&Y($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ie(C)}function T(C){let v=C.texture,V=i.get(C),$=i.get(v);C.addEventListener("dispose",R);let oe=C.textures,te=C.isWebGLCubeRenderTarget===!0,Re=oe.length>1;if(Re||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++),te){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Le=0;Le<v.mipmaps.length;Le++)V.__webglFramebuffer[pe][Le]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<v.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Re)for(let pe=0,Le=oe.length;pe<Le;pe++){let Pe=i.get(oe[pe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){let Le=oe[pe];V.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);let Pe=r.convert(Le.format,Le.colorSpace),de=r.convert(Le.type),Se=_(Le.internalFormat,Pe,de,Le.colorSpace,C.isXRRenderTarget===!0),We=J(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Se,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),be(n.TEXTURE_CUBE_MAP,v);for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)Y(V.__webglFramebuffer[pe][Le],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le);else Y(V.__webglFramebuffer[pe],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,Le=oe.length;pe<Le;pe++){let Pe=oe[pe],de=i.get(Pe),Se=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),be(Se,Pe),Y(V.__webglFramebuffer,C,Pe,n.COLOR_ATTACHMENT0+pe,Se,0),g(Pe)&&p(Se)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),be(pe,v),v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)Y(V.__webglFramebuffer[Le],C,v,n.COLOR_ATTACHMENT0,pe,Le);else Y(V.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,pe,0);g(v)&&p(pe),t.unbindTexture()}C.depthBuffer&&Ie(C)}function W(C){let v=C.textures;for(let V=0,$=v.length;V<$;V++){let oe=v[V];if(g(oe)){let te=b(C),Re=i.get(oe).__webglTexture;t.bindTexture(te,Re),p(te),t.unbindTexture()}}}let B=[],U=[];function k(C){if(C.samples>0){if(se(C)===!1){let v=C.textures,V=C.width,$=C.height,oe=n.COLOR_BUFFER_BIT,te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(C),pe=v.length>1;if(pe)for(let Pe=0;Pe<v.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Le=C.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<v.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);let de=i.get(v[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,oe,n.NEAREST),c===!0&&(B.length=0,U.length=0,B.push(n.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(B.push(te),U.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Pe=0;Pe<v.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);let de=i.get(v[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function J(C){return Math.min(s.maxSamples,C.samples)}function se(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function re(C){let v=o.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function we(C,v){let V=C.colorSpace,$=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==rs&&V!==Fn&&(it.getTransfer(V)===ct?($!==Mn||oe!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Ve,this.setupRenderTarget=T,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=se}function $y(n,e){function t(i,s=Fn){let r,o=it.getTransfer(s);if(i===gn)return n.UNSIGNED_BYTE;if(i===Va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bl)return n.BYTE;if(i===kl)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===za)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===Hl)return n.ALPHA;if(i===Gl)return n.RGB;if(i===Mn)return n.RGBA;if(i===Qs)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===Ga)return n.RED;if(i===Wa)return n.RED_INTEGER;if(i===Wl)return n.RG;if(i===Xa)return n.RG_INTEGER;if(i===qa)return n.RGBA_INTEGER;if(i===fo||i===po||i===mo||i===go)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===Za||i===Ja||i===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===ja||i===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ka||i===ja)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===cc||i===lc||i===uc||i===hc||i===dc||i===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===yc||i===_c||i===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:Ky,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new fu,p={},b=t.getContextAttributes(),_=null,y=null,E=[],A=[],R=new fe,L=null,S=new Pt;S.viewport=new at;let M=new Pt;M.viewport=new at;let P=[S,M],N=new Aa,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let I=E[Z];return I===void 0&&(I=new nr,E[Z]=I),I.getTargetRaySpace()},this.getControllerGrip=function(Z){let I=E[Z];return I===void 0&&(I=new nr,E[Z]=I),I.getGripSpace()},this.getHand=function(Z){let I=E[Z];return I===void 0&&(I=new nr,E[Z]=I),I.getHandSpace()};function j(Z){let I=A.indexOf(Z.inputSource);if(I===-1)return;let Y=E[I];Y!==void 0&&(Y.update(Z.inputSource,Z.frame,l||o),Y.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<E.length;Z++){let I=A[Z];I!==null&&(A[Z]=null,E[Z].disconnect(I))}H=null,q=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),f=null,d=null,h=null,s=null,y=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",K),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ee=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=b.stencil?dr:Qs,ee=b.stencil?hr:Bi);let Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fn(d.textureWidth,d.textureHeight,{format:Mn,type:gn,depthTexture:new cs(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fn(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Z){for(let I=0;I<Z.removed.length;I++){let Y=Z.removed[I],ee=A.indexOf(Y);ee>=0&&(A[ee]=null,E[ee].disconnect(Y))}for(let I=0;I<Z.added.length;I++){let Y=Z.added[I],ee=A.indexOf(Y);if(ee===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=A.length){A.push(Y),ee=Ie;break}else if(A[Ie]===null){A[Ie]=Y,ee=Ie;break}if(ee===-1)break}let he=E[ee];he&&he.connect(Y)}}let z=new D,ie=new D;function ae(Z,I,Y){z.setFromMatrixPosition(I.matrixWorld),ie.setFromMatrixPosition(Y.matrixWorld);let ee=z.distanceTo(ie),he=I.projectionMatrix.elements,Ie=Y.projectionMatrix.elements,Ve=he[14]/(he[10]-1),T=he[14]/(he[10]+1),W=(he[9]+1)/he[5],B=(he[9]-1)/he[5],U=(he[8]-1)/he[0],k=(Ie[8]+1)/Ie[0],J=Ve*U,se=Ve*k,re=ee/(-U+k),we=re*-U;if(I.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(re),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),he[10]===-1)Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let ye=Ve+re,C=T+re,v=J-we,V=se+(ee-we),$=W*T/C*ye,oe=B*T/C*ye;Z.projectionMatrix.makePerspective(v,V,$,oe,ye,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,I){I===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(I.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let I=Z.near,Y=Z.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),N.near=M.near=S.near=I,N.far=M.far=S.far=Y,(H!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,q=N.far),N.layers.mask=Z.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let ee=Z.parent,he=N.cameras;ue(N,ee);for(let Ie=0;Ie<he.length;Ie++)ue(he[Ie],ee);he.length===2?ae(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),be(Z,N,ee)};function be(Z,I,Y){Y===null?Z.matrix.copy(I.matrixWorld):(Z.matrix.copy(Y.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(I.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let Be=null;function Ce(Z,I){if(u=I.getViewerPose(l||o),m=I,u!==null){let Y=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ee=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,ee=!0);for(let T=0;T<Y.length;T++){let W=Y[T],B=null;if(f!==null)B=f.getViewport(W);else{let k=h.getViewSubImage(d,W);B=k.viewport,T===0&&(e.setRenderTargetTextures(y,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(y))}let U=P[T];U===void 0&&(U=new Pt,U.layers.enable(T),U.viewport=new at,P[T]=U),U.matrix.fromArray(W.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(W.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(B.x,B.y,B.width,B.height),T===0&&(N.matrix.copy(U.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ee===!0&&N.cameras.push(U)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let T=h.getDepthInformation(Y[0]);T&&T.isValid&&T.texture&&g.init(T,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let T=0;T<Y.length;T++){let W=Y[T].camera;if(W){let B=p[W];B||(B=new Zr,p[W]=B);let U=h.getCameraImage(W);B.sourceTexture=U}}}}for(let Y=0;Y<E.length;Y++){let ee=A[Y],he=E[Y];ee!==null&&he!==void 0&&he.update(ee,I,l||o)}Be&&Be(Z,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),m=null}let ve=new nf;ve.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){Be=Z},this.dispose=function(){}}},_s=new rn,Qy=new tt;function e_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$l(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(g.envMap.value=_,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(_s)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let y=_.program;i.uniformBlockBinding(b,y)}function l(b,_){let y=s[b.id];y===void 0&&(m(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(b,E);let A=e.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function u(b){let _=h();b.__bindingPointIndex=_;let y=n.createBuffer(),E=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],y=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,R=y.length;A<R;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=L.length;S<M;S++){let P=L[S];if(f(P,A,S,E)===!0){let N=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],q=0;for(let j=0;j<H.length;j++){let K=H[j],O=x(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,N+q,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,q),q+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,_,y,E){let A=b.value,R=_+"_"+y;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{let L=E[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(b){let _=b.uniforms,y=0,E=16;for(let R=0,L=_.length;R<L;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,P=S.length;M<P;M++){let N=S[M],H=Array.isArray(N.value)?N.value:[N.value];for(let q=0,j=H.length;q<j;q++){let K=H[q],O=x(K),z=y%E,ie=z%O.boundary,ae=z+ie;y+=ie,ae!==0&&E-ae<O.storage&&(y+=E-ae),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=O.storage}}}let A=y%E;return A>0&&(y+=E-A),b.__size=y,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ec=class{constructor(e={}){let{canvas:t=wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Ut;let A=0,R=0,L=null,S=-1,M=null,P=new at,N=new at,H=null,q=new Xe(0),j=0,K=t.width,O=t.height,z=1,ie=null,ae=null,ue=new at(0,0,K,O),be=new at(0,0,K,O),Be=!1,Ce=new sr,ve=!1,Z=!1,I=new tt,Y=new D,ee=new at,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ve(){return L===null?z:1}let T=i;function W(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),T===null){let G="webgl2";if(T=W(G,w),T===null)throw W(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let B,U,k,J,se,re,we,ye,C,v,V,$,oe,te,Re,pe,Le,Pe,de,Se,We,Oe,Te,Je;function F(){B=new _1(T),B.init(),Oe=new $y(T,B),U=new d1(T,B,e,Oe),k=new Zy(T,B),U.reversedDepthBuffer&&d&&k.buffers.depth.setReversed(!0),J=new M1(T),se=new Ny,re=new Jy(T,B,k,se,U,Oe,J),we=new p1(y),ye=new y1(y),C=new C0(T),Te=new u1(T,C),v=new v1(T,C,J,Te),V=new w1(T,v,C,J),de=new S1(T,U,re),pe=new f1(se),$=new Uy(y,we,ye,B,U,Te,pe),oe=new e_(y,se),te=new Oy,Re=new Gy(B),Pe=new l1(y,we,ye,k,V,f,c),Le=new qy(y,V,U),Je=new t_(T,J,U,k),Se=new h1(T,B,J),We=new b1(T,B,J),J.programs=$.programs,y.capabilities=U,y.extensions=B,y.properties=se,y.renderLists=te,y.shadowMap=Le,y.state=k,y.info=J}F();let xe=new pu(y,T);this.xr=xe,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=B.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=B.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(K,O,!1))},this.getSize=function(w){return w.set(K,O)},this.setSize=function(w,G,Q=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,O=G,t.width=Math.floor(w*z),t.height=Math.floor(G*z),Q===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(K*z,O*z).floor()},this.setDrawingBufferSize=function(w,G,Q){K=w,O=G,z=Q,t.width=Math.floor(w*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ue)},this.setViewport=function(w,G,Q,ne){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,G,Q,ne),k.viewport(P.copy(ue).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,G,Q,ne){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,G,Q,ne),k.scissor(N.copy(be).multiplyScalar(z).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){k.setScissorTest(Be=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,Q=!0){let ne=0;if(w){let X=!1;if(L!==null){let ge=L.texture.format;X=ge===qa||ge===Xa||ge===Wa}if(X){let ge=L.texture.type,Ee=ge===gn||ge===Bi||ge===ur||ge===hr||ge===Va||ge===Ha,Ne=Pe.getClearColor(),De=Pe.getClearAlpha(),Ge=Ne.r,qe=Ne.g,ke=Ne.b;Ee?(m[0]=Ge,m[1]=qe,m[2]=ke,m[3]=De,T.clearBufferuiv(T.COLOR,0,m)):(x[0]=Ge,x[1]=qe,x[2]=ke,x[3]=De,T.clearBufferiv(T.COLOR,0,x))}else ne|=T.COLOR_BUFFER_BIT}G&&(ne|=T.DEPTH_BUFFER_BIT),Q&&(ne|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Pe.dispose(),te.dispose(),Re.dispose(),se.dispose(),we.dispose(),ye.dispose(),V.dispose(),Te.dispose(),Je.dispose(),$.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Vn),xe.removeEventListener("sessionend",Gu),Yi.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=J.autoReset,G=Le.enabled,Q=Le.autoUpdate,ne=Le.needsUpdate,X=Le.type;F(),J.autoReset=w,Le.enabled=G,Le.autoUpdate=Q,Le.needsUpdate=ne,Le.type=X}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let G=w.target;G.removeEventListener("dispose",le),Fe(G)}function Fe(w){Ye(w),se.remove(w)}function Ye(w){let G=se.get(w).programs;G!==void 0&&(G.forEach(function(Q){$.releaseProgram(Q)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,Q,ne,X,ge){G===null&&(G=he);let Ee=X.isMesh&&X.matrixWorld.determinant()<0,Ne=Op(w,G,Q,ne,X);k.setMaterial(ne,Ee);let De=Q.index,Ge=1;if(ne.wireframe===!0){if(De=v.getWireframeAttribute(Q),De===void 0)return;Ge=2}let qe=Q.drawRange,ke=Q.attributes.position,et=qe.start*Ge,lt=(qe.start+qe.count)*Ge;ge!==null&&(et=Math.max(et,ge.start*Ge),lt=Math.min(lt,(ge.start+ge.count)*Ge)),De!==null?(et=Math.max(et,0),lt=Math.min(lt,De.count)):ke!=null&&(et=Math.max(et,0),lt=Math.min(lt,ke.count));let yt=lt-et;if(yt<0||yt===1/0)return;Te.setup(X,ne,Ne,Q,De);let dt,ut=Se;if(De!==null&&(dt=C.get(De),ut=We,ut.setIndex(dt)),X.isMesh)ne.wireframe===!0?(k.setLineWidth(ne.wireframeLinewidth*Ve()),ut.setMode(T.LINES)):ut.setMode(T.TRIANGLES);else if(X.isLine){let He=ne.linewidth;He===void 0&&(He=1),k.setLineWidth(He*Ve()),X.isLineSegments?ut.setMode(T.LINES):X.isLineLoop?ut.setMode(T.LINE_LOOP):ut.setMode(T.LINE_STRIP)}else X.isPoints?ut.setMode(T.POINTS):X.isSprite&&ut.setMode(T.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,pt=X._multiDrawCounts,st=X._multiDrawCount,ln=De?C.get(De).bytesPerElement:1,Ls=se.get(ne).currentProgram.getUniforms();for(let un=0;un<st;un++)Ls.setValue(T,"_gl_DrawID",un),ut.render(He[un]/ln,pt[un])}else if(X.isInstancedMesh)ut.renderInstances(et,yt,X.count);else if(Q.isInstancedBufferGeometry){let He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,pt=Math.min(Q.instanceCount,He);ut.renderInstances(et,yt,pt)}else ut.render(et,yt)};function ht(w,G,Q){w.transparent===!0&&w.side===qn&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,Ao(w,G,Q),w.side=hi,w.needsUpdate=!0,Ao(w,G,Q),w.side=qn):Ao(w,G,Q)}this.compile=function(w,G,Q=null){Q===null&&(Q=w),p=Re.get(Q),p.init(G),_.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),w!==Q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let ne=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let Ne=ge[Ee];ht(Ne,Q,X),ne.add(Ne)}else ht(ge,Q,X),ne.add(ge)}),p=_.pop(),ne},this.compileAsync=function(w,G,Q=null){let ne=this.compile(w,G,Q);return new Promise(X=>{function ge(){if(ne.forEach(function(Ee){se.get(Ee).currentProgram.isReady()&&ne.delete(Ee)}),ne.size===0){X(w);return}setTimeout(ge,10)}B.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ot=null;function ni(w){ot&&ot(w)}function Vn(){Yi.stop()}function Gu(){Yi.start()}let Yi=new nf;Yi.setAnimationLoop(ni),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){ot=w,xe.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},xe.addEventListener("sessionstart",Vn),xe.addEventListener("sessionend",Gu),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,G,L),p=Re.get(w,_.length),p.init(G),_.push(p),I.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ce.setFromProjectionMatrix(I,Ln,G.reversedDepth),Z=this.localClippingEnabled,ve=pe.init(this.clippingPlanes,Z),g=te.get(w,b.length),g.init(),b.push(g),xe.enabled===!0&&xe.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&Vc(ge,G,-1/0,y.sortObjects)}Vc(w,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ie,ae),Ie=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ie&&Pe.addToRenderList(g,w),this.info.render.frame++,ve===!0&&pe.beginShadows();let Q=p.state.shadowsArray;Le.render(Q,w,G),ve===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,X=g.transmissive;if(p.setupLights(),G.isArrayCamera){let ge=G.cameras;if(X.length>0)for(let Ee=0,Ne=ge.length;Ee<Ne;Ee++){let De=ge[Ee];Xu(ne,X,w,De)}Ie&&Pe.render(w);for(let Ee=0,Ne=ge.length;Ee<Ne;Ee++){let De=ge[Ee];Wu(g,w,De,De.viewport)}}else X.length>0&&Xu(ne,X,w,G),Ie&&Pe.render(w),Wu(g,w,G);L!==null&&R===0&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,G),Te.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ve===!0&&pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Vc(w,G,Q,ne){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ce.intersectsSprite(w)){ne&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(I);let Ee=V.update(w),Ne=w.material;Ne.visible&&g.push(w,Ee,Ne,Q,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ce.intersectsObject(w))){let Ee=V.update(w),Ne=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ee.copy(Ee.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(I)),Array.isArray(Ne)){let De=Ee.groups;for(let Ge=0,qe=De.length;Ge<qe;Ge++){let ke=De[Ge],et=Ne[ke.materialIndex];et&&et.visible&&g.push(w,Ee,et,Q,ee.z,ke)}}else Ne.visible&&g.push(w,Ee,Ne,Q,ee.z,null)}}let ge=w.children;for(let Ee=0,Ne=ge.length;Ee<Ne;Ee++)Vc(ge[Ee],G,Q,ne)}function Wu(w,G,Q,ne){let X=w.opaque,ge=w.transmissive,Ee=w.transparent;p.setupLightsView(Q),ve===!0&&pe.setGlobalState(y.clippingPlanes,Q),ne&&k.viewport(P.copy(ne)),X.length>0&&Eo(X,G,Q),ge.length>0&&Eo(ge,G,Q),Ee.length>0&&Eo(Ee,G,Q),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Xu(w,G,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new fn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?ki:gn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ne.id],Ee=ne.viewport||P;ge.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),De=y.getActiveCubeFace(),Ge=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor(q),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&Pe.render(Q);let qe=y.toneMapping;y.toneMapping=yi;let ke=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),ve===!0&&pe.setGlobalState(y.clippingPlanes,ne),Eo(w,Q,ne),re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge),B.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let lt=0,yt=G.length;lt<yt;lt++){let dt=G[lt],ut=dt.object,He=dt.geometry,pt=dt.material,st=dt.group;if(pt.side===qn&&ut.layers.test(ne.layers)){let ln=pt.side;pt.side=Bt,pt.needsUpdate=!0,qu(ut,Q,ne,He,pt,st),pt.side=ln,pt.needsUpdate=!0,et=!0}}et===!0&&(re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge))}y.setRenderTarget(Ne,De,Ge),y.setClearColor(q,j),ke!==void 0&&(ne.viewport=ke),y.toneMapping=qe}function Eo(w,G,Q){let ne=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ge=w.length;X<ge;X++){let Ee=w[X],Ne=Ee.object,De=Ee.geometry,Ge=Ee.group,qe=Ee.material;qe.allowOverride===!0&&ne!==null&&(qe=ne),Ne.layers.test(Q.layers)&&qu(Ne,G,Q,De,qe,Ge)}}function qu(w,G,Q,ne,X,ge){w.onBeforeRender(y,G,Q,ne,X,ge),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(y,G,Q,ne,w,ge),X.transparent===!0&&X.side===qn&&X.forceSinglePass===!1?(X.side=Bt,X.needsUpdate=!0,y.renderBufferDirect(Q,G,ne,X,w,ge),X.side=hi,X.needsUpdate=!0,y.renderBufferDirect(Q,G,ne,X,w,ge),X.side=qn):y.renderBufferDirect(Q,G,ne,X,w,ge),w.onAfterRender(y,G,Q,ne,X,ge)}function Ao(w,G,Q){G.isScene!==!0&&(G=he);let ne=se.get(w),X=p.state.lights,ge=p.state.shadowsArray,Ee=X.state.version,Ne=$.getParameters(w,X.state,ge,G,Q),De=$.getProgramCacheKey(Ne),Ge=ne.programs;ne.environment=w.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(w.isMeshStandardMaterial?ye:we).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",le),Ge=new Map,ne.programs=Ge);let qe=Ge.get(De);if(qe!==void 0){if(ne.currentProgram===qe&&ne.lightsStateVersion===Ee)return Zu(w,Ne),qe}else Ne.uniforms=$.getUniforms(w),w.onBeforeCompile(Ne,y),qe=$.acquireProgram(Ne,De),Ge.set(De,qe),ne.uniforms=Ne.uniforms;let ke=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=pe.uniform),Zu(w,Ne),ne.needsLights=kp(w),ne.lightsStateVersion=Ee,ne.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=qe,ne.uniformsList=null,qe}function Yu(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=mr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Zu(w,G){let Q=se.get(w);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Op(w,G,Q,ne,X){G.isScene!==!0&&(G=he),re.resetTextureUnits();let ge=G.fog,Ee=ne.isMeshStandardMaterial?G.environment:null,Ne=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rs,De=(ne.isMeshStandardMaterial?ye:we).get(ne.envMap||Ee),Ge=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,qe=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!Q.morphAttributes.position,et=!!Q.morphAttributes.normal,lt=!!Q.morphAttributes.color,yt=yi;ne.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yt=y.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ut=dt!==void 0?dt.length:0,He=se.get(ne),pt=p.state.lights;if(ve===!0&&(Z===!0||w!==M)){let Zt=w===M&&ne.id===S;pe.setState(ne,w,Zt)}let st=!1;ne.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pt.state.version||He.outputColorSpace!==Ne||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==De||ne.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==qe||He.morphTargets!==ke||He.morphNormals!==et||He.morphColors!==lt||He.toneMapping!==yt||He.morphTargetsCount!==ut)&&(st=!0):(st=!0,He.__version=ne.version);let ln=He.currentProgram;st===!0&&(ln=Ao(ne,G,X));let Ls=!1,un=!1,Mr=!1,mt=ln.getUniforms(),yn=He.uniforms;if(k.useProgram(ln.program)&&(Ls=!0,un=!0,Mr=!0),ne.id!==S&&(S=ne.id,un=!0),Ls||M!==w){k.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(T,"projectionMatrix",w.projectionMatrix),mt.setValue(T,"viewMatrix",w.matrixWorldInverse);let en=mt.map.cameraPosition;en!==void 0&&en.setValue(T,Y.setFromMatrixPosition(w.matrixWorld)),U.logarithmicDepthBuffer&&mt.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&mt.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,un=!0,Mr=!0)}if(X.isSkinnedMesh){mt.setOptional(T,X,"bindMatrix"),mt.setOptional(T,X,"bindMatrixInverse");let Zt=X.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),mt.setValue(T,"boneTexture",Zt.boneTexture,re))}X.isBatchedMesh&&(mt.setOptional(T,X,"batchingTexture"),mt.setValue(T,"batchingTexture",X._matricesTexture,re),mt.setOptional(T,X,"batchingIdTexture"),mt.setValue(T,"batchingIdTexture",X._indirectTexture,re),mt.setOptional(T,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(T,"batchingColorTexture",X._colorsTexture,re));let _n=Q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&de.update(X,Q,ln),(un||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,mt.setValue(T,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(yn.envMap.value=De,yn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&(yn.envMapIntensity.value=G.environmentIntensity),un&&(mt.setValue(T,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Bp(yn,Mr),ge&&ne.fog===!0&&oe.refreshFogUniforms(yn,ge),oe.refreshMaterialUniforms(yn,ne,z,O,p.state.transmissionRenderTarget[w.id]),mr.upload(T,Yu(He),yn,re)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(mr.upload(T,Yu(He),yn,re),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&mt.setValue(T,"center",X.center),mt.setValue(T,"modelViewMatrix",X.modelViewMatrix),mt.setValue(T,"normalMatrix",X.normalMatrix),mt.setValue(T,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Zt=ne.uniformsGroups;for(let en=0,Hc=Zt.length;en<Hc;en++){let Zi=Zt[en];Je.update(Zi,ln),Je.bind(Zi,ln)}}return ln}function Bp(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function kp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,G,Q){let ne=se.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=G,se.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let Q=se.get(w);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};let zp=T.createFramebuffer();this.setRenderTarget=function(w,G=0,Q=0){L=w,A=G,R=Q;let ne=!0,X=null,ge=!1,Ee=!1;if(w){let De=se.get(w);if(De.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(T.FRAMEBUFFER,null),ne=!1;else if(De.__webglFramebuffer===void 0)re.setupRenderTarget(w);else if(De.__hasExternalTextures)re.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&se.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);let qe=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?X=qe[G][Q]:X=qe[G],ge=!0):w.samples>0&&re.useMultisampledRTT(w)===!1?X=se.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[Q]:X=qe,P.copy(w.viewport),N.copy(w.scissor),H=w.scissorTest}else P.copy(ue).multiplyScalar(z).floor(),N.copy(be).multiplyScalar(z).floor(),H=Be;if(Q!==0&&(X=zp),k.bindFramebuffer(T.FRAMEBUFFER,X)&&ne&&k.drawBuffers(w,X),k.viewport(P),k.scissor(N),k.setScissorTest(H),ge){let De=se.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,Q)}else if(Ee){let De=G;for(let Ge=0;Ge<w.textures.length;Ge++){let qe=se.get(w.textures[Ge]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,Q,De)}}else if(w!==null&&Q!==0){let De=se.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(w,G,Q,ne,X,ge,Ee,Ne=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De){k.bindFramebuffer(T.FRAMEBUFFER,De);try{let Ge=w.textures[Ne],qe=Ge.format,ke=Ge.type;if(!U.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-ne&&Q>=0&&Q<=w.height-X&&(w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ne),T.readPixels(G,Q,ne,X,Oe.convert(qe),Oe.convert(ke),ge))}finally{let Ge=L!==null?se.get(L).__webglFramebuffer:null;k.bindFramebuffer(T.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,G,Q,ne,X,ge,Ee,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De)if(G>=0&&G<=w.width-ne&&Q>=0&&Q<=w.height-X){k.bindFramebuffer(T.FRAMEBUFFER,De);let Ge=w.textures[Ne],qe=Ge.format,ke=Ge.type;if(!U.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.bufferData(T.PIXEL_PACK_BUFFER,ge.byteLength,T.STREAM_READ),w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ne),T.readPixels(G,Q,ne,X,Oe.convert(qe),Oe.convert(ke),0);let lt=L!==null?se.get(L).__webglFramebuffer:null;k.bindFramebuffer(T.FRAMEBUFFER,lt);let yt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Td(T,yt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ge),T.deleteBuffer(et),T.deleteSync(yt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,Q=0){let ne=Math.pow(2,-Q),X=Math.floor(w.image.width*ne),ge=Math.floor(w.image.height*ne),Ee=G!==null?G.x:0,Ne=G!==null?G.y:0;re.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,Q,0,0,Ee,Ne,X,ge),k.unbindTexture()};let Vp=T.createFramebuffer(),Hp=T.createFramebuffer();this.copyTextureToTexture=function(w,G,Q=null,ne=null,X=0,ge=null){ge===null&&(X!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=X,X=0):ge=0);let Ee,Ne,De,Ge,qe,ke,et,lt,yt,dt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(Q!==null)Ee=Q.max.x-Q.min.x,Ne=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,qe=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{let _n=Math.pow(2,-X);Ee=Math.floor(dt.width*_n),Ne=Math.floor(dt.height*_n),w.isDataArrayTexture?De=dt.depth:w.isData3DTexture?De=Math.floor(dt.depth*_n):De=1,Ge=0,qe=0,ke=0}ne!==null?(et=ne.x,lt=ne.y,yt=ne.z):(et=0,lt=0,yt=0);let ut=Oe.convert(G.format),He=Oe.convert(G.type),pt;G.isData3DTexture?(re.setTexture3D(G,0),pt=T.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(re.setTexture2DArray(G,0),pt=T.TEXTURE_2D_ARRAY):(re.setTexture2D(G,0),pt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,G.unpackAlignment);let st=T.getParameter(T.UNPACK_ROW_LENGTH),ln=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ls=T.getParameter(T.UNPACK_SKIP_PIXELS),un=T.getParameter(T.UNPACK_SKIP_ROWS),Mr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,dt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,dt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ge),T.pixelStorei(T.UNPACK_SKIP_ROWS,qe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ke);let mt=w.isDataArrayTexture||w.isData3DTexture,yn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let _n=se.get(w),Zt=se.get(G),en=se.get(_n.__renderTarget),Hc=se.get(Zt.__renderTarget);k.bindFramebuffer(T.READ_FRAMEBUFFER,en.__webglFramebuffer),k.bindFramebuffer(T.DRAW_FRAMEBUFFER,Hc.__webglFramebuffer);for(let Zi=0;Zi<De;Zi++)mt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,se.get(w).__webglTexture,X,ke+Zi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,se.get(G).__webglTexture,ge,yt+Zi)),T.blitFramebuffer(Ge,qe,Ee,Ne,et,lt,Ee,Ne,T.DEPTH_BUFFER_BIT,T.NEAREST);k.bindFramebuffer(T.READ_FRAMEBUFFER,null),k.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||se.has(w)){let _n=se.get(w),Zt=se.get(G);k.bindFramebuffer(T.READ_FRAMEBUFFER,Vp),k.bindFramebuffer(T.DRAW_FRAMEBUFFER,Hp);for(let en=0;en<De;en++)mt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_n.__webglTexture,X,ke+en):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,_n.__webglTexture,X),yn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,ge,yt+en):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Zt.__webglTexture,ge),X!==0?T.blitFramebuffer(Ge,qe,Ee,Ne,et,lt,Ee,Ne,T.COLOR_BUFFER_BIT,T.NEAREST):yn?T.copyTexSubImage3D(pt,ge,et,lt,yt+en,Ge,qe,Ee,Ne):T.copyTexSubImage2D(pt,ge,et,lt,Ge,qe,Ee,Ne);k.bindFramebuffer(T.READ_FRAMEBUFFER,null),k.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else yn?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(pt,ge,et,lt,yt,Ee,Ne,De,ut,He,dt.data):G.isCompressedArrayTexture?T.compressedTexSubImage3D(pt,ge,et,lt,yt,Ee,Ne,De,ut,dt.data):T.texSubImage3D(pt,ge,et,lt,yt,Ee,Ne,De,ut,He,dt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ge,et,lt,Ee,Ne,ut,He,dt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ge,et,lt,dt.width,dt.height,ut,dt.data):T.texSubImage2D(T.TEXTURE_2D,ge,et,lt,Ee,Ne,ut,He,dt);T.pixelStorei(T.UNPACK_ROW_LENGTH,st),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ln),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ls),T.pixelStorei(T.UNPACK_SKIP_ROWS,un),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Mr),ge===0&&G.generateMipmaps&&T.generateMipmap(pt),k.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?re.setTextureCube(w,0):w.isData3DTexture?re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?re.setTexture2DArray(w,0):re.setTexture2D(w,0),k.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,k.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function cf(n,e){let t={value:0},i={value:0},s={value:-1},r={value:0},o=new Ft({uniforms:{time:t,rain:i,visitor:s,flash:r,city:{value:e.material.emissiveMap},tint:{value:e.material.emissive},light:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 }`}),a=new je(new Ot(.98,1.05),o);a.position.copy(e.position),a.position.z+=.017,n.add(a);let c=new gi(11586815,0);c.position.set(-1,.72,-.58),n.add(c);let l=0,u="clear",h=-1e4,d=-1e4;return(f,m,x,g,p,b)=>{m!==u&&(l=f+.5,u=m,h=-1e4),m==="storm"&&f>=l&&(l=f+10+Math.random()*13,f-d>5&&(h=f,d=f,b()));let _=g==="thunder"?x:f-h,y=p?0:Math.max(0,1-_/.41)**2;c.intensity=y*3.1,r.value=y,o.uniforms.light.value=e.material.emissiveIntensity,i.value=m==="storm"?1.45:m==="rain"?1:0,t.value=p?0:f,s.value=g==="apparition"&&x<4?p?.5:x/4:-1,a.visible=!!(i.value||y||s.value>=0)}}var Cc=class extends as{constructor(){super();let e=new Dt;e.deleteAttribute("uv");let t=new xt({side:Bt}),i=new xt,s=new Un(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yr(e,i,6),a=new Tt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new je(e,yr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new je(e,yr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new je(e,yr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new je(e,yr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new je(e,yr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new je(e,yr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function yr(n){return new oo({color:0,emissive:16777215,emissiveIntensity:n})}var yo=new D;function wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;yo.copy(e),yo[i]=0,yo.normalize();let l=.5*o/(o+a),u=1-yo.angleTo(n)/c;return Math.sign(yo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var zi=class n extends Dt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,u=new D(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new D,g=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=wn(x,l,"z","y",r,i),f[b+1]=1-wn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-wn(x,l,"z","y",r,i),f[b+1]=1-wn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-wn(x,l,"x","z",r,e),f[b+1]=wn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[b+0]=1-wn(x,l,"x","z",r,e),f[b+1]=1-wn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[b+0]=1-wn(x,l,"x","y",r,e),f[b+1]=1-wn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=wn(x,l,"x","y",r,e),f[b+1]=1-wn(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function uf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Et,l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=lf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=lf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function lf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Lt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Jn=[-Math.PI/2,0,0],_t=[Math.PI/2,0,0],kt=Math.PI*2,Wt=(n,e,t)=>new D(n,e,t);function gu(n,e,t,i){let s=new Et;return s.setAttribute("position",new rt(n,3)),s.setIndex(e),s.setAttribute("uv",new rt(t||new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),i&&(s.userData.tones=i),s}function vt(n,e=5,t=!1,i=0){let s=[],r=[],o=[],a=4*(e+1)+i*2;if(n.forEach(([c,l,u,h,d=1],f)=>{let m=Math.min(u,c/2-.001,l/2-.001);for(let x=0;x<4;x++){let g=(c/2-m)*(x===0||x===3?1:-1),p=(l/2-m)*(x<2?1:-1);for(let b=0;b<=e;b++){let _=(x+b/e)*kt/4;s.push(g+m*Math.cos(_),p+m*Math.sin(_),h),o.push(d)}if(x%2===0)for(let b=1;b<=i;b++)s.push(g*(1-2*b/(i+1)),(1-x)*l/2,h),o.push(d)}if(f)for(let x=0;x<a;++x){let g=(f-1)*a+x,p=(f-1)*a+(x+1)%a;r.push(g,p,g+a,g+a,p,p+a)}}),t&&i){let c=(n.length-1)*a;for(let l=0;l<a/2-1;l++){let u=c+l,h=c+a-1-l;r.push(u,u+1,h,h,u+1,h-1)}}else if(t){let c=(n.length-1)*a,l=s.length/3;s.push(0,0,n.at(-1)[3]),o.push(n.at(-1)[4]??1);for(let u=0;u<a;u++)r.push(c+u,c+(u+1)%a,l)}return gu(s,r,null,o)}function On(n,e,t=!1){if(typeof document>"u")return{};let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return{};t&&(s.fillStyle="#ffffff",s.fillRect(0,0,n,e));let r=new pi(i);return r.colorSpace=Ut,r.anisotropy=4,{ctx:s,map:r}}function n_(){let n=new Uint8Array(65536),e=127;for(let i=0;i<n.length;i+=4)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=n[i+1]=n[i+2]=234+Math.floor(22*e/4294967296),n[i+3]=255;let t=new Ni(n,128,128);return t.wrapS=t.wrapT=ss,t.generateMipmaps=!0,t.minFilter=Yn,t.magFilter=Nt,t.needsUpdate=!0,t}var Vi=class{constructor(){this.group=new nn,this.group.name="MAGIUS / Desk hardware",this.batches=new Map,this.mesh={},this.ink=On(2048,1024),this.labelID=0;let e=n_(),t=On(768,320);if(t.ctx){let i=t.ctx;i.fillStyle="#efe6d9",i.fillRect(0,0,768,320);let s=42731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<3700;o++){let a=r()*329-4,c=r()*920-230;i.strokeStyle=r()<.52?"rgba(75,30,9,.16)":"rgba(255,251,242,.23)",i.beginPath(),i.lineWidth=.21+r()*.95;let l=r()*390;for(let u=0;u<l;u+=6)i.lineTo(c+u,a+Math.sin((c+u)*.021+a*.08)*1.6+Math.cos(u*.05)*.44);i.stroke()}t.map.wrapS=t.map.wrapT=ss,t.map.anisotropy=4}this.finish={veneerBody:{roughness:.425,map:t.map||null,bumpMap:t.map||null,bumpScale:17e-5},resin:{roughness:.52,map:e,bumpMap:e,bumpScale:12e-5},rubber:{roughness:.78},steel:{roughness:.32,metalness:.65},gold:{roughness:.24,metalness:.84,emissive:3283200,emissiveIntensity:.35},enamel:{roughness:.24,metalness:.24},bulb:{roughness:.3,emissive:16766369},jade:{roughness:.14,metalness:.1,emissive:1483363},pilot:{roughness:.22,emissive:16734224,emissiveIntensity:1.6},ink:{roughness:.64,map:this.ink.map,transparent:!0,depthWrite:!1}}}put(e,t,i,s=0,r=0,o=0,a){this.capture&&(t=this.capture),a&&(a.isQuaternion?e.applyQuaternion(a):e.applyMatrix4(new tt().makeRotationFromEuler(new rn(...a)))),e.translate(s,r,o);let{position:c,uv:l}=e.attributes;if(e.index||e.setIndex(Array.from({length:c.count},(f,m)=>m)),t==="veneerBody")for(let f=0;f<c.count;f++)l.setXY(f,(c.getX(f)+.9*c.getZ(f))/640,(c.getY(f)-.6*c.getZ(f))/224);if(t==="resin")for(let f=0;f<c.count;f++){let m=c.getZ(f);l.setXY(f,(c.getX(f)+m*.71)/64,(c.getY(f)-m*.83)/64)}let u=new Xe(i),h=new Lt(new Float32Array(c.count*3),3),d=e.userData.tones;for(let f=0;f<c.count;f++){let m=d?.[f]??1;h.setXYZ(f,u.r*m,u.g*m,u.b*m)}e.setAttribute("color",h),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(e)}box(e,t,i,s,r,o,a,c,l=0,u){let h=l?new zi(o,a,c,l>=6?3:1,l):new Dt(o,a,c);this.put(h,e,t,i,s,r,u)}turn(e,t,i,s,r,o,a,c=32){let l=new Dn(o.map(([u,h])=>new fe(u,h)),c);this.put(l,e,t,i,s,r,a)}tube(e,t,i,s,r=42,o=8){let a=new Wn(s.map(c=>Wt(...c)));this.put(new mi(a,r,i,o),e,t)}mark(e,t,i,s,r,o,a,c,l=700){let u=this.ink.ctx;if(!u)return;let h=this.labelID++,d=h%8*256,f=Math.floor(h/8)*64;if(f>=1024)throw new RangeError("Panel label atlas full");u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.font=l+" 47px Arial, sans-serif";let m=Math.min(244,u.measureText(e).width+3);u.fillText(e,d+128,f+34,m);let x=new Ot(o,a),g=x.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,(d+128+(g.getX(p)-.5)*m)/2048,1-(f+4+56*(1-g.getY(p)))/1024);this.put(x,"ink",t,i,s,r,c)}bake(){for(let[e,t]of this.batches){let i=uf(t);i.scale(.001,.001,.001);let s=new xt({vertexColors:!0,...this.finish[e]});s.name="Hardware / "+e;let r=new je(i,s);r.name=e,r.receiveShadow=!["bulb","pilot"].includes(e),r.castShadow=!["ink","bulb","pilot","jade"].includes(e),this.group.add(r),this.mesh[e]=r;for(let o of t)o.dispose()}this.mesh.veneerBody||this.finish.veneerBody.map?.dispose(),this.batches.clear()}};var Ms=2630693,hf=n=>(e,t,i)=>Wt(e,t,i).multiplyScalar(.001).applyMatrix4(n).multiplyScalar(1e3).toArray();function df(n,e){let t=e==="tv",i=e==="desktop",s=t?-408:i?-372:-371,r=t?158:211,o=t?113:58;for(let a of[r,-110])n.box("steel",6052435,a,o,s,38,32,5,2),n.turn("steel",9209469,a,o,s,[[12,1],[12,6],[9,7],[0,7]],Jn,16),n.turn("rubber",Ms,a,o,s,[[9,6],[9,20],[6,22],[5,31],[0,31]],Jn,16);return i&&n.tube("rubber",Ms,4,[[46,197,-357],[46,197,-393],[35,176,-420],[19,86,-420],[15,66,-403],[15,66,-369]]),{x:r,y:o,back:s}}function ff(n,e,t,i,s,r){let o=hf(e),a=hf(t),{x:c,y:l,back:u}=n.sockets,[h,d,f]=i,m=n.staged?-1:1,x=n.staged?48:-43,g=n.staged?156:136;if(s&&!r){let y=o(c+4,l,u-55);n.box("resin",3157545,...y,115,79,36,4,[0,.435,0]),n.tube("rubber",Ms,3.5,[o(c,l,u-30),o(c,l,u-39)])}let p=[];for(let y=0;y<=272;++y){let E=y/272,A=17*kt*E,R=(r?0:6.7)*Math.min(1,16*E,16*(1-E));p.push([x+m*136*E,3+R*(1+Math.sin(A)),g+R*Math.cos(A)])}n.tube("rubber",Ms,2.85,[a(h,d,f-14),a(h,d,f-24),[x-m*51,5,g-1],[x-m*16,3.3,g],p[0]],24),n.tube("rubber",Ms,2.85,p,306,7);let b=n.staged?[[-107,3.2,147],[-106,3.2,129],[-63,3.2,100]]:[[183,3.2,127],[272,3.2,112]];n.tube("rubber",Ms,2.85,[p.at(-1),...b,o(319,3.2,85),o(333,3.2,35),o(334,3.2,-85),o(331,3.2,-256),o(325,3.6,-330),o(318,7,-353),...s&&!r?[o(c+76,l*.44,u-72),o(c+34,l-5,u-95),o(c+18,l,u-72)]:[o(c+69,l*.44,u-46),o(c+18,l-5,u-62),o(c,l,u-47),o(c,l,u-29)]],100);let _=n.staged?[[-486,13,-349],[-471,4.3,-365],[-455,4.3,-385],[-443,8,-423],[-431,38,-471],[-431,40,-490],[-431,33,-506],[-431,7,-507],[-431,-125,-507]]:[[-83,11,-516],[-84,5,-536],[-88,5,-553],[-114,4.2,-617]];n.tube("rubber",Ms,3.9,[o(-110,l,u-29),o(-110,l,u-46),o(-84,l*.65,u-75),..._],64)}var Xt=2302758,Bn=921617,bt=4605765,xn=12236200,$n=15458500,i_=16760896;function _u(n,e,t,i,s,r,o,a=!1){let c=s*.75,l=s*.071,u=(m,x,g=1)=>[s+m*2,c+m*2,l+m*.57,x,g];a||(n.put(vt([u(19,3,.24),u(19,29,.55),u(18,35,.83),u(16,38),u(14,39),u(10,39),u(8,38.5),u(7.5,37,.68),u(7.5,26,.46)],10),"resin",r,t,i),n.put(vt([u(11.5,38.9),u(11,39.4),u(9.8,39.4),u(9.3,38.8)],10),"steel",o,t,i)),n.put(vt([u(8,36,.5),u(7,37.5),u(6,37.4),u(0,34,.75),u(-1.3,32,.48),u(-1.3,17,.2)],10),"enamel",Xt,t,i),n.box("rubber",Bn,t,i,10,s+15,c+15,10,4);let h=new Ot(s,c,88,66),d=h.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m),g=d.getY(m),p=Math.max(0,Math.abs(x)-s/2+l),b=Math.max(0,Math.abs(g)-c/2+l),_=Math.hypot(p,b)/l,y=_?_*l/Math.max(p,b):1,E=Math.max(0,(_-.72)/(y-.72)),A=_?(y-1)*E**1.5/_:0,R=x-Math.sign(x)*A*p,L=g-Math.sign(g)*A*b,S=-10*(R/(s/2))**2-8*(L/(c/2))**2;d.setXYZ(m,R*.001,L*.001,S*.001)}h.computeVertexNormals(),h.computeBoundingBox();let f=new je(h,e);return f.name="CRT / Phosphor",f.position.set(t*.001,i*.001,.04),f.userData.size={width:s/1e3,height:c/1e3},n.group.add(f),f}function s_(n,e,t,i,s){let r=s/628,o=new or;o.moveTo(-248,152),o.lineTo(248,152),o.bezierCurveTo(248,113,231,110,193,95),o.bezierCurveTo(145,7,69,-56,0,-55),o.bezierCurveTo(-69,-56,-145,7,-193,95),o.bezierCurveTo(-231,110,-248,113,-248,152);for(let h of[-1,1])for(let[d,f,m,x,g,p,b,_,y,E,A,R]of[[79,122,161,119,170,114,154,96,142,83,125,97],[66,100,89,49,103,27,116,44,131,62,97,77],[49,85,49,21,58,-4,71,5,87,16,65,50]]){let L=new ls;L.moveTo(h*d,f),L.bezierCurveTo(h*m,x,h*g,p,h*b,_),L.bezierCurveTo(h*y,E,h*A,R,h*d,f),o.holes.push(L)}let a=new io(o,{depth:16,bevelEnabled:!0,bevelSize:3,bevelThickness:3.5,bevelSegments:3,curveSegments:9}),c=n.staged?"medal":"gold";n.staged&&(n.finish.medal={roughness:.43,metalness:.66});let l=n.staged?9537394:i_;n.put(a.scale(r,r,n.staged?r*1.6:r),c,l,e,t,i);let u=i+(n.staged?27:16)*r;n.turn(c,l,e,t,u,[[0,-314],[48,-314],[49,-311],[49,-297],[19,-278],[19,-260],[47,-236],[47,-223],[36,-54],[38,-51],[12,285],[9,304],[5,312],[0,314]].map(([h,d])=>[h*r,d*r]));for(let h=0;h<10;h++){let d=h*kt/10;n.tube(c,n.staged?l:4796943,3.7*r,[-220,-57].map(f=>{let m=r*(36+(-f-54)*.065);return[e+Math.sin(d)*m,t+f*r,u+Math.cos(d)*m]}),2,5)}}function mf(n,e,t,i,s=.4){n.turn("steel",bt,e,t,i,[[3.5,-.5],[3.4,.4],[2.4,1],[0,1]],_t,12),n.box("rubber",Bn,e,t,i+1.15,4.3,.75,.4,0,[0,0,s])}function vu(n,e,t,i){for(let s of[-e,e])for(let r of[t,-46])n.box("rubber",Xt,s,i/2,r,51,i,47,3)}function bu(n,e,t,i,s,r,o=6){for(let a=0;a<s;a++)n.box("rubber",Xt,e+o*(a-(s-1)/2),t,i,o*.53,.6,r)}function r_(n,e,t,i,s,r,o=4.35){let a=s*o+7,c=r*o+7;n.box("rubber",Bn,e,t,i-1,a+3,c+3,2.5,1),n.box("resin",bt,e,t,i,a,c,2,.9);let l=new Dn([[1.73,1.01],[1.4,1.29],[1.15,1.07],[0,1.07]].map(h=>new fe(...h)),8);l.rotateX(Math.PI/2);let u=Array.from({length:36},(h,d)=>[1.1,.66,.08,.025][d%4]);for(let h=0;h<r;h++)for(let d=0;d<s;d++){let f=l.clone();f.userData.tones=u,n.put(f,"rubber",bt,e+(d-(s-1)/2)*o,t+(h-(r-1)/2)*o,i)}l.dispose()}function xu(n,e,t,i,s,r,o=!1){let a=o?20:13;n.turn("steel",xn,e,t,i,[[s+3,0],[s+3,1],[s+2,2],[s,2],[s,0]],_t),n.staged&&(n.capture=o?"size":e===232?"font":"phosphor",n.finish[n.capture]={roughness:.33,metalness:.36},r=0),n.turn("resin",Xt,e,t,i,[[s-1,0],[s,4],[s,a-2],[s-1.5,a],[0,a]],_t,48);let c=o?48:24;for(let l=0;l<c;++l){let u=kt*l/c;n.box("resin",bt,e+Math.sin(u)*s,t+Math.cos(u)*s,i+a/2+1,1.08,.95,a-6,0,[0,0,-u])}n.turn("steel",o?xn:8750719,e,t,i+a,[[s*.83,0],[s*.79,1.5],[s*.68,1.85],[0,1.85]],_t,40),o&&n.turn("steel",bt,e,t,i+a,[[s*.63,1.8],[s*.62,2.5],[s*.6,2.8],[0,2.8]],_t),n.box("resin",o?15972180:$n,e+Math.sin(r)*s*.59,t+Math.cos(r)*s*.59,i+a+2.7,2.25,s*.62,.95,.35,[0,0,-r]),n.capture=null;for(let l=0;l<12;++l){let u=(l-5.5)*(o?kt/12:.41),h=s+5.6;n.box("steel",xn,e+Math.sin(u)*h,t+Math.cos(u)*h,i+.34,l%3?.65:1.3,3,.55,0,[0,0,-u]),o&&n.mark(""+(l+1),$n,e+Math.sin(u)*(s+11),t+Math.cos(u)*(s+11),i+.48,l<9?3.5:6,7)}}function pf(n,e,t){vu(n,223,-286,21),n.box("rubber",Xt,0,24,-152,540,17,303,6),n.box("resin",bt,0,249,-208,589,428,329,34),n.box("resin",Xt,0,246,-366,436,339,84,31),n.box("rubber",Xt,0,250,-95,617,452,49,18),n.box(n.staged?"veneerBody":"resin",e,0,250,-33,624,460,92,17);for(let i of[-157,157])bu(n,i,463,-221,36,104);n.put(vt([[610,446,18,9],[610,446,18,21],[607,443,17,26],[603,439,16,28],[599,435,14,28],[596,432,12,24],[596,432,12,11,.5]]),n.staged?"veneerBody":"resin",e,0,250),n.put(vt([[602,438,14,27.8],[601,437,13,28.5],[599,435,13,27.8]]),"steel",xn,0,250),n.box("resin",Xt,252,250,20,84,422,18,5),n.put(vt([[87,425,5,13],[87,425,5,30],[86,424,5,31],[83,421,4,31],[82,420,4,29]]),"steel",9603445,252,250),s_(n,252,419,29.5,59),n.mark("M A G I U S",12827556,252,378,29.55,60,12),n.box("steel",xn,252,367,29.4,66,.8,.6),xu(n,252,321,29,24.5,-Math.PI/4,!0),n.mark("SIZE",$n,252,276,29.5,35,7),xu(n,232,247,29,11.6,-.61),xu(n,272,247,29,11.6,.45),n.mark("FONT",xn,232,223,29.5,16,7),n.mark("TINT",xn,272,223,29.5,20,7),r_(n,252,155,30.5,15,25),n.box("rubber",Bn,237,64,30,35,22,4,1.5),n.box("resin",9911081,237,65,34,31,17,9,1,[-.16,0,0]),n.mark("POWER",$n,237,65,39,23,6.7,[-.16,0,0]),n.turn("pilot",14496275,263,65,29,[[3.2,0],[3,2],[0,3]],_t,16),n.turn("steel",xn,280,65,29,[[7,0],[7,3],[5,4],[4,3],[4,0]],_t,18),n.turn("rubber",Bn,280,65,29,[[4,.2],[0,.2]],_t,18),n.box("steel",bt,-224,51,15.5,111,15,6,1.5),n.mark("S T E R E O    /    CT-84",$n,-224,51,18.8,94,8);for(let i of[-283,191])mf(n,i,452,13);return _u(n,t,-46,260,454,bt,xn)}function yu(n,e,t,i,s,r,o){let l=t+6,u=s-19;n.box("rubber",Bn,e,t,i-2,s,r,4,1),n.put(vt([[s,r,2,i-1],[s,r,2,i+5],[s-3,r-3,1,i+7],[s-6,r-6,1,i+7],[s-7,r-7,1,i+5,.57]]),"resin",3158062,e,t);let h=r/2-3;n.box("resin",1907996,e,t+(h+12)/2,i+2,s-6,h-12,7,.6),n.box("resin",1907996,e,t-h/2,i+2,s-6,h,7,.6);for(let x of[-1,1])n.box("resin",1907996,e+x*(s/2-6),l,i+2,6,12,7);n.put(vt([[u,12,2,i],[u,12,2,i+5],[u-2,11,1,i+6],[u-5,6,1,i+3,.6],[u-5,6,1,i,.2]],3),"resin",4736834,e,l),n.box("rubber",328709,e,l,i+.4,u-3,7,1),n.box("resin",3158062,e-5,l+7,i+6,32,5,4,1),n.box("rubber",Bn,e-5,l-7,i+6,32,5,3,1);let d=o==="A"?0:-Math.PI/2,f=e+16,m=t-10;n.turn("resin",3158062,f,m,i+5,[[10,0],[10,6],[9,7],[0,7]],_t,20),n.box("resin",4473920,f-Math.sin(d)*11,m+Math.cos(d)*11,i+14,11,37,8,2,[0,0,d]);for(let x=0;x<4;x++){let g=15+3*x;n.box("resin",6841950,f-Math.sin(d)*g,m+Math.cos(d)*g,i+18,8,1,1,0,[0,0,d])}n.mark(o+":",xn,e-s/2+17,t-r*.28,i+6,10,8),n.box("rubber",Bn,e+s/2-21,t-r*.28,i+6,20,8,2,1),n.box(o==="A"?"pilot":"enamel",12461078,e+s/2-21,t-r*.28,i+7,15,4,2,.8)}function o_(n,e,t){vu(n,242,-305,19),n.box("resin",e,0,204,-194,595,378,354,23),n.box("rubber",bt,0,204,-25,602,382,28,12),n.box("resin",e,0,204,-6,606,386,36,13),n.put(vt([[606,386,16,-4],[606,386,16,53],[602,382,14,60],[597,377,12,62],[585,365,10,62],[581,361,8,58],[576,356,7,13,.4]]),"resin",e,0,204),n.put(vt([[590,370,11,62],[588,368,10,63],[586,366,10,62]]),"rubber",bt,0,204),n.box("resin",bt,0,204,12,564,335,11,4),n.box("resin",e,178,205,24,201,309,22,5),n.box("rubber",Xt,178,252,36,187,157,6,2),yu(n,178,290,40,179,69,"A"),yu(n,178,214,40,179,69,"B"),n.box("rubber",bt,119,111,37,44,92,8,2),n.turn("steel",xn,119,135,41,[[11,0],[11,4],[9,6],[0,6]],_t,24),n.box("rubber",Bn,119,135,47,3,13,1),n.box("rubber",Bn,119,91,43,26,34,5,2),n.box("resin",10106145,119,91,47,20,28,8,2,[-.19,0,0]),n.mark("I",$n,119,97,50.3,2,8,[-.19,0,0]),n.mark("O",$n,119,84,52.8,7,8,[-.19,0,0]),n.box("resin",Xt,207,146,36,106,21,3,1),n.mark("P O R T A B L E   /   08",$n,207,146,38,89,11);for(let i=0;i<6;i++)n.box("rubber",bt,208,122-i*6,35,102,2.4,2);n.turn("pilot",14239267,160,74,35,[[3,0],[3,1],[0,2]],_t,12),n.mark("POWER",bt,186,74,35.6,32,8);for(let i of[-262,264])for(let s of[45,361])mf(n,i,s,17.6);for(let i of[-241,241])n.box("steel",bt,i,23,61,43,12,9,2),n.box("steel",xn,i,23,66,34,9,6,2);n.box("resin",e,0,392,-49,590,10,112,4);for(let i of[-190,190])bu(n,i,393,-207,24,128);n.box("rubber",bt,0,392,-177,183,8,64,4),n.box("resin",Xt,0,404,-177,155,17,29,6);for(let i of[-73,73])n.box("steel",xn,i,398,-177,21,17,38,4);return _u(n,t,-109,206,321,5855568,Xt)}function a_(n,e,t){vu(n,244,-322,14),n.box("resin",e,0,66,-172,584,108,400,5),n.box("rubber",bt,0,66,28,581,105,6,2),n.box("resin",e,0,66,37,584,108,15,4),n.put(vt([[580,104,4,42],[580,104,4,47],[577,101,3,49],[563,88,2,49],[560,86,2,44,.53]]),"resin",e,0,66),n.box("rubber",Bn,99,66,45,362,87,3,1);for(let[s,r]of[[10,"A"],[188,"B"]])yu(n,s,66,47,175,81,r);n.box("rubber",4210489,-181,66,45,187,78,2,1);for(let s=0;s<26;s++)n.box("resin",e,-272+s*7.26,66,48,3.8,79,6);n.box("resin",e,-251,82,52,49,32,3,1),n.box("steel",4670524,-251,82,54,43,26,2,1),n.mark("16   /   XT",$n,-251,82,55.3,34,10);for(let s of[-151,188])n.box("rubber",Xt,s,125,-153,62,10,294,2),n.box("resin",e,s,133,-153,70,12,304,3);n.box("resin",e,20,321,-183,516,351,358,16),n.box("rubber",6512469,24,321,-106,529,362,12,6),n.box("resin",e,24,321,-45,532,366,114,7);for(let s of[-115,155])bu(n,s,496.5,-233,32,112);n.put(vt([[532,366,7,4],[532,366,7,51],[530,364,6,55],[525,359,5,57],[516,350,4,57],[514,348,3,54,.68],[514,348,3,8,.35]]),"resin",e,24,321),n.box("resin",e,24,321,12,517,350,8,3),n.put(vt([[461,343,9,15],[461,343,9,53],[460,342,8,56],[458,340,7,57],[450,332,6,57],[447,329,6,56],[444,326,5,50,.62]]),"resin",4407096,0,320),n.put(vt([[451,333,6,55],[446,328,5,55],[439,322,7,54],[411,310,25,38,.68],[407,307,27,36,.42]]),"resin",8486e3,0,320);let i=255;n.box("resin",e,i,321,30,50,348,30,2),n.box("steel",bt,i,469,45,43,19,4,1),n.box("enamel",Xt,i,469,47,39,15,1);for(let s=0;s<3;s++)n.box("resin",[12534834,14651937,4560029][s],i+9-s*6,469,48,4,10,1);for(let s=0;s<3;s++){let r=206+54*s,o=[.12,-.55,.7][s];n.turn("resin",6117711,i,r,44,[[16,0],[16,2],[15,4],[13,4],[11,2],[0,2]],_t),n.turn("resin",Xt,i,r,46,[[10,0],[11,12],[9,14],[0,14]],_t);for(let a=0;a<16;a++){let c=kt*a/16;n.box("resin",bt,i+10.7*Math.sin(c),r+10.7*Math.cos(c),52,1.4,1.3,10,0,[0,0,-c])}n.box("resin",$n,i+5*Math.sin(o),r+5*Math.cos(o),60,1.6,7,1,0,[0,0,-o]),n.mark(["V HOLD","BRIGHT","CONTR"][s],bt,i,r-22,45.3,30,6)}return n.turn("rubber",Xt,i,168,45,[[5,0],[5,4],[0,4]],_t,16),n.turn("pilot",13971220,i,168,49,[[3,0],[3,1],[0,2]],_t,16),_u(n,t,0,320,394,6315605,bt,!0)}function gf(n,e,t,i){let r=({tv:pf,portable:o_,desktop:a_}[e]??pf)(n,t,i);return n.sockets=df(n,e),r}function xf(n,e,t){let o=[e,0,0],a=[e-Math.PI/2,0,0],c=(d,f,m,x,g,p,b=0,_="resin")=>n.box(_,p,d,t(f)+b+g/2,f,m,g,x,1,o),l=(d,f,m,x,g,p,b)=>n.mark(d,p,f,t(m)+b,m,x,g,a),u=(d,f,m,x,g,p="resin")=>n.turn(p,x,d,t(f)+g,f,[[0,0],[m,0],[m,.75],[0,.75]],o,24),h=175;c(h,292,133,128,2,1382683),c(h,282,129,100,3,3355704,2),c(h,281,118,81,1,7560005,5,"steel"),c(h,281,114,78,1.2,2105119,6),c(h,278,102,64,1,16046744,7.2),c(h,279,78,25,1,1382683,8.2),c(h,279,25,13,1,7159850,9.3);for(let d of[-1,1]){let f=h+d*24;u(f,279,12,7687985,9.3),u(f,279,9,13878946,10.2),u(f,279,5,1382683,11);for(let m=0;m<6;m++)u(f+6*Math.cos(m*kt/6),279+6*Math.sin(m*kt/6),1.45,2105377,11);for(let m of[250,305])u(h+d*46,m,1.7,1382683,8.3,"steel")}l("A     /     NIGHT   REGISTER            60",h,257,83,8,1382683,8.7);for(let d=0;d<4;d++)c(h,294+d*4,101,4,.45,[8333095,15493684,14329911,3372416][d],8.24);for(let d=0;d<6;d++){let f=122+21*d;c(f,344,19,19,6,d===1?9802113:d===5?11813671:4803146,2),l(["■","▶","◀◀","▶▶","Ⅱ","●"][d],f,344,9,7,d===1?1382683:16046744,8.35)}n.finish.tapeLed={emissive:16730890,emissiveIntensity:.1},c(228,323,11,4,2,11150347,5,"tapeLed"),l("DATA   /   LOAD",156,324,58,6,15389600,5.45);for(let d=0;d<34;d++)c(-134+d*6,232,3,15,1,1316116);l("M84    /    HOME  COMPUTER",-192,232,102,9,14914625,1.2)}var Kt=19.05,_o=26,vo=300,Mu=2631720,c_=2368294,ze=(n,e,t=1,i="mod",s=1)=>({code:n,legend:e,w:t,style:i,h:s}),Su=n=>Array.from(n,e=>ze("Key"+e,e,1,"light")),wu=n=>ze("F"+n,"F"+n,1,Math.floor((n-1)/4)%2?"mod":"light"),Kn=(n,e,t=1)=>ze("Numpad"+n,n+`
`+e,t,"light");function l_(n,e){let t=[],i=[],s=-(n?21.9:22.8)*Kt/2,r=n?2.5:0,o=vo+(e?20:0)-(n?1.94:1.35)*Kt,a=(d,f,m)=>{for(let x of m){if(typeof x=="number"){d+=x;continue}t.push({...x,row:f,x:s+(d+x.w/2)*Kt,z:o+(f+(x.h-1)/2)*Kt}),d+=x.w}},c=[];function l(d,f,m,x){i.push({x:s+(d+m/2)*Kt,z:o+(f+(x-1)/2)*Kt,w:m*Kt+4,d:x*Kt+4})}l(r,0,15,5);let u="!@#$%^&*()";a(r,0,[n?ze("Escape","Esc",1,"accent"):ze("Backquote","~\n`",1,"light"),...Array.from("1234567890",(d,f)=>ze("Digit"+d,u[f]+`
`+d,1,"light")),ze("Minus",`_
-`,1,"light"),ze("Equal",`+
=`,1,"light"),ze("Backspace","← Backspace",2)]),a(r,1,[ze("Tab","Tab",1.5),...Su("QWERTYUIOP"),ze("BracketLeft",`{
[`,1,"light"),ze("BracketRight",`}
]`,1,"light"),ze("Backslash",`|
\\`,1.5,"light")]),a(r,2,[n?ze("ControlLeft","Ctrl",1.75):ze("CapsLock","Caps Lock",1.75),...Su("ASDFGHJKL"),ze("Semicolon",`:
;`,1,"light"),ze("Quote",`"
'`,1,"light"),ze("Enter","Enter ↵",2.25,n?"accent":"mod")]),a(r,3,[ze("ShiftLeft","⇧ Shift",2.25),...Su("ZXCVBNM"),ze("Comma",`<
,`,1,"light"),ze("Period",`>
.`,1,"light"),ze("Slash",`?
/`,1,"light"),ze("ShiftRight","Shift ⇧",2.75)]),a(r,4,n?[1.5,ze("AltLeft","Alt",1.75),ze("Space","",8.5,"light"),ze("CapsLock","Caps Lock",1.75)]:[ze("ControlLeft","Ctrl",1.5),1.5,ze("AltLeft","Alt",1.5),ze("Space","",6,"light"),ze("AltRight","Alt",1.5),1.5,ze("ControlRight","Ctrl",1.5)]);for(let d of n?[0,13.5]:[1.5,12])c.push({x:s+(r+d+.75)*Kt,z:o+4*Kt});if(n){l(0,0,2,5);for(let d=0;d<5;d++)a(0,d,[wu(d*2+1),wu(d*2+2)])}else{l(0,-1.42,1,1),a(0,-1.42,[ze("Escape","Esc",1,"accent")]);for(let m=0;m<3;m++){let x=2+m*4.5;l(x,-1.42,4,1),a(x,-1.42,Array.from({length:4},(g,p)=>wu(m*4+p+1)))}l(15.4,-1.42,3,1),a(15.4,-1.42,[ze("PrintScreen",`Print
Scrn`),ze("ScrollLock",`Scroll
Lock`),ze("Pause","Pause")]),l(15.4,0,3,2),a(15.4,0,[ze("Insert","Ins"),ze("Home","Home"),ze("PageUp",`Page
Up`)]),a(15.4,1,[ze("Delete","Del"),ze("End","End"),ze("PageDown",`Page
Dn`)]),l(15.4+1,3,1,1),l(15.4,4,3,1),a(15.4+1,3,[ze("ArrowUp","↑",1,"light")]),a(15.4,4,[ze("ArrowLeft","←",1,"light"),ze("ArrowDown","↓",1,"light"),ze("ArrowRight","→",1,"light")])}let h=n?17.9:18.8;return l(h,0,4,5),a(h,0,[ze("NumLock",`Num
Lock`),ze("NumpadDivide","/"),ze("NumpadMultiply","*"),ze("NumpadSubtract","−")]),a(h,1,[Kn(7,"Home"),Kn(8,"↑"),Kn(9,"PgUp"),ze("NumpadAdd","+",1,"mod",2)]),a(h,2,[Kn(4,"←"),Kn(5,""),Kn(6,"→")]),a(h,3,[Kn(1,"End"),Kn(2,"↓"),Kn(3,"PgDn"),ze("NumpadEnter","Enter",1,"mod",2)]),a(h,4,[Kn(0,"Ins",2),ze("NumpadDecimal",`.
Del`,1,"light")]),{keys:t,wells:i,plugs:c,rear:o}}function u_(n,e,t){let i=t%16*128+64,s=Math.floor(t/16)*128+64;if(n){n.save();let r=n.createRadialGradient(i-9,s-11,4,i,s,81);r.addColorStop(0,"#fffefa"),r.addColorStop(.74,"#f6f2e9"),r.addColorStop(1,"#cfc9bd"),n.fillStyle=r,n.fillRect(i-64,s-64,128,128);for(let a=0;a<410;a++){let c=(a*83+t*41)%127,l=Math.imul(a+1,3319+t*17)%1237*.103;n.fillStyle=a%3?"#3e2e1320":"#fff4d940",n.fillRect(i-64+c,s-64+l,1.35,1.35)}n.fillStyle="#222124",n.translate(i,s),n.scale(1/e.w,1/e.h),n.textAlign="center",n.textBaseline="middle";let o=e.legend.split(`
`);o.forEach((a,c)=>{let l=o.length===2?40:a.length===1?62:a.length===2?50:40;n.font="bold "+l+"px Arial, sans-serif",n.fillText(a,0,3+(c-(o.length-1)/2)*46,e.w*103)}),n.restore()}return(r,o,a)=>{let{position:c,uv:l}=r.attributes;for(let u=0;u<c.count;u++){let h=Mc.clamp(c.getX(u)/o,-.5,.5),d=Mc.clamp(c.getY(u)/a,-.5,.5);l.setXY(u,(i+h*122)/2048,1-(s-d*122)/1024)}}}function yf(n,e,t){let i=e==="cassette",s=i||e==="F",r=i?.164:s?.115:.084,o=i?510:t?556:s?451:471,a=i?178:t?214:s?165:188,c=O=>_o+(vo-O)*r,l=i?3750459:t?13289142:s?12038039:14539211,h={mod:s?11906718:12039337,light:s?15787982:15657696,accent:s?11781060:12108489},{keys:d,wells:f,plugs:m,rear:x}=l_(s,t);if(i){d.splice(66),f.pop();for(let O of[...d,...f,...m])O.x-=30;Object.assign(h,{light:11710103,mod:9012601,accent:15561524})}let g=vt([[o-14,a-14,8,0,.4],[o-5,a-5,9,4,.75],[o-3,a-3,9,7,.5],[o,a,10,9,.8],[o,a,10,_o-4],[o-3,a-3,9,_o-1],[o-9,a-9,8,_o],[o-14,a-14,6,_o]],6,!0),p=g.attributes.position;for(let O=0;O<p.count;O++)p.getZ(O)>10&&p.setZ(O,p.getZ(O)+p.getY(O)*r);g.computeVertexNormals(),n.put(g,"resin",l,0,0,vo,Jn);let b=Math.atan(r);for(let O of f){let z=O.w,ie=O.d/Math.cos(b);n.box("rubber",Mu,O.x,c(O.z),O.z,z,2.2,ie,.8,[b,0,0]),O.d>=2*Kt&&n.put(vt([[z+3,ie+3,4,0],[z+2.5,ie+2.5,3.5,1.8],[z+1,ie+1,3,2.2],[z-1,ie-1,2.5,2.2,.78],[z-2,ie-2,2,1,.32]],3),"resin",l,O.x,c(O.z),O.z,[b-Math.PI/2,0,0])}for(let O of m)n.box("resin",l,O.x,c(O.z)+1.1,O.z,Kt*1.43,3.3,Kt,1,[b,0,0]);if(i)xf(n,b,c);else{let O=t?193:s?163:-174,z=t?221:s?232:218;if(n.box("steel",7697776,O,c(z)+1,z,61,2,13,.8,[b,0,0]),n.mark("M A G I U S",16182740,O,c(z)+2.45,z,50,8,[b-Math.PI/2,0,0]),!s)for(let ae=0;ae<3;++ae){let ue=155+ae*24,be=x-25;n.box(ae===0?"pilot":"enamel",6629143,ue,c(be)+1,be,6,2,3.7,.6,[b,0,0]),n.mark(["NUM","CAPS","SCROLL"][ae],4999489,ue,c(be-7)+.4,be-7,17,4.8,[b-Math.PI/2,0,0])}if(t)for(let ae of[-249,249]){for(let ue=0;ue<7;ue++){let be=266+ue*6;n.box("resin",8748914,ae,c(be),be,27,1.2,2,.3,[b,0,0])}n.box("steel",9604737,ae,c(402)+1.5,402,25,8,17,2),n.box("resin",Mu,ae,c(402)+.5,409,16,5,8,1)}let ie=vo+a/2-13;n.mark(s?"SERIES   F   /   83":"SERIES   M   /   101",5525058,o/2-(t?88:48),c(ie)+.42,ie,48,5.2,[b-Math.PI/2,0,0])}let _=[-85,18,vo-a/2];n.turn("rubber",c_,..._,[[8,-1],[8,2],[6.3,3],[6,9],[5,11],[4.4,16],[0,16]],Jn,16);for(let O of[5,8,11])n.turn("rubber",Mu,..._,[[5,O-1],[6.8,O],[5,O+1]],Jn,12);let{ctx:y,map:E}=On(2048,1024,!0);n.finish.keycaps={roughness:.47,...E?{map:E}:{}};let A=new Map,R=new Map,L=0;d.forEach((O,z)=>{let ie=Kt*O.w-1.5,ae=Kt*O.h-1.5,ue=ie-(s?4.6:3.7),be=ae-(s?3.5:2.9),Be=vt([[ie-1,ae-1,1.5,0,.24],[ie,ae,1.5,1.7,.55],[ie-.3,ae-.3,1.4,3,.73],[ue+1.6,be+1.5,1.6,10.1,.88],[ue+.9,be+.9,1.6,11.4],[ue,be,1.5,11.9],[ue-1.5,be-1.5,1,12.1]],2,!0,O.code==="Space"?0:3),Ce=Be.attributes.position;for(let Z=0;Z<Ce.count;Z++){let I=Ce.getZ(Z)/12,Y=O.code==="Space"?-.68*(Ce.getY(Z)/(be/2))**2:.78*(Ce.getX(Z)/(ue/2))**2;Ce.setZ(Z,Ce.getZ(Z)+I*Y)}Be.computeVertexNormals(),u_(y,O,z)(Be,ue,be);let ve=b+(2-O.row)*.039;n.put(Be,"keycaps",new Xe(h[O.style]).multiplyScalar(.935+.062*(z*33%29/28)),O.x,c(O.z)+1.2,O.z,[ve-Math.PI/2,0,0]),A.set(O.code,{first:L,count:Ce.count,held:new Set}),L+=Ce.count});let S=s?{ControlRight:"ControlLeft",AltRight:"AltLeft",ArrowLeft:"Numpad4",ArrowRight:"Numpad6",ArrowUp:"Numpad8",ArrowDown:"Numpad2",Delete:"NumpadDecimal",Insert:"Numpad0",Home:"Numpad7",End:"Numpad1",PageUp:"Numpad9",PageDown:"Numpad3"}:{},M=s?.0048:.00365,P,N;function H(O,z){for(let ie=O.first;ie<O.first+O.count;ie++)P.setY(ie,N[ie]+z);P.needsUpdate=!0}function q(){let O=n.mesh.keycaps;O.userData.layout=e,O.userData.keys=Array.from(A.keys()),P=O.geometry.attributes.position,P.setUsage(ql),N=Float32Array.from({length:P.count},(z,ie)=>P.getY(ie))}function j(O,z=!0){let ie=A.get(S[O]||O);if(!ie)return!1;let ae=!!z,ue=ie.held.size>0;return ae?ie.held.add(O):ie.held.delete(O),ue===ie.held.size>0||(H(ie,ae?-M:0),ae?R.delete(ie):R.set(ie,0)),!0}function K(O){if(!(!Number.isFinite(O)||O<=0))for(let[z,ie]of R){let ae=ie+O,ue=s?.16:.11;if(ae>=ue)H(z,0),R.delete(z);else{let be=ae/ue;H(z,M*(s?.27:.18)*Math.sin(be*kt*1.6)*Math.exp(-4*be)),R.set(z,ae)}}}return{bind:q,keyDown:j,update:K,jack:_}}var bo=12884312,Ss=15187575,Rc=8414276,Tu=2434601,h_=8947332,_f=[0,0,-Math.PI/2];function vf(n,e,t,i){n.turn("rubber",Tu,e,0,t,[[0,0],[96,0],[99,2],[99,6],[95,10]],null,64),n.turn(i?"gold":"enamel",i?bo:3158840,e,0,t,[[94,5],[101,7],[101,10],[98,13],[89,15],[88,17],[89,19],[85,23],[77,26],[57,30],[40,31],[0,31]],null,64),n.turn("gold",i?Ss:Rc,e,0,t,[[88,16],[90,17],[90,18],[88,19]],null,64),n.tube("rubber",Tu,3.2,[[e,7,t-91],[e-30,4,t-158],[e-131,3.3,t-204],[e-160,3.3,t-337],[e-118,3.3,-493],[e-143,4,-648]])}function d_(n,e,t,i){let s=new Uint8Array(8192);for(let u=0;u<32;u++)for(let h=0;h<64;h++){let d=Math.abs(h/31.5-1),f=Math.abs(u/15.5-1),m=4*(u*64+h),x=(1-.89*d**4)*(1-.78*f**6);s[m]=s[m+1]=s[m+2]=18+Math.round(237*x),s[m+3]=255}let r=new Ni(s,64,32);r.magFilter=r.minFilter=Nt,r.needsUpdate=!0,n.finish.jade.emissiveMap=r;let o=44,a=[[-142,.015],[-142,.79],[-141.5,.86],[-140,.91],[-137,.95],[-132,.98],[-123,1],[-104,1.01],[0,1.015]];a.push(...a.slice(0,-1).reverse().map(([u,h])=>[-u,h]));let c=(u,h,d,f)=>{let m=f?.955:1;return[u*(f?.978:1),h*Math.cos(d)*70*m,h*Math.sin(d)*81*m]},l=1.94;for(let u of[!1,!0]){let h=[],d=[],f=[],m=[];a.forEach(([x,g],p)=>{for(let b=0;b<=o;++b){let _=(2*b/o-1)*l;if(h.push(...c(x,g,_,u)),m.push(.5+x/284,b/o),f.push((.6+.4*g)*(1-.38*(Math.abs(_)/l)**4)),b&&p){let y=p*(o+1)+b,E=y-o-1;u?d.push(E-1,y-1,y,E-1,y,E):d.push(E-1,E,y,E-1,y,y-1)}}}),n.put(gu(h,d,m,f),u?"bulb":"jade",u?15785915:297312,e,t,i)}for(let u of[-1,1]){let h=a.map(([f,m])=>c(f,m,u*l,!1)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("jade",288068,3.2,h,44);let d=a.map(([f,m])=>c(f,m,u*l,!0)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("bulb",16772308,1.8,d,44)}}function f_(n){vf(n,-562,-5,!0),n.turn("gold",bo,-562,0,-5,[[42,30],[43,33],[40,36],[28,38],[24,42],[21,48],[17,61],[16,63],[16,71],[12,72],[10,78],[10,252],[13,253],[14,256],[14,262],[18,268],[21,274],[22,283],[20,292],[13,299],[0,301]],null,44);for(let o of[61,71,253,261])n.turn("gold",Ss,-562,o,-5,[[12,-2],[17,-1],[17,1],[12,2]]);for(let o of[-1,1]){let a=[[0,281],[51,286],[110,307],[144,341],[156,383],[157,425]];n.tube("gold",bo,6.5,a.map(([c,l])=>[-562+o*c,l,-5]),42,12),n.turn("gold",bo,-562,425,-5,[[15,140],[16,143],[16,145],[11,147],[11,151],[14,153],[14,160],[11,164],[0,164]],[0,0,-o*Math.PI/2]),n.turn("gold",Ss,-562,425,-5,[[7,163],[7,171],[5,173],[0,173]],[0,0,-o*Math.PI/2],8)}d_(n,-562,425,-5),n.turn("bulb",16772304,-562,430,-5,[[0,-91],[14,-88],[22,-80],[25,-68],[25,68],[22,80],[14,88],[0,91]],_f),n.turn("gold",Rc,-562,430,-5,[[22,87],[22,106],[16,109],[16,141]],_f);for(let o of[-1,1])for(let a of[142,149])n.turn("gold",Ss,-562,425,-5,[[11,a],[17,a+1],[16,a+3],[11,a+4]],[0,0,-o*Math.PI/2],40);let s=-461,r=37;n.tube("gold",Rc,.74,[[s,445,r],[s,335,r],[s,263,r]],6,5);for(let o=0;o<29;o++)n.put(new so(1.86,6,4),"gold",Ss,s,408-o*5,r);return n.turn("gold",Ss,s,262,r,[[0,-20],[4,-18],[6,-12],[5,-4],[2,0],[2,6],[0,6]]),Wt(-562,377,11)}function p_(n){vf(n,-599,-75,!1),n.box("rubber",Tu,-591,31,-19,23,8,34,3),n.box("enamel",10763814,-591,36,-19,18,8,26,2,[-.18,0,0]),n.turn("steel",h_,-599,0,-75,[[27,30],[27,34],[18,39],[15,43],[15,87],[13,91],[10,92],[10,102]]);let i=Wt(-510,496,34),s=new Wn([Wt(-599,87,-75),Wt(-619,243,-87),Wt(-640,418,-59),Wt(-606,505,-40),Wt(-542,531,3),i]),r=new mi(s,308,10,12),o=r.attributes.position;for(let u=0;u<=308;u+=2){let h=s.getPointAt(u/308);for(let d=u*13;d<u*13+13;d++){let f=Wt().fromBufferAttribute(o,d).lerp(h,.145);o.setXYZ(d,f.x,f.y,f.z)}}r.computeVertexNormals(),n.put(r,"steel",5856094);let a=Wt(-.52,.743,-.426).normalize(),c=new bn().setFromUnitVectors(Wt(0,1,0),a),l=(u,h,d)=>n.turn(u,h,i.x,i.y,i.z,d,c,64);l("gold",bo,[[20,-8],[20,10],[17,15],[11,16],[8,9]]),l("enamel",4289641,[[92,-155],[93,-151],[91,-148],[87,-144],[86,-132],[78,-102],[68,-82],[56,-68],[39,-57],[36,-52],[36,-10],[32,-4],[22,-2],[13,-2]]);for(let u of[-51,-46,-11])l("gold",Rc,[[35,u],[37,u-.5],[37,u+1.5],[35,u+2]]);for(let u=0;u<20;u++){let h=kt*u/20,d=Wt(35.9*Math.sin(h),-30,35.9*Math.cos(h)).applyQuaternion(c).add(i),f=c.clone().multiply(new bn().setFromAxisAngle(Wt(0,1,0),h));n.box("rubber",1515037,d.x,d.y,d.z,3.8,20,1.45,.64,f)}return l("enamel",2381648,[[86,-139],[89,-140],[90,-142],[89,-144],[87,-145]]),l("gold",Ss,[[88,-157],[93,-156],[94,-152],[92,-149],[87,-152]]),l("bulb",15261899,[[14,-49],[48,-71],[64,-84],[76,-111],[88,-155]]),l("bulb",16770753,[[0,-163],[14,-159],[27,-149],[32,-132],[32,-119],[28,-108],[18,-97],[15,-90],[15,-57]]),i.clone().addScaledVector(a,-183)}function bf(n,e){let t=(e==="task"?p_:f_)(n).multiplyScalar(.001);function i(s){let r=s===!0?1:Math.max(0,Number(s)||0);n.mesh.bulb.material.emissiveIntensity=1.8*r,n.mesh.jade&&(n.mesh.jade.material.emissiveIntensity=.49*r)}return{position:t,setLamp:i}}function Mf({device:n="tv",color:e,lamp:t="banker",keyboard:i="F",screenMaterial:s,staged:r=!1}={}){let o=new Vi,a=o.group;o.staged=r;let c=e??(n==="tv"?7824985:13420207),l=new Map;function u(R,L,S,M=0,P=0,N=1){let H=new tt().makeTranslation(R,0,L).multiply(new tt().makeRotationY(S)).multiply(new tt().makeScale(N,N,N)).multiply(new tt().makeTranslation(-M,0,-P));for(let[j,K]of o.batches){for(let O=l.get(j)||0;O<K.length;++O)K[O].applyMatrix4(H);l.set(j,K.length)}let q=H.clone();return q.elements[12]/=1e3,q.elements[14]/=1e3,q}let h=gf(o,n,c,s??new xt({color:1649190,roughness:.13,metalness:.16})),d=r?u(-302,94,.435):new tt;r&&h.applyMatrix4(d);let f=yf(o,i,n==="portable"),m=r?u(248,313,-.105,0,300,n==="portable"?1:1.14):d,x=bf(o,t);if(r){let R=t==="banker"?u(177,-154,-.16,-562,-5,.9):u(104,-108,.12,-599,-75,1.02);x.position.applyMatrix4(R)}ff(o,d,m,f.jack,n==="tv",i==="cassette"),o.bake(),f.bind();let g=[],p=h.quaternion.clone();for(let R of["size","font","phosphor"]){let L=o.mesh[R];if(!L)continue;let S=new D(...Mi[R].center).multiplyScalar(.001).applyMatrix4(d);L.geometry.translate(-S.x,-S.y,-S.z),L.geometry.applyQuaternion(p.clone().invert()),L.position.copy(S),g.push({id:R,obj:L})}function b(R){for(let{id:L,obj:S}of g)S.quaternion.copy(p),S.rotateZ($u(L,R[L]))}x.setLamp(!0);let _=Object.values(o.mesh).concat(h),y=new Set(_.map(R=>R.geometry));for(let{material:R}of _)if(R!==s){y.add(R);for(let L of Object.values(R))L?.isTexture&&y.add(L)}let E=!1;function A(){if(!E){E=!0;for(let R of y)R.dispose();y.clear(),a.removeFromParent(),a.remove(..._)}}return{group:a,screen:h,receiver:d,board:m,tune:b,transport(R){o.mesh.tapeLed&&(o.mesh.tapeLed.material.emissiveIntensity=R?6:.06)},lampPoint:x.position,keyDown:f.keyDown,update:f.update,setLamp:x.setLamp,dispose:A}}var Sf=["M108 194 H357 L349 386 C316 383 280 371 248 350 C214 329 188 300 169 242 L128 231 C116 228 108 218 108 204 Z M204 223 C224 221 259 222 300 226 L235 254 C216 262 204 253 203 241 C202 232 207 227 218 225 Z M236 274 L310 246 L259 311 C249 324 233 322 227 310 C222 299 225 287 236 274 Z M283 292 L330 251 L307 343 C303 359 289 363 279 355 C270 348 270 335 276 321 Z","M383 194 H632 V204 C632 218 624 228 612 231 L571 242 C552 300 526 329 492 350 C460 371 424 383 391 386 Z M536 223 C516 221 481 222 440 226 L505 254 C524 262 536 253 537 241 C538 232 533 227 522 225 Z M504 274 L430 246 L481 311 C491 324 507 322 513 310 C518 299 515 287 504 274 Z M457 292 L410 251 L433 343 C437 359 451 363 461 355 C470 348 470 335 464 321 Z","M366 60 L374 60 L388 390 H352 Z","M352 390 H388 L399 571 L370 594 L341 571 Z","M354 594 H386 L385 617 H355 Z","M334 617 H406 V631 H334 Z","M320 631 H420 V644 H320 Z","M351 398 L359 398 L357 553 L348 553 Z","M363 398 L369 398 L369 553 L361 553 Z","M371 398 L377 398 L379 553 L371 553 Z","M381 398 L389 398 L392 553 L383 553 Z","M366 60 L370 45 L374 60 Z"],wf=["M17.697 6.15H29.447Q35.797 6.15 37.756 9.4Q38.824 11.2 39.938 19.6L44.046 50.85L62.309 17.15Q65.584 11.15 70.019 8.4Q73.747 6.15 79.797 6.15H89.397L74.89 74.4H61.24L72.633 20.8L43.54 74.4H33.79L28.095 21.45L16.84 74.4H3.19ZM126.199 56.45H108.599L106.807 48.65L92.884 74.4H77.734L115.491 6.15H122.441Q126.341 6.15 130.266 8.15Q134.698 10.35 135.816 18.5L143.734 74.4H128.434ZM107.779 46.9H125.029L123.939 38.15L121.856 20.9ZM209.891 16.0H186.441Q179.541 16.0 178.296 16.45Q175.715 17.3 173.626 19.6Q170.311 23.2 169.259 28.15L164.434 50.85Q163.169 56.8 163.978 60.05Q164.327 61.7 165.651 63.0Q167.765 65.05 170.765 65.05H177.765Q181.915 65.05 184.579 62.4Q186.604 60.4 187.167 57.75L189.473 46.9H176.673L175.003 37.35H205.153L200.254 60.4Q198.373 69.25 191.206 72.15Q185.185 74.6 177.285 74.6H168.285Q152.585 74.6 150.107 66.5Q148.562 61.3 150.369 52.8L155.343 29.4Q158.457 14.75 167.044 9.4Q171.721 6.45 179.321 6.45H202.121Q209.621 6.45 209.891 16.0ZM215.893 74.3H202.243L216.697 6.3H230.347ZM234.262 6.2H247.912L237.731 54.1Q236.509 59.85 238.28 62.1Q240.073 64.25 243.117 64.75Q243.985 64.9 247.185 64.9H249.585Q254.485 64.9 256.919 63.8Q259.745 62.5 261.12 60.5Q262.77 58.15 263.631 54.1L273.791 6.3H287.441L276.898 55.9Q274.411 67.6 264.765 72.05Q261.768 73.45 258.587 73.95Q255.405 74.45 249.555 74.45H243.155Q235.605 74.45 232.547 73.55Q227.065 72.05 224.797 67.9Q222.168 63.1 223.698 55.9ZM277.011 64.75H303.361Q310.711 64.75 312.961 62.4Q314.611 60.75 315.919 54.6Q317.725 46.1 316.755 44.55Q315.931 43.25 312.281 43.25H297.531Q287.731 43.25 285.281 39.25Q283.018 35.55 284.882 27.25Q285.719 23.55 285.931 22.55Q287.121 16.95 289.138 14.05Q292.601 9.05 297.691 7.45Q301.806 6.2 309.006 6.2H328.156Q335.656 6.2 335.927 15.75H308.827Q303.627 15.75 301.559 17.95Q300.079 19.5 298.9 25.05Q297.933 29.6 298.389 31.45Q298.961 33.7 304.411 33.7H320.311Q331.161 33.7 331.539 41.8Q331.702 44.8 329.895 53.3Q327.992 62.25 326.669 64.95Q324.359 69.7 318.006 72.3Q313.231 74.3 304.331 74.3H284.781Q277.281 74.3 277.011 64.75Z","M107.097 85.15H120.747L108.27 143.85H140.17L138.14 153.4H106.24Q100.49 153.4 98.421 152.55Q93.217 150.45 95.034 141.9ZM157.055 153.3H143.405L157.859 85.3H171.509ZM161.528 153.4 176.035 85.15H187.835Q192.435 85.15 193.851 86.25Q195.654 87.65 196.806 93.05L205.703 134.7L216.235 85.15H229.185L214.678 153.4L201.649 153.3Q198.949 153.3 197.314 151.35Q195.886 149.6 194.478 143.05L185.52 101.45L174.478 153.4ZM240.417 111.55H250.767L270.897 85.3H285.797L260.511 118.4L271.311 153.45H256.661L247.738 121.1H238.388L231.511 153.45H217.861L232.347 85.3H245.997Z"];function Tf(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Ic(n,e=!1){let t="#fff6db",i="#093e3d",s="#997043";n.fillStyle=t,n.fillRect(0,0,1536,512);for(let[r,o,a]of[[22,7,i],[35,3,s],[459,3,s],[468,9,i]])n.fillStyle=a,n.fillRect(0,r,1536,o);if(n.save(),e===!0){n.restore();return}n.translate(768,48),n.scale(.38,.38),n.translate(-370,0),n.lineWidth=3,n.lineJoin="round",n.strokeStyle=i,Sf.forEach((r,o)=>{let a=new Path2D(r);n.fillStyle=o>=7&&o<11?t:i,n.fill(a,"evenodd"),o<7&&n.stroke(a)}),n.restore(),n.save(),n.translate(768-341.927/2,296),wf.forEach((r,o)=>{n.fillStyle=o?"#196958":i,n.fill(new Path2D(r))}),n.restore()}function Pc(n){let e=Tf(108);n.fillStyle="#713a21",n.fillRect(0,0,512,96);for(let t=0;t<360;t++){let i=e()*110-7;n.strokeStyle=e()<.5?"#1b090733":"#ffc68d29",n.lineWidth=.4+e()*1.5,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,i+4*Math.sin(.012*s+i*.065)+.4*Math.cos(s*.1+i));n.stroke()}}function Ef(n,e){let t=n.getContext("2d"),{width:i,height:s}=n,r=e===1,o=Tf(613+e),a=s*.61,c=i*(r?.36:.63),l=s*(r?.39:.26);function u(d,f,m){let x=t.createLinearGradient(0,d,0,f);m.forEach((g,p)=>x.addColorStop(p/(m.length-1),g)),t.fillStyle=x,t.fillRect(0,d,i,f-d)}function h(d,f){t.fillStyle=d,t.beginPath();for(let[m,x]of f)t.lineTo(m,x);t.closePath(),t.fill()}if(t.save(),u(0,s,r?["#5b4264","#ed8670","#ffe69a","#f28b62"]:["#142040","#317997","#e4e6bb","#426b80"]),!r){t.fillStyle="#fff2ca";for(let d=0;d<80;d++)t.fillRect(o()*i,o()*s*.41,2,2)}t.beginPath(),t.arc(c,l,r?64:44,0,Math.PI*2),t.fillStyle=r?"#ffe9aa":"#fff6d8",t.fill();for(let d=0;d<27;d++)t.fillStyle=r?"#ffe3ba38":"#e5faff22",t.fillRect(o()*i-80,o()*s*.45,o()*220+20,1+o()*7);for(let d=0;d<3;d++){let f=[[0,a+1]];for(let m=0;m<i+83;m+=82)f.push([m,a-(1-d*.29)*(o()*.15+.057)*s]);f.push([i,a+1]),h((r?["#bb6968","#834768","#553458"]:["#6597a3","#3b637e","#274258"])[d],f)}u(a,s,r?["#ffc088","#80445f"]:["#8dced1","#1d395f"]);for(let d=0;d<390;d++){let f=o()*i,m=o()*(s-a);t.fillStyle=Math.abs(f-c)<14+o()*57?"#fff5c3c4":"#241f501f",t.fillRect(f-16,a+m,o()*48+4,o()*3+1)}if(r){h("#302138",[[0,s],[0,397],[289,412],[475,355],[i,322],[i,s]]);for(let d=0;d<3;d++){let f=71+226*d,m=282-67*d;t.fillStyle="#302138",t.fillRect(f-5,m,10,s-m),t.fillRect(f-34,m+12,68,6);for(let x of[-23,23])t.beginPath(),t.strokeStyle="#302138",t.lineWidth=2.8,t.moveTo(f+x,m+10),t.quadraticCurveTo(f+x+119,m+48,f+x+226,m-57),t.stroke()}}else{h("#142b3a",[[0,s],[0,375],[113,419],[261,500],[i,611],[i,s]]),h("#224459",[[i,366],[425,374],[373,414],[i,438]]),h("#ffe5ae",[[424,380],[432,280],[450,280],[459,381]]),t.fillStyle="#b04a34",t.fillRect(429,317,24,21),t.fillStyle="#162d40",t.fillRect(421,256,40,30),t.fillStyle="#fff4af",t.fillRect(427,258,28,21),h("#162d40",[[416,256],[441,233],[466,256]]);for(let d=0;d<21;d++){let f=o()*250,m=400+f*.49,x=40+o()*(252-f*.8);for(let g=0;g<4;g++){let p=m-g*x*.2,b=x*(.22-g*.035);h("#142b3a",[[f-b,p],[f,p-x*.52],[f+b,p]])}}}t.restore()}var m_={index:"Choose the left or right frame, or the mug.",type:"Choose a PNG, JPEG or WebP photograph.",size:"Choose a non-empty image of at most 8 MiB.",decode:"This image could not be opened. Try a different photograph.",storage:"Local photo storage is unavailable. The previous print is unchanged.",disposed:"The desk is closed."},kn=n=>Object.assign(new Error(m_[n]),{code:n}),Af=new Map([["image/png",[137,80,78,71,13,10,26,10]],["image/jpeg",[255,216,255]],["image/webp",[82,73,70,70,null,null,null,null,87,69,66,80]]]);async function g_(n,{width:e,height:t}){if(!(n instanceof Blob)||!Af.has(n.type))throw kn("type");if(!n.size||n.size>8*1024*1024)throw kn("size");let i=await n.slice(0,12).arrayBuffer().catch(()=>{throw kn("decode")}),s=new Uint8Array(i);if(!Af.get(n.type).every((o,a)=>o===null||s[a]===o))throw kn("type");let r;try{r=await createImageBitmap(n,{imageOrientation:"from-image"});let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),c=Math.min(r.width/e,r.height/t),l=e*c,u=t*c;if(a.fillStyle="#fff6db",a.fillRect(0,0,e,t),a.imageSmoothingQuality="high",e===1536){Ic(a,!0);let h=Math.min(440/r.width,392/r.height),d=r.width*h,f=r.height*h;a.drawImage(r,0,0,r.width,r.height,(e-d)/2,250-f/2,d,f)}else a.drawImage(r,(r.width-l)/2,(r.height-u)/2,l,u,0,0,e,t);return a.getImageData(0,0,e,t).data}catch{throw kn("decode")}finally{r?.close()}}function x_(){return new Promise((n,e)=>{let t=indexedDB.open("magius-nightdesk-album",1);t.onupgradeneeded=()=>t.result.createObjectStore("prints");let i=!1;t.onerror=t.onblocked=()=>{i=!0,e(kn("storage"))},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>s.close(),i?s.close():n(s)}}).catch(()=>null)}function Cf(n,e){let t=x_(),i=new Set,s=!1;function r(){if(s)throw kn("disposed")}async function o(h,d){let f=await t;if(r(),!f)throw kn("storage");try{return await new Promise((m,x)=>{let g=f.transaction("prints",d===void 0?"readonly":"readwrite");i.add(g);let p=g.objectStore("prints");g.onabort=()=>{i.delete(g),x(kn("storage"))};let b=d===void 0?p.get(h):d===null?p.delete(h):p.put(d,h);g.oncomplete=()=>{i.delete(g),m(b.result)}})}catch{throw r(),kn("storage")}}function a(h,d){r();let f=n[h],m=f.image;if(d===null)e(m,h);else{if(!(d instanceof Uint8ClampedArray)||d.length!==4*m.width*m.height)return;let x=m.getContext("2d"),g=x.createImageData(m.width,m.height);g.data.set(d),x.putImageData(g,0,0)}f.needsUpdate=!0}let c=n.map((h,d)=>o(d).then(f=>a(d,f)).catch(()=>{}));async function l(h,d){if(r(),!Number.isInteger(h)||h<0||h>=n.length)throw kn("index");let f=c[h].then(async()=>{r();let m=d===null?null:await g_(d,n[h].image);await o(h,m),a(h,m)});return c[h]=f.catch(()=>{}),f}function u(){s=!0;for(let h of i)try{h.abort()}catch{}i.clear(),t.then(h=>h?.close())}return{setPhoto:l,dispose:u}}function Eu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),i);let s=new pi(i);return s.colorSpace=Ut,s.anisotropy=4,s}function _i(n,e,t,i,s=0,r=0,o=0){let a=new je(t,i);return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function Rf(n){return new Dn(n.map(([e,t])=>new fe(e,t)),80,-Math.PI)}function y_(n){let e=new nn;e.name="MAGIUS LINK / Porcelain",e.position.set(.232,0,.013),e.rotation.y=-.14,n.add(e);let t=[[0,.002],[.037,.002],[.039,1e-4],[.043,1e-4],[.045,.004],[.051,.007],[.054,.012],[.055,.018],[.058,.112],[.058,.12],[.057,.122],[.055,.123],[.053,.122],[.052,.12],[.051,.018],[.048,.013],[.043,.011],[0,.011]],i=Rf(t),{uv:s}=i.attributes;for(let c=0;c<s.count;c++){let l=c%t.length;s.setXY(c,s.getX(c),l>11?1:t[l][1]/.123)}let r={roughness:.23,metalness:0},o=Eu(1536,512,Ic);_i(e,"Winged lance / MAGIUS LINK",i,new xt({...r,map:o}));let a=new Wn([[-.053,.095],[-.073,.098],[-.088,.09],[-.091,.073],[-.085,.056],[-.071,.039],[-.052,.032]].map(([c,l])=>new D(c,l,0)));return _i(e,"Loop handle",new mi(a,36,.0065,12,!1),new xt({...r,color:16774875})),_i(e,"Gilt lip",new ro(.055,.00105,8,80),new xt({color:15185503,metalness:.83,roughness:.24}),0,.1227).rotation.x=Math.PI/2,_i(e,"Amber tea",Rf([[.052,.117],[.051,.116],[.049,.1155],[0,.1155]]),new cr({color:8204555,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:5249797,emissiveIntensity:.27})),o}function If(n,e,t){let i=[],s=[],r=[];for(let a=0;a<4;a++)for(let c=0;c<t.length;c++){let[l,u]=t[c],h=n/2-l,d=e/2-l,f=[[-h,-d],[h,-d],[h,d],[-h,d]],m=i.length/3,x=c/(t.length-1);i.push(...f[a],u,...f[(a+1)%4],u),s.push(0,x,1,x),c&&r.push(m-2,m-1,m+1,m-2,m+1,m)}let o=new Et;return o.setAttribute("position",new rt(i,3)),o.setAttribute("uv",new rt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function __(n,e,t,i){let s=new nn,r=new nn,[o,a]=e?[640,480]:[512,640],c=o/4e3,l=a/4e3,u=c+.038,h=l+.038;s.name=e?"Right / Copper":"Left / Walnut",e?s.position.set(.62,0,-.142):s.position.set(.412,0,-.076),s.rotation.y=e?-.5:-.24,n.add(s),_i(s,"Plinth",new zi(u*.86,.01,.052,2,.003),t,0,.005),r.rotation.x=-.14,r.position.set(0,.008+h/2*Math.cos(.14),-h/2*Math.sin(.14)),s.add(r),_i(r,"Mitred rails",If(u,h,[[0,-.009],[0,.006],[.001,.009],[.003,.01],[.008,.01],[.011,.007],[.012,.005],[.012,0]]),e?i:t),_i(r,"Inlay",If(u,h,[[.004,.0099],[.005,.0108],[.006,.0108],[.007,.0099]]),e?t:i).castShadow=!1,_i(r,"Ivory mount",new Dt(u-.018,h-.018,.011),new xt({color:15390383,roughness:.91}),0,0,-.0035);let f=Eu(o,a,(x,g)=>Ef(g,e)),m=_i(r,"Print",new Ot(c,l),new cr({map:f,roughness:.72,clearcoat:.3,clearcoatRoughness:.19,emissive:16777215,emissiveMap:f,emissiveIntensity:.18}),0,0,.0026);return m.userData.photoIndex=e,m.castShadow=!1,f}function Pf(n){let e=new nn;e.name="Desk keepsakes";let t=y_(e),i=Eu(512,96,Pc),s=new xt({map:i,bumpMap:i,bumpScale:35e-5,roughness:.4}),r=new xt({color:15113569,metalness:.71,roughness:.33}),o=[0,1].map(u=>__(e,u,s,r));o.push(t);let a=o.map(({image:u})=>u.getContext("2d").getImageData(0,0,u.width,u.height)),c=Cf(o,(u,h)=>u.getContext("2d").putImageData(a[h],0,0));n.add(e);function l(){c.dispose(),e.removeFromParent();let u=new Set;e.traverse(h=>{h.isMesh&&(u.add(h.geometry),u.add(h.material),h.material.map&&u.add(h.material.map))});for(let h of u)h.dispose();e.clear()}return{setPhoto:c.setPhoto,prints:o,dispose:l}}function Lf(){let n=document.createElement("canvas");n.width=320,n.height=240;let e=n.getContext("2d");function t(c,l,u,h,d){e.fillStyle=c,e.fillRect(l,u,h,d)}let i="#07101c",s="#47d5d3",r="#ff9254",o="#ffe8a6",a=["#142042","#203568","#3f5b88","#93778d","#dd7665","#ff9953","#ffc66d"];t(i,0,0,320,240);for(let c=0;c<110;c++)t(a[Math.floor(c/16)],16,24+c,288,1);for(let c=0;c<83;c++)t(c%2?o:s,17+c*947%282,25+c*733%51,1,1);for(let c=-31;c<=31;c++){let l=Math.round(Math.sqrt(961-c*c));(c<0||c%4)&&t(o,203-l,86+c,2*l,1)}for(let c=16;c<304;c++){let l=Math.floor(110+7*Math.sin(c*.076)+9*Math.cos(c*.033));t("#38405b",c,l,1,147-l);let u=12+Math.floor(c/9)*131%27;if(t("#0c1e34",c,147-u,1,u),c%6<2)for(let h=2;h<u-4;h+=6)c*h%11>5&&t(r,c,146-h,1,2)}for(let c=0;c<4;c++){let l=38+72*c,u=80+c*7;t(i,l,u,3,155-u),t(i,l-9,u+7,21,3);for(let h=0;h<2;h++)for(let d=0;d<72&&c<3;d++)t(i,l+d,Math.round(u+7+4*h+7*d/72+11*Math.sin(d/72*Math.PI)),1,1)}t(i,16,146,288,73);for(let c=0;c<43;c++){let l=Math.round(Math.max(0,21-Math.abs(c-21)));t(s,c+59,114-l,1,12+l),t(i,c+59,115-l,1,11+l)}t(s,63,118,36,22),t(i,65,120,32,20),t(r,69,123,24,16);for(let c=71;c<=88;c+=8)t(i,c,126,4,9);return e.fillStyle=o,e.font="900 30px monospace",e.fillText("N I G H T D E S K",31,176,258),t(s,32,185,256,1),n}function Df(n,e,t,i,s,r){let o=t/56;n.save(),n.imageSmoothingEnabled=!1,n.fillStyle="#050910",n.fillRect(0,0,1280,960);let a=r?0:Math.min(1,o*5);for(let l=0;l<960;l+=24)n.fillStyle=(Math.floor(l/24)+(r?0:t>>2))%2?"#ee622d":"#ffd584",n.fillRect(0,l,1280,24);n.fillStyle="#050810",n.fillRect(64,58,1152,844);let c=r?190:Math.min(190,Math.max(0,Math.floor((o-.1)*338)));c>0&&n.drawImage(e,16,16,288,c,64,64,1152,c*4),n.font="44px "+s,n.fillStyle="#8cfff6",n.fillText("M-84  /  "+i.boot,128,834,753),n.fillText(Math.floor(100*o)+"%",1012,834),n.fillStyle="#ffe9b5",n.fillRect(128,852,1024*o,9),a<1&&!r&&(n.fillStyle="#ffe2ad",n.fillRect(0,460,1280,7)),n.restore()}function v_(n,e){let t=[],i=0;for(let[s,r]of n.entries()){for(let o of Array.from(r))t.push({glyph:o,i:s,at:i}),i+=e*(/[，。？！：、；….,?!:;]/u.test(o)?3.1:/[\x00-\x7f]/.test(o)?.6:1);i+=e*1.35}return t}function b_(n,e=0){let t=Math.floor(n/5),i=n-5*t,s=o=>Math.abs(Math.sin(34.61*t+e+o)*8354.43)%1,r=(i-.16-s(1)*2.85)/(.74+s(2)*1.14);return r<0||r>1?-1:s(3)>.5?r:1-r}function Uf(){let n=document.createElement("canvas");n.width=1280,n.height=960;let e=n.getContext("2d"),t=Lf(),i=new pi(n);i.minFilter=Nt,i.generateMipmaps=!1;let s=Math.random()*200,r={sweep:{value:-1},warm:{value:0},face:{value:i},time:{value:0},pulse:{value:0},steady:{value:0},day:{value:0},power:{value:1},lock:{value:-1},lamp:{value:0},sky:{value:new Xe},eye:{value:0}};for(let _ of["scan","curve","sync","fringe","bloom","grain","shade"])r[_]={value:0};let o=new Ft({uniforms:r,vertexShader:`
  varying vec2 v;
  void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
  varying vec2 v;
  uniform sampler2D face;
  uniform vec3 sky;
  uniform float sweep,warm,time, pulse, steady, day, power, lock, lamp, eye;
  uniform float scan, curve, sync, fringe, bloom, grain, shade;
  float noise(vec2 p){return fract(sin(dot(p,vec2(36.3,76.4)))*6853.7);}
  void main(){
   vec2 p=v-.5;
   float r=dot(p,p);
   float t=time*(1.-steady);
   vec2 q=.5+p*(1.+.118*curve*r);
   float y=floor(q.y*278.);
   float broken=pulse*(1.-steady);
   float shift=noise(vec2(y,floor(t*23.)))-.5;
   float start=step(0.,lock)*(1.-smoothstep(.0,.56,lock))*(1.-steady);
   float wave=noise(vec2(floor(t*1.15),5.));
   float jitter=noise(vec2(13.,floor(t*19.)))-.5;
   float slip=smoothstep(.72,.99,wave)*(1.-smoothstep(.08,.33,fract(t*1.15)))*(1.-steady);
   float lineWidth=max(.0016,fwidth(q.y)*.69);
   float distanceToHead=abs(q.y-sweep);
   float track=smoothstep(0.,.14,sync)*(1.-steady);
   float thin=track*(1.-smoothstep(.0,lineWidth*1.6,distanceToHead));
   float band=track*exp(-distanceToHead*147.);
   float agc=sync*(1.-steady);
   q.x+=shift*(.0022*sync+.042*broken*sync)+sync*broken*.014*sin(q.y*34.+time*32.)+(.003+.014*sync)*band+thin*(.006+shift*.016);
   q.y+=agc*jitter*(.003+.093*slip+.22*broken)+start*.11*sin(t*53.)*min(1.,sync*5.);
   if(lock>=0.&&sync>0.) q.y=fract(q.y);
   float inputStrip=step(.045,q.y)*(1.-step(.163,q.y));
   float amount=.0026+r*.0029+broken*.018+band*.010+thin*.011;
   vec2 gap=vec2(fringe*amount,0.);
   // Luminance travels ahead of chroma. A warm phosphor throws red to
   // the right, the cooler prompt throws blue out of register to the left.
   gap*=mix(1.,-1.,warm);

   vec3 col=vec3(texture2D(face,q+gap).r,texture2D(face,q).g,texture2D(face,q-gap).b);
   vec3 pure=texture2D(face,q).rgb;
   float warmBody=warm*(1.-inputStrip);
   col+=warmBody*fringe*vec3(pure.g*.48,pure.r*.18,pure.g*.38);
   col.b+=inputStrip*fringe*max(0.,texture2D(face,q-1.52*gap).b-pure.b)*.93;
   col+=thin*vec3(.24,.29,.32);
   float raster=1.-.39*scan*(.5+.5*cos(q.y*1281.77));
   float snow=grain*(.45+broken*.73+.19*slip+.41*band);
   vec2 cells=floor(q*vec2(506.,387.));
   float n=.62*noise(cells+floor(t*21.))+.26*noise(gl_FragCoord.xy+floor(t*18.))+.12*noise(vec2(y,floor(t*13.)));
   float roll=1.-.18*band;
   vec2 ref=v+vec2(eye*.85,.05*eye);
   // Blinds in the upper left glass and an amber lamp caught in the right bevel.
   vec2 off=(ref-vec2(.07,.84))*vec2(5.,4.);
   vec3 glass=vec3(.0018,.003,.004)+.035*sky*exp(-dot(off,off))*(.33+.67*smoothstep(-.1,.12,sin(74.*(ref.y+.052*ref.x))));
   float edge=pow(abs(p.x)*2.,9.)+pow(abs(p.y)*2.,13.);
   glass+=edge*(.012+.042*day)*vec3(.9,1.,1.);
   glass+=.24*lamp*vec3(1.,.51,.19)*exp(-pow(abs(ref.x-.966+.108*(ref.y-.5)*(ref.y-.5))*67.,2.)-pow(abs(ref.y-.77)*6.,2.));
   vec3 rgb=power*(col*raster*roll+n*snow*vec3(1.,.93,.98))*(1.-1.21*shade*r);
   if(lock>=0. && steady==0. && sync>0.){
    float open=smoothstep(0.,.26,lock);
    rgb*=1.-smoothstep(open*.54,open*.54+.025,abs(p.y));
    rgb+=vec3(.92,.9,.76)*start*exp(-abs(p.y)*135.);
   }
   gl_FragColor=vec4(pow(max(rgb,vec3(0.)),vec3(2.05))*vec3(1.34,1.32,1.44)+glass,1.);
  }`}),a,c,l=-1,u="",h,d=0,f=-1,m=!1;function x(_){let y=[];for(let E of _.split(`
`)){let A="";for(let R of E.match(/[A-Za-z0-9’'-]+\s?|./gu)||[])for(A&&e.measureText(A+R).width>1090&&!/^[。、，？！.,!?]/.test(R)&&(y.push(A),A=""),A+=R;e.measureText(A).width>1140;){let L=Array.from(A),S=L.length-1;for(;S>1&&e.measureText(L.slice(0,S).join("")).width>1100;)S--;y.push(L.slice(0,S).join("")),A=L.slice(S).join("")}y.push(A)}return y}function g(_){c=_,r.warm.value=+(_.phosphor==="amber");let{size:y=60,lang:E,text:A,page:R=0}=c,L=(E==="ja"?"MagiJP":"MagiCN")+', Consolas, "Microsoft YaHei", "Yu Gothic", monospace';a={pixel:L,sans:'"Microsoft YaHei", "Yu Gothic", sans-serif',serif:'SimSun, "Yu Mincho", serif',mono:'Consolas, "NSimSun", monospace'}[_.font]||L;let S=JSON.stringify([_.node,_.turn,_.title,A,R,E,y,a,_.rate,document.fonts.status]);if(S!==u){e.font=y+"px "+a;let M=x(A),P=Math.round(y*1.32),N=Math.max(1,Math.floor(564/P)),H=M.slice(R*N,R*N+N);h={rows:H,lead:P,pages:Math.ceil(M.length/N),events:v_(H,_.rate)},d=performance.now(),m=!_.rate||!!r.steady.value||!!_.command,u=S}return _.command&&(m=!0),f=-1,l<0&&p(performance.now()),h.pages}function p(_){if(l>=0||!h)return;let{title:y,command:E,info:A,phosphor:R,page:L=0,size:S}=c,{events:M,pages:P,rows:N,lead:H}=h,q=_-d,j=M.length;if(!m&&!r.steady.value)for(;j>0&&M[j-1].at>q;)j--;if(j===M.length&&(m=!0),j===f)return;f=j;let K=N.map(()=>""),[O,z]=ii[R]||ii.green;for(let ie=0;ie<j;ie++){let ae=M[ie];K[ae.i]+=ae.glyph}e.shadowBlur=0,e.fillStyle=z,e.fillRect(0,0,1280,960),e.fillStyle=O,e.fillRect(77,68,1126,67),e.fillStyle="#141910",e.font="44px "+a,e.fillText("▸ "+y,98,117,850),e.fillText(String(L+1).padStart(2,"0")+" / "+String(P).padStart(2,"0"),985,117,205),e.fillStyle=O,e.font=S+"px "+a,e.shadowColor=O,e.shadowBlur=13*r.bloom.value,K.forEach((ie,ae)=>e.fillText(ie,84,156+S+ae*H,1124)),e.font="42px "+a,e.fillText(A,86,774,1090),e.shadowBlur=0,e.fillStyle="#505761",e.fillRect(79,801,1122,98),e.fillStyle=O,e.fillRect(79,797,1122,5),e.fillRect(79,898,1122,4),e.fillStyle="#f1fbff",e.shadowColor="#86cfff",e.shadowBlur=10*r.bloom.value,e.font=Math.min(S,69)+"px "+a,e.fillText("> "+Array.from(E).slice(-20).join("")+"▌",84,877,1100),i.needsUpdate=!0}function b(_,y){r.sweep.value=b_(y/1e3,s);let E=Math.floor(_*56);if(r.lock.value=_<0?-1:_*2.8,!!c){if(E<0){l>=0&&(d=y,f=-1,m=!c.rate||!!c.command),l=-1,p(y);return}l!==E&&(l=E,e.shadowBlur=0,Df(e,t,E,c,a,r.steady.value||!r.sync.value),i.needsUpdate=!0)}}return{material:o,paint:g,boot:b,uniforms:r,finish(){m=!0},dispose(){i.dispose(),o.dispose()}}}var ws=1184532,Lc=3618615,Ts=14141097,Dc=16180934,M_=[63,6,91,79,102,109,125,7,127,111];function S_(n,e){let t=n.createLinearGradient(0,0,0,272);t.addColorStop(0,"#130a0b"),t.addColorStop(.47,"#2a1010"),t.addColorStop(1,"#100608"),n.fillStyle=t,n.fillRect(0,0,816,272),n.save(),n.translate(408,136),n.transform(1,0,-.076,1,0,0);let i=new Path2D,s=new Path2D;for(let[r,o]of[-269,-107,107,269].entries()){let a=M_[e[r]],c=(l,u,h,d=!1)=>{let f=a&l?i:s,m=d?43:48;f.moveTo(o+u+(d?0:-m),h+(d?-m:0));for(let[x,g]of[[12-m,-12],[m-12,-12],[m,0],[m-12,12],[12-m,12]])f.lineTo(o+u+(d?-g:x),h+(d?x:g));f.closePath()};c(1,0,-94),c(2,53,-47,!0),c(4,53,47,!0),c(8,0,94),c(16,-53,47,!0),c(32,-53,-47,!0),c(64,0,0)}for(let r of[-42,42])i.rect(-12,r-12,24,24);n.fillStyle="#391615",n.fill(s),n.shadowColor="#ff300a",n.shadowBlur=33,n.fillStyle="#ff3310",n.fill(i),n.shadowBlur=10,n.fillStyle="#ff7241",n.fill(i),n.restore(),n.fillStyle="#ffdfba0a",n.beginPath(),n.moveTo(0,0),n.lineTo(816,0),n.lineTo(816,58),n.lineTo(0,114),n.fill()}function w_(n){let e=n.createLinearGradient(0,0,0,192);e.addColorStop(0,"#071617"),e.addColorStop(.5,"#165050"),e.addColorStop(1,"#041313"),n.fillStyle=e,n.fillRect(0,0,688,192),n.textAlign="center",n.shadowColor="#40ffc0",n.shadowBlur=7;for(let[t,i]of[[!0,[88,92,96,100,104,108]],[!1,[53,60,75,95,120,160]]]){n.fillStyle=t?"#b7ffe1":"#74c8b3",n.font="bold 29px Arial, sans-serif",n.fillText(t?"FM":"AM",42,t?48:164),n.font="bold 30px Arial, sans-serif",i.forEach((s,r)=>n.fillText(s,104+108*r,t?48:164));for(let s=0;s<=50;s++){let r=s%5===0?31:s%2===0?19:12;n.fillRect(104+10.8*s,t?90:102,s%5?2:5,t?-r:r)}n.fillRect(23,t?90:99,640,3)}n.shadowBlur=0,n.fillStyle="#01060789",n.fillRect(478,0,13,192),n.shadowColor="#ff5b23",n.shadowBlur=13,n.fillStyle="#ff8443",n.fillRect(468,0,10,192),n.fillStyle="#ffe4ad",n.fillRect(471,0,3,192)}function Nf(n,e,t,i,s,r){n.put(vt([[s+5,r+5,2,61],[s+4,r+4,2,62.7],[s+3,r+3,1.5,63],[s-.6,r-.6,1,61.6,.18]]),"steel",9995113,t,i);let{ctx:o,map:a}=On(s*8,r*8);return n.finish[e]=a?{map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:e==="clock"?1.55:.86,roughness:.28,envMapIntensity:.12}:{roughness:.3},n.put(new Ot(s,r),e,a?16777215:ws,t,i,61.9),o}function T_(n){n.turn("steel",Ts,100,28,61,[[14,0],[14,1],[13.5,2],[11,2],[11,0]],_t),n.turn("rubber",Lc,100,28,62,[[12,0],[12,7],[11,8],[0,8]],_t,48);for(let i=0;i<36;i++){let s=i*kt/36;n.box("resin",5789006,100+Math.sin(s)*12,28+Math.cos(s)*12,66,.88,.68,5.5,0,[0,0,-s])}n.turn("steel",Ts,100,28,69,[[10.5,0],[10,1.6],[9,2],[0,2]],_t,48);for(let i=-7;i<=7;i++){let s=i*.32;n.box("resin",Dc,100+Math.sin(s)*16.5,28+Math.cos(s)*16.5,61.55,i%2?.6:1,i%2?1.6:2.8,.4,0,[0,0,-s])}n.mark("TUNING",Dc,100,12,61.65,20,4.2)}function E_(n){n.box("rubber",ws,-63,50.8,-5,103,1.7,101,.8);for(let t=0;t<25;t++)n.box("resin",Lc,-111+t*4,52,-5,2.3,1.6,98,.48);n.box("resin",Lc,55,50.8,-5,117,2,101,1);let e=(t,i,s,r,o)=>{n.box("rubber",ws,t,52,i,s+2,1,16,.45),n.box("resin",r,t,53.55,i,s,4.5,14,1.1),n.mark(o,ws,t,56,i,Math.min(s-3,o.length*2.8),4.8,Jn)};e(43,30,75,Ts,"S N O O Z E"),e(94,30,21,15234360,"SLEEP");for(let[t,i]of["ALARM","TIME","HOUR","MIN"].entries())e(17.5+25*t,6,21,10722189,i);for(let[t,i,s]of[[28,"AM      FM",11],[82,"VOLUME",-6]])n.box("rubber",ws,t,52,-26,42,1,6),n.box("resin",9012605,t+s,53.5,-26,11,4,10,.8),n.box("steel",Ts,t+s,55.7,-26,1.4,.6,8),n.mark(i,Dc,t,52.1,-40,27,5,Jn)}function Ff(){let n=new Vi,{group:e}=n;e.name="MAGIUS / CR-85";let t=On(512,96);t.ctx&&Pc(t.ctx),n.finish.veneer={roughness:.4,map:t.map??null};for(let u of[-103,103])for(let h of[-48,41])n.box("rubber",ws,u,2.5,h,22,5,19,1.6);n.box("rubber",Lc,0,6,-6,249,5,122,2),n.box("veneer",13350821,0,28,-6,258,46,130,3.2),n.box("resin",ws,0,28,58.5,249,42,6,1.7),n.put(vt([[252,43,3,56],[252,43,3,60],[251,42,3,62],[248,39,2,62],[247,38,2,61]]),"steel",Ts,0,28);let i=Nf(n,"clock",-66,28,102,34),s=Nf(n,"dial",34,23.5,86,24);s&&w_(s),n.mark("M A G I U S",Dc,9,41.8,61.7,32,6.2),n.box("steel",Ts,31,41.8,61.6,.7,4,.4),n.mark("CR-85     FM / AM",Ts,54,41.8,61.7,37,4.7),T_(n),E_(n),n.bake();for(let u of["clock","dial"])n.mesh[u].castShadow=n.mesh[u].receiveShadow=!1;let r=-1,o=0,a=!1;function c(u,h=0,d=!1){for(let p of[n.mesh.clock,n.mesh.dial])p.visible=!d;if(a||u<o)return;o=u+200;let f=new Date(Date.now()-6e4*h),m=f.getHours()*60+f.getMinutes();if(r===m)return;r=m;let x=String(f.getHours()).padStart(2,"0"),g=String(f.getMinutes()).padStart(2,"0");n.mesh.clock.name="Clock / "+x+":"+g,i&&(S_(i,x+g),n.mesh.clock.material.map.needsUpdate=!0)}c(0);function l(){if(!a){a=!0,e.removeFromParent();for(let u of Object.values(n.mesh))u.geometry.dispose(),u.material.map?.dispose(),u.material.dispose();e.clear()}}return{group:e,update:c,dispose:l}}function Bf(n){let e=n;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Of(n,e,t=!1){let{ctx:i,map:s}=On(n,e),r=Bf(4786),o=n,a=e;t&&(i.translate(n,0),i.rotate(Math.PI/2),o=e,a=n),i.fillStyle=t?"#794535":"#95543b",i.fillRect(0,0,o,a);let c=a/(t?45:8);for(let l=0;l<a-.01;l+=c){let u=t?r()*.28:.06+r()*.18;i.fillStyle="rgba(20,6,6,"+u+")",i.fillRect(0,l,o,c),i.save(),i.beginPath(),i.rect(0,l,o,c),i.clip();let h=r()*o,d=l+r()*c;for(let f=0;f<c*5;f++){let m=l+r()*c,x=r()*o*1.35-o*.35,g=r()**2*o*.75+21;i.beginPath(),i.strokeStyle=r()<.46?"rgba(246,192,132,.12)":"rgba(46,12,2,.19)",i.lineWidth=.2+r()*1.23;for(let p=0;p<g;p+=9){let b=x+p,_=(b-h)*.004,y=(m-d)/c;i.lineTo(b,m+Math.sin(b*.01+m*.063)*1.5+Math.cos(b*.015+m*.12)+33*y*Math.exp(-_*_-5*y*y)+Math.sin(b*.064)*.47)}i.stroke()}if(i.restore(),t){let f=i.createLinearGradient(0,l,0,l+c);for(let[m,x]of[[0,"#1c0d0aee"],[.047,"#120602cc"],[.081,"#19080377"],[.23,"#c581560a"],[.68,"#ffb88612"],[.9,"#ffca8530"],[.96,"#ffbf853f"],[1,"#341606dd"]])f.addColorStop(m,x);i.fillStyle=f,i.fillRect(0,l,o,c)}else i.fillStyle="#280f0cc0",i.fillRect(0,l,o,1.4),i.fillStyle="#e7ae8266",i.fillRect(0,l+1.6,o,1.2)}for(let l=0;l<o*a/22;l++)i.fillStyle=r()<.55?"#ffe9b528":"#0a01053a",i.fillRect(r()*o,r()*a,r()*5+.3,r()*1.5);return s.anisotropy=8,s}function A_(){let{ctx:n,map:e}=On(768,896),t=Bf(945),i=n.createLinearGradient(0,0,0,896);i.addColorStop(0,"#16263d"),i.addColorStop(.53,"#418793"),i.addColorStop(1,"#112127"),n.fillStyle=i,n.fillRect(0,0,768,896);for(let s=0;s<16;++s){let r=s*58,o=176+t()*330;n.fillStyle=t()<.5?"#162131":"#0a1622",n.fillRect(r,896-o,72,540);for(let a=0;a<4;++a)for(let c=0;c<15;++c)t()>.21||(n.fillStyle=t()<.7?"#90bfc1":"#ffe6a9",n.shadowColor=n.fillStyle,n.shadowBlur=16,n.fillRect(r+a*16+4,911-o+c*26,8,11),n.shadowBlur=0)}return e}function C_(){let{ctx:n,map:e}=On(2048,1024);n.fillStyle="#fff",n.fillRect(0,0,2048,1024),n.translate(1024,512),n.scale(1024,1024);function t(i,s,r,o,a,c,l){n.save(),n.translate(i,s),n.rotate(a),n.filter="blur("+c+"px)",n.fillStyle="rgba(14,3,5,"+l+")",n.beginPath(),n.roundRect(-r/2,-o/2,r,o,Math.min(r,o)*.15),n.fill(),n.restore()}for(let[i,s,r,o,a]of[[-.36,-.049,.6,.37,-.435],[.248,.313,.526,.202,.105],[.232,.013,.092,.092,0],[.413,-.075,.145,.041,.24],[.621,-.14,.176,.04,.5],[.65,.18,.18,.121,.22]])t(i,s,r*1.06,o*1.09,a,26,.66),t(i,s,r*.98,o*.98,a,6,.86);return t(0,-.483,2,.13,0,47,.95),e.colorSpace=Fn,e}function R_(n){let e=new Vi,t=13943195,i=5849397,s=4404010;e.box("rubber",1907481,0,0,5,144,254,15,7),e.box("resin",t,0,0,26,144,253,42,12),e.box("resin",11377527,0,2,47,135,237,6,4),e.box("resin",t,0,0,51,133,234,7,5),e.box("rubber",s,30,-5,55,60,78,3,2);for(let o=0;o<12;o++){let a=12+o%3*18,c=22-Math.floor(o/3)*18;e.box("resin",o===11?10893600:10128241,a,c,59,15.2,15,7,2),e.mark("123456789*0#"[o],16773076,a,c,62.6,6,8)}e.box("steel",8216893,30,51,56,60,20,3,1),e.box("resin",15981997,30,51,58,56,16,2),e.mark("EXT.   317",s,30,51,59.15,44,10);for(let o=0;o<5;o++)e.box("rubber",s,30,-65-o*5,55,47,1.9,1.9,.65);e.box("pilot",14102549,31,86,56,25,7,4,2);for(let o of[-1,1]){let a=o*89;e.box("rubber",s,-34,a,55,58,60,12,6),e.box("resin",t,-34,a,76,61,64,43,12),e.box("resin",12035714,-34,a,61,62,62,3,1),e.turn("resin",11179894,-34,a,49,[[24,0],[27,4],[27,8],[23,10]],_t)}for(let o=0;o<21;o++){let a=(o-10)*.1;o||e.tube("resin",15256994,22,[[-34,-98,88],[-34,-58,94],[-34,0,99],[-34,58,94],[-34,98,88]],32,20),o>=3&&o<=17&&e.box("resin",11244916,-34,a*78,77-a*a*8,25,2.4,6,1)}let r=[];for(let o=0;o<=380;o++){let a=o/380,c=a*2*Math.PI*38;r.push([-34+70*a+.7*Math.sin(a*6)+6*Math.cos(c)*Math.cos(a*Math.PI),-120-144*Math.sin(a*Math.PI)+6*Math.cos(c)*Math.sin(a*Math.PI),75-40*a+6*Math.sin(c)])}return e.tube("rubber",i,2.4,r,450,6),e.box("rubber",i,-32,-123,75,10,15,10,2),e.tube("resin",i,3.8,[[0,120,14],[0,178,11],[0,275,10],[0,560,11]]),e.bake(),e.group.position.set(.731,.474,-.505),e.group.name="Extension 317",n.add(e.group),o=>{e.mesh.pilot.material.emissiveIntensity=o?8:.07,e.group.rotation.z=o?.005:0}}function kf(n){let e=[];function t(d,f,m,x,g,p,b,_=.68,y=0){let E=new je(y?new zi(d,f,m,2,y):new Dt(d,f,m),new xt({color:b,roughness:_}));return E.position.set(x,g,p),E.castShadow=E.receiveShadow=!0,n.add(E),E}function i(d,f,m){e.push(f),Object.assign(d.material,{map:f,bumpMap:f,bumpScale:m})}let s=t(3.2,2,.04,0,.68,-.534,14732986,.71);i(s,Of(2048,1024,!0),.0032);let r=t(2,.055,1,0,-.0275,0,15982028,.355,.009);i(r,Of(2048,1024),82e-5);let o=C_();e.push(o),r.material.aoMap=o,r.material.aoMapIntensity=1,r.material.roughnessMap=r.material.map,r.material.roughness=1.06,t(2,.007,.98,0,-.043,.014,5581853,.36,.003),t(1.95,.49,.935,0,-.307,-.008,3152921,.82,.006);for(let d=-1;d<=1;d++){let f=d*.637,m=t(.627,.24,.048,f,-.187,.463,6961450,.6,.005);m.material.map=r.material.map,t(.189,.049,.016,f,-.128,.49,10251322,.38,.005).material.metalness=.72,t(.155,.024,.024,f,-.13,.507,4534563,.32,.005)}t(2,.031,.023,0,.016,-.488,3284761,.37,.004);let a=t(.98,1.05,.023,-.93,.648,-.478,2111566);a.castShadow=!1;let c=A_();e.push(c),a.material.emissive.set(13762303),a.material.emissiveMap=c;for(let d=0;d<16;d++){let f=t(1.03,.024,.05,-.93,.172+d*.061,-.426,2368809);f.rotation.x=-.27}for(let d=0;d<2;d++)t(.044,1.085,.102,-1.445+d*1.022,.64,-.437,2694941,.51,.002);t(1.095,.035,.16,-.934,.115,-.44,6044715,.54,.003);for(let d=0;d<2;d++)t(.003,.945,.005,-.55-d*.296,.627,-.397,6640709);for(let d=0;d<6;d++)t(.201,.0019,.124,.671+d*.002,.002+d*.0017,.182,15652006).rotation.y=-.09-d*.031;let l=t(.061,.014,.038,.679,.02,.204,7483942,.47,.003);l.rotation.y=.27;let u=new je(new Dn([[.016,0],[.016,.005],[.009,.013],[.007,.036],[.019,.043],[.022,.052],[.018,.066],[0,.071]].map(([d,f])=>new fe(d,f)),28),new xt({color:6501921,roughness:.36}));u.position.set(.679,.027,.204),u.castShadow=!0,n.add(u);let h=R_(n);return{panes:a,ring:h,dispose(){for(let d of e)d.dispose()}}}var I_=`
 varying vec2 uv0;
 void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,P_=`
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
`,L_=`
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
`;function zf(n,e){let t=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new Ft({uniforms:t,vertexShader:I_,fragmentShader:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Vf(n){let e=n.extensions.has("EXT_color_buffer_float")?ki:gn,t=new cs(1,1),i=new fn(1,1,{type:e,depthTexture:t,samples:Math.min(4,n.capabilities.maxSamples)}),s=[4,12,30].map(()=>new fn(1,1,{type:e,depthBuffer:!1})),r=zf(P_,{frame:null,px:new fe,first:1}),o=zf(L_,{frame:i.texture,zbuf:t,px:new fe,day:0,clock:0,grain:0,focal:1.55,exposure:1,tight:s[0].texture,mid:s[1].texture,haze:s[2].texture}),a=new je(new Ot(2,2),o);a.frustumCulled=!1;let c=new fs(-1,1,1,-1,0,1),l=new fe;function u(){n.getDrawingBufferSize(l),i.setSize(l.x,l.y),s.forEach((d,f)=>{let m=[4,12,30][f];d.setSize(Math.ceil(l.x/m),Math.ceil(l.y/m))}),o.uniforms.px.value.set(1/l.x,1/l.y)}function h(d,f,m,x,g){n.setRenderTarget(i),n.render(d,f);let p=i;a.material=r;for(let _ of s){let y=r.uniforms;y.px.value.set(1.38/p.width,1.38/p.height),y.frame.value=p.texture,y.first.value=+(p===i),n.setRenderTarget(_),n.render(a,c),p=_}let b=o.uniforms;b.clock.value=g.steady?0:Math.floor(x*.015),b.day.value=+g.day,b.grain.value=g.steady?.018:.044,b.exposure.value=g.day?.84:1.11,b.focal.value=m,a.material=o,n.setRenderTarget(null),n.render(a,c)}return{resize:u,render:h,dispose(){a.geometry.dispose(),o.dispose(),r.dispose(),i.dispose(),t.dispose(),s.forEach(d=>d.dispose())}}}function Hf(n,e,t,i,s,r){let o=new Ec({antialias:!1,alpha:!1,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Ca,n.append(o.domElement);let a=new as,c=new Pt(26,1,.025,9),l=new Cc,u=new gr(o),h=u.fromScene(l,.04);a.environment=h.texture,l.dispose(),u.dispose(),a.background=new Xe("#100c0d");let d=Uf(),f=Pf(a),m=kf(a),x=Vf(o),g=cf(a,m.panes),p=Ff();a.add(p.group);let b=new je(new Dt(.251,.017,.066),new xt({color:2367003}));b.position.set(0,-.0085,-.039),p.group.add(b);let _=new co(10201561,8479310,.25),y=new gi(8900351,.88);y.position.set(-1.3,1.35,-1.7);let E=new lr(16759672,1,1.88,.97,.74,2);E.castShadow=!0,E.shadow.mapSize.set(1024,1024),E.shadow.camera.near=.04,E.shadow.camera.far=2.3,E.shadow.bias=-2e-4,E.shadow.normalBias=.0011;let A=new Un(16751197,.06,.93,2),R=new lr(16760689,.74,1.36,.705,.73,2);R.castShadow=!0,R.shadow.mapSize.set(512,512),R.shadow.camera.near=.08,R.shadow.bias=-4e-4,R.shadow.normalBias=.001;let L=new Un(16756057,.12,.87,2),S=new Un(4441054,.13,1.22,2);S.position.set(-.775,.56,-.11);let M=new Un(16760713,.22,1.15,2);M.position.set(.47,.37,.025);let P=new Un(6807020,.048,1.35,2);P.position.set(.012,.43,.115);let N=new gi(16768437,0);N.target.position.set(.03,0,.12),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),Object.assign(N.shadow.camera,{left:-1.45,right:1.45,top:1.1,bottom:-1.1,near:.06,far:5}),N.shadow.camera.updateProjectionMatrix(),N.shadow.bias=-2e-4,N.shadow.normalBias=8e-4,N.shadow.autoUpdate=!1,a.add(N,N.target);let H=new gi(16768697,.3);H.position.set(1,1,1),a.add(_,y,E,E.target,R,R.target,A,L,S,H,M,P);let q,j,K=0,O="quiet",z=0,ie=!0,ae=new D,ue=new D,be=new D,Be=new fe,Ce=new D,ve=new D,Z=Ku(o.domElement,(U,k)=>{if(!q)return"";let J=o.domElement.getBoundingClientRect(),se=(ye,C,v)=>{let[V,$,oe]=ye;if(ve.set(V,$,oe).project(c),Math.abs(ve.z)>1)return!1;let te=.025*9/(9-(ve.z+1)*.5*(9-.025)),Re=J.height*.5*c.projectionMatrix.elements[5]/te;return Math.abs(U-J.left-J.width*(.5+.5*ve.x))<Math.max(C*Re,15)&&Math.abs(k-J.top-J.height*(.5-.5*ve.y))<Math.max(v*Re,15)};if(se([.731,.474,-.43],.076,.128))return"extension";if(e.device!=="tv")return"";if(e.keyboard==="cassette"&&se(new D(.175,.038,.289).applyMatrix4(q.board).toArray(),.08,.036))return"deckPlay";let re=1/0,we="";for(let[ye,C]of Object.entries(Mi)){if(ve.set(...C.center).multiplyScalar(.001).applyMatrix4(q.receiver).project(c),Math.abs(ve.z)>1)continue;let v=J.left+J.width*(.5+.5*ve.x),V=J.top+J.height*(.5-.5*ve.y),$=Math.hypot(U-v,k-V),oe=.025*9/(9-(ve.z+1)*.5*(9-.025)),te=Math.max(13,J.height*C.radius*5e-4*c.projectionMatrix.elements[5]/oe);$<=te&&$<re&&(we=ye,re=$)}return we},t,i),I,Y,ee,he,Ie=0;function Ve(){let{color:U,device:k,keyboard:J,lamp:se}=e,re=Ds(Y||e.sky),we=[U,k,J,se].join("/");if(j!==we){let Re=Mf({device:k,color:U,keyboard:J,lamp:se,screenMaterial:d.material,staged:!0});q?.dispose(),q=Re,j=we,a.add(q.group),E.position.copy(q.lampPoint),A.position.copy(q.lampPoint),E.target.position.set(.225,-.025,.082),R.position.copy(E.position),R.position.z-=.105,R.position.y-=.292,R.position.x-=.182,R.target.position.set(.468,.436,-.52);let{position:pe,quaternion:Le}=q.screen;Ce.set(0,0,1).applyQuaternion(Le),L.position.copy(pe).addScaledVector(Ce,.139),L.position.y-=.156;let Pe=k==="tv";p.group.position.set(Pe?.116:k==="desktop"?.055:.148,Pe?.48:k==="desktop"?.504:.397,Pe?-.059:k==="desktop"?-.045:-.026),p.group.position.applyMatrix4(q.receiver),p.group.quaternion.copy(Le),b.visible=Pe;for(let de of[E,R])de.shadow.autoUpdate=!1,de.shadow.needsUpdate=!0}r?.(ee||e.weather);let ye=Y||e.sky,[C,v,V,$,oe,te]=ju(ye);q.tune(e),a.environmentIntensity=re?.4:ye==="night"?.065:.092,m.panes.material.emissiveIntensity=$,m.panes.material.emissive.set(v),_.intensity=V,_.color.set(C),_.groundColor.set(oe),y.intensity=re?1.25:ye==="night"?.26:.68,y.color.set(C),H.color.set(ye==="night"?16772046:C),H.intensity=re?.46:ye==="night"?.094:.36,S.color.set(v),S.intensity=.151+te*.18+(ye==="blueHour"?.132:0),N.position.set(-1.68,ye==="noon"?1.42:ye==="dawn"?.92:.56,-1.23),N.color.set(v),N.intensity=te*1.6,(I!==ye||E.shadow.needsUpdate)&&(N.shadow.needsUpdate=!0),I=ye,d.uniforms.sky.value.set(v),L.color.set((ii[e.phosphor]||ii.green)[2]);for(let[Re,pe]of Object.entries(Ro(e,"tubeCRT")))d.uniforms[Re].value=pe;d.uniforms.steady.value=+e.steady,d.uniforms.day.value=+re}function T(){let U=n.clientWidth,k=n.clientHeight;!U||!k||(o.setPixelRatio(Math.min(window.devicePixelRatio,1.8,Math.sqrt(4608e3/(U*k)))),c.aspect=U/k,c.fov=2*Math.atan(Math.max(.231,.445/c.aspect))*180/Math.PI,c.updateProjectionMatrix(),o.setSize(U,k,!1),x.resize())}let W=new ResizeObserver(T);W.observe(n),n.addEventListener("pointermove",U=>{let k=n.getBoundingClientRect();Be.set((U.clientX-k.left)/k.width-.5,(U.clientY-k.top)/k.height-.5)}),n.addEventListener("pointerleave",()=>Be.set(0,0)),Ve(),T();function B(U){if(!n.clientWidth||!n.clientHeight){K=U;return}let k=Math.min(.09,Math.max(0,(U-K)/1e3));K=U;let J=(U-z)/1e3;Ie&&U>Ie&&(Ie=0,Y=ee=he=void 0,Ve());let se=O==="powerCycle",re=se||O==="reboot",we=re||O==="loading",ye=J-(se?1.88:re?.73:0);q.transport(we&&ye>=0&&ye<2.8),d.boot(we&&ye>=0&&ye<2.8?ye/2.8:-1,U);let C=O==="wrongLine"&&J>1.8&&J<3.3?.62:we&&ye<.49&&ye>=0?.97-ye*1.6:O==="signal"?Math.max(0,1-J/1.26):0,v=re&&ye<0?0:O==="blackout"&&J<1.6&&!e.steady?.045:1,V=O==="lamp"&&J<1.65&&!e.steady?.56+.43*Math.cos(16*J):1,$=se&&J<2.13||O==="blackout"&&J<1.6,oe=he??e.lit?V*($?.012:1):0;g(U*.001,ee||e.weather,J,O,e.steady,s);let te=e.lamp==="banker";q.setLamp(oe*(te?1.67:2.85)),E.intensity=oe*(e.day?.23:te?.67:1.13),M.intensity=oe*(te?.021:.045),P.intensity=v*(e.day?.008:.025),R.intensity=oe*(te?1.4:5.75),A.intensity=oe*.112,L.intensity=v*(.098+C*.043+(we&&ye>=0&&ye<2.8&&!e.steady?.163:0)),d.uniforms.lamp.value=oe,d.uniforms.eye.value=(c.position.x+.015)*.16,d.uniforms.pulse.value=C,d.uniforms.time.value=U*.001,d.uniforms.power.value=v;let Re=e.steady?1:1-Math.exp(-k*8),pe=e.zoom;if(pe){let{width:Le,height:Pe}=q.screen.userData.size,de=e.device==="tv"&&c.aspect>1.08,Se=Math.max(Pe,Le/c.aspect)*(de?.865:.686)/Math.tan(c.fov*Math.PI/360);ae.copy(q.screen.position),de&&(ae.x+=.056,ae.y+=.008),ue.copy(ae).addScaledVector(Ce,Se),de?(ue.x-=.254*Se,ue.y-=.051,ue.z+=.048):ue.y+=.014}else ae.set(-.012,.224,0),ue.set(-.035,.407,1.795);e.steady||(ue.x+=Be.x*(pe?.021:.064),ue.y-=Be.y*(pe?.018:.032)),ie&&(c.position.copy(ue),be.copy(ae),ie=!1),c.position.lerp(ue,Re),be.lerp(ae,Re),c.lookAt(be),p.update(U,O==="clockSlip"&&J<5?e.steady?17:Math.floor(J*11):0,$),m.ring((O==="phone"||O==="wrongLine")&&J<2.12&&(e.steady||J%1.14<.52)),q.update(k),x.render(a,c,be.distanceTo(c.position)-.05,U,e)}return o.setAnimationLoop(B),{update:Ve,currentWeather:()=>ee||e.weather,finish:d.finish,setPhoto:f.setPhoto,photos:f.prints.map(U=>U.image),paint:d.paint,key:(U,k)=>q.keyDown(U,k),event(U,k=!1){U==="quiet"&&Ie||(k&&(Ie=performance.now()+8500,si.includes(U)&&(Y=U),["clear","rain","storm"].includes(U)&&(ee=U),(U==="lampOff"||U==="lampOn")&&(he=U==="lampOn"),Ve()),O=U,z=performance.now())},dispose(){o.setAnimationLoop(null),Z(),f.dispose(),W.disconnect(),q.dispose(),d.dispose(),h.dispose(),m.dispose(),p.dispose(),x.dispose(),E.shadow.dispose(),R.shadow.dispose(),N.shadow.dispose(),b.geometry.dispose(),b.material.dispose();let U=new Set;a.traverse(k=>{k.isMesh&&(U.add(k.geometry),U.add(k.material),k.material.map&&U.add(k.material.map))});for(let k of U)k.dispose();o.dispose(),o.domElement.remove()}}}var Gf=Math.PI*2;function Tn(n,e,t){let i=n.createBuffer(1,Math.ceil(e*32e3),32e3),s=i.getChannelData(0),r=55919;function o(c,l,u,h,d=h,f=6,m=55e-5){let x=Math.round(c*32e3),g=Math.min(Math.round(l*32e3),s.length-x),p=0,b=0,_=0,y=u,E=Math.exp(-f/g);for(let A=0;A<g;A++){let R=h+(d-h)*A/g,L;h<0?(r=Math.imul(r,1664525)+1013904223>>>0,b+=(r/2147483648-1-b)*Math.min(.95,-Gf*R/32e3),_+=(b-_)*.043,L=b-_):(p+=Gf*R/32e3,L=Math.sin(p)),s[x+A]+=L*y*Math.min(1,A/(m*32e3),(g-A-1)/100),y*=E}}function a(c,l,u){o(c,.033,.58*u,-4400,-800),o(c,.052,.34*u,l,l*.72),o(c+.004,.11,.26*u,l*.42,l*.39)}return t(o,a),i}function D_(n,e,t,i){let s=t!=="normal",r=t==="space",o=(e?1.13:.93)*(r?.69:s?.82:1);return Tn(n,.34,(a,c)=>{let l=i?.007:.002,u=i?s?1.13:.92:.59;a(0,.018,.15,-2300,-700),c(l,(i?720:1030)*o,u),a(l,.021,.16*u,1740*o,980*o),a(l,e?.19:.101,.088*u,1370*o,1358*o),a(l+.001,e?.23:.12,(e?.056:.027)*u,2130*o),i?(c(.014,434*o,.63*u),a(.015,.118,s?.28:.13,184*o,152*o)):(a(.004,.044,.093,785*o,1520*o),a(.01,.16,.049,1756*o,1764*o),a(.012,.018,.19,-3700,-840)),s&&(c(.019,r?319:378,.4*u),a(.025,.098,.075*u,r?520:806),i&&!r&&c(.035,680,.28)),a(.018,.29,(s?.12:.061)*u,102,99),a(.023,.16,.05*u,251)})}function U_(n,e){e(0,525,.61),n(.003,.42,.16,74,124,3,.017),n(.007,.38,.061,156,239,2),n(.016,.447,.22,-980,-3700,2,.01),n(.18,.28,.049,925,1128,3,.032),e(.49,346,.67),e(.522,528,.31),n(.5,2.12,.04,71,72.6,.18,.055),n(.53,2.09,.052,-3450,-2580,.27,.046),n(.56,.26,.06,808,818,.1,.008),n(.56,.26,.016,1616,1636,.2,.008);for(let t=0;t<7;t++){let i=.845+t*.25;n(i,.19,.035,-1650,-4480,.6);for(let s=0;s<10;s++){let r=t*83+617>>s&1?1390:895;n(i+s*.0185,.0185,.047,r,r+6,.08,.002)}}e(2.61,460,.46),n(2.65,.148,.105,932,932,4),n(2.65,.13,.024,1864)}function N_(n,e){if(e==="thunder")return Tn(n,4.8,(t,i)=>{i(.43,112,.48),t(.42,1,.6,-980,-140,5,.013),t(.54,3.4,.38,76,27,4,.041);for(let s=0;s<11;s++)t(.5+s*.21,1.75,.72/(s+1)**.46,-270-105*(s%3),-56,4,.08)});if(e==="footsteps"||e==="apparition")return Tn(n,3.52,(t,i)=>{for(let s=0;s<5;s++){let r=[0,.74,1.3,2.12,2.64][s],o=s%2?88:74;i(r,o*2,.28+s*.1),t(r,.48,.11+s*.04,o,o*.8),t(r+.1,.23,.17,-820,-270,5,.042)}});if(e==="clockSlip")return Tn(n,4.88,(t,i)=>{for(let s=0;s<25;s++)i(.19*s,960-18*s,.31)});if(e==="wrongLine")return Tn(n,3.6,(t,i)=>{for(let s of[0,.17,.33,.5,1.12,1.28,1.44,1.6])t(s,.39,.21,1132,1102);i(1.84,345,.85),t(1.89,1.59,.25,-2755,-322);for(let s of[425,479])t(2.07,1.4,.069,s,s,1)});if(e==="loading")return Tn(n,2.8,U_);if(e==="reboot"||e==="blackout")return Tn(n,.73,(t,i)=>{i(0,416,.94),i(.019,257,.65),t(.01,.36,.12,618,48),e==="reboot"&&(t(.024,.67,.35,57,48,4,.022),t(.024,.58,.22,114,96,4,.014),t(.027,.34,.085,228,192,4,.01),t(.02,.38,.31,-1220,-330,4))});if(e==="knock")return Tn(n,.76,(t,i)=>{for(let[s,r]of[[0,142],[.32,129]])i(s,r*2.3,.72),t(s,.34,.39,r,r*.85),t(s+.013,.22,.17,r*1.57)});if(e==="signal")return Tn(n,1.28,t=>{t(0,1.26,.41,-3800,-290,3);for(let i=0;i<8;i++){let s=58+i%3;t(i*.15,.16,.105-.011*i,s*2,s*1.8,2),t(i*.15,.14,.06-.006*i,s*4,s*3.6,3)}});if(e==="lamp"||e==="lampOn"||e==="lampOff")return Tn(n,e==="lamp"?1.58:.2,(t,i)=>{if(i(0,e==="lampOff"?443:618,.84),i(.029,373,.37),e==="lamp")for(let s of[.18,.52,.86,1.22])t(s,.24,.12,100,89),t(s,.16,.09,-2050,-700)});if(e==="phone")return Tn(n,2.12,(t,i)=>{for(let s of[0,.16,.32,.48,1.12,1.28,1.44,1.6])i(s,602,.16),t(s,.48,.135,1010,1008),t(s,.37,.1,1272,1274)});if(e==="dawn")return Tn(n,1.02,t=>{for(let i of[0,.33,.66])t(i,.24,.066,1510,2450,3,.021)})}function Wf(){let n,e,t=!1,i=!1,s=new Map,r=new Set;function o(){if(!(i||!window.AudioContext)){if(!n){n=new window.AudioContext,e=n.createGain(),e.gain.value=t?0:.33;let x=n.createWaveShaper();x.curve=Float32Array.from({length:1025},(g,p)=>.71*Math.tanh((p-512)/364)),e.connect(x).connect(n.destination)}n.state==="suspended"&&n.resume().catch(()=>{})}}function a(x,g,p,b=1,_=!1){let y=n.createBufferSource(),E=n.createStereoPanner();y.buffer=x,y.playbackRate.value=b,E.pan.value=p,y.connect(E).connect(e);let A={source:y,transport:_};r.add(A),y.onended=()=>{r.delete(A),y.disconnect(),E.disconnect()},y.start(g)}function c(x,g="",p=!0){if(!n||t||i)return;let b=g==="Space"?"space":/^(Enter|NumpadEnter|Return)$/.test(g)?"return":"normal",_=[x==="F",b,p].join("/");s.has(_)||s.set(_,D_(n,x==="F",b,p));let y=g.startsWith("Key")?"QAZWSXEDCRFVTGBYHNUJMIKOLP".indexOf(g[3]):-1,E=b==="return"?.26:y<0?0:(y-12)*.019,A=1+.21*E+(Math.random()-.5)*.05;a(s.get(_),n.currentTime,E,A)}let l,u="clear";function h(x){if(!(!n||i)&&!(u===x&&(l||x==="clear"))&&(u=x,l&&(l.stop(),l.disconnect(),l=null),!(x==="clear"||t))){if(!s.has("rain")){let g=n.createBuffer(1,192e3,32e3),p=g.getChannelData(0),b=0;for(let _=0;_<p.length;_++)b=b*.78+(Math.random()-.5)*.073,p[_]=b+.013*(Math.random()-.5);for(let _=0;_<800;_++){let y=Math.floor(Math.random()*p.length),E=.1+Math.random()*.55;for(let A=0;A<870;A++)p[(y+A)%p.length]+=.026*Math.sin(E*A)*Math.exp(-A/173)}s.set("rain",g)}l=n.createBufferSource(),l.loop=!0,l.buffer=s.get("rain"),l.playbackRate.value=x==="storm"?1.16:.88,l.connect(e),l.start()}}function d(x){if(!n||t||i||x==="quiet")return;let g=x==="powerCycle";g&&(x="reboot");let p=x==="reboot",b=x==="loading",_=p?[x,"loading"]:[x];for(let A of _)if(!s.has(A)){let R=N_(n,A);if(!R)return;s.set(A,R)}let y=n.currentTime;if(p||b||x==="blackout")for(let A of r)A.transport&&A.source.stop(y);let E={knock:-.77,phone:.52,dawn:-.58,lamp:-.62,lampOn:-.62,lampOff:-.62};a(s.get(x),y,E[x]??0,1,p||b),p&&a(s.get("loading"),y+(g?1.88:.73),0,1,!0)}function f(x){if(t!==x&&(t=x,t&&l&&(l.stop(),l.disconnect(),l=null),t||h(u),!(!n||i)&&(e.gain.setTargetAtTime(t?0:.33,n.currentTime,.005),t)))for(let g of r)g.source.stop(n.currentTime+.025)}function m(){i||(i=!0,r.clear(),s.clear(),n?.close().catch(()=>{}))}return{unlock:o,fx:d,key:c,mute:f,dispose:m,rain:h}}var Es=8,Au=32768,on=512*1024,Uc=16384,Xf="nightdesk/1",qf=new TextEncoder,qt=n=>{if(!n)throw new Error("protocol")},Yf=n=>Number.isInteger(n)&&n>=0&&n<Es,Zf=(n,e)=>Number.isSafeInteger(e?.turn)&&e.turn>=0&&!!tn(n,e.node);function Jf({order:n,director:e},t){let i=e?n.slice(1):n;return i[(i.indexOf(t)+1)%i.length]??0}function $f(n,e){return qt(n?.type==="cue"&&Number.isSafeInteger(n.id)&&n.id===e+1&&Object.keys(n).length===3&&Ns.includes(n.fx)),n.fx}function Kf(n,e,t=!1){return qt(Zf(n,e)),{book:n,state:{node:e.node,turn:e.turn},me:0,order:[0],actor:0,director:t}}function jf(n){let e=Array.from({length:Es},(t,i)=>i).find(t=>!n.order.includes(t));return qt(Yf(e)),n.order.push(e),n.director&&n.actor===0&&(n.actor=e),e}function Qf(n,e){qt(e!==0&&n.order.includes(e)),n.actor===e&&(n.actor=n.order.length===2?0:Jf(n,e)),n.order=n.order.filter(t=>t!==e)}function ep({order:n,actor:e,state:t,director:i},s){return{type:"seats",director:i,order:[...n],actor:e,state:{...t},me:s}}function tp(n,e,{order:t,actor:i,state:s,me:r,director:o=!1}){return qt(typeof o=="boolean"&&(!o||i!==0)&&(!e||o===e.director)),qt(Array.isArray(t)&&t.length<=Es&&t.every(Yf)&&t[0]===0&&new Set(t).size===t.length&&r!==0&&t.includes(r)&&t.includes(i)),qt(Zf(n,s)),e&&qt(e.me===r&&e.state.node===s.node&&e.state.turn===s.turn),{book:n,me:r,order:t,director:o,actor:i,state:{node:s.node,turn:s.turn}}}function Cu(n,e){return!!n&&n.order.length>=2&&n.actor===e&&n.state.turn<Number.MAX_SAFE_INTEGER&&tn(n.book,n.state.node).choices.length>0}function Ru(n,e,t){if(!Cu(n,e))return!1;let i=Os(n.book,n.state,t);return i?(n.state=i,n.actor=Jf(n,e),!0):!1}function np(n,{type:e,sdp:t}){let i=JSON.stringify({protocol:Xf,link:n,type:e,sdp:t});return Nc(i,e,n),i}function Nc(n,e,t){qt(typeof n=="string"&&n.length<=Au);let i=JSON.parse(n);qt(i?.protocol===Xf&&typeof i.link=="string"&&/^[0-9a-f]{32}$/.test(i.link)&&(!t||t===i.link)&&i.type===e&&typeof i.sdp=="string");let s=i.sdp.match(/^m=.*$/gm);return qt(s?.length===1&&/^m=application \d+ (?:UDP\/)?DTLS\/SCTP /.test(s[0])),qt(/^a=candidate:/m.test(i.sdp)),{link:i.link,description:{type:e,sdp:i.sdp}}}function Iu(n){qt(typeof n=="string"&&n.length<=1024&&qf.encode(n).length<=1024);let e=JSON.parse(n);return qt(typeof e?.type=="string"),e}function ip(n){let e=qf.encode(JSON.stringify(n));if(e.length>on)throw new Error("tooLarge");return e}function sp(n){if(n>on)throw new Error("tooLarge");qt(Number.isInteger(n)&&n>0);let e=new Uint8Array(n),t=0;return i=>(qt(i instanceof ArrayBuffer&&i.byteLength===Math.min(Uc,n-t)&&t<n),e.set(new Uint8Array(i),t),t+=i.byteLength,t===n?wi(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))):null)}var F_={weather:["窗外天气","窓の天気","Weather"],clear:["晴朗","晴れ","Clear"],rain:["下雨","雨","Rain"],storm:["雷雨","雷雨","Thunderstorm"],thunder:["一声惊雷","雷鳴","Thunderclap"],cassette:["磁带电脑 · M84","カセット一体型 M84","M84 tape computer"],deckPlay:["播放磁带","テープ再生","Play tape"],powerCycle:["房间断电重启","停電と復電","Room power cycle"],clockSlip:["时钟倒走","時計の逆行","Rewinding clock"],footsteps:["走廊脚步","廊下の足音","Hallway footsteps"],apparition:["窗边人影","窓の人影","Figure at window"],wrongLine:["空号回拨","無人の折り返し","Dead line callback"],extension:["分机 317 · 联机","内線 317 · 通信","Extension 317 · Connect"],cupPhoto:["换杯身图案","カップの絵柄","Mug artwork"],sky:["窗外光线","窓の光","Window"],blueHour:["破晓冷蓝","薄明","Blue hour"],noon:["正午","正午","Noon"],sunset:["夕阳","夕暮れ","Sunset"],emerald:["窗外绿光","緑の光","Green spill"],violet:["窗外紫光","紫の光","Violet spill"],red:["窗外红光","赤い光","Red spill"],size:["字号","文字サイズ","Size"],font:["字体","書体","Font"],phosphor:["荧光色","発光色","Phosphor"],pixel:["像素","ピクセル","Pixel"],sans:["黑体","ゴシック","Sans"],serif:["宋体","明朝","Serif"],mono:["等宽","等幅","Mono"],cyan:["冰蓝","アイスブルー","Ice"],rose:["珊瑚红","珊瑚色","Coral"],power:["重启电视","再起動","Reboot TV"],rate:["出字速度","表示速度","Text speed"],instant:["立即","即時","Instant"],slow:["慢","低速","Slow"],normal:["标准","標準","Normal"],fast:["快","高速","Fast"],dialHelp:["点墙上电话可联机。电视可配 M84 磁带电脑，点磁带读带。转动旋钮：大旋钮调字号，左下换字体，右下换荧光色。点羽翼或按住 Shift 转右下旋钮换壳色，红键重启。","大：文字サイズ／左：書体／右：発光色。翼は本体色、赤ボタンは再起動。","Turn the large dial for size, left for font, right for phosphor. Click the wings for case colour or red for reboot."],full:["全屏","全画面","Fullscreen"],cinemaHelp:["隐藏界面，直接打字 · Esc 或双击退出 · PgDn 翻页","Esc またはダブルクリックで戻る","Type directly · Esc or double-click to return · PgDn for next page"],cinema:["沉浸","没入","Immersive"],exitCinema:["退出沉浸","戻る","Exit"],album:["桌面相册","写真立て","Desk album"],equipment:["书桌设备","機材設定","Equipment"],optics:["显像管调校","ブラウン管の調整","CRT tuning"],editorCRT:["编辑器","エディター","Editor"],tubeCRT:["小电视","テレビ","TV"],bypass:["全关","オフ","Off"],soft:["柔和","ソフト","Soft"],classic:["经典","標準","Classic"],worn:["旧磁带","古いテープ","Worn"],scan:["扫描线","走査線","Scanlines"],curve:["屏幕曲率","画面の湾曲","Curvature"],sync:["信号失真","信号の乱れ","Distortion"],fringe:["色散","色ずれ","RGB split"],bloom:["辉光强度","発光","Glow"],grain:["颗粒噪点","粒状ノイズ","Grain"],shade:["边缘暗角","周辺減光","Vignette"],opticsNote:["编辑器和电视可分别开关，共用强度。设为 0 即可单独关闭。只保存在本机，不随剧本分享。","適用先ごとに切り替えられます。強さは共通で、0 はオフ。この端末にのみ保存します。","Separate switches, shared levels. Set any slider to zero to disable it. Stored on this device, not in the story."],suggest:["你是说？ · 选词后再发送","候補 · 選んでから送信","Did you mean? · Fill, then send"],play:["放映室","上映室","Play"],edit:["剧本编辑","脚本編集","Write"],gear:["设备与相册","機材","Rig"],book:["剧本语言","物語の言語","Story language"],ui:["界面语言","表示言語","Interface language"],load:["载入放映室","上映する","Load & play"],export:["下载剧本","脚本を保存","Download"],import:["导入剧本","脚本を開く","Import"],copy:["复制分享链接","共有リンクをコピー","Share link"],copied:["分享链接已复制","共有リンクをコピーしました","Link copied"],copyFail:["请先下载剧本文件分享","ファイルを保存して共有してください","Share the downloaded file instead"],title:["剧本名称","作品名","Title"],node:["段落","場面","Passage"],body:["正文","本文","Story text"],words:["指令与别名（用 、 或 | 分隔）","コマンドと別名（| 区切り）","Command aliases (separate with |)"],to:["跳转至","移動先","Go to"],fx:["进入时触发","開始時の効果","On entry"],add:["添加段落","場面を追加","Add passage"],link:["添加分支","選択肢を追加","Add branch"],remove:["删除","削除","Remove"],new:["新建剧本","新規作成","New story"],confirm:["替换当前剧本？请先下载想保留的内容。","編集中の作品を置き換えますか？必要な場合は先に保存してください。","Replace this story? Download it first to keep it."],sample:["载入范例","サンプル","Example"],invalid:["检查空白、重复指令、孤立段落或缺失目标。","空欄・重複した指示・未接続の場面・移動先を確認してください。","Check empty fields, duplicate commands and broken or unreachable links."],fallback:["缺译时显示原文","未翻訳は原文を表示","Missing text uses the original"],lang:["译文","翻訳","Translation"],first:["开头","冒頭","Start"],turn:["回合","ターン","Turn"],again:["重新开始","最初から","Restart"],send:["发送","送信","Send"],input:["输入你的行动…","行動を入力…","What do you do?"],unknown:["听不清，再试一次。","聞き取れない。もう一度。","Lost in static. Try again."],end:["完","終","End"],hint:["提示","ヒント","Hints"],more:["翻页","次へ","Next page"],appearance:["外观","外観","Appearance"],day:["日间","昼","Day"],night:["夜间","夜","Night"],green:["荧光绿","蛍光グリーン","Phosphor"],amber:["琥珀黄","琥珀色","Amber"],paper:["象牙白","アイボリー","Ivory"],mode:["窗外","窓の外","Outside"],device:["显示设备","端末","Display"],tv:["显像管电视","ブラウン管テレビ","CRT television"],desktop:["分体台式机","デスクトップ","Desktop"],portable:["双软驱便携机","ポータブル機","Twin-drive portable"],color:["外壳颜色","筐体色","Enamel"],deskLamp:["台灯","卓上灯","Desk lamp"],banker:["绿玻璃银行灯","緑のバンカーズランプ","Green banker’s lamp"],task:["弯臂工作灯","アームライト","Task light"],switch:["点亮台灯","ランプ点灯","Lamp on"],keyboard:["键盘","キーボード","Keyboard"],mute:["静音","ミュート","Mute"],steady:["减弱闪烁","点滅を抑える","Reduce flicker"],focus:["放大屏幕","画面拡大","Zoom in"],wide:["显示书桌","机に戻る","Desk view"],flat:["当前使用平面阅读模式","平面表示モード","Text-only mode"],lampOff:["熄灯","ランプ消灯","Lamp off"],lampOn:["亮灯","ランプ点灯","Lamp on"],reboot:["电视重启","テレビ再起動","Restart CRT"],loading:["磁带加载","テープ読込","Load tape"],connect:["联机","通信","Connect"],source:["本机照片","端末の写真","Local photos"],resetArt:["还原","元に戻す","Reset"],photos:["相框和杯身图案仅保存在本机，不随剧本或联机发送。","写真とカップの絵柄はこの端末だけに保存されます。","Photos and mug artwork stay on this device, including during multiplayer."],photoError:["请选择 8 MB 以内的 PNG、JPEG 或 WebP，并允许本站保存数据。","8 MB 以下の PNG・JPEG・WebP を選び、保存を許可してください。","Allow local storage and choose PNG, JPEG or WebP up to 8 MB."],locked:["请先离开联机房间。","先に通信を終了してください。","Leave the session first."],sound:["声音","サウンド","Sound"],close:["关闭","閉じる","Close"],boot:["正在读取磁带","テープ読込中","LOADING TAPE"],ready:["等候输入","入力待ち","Ready"],monitor:["终端","端末","Terminal"],remote:["等待其他玩家","ほかの人の番です","Waiting for another player"],press:["点击放大屏幕切近景","画面を押して拡大","Tap screen to zoom"],excerpt:["显示文字稿","本文を表示","Transcript"],leftPhoto:["换左相框","左の写真立て","Left frame"],rightPhoto:["换右相框","右の写真立て","Right frame"],quiet:["无","なし","None"],knock:["两下敲击","ノック 2 回","Two knocks"],lamp:["台灯闪烁","ランプの揺らぎ","Lamp flicker"],signal:["信号干扰","映像の乱れ","Interference"],phone:["电话铃声","電話のベル","Telephone"],dawn:["天亮","夜明け","Dawn"],blackout:["断电","停電","Power cut"]},rp=Object.fromEntries(Object.keys(Cn).map((n,e)=>[n,Object.fromEntries(Object.entries(F_).map(([t,i])=>[t,i[e]]))])),Hi=(n,e)=>rp[n]?.[e]||rp.en[e]||e;var O_={directors:["创建时只当导演，不参与轮流输入","作成時は演出のみ（手番なし）","Host as director only · skip my turns"],roleD:["导演","演出","Director"],receive:["加入时接收房主声光事件（可随时关闭）","ホストの音と光の演出を受け取る（変更可）","Allow host effects when joining (change anytime)"],desk:["分机 317  /  导演台","内線 317  /  演出卓","EXT. 317  /  CUE DESK"],who:["接收者","宛先","To"],which:["环境事件","演出","Cue"],all:["所有已开启的玩家","有効な全員","All opted-in players"],fire:["触发","送信","Send cue"],off:["拒收","受信オフ","Off"],old:["需更新","要更新","Update needed"],tip:["仅改变对方房间，不显示指令、不占回合。每位玩家间隔 3.5 秒。","受信側のみ。手番は進みません。間隔は一人 3.5 秒。","Remote room only. No text or turn spent. 3.5 s cooldown per player."],dispatched:["事件已发出 · 人数 ","送信人数：","Dispatched · players: "],wait:["无人可接收，或事件仍在冷却。","対象なし、または待機中です。","No recipients ready or still cooling down."],layout:["房主逐人邀请，最多 7 位来宾。按加入顺序轮流，离线跳过。房主离开后各自保留当前进度，可重新建房。","招待は一人ずつ、最大 7 名。参加順で、離脱者は飛ばします。ホスト退出後は各自の進行から再開できます。","Invite up to 7 guests individually. Turns follow join order and skip leavers. If the host leaves, continue locally or host again."],solo:["单机 · 可供 2–8 人直连","ソロ · 2～8 人で直接接続","Solo · 2–8 players over a direct connection"],host:["房主","ホスト","Host"],guest:["玩家","プレイヤー","Player"],online:["人在线","人が参加中","online"],yours:["轮到你了","あなたの番","Your turn"],next:["轮到","次の手番：","Playing: "],waiting:["等待玩家加入","参加者を待っています","Waiting for players"],sent:["等待房主确认行动…","ホストの確認待ち…","Waiting for confirmation…"],end:["已到结局 · 离开联机后可重开","終了 · 退出すると再開できます","The end · Leave to restart"],invite:["创建邀请","招待を作る","Create invitation"],another:["再邀请一人","もう一人招待","Invite another player"],join:["生成答复并加入","返信を作って参加","Create reply & join"],accept:["确认答复","返信を確定","Accept reply"],cancel:["取消邀请","招待を取り消す","Cancel invitation"],leave:["退出联机","退出する","Leave session"],input:["收到的邀请","届いた招待","Invitation from host"],reply:["收到的答复","届いた返信","Reply from guest"],offer:["将此邀请私发给一人，再粘贴对方答复。","この招待を一人に送り、届いた返信を貼り付けてください。","Send this invitation privately to one player, then paste their reply."],answer:["将此答复发回房主，等房主确认。","この返信をホストに送り、確認を待ってください。","Send this reply back to the host and wait for confirmation."],copy:["复制","コピー","Copy"],copied:["已复制","コピーしました","Copied"],manual:["请手动复制选中的连接码。","選択されたコードを手動でコピーしてください。","Copy the selected code manually."],stun:["使用 Google 公共 STUN（向其发送 IP 地址）","Google 公開 STUN を使用（IP アドレスを送信）","Use Google public STUN (shares your IP with Google)"],privacy:["仅与信任的人交换连接码，直连会暴露网络地址。房主共享当前完整剧本和进度。加入会替换当前游玩内容，请先保存。","信頼できる相手とだけコードを交換してください。直接接続では通信先に IP アドレスが伝わります。ホストは脚本全体と進行状況を共有します。参加するとプレイ中の作品が置き換わるので、先に保存してください。","Exchange codes only with trusted players. A direct connection can reveal network addresses. Hosting shares the full story and progress. Joining replaces your current game; save it first."],help:["默认无需服务器。跨网络时双方可勾选 STUN 后重试；部分 NAT 下仍可能失败。断线后由房主重新邀请。","初期設定ではサーバー不要。別の回線なら両者で STUN を有効にして再試行できます。NAT によっては接続できません。切断後はホストが再招待します。","No server by default. Across networks, both players can opt into STUN and retry. Some NATs still block direct play. To reconnect, ask the host for a new invitation."],unsupported:["此浏览器缺少 WebRTC 支持。","このブラウザーでは WebRTC が使えません。","WebRTC is unavailable in this browser."],gather:["正在生成连接码…","コードを作成中…","Preparing a connection code…"],connecting:["正在连接…","接続中…","Connecting…"],syncing:["同步剧本中…","脚本を同期中…","Syncing story…"],connected:["玩家已连入","接続しました","Connected"],lost:["连接中断，正在重试…","接続が途切れました。再試行中…","Connection interrupted. Retrying…"],dropped:["有玩家离线。可重新邀请。","参加者が退出しました。再招待できます。","A player disconnected. You can invite them again."],disconnected:["已断线。请向房主索取新邀请。","切断されました。新しい招待を受け取ってください。","Disconnected. Ask the host for a new invitation."],invalid:["连接码无效或与本次邀请不符。","無効なコード、または別の招待への返信です。","Invalid code or a reply to a different invitation."],failed:["连接失败，请用新邀请重试。","接続失敗。新しい招待で再試行してください。","Connection failed. Try a new invitation."],protocol:["联机数据有误，已断开此连接。","受信データが不正なため接続を閉じました。","Invalid session data. Connection closed."],tooLarge:["联机剧本上限为 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Multiplayer stories are limited to 512 KiB (UTF-8)."],rejected:["行动未生效，请核对回合和指令。","手番とコマンドを確認してください。","Move rejected. Check your turn and command."]};function op(n,e,t){let i=Ce=>O_[Ce][{"zh-Hans":0,ja:1,en:2}[e()]??2];function s(Ce,ve,Z,I){let Y=document.createElement(Ce);return Z&&(Y.dataset.peer=Z),I&&(Y.className=I),ve.append(Y),Y}function r(Ce,ve){let Z=s("button",Ce,ve);return Z.type="button",t[ve]&&Z.addEventListener("click",t[ve]),Z}function o(Ce,ve){let Z=s("div",n,null,"peer-field"),I=s("label",Z),Y=s("span",I),ee=s("textarea",I,Ce);return Object.assign(ee,{readOnly:ve,spellcheck:!1,rows:3,maxLength:Au+1,autocomplete:"off",dir:"ltr"}),ee.setAttribute("autocapitalize","off"),{group:Z,title:Y,area:ee}}let a=s("p",n,"status","peer-status");a.setAttribute("role","status");let c=s("p",n,null,"peer-note"),l=s("p",n,null,"peer-note"),u=(Ce,ve)=>{let Z=s("label",n,null,"peer-stun"),I=s("input",Z,Ce),Y=s("span",Z);return I.type="checkbox",I.autocomplete="off",I.checked=ve,{row:Z,box:I,caption:Y}},h=u("director",!1),d=u("receive",!0);d.box.addEventListener("change",t.permission);let f=s("fieldset",n,"desk"),m=s("legend",f),x=s("div",f,"players","peer-line"),g=Ce=>{let ve=s("label",f),Z=s("span",ve),I=s("select",ve,Ce);return{title:Z,menu:I}},p=g("target"),b=g("effect"),_=r(f,"fire"),y=s("p",f,null,"peer-note"),E=s("output",f,"receipt");E.setAttribute("aria-live","polite");function A(Ce){E.textContent=Ce?i("dispatched")+Ce:i("wait")}function R(Ce,ve,Z){Ce.title.textContent=i(ve);let I=Ce.menu,Y=I.value,ee=I.dataset.lost==="1"||!!Y&&!Z.some(he=>he[0]===Y);if(I.dataset.lost=ee?"1":"0",!!I.replaceChildren){I.replaceChildren();for(let[he,Ie,Ve]of Z){let T=s("option",I);T.value=he,T.textContent=Ie,T.disabled=!!Ve}I.value=ee?"":Y||Z[0][0]}}function L(){_.disabled=!p.menu.value||!!p.menu.selectedOptions?.[0]?.disabled}p.menu.addEventListener("change",()=>{p.menu.dataset.lost="0",L()}),_.onclick=()=>t.direct(p.menu.value,b.menu.value);let S=s("label",n,null,"peer-stun"),M=s("input",S,"stun"),P=s("span",S);M.type="checkbox",M.autocomplete="off";let N=s("div",n,null,"peer-actions"),H=r(N,"invite"),q=o("output",!0),j=r(q.group,"copy"),K=o("input",!1),O=s("div",n,null,"peer-actions"),z=r(O,"join"),ie=r(O,"accept"),ae=r(O,"cancel"),ue=r(O,"leave"),be=s("p",n,null,"peer-note");function Be({role:Ce,room:ve,pending:Z,sending:I,notice:Y,supported:ee,seats:he}){let Ie=Ce==="host",Ve=!Ce,T=Z?.phase,W=T&&T!=="offer"&&T!=="answer",B=ve?.order.length>=Es,U=i("solo");if(ve){let k=ve.order.length===1?i("waiting"):I?i("sent"):ve.actor===ve.me?i("yours"):i("next")+"P"+(ve.actor+1);U=i(Ie&&ve.director?"roleD":Ce)+" P"+(ve.me+1)+" · "+ve.order.length+" "+i("online")+" · "+k}else Ve||(U=i(Ce));if(ee||(U=i("unsupported")),Y==="end"&&(U=i("end")),a.textContent=[U,W?i(T):"",Y&&Y!=="end"?i(Y):""].filter(Boolean).join(" · "),l.textContent=i("layout"),h.row.hidden=!Ve||!ee,h.caption.textContent=i("directors"),d.row.hidden=Ie||!ee,d.caption.textContent=i("receive"),f.hidden=!Ie||!he.length,f.hidden)E.textContent="",p.menu.value="",p.menu.dataset.lost="0";else{m.textContent=i("desk"),x.textContent=ve.order.map(J=>(ve.actor===J?"▶ ":"")+"P"+(J+1)+(J===0?" "+i(ve.director?"roleD":"host"):"")).join("  ·  ");let k=he.map(J=>[String(J.id),"P"+(J.id+1)+(J.enabled?"":" / "+i(J.stage?"off":"old")),!J.enabled]);R(p,"who",[["all",i("all"),!he.some(J=>J.enabled)],...k]),R(b,"which",Ns.map(J=>[J,Hi(e(),J)])),_.textContent=i("fire"),y.textContent=i("tip"),L()}c.hidden=!Ve,c.textContent=i("privacy"),be.textContent=i("help"),S.hidden=!ee||!!Z||!Ve&&!Ie||B,P.textContent=i("stun"),N.hidden=S.hidden,H.textContent=i(Ie?"another":"invite"),q.group.hidden=!Z?.code,q.area.value!==(Z?.code||"")&&(q.area.value=Z?.code||""),q.title.textContent=i(Ie?"offer":"answer"),j.textContent=i("copy"),K.group.hidden=!ee||!Ve&&T!=="offer",K.title.textContent=i(Ie?"reply":"input"),z.hidden=!ee||!Ve,ie.hidden=T!=="offer",ae.hidden=!Ie||!Z,ue.hidden=Ve;for(let k of[z,ie,ae,ue])k.textContent=i(k.dataset.peer);return a.textContent}return{input:K.area,output:q.area,stun:M,draw:Be,director:h.box,receive:d.box,receipt:A}}var ap="nightdesk/1",B_=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),cp=n=>({turn:n?.turn,from:n?.from,edge:n?.edge}),As=(n,e)=>{if(n.channel.bufferedAmount>1024*1024)throw new Error("backlog");n.channel.send(JSON.stringify(e))};function lp({container:n,getLocale:e,getBook:t,getState:i,onState:s,onStatus:r,onCue:o=()=>{}}){let a=typeof RTCPeerConnection=="function",c=new Set,l=null,u=null,h=null,d=null,f=!1,m="",x=()=>l!==null,g=()=>!x()||!f&&Cu(u,u?.me),p=op(n,e,{invite:Be,join:Ce,copy:Z,accept:ve,leave:S,cancel:M,direct:A,permission:E});function b(){let I=u&&!tn(u.book,u.state.node).choices.length,Y=Array.from(c).filter(ee=>ee.seat!==null).map(ee=>({id:ee.seat,enabled:ee.enabled,stage:ee.stage}));return p.draw({role:l,room:u,pending:h,sending:f,seats:Y,notice:I?"end":m,supported:a})}function _(I=""){m=I,r(b())}function y(I=""){f=!1,s(u.book,{...u.state}),_(I)}function E(){let[I]=c;if(l==="guest"&&I?.stage&&I.book)try{As(I,{type:"receive",enabled:p.receive.checked})}catch{N(I)}}function A(I,Y){if(l!=="host"||!u||!Ns.includes(Y))return!1;let ee=0;for(let he of c){if(!he.stage||!he.enabled||he.seat===null||!(I==="all"||I===String(he.seat)))continue;let Ie=performance.now();if(!(Ie-he.lastSent<3500))try{As(he,{type:"cue",fx:Y,id:he.sent+1}),he.sent++,he.lastSent=Ie,ee++}catch{N(he)}}return p.receipt(ee),ee>0}function R(I){c.delete(I),clearTimeout(I.deadline),clearTimeout(I.grace),I.stopGather?.(),I.channel?.close(),I.pc.close(),I.code="",h===I&&(h=null,p.input.value="")}function L(I){for(let Y of c)R(Y);l=u=h=d=null,f=!1,p.input.value="",_(I)}function S(){L("")}function M(){h&&P(h,"")}function P(I,Y){if(!c.has(I))return;let ee=I.seat!==null;if(l==="guest"||!ee&&c.size===1)return L(Y);R(I),ee&&(Qf(u,I.seat),H()),_(Y)}function N(I){P(I,I.seat===null?"failed":l==="host"?"dropped":"disconnected")}function H(I){let Y=[];for(let ee of c)if(ee.seat!==null)try{As(ee,I||ep(u,ee.seat))}catch{Y.push(ee)}for(let ee of Y)N(ee)}function q(I,Y){return Ru(u,I,Y)?(H({type:"move",event:cp(Y)}),y(),!0):!1}function j(I){if(!x()||!g()||!Os(u.book,u.state,I))return!1;if(l==="host")return q(0,I);let[Y]=c;try{As(Y,{type:"move",event:cp(I)})}catch{return N(Y),!1}return f=!0,ie(Y,45e3),_(),!0}function K(I,Y){clearTimeout(I.deadline),I.seat=Y,I.code="",h=null,p.input.value=""}function O(I,Y){let ee=Iu(Y);if(I.seat===null&&ee.type==="ready"){if(I.stage=ee.stage===1,I.enabled=I.stage&&ee.enabled===!0,u.director&&!I.stage)throw new Error("protocol");K(I,jf(u)),H(),_("connected")}else if(I.seat!==null&&I.stage&&ee.type==="receive"&&typeof ee.enabled=="boolean")I.enabled=ee.enabled,b();else if(I.seat!==null&&ee.type==="move")q(I.seat,ee.event)||As(I,{type:"rejected"});else throw new Error("protocol")}function z(I,Y){if(I.receive){I.book=I.receive(Y),I.book&&(I.receive=null,As(I,{type:"ready",stage:1,enabled:p.receive.checked}));return}let ee=Iu(Y);if(!I.book&&ee.type==="book")I.stage=ee.stage===1,I.receive=sp(ee.size);else if(I.book&&ee.type==="seats")u=tp(I.book,u,ee),I.seat===null?(K(I,0),y("connected")):_();else if(u&&I.stage&&ee.type==="cue"){let he=$f(ee,I.seen);I.seen++;let Ie=performance.now();p.receive.checked&&Ie-I.lastPlayed>=3200&&(I.lastPlayed=Ie,o(he))}else if(u&&ee.type==="move"&&Ru(u,u.actor,ee.event))clearTimeout(I.deadline),y();else if(u&&ee.type==="rejected")clearTimeout(I.deadline),f=!1,_("rejected");else throw new Error("protocol")}function ie(I,Y){clearTimeout(I.deadline),I.deadline=setTimeout(()=>N(I),Y)}function ae(I,Y){if(!c.has(I)||I.channel||Y.label!==ap||!Y.ordered||Y.maxPacketLifeTime!==null||Y.maxRetransmits!==null){Y.close(),P(I,"protocol");return}I.channel=Y,Y.binaryType="arraybuffer",Y.onclose=Y.onerror=()=>N(I),Y.onopen=()=>{if(c.has(I)&&(I.phase="syncing",ie(I,45e3),_(),l==="host"))try{As(I,{type:"book",stage:1,size:d.byteLength});for(let ee=0;ee<d.byteLength;ee+=Uc)Y.send(d.subarray(ee,ee+Uc))}catch{N(I)}},Y.onmessage=({data:ee})=>{if(c.has(I))try{l==="host"?O(I,ee):z(I,ee)}catch(he){P(I,he.message==="tooLarge"?"tooLarge":"protocol")}}}function ue(I){let Y=p.stun.checked?[{urls:"stun:stun.l.google.com:19302"}]:[],ee=new RTCPeerConnection({iceServers:Y}),he={pc:ee,id:I,seen:0,sent:0,lastSent:-1/0,lastPlayed:-1/0,phase:"gather",code:"",seat:null};return c.add(he),h=he,ee.ondatachannel=Ie=>ae(he,Ie.channel),ee.onconnectionstatechange=()=>{if(c.has(he))switch(ee.connectionState){case"closed":case"failed":N(he);break;case"disconnected":he.grace||(he.grace=setTimeout(()=>N(he),1e4)),_("lost");break;case"connected":he.grace&&(clearTimeout(he.grace),he.grace=null,_("connected"))}},p.input.value="",_(),he}async function be(I,Y){if(!c.has(I))return;let{pc:ee}=I;await ee.setLocalDescription(Y),c.has(I)&&(ee.iceGatheringState!=="complete"&&await new Promise(he=>{function Ie(){clearTimeout(Ve),ee.onicegatheringstatechange=null,I.stopGather=null,he()}let Ve=setTimeout(Ie,12e3);I.stopGather=Ie,ee.onicegatheringstatechange=()=>{ee.iceGatheringState==="complete"&&Ie()}}),!(!c.has(I)||I.phase!=="gather")&&(I.code=np(I.id,ee.localDescription),I.phase=Y.type,l==="guest"&&ie(I,12e4),_()))}async function Be(){if(!a||h||l==="guest"||u?.order.length>=Es)return;let I;try{if(!x()){let Y=t();d=ip(Y),u=Kf(wi(Y),i(),p.director.checked),l="host"}I=ue(B_()),ae(I,I.pc.createDataChannel(ap,{ordered:!0})),await be(I,await I.pc.createOffer())}catch(Y){I?P(I,"failed"):c.size?_("failed"):L(Y.message==="tooLarge"?"tooLarge":"failed")}}async function Ce(){if(!a||x())return;let I,Y;try{I=Nc(p.input.value,"offer")}catch{_("invalid");return}try{l="guest",Y=ue(I.link),await Y.pc.setRemoteDescription(I.description),await be(Y,await Y.pc.createAnswer())}catch{Y?P(Y,"failed"):L("failed")}}async function ve(){let I=h;if(l!=="host"||I?.phase!=="offer")return;let Y;try{Y=Nc(p.input.value,"answer",I.id)}catch{_("invalid");return}I.phase="connecting",I.code="",p.input.value="",ie(I,45e3),_();try{await I.pc.setRemoteDescription(Y.description)}catch{P(I,"failed")}}async function Z(){let I=h;if(I?.code)try{await navigator.clipboard.writeText(I.code),h===I&&_("copied")}catch{h===I&&(p.output.select(),_("manual"))}}return b(),{submit:j,active:x,canPlay:g,leave:S,render:b,direct:A}}var zt={nodes:500,branches:24,title:96,body:1200,words:256},Lu="magius.nightdesk.draft.v1",k_=new TextEncoder,Gi=n=>k_.encode(n).byteLength,Pu=n=>typeof n=="string"&&/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(n),up=n=>typeof n=="string"&&/^[a-z][a-z0-9_-]{0,39}$/i.test(n);function Mt(n,e,t={}){if(!n)throw Object.assign(new Error(e),t)}function hp(n,e){Mt(n?.version===1&&Pu(n.base)&&Array.isArray(n.nodes)&&n.nodes.length&&n.nodes.length<=zt.nodes,"format");let{base:t,start:i}=n;function s(c,l,u={}){let h={...u,field:l};Mt(c&&typeof c=="object"&&!Array.isArray(c)&&Object.keys(c).length<=24,"badText",h),e||Mt(Object.hasOwn(c,t),"missingBase",{...h,lang:t});for(let[d,f]of Object.entries(c))Mt(Pu(d)&&typeof f=="string"&&f.length<=zt[l],"badText",{...h,lang:Pu(d)?d:void 0}),Mt(f.trim(),d===t?"missingBase":"badText",{...h,lang:d});return{...c}}let r=s(n.title,"title"),o=new Set;n.nodes.forEach((c,l)=>{Mt(up(c?.id)&&!o.has(c.id),"badId",{index:l}),o.add(c.id)}),Mt(o.has(i),"badStart",{field:"first"});let a=n.nodes.map(({id:c,fx:l,text:u,choices:h},d)=>{let f=s(u,"body",{index:d});Mt(Ji.includes(l),"badEffect",{index:d,field:"fx"}),Mt(Array.isArray(h)&&h.length<=zt.branches,"badChoices",{index:d});let m=new Set,x=new Map,g=h.map((p,b)=>{let _={index:d,edge:b};Mt(up(p?.id)&&!m.has(p.id),"badId",_),m.add(p.id),Mt(o.has(p.to)||e&&p.to==="","badTarget",{..._,field:"to"});let y=s(p.words,"words",_);if(!e)for(let[E,A]of Object.entries(y))for(let R of A.split("|")){let L=Si(R),S=x.get(L),M={..._,lang:E,field:"words",other:S};Mt(L,"emptyAlias",M),Mt(S==null||S===b,"duplicate",M),x.set(L,b)}return{id:p.id,to:p.to,words:y}});return{id:c,fx:l,text:f,choices:g}});return{version:1,base:t,start:i,title:r,nodes:a}}function Wi(n){let e=hp(n,!1),t=new Map(e.nodes.map(r=>[r.id,r])),i=new Set([e.start]);for(let r of i)for(let o of t.get(r).choices)i.add(o.to);let s=e.nodes.findIndex(r=>!i.has(r.id));return Mt(s===-1,"orphan",{index:s}),Mt(Gi(JSON.stringify(e))<=on,"tooLarge"),wi(e)}function Du(n,e=!1){Mt(typeof n=="string","format"),Mt(Gi(n)<=on,"tooLarge");let t;try{t=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("badJSON")}return e?hp(t,!0):Wi(t)}async function dp(n){Mt(n.size<=on,"tooLarge");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(await n.arrayBuffer())}catch{throw new Error("badJSON")}return Du(e)}function fp(n,e){let t=new Set(n.map(s=>s.id)),i=1;for(;t.has(e+i);)i++;return e+i}function Fc(n){Mt(n.nodes.length<zt.nodes,"format");let e={id:fp(n.nodes,"n"),fx:"quiet",text:{},choices:[]};return n.nodes.push(e),e}function pp(n){let e={version:1,base:n,title:{},nodes:[]};return e.start=Fc(e).id,e}function mp(n){Mt(n.choices.length<zt.branches,"badChoices");let e={id:fp(n.choices,"c"),to:"",words:{}};return n.choices.push(e),e}function gp(n,e){Mt(n.nodes.length>1&&n.nodes[e],"format");let[t]=n.nodes.splice(e,1);n.start===t.id&&(n.start=n.nodes[0].id);for(let i of n.nodes)for(let s of i.choices)s.to===t.id&&(s.to="")}function xp(n,e,t){t.trim()?n[e]=t:delete n[e]}function Cs(n,e){return!Object.hasOwn(n,e)||!n[e].trim()}function yp(n,e){let t=Number(Cs(n.title,e));for(let i of n.nodes){t+=Number(Cs(i.text,e));for(let s of i.choices)t+=Number(Cs(s.words,e))}return t}var zn="zh-Hans",_p=`标题：值班室来电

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
效果：天亮`,Uu=Object.fromEntries(Ji.map(n=>[Hi(zn,n),n])),Nu=n=>n.split(/[|｜、]/u).map(e=>e.trim()).join("|"),jt=(n,e)=>{throw Object.assign(new Error(e),{line:n})},vp=/^【([^【】]+)】$/,z_=/^(?:标题|剧名)\s*[:：]\s*(.*)$/,V_=/^效果\s*[:：]\s*(.*)$/,H_=/^(?:[>＞]|指令\s*[:：])\s*(.*?)\s*(?:→|->|=>|⇒)\s*(.*)$/;function Fu(n){(typeof n!="string"||Gi(n)>on)&&jt(1,"文本超过 512 KiB。");let e=n.replace(/^\uFEFF/,"").split(/\r\n?|\n/),t=new Map,i=[],s,r;for(let a=0;a<e.length;a++){let c=a+1,l=e[a].trim();if(!l){r&&r.body.push("");continue}if(!s){s=l.match(z_)?.[1]?.trim(),(!s||s.length>zt.title)&&jt(c,"先写「标题：剧本名」，最多 96 个字。");continue}let u=l.match(vp);if(u){let h=u[1].trim();(!h||t.has(h))&&jt(c,"段落名为空或重复。"),i.length>=zt.nodes&&jt(c,"一个剧本最多 500 段。"),r={number:c,label:h,id:"n"+(i.length+1),body:[],choices:[]},t.set(h,r.id),i.push(r)}else if(!r)jt(c,"用【段落名】开始第一段。");else if(u=l.match(V_)){r.fx&&jt(c,"每段只能设置一种效果。");let h=u[1].trim();Object.hasOwn(Uu,h)||jt(c,"找不到效果「"+h+"」，请按效果表填写。"),r.fx=Uu[h]}else if(u=l.match(H_)){let h=Nu(u[1]);(!h||h.length>zt.words||!u[2].trim())&&jt(c,"请补全指令与目标段落，指令最多 256 字。"),r.choices.length>=zt.branches&&jt(c,"每段最多 24 个分支。"),r.choices.push({line:c,words:h,link:u[2].trim().replace(vp,"$1").trim()})}else/^(?:[>＞]|指令\s*[:：])/.test(l)?jt(c,"分支写成「> 开门、推门 → 走廊」。"):l.startsWith("【")&&!l.includes("】")?jt(c,"段落名缺少右括号「】」。"):r.body.push(e[a].replace(/^(\s*)\\(?=[>＞【\\]|效果[:：]|指令[:：])/,"$1"))}i.length||jt(1,"需要剧本标题和至少一个【段落名】。");let o=i.map(({number:a,id:c,body:l,fx:u,choices:h})=>{let d=l.join(`
`).trim();return(!d||d.length>zt.body)&&jt(a,"正文需要 1 至 1200 个字。"),{id:c,text:{[zn]:d},fx:u||"quiet",choices:h.map(({link:f,line:m,words:x},g)=>(t.has(f)||jt(m,"找不到目标段落【"+f+"】。"),{id:"c"+(g+1),words:{[zn]:x},to:t.get(f)}))}});try{return Wi({version:1,base:zn,start:o[0].id,title:{[zn]:s},nodes:o})}catch(a){let c=i[a.index],l=c?.choices[a.edge]?.line||c?.number||1;jt(l,{orphan:"从开头到不了这段，请补一个指向这里的分支。",duplicate:"这条指令已用于另一个分支。",emptyAlias:"分隔符之间需要有效指令。",tooLarge:"生成的剧本超过 512 KiB。"}[a.message]||"请检查正文和指令。")}}var bp="magius.nightdesk.sketch.v1";function Mp({importBook:n,play:e}){let t=document.createElement("dialog");t.className="sketch",t.lang=zn,t.setAttribute("aria-label","中文速写"),t.innerHTML='<div class="cap"><strong>中文速写</strong><button class="close">关闭</button></div><div class="stack"><p>用【段落名】分场，第一段是开头。用「&gt; 指令、别名 → 目标段落」连接；没有分支就是结局。</p><details><summary>可用效果</summary><p></p></details><textarea data-sketch="text" spellcheck="false" aria-label="速写正文"></textarea><output role="status"></output><div class="sketch-actions"><button data-sketch="check">检查</button><button data-sketch="download">下载 TXT</button><button data-sketch="import">转入编辑器</button><button data-sketch="play" class="primary">▶ 直接试玩</button></div></div>';let i=t.querySelector("textarea"),s=t.querySelector("output");t.querySelector("details p").textContent=Object.keys(Uu).join("、")+"。例如「效果：台灯闪烁」。",i.value=_p;try{i.value=localStorage.getItem(bp)??_p}catch{}s.textContent="试玩不会覆盖编辑器草稿。",i.oninput=()=>{try{if(Gi(i.value)>on)throw Error();localStorage.setItem(bp,i.value),s.textContent="速写已单独保存在本机。"}catch{s.textContent="速写尚未保存，请下载 TXT 备份。"}},t.querySelector(".close").onclick=()=>t.close(),t.onclose=()=>t.remove();for(let r of t.querySelectorAll("[data-sketch]:is(button)"))r.onclick=()=>{if(r.dataset.sketch==="download"){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([i.value],{type:"text/plain;charset=utf-8"})),a.download="夜班书桌-中文速写.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3);return}let o;try{o=Fu(i.value)}catch(a){s.textContent="第 "+(a.line||1)+" 行："+a.message;let c=i.value.split(`
`),l=(a.line||1)-1,u=c.slice(0,l).reduce((h,d)=>h+d.length+1,0);i.focus(),i.setSelectionRange(u,u+(c[l]?.length||0)),i.scrollTop=Math.max(0,(l-3)*parseFloat(getComputedStyle(i).lineHeight));return}r.dataset.sketch==="import"?n(o)&&t.close():r.dataset.sketch==="play"?(t.close(),e(o)):s.textContent="检查通过 · "+o.nodes.length+" 段 · "+o.nodes.filter(a=>!a.choices.length).length+" 个结局"};document.body.append(t),t.showModal(),i.focus(),i.setSelectionRange(0,0)}var Sp={optional:["翻译选项","翻訳オプション","Translations"],original:["原文语言","原文の言語","Original language"],writing:["编写语言","執筆言語","Writing in"],missing:["缺译","未訳","Missing"],required:["待填写","未入力","Required"],check:["检查剧本","脚本を確認","Check story"],valid:["检查通过，可以放映。","確認完了。上映できます。","Ready to play."],fresh:["编辑时自动保存到本机","編集時にこの端末に自動保存","Edits autosave on this device"],saved:["草稿已存至本机","この端末に保存済み","Draft saved on this device"],unsaved:["本机保存失败，请下载备份","保存できませんでした。ファイルを保存してください","Not saved locally. Download a backup."],damaged:["本机草稿损坏，已打开范例。","草稿を読めないため、サンプルを開きました。","Unreadable local draft. Showing the example."],imported:["已导入编辑器。放映中的剧本未改变。","読み込み完了。上映中の作品は変わりません。","Imported into the editor. Your game is unchanged."],preview:["预览效果","効果を試す","Preview"],choose:["选择目标…","移動先を選択…","Choose a passage…"],open:["打开目标段落","移動先を編集","Edit destination"],branch:["分支","選択肢","Branch"],ending:["没有分支时，故事在这里结束。","選択肢がなければここで物語が終わります。","The story ends here unless you add a branch."],deleteNode:["删除这个段落？指向它的分支需要重新选择目标。","この場面を削除しますか？この場面への移動先を選び直す必要があります。","Remove this passage? Any links to it will need a new destination."],deleteBranch:["删除这个分支和所有译文？","この選択肢と翻訳を削除しますか？","Remove this branch and its translations?"],tooLarge:["剧本超过 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Story exceeds 512 KiB (UTF-8)."],overLimit:["超出上限，最新更改尚未保存","容量超過のため変更は未保存です","Over the limit. Latest changes are not saved."],format:["需要第 1 版剧本 JSON，含 1–500 个段落。","形式はバージョン 1 の JSON、場面数は 1～500 です。","Expected a version 1 story JSON with 1–500 passages."],badJSON:["请选择有效的 UTF-8 JSON 文件。","UTF-8 の JSON ファイルを選んでください。","Choose a valid UTF-8 JSON file."],badId:["标识重复或格式不正确。","ID が重複しているか形式が違います。","Invalid or duplicate ID."],badText:["请检查语言代码、文本长度和空白译文。","言語コード・文字数・空白の翻訳を確認してください。","Check language codes, length and blank translations."],badStart:["请选择有效的开头段落。","冒頭の場面を選んでください。","Select an existing start passage."],badChoices:["每段最多 24 个分支。","選択肢は各場面 24 個までです。","Expected a list of up to 24 branches."],badTarget:["请重新选择跳转目标。","移動先を選び直してください。","Choose an existing destination."],badEffect:["未知的场景效果。","未対応の効果です。","Unknown scene effect."],missingBase:["请填写原文。","原文を入力してください。","Enter the original text."],duplicate:["指令与另一分支冲突","他の選択肢とコマンドが重複しています","Command already used in"],emptyAlias:["分隔符之间需要有效指令。","区切りごとにコマンドを入力してください。","Enter a command on each side of |."],orphan:["此段与开头尚未连通，请添加指向此处的分支。","冒頭から到達できません。ここへ移動する選択肢を追加してください。","Unreachable from the start. Add a branch leading here."]},jn=n=>String(n+1).padStart(2,"0"),Oc=n=>Cn[n]||n;function nt(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i!=null&&(s.textContent=i),n.append(s),s}var Qn=(n,e)=>nt(n,"div","ed-row "+e);function wp({container:n,getLocale:e,initial:t,onPlay:i,onShare:s,onEffect:r,onStatus:o}){let a=()=>Io(e()),c=T=>Sp[T]?.[{"zh-Hans":0,ja:1,en:2}[a()]]??Hi(a(),T),l=Wi(t),u=Wi(l),h="fresh",d=null;try{let T=localStorage.getItem(Lu);if(T!=null)try{u=Du(T,!0),h="saved"}catch{d=new Error("damaged")}}catch{h="unsaved"}let f=u.nodes.findIndex(T=>T.id===u.start),m=Object.hasOwn(u.title,a())?a():u.base,x=u.base!==zn||m!==u.base,g=Gi(JSON.stringify(u)),p,b,_,y,E,A,R,L,S=!1,M=()=>u.nodes[f],P=T=>jn(T)+" · "+u.nodes[T].id,N=()=>structuredClone(u);n.classList.add("editor");function H(T,W,B,U=c(W),k=""){let J=nt(T,"button",k,U);return J.type="button",J.dataset.edit=W,J.addEventListener("click",B),J}function q(T,W,B){return T.dataset.edit=W,B!=null&&(T.dataset.edge=String(B)),L.set(W+(B??""),T),T}function j(T,W,B,U,k,J){let se=nt(T,"label","ed-field ed-"+W);nt(se,"span","ed-label",c(W));let re=q(nt(se,"select"),W,J);for(let[we,ye]of B)nt(re,"option","",ye).value=we;return re.value=U,re.addEventListener("change",()=>k(re.value)),re}function K(T,W,B,U){let k=nt(T,"label","ed-field ed-"+W),J=nt(k,"span","ed-label");nt(J,"span","",c(W));let se=nt(J,"small","ed-marker"),re=q(nt(k,W==="body"?"textarea":"input"),W,U);re.lang=m,re.maxLength=zt[W],re.value=B[m]||"",re.autocomplete="off",W==="body"&&(re.rows=6);let we=m===u.base?"":B[u.base];re.placeholder=we||c("required"),A.push(()=>{let ye=Cs(B,m);se.textContent=ye?we?c("missing")+" → "+Oc(u.base):c("required"):W==="body"?re.value.length+" / "+zt[W]:"",se.classList.toggle("ed-needed",ye)}),re.addEventListener("input",()=>{xp(B,m,W==="words"&&/^zh/i.test(m)?Nu(re.value):re.value),z()})}function O(){_.textContent=c(g>on?"overLimit":h)+" · "+Math.ceil(g/1024)+" / 512 KiB",_.classList.toggle("ed-warning",h==="unsaved"||g>on);for(let[W,B]of R){let U=yp(u,W);B.textContent=U?c(W===u.base?"required":"missing")+" "+U:"✓"}for(let W of A)W();let T=Y(M());E.textContent=T;for(let W of L.values()){if(!["first","to"].includes(W.dataset.edit))continue;let B=W.children[f+(W.dataset.edit==="to"?1:0)];B&&(B.textContent=jn(f)+" · "+T.slice(0,20))}E.classList.toggle("ed-fallback",Cs(M().text,m))}function z(T=!1){d=null;let W=JSON.stringify(u);if(g=Gi(W),h="unsaved",g<=on)try{localStorage.setItem(Lu,W),h="saved"}catch{}if(T)Ve();else{b.hidden=!0;for(let B of L.values())B.removeAttribute("aria-invalid");O()}}function ie(T,W=!1){b.hidden=!1,b.classList.toggle("ed-warning",W),b.textContent=T,o?.(T)}function ae(T){let{index:W,edge:B,field:U,lang:k,other:J}=T,se=[W!=null&&c("node")+" "+jn(W),B!=null&&c("branch")+" "+jn(B),U&&c(U),k&&Oc(k)].filter(Boolean),re=c(Object.hasOwn(Sp,T.message)?T.message:"invalid");return[...se,re+(J!=null?" · "+c("branch")+" "+jn(J):"")].join(" / ")}function ue(T,W){let B=L.get(T+(W??""));return B?.focus(),B}function be(T){let W;try{W=Wi(u)}catch(B){B.index!=null&&(f=B.index),B.lang&&(m=B.lang),m!==u.base&&(x=!0),d=B,Ve(),ue(B.field||"body",B.edge)?.setAttribute("aria-invalid","true"),ie(ae(B),!0);return}d=null,b.hidden=!0,T(W)}function Be(T,W=T.base){return window.confirm(c("confirm"))?(u=T,f=u.nodes.findIndex(B=>B.id===u.start),m=W,x=u.base!==zn||m!==u.base,y&&(y.scrollTop=0),z(!0),ue("title"),!0):!1}async function Ce(T){let W=T.currentTarget,B=W.files[0];if(W.value="",!!B)try{let U;if(/\.txt$/i.test(B.name)){if(B.size>on)throw Error("tooLarge");U=Fu(new TextDecoder("utf-8",{fatal:!0}).decode(await B.arrayBuffer()))}else U=await dp(B);!S&&Be(U)&&ie(c("imported"))}catch(U){S||ie(c("import")+" / "+(U.line?"第 "+U.line+" 行："+U.message:ae(U)),!0)}}function ve(T){let W=new Blob([JSON.stringify(T)],{type:"application/json;charset=utf-8"}),B=nt(n,"a");B.download="nightdesk-story.json",B.href=URL.createObjectURL(W);try{B.click()}finally{B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),1e3)}}function Z(){let T=Qn(n,"ed-bar");nt(T,"h2","",c("edit")),_=nt(T,"span","ed-save"),_.dataset.edit="save";let W=Qn(n,"ed-tools"),B=Qn(W,"ed-files");H(B,"new",()=>Be(pp(x?m:zn))),a()===zn&&H(B,"sketch",()=>Mp({play:i,importBook:k=>Be(k)}),"中文速写","ed-sketch"),H(B,"sample",()=>Be(Wi(l))),H(B,"import",()=>p.click()),p=nt(B,"input"),p.dataset.edit="file",p.type="file",p.accept=".json,.txt,application/json,text/plain",p.hidden=!0,p.addEventListener("change",Ce),H(B,"export",()=>be(ve));let U=Qn(W,"ed-actions");H(U,"check",()=>be(()=>ie(c("valid")))),H(U,"copy",()=>be(async k=>{try{await s(k)}catch{S||ie(c("copyFail"),!0)}})),H(U,"load",()=>be(i),"▶ "+c("load"),"ed-primary"),b=nt(n,"div","ed-notice"),b.dataset.edit="notice",b.setAttribute("role","status"),b.hidden=!d,d&&(b.classList.add("ed-warning"),b.textContent=ae(d))}function I(T){let W=nt(n,"div","ed-meta ed-primary-meta");if(K(W,"title",u.title),j(W,"first",T,u.start,se=>{u.start=se,z(!0)}),H(W,"optional",()=>{x=!x,x||(m=u.base),Ve()},c("optional")+(x?"  −":"  +")).setAttribute("aria-expanded",String(x)),!x)return;let U=Qn(n,"ed-languages"),k=[...new Set([...Object.keys(Cn),u.base,m])];nt(U,"span","ed-caption",c("writing"));for(let se of k){let re=H(U,"lang",()=>{m=se,Ve()},Oc(se));re.dataset.lang=se,re.setAttribute("aria-pressed",String(se===m)),R.set(se,nt(re,"small"))}nt(U,"span","ed-hint",c("fallback"));let J=j(U,"original",k.map(se=>[se,Oc(se)]),u.base,se=>{u.base=se,z(!0)});J.dataset.edit="base"}function Y(T){return Po(T.text,m,u.base).trim().split(`
`)[0]||c("required")}function ee(T,W=!1){f=T,Ve(),W&&ue("body")}function he(T){let W=nt(T,"aside","ed-side"),B=Qn(W,"ed-side-top");nt(B,"strong","",c("node")+" · "+u.nodes.length),H(B,"add",()=>{Fc(u),f=u.nodes.length-1,z(!0),ue("body")},"+ "+c("add")).disabled=u.nodes.length>=zt.nodes;let U=y?.scrollTop||0;y=nt(W,"div","ed-rail");let k;u.nodes.forEach((J,se)=>{let re=H(y,"node",()=>ee(se),"","ed-page");re.dataset.index=String(se),re.title=P(se),nt(re,"b","",jn(se));let we=nt(re,"span",Cs(J.text,m)?"ed-fallback":"",Y(J));J.id===u.start?nt(re,"small","",c("first")):J.choices.length||nt(re,"small","",c("end")),se===f&&(re.setAttribute("aria-current","true"),k=re,E=we)}),y.scrollTop=U,k.offsetTop<y.scrollTop&&(y.scrollTop=k.offsetTop),k.offsetTop+k.offsetHeight>y.scrollTop+y.clientHeight&&(y.scrollTop=k.offsetTop+k.offsetHeight-y.clientHeight)}function Ie(T,W){let B=nt(T,"section","ed-sheet"),U=M(),k=Qn(B,"ed-sheet-top");nt(k,"h3","",c("node")+" "+P(f)),H(k,"removeNode",()=>{window.confirm(c("deleteNode"))&&(gp(u,f),f=Math.min(f,u.nodes.length-1),z(!0))},c("remove")+" · "+c("node"),"ed-remove").disabled=u.nodes.length<=1,K(B,"body",U.text);let J=Qn(B,"ed-effects");j(J,"fx",Ji.map(we=>[we,c(we)]),U.fx,we=>{U.fx=we,z()}),H(J,"preview",()=>r(U.fx));let se=Qn(B,"ed-branch-top");nt(se,"strong","",c("branch")+" · "+U.choices.length),H(se,"link",()=>{mp(U),z(!0),ue("words",U.choices.length-1)},"+ "+c("link")).disabled=U.choices.length>=zt.branches,U.choices.length||nt(B,"p","ed-hint",c("ending"));let re=[["",c("choose")],...W];u.nodes.length<zt.nodes&&re.push(["+","+ "+c("add")]),U.choices.forEach((we,ye)=>{let C=nt(B,"div","ed-branch");nt(C,"b","ed-ordinal",jn(ye)),K(C,"words",we.words,ye),j(C,"to",re,we.to,oe=>{we.to=oe==="+"?Fc(u).id:oe,z(!0)},ye);let v=Qn(C,"ed-branch-tools"),V=H(v,"open",()=>ee(u.nodes.findIndex(oe=>oe.id===we.to),!0),"↗");V.title=c("open"),V.setAttribute("aria-label",c("open")+" · "+jn(ye)),V.disabled=!we.to;let $=H(v,"removeBranch",()=>{Object.keys(we.words).length&&!window.confirm(c("deleteBranch"))||(U.choices.splice(ye,1),z(!0))},"×","ed-remove");$.title=c("remove")+" · "+c("branch"),$.setAttribute("aria-label",$.title+" "+jn(ye))})}function Ve(){if(S)return;let T=u.nodes.map((B,U)=>[B.id,jn(U)+" · "+(Y(B).slice(0,20)||B.id)]);L=new Map,A=[],R=new Map,n.replaceChildren(),Z(),I(T);let W=nt(n,"div","ed-work");he(W),Ie(W,T),O()}return Ve(),{render:Ve,snapshot:N,destroy(){S=!0,n.replaceChildren()}}}async function Tp(){if(!(!globalThis.isSecureContext||!globalThis.navigator?.serviceWorker))try{return await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})}catch(n){console.warn("NIGHTDESK offline installation unavailable:",n)}}var bi=(n,e,t)=>({"zh-Hans":n,ja:e,en:t}),vi=(n,e,...t)=>({id:n,to:e,words:bi(...t)}),Rs=(n,e,t,...i)=>({id:n,fx:e,text:t,choices:i}),Ep={version:1,base:"zh-Hans",start:"desk",title:bi("退信处 · 03:17","還付郵便係・03:17","Dead Letters · 03:17"),nodes:[Rs("desk","quiet",bi(`凌晨三点十七分，旧邮局的传送带自己转了起来。

一封湿透的信滑到你面前。收件人一栏，是你小时候的笔迹。`,`午前3時17分。古い郵便局のベルトコンベアがひとりでに動き出した。

ずぶ濡れの封筒が一通、目の前に滑ってくる。宛名は子供の頃の君の字だ。`,`At 03:17 the sorting belt starts by itself.

A soaked envelope slides to a stop. The address is in your childhood handwriting.`),vi("open","letter","拆信|打开信封|读信|打开信","手紙を開ける|封を切る|てがみをあける|読む","open letter|read letter|open envelope|open"),vi("stamp","stamp","查看邮戳|看邮戳|检查邮戳","消印を見る|けしいんをみる|消印を調べる","inspect stamp|check postmark|look at stamp")),Rs("stamp","knock",bi(`邮戳是明天。寄件地址写着：分拣台下面。

木板底下，有人轻轻敲了两下。`,`消印は明日。差出人の住所は「仕分け台の下」。

板の向こうから、コツ、コツ、と音がした。`,`Postmarked tomorrow. Return address: UNDER THE SORTING DESK.

Two small knocks come from below.`),vi("reply","under","敲两下|敲桌子|回应","二回たたく|二度たたく|たたく|ノックする","knock twice|knock|answer"),vi("open","letter","拆信|读信|打开信封","封を切る|手紙を開ける|読む","open letter|read letter|open")),Rs("letter","signal",bi(`里面只有一张取件单，字迹一点点浮出来：
「如果电话响了，别告诉我你的名字。」

值班室的电话响了。`,`中には引換証が一枚。文字が浮かび上がる。
「電話が鳴っても、ぼくに名前を教えないで」

宿直室の電話が鳴った。`,`One collection slip. Ink rises to the surface:
“If the phone rings, don’t tell me your name.”

The night porter’s phone rings.`),vi("answer","phone","接电话|接听|拿起听筒","電話に出る|でんわにでる|受話器を取る","answer phone|pick up|answer"),vi("ignore","dawn","等到天亮|等待|不接","朝まで待つ|待つ|まつ","wait until dawn|ignore|wait")),Rs("under","lamp",bi("一只小手从抽屉缝里伸出来，掌心是颗褪色的糖。你想起第一次值夜班时，爸爸带你来过这里。","引き出しの隙間から小さな手が伸びてきた。手のひらに色あせた飴。そういえば父の初めての宿直の日、ここに連れてきてもらった。","A tiny palm offers a faded sweet through the drawer. You remember being here on Dad’s first night shift."),vi("give","dawn","递信|把信给他|交出信","手紙を渡す|渡す|わたす","give letter|deliver|hand over letter")),Rs("phone","phone",bi(`「喂？你是来接我的吗？」

你认得自己的声音。`,`「もしもし、迎えに来てくれたの？」

その声は、君自身のものだった。`,`“Have you come to take me home?”

You recognise your own voice.`),vi("silence","dawn","保持沉默|沉默|不说话","黙る|だまる|黙っている","stay silent|say nothing|silence"),vi("name","loop","说出名字|报上姓名|回答","名乗る|なのる|名前を言う","say my name|give name|speak")),Rs("loop","blackout",bi(`听筒里传来盖章声。你低头看手背：
「查无此人，退回原处。」`,`受話器の向こうで判を押す音。手の甲に赤い文字がある。
「宛所に尋ねあたらず」`,`A stamp comes down. A red imprint blooms on the back of your hand.
“ADDRESS UNKNOWN. RETURN TO SENDER.”`)),Rs("dawn","dawn",bi("天亮时，邮袋空了。大门外一大一小两串脚印，走向了回家的路。","夜が明けた。郵袋は空っぽだ。門の外に大小二つの足跡が並び、家へと続いていた。","At dawn the mailbag is empty. Two sets of footprints, one large and one small, lead home."))]};var ce=n=>document.getElementById(n),Mo={tv:"#6e4933",desktop:"#ded8c4",portable:"#cdc8b8"},Ae={weather:"clear",tvBoard:"cassette",pcBoard:"F",...eh,sky:"night",size:60,font:"pixel",phosphor:"green",rate:"normal",device:"tv",lamp:"task",keyboard:"cassette",theme:"green",lit:!0,zoom:!1,color:"#6e4933",day:!1,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1},ei="zh-Hans",Qt=ei,Rt=structuredClone(Ep),Rp=!1,Ip="magius.nightdesk.settings.v1";try{let n=JSON.parse(localStorage.getItem(Ip));if(n){for(let e in Ae)e!=="zoom"&&typeof n[e]==typeof Ae[e]&&(Ae[e]=n[e]);n.keyboard&&!n.tvBoard&&["F","M"].includes(n.keyboard)&&(Ae.tvBoard=Ae.pcBoard=n.keyboard),!n.sky&&n.day&&(Ae.sky="noon"),n.phosphor||(Ae.phosphor=Ae.theme),Object.hasOwn(Cn,n.lang)&&(ei=n.lang),Object.hasOwn(Cn,n.storyLang)&&(Qt=n.storyLang)}}catch{}for(let[n,e]of Object.entries(Mi))n!=="color"&&e.choices&&!e.choices.includes(Ae[n])&&(Ae[n]=e.choices[0]);Object.hasOwn(Mo,Ae.device)||(Ae.device="tv");["clear","rain","storm"].includes(Ae.weather)||(Ae.weather="clear");["F","M","cassette"].includes(Ae.tvBoard)||(Ae.tvBoard="cassette");["F","M"].includes(Ae.pcBoard)||(Ae.pcBoard="F");var Ou=()=>Ae.device==="tv"?"tvBoard":"pcBoard";Ae.keyboard=Ae[Ou()];Ae.device!=="tv"&&Ae.color===Mo.tv&&(Ae.color=Mo[Ae.device]);si.includes(Ae.sky)||(Ae.sky="night");Ae.day=Ds(Ae.sky);if(location.hash.startsWith("#s="))try{if(location.hash.length>6e4)throw Error();Rt=wi(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("s"))),!Rt.title[Qt]&&Rt.base==="zh-Hans"&&(Qt=Rt.base)}catch{Rp=!0}var Bc=()=>{try{localStorage.setItem(Ip,JSON.stringify({...Ae,zoom:void 0,lang:ei,storyLang:Qt}))}catch{}},vr="",Bu,an={node:Rt.start,turn:0},En=0,Xi=1,Ap,St,ku,An,Qe=n=>Hi(ei,n),_r=n=>Po(n,Qt,Rt.base),kc=th(Ae,Bc,()=>{St?.update(),cn()},Qe);ce("crt").onclick=()=>{qi.clear(),kc.open()};var Yt=Wf();function Pp(){Yt.unlock(),Yt.mute(Ae.mute),Yt.rain(St?.currentWeather()||Ae.weather)}document.addEventListener("pointerdown",Pp,{capture:!0});document.addEventListener("keydown",Pp,{capture:!0});function ti(n,e=3800){if(document.body.classList.contains("cinema")){vr=n,clearTimeout(Bu),Bu=setTimeout(()=>{vr="",cn()},e),cn();return}let t=ce("message");clearTimeout(Ap),(document.querySelector("dialog[open]")||document.body).append(t),t.textContent=n,t.hidden=!n,Ap=setTimeout(()=>{t.hidden=!0},e)}var Lp=(n,e,t,i)=>{n.replaceChildren(...e.map(([s,r])=>new Option(r,s))),n.value=t,n.onchange=()=>i(n.value)};function Is(){document.documentElement.lang=ei,document.documentElement.dataset.theme=Ae.theme;for(let n of document.querySelectorAll("[data-t]"))n.textContent=Qe(n.dataset.t);ce("locale").setAttribute("aria-label",Qe("ui")),Lp(ce("locale"),Object.entries(Cn),ei,n=>{ei=n,Bc(),Is(),zc(),ku.render(),ce("seat").textContent=An.render(),Ps()}),ce("command").placeholder=Qe("input"),ce("command").setAttribute("aria-label",Qe("input")),ce("command").lang=Qt,ce("zoom").textContent=Qe(Ae.zoom?"wide":"focus"),ce("room").classList.toggle("zoom",Ae.zoom),ce("immersion").title=Qe("cinemaHelp"),ce("fullscreen").title=Qe("cinemaHelp"),ce("immersion").textContent=Qe(document.body.classList.contains("cinema")?"exitCinema":"cinema"),ce("zoom").setAttribute("aria-pressed",String(Ae.zoom)),kc.render(),ce("transcript").setAttribute("aria-pressed",String(!ce("text").hidden))}function G_(){qi.clear(),document.querySelectorAll("#settings label,#settings .frameset").forEach(e=>e.remove());function n(e,t,i,s=t){let r=document.createElement("label");r.textContent=Qe(s);let o=document.createElement(i?"select":"input");o.id="opt-"+t;function a(c){if(t==="device"){Ae.color===Mo[Ae.device]&&(Ae.color=Mo[c]),Ae.device=c,Ae.keyboard=Ae[Ou()],ce("opt-color").value=Ae.color;let l=ce("opt-keyboard");c==="tv"&&!l.querySelector("[value=cassette]")?l.add(new Option(Qe("cassette"),"cassette"),0):c!=="tv"&&l.querySelector("[value=cassette]")?.remove(),l.value=Ae.keyboard}t==="keyboard"&&(Ae[Ou()]=c),t==="weather"&&Yt.rain(c),t==="book"?(Qt=c,En=0,zc()):Ae[t]=t==="size"?Number(c):c,t==="sky"&&(Ae.day=Ds(c)),t==="theme"&&(Ae.phosphor=c),(t==="size"||t==="font")&&(En=0),t==="theme"&&(ce("opt-phosphor").value=c),t==="mute"&&Yt.mute(c),t==="lit"&&Yt.fx(c?"lampOn":"lampOff"),Is(),Bc(),St?.update(),Ps()}i?Lp(o,i.map(c=>[c,Cn[c]||{M:"IBM Model M · 101",F:"IBM Model F · 83"}[c]||Qe(c)]),t==="book"?Qt:Ae[t],a):t==="color"?(o.type="color",o.value=Ae.color,o.onchange=()=>a(o.value)):(o.type="checkbox",o.checked=Ae[t],o.onchange=()=>a(o.checked)),r.append(o),ce(e).append(r)}n("look","book",Object.keys(Cn)),n("look","theme",["green","amber","paper"],"appearance"),n("look","font",Gc),n("look","size",Wc.map(String)),n("look","phosphor",Object.keys(ii)),n("look","rate",["instant","fast","normal","slow"]),n("look","steady"),n("look","mute"),n("rig","sky",si),n("rig","weather",["clear","rain","storm"]),n("rig","device",["tv","desktop","portable"]),n("rig","color"),n("rig","lamp",["banker","task"],"deskLamp"),n("rig","lit",null,"switch"),n("rig","keyboard",Ae.device==="tv"?["cassette","F","M"]:["F","M"]);for(let e of[0,1,2]){let t=document.createElement("div"),i=document.createElement("input"),s=document.createElement("button"),r=document.createElement("button");t.className="frameset",i.type="file",i.accept="image/png,image/webp,image/jpeg",i.hidden=!0,s.textContent=Qe(["leftPhoto","rightPhoto","cupPhoto"][e]),r.textContent=Qe("resetArt");async function o(a){s.disabled=r.disabled=!0,t.querySelector(".thumbnail").disabled=!0;try{await St.setPhoto(e,a),ti(Qe("ready"))}catch{ti(Qe("photoError"))}finally{i.value="",s.disabled=r.disabled=!1,t.querySelector(".thumbnail").disabled=!1}}if(i.onchange=()=>{i.files[0]&&o(i.files[0])},s.onclick=()=>i.click(),r.onclick=()=>o(null),St){let a=St.photos[e];a.setAttribute("aria-label",Qe(["leftPhoto","rightPhoto","cupPhoto"][e]));let c=document.createElement("button");c.className="thumbnail",c.type="button",c.append(a),c.title=s.textContent,c.onclick=()=>s.click(),t.append(c)}t.append(s,i,r),ce("frames").append(t)}ce("frames").hidden=!St,ce("settings").showModal(),ce("viewer").hidden||(Ae.zoom&&ce("zoom").click(),document.body.classList.add("rig-open")),ce("settings").scrollTop=0}function cn(){let n=tn(Rt,an.node);if(Xi=St?.paint({title:_r(Rt.title),text:_r(n.text),command:ce("command").value,info:document.body.classList.contains("cinema")&&(vr||[...ce("matches").querySelectorAll("button")].map(e=>e.textContent).join(" / "))||(n.choices.length?An?.canPlay()===!1?Qe("remote"):Qe("ready"):Qe("end")),node:an.node,turn:an.turn,lang:Qt,boot:Qe("boot"),phosphor:Ae.phosphor,size:Ae.size,font:Ae.font,rate:{instant:0,fast:12,normal:25,slow:54}[Ae.rate]??25,page:En})||1,En>=Xi)return En=0,cn();ce("page").hidden=Xi===1||!ce("text").hidden,ce("page").textContent=Qe("more")+" "+(En+1)+"/"+Xi}function Ps(){qi.clear();let n=tn(Rt,an.node),e=An?.canPlay()!==!1;ce("reading").textContent=_r(n.text),ce("reading").lang=Qt,ce("reading").scrollTop=0,ce("name").textContent=_r(Rt.title),ce("turn").textContent=Qe("turn")+" "+String(an.turn+1).padStart(2,"0"),ce("text").textContent=_r(n.text),ce("text").lang=Qt,ce("command").disabled=ce("hint").disabled=ce("submit").disabled=!n.choices.length||!e,ce("restart").disabled=!!An?.active(),ce("command").placeholder=n.choices.length?Qe(e?"input":"remote"):Qe("end"),ce("hints").replaceChildren();for(let t of n.choices){let i=document.createElement("button");i.textContent=_r(t.words).split("|")[0],i.onclick=()=>{e&&(ce("command").value=i.textContent,Vu())},i.disabled=!e,ce("hints").append(i)}ce("seat").hidden=!An?.active(),cn()}function So(n){["clear","rain","storm"].includes(n)&&(Ae.weather=n,Yt.rain(n)),si.includes(n)&&(Ae.sky=n,Ae.day=Ds(n)),(n==="lampOff"||n==="lampOn")&&(Ae.lit=n==="lampOn"),St?.update(),St?.event(n),(!si.includes(n)||n==="dawn")&&Yt.fx(n)}function zu(n,e){vr="",Rt=n,an=e,En=0,ce("command").value="",ce("hints").hidden=!0,Ps(),So(tn(Rt,an.node).fx)}function To(n){qi.clear(),br(!1),ce("studio").hidden=n!=="edit",ce("viewer").hidden=n==="edit";for(let e of["play","edit"])ce(e).setAttribute("aria-pressed",String(e===n));kc.render(),n==="play"&&(Ae.zoom=!1,Is(),St?.update(),Ps())}function Dp(n){if(An?.active()){ti(Qe("locked"));return}!n.title[Qt]&&n.base==="zh-Hans"&&(Qt=n.base,Is(),zc()),To("play"),zu(n,{node:n.start,turn:0})}function Vu(){if(ce("command").disabled||!ce("command").value.trim())return;let n=Fs(Rt,an.node,ce("command").value);if(!n){if(qi.refresh())return;ti(Qe("unknown")),ce("command").select();return}let e={turn:an.turn,from:an.node,edge:n.id};An.active()?(An.submit(e)||ti(Qe("remote")),Ps()):zu(Rt,Os(Rt,an,e))}async function zc(){let n=new Set([Qt,ei].map(e=>e==="ja"?"MagiJP":"MagiCN"));try{await Promise.all([...n].map(e=>document.fonts.load("48px "+e)))}catch{}cn()}ce("command").addEventListener("input",()=>{vr="",cn()});var wo=new Set;ce("command").addEventListener("keydown",n=>{n.repeat||n.ctrlKey||n.altKey||n.metaKey||!n.code||wo.has(n.code)||(!n.isComposing&&n.key==="Enter"&&!ce("command").value&&St?.finish(),St?.key(n.code,!0)&&(wo.add(n.code),Yt.key(Ae.keyboard,n.code,!0)))});document.addEventListener("keyup",n=>{wo.delete(n.code)&&(St?.key(n.code,!1),Yt.key(Ae.keyboard,n.code,!1))});function Up(){for(let n of wo)St?.key(n,!1);wo.clear()}ce("command").addEventListener("blur",Up);window.addEventListener("blur",Up);var Np=nh(ce("command"),Vu),Fp=new MutationObserver(()=>{document.body.classList.contains("cinema")&&cn()});Fp.observe(ce("matches"),{childList:!0});var qi=uh({field:ce("command"),container:ce("matches"),ready:Np,paint:cn,caption:()=>Qe("suggest"),context:()=>({book:Rt,node:an.node,turn:an.turn,locale:Qt,enabled:!ce("viewer").hidden&&ce("hints").hidden&&An?.canPlay()!==!1&&!document.querySelector("dialog[open]")})});ce("submit").onclick=()=>{Np()&&Vu()};ce("restart").onclick=()=>Dp(Rt);ce("hint").onclick=()=>{qi.clear(),ce("hints").hidden=!ce("hints").hidden};ce("page").onclick=()=>{En=(En+1)%Xi,cn()};ce("play").onclick=()=>To("play");ce("edit").onclick=()=>To("edit");ce("gear").onclick=G_;ce("settings").addEventListener("close",()=>document.body.classList.remove("rig-open"));ce("connect").onclick=()=>{qi.clear(),An.render(),ce("session").showModal()};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();ce("transcript").onclick=()=>{ce("text").hidden=!ce("text").hidden,Is(),cn()};function br(n){n&&(ce("room").querySelector("canvas")?.removeAttribute("title"),ce("message").hidden=!0,ce("text").hidden=!0,ce("hints").hidden=!0,qi.clear(),ce("transcript").setAttribute("aria-pressed","false")),document.body.classList.toggle("cinema",n),ce("immersion").setAttribute("aria-pressed",String(n)),ce("immersion").textContent=Qe(n?"exitCinema":"cinema"),vr="",St&&cn(),n&&!ce("command").disabled&&ce("command").focus({preventScroll:!0})}ce("immersion").onclick=()=>br(!document.body.classList.contains("cinema"));ce("fullscreen").hidden=!document.fullscreenEnabled;ce("fullscreen").onclick=async()=>{try{await document.documentElement.requestFullscreen(),br(!0)}catch{br(!0)}};document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||br(!1)});function Hu(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),br(!1)}ce("room").addEventListener("dblclick",n=>{document.body.classList.contains("cinema")&&!n.target.style.cursor&&Hu()});var Cp=-1/0;ce("room").addEventListener("pointerup",n=>{n.pointerType==="touch"&&(document.body.classList.contains("cinema")&&n.timeStamp-Cp<330&&Hu(),Cp=n.timeStamp)});ce("zoom").onclick=()=>{Ae.zoom=!Ae.zoom,Is(),St?.update()};ce("room").onclick=()=>{!document.querySelector("dialog[open]")&&!ce("command").disabled&&ce("command").focus({preventScroll:!0})};document.addEventListener("keydown",n=>{if(!(n.isComposing||ce("viewer").hidden||document.querySelector("dialog[open]"))){if(n.key==="PageUp"||n.key==="PageDown"){Xi>1&&ce("text").hidden&&(n.preventDefault(),En=(En+(n.key==="PageUp"?Xi-1:1))%Xi,cn());return}n.key!=="Escape"||n.keyCode===229||(document.body.classList.contains("cinema")?Hu():Ae.zoom&&ce("zoom").click())}});ce("text").hidden=!0;function W_(n,e){if(n==="extension"){Yt.key("M","Dial",!0),ce("connect").click();return}if(n==="deckPlay"){So("loading");return}if(n==="power"){ce("message").hidden=!0,So("reboot");return}Ae[n]=Ju(Mi[n].choices,Ae[n],e),(n==="font"||n==="size")&&(En=0),Yt.key("M","Dial",!0),Bc(),St?.update(),cn(),document.body.classList.contains("cinema")||ti(Qe(n)+" · "+Qe(String(Ae[n])),1050)}try{St=Hf(ce("room"),Ae,W_,Qe,()=>Yt.fx("thunder"),n=>Yt.rain(n))}catch(n){console.error(n),ce("text").hidden=!1,ce("zoom").hidden=ce("transcript").hidden=ce("immersion").hidden=ce("fullscreen").hidden=!0,ti(Qe("flat"))}An=lp({container:ce("peers"),getLocale:()=>ei,getBook:()=>Rt,getState:()=>an,onCue:n=>{ce("viewer").hidden||document.hidden||(St?.event(n,!0),Yt.fx(n))},onState:zu,onStatus:n=>{ce("seat").textContent=n,Ps()}});ku=wp({container:ce("studio"),initial:Rt,getLocale:()=>ei,onStatus:ti,onPlay:Dp,onEffect:n=>{To("play"),So(n)},async onShare(n){let e=new URL(location.href);if(e.hash=new URLSearchParams({s:JSON.stringify(n)}).toString(),e.hash.length>6e4||!/^https?:$/.test(e.protocol))throw Error();await navigator.clipboard.writeText(e.href),ti(Qe("copied"))}});Is();Ps();zc();So("reboot");location.hash==="#edit"&&To("edit");Rp&&ti(Qe("invalid"));Tp();window.addEventListener("pagehide",n=>{n.persisted||(Fp.disconnect(),clearTimeout(Bu),An.leave(),kc.dispose(),St?.dispose(),Yt.dispose(),ku.destroy())});

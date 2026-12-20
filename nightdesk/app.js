var Qn={green:["#a4ffb2","#011209",5701605],amber:["#ffc46a","#160b02",16749635],paper:["#fff4d8","#100d08",16770743],cyan:["#89edff","#01101b",4898047],rose:["#ff9982","#160608",16737857]},zc=["pixel","sans","serif","mono"],Vc=[42,48,54,60,66,72,78,84],Np=["#6e4933","#a49d83","#323334","#946a42","#3e5257","#82372c"],xi={size:{center:[252,321,52],radius:31,choices:Vc},font:{center:[232,247,45],radius:17,choices:zc},phosphor:{center:[272,247,45],radius:17,choices:Object.keys(Qn)},color:{center:[252,419,34],radius:32,choices:Np},power:{center:[237,65,41],radius:19}},Xu=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t%n.length+n.length)%n.length];function qu(n,e){let t=xi[n].choices;return 2.26-4.52*Math.max(0,t.indexOf(e))/(t.length-1)}function Yu(n,e,t,i){let s=null,r="",o=-1/0,a=x=>e(x.clientX,x.clientY);function c(x){r!==x&&(r=x,n.style.cursor=x?x==="power"||x==="color"?"pointer":"grab":"",x&&!document.body.classList.contains("cinema")?n.title=i(x):n.removeAttribute("title"))}function l(x){if(s||!x.isPrimary||x.button!==0)return;let g=a(x);g&&(s={id:x.pointerId,x:x.clientX,y:x.clientY,key:x.shiftKey&&g==="phosphor"?"color":g,moved:!1},x.preventDefault(),n.setPointerCapture(x.pointerId),n.style.cursor="grabbing")}function u(x){if(!s){x.pointerType!=="touch"&&c(a(x));return}if(x.pointerId!==s.id)return;let g=x.clientX-s.x-(x.clientY-s.y);Math.abs(g)<14||(s.moved=!0,s.x=x.clientX,s.y=x.clientY,s.key!=="power"&&t(s.key,Math.sign(g)))}function h(x){if(!s||x.pointerId!==s.id)return;let g=s;s=null,n.style.cursor="",r="",!g.moved&&x.type==="pointerup"&&t(g.key,x.shiftKey?-1:1)}function d(x){let g=a(x),p=x.deltaY||x.deltaX;!g||g==="power"||!p||x.ctrlKey||(x.preventDefault(),!(x.timeStamp-o<85)&&(o=x.timeStamp,t(x.shiftKey&&g==="phosphor"?"color":g,-Math.sign(p))))}let f=new AbortController,m=(x,g)=>n.addEventListener(x,g,{signal:f.signal,passive:!1});return m("pointerdown",l),m("pointermove",u),m("pointerup",h),m("pointercancel",h),m("lostpointercapture",h),m("pointerleave",()=>{s||c("")}),m("wheel",d),()=>f.abort()}var wo={night:[7511763,5421783,.12,.48,7430236,0],blueHour:[6524415,8633087,.64,2.4,5395856,.36],dawn:[16770753,16763779,.82,3.8,9528403,1.37],noon:[14937599,15597311,1.17,4.5,10918019,1.65],sunset:[16746574,16742710,.44,3.45,9458529,1.74],emerald:[2293657,1638278,.51,3.1,2512976,.97],violet:[11750399,13119231,.55,2.87,10047400,.92],red:[16721713,16718101,.55,3.05,8727876,1.12]},Xi=Object.keys(wo),To=n=>n==="noon"||n==="dawn",Zu=n=>Object.hasOwn(wo,n)?wo[n]:wo.night;var Hc={soft:[22,24,5,12,22,12,23],classic:[51,70,12,59,61,40,44],worn:[79,92,76,80,74,87,86]},Is=["scan","curve","sync","fringe","bloom","grain","shade"],Ju=n=>Object.fromEntries(Is.map((e,t)=>[e,Hc[n][t]])),$u={editorCRT:!0,tubeCRT:!0,...Ju("classic")},vr=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;function Eo(n,e){return Object.fromEntries(Is.map(t=>[t,n[e]?vr(n[t])/100:0]))}function Fp(n,e,t,i,s,r){let o=Math.max(Math.abs(n),Math.abs(e)),a=Math.min(1,Math.min(s,r)/650),c=Math.floor((e+1)*Math.min(460,r*.42)),l=Math.sin(c*13.85+.9)*.54+Math.sin(c*.085)*.63+Math.sin(e*12)*.85;return[t*n*(e*e+.15*n*n)*Math.min(10,s*.013)+l*i*(1.55+o*.6)*a,t*e*(n*n+.15*e*e)*Math.min(11,r*.014)]}function Op(n,e,t,i){let s=document.createElement("canvas");s.width=208,s.height=i?Math.min(880,Math.max(192,Math.round(e))):164;let r=s.getContext("2d"),o=r.createImageData(s.width,s.height);for(let a=0,c=0;a<s.height;a++){let l=a*2/(s.height-1)-1;for(let u=0;u<s.width;u++,c+=4){let[h,d]=Fp(u*2/(s.width-1)-1,l,t,i,n,e);o.data[c]=128+h*8,o.data[c+1]=128+d*8,o.data[c+3]=255}}return r.putImageData(o,0,0),s.toDataURL()}function Bp(){let n=document.createElement("canvas");n.width=n.height=160;let e=n.getContext("2d"),t=e.createImageData(160,160),i=341;for(let s=0;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]=t.data[s+1]=t.data[s+2]=i>>>24,t.data[s+3]=255;return e.putImageData(t,0,0),n.toDataURL()}function Ku(n,e,t,i){let s=v=>document.getElementById(v),r=s("tube-shell"),o=s("tube-ui"),a=s("optics"),c=(v,_)=>o.style.setProperty("--tube-"+v,_),l=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,h=0,d="",f;function m(){h=0;let v=o.clientWidth,_=o.clientHeight,{curve:C,sync:E}=Eo(n,"editorCRT");if(!v||!_||!u||!(C||E)){o.style.removeProperty("filter");return}let I=[v,_,C,E].join("/");d!==I&&(d=I,s("tube-map").setAttribute("href",Op(v,_,C,E))),o.style.filter='url("#tube-lens")'}function x(){h||(h=requestAnimationFrame(m))}function g(){let v=Eo(n,"editorCRT");if(u=!s("studio").hidden&&Object.values(v).some(Boolean),r.classList.toggle("tube-on",u),s("crt").setAttribute("aria-pressed",String(s("studio").hidden?n.tubeCRT&&Is.some(C=>vr(n[C])>0):u)),s("crt").title=i("optics"),!u){o.style.removeProperty("filter");return}f||(f=Bp());let _=document.documentElement.dataset.theme==="paper";c("grain-map",'url("'+f+'")'),c("fringe",v.fringe*1.95+"px"),c("red","rgba(255,66,21,"+v.fringe*.97+")"),c("blue","rgba(0,204,255,"+v.fringe*.97+")"),c("glow",v.bloom*10+"px"),c("beam","color-mix(in srgb, currentColor "+(_?17:63)*v.bloom+"%, transparent)"),c("grain",v.grain*(_?.083:.102)),c("scan",v.scan*(_?.26:.42)),c("shade",v.shade*(_?.65:1)),c("curve",v.curve),c("edge",Math.round(v.curve*32)+"px"),c("roll",l.matches||n.steady?0:v.sync*.085),o.classList.toggle("tube-still",l.matches||n.steady||!v.sync),x()}function p(){let v=s("optics-controls");v.replaceChildren();let _=(b,R,N)=>{let F=document.createElement(R);return b.append(F),N&&(F.textContent=N),F};function C(){e(),g(),t(),S()}let E=_(v,"div");E.className="tube-targets";for(let b of["editorCRT","tubeCRT"]){let R=_(E,"label",i(b)),N=_(R,"input");N.type="checkbox",N.id="opt-"+b,N.onchange=()=>{n[b]=N.checked,C()}}let I=_(v,"div");I.className="tube-bank";for(let b of["bypass",...Object.keys(Hc)]){let R=_(I,"button",i(b));R.dataset.profile=b,R.onclick=()=>{b==="bypass"?n.editorCRT=n.tubeCRT=!1:(Object.assign(n,Ju(b)),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0),C()}}for(let b of Is){let R=_(v,"label",i(b));R.className="tube-slider";let N=_(R,"input");N.type="range",N.min=0,N.max=100,N.id="opt-"+b,N.setAttribute("aria-label",i(b));let F=_(R,"output");F.id="value-"+b,F.setAttribute("for",N.id),N.oninput=()=>{n[b]=vr(N.valueAsNumber),n[s("studio").hidden?"tubeCRT":"editorCRT"]=!0,C()}}let P=_(v,"p",i("opticsNote"));P.className="tube-tip";function S(){let b=!n.editorCRT&&!n.tubeCRT;for(let R of["editorCRT","tubeCRT"])s("opt-"+R).checked=n[R];for(let R of I.children){let N=R.dataset.profile,F=N==="bypass"?b:n[s("studio").hidden?"tubeCRT":"editorCRT"]&&Is.every((q,J)=>n[q]===Hc[N][J]);R.setAttribute("aria-pressed",String(F))}for(let R of Is)s("opt-"+R).value=vr(n[R]),s("value-"+R).textContent=vr(n[R])+"%"}S(),a.showModal()}let y=new ResizeObserver(()=>{u&&x()});return y.observe(o),l.addEventListener("change",g),{open:p,render:g,dispose(){y.disconnect(),l.removeEventListener("change",g),h&&cancelAnimationFrame(h)}}}var Tn={"zh-Hans":"简体中文",ja:"日本語",en:"English"},qi=["quiet","knock","signal","phone","lamp","dawn","blackout","lampOff","lampOn","reboot","loading",...Xi.filter(n=>n!=="dawn")],Ao=n=>/^zh(?:-|$)/i.test(n)?"zh-Hans":/^ja(?:-|$)/i.test(n)?"ja":"en",Co=(n,e,t="zh-Hans")=>n?.[e]||n?.[t]||n?.en||Object.values(n||{}).find(Boolean)||"",_i=n=>n.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)).replace(/[\s。．、.!！?？“”「」]+/gu,""),Kt=(n,e)=>n.nodes.find(t=>t.id===e);function yi(n){let e=(a,c)=>{if(!a)throw new Error(c)},t=(a,c)=>typeof a=="string"&&a.length<=c&&!!a.trim(),i=a=>t(a,40)&&/^[a-z][a-z0-9_-]*$/i.test(a),s=(a,c)=>{e(a&&typeof a=="object"&&!Array.isArray(a)&&Object.hasOwn(a,n.base)&&Object.keys(a).length<=24,"text");for(let[l,u]of Object.entries(a))e(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(l)&&t(u,c),"text")};e(n?.version===1&&typeof n.base=="string"&&Array.isArray(n.nodes)&&n.nodes.length>0&&n.nodes.length<=500,"format"),s(n.title,96);let r=new Set;for(let a of n.nodes)e(i(a?.id)&&!r.has(a.id),"id"),r.add(a.id);e(r.has(n.start),"start");for(let a of n.nodes){s(a.text,1200),e(Array.isArray(a.choices)&&a.choices.length<=24,"choices"),e(qi.includes(a.fx),"fx");let c=new Map,l=new Set;for(let u of a.choices){e(i(u?.id)&&!l.has(u.id)&&r.has(u.to),"link"),l.add(u.id),s(u.words,256);for(let h of Object.values(u.words))for(let d of h.split("|")){let f=_i(d);e(f&&(!c.has(f)||c.get(f)===u.id),"ambiguous"),c.set(f,u.id)}}}let o=new Set([n.start]);for(let a of o)for(let c of Kt(n,a).choices)o.add(c.to);return e(o.size===r.size,"unreachable"),n}function Ps(n,e,t){let i=_i(t);return Kt(n,e)?.choices.find(s=>Object.values(s.words).some(r=>r.split("|").some(o=>_i(o)===i)))}function Ls(n,e,t){if(!t||t.turn!==e.turn||t.from!==e.node)return null;let i=Kt(n,t.from)?.choices.find(s=>s.id===t.edge);return i?{node:i.to,turn:e.turn+1}:null}function ju(n,e){let t=!1,i=-1/0;return n.addEventListener("compositionstart",()=>{t=!0}),n.addEventListener("compositionend",()=>{t=!1,i=performance.now()}),n.addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||s.keyCode===229||t||(s.preventDefault(),!s.repeat&&performance.now()-i>75&&e())}),()=>!t&&performance.now()-i>75}var th=n=>new Map(n.flatMap(e=>{let t=e.split("|").map(_i);return t.map(i=>[i,t[0]])})),Wc=th(["查看|看|看看|看一看|瞧|瞧瞧|瞅瞅|察看|观察|检查|检视|细看|查验|调查|查","打开|开启|开|开开","关闭|关|关上|关掉","拆|拆开","读|阅读|读读|念|翻阅","拿起|拿|拾起|捡起|拾取|捡","取出|拿出","放下","放回","敲|敲击|敲敲|叩|叩击|敲响","接听|接|接起|接通|接起来","等待|等|等等|等候","回答|答复|回应|回复","说出|说|报上|报出|告诉","给|递给|交给","递|交出|递出","保持","进入|走进|进","离开|走出|退出","去|前往|走向","走|移动","转身|回头","推|推开","拉|拉开","按|按下","点亮|点燃","听|听听|倾听","搜查|搜索|搜寻","使用|用","寻找|找|找找","放弃","返回|回去","坐下","站起|站起来","躲|躲进","触摸|摸|触碰","向左|往左","向右|往右","向前|往前","丢弃|扔掉|丢掉"]),nh=[...Wc.keys()].sort((n,e)=>e.length-n.length).join("|"),kp=new RegExp("^("+nh+")(.*)$"),zp=new RegExp("^(?:把|将)?(.+?)("+nh+")$"),Gc=n=>n.replace(/^(?:这|那)(?:[封个扇本把张台盏只件支枚串])?/,"").replace(/^(?:我的|上面的|个)/,""),Qu=th(["拆信|拆信封|拆信件|拆信看看|拆信封看看|打开信看看|打开信封看看","读信|查看信|查看信件|读信件|读信封|读信的内容|查看信的内容","查看邮戳|查看信上的邮戳|查看信封上的邮戳|查看邮章","敲桌子|敲桌|敲桌面|敲桌板","回应|回敲|敲回去","接听|接听电话|接听电话筒|接听来电|拿起电话|拿起电话筒|拿起听筒|接听起来","等待|等一等|等一会|等一会儿|等会儿|等会|等片刻|等着","等待到天亮|等待天亮|等待到早上|等待到明天早上","递信|给他信|给他信封|把信给他|把信递给他|把信交给他|递信封|交信|交出信封","沉默|保持沉默|保持安静|安静|闭嘴|闭口|一言不发|一声不吭","说出名字|说出姓名|说出自己的名字|说出他我的名字|说出对方我的名字|自报姓名|报名字|报姓名","手紙を開ける|手紙を開く|手紙をあける|手紙開ける|てがみをあける|手紙を開けて|手紙を開けます","読む|手紙を読む|手紙をよむ|てがみをよむ","消印を見る|消印をみる|消印を確認する|消印を調べる","電話に出る|電話をとる|電話を取る|電話にでる|電話に出て|電話に出ます","黙る|黙っている|黙っておく","名乗る|名前を言う|名前を教える","answer phone|take call|answer call|pick up phone","inspect stamp|check stamp|examine stamp|look at stamp","check postmark|inspect postmark|look at postmark|examine postmark","stay silent|keep quiet|stay quiet|remain silent","give name|say my name|tell my name","open envelope|open up envelope","open letter|open up letter"]),ih=new Map(Object.entries({柴信:"拆信",拆心:"拆信",拆新:"拆信",拆芯:"拆信",信风:"信封",信峰:"信封",邮搓:"邮戳",邮错:"邮戳",邮撮:"邮戳",邮绰:"邮戳",油戳:"邮戳",游戳:"邮戳",电化:"电话",电画:"电话",点话:"电话",电花:"电话",沉墨:"沉默",陈默:"沉默",沉寞:"沉默",名子:"名字",桌字:"桌子",开们:"开门",关们:"关门",开登:"开灯",关登:"关灯"})),Vp=new RegExp([...ih.keys()].sort((n,e)=>e.length-n.length).join("|")),sh=/口令|密码|暗号|谜底|谜题|谜语|答案|暗証|合言葉|パスワード|ぱすわーど|謎解き|正解|\b(?:pin|passcode|password|code|riddle|puzzle|solution)\b/i,Hp=/[\p{N}零〇一二两三四五六七八九十百千万]|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|twice)\b/u,Gp=/不|没|勿|别|禁止|拒绝|然后|接着|之后|还是|或者|并且|再|ない|ません|せず|そして|または|\b(?:not|never|no|dont|without|and|then|or|but)\b/u,Wp=/^(?:answer|ask|call|check|climb|close|deliver|enter|examine|follow|get|give|go|grab|hand|hide|ignore|inspect|keep|knock|leave|light|listen|lock|look|move|open|pick|press|pull|push|read|return|run|say|search|silence|speak|stay|stop|switch|take|tell|turn|unlock|use|wait|walk|write)\b/,Xp=/(?:見る|みる|調べる|開ける|あける|切る|する|聞く|たたく|渡す|わたす|まつ|待つ|でる|取る|だまる|なのる|行く|入る|閉める|出る)$/;function eh(n){let e=n.normalize("NFKC").toLowerCase().trim().replace(/[.!?。！？]+$/u,"").trim();if(!e||e.length>48||sh.test(e)||!/^[\p{L}\p{M} 　]+$/u.test(e))return;e=e.replace(/^(?:please |i want to |could you |can you )/,"").replace(/\b(?:the|an|a) /g,"").replace(/^(?:请|麻烦)?(?:帮我|我想要|我想|我要|让我|我)?(?:先|试着)?/,"").replace(/^等一会/,"等会").replace(/(?:一下子|一下|一看|一等)/,"").replace(/(?:吧|呀|啊|啦|呢|了)$/,"");let t=_i(e);if(!t)return;if(/^(?:不接|不接听)(?:电话|来电)?$/.test(t))return{key:t,intent:"不接",negative:!0};if(/^(?:不说话|不出声|一言不发|一声不吭)$/.test(t))return{key:t,intent:"沉默",negative:!0};if(Hp.test(e)||Gp.test(e))return;let i=t.replace(Vp,l=>ih.get(l)),s=i.replace(/^(?:把|将)(.+)$/,(l,u)=>"把"+Gc(u)).replace(/(拆开|打开)看看$/,"$1"),r=s,o=kp.exec(s),a=!o&&zp.exec(s);o&&(r=Wc.get(o[1])+Gc(o[2].replace(/^下(?=.)/,""))),a&&(r=Wc.get(a[2])+Gc(a[1]));let c=Qu.get(r)||Qu.get(s)||(o||a||Wp.test(e)||Xp.test(i)?r:null);return{key:t,intent:c,typo:i!==t}}function qp(n,e){if(n===e||Math.min(n.length,e.length)<4||Math.abs(n.length-e.length)>1)return!1;if(n.length===e.length&&/^[ぁ-ゖ]+$/.test(n+e)){let i=s=>s.normalize("NFD").replace(/[\u3099\u309a]/g,"");return i(n)===i(e)&&[...n].filter((s,r)=>e[r]!==s).length===1}if(!/^[a-z]+$/.test(n+e))return!1;n.length>e.length&&([n,e]=[e,n]);let t=0;for(;t<n.length&&n[t]===e[t];)t++;return n.length!==e.length?n.slice(t)===e.slice(t+1):n[t]===e[t+1]&&n[t+1]===e[t]&&n.slice(t+2)===e.slice(t+2)}function Yp(n,e){if(n.key.length>1&&n.intent===e.intent)return n.typo?"near":"alias";if(!(n.negative||e.negative||n.typo)){if(e.key.startsWith(n.key)){let t=/^[a-z]+$/.test(n.key),i=t?3:/^[拆读敲接等看]$/.test(n.key)?1:2;if(n.key.length>=i&&e.key.length-n.key.length<=(t?10:4))return"prefix"}if(qp(n.key,e.key))return"near"}}function rh(n,e,t,i){if(typeof t!="string"||t.length>256)return[];let s=Kt(n,e);if(!s?.choices.length||Object.values(s.text||{}).some(a=>sh.test(a)))return[];let r=eh(t);if(!r||Ps(n,e,t))return[];let o=[];for(let a of s.choices){let c=Object.hasOwn(a.words,i)?i:i?Ao(i):n.base,l,u;for(let[h,d]of Object.entries(a.words))for(let f of d.split("|")){let m=f.trim(),x=eh(m);if(!x?.intent||x.typo||m.length>(/^[a-z ]+$/i.test(m)?24:10))continue;h===c&&(!u||r.negative&&x.negative&&r.intent===x.intent)&&(u=m);let g=Yp(r,x);if(!g)continue;let p=g==="alias"?3:g==="near"?2:r.key.length/x.key.length;(!l||p>l.score)&&(l={score:p,edge:a.id,word:m,reason:g})}l&&o.push({...l,word:u||l.word})}return o.sort((a,c)=>c.score-a.score),o.slice(0,3).filter(a=>a.reason===o[0].reason).map(({edge:a,word:c,reason:l})=>({edge:a,word:c,reason:l}))}function oh({field:n,container:e,context:t,ready:i,paint:s,caption:r}){let o=[],a,c;function l(){clearTimeout(c),o=[],a=null,e.hidden=!0,e.replaceChildren()}function u(){if(!a||n.disabled||!i()||n.value!==a.query)return!1;let{book:f,node:m,turn:x,locale:g,enabled:p}=t();return p&&f===a.book&&x===a.turn&&m===a.node&&g===a.locale}function h(f){if(!u())return l(),!1;let m=o[f];return!m||Ps(a.book,a.node,m.word)?.id!==m.edge?!1:(n.value=m.word,l(),s(),n.focus({preventScroll:!0}),!0)}function d(){if(l(),n.disabled||!n.value||!i())return!1;let f=t();if(!f.enabled||(o=rh(f.book,f.node,n.value,f.locale),!o.length))return!1;a={...f,query:n.value};let m=e.ownerDocument.createElement("span");return m.textContent=r(),e.append(m),o.forEach(({word:x},g)=>{let p=e.ownerDocument.createElement("button");p.type="button",p.textContent=x,p.lang=f.locale,p.onclick=()=>h(g),e.append(p)}),e.hidden=!1,!0}return n.addEventListener("keydown",f=>{if(!(f.isComposing||f.keyCode===229||!i())){if(f.key==="Escape"){l();return}f.key!=="Tab"||f.shiftKey||f.ctrlKey||f.altKey||f.metaKey||f.repeat||n.selectionStart!==n.value.length||n.selectionEnd!==n.value.length||o.length===1&&h(0)&&f.preventDefault()}}),n.addEventListener("compositionstart",l),n.addEventListener("compositionend",()=>{l(),c=setTimeout(d,100)}),n.addEventListener("input",()=>{l(),i()?d():c=setTimeout(d,100)}),{refresh:d,clear:l}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Uh=0,Rl=1,Nh=2;var Il=1,Ta=2,Hn=3,oi=0,Ut=1,Gn=2,hi=0,Qi=1,Pl=2,Ll=3,Dl=4,Fh=5,Ci=100,Oh=101,Bh=102,kh=103,zh=104,Vh=200,Hh=201,Gh=202,Wh=203,jo=204,Qo=205,Xh=206,qh=207,Yh=208,Zh=209,Jh=210,$h=211,Kh=212,jh=213,Qh=214,Ea=0,Aa=1,Ca=2,es=3,Ra=4,Ia=5,Pa=6,La=7,Da=0,ed=1,td=2,di=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,cd=7;var Ul=300,ds=301,fs=302,Ua=303,Na=304,ao=306,ts=1e3,Ai=1001,ea=1002,Qt=1003,ld=1004;var co=1005;var Dt=1006,Fa=1007;var Wn=1008;var pn=1009,Nl=1010,Fl=1011,rr=1012,Oa=1013,Di=1014,Ln=1015,Ui=1016,Ba=1017,ka=1018,or=1020,Ol=35902,Bl=35899,kl=1021,zl=1022,vn=1023,Zs=1026,ar=1027,za=1028,Va=1029,Vl=1030,Ha=1031;var Ga=1033,lo=33776,uo=33777,ho=33778,fo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37808,ja=37809,Qa=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,uc=37821,hc=36492,dc=36494,fc=36495,pc=36283,mc=36284,gc=36285,xc=36286;var Dr=2300,ta=2301,Ko=2302,xl=2400,_l=2401,yl=2402;var ud=3200,hd=3201;var _c=0,dd=1,Dn="",Lt="srgb",ns="srgb-linear",Ur="linear",ct="srgb";var Ki=7680;var vl=519,fd=512,pd=513,md=514,Hl=515,gd=516,xd=517,_d=518,yd=519,Ml=35044,Gl=35048;var Wl="300 es",Rn=2e3,Nr=2001;var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,Rr=Math.PI/180,is=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Xl(n,e){return(n%e+e)%e}function Zp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Jp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ir(n,e,t){return(1-t)*n+t*e}function $p(n,e,t,i){return Ir(n,e,1-Math.exp(-t*i))}function Kp(n,e=1){return e-Math.abs(Xl(n,e*2)-e)}function jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function em(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tm(n,e){return n+Math.random()*(e-n)}function nm(n){return n*(.5-Math.random())}function im(n){n!==void 0&&(ah=n);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sm(n){return n*Rr}function rm(n){return n*is}function om(n){return(n&n-1)===0&&n!==0}function am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yc={DEG2RAD:Rr,RAD2DEG:is,generateUUID:ps,clamp:$e,euclideanModulo:Xl,mapLinear:Zp,inverseLerp:Jp,lerp:Ir,damp:$p,pingpong:Kp,smoothstep:jp,smootherstep:Qp,randInt:em,randFloat:tm,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:om,ceilPowerOfTwo:am,floorPowerOfTwo:cm,setQuaternionFromProperEuler:lm,normalize:Gt,denormalize:qs},fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==m){let g=1-a,p=c*d+l*f+u*m+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,p*y);g=Math.sin(g*E)/C,a=Math.sin(a*E)/C}let _=a*y;if(c=c*g+d*_,l=l*g+f*_,u=u*g+m*_,h=h*g+x*_,g===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new L,ch=new yn,Ze=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],C=s[2],E=s[5],I=s[8];return r[0]=o*x+a*y+c*C,r[3]=o*g+a*v+c*E,r[6]=o*p+a*_+c*I,r[1]=l*x+u*y+h*C,r[4]=l*g+u*v+h*E,r[7]=l*p+u*_+h*I,r[2]=d*x+f*y+m*C,r[5]=d*g+f*v+m*E,r[8]=d*p+f*_+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new Ze;function ql(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Fr("canvas");return n.style.display="block",n}var lh={};function Js(n){n in lh||(lh[n]=!0,console.warn(n))}function Md(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var uh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var it=um();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=Fr("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?na.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dm=0,Zc=new L,Wt=class n extends ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Dt,o=Wn,a=vn,c=pn,l=n.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ps(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ul;Wt.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,C=(p+1)/2,E=(u+d)/4,I=(h+x)/4,P=(m+g)/4;return v>_&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=I/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=I/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Wt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ia{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Or=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Io.subVectors(this.max,Mr),Us.subVectors(e.a,Mr),Ns.subVectors(e.b,Mr),Fs.subVectors(e.c,Mr),vi.subVectors(Ns,Us),Mi.subVectors(Fs,Ns),Yi.subVectors(Us,Fs);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Yi.z,Yi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Yi.z,0,-Yi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Yi.y,Yi.x,0];return!Jc(t,Us,Ns,Fs,Io)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,Us,Ns,Fs,Io))?!1:(Po.crossVectors(vi,Mi),t=[Po.x,Po.y,Po.z],Jc(t,Us,Ns,Fs,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,Ro=new zn,Us=new L,Ns=new L,Fs=new L,vi=new L,Mi=new L,Yi=new L,Mr=new L,Io=new L,Po=new L,Zi=new L;function Jc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var fm=new zn,br=new L,$c=new L,Ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add($c)),this.expandByPoint(br.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new L,Kc=new L,Lo=new L,bi=new L,jc=new L,Do=new L,Qc=new L,ra=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=bi.dot(this.direction),c=-bi.dot(Lo),l=bi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kc).addScaledVector(Lo,d),f}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){jc.subVectors(t,e),Do.subVectors(i,e),Qc.crossVectors(jc,Do);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,e);let c=a*this.direction.dot(Do.crossVectors(bi,Do));if(c<0)return null;let l=a*this.direction.dot(jc.cross(bi));if(l<0||c+l>o)return null;let u=-a*bi.dot(Qc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,i){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Si.crossVectors(i,ln),Si.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Si.crossVectors(i,ln)),Si.normalize(),Uo.crossVectors(ln,Si),s[0]=Si.x,s[4]=Uo.x,s[8]=ln.x,s[1]=Si.y,s[5]=Uo.y,s[9]=ln.y,s[2]=Si.z,s[6]=Uo.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],_=i[11],C=i[15],E=s[0],I=s[4],P=s[8],S=s[12],b=s[1],R=s[5],N=s[9],F=s[13],q=s[2],J=s[6],Y=s[10],se=s[14],W=s[3],G=s[7],re=s[11],oe=s[15];return r[0]=o*E+a*b+c*q+l*W,r[4]=o*I+a*R+c*J+l*G,r[8]=o*P+a*N+c*Y+l*re,r[12]=o*S+a*F+c*se+l*oe,r[1]=u*E+h*b+d*q+f*W,r[5]=u*I+h*R+d*J+f*G,r[9]=u*P+h*N+d*Y+f*re,r[13]=u*S+h*F+d*se+f*oe,r[2]=m*E+x*b+g*q+p*W,r[6]=m*I+x*R+g*J+p*G,r[10]=m*P+x*N+g*Y+p*re,r[14]=m*S+x*F+g*se+p*oe,r[3]=y*E+v*b+_*q+C*W,r[7]=y*I+v*R+_*J+C*G,r[11]=y*P+v*N+_*Y+C*re,r[15]=y*S+v*F+_*se+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*f-i*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+i*o*f+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*l-x*d*l+x*c*f-a*g*f-h*c*p+a*d*p,v=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,_=u*x*l-m*h*l+m*a*f-o*x*f-u*a*p+o*h*p,C=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,E=t*y+i*v+s*_+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=y*I,e[1]=(x*d*r-h*g*r-x*s*f+i*g*f+h*s*p-i*d*p)*I,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*I,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*f-i*c*f)*I,e[4]=v*I,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*I,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*I,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*I,e[8]=_*I,e[9]=(m*h*r-u*x*r-m*i*f+t*x*f+u*i*p-t*h*p)*I,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*f-t*a*f)*I,e[12]=C*I,e[13]=(u*x*s-m*h*s+m*i*d-t*x*d-u*i*g+t*h*g)*I,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*I,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=c*l,v=c*u,_=c*h,C=i.x,E=i.y,I=i.z;return s[0]=(1-(x+p))*C,s[1]=(f+_)*C,s[2]=(m-v)*C,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*I,s[9]=(g-y)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,u=1/o,h=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Rn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Rn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Nr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Rn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Rn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Nr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new L,An=new tt,pm=new L(0,0,0),mm=new L(1,1,1),Si=new L,Uo=new L,ln=new L,dh=new tt,fh=new yn,en=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,ph=new L,Bs=new yn,ni=new tt,No=new L,Sr=new L,xm=new L,_m=new yn,mh=new L(1,0,0),gh=new L(0,1,0),xh=new L(0,0,1),_h={type:"added"},ym={type:"removed"},ks={type:"childadded",child:null},el={type:"childremoved",child:null},bt=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new en,i=new yn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?No.copy(e):No.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Sr,No,this.up):ni.lookAt(No,Sr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(ni),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new L,ii=new L,tl=new L,si=new L,zs=new L,Vs=new L,yh=new L,nl=new L,il=new L,sl=new L,rl=new at,ol=new at,al=new at,Ei=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),ii.subVectors(i,t),tl.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(ii),c=Cn.dot(tl),l=ii.dot(ii),u=ii.dot(tl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,i),al.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),ii.subVectors(e,t),Cn.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,i),Vs.subVectors(r,i),nl.subVectors(e,i);let c=zs.dot(nl),l=Vs.dot(nl);if(c<=0&&l<=0)return t.copy(i);il.subVectors(e,s);let u=zs.dot(il),h=Vs.dot(il);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(zs,o);sl.subVectors(e,r);let f=zs.dot(sl),m=Vs.dot(sl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Vs,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return yh.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(yh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(zs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Xl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=cl(o,r,e+1/3),this.g=cl(o,r,e),this.b=cl(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return it.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);let i=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Lt){it.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,s=Bt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Fo);let i=Ir(wi.h,Fo.h,t),s=Ir(wi.s,Fo.s,t),r=Ir(wi.l,Fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Ge;Ge.NAMES=bd;var vm=0,ci=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Qo,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jo&&(i.blendSrc=this.blendSrc),this.blendDst!==Qo&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kr=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new L,Oo=new fe,Mm=0,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ml,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ml&&(e.usage=this.usage),e}};var zr=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vr=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},bm=0,_n=new tt,ll=new bt,Hs=new L,un=new zn,wr=new zn,Ct=new L,St=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ql(e)?Vr:zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(un.min,wr.min),un.expandByPoint(Ct),Ct.addVectors(un.max,wr.max),un.expandByPoint(Ct)):(un.expandByPoint(wr.min),un.expandByPoint(wr.max))}un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ct.fromBufferAttribute(a,l),c&&(Hs.fromBufferAttribute(e,l),Ct.add(Hs)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let l=new L,u=new L,h=new L,d=new fe,f=new fe,m=new fe,x=new L,g=new L;function p(P,S,b){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),a[P].add(x),a[S].add(x),a[b].add(x),c[P].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){let b=y[P],R=b.start,N=b.count;for(let F=R,q=R+N;F<q;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new L,_=new L,C=new L,E=new L;function I(P){C.fromBufferAttribute(s,P),E.copy(C);let S=a[P];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(E,S);let R=_.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,S=y.length;P<S;++P){let b=y[P],R=b.start,N=b.count;for(let F=R,q=R+N;F<q;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new It(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new tt,Ji=new ra,Bo=new Ri,Mh=new L,ko=new L,zo=new L,Vo=new L,ul=new L,Ho=new L,bh=new L,Go=new L,et=class extends bt{constructor(e=new St,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(ul.fromBufferAttribute(h,e),o?Ho.addScaledVector(ul,u):Ho.addScaledVector(ul.sub(t),u))}t.add(Ho)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Bo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Bo,Mh)===null||Ji.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(vh),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){let E=a.getX(_),I=a.getX(_+1),P=a.getX(_+2);s=Wo(this,p,e,i,l,u,h,E,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Wo(this,o,e,i,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){let E=_,I=_+1,P=_+2;s=Wo(this,p,e,i,l,u,h,E,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Wo(this,o,e,i,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Sm(n,e,t,i,s,r,o,a){let c;if(e.side===Ut?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===oi,a),c===null)return null;Go.copy(a),Go.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:n}}function Wo(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ko),n.getVertexPosition(c,zo),n.getVertexPosition(l,Vo);let u=Sm(n,e,t,i,ko,zo,Vo,bh);if(u){let h=new L;Ei.getBarycoord(bh,ko,zo,Vo,h),s&&(u.uv=Ei.getInterpolatedAttribute(s,a,c,l,h,new fe)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,a,c,l,h,new fe)),o&&(u.normal=Ei.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Ei.getNormal(ko,zo,Vo,d.normal),u.face=d,u.barycoord=h}return u}var Pt=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function m(x,g,p,y,v,_,C,E,I,P,S){let b=_/I,R=C/P,N=_/2,F=C/2,q=E/2,J=I+1,Y=P+1,se=0,W=0,G=new L;for(let re=0;re<Y;re++){let oe=re*R-F;for(let Te=0;Te<J;Te++){let Fe=Te*b-N;G[x]=Fe*y,G[g]=oe*v,G[p]=q,l.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[p]=E>0?1:-1,u.push(G.x,G.y,G.z),h.push(Te/I),h.push(1-re/P),se+=1}}for(let re=0;re<P;re++)for(let oe=0;oe<I;oe++){let Te=d+oe+J*re,Fe=d+oe+J*(re+1),X=d+(oe+1)+J*(re+1),ue=d+(oe+1)+J*re;c.push(Te,Fe,ue),c.push(Fe,X,ue),W+=6}a.addGroup(f,W,S),f+=W,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=ms(n[t]);for(let s in i)e[s]=i[s]}return e}function wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Sd={clone:ms,merge:kt},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Hr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,Sh=new fe,wh=new fe,Rt=class extends Hr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,wh),t.subVectors(wh,Sh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Ws=1,oa=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new Rt(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new Rt(Gs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new Rt(Gs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Gr=class extends Wt{constructor(e=[],t=ds,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:hi});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Dt),new oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ss=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ii=class extends Wt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Qt,u=Qt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends It{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new tt,Th=new tt,Xo=[],Eh=new zn,Cm=new tt,Tr=new et,Er=new Ri,Wr=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),Eh.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),Er.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Th.multiplyMatrices(i,Xs),Tr.matrixWorld=Th,Tr.raycast(e,Xo);for(let o=0,a=Xo.length;o<a;o++){let c=Xo[o];c.instanceId=r,c.object=this,t.push(c)}Xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,za,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new L,Rm=new L,Im=new Ze,kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hl.subVectors(i,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Im.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Ri,Pm=new fe(.5,.5),qo=new L,Qs=class{constructor(e=new kn,t=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],_=r[14],C=r[15];if(s[0].setComponents(l-o,f-u,p-m,C-y).normalize(),s[1].setComponents(l+o,f+u,p+m,C+y).normalize(),s[2].setComponents(l+a,f+h,p+x,C+v).normalize(),s[3].setComponents(l-a,f-h,p-x,C-v).normalize(),i)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,C-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,C-_).normalize(),t===Rn)s[5].setComponents(l+c,f+d,p+g,C+_).normalize();else if(t===Nr)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Pm.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends Wt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rs=class extends Wt{constructor(e,t,i=Di,s,r,o,a=Qt,c=Qt,l,u=Zs,h=1){if(u!==Zs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new fe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},er=class extends dn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends er{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Yo=new L,dl=new Zl,fl=new Zl,pl=new Zl,Vn=class extends dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),l=Yo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),dl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),fl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),pl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),fl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),pl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(dl.calc(c),fl.calc(c),pl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ah(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Lm(n,e){let t=1-n;return t*t*e}function Dm(n,e){return 2*(1-n)*n*e}function Um(n,e){return n*n*e}function Pr(n,e,t,i){return Lm(n,e)+Dm(n,t)+Um(n,i)}function Nm(n,e){let t=1-n;return t*t*t*e}function Fm(n,e){let t=1-n;return 3*t*t*n*e}function Om(n,e){return 3*(1-n)*n*n*e}function Bm(n,e){return n*n*n*e}function Lr(n,e,t,i,s){return Nm(n,e)+Fm(n,t)+Om(n,i)+Bm(n,s)}var qr=class extends dn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Lr(e,s.x,r.x,o.x,a.x),Lr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends dn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Lr(e,s.x,r.x,o.x,a.x),Lr(e,s.y,r.y,o.y,a.y),Lr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends dn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends dn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Pr(e,s.x,r.x,o.x),Pr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends dn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Pr(e,s.x,r.x,o.x),Pr(e,s.y,r.y,o.y),Pr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Ah(a,c.x,l.x,u.x,h.x),Ah(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Vn,CubicBezierCurve:qr,CubicBezierCurve3:la,EllipseCurve:er,LineCurve:Yr,LineCurve3:ua,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Jr,SplineCurve:$r}),da=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this}},os=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Yr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Zr(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new qr(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $r(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new er(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tr=class extends os{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new os().fromJSON(s))}return this}};function km(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=wd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Wm(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Kr(r,o,t,a,c,l,0),o}function wd(n,e,t,i,s){let r;if(s===tg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Ch(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Ch(o/i|0,n[o],n[o+1],r);return r&&nr(r,r.next)&&(Qr(r),r=r.next),r}function as(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(nr(t,t.next)||gt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Kr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Jm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Vm(n,i,s,r):zm(n)){e.push(c.i,n.i,l.i),Qr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Hm(as(n),e),Kr(n,e,t,i,s,r,2)):o===2&&Gm(n,e,t,i,s,r):Kr(as(n),e,t,i,s,r,1);break}}}function zm(n){let e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Cr(s,a,r,c,o,l,m.x,m.y)&&gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(gt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),g=Math.max(u,h,d),p=bl(f,m,e,t,i),y=bl(x,g,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Cr(a,u,c,h,l,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Cr(a,u,c,h,l,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Cr(a,u,c,h,l,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Cr(a,u,c,h,l,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!nr(i,s)&&Ed(i,t,t.next,s)&&jr(i,s)&&jr(s,i)&&(e.push(i.i,t.i,s.i),Qr(t),Qr(t.next),t=n=s),t=t.next}while(t!==n);return as(t)}function Gm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let c=Ad(o,a);o=as(o,o.next),c=as(c,c.next),Kr(o,e,t,i,s,r,0),Kr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Wm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=wd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Km(l))}s.sort(Xm);for(let r=0;r<s.length;r++)t=qm(s[r],t);return t}function Xm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function qm(n,e){let t=Ym(n,e);if(!t)return e;let i=Ad(t,n);return as(i,i.next),as(t,t.next)}function Ym(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(nr(n,t))return t;do{if(nr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Td(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);jr(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Zm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Zm(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function Jm(n,e,t,i){let s=n;do s.z===0&&(s.z=bl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function bl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Km(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Td(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Cr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Td(n,e,t,i,s,r,o,a)}function jm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qm(n,e)&&(jr(n,e)&&jr(e,n)&&eg(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||nr(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function nr(n,e){return n.x===e.x&&n.y===e.y}function Ed(n,e,t,i){let s=Jo(gt(n,e,t)),r=Jo(gt(n,e,i)),o=Jo(gt(t,i,n)),a=Jo(gt(t,i,e));return!!(s!==r&&o!==a||s===0&&Zo(n,t,e)||r===0&&Zo(n,i,e)||o===0&&Zo(t,n,i)||a===0&&Zo(t,e,i))}function Zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jo(n){return n>0?1:n<0?-1:0}function Qm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ed(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function jr(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function eg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ad(n,e){let t=Sl(n.i,n.x,n.y),i=Sl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ch(n,e,t,i){let s=Sl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wl=class{static triangulate(e,t,i=2){return km(e,t,i)}},ji=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rh(e),Ih(i,e);let o=e.length;t.forEach(Rh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ih(i,t[c]);let a=wl.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Rh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ih(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var eo=class n extends St{constructor(e=new tr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ng,v,_=!1,C,E,I,P;p&&(v=p.getSpacedPoints(u),_=!0,d=!1,C=p.computeFrenetFrames(u,!1),E=new L,I=new L,P=new L),d||(g=0,f=0,m=0,x=0);let S=a.extractPoints(l),b=S.shape,R=S.holes;if(!ji.isClockWise(b)){b=b.reverse();for(let O=0,U=R.length;O<U;O++){let B=R[O];ji.isClockWise(B)&&(R[O]=B.reverse())}}function F(O){let B=10000000000000001e-36,Z=O[0];for(let ie=1;ie<=O.length;ie++){let Q=ie%O.length,ne=O[Q],Ee=ne.x-Z.x,Re=ne.y-Z.y,A=Ee*Ee+Re*Re,M=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(Z.x),Math.abs(Z.y)),k=B*M*M;if(A<=k){O.splice(Q,1),ie--;continue}Z=ne}}F(b),R.forEach(F);let q=R.length,J=b;for(let O=0;O<q;O++){let U=R[O];b=b.concat(U)}function Y(O,U,B){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(U,B)}let se=b.length;function W(O,U,B){let Z,ie,Q,ne=O.x-U.x,Ee=O.y-U.y,Re=B.x-O.x,A=B.y-O.y,M=ne*ne+Ee*Ee,k=ne*A-Ee*Re;if(Math.abs(k)>Number.EPSILON){let $=Math.sqrt(M),ce=Math.sqrt(Re*Re+A*A),ee=U.x-Ee/$,Ue=U.y+ne/$,ye=B.x-A/ce,Pe=B.y+Re/ce,Le=((ye-ee)*A-(Pe-Ue)*Re)/(ne*A-Ee*Re);Z=ee+ne*Le-O.x,ie=Ue+Ee*Le-O.y;let pe=Z*Z+ie*ie;if(pe<=2)return new fe(Z,ie);Q=Math.sqrt(pe/2)}else{let $=!1;ne>Number.EPSILON?Re>Number.EPSILON&&($=!0):ne<-Number.EPSILON?Re<-Number.EPSILON&&($=!0):Math.sign(Ee)===Math.sign(A)&&($=!0),$?(Z=-Ee,ie=ne,Q=Math.sqrt(M)):(Z=ne,ie=Ee,Q=Math.sqrt(M/2))}return new fe(Z/Q,ie/Q)}let G=[];for(let O=0,U=J.length,B=U-1,Z=O+1;O<U;O++,B++,Z++)B===U&&(B=0),Z===U&&(Z=0),G[O]=W(J[O],J[B],J[Z]);let re=[],oe,Te=G.concat();for(let O=0,U=q;O<U;O++){let B=R[O];oe=[];for(let Z=0,ie=B.length,Q=ie-1,ne=Z+1;Z<ie;Z++,Q++,ne++)Q===ie&&(Q=0),ne===ie&&(ne=0),oe[Z]=W(B[Z],B[Q],B[ne]);re.push(oe),Te=Te.concat(oe)}let Fe;if(g===0)Fe=ji.triangulateShape(J,R);else{let O=[],U=[];for(let B=0;B<g;B++){let Z=B/g,ie=f*Math.cos(Z*Math.PI/2),Q=m*Math.sin(Z*Math.PI/2)+x;for(let ne=0,Ee=J.length;ne<Ee;ne++){let Re=Y(J[ne],G[ne],Q);de(Re.x,Re.y,-ie),Z===0&&O.push(Re)}for(let ne=0,Ee=q;ne<Ee;ne++){let Re=R[ne];oe=re[ne];let A=[];for(let M=0,k=Re.length;M<k;M++){let $=Y(Re[M],oe[M],Q);de($.x,$.y,-ie),Z===0&&A.push($)}Z===0&&U.push(A)}}Fe=ji.triangulateShape(O,U)}let X=Fe.length,ue=m+x;for(let O=0;O<se;O++){let U=d?Y(b[O],Te[O],ue):b[O];_?(I.copy(C.normals[0]).multiplyScalar(U.x),E.copy(C.binormals[0]).multiplyScalar(U.y),P.copy(v[0]).add(I).add(E),de(P.x,P.y,P.z)):de(U.x,U.y,0)}for(let O=1;O<=u;O++)for(let U=0;U<se;U++){let B=d?Y(b[U],Te[U],ue):b[U];_?(I.copy(C.normals[O]).multiplyScalar(B.x),E.copy(C.binormals[O]).multiplyScalar(B.y),P.copy(v[O]).add(I).add(E),de(P.x,P.y,P.z)):de(B.x,B.y,h/u*O)}for(let O=g-1;O>=0;O--){let U=O/g,B=f*Math.cos(U*Math.PI/2),Z=m*Math.sin(U*Math.PI/2)+x;for(let ie=0,Q=J.length;ie<Q;ie++){let ne=Y(J[ie],G[ie],Z);de(ne.x,ne.y,h+B)}for(let ie=0,Q=R.length;ie<Q;ie++){let ne=R[ie];oe=re[ie];for(let Ee=0,Re=ne.length;Ee<Re;Ee++){let A=Y(ne[Ee],oe[Ee],Z);_?de(A.x,A.y+v[u-1].y,v[u-1].x+B):de(A.x,A.y,h+B)}}}V(),te();function V(){let O=s.length/3;if(d){let U=0,B=se*U;for(let Z=0;Z<X;Z++){let ie=Fe[Z];he(ie[2]+B,ie[1]+B,ie[0]+B)}U=u+g*2,B=se*U;for(let Z=0;Z<X;Z++){let ie=Fe[Z];he(ie[0]+B,ie[1]+B,ie[2]+B)}}else{for(let U=0;U<X;U++){let B=Fe[U];he(B[2],B[1],B[0])}for(let U=0;U<X;U++){let B=Fe[U];he(B[0]+se*u,B[1]+se*u,B[2]+se*u)}}i.addGroup(O,s.length/3-O,0)}function te(){let O=s.length/3,U=0;_e(J,U),U+=J.length;for(let B=0,Z=R.length;B<Z;B++){let ie=R[B];_e(ie,U),U+=ie.length}i.addGroup(O,s.length/3-O,1)}function _e(O,U){let B=O.length;for(;--B>=0;){let Z=B,ie=B-1;ie<0&&(ie=O.length-1);for(let Q=0,ne=u+g*2;Q<ne;Q++){let Ee=se*Q,Re=se*(Q+1),A=U+Z+Ee,M=U+ie+Ee,k=U+ie+Re,$=U+Z+Re;Oe(A,M,k,$)}}}function de(O,U,B){c.push(O),c.push(U),c.push(B)}function he(O,U,B){Xe(O),Xe(U),Xe(B);let Z=s.length/3,ie=y.generateTopUV(i,s,Z-3,Z-2,Z-1);T(ie[0]),T(ie[1]),T(ie[2])}function Oe(O,U,B,Z){Xe(O),Xe(U),Xe(Z),Xe(U),Xe(B),Xe(Z);let ie=s.length/3,Q=y.generateSideWallUV(i,s,ie-6,ie-3,ie-2,ie-1);T(Q[0]),T(Q[1]),T(Q[3]),T(Q[1]),T(Q[2]),T(Q[3])}function Xe(O){s.push(c[O*3+0]),s.push(c[O*3+1]),s.push(c[O*3+2])}function T(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ig(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new n(i,e.options)}},ng={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new fe(r,o),new fe(a,c),new fe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new fe(o,1-c),new fe(l,1-h),new fe(d,1-m),new fe(x,1-p)]:[new fe(a,1-c),new fe(u,1-h),new fe(f,1-m),new fe(g,1-p)]}};function ig(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var In=class n extends St{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,d=new fe,f=new L,m=new L,x=new L,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let v=i+y*u*s,_=Math.sin(v),C=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*_,h.y=e[E].y,h.z=e[E].x*C,o.push(h.x,h.y,h.z),d.x=y/t,d.y=E/(e.length-1),a.push(d.x,d.y);let I=c[3*E+0]*_,P=c[3*E+1],S=c[3*E+0]*C;l.push(I,P,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,C=_,E=_+e.length,I=_+e.length+1,P=_+1;r.push(C,E,P),r.push(I,P,E)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*h-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),C=y+1+l*(p+1),E=y+1+l*p;f.push(v,_,E),f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var to=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let E=C/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+_,1-v),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=u[p][y+1],_=u[p][y],C=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(v,_,E),(p!==i-1||c<Math.PI)&&f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var no=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ui=class n extends St{constructor(e=new Jr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new fe,u=new L,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),y(),p()}function g(v){u=e.getPointAt(v/t,u);let _=o.normals[v],C=o.binormals[v];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,P=Math.sin(I),S=-Math.cos(I);c.x=S*_.x+P*C.x,c.y=S*_.y+P*C.y,c.z=S*_.z+P*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let C=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),I=(s+1)*v+_,P=(s+1)*(v-1)+_;m.push(C,E,P),m.push(E,I,P)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)l.x=v/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xt=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ir=class extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var io=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:r=e,a=2*t-i;break;case yl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:o=e,c=2*i-t;break;case yl:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+y*o[l+C]+v*o[c+C]+_*o[h+C];return r}},ga=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},xa=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ta;var Pi=class extends fn{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Dr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};_a.prototype.ValueTypeName="color";var ya=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};ya.prototype.ValueTypeName="number";var va=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},so=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends fn{constructor(e,t,i){super(e,t,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Dr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};Ma.prototype.ValueTypeName="vector";var ba=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new ba,Sa=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends ls{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new tt,Ph=new L,Lh=new L,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=class extends oo{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sr=class extends ls{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dh=new tt,Ar=new L,gl=new L,El=class extends oo{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ar.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ar),gl.copy(i.position),gl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(gl),i.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Dh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,i.coordinateSystem,i.reversedDepth)}},Pn=class extends ls{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends Hr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends oo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wa=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jl="\\[\\]\\.:\\/",rg=new RegExp("["+Jl+"]","g"),$l="[^"+Jl+"]",og="[^"+Jl.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",$l),cg=/(WCOD+)?/.source.replace("WCOD",og),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),hg=new RegExp("^"+ag+cg+lg+ug+"$"),dg=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Cl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);function Kl(n,e,t,i){let s=fg(i);switch(t){case kl:return n*e;case za:return n*e/s.components*s.byteLength;case Va:return n*e/s.components*s.byteLength;case Vl:return n*e*2/s.components*s.byteLength;case Ha:return n*e*2/s.components*s.byteLength;case zl:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case Ga:return n*e*4/s.components*s.byteLength;case lo:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(n,8)*Math.max(e,8)/2;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hc:case dc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(n){switch(n){case pn:case Nl:return{byteLength:1,components:1};case rr:case Fl:case Ui:return{byteLength:2,components:1};case Ba:case ka:return{byteLength:2,components:4};case Di:case Oa:case Ln:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,v0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Cg,batching_pars_vertex:Rg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:kg,color_fragment:zg,color_pars_fragment:Vg,color_pars_vertex:Hg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:$g,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:l0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:h0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:v0,lights_fragment_maps:M0,lights_fragment_end:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:E0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:I0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:D0,morphcolor_vertex:U0,morphnormal_vertex:N0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:z0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:$0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:cx,skinnormal_vertex:lx,specularmap_fragment:ux,specularmap_pars_fragment:hx,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:yx,background_vert:vx,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:Sx,cube_vert:wx,cube_frag:Tx,depth_vert:Ex,depth_frag:Ax,distanceRGBA_vert:Cx,distanceRGBA_frag:Rx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Ux,meshbasic_frag:Nx,meshlambert_vert:Fx,meshlambert_frag:Ox,meshmatcap_vert:Bx,meshmatcap_frag:kx,meshnormal_vert:zx,meshnormal_frag:Vx,meshphong_vert:Hx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:$x,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},Me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Xn={basic:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:kt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:kt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:kt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:kt([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:kt([Me.lights,Me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Xn.physical={uniforms:kt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var vc={r:0,b:0,g:0},gs=new en,e_=new tt;function t_(n,e,t,i,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,C=m(v);C===null?p(a,c):C&&C.isColor&&(p(C,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let C=m(_);C&&(C.isCubeTexture||C.mapping===ao)?(u===void 0&&(u=new et(new Pt(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ms(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(gs)),u.material.toneMapped=it.getTransfer(C.colorSpace)!==ct,(h!==C||d!==C.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new et(new qt(2,2),new Xt({name:"BackgroundMaterial",uniforms:ms(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(C.colorSpace)!==ct,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=C,d=C.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(vc,Yl(n)),i.buffers.color.setClear(vc.r,vc.g,vc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:y}}function n_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,R,N,F,q){let J=!1,Y=h(F,N,R);r!==Y&&(r=Y,l(r.object)),J=f(b,F,N,q),J&&m(b,F,N,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(b,R,N,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,R,N){let F=N.wireframe===!0,q=i[b.id];q===void 0&&(q={},i[b.id]=q);let J=q[R.id];J===void 0&&(J={},q[R.id]=J);let Y=J[F];return Y===void 0&&(Y=d(c()),J[F]=Y),Y}function d(b){let R=[],N=[],F=[];for(let q=0;q<t;q++)R[q]=0,N[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,R,N,F){let q=r.attributes,J=R.attributes,Y=0,se=N.getAttributes();for(let W in se)if(se[W].location>=0){let re=q[W],oe=J[W];if(oe===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),re===void 0||re.attribute!==oe||oe&&re.data!==oe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function m(b,R,N,F){let q={},J=R.attributes,Y=0,se=N.getAttributes();for(let W in se)if(se[W].location>=0){let re=J[W];re===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let oe={};oe.attribute=re,re&&re.data&&(oe.data=re.data),q[W]=oe,Y++}r.attributes=q,r.attributesNum=Y,r.index=F}function x(){let b=r.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){let N=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;N[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),q[b]!==R&&(n.vertexAttribDivisor(b,R),q[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==b[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function v(b,R,N,F,q,J,Y){Y===!0?n.vertexAttribIPointer(b,R,N,q,J):n.vertexAttribPointer(b,R,N,F,q,J)}function _(b,R,N,F){x();let q=F.attributes,J=N.getAttributes(),Y=R.defaultAttributeValues;for(let se in J){let W=J[se];if(W.location>=0){let G=q[se];if(G===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){let re=G.normalized,oe=G.itemSize,Te=e.get(G);if(Te===void 0)continue;let Fe=Te.buffer,X=Te.type,ue=Te.bytesPerElement,V=X===n.INT||X===n.UNSIGNED_INT||G.gpuType===Oa;if(G.isInterleavedBufferAttribute){let te=G.data,_e=te.stride,de=G.offset;if(te.isInstancedInterleavedBuffer){for(let he=0;he<W.locationSize;he++)p(W.location+he,te.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<W.locationSize;he++)g(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let he=0;he<W.locationSize;he++)v(W.location+he,oe/W.locationSize,X,re,_e*ue,(de+oe/W.locationSize*he)*ue,V)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,G.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let te=0;te<W.locationSize;te++)v(W.location+te,oe/W.locationSize,X,re,oe*ue,oe/W.locationSize*te*ue,V)}}else if(Y!==void 0){let re=Y[se];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(W.location,re);break;case 3:n.vertexAttrib3fv(W.location,re);break;case 4:n.vertexAttrib4fv(W.location,re);break;default:n.vertexAttrib1fv(W.location,re)}}}}y()}function C(){P();for(let b in i){let R=i[b];for(let N in R){let F=R[N];for(let q in F)u(F[q].object),delete F[q];delete R[N]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let N in R){let F=R[N];for(let q in F)u(F[q].object),delete F[q];delete R[N]}delete i[b.id]}function I(b){for(let R in i){let N=i[R];if(N[b.id]===void 0)continue;let F=N[b.id];for(let q in F)u(F[q].object),delete F[q];delete N[b.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function i_(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==vn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==pn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ln&&!P)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:E}}function r_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new kn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=u(m,d,v,f);for(let C=0;C!==v;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function o_(n){let e=new WeakMap;function t(o,a){return a===Ua?o.mapping=ds:a===Na&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new aa(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var lr=4,Rd=[.125,.215,.35,.446,.526,.582],ys=20,jl=new us,Id=new Ge,Ql=null,eu=0,tu=0,nu=!1,_s=(1+Math.sqrt(5))/2,cr=1/_s,Pd=[new L(-_s,cr,0),new L(_s,cr,0),new L(-cr,0,_s),new L(cr,0,_s),new L(0,_s,-cr),new L(0,_s,cr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],a_=new L,hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=a_}=r;Ql=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,eu,tu),this._renderer.xr.enabled=nu,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Ui,format:vn,colorSpace:ns,depthBuffer:!1},s=Ld(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c_(r)),this._blurMaterial=l_(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,i,s,r){let c=new Rt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Id),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new kr({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new et(new Pt,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Id),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let C=this._cubeSize;Mc(s,_*C,v>2?C:0,C,C),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ds||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Mc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,jl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pd[(s-r-1)%Pd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);let p=[],y=0;for(let I=0;I<ys;++I){let P=I/x,S=Math.exp(-P*P/2);p.push(S),I===0?y+=S:I<g&&(y+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let _=this._sizeLods[s],C=3*_*(s>v-lr?s-v+lr:0),E=4*(this._cubeSize-_);Mc(t,C,E,3*_,2*_),c.setRenderTarget(t),c.render(h,jl)}};function c_(n){let e=[],t=[],i=[],s=n,r=n-lr+1+Rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-lr?c=Rd[o-n+lr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let E=0;E<f;E++){let I=E%3*2/3-1,P=E>2?0:-1,S=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];y.set(S,x*m*E),v.set(d,g*m*E);let b=[E,E,E,E,E,E];_.set(b,p*m*E)}let C=new St;C.setAttribute("position",new It(y,x)),C.setAttribute("uv",new It(v,g)),C.setAttribute("faceIndex",new It(_,p)),e.push(C),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ld(n,e,t){let i=new hn(n,e,t);return i.texture.mapping=ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function l_(n,e,t){let i=new Float32Array(ys),s=new L(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Dd(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ud(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function u_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ua||c===Na,u=c===ds||c===fs;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new hr(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new hr(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function h_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d_(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let C=y[v+0],E=y[v+1],I=y[v+2];d.push(C,E,E,I,I,C)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let C=v+0,E=v+1,I=v+2;d.push(C,E,E,I,I,C)}}else return;let g=new(ql(d)?Vr:zr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function f_(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function p_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,e,t){let i=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*C*4*h),I=new Or(E,_,C,h);I.type=Ln,I.needsUpdate=!0;let P=v*4;for(let b=0;b<h;b++){let R=g[b],N=p[b],F=y[b],q=_*C*4*b;for(let J=0;J<R.count;J++){let Y=J*P;f===!0&&(s.fromBufferAttribute(R,J),E[q+Y+0]=s.x,E[q+Y+1]=s.y,E[q+Y+2]=s.z,E[q+Y+3]=0),m===!0&&(s.fromBufferAttribute(N,J),E[q+Y+4]=s.x,E[q+Y+5]=s.y,E[q+Y+6]=s.z,E[q+Y+7]=0),x===!0&&(s.fromBufferAttribute(F,J),E[q+Y+8]=s.x,E[q+Y+9]=s.y,E[q+Y+10]=s.z,E[q+Y+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new fe(_,C)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Qd=new Wt,Nd=new rs(1,1),ef=new Or,tf=new sa,nf=new Gr,Fd=[],Od=[],Bd=new Float32Array(16),kd=new Float32Array(9),zd=new Float32Array(4);function dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;zd.set(i),n.uniformMatrix2fv(this.addr,!1,zd),Tt(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;kd.set(i),n.uniformMatrix3fv(this.addr,!1,kd),Tt(t,i)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;Bd.set(i),n.uniformMatrix4fv(this.addr,!1,Bd),Tt(t,i)}}function w_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nd.compareFunction=Hl,r=Nd):r=Qd,t.setTexture2D(e||r,s)}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tf,s)}function U_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nf,s)}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ef,s)}function F_(n){switch(n){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}function O_(n,e){n.uniform1fv(this.addr,e)}function B_(n,e){let t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function k_(n,e){let t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function z_(n,e){let t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function V_(n,e){let t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function H_(n,e){let t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G_(n,e){let t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function W_(n,e){n.uniform1iv(this.addr,e)}function X_(n,e){n.uniform2iv(this.addr,e)}function q_(n,e){n.uniform3iv(this.addr,e)}function Y_(n,e){n.uniform4iv(this.addr,e)}function Z_(n,e){n.uniform1uiv(this.addr,e)}function J_(n,e){n.uniform2uiv(this.addr,e)}function $_(n,e){n.uniform3uiv(this.addr,e)}function K_(n,e){n.uniform4uiv(this.addr,e)}function j_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qd,r[o])}function Q_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tf,r[o])}function ey(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nf,r[o])}function ty(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ef,r[o])}function ny(n){switch(n){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return V_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}var su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ny(t.type)}},ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Vd(n,e){n.seq.push(e),n.map[e.id]=e}function iy(n,e,t){let i=n.name,s=i.length;for(iu.lastIndex=0;;){let r=iu.exec(i),o=iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vd(t,l===void 0?new su(a,n,e):new ru(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ou(a),Vd(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Hd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sy=37297,ry=0;function oy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Gd=new Ze;function ay(n){it._getMatrix(Gd,it.workingColorSpace,n);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+oy(n.getShaderSource(e),a)}else return r}function cy(n,e){let t=ay(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ly(n,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case sd:t="Cineon";break;case rd:t="ACESFilmic";break;case ad:t="AgX";break;case cd:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new L;function uy(){it.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function dy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function po(n){return n!==""}function Xd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(py,gy)}var my=new Map;function gy(n,e){let t=Ke[e];if(t===void 0){let i=my.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return au(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(n){return n.replace(xy,_y)}function _y(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function yy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ta?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function vy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function My(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function by(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Da:e="ENVMAP_BLENDING_MULTIPLY";break;case ed:e="ENVMAP_BLENDING_MIX";break;case td:e="ENVMAP_BLENDING_ADD";break}return e}function Sy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yy(t),l=vy(t),u=My(t),h=by(t),d=Sy(t),f=hy(t),m=dy(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==di?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,cy("linearToOutputTexel",t.outputColorSpace),uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=au(o),o=Xd(o,t),o=qd(o,t),a=au(a),a=Xd(a,t),a=qd(a,t),o=Yd(o),a=Yd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,C=Hd(s,s.VERTEX_SHADER,v),E=Hd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(E)||"",J=N.trim(),Y=F.trim(),se=q.trim(),W=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,E);else{let re=Wd(s,C,"vertex"),oe=Wd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+J+`
`+re+`
`+oe)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||se==="")&&(G=!1);G&&(R.diagnostics={runnable:W,programLog:J,vertexShader:{log:Y,prefix:g},fragmentShader:{log:se,prefix:p}})}s.deleteShader(C),s.deleteShader(E),P=new ur(s,x),S=fy(s,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,sy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ry++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var Ty=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lu(e),t.set(e,i)),i}},lu=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Ey(n,e,t,i,s,r,o){let a=new Br,c=new cu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,R,N,F){let q=N.fog,J=F.geometry,Y=S.isMeshStandardMaterial?N.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),W=se&&se.mapping===ao?se.image.height:null,G=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=re!==void 0?re.length:0,Te=0;J.morphAttributes.position!==void 0&&(Te=1),J.morphAttributes.normal!==void 0&&(Te=2),J.morphAttributes.color!==void 0&&(Te=3);let Fe,X,ue,V;if(G){let ot=Xn[G];Fe=ot.vertexShader,X=ot.fragmentShader}else Fe=S.vertexShader,X=S.fragmentShader,c.update(S),ue=c.getVertexShaderID(S),V=c.getFragmentShaderID(S);let te=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),de=F.isInstancedMesh===!0,he=F.isBatchedMesh===!0,Oe=!!S.map,Xe=!!S.matcap,T=!!se,O=!!S.aoMap,U=!!S.lightMap,B=!!S.bumpMap,Z=!!S.normalMap,ie=!!S.displacementMap,Q=!!S.emissiveMap,ne=!!S.metalnessMap,Ee=!!S.roughnessMap,Re=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,k=S.iridescence>0,$=S.sheen>0,ce=S.transmission>0,ee=Re&&!!S.anisotropyMap,Ue=A&&!!S.clearcoatMap,ye=A&&!!S.clearcoatNormalMap,Pe=A&&!!S.clearcoatRoughnessMap,Le=k&&!!S.iridescenceMap,pe=k&&!!S.iridescenceThicknessMap,we=$&&!!S.sheenColorMap,He=$&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,be=!!S.specularColorMap,Je=!!S.specularIntensityMap,D=ce&&!!S.transmissionMap,xe=ce&&!!S.thicknessMap,ve=!!S.gradientMap,Ce=!!S.alphaMap,me=S.alphaTest>0,le=!!S.alphaHash,De=!!S.extensions,qe=di;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=n.toneMapping);let ht={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Fe,fragmentShader:X,defines:S.defines,customVertexShaderID:ue,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:he,batchingColor:he&&F._colorsTexture!==null,instancing:de,instancingColor:de&&F.instanceColor!==null,instancingMorph:de&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:Xe,envMap:T,envMapMode:T&&se.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:U,bumpMap:B,normalMap:Z,displacementMap:d&&ie,emissiveMap:Q,normalMapObjectSpace:Z&&S.normalMapType===dd,normalMapTangentSpace:Z&&S.normalMapType===_c,metalnessMap:ne,roughnessMap:Ee,anisotropy:Re,anisotropyMap:ee,clearcoat:A,clearcoatMap:Ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Pe,dispersion:M,iridescence:k,iridescenceMap:Le,iridescenceThicknessMap:pe,sheen:$,sheenColorMap:we,sheenRoughnessMap:He,specularMap:Ne,specularColorMap:be,specularIntensityMap:Je,transmission:ce,transmissionMap:D,thicknessMap:xe,gradientMap:ve,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:Ce,alphaTest:me,alphaHash:le,combine:S.combine,mapUv:Oe&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:U&&x(S.lightMap.channel),bumpMapUv:B&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:ie&&x(S.displacementMap.channel),emissiveMapUv:Q&&x(S.emissiveMap.channel),metalnessMapUv:ne&&x(S.metalnessMap.channel),roughnessMapUv:Ee&&x(S.roughnessMap.channel),anisotropyMapUv:ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(S.sheenRoughnessMap.channel),specularMapUv:Ne&&x(S.specularMap.channel),specularColorMapUv:be&&x(S.specularColorMap.channel),specularIntensityMapUv:Je&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:xe&&x(S.thicknessMap.channel),alphaMapUv:Ce&&x(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Z||Re),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Oe||Ce),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:Q&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gn,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=m[S.type],R;if(b){let N=Xn[b];R=Sd.clone(N.uniforms)}else R=S.uniforms;return R}function C(S,b){let R;for(let N=0,F=u.length;N<F;N++){let q=u[N];if(q.cacheKey===b){R=q,++R.usedTimes;break}}return R===void 0&&(R=new wy(n,b,S,r),u.push(R)),R}function E(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function I(S){c.remove(S)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:P}}function Ay(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $d(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Cy),i.length>1&&i.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ry(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $d,n.set(i,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Iy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ge};break;case"SpotLight":t={position:new L,direction:new L,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ly=0;function Dy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Uy(n){let e=new Iy,t=Py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new tt,o=new tt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,C=0,E=0,I=0;l.sort(Dy);for(let S=0,b=l.length;S<b;S++){let R=l[S],N=R.color,F=R.intensity,q=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*F,h+=N.g*F,d+=N.b*F;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],F);I++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let se=R.shadow,W=t.get(R);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=Y,f++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(N).multiplyScalar(F),Y.distance=q,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[x]=Y;let se=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,se.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=se.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=J,_++}x++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(N).multiplyScalar(F),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=Y,g++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let se=R.shadow,W=t.get(R);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=R.shadow.matrix,v++}i.point[m]=Y,m++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(F),Y.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=Y,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=I,i.version=Ly++)}function c(l,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Kd(n){let e=new Uy(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ny(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kd(n),e.set(s,[a])):r>=o.length?(a=new Kd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function By(n,e,t){let i=new Qs,s=new fe,r=new fe,o=new at,a=new fa({depthPacking:hd}),c=new pa,l={},u=t.maxTextureSize,h={[oi]:Ut,[Ut]:oi,[Gn]:Gn},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Fy,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let p=this.type;this.render=function(E,I,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(hi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==Hn&&this.type===Hn,q=p===Hn&&this.type!==Hn;for(let J=0,Y=E.length;J<Y;J++){let se=E[J],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let G=W.getFrameExtents();if(s.multiply(G),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,W.mapSize.y=r.y)),W.map===null||F===!0||q===!0){let oe=this.type!==Hn?{minFilter:Qt,magFilter:Qt}:{};W.map!==null&&W.map.dispose(),W.map=new hn(s.x,s.y,oe),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let re=W.getViewportCount();for(let oe=0;oe<re;oe++){let Te=W.getViewport(oe);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),N.viewport(o),W.updateMatrices(se,oe),i=W.getFrustum(),_(I,P,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&y(W,P),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,R)};function y(E,I){let P=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,P,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,P,f,x,null)}function v(E,I,P,S){let b=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=P.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=b.uuid,F=I.uuid,q=l[N];q===void 0&&(q={},l[N]=q);let J=q[F];J===void 0&&(J=b.clone(),q[F]=J,I.addEventListener("dispose",C)),b=J}if(b.visible=I.visible,b.wireframe=I.wireframe,S===Hn?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:h[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=P}return b}function _(E,I,P,S,b){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Hn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let F=e.update(E),q=E.material;if(Array.isArray(q)){let J=F.groups;for(let Y=0,se=J.length;Y<se;Y++){let W=J[Y],G=q[W.materialIndex];if(G&&G.visible){let re=v(E,G,S,b);E.onBeforeShadow(n,E,I,P,F,re,W),n.renderBufferDirect(P,null,F,re,E,W),E.onAfterShadow(n,E,I,P,F,re,W)}}}else if(q.visible){let J=v(E,q,S,b);E.onBeforeShadow(n,E,I,P,F,J,null),n.renderBufferDirect(P,null,F,J,E,null),E.onAfterShadow(n,E,I,P,F,J,null)}}let N=E.children;for(let F=0,q=N.length;F<q;F++)_(N[F],I,P,S,b)}function C(E){E.target.removeEventListener("dispose",C);for(let P in l){let S=l[P],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ky={[Ea]:Aa,[Ca]:Pa,[Ra]:La,[es]:Ia,[Aa]:Ea,[Pa]:Ca,[La]:Ra,[Ia]:es};function zy(n,e){function t(){let D=!1,xe=new at,ve=null,Ce=new at(0,0,0,0);return{setMask:function(me){ve!==me&&!D&&(n.colorMask(me,me,me,me),ve=me)},setLocked:function(me){D=me},setClear:function(me,le,De,qe,ht){ht===!0&&(me*=qe,le*=qe,De*=qe),xe.set(me,le,De,qe),Ce.equals(xe)===!1&&(n.clearColor(me,le,De,qe),Ce.copy(xe))},reset:function(){D=!1,ve=null,Ce.set(-1,0,0,0)}}}function i(){let D=!1,xe=!1,ve=null,Ce=null,me=null;return{setReversed:function(le){if(xe!==le){let De=e.get("EXT_clip_control");le?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let qe=me;me=null,this.setClear(qe)}},getReversed:function(){return xe},setTest:function(le){le?te(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(le){ve!==le&&!D&&(n.depthMask(le),ve=le)},setFunc:function(le){if(xe&&(le=ky[le]),Ce!==le){switch(le){case Ea:n.depthFunc(n.NEVER);break;case Aa:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case Pa:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=le}},setLocked:function(le){D=le},setClear:function(le){me!==le&&(xe&&(le=1-le),n.clearDepth(le),me=le)},reset:function(){D=!1,ve=null,Ce=null,me=null,xe=!1}}}function s(){let D=!1,xe=null,ve=null,Ce=null,me=null,le=null,De=null,qe=null,ht=null;return{setTest:function(ot){D||(ot?te(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(ot){xe!==ot&&!D&&(n.stencilMask(ot),xe=ot)},setFunc:function(ot,jn,Bn){(ve!==ot||Ce!==jn||me!==Bn)&&(n.stencilFunc(ot,jn,Bn),ve=ot,Ce=jn,me=Bn)},setOp:function(ot,jn,Bn){(le!==ot||De!==jn||qe!==Bn)&&(n.stencilOp(ot,jn,Bn),le=ot,De=jn,qe=Bn)},setLocked:function(ot){D=ot},setClear:function(ot){ht!==ot&&(n.clearStencil(ot),ht=ot)},reset:function(){D=!1,xe=null,ve=null,Ce=null,me=null,le=null,De=null,qe=null,ht=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,C=null,E=null,I=new Ge(0,0,0),P=0,S=!1,b=null,R=null,N=null,F=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,se=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=se>=2);let G=null,re={},oe=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),Fe=new at().fromArray(oe),X=new at().fromArray(Te);function ue(D,xe,ve,Ce){let me=new Uint8Array(4),le=n.createTexture();n.bindTexture(D,le),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ve;De++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(xe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return le}let V={};V[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(es),B(!1),Z(Rl),te(n.CULL_FACE),O(hi);function te(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function _e(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function de(D,xe){return h[D]!==xe?(n.bindFramebuffer(D,xe),h[D]=xe,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=xe),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function he(D,xe){let ve=f,Ce=!1;if(D){ve=d.get(xe),ve===void 0&&(ve=[],d.set(xe,ve));let me=D.textures;if(ve.length!==me.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let le=0,De=me.length;le<De;le++)ve[le]=n.COLOR_ATTACHMENT0+le;ve.length=me.length,Ce=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ve)}function Oe(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Xe={[Ci]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};Xe[kh]=n.MIN,Xe[zh]=n.MAX;let T={[Vh]:n.ZERO,[Hh]:n.ONE,[Gh]:n.SRC_COLOR,[jo]:n.SRC_ALPHA,[Jh]:n.SRC_ALPHA_SATURATE,[Yh]:n.DST_COLOR,[Xh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[Qo]:n.ONE_MINUS_SRC_ALPHA,[Zh]:n.ONE_MINUS_DST_COLOR,[qh]:n.ONE_MINUS_DST_ALPHA,[$h]:n.CONSTANT_COLOR,[Kh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,xe,ve,Ce,me,le,De,qe,ht,ot){if(D===hi){x===!0&&(_e(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),D!==Fh){if(D!==g||ot!==S){if((p!==Ci||_!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,_=Ci),ot)switch(D){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,C=null,E=null,I.set(0,0,0),P=0,g=D,S=ot}return}me=me||xe,le=le||ve,De=De||Ce,(xe!==p||me!==_)&&(n.blendEquationSeparate(Xe[xe],Xe[me]),p=xe,_=me),(ve!==y||Ce!==v||le!==C||De!==E)&&(n.blendFuncSeparate(T[ve],T[Ce],T[le],T[De]),y=ve,v=Ce,C=le,E=De),(qe.equals(I)===!1||ht!==P)&&(n.blendColor(qe.r,qe.g,qe.b,ht),I.copy(qe),P=ht),g=D,S=!1}function U(D,xe){D.side===Gn?_e(n.CULL_FACE):te(n.CULL_FACE);let ve=D.side===Ut;xe&&(ve=!ve),B(ve),D.blending===Qi&&D.transparent===!1?O(hi):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ce=D.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function B(D){b!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),b=D)}function Z(D){D!==Uh?(te(n.CULL_FACE),D!==R&&(D===Rl?n.cullFace(n.BACK):D===Nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),R=D}function ie(D){D!==N&&(Y&&n.lineWidth(D),N=D)}function Q(D,xe,ve){D?(te(n.POLYGON_OFFSET_FILL),(F!==xe||q!==ve)&&(n.polygonOffset(xe,ve),F=xe,q=ve)):_e(n.POLYGON_OFFSET_FILL)}function ne(D){D?te(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Ee(D){D===void 0&&(D=n.TEXTURE0+J-1),G!==D&&(n.activeTexture(D),G=D)}function Re(D,xe,ve){ve===void 0&&(G===null?ve=n.TEXTURE0+J-1:ve=G);let Ce=re[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},re[ve]=Ce),(Ce.type!==D||Ce.texture!==xe)&&(G!==ve&&(n.activeTexture(ve),G=ve),n.bindTexture(D,xe||V[D]),Ce.type=D,Ce.texture=xe)}function A(){let D=re[G];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(D){Fe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Fe.copy(D))}function He(D){X.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Ne(D,xe){let ve=l.get(xe);ve===void 0&&(ve=new WeakMap,l.set(xe,ve));let Ce=ve.get(D);Ce===void 0&&(Ce=n.getUniformBlockIndex(xe,D.name),ve.set(D,Ce))}function be(D,xe){let Ce=l.get(xe).get(D);c.get(xe)!==Ce&&(n.uniformBlockBinding(xe,Ce,D.__bindingPointIndex),c.set(xe,Ce))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,re={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,C=null,E=null,I=new Ge(0,0,0),P=0,S=!1,b=null,R=null,N=null,F=null,q=null,Fe.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:_e,bindFramebuffer:de,drawBuffers:he,useProgram:Oe,setBlending:O,setMaterial:U,setFlipSided:B,setCullFace:Z,setLineWidth:ie,setPolygonOffset:Q,setScissorTest:ne,activeTexture:Ee,bindTexture:Re,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Le,texImage3D:pe,updateUBOMapping:Ne,uniformBlockBinding:be,texStorage2D:ye,texStorage3D:Pe,texSubImage2D:$,texSubImage3D:ce,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:we,viewport:He,reset:Je}}function Vy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):Fr("canvas")}function x(A,M,k){let $=1,ce=Re(A);if((ce.width>k||ce.height>k)&&($=k/Math.max(ce.width,ce.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ee=Math.floor($*ce.width),Ue=Math.floor($*ce.height);h===void 0&&(h=m(ee,Ue));let ye=M?m(ee,Ue):h;return ye.width=ee,ye.height=Ue,ye.getContext("2d").drawImage(A,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ee+"x"+Ue+")."),ye}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,M,k,$,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=M;if(M===n.RED&&(k===n.FLOAT&&(ee=n.R32F),k===n.HALF_FLOAT&&(ee=n.R16F),k===n.UNSIGNED_BYTE&&(ee=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.R8UI),k===n.UNSIGNED_SHORT&&(ee=n.R16UI),k===n.UNSIGNED_INT&&(ee=n.R32UI),k===n.BYTE&&(ee=n.R8I),k===n.SHORT&&(ee=n.R16I),k===n.INT&&(ee=n.R32I)),M===n.RG&&(k===n.FLOAT&&(ee=n.RG32F),k===n.HALF_FLOAT&&(ee=n.RG16F),k===n.UNSIGNED_BYTE&&(ee=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RG8UI),k===n.UNSIGNED_SHORT&&(ee=n.RG16UI),k===n.UNSIGNED_INT&&(ee=n.RG32UI),k===n.BYTE&&(ee=n.RG8I),k===n.SHORT&&(ee=n.RG16I),k===n.INT&&(ee=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),k===n.UNSIGNED_INT&&(ee=n.RGB32UI),k===n.BYTE&&(ee=n.RGB8I),k===n.SHORT&&(ee=n.RGB16I),k===n.INT&&(ee=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),k===n.UNSIGNED_INT&&(ee=n.RGBA32UI),k===n.BYTE&&(ee=n.RGBA8I),k===n.SHORT&&(ee=n.RGBA16I),k===n.INT&&(ee=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),M===n.RGBA){let Ue=ce?Ur:it.getTransfer($);k===n.FLOAT&&(ee=n.RGBA32F),k===n.HALF_FLOAT&&(ee=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ee=Ue===ct?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(A,M){let k;return A?M===null||M===Di||M===or?k=n.DEPTH24_STENCIL8:M===Ln?k=n.DEPTH32F_STENCIL8:M===rr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===or?k=n.DEPTH_COMPONENT24:M===Ln?k=n.DEPTH_COMPONENT32F:M===rr&&(k=n.DEPTH_COMPONENT16),k}function C(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==Dt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){let M=A.target;M.removeEventListener("dispose",E),P(M),M.isVideoTexture&&u.delete(M)}function I(A){let M=A.target;M.removeEventListener("dispose",I),b(M)}function P(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,$=d.get(k);if($){let ce=$[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(A),Object.keys($).length===0&&d.delete(k)}i.remove(A)}function S(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let k=A.source,$=d.get(k);delete $[M.__cacheKey],o.memory.textures--}function b(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ce=0;ce<M.__webglFramebuffer[$].length;ce++)n.deleteFramebuffer(M.__webglFramebuffer[$][ce]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=A.textures;for(let $=0,ce=k.length;$<ce;$++){let ee=i.get(k[$]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(k[$])}i.remove(A)}let R=0;function N(){R=0}function F(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function J(A,M){let k=i.get(A);if(A.isVideoTexture&&ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Y(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){V(k,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function se(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){V(k,A,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function W(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){te(k,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let G={[ts]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[ea]:n.MIRRORED_REPEAT},re={[Qt]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},oe={[fd]:n.NEVER,[yd]:n.ALWAYS,[pd]:n.LESS,[Hl]:n.LEQUAL,[md]:n.EQUAL,[_d]:n.GEQUAL,[gd]:n.GREATER,[xd]:n.NOTEQUAL};function Te(A,M){if(M.type===Ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Dt||M.magFilter===Fa||M.magFilter===co||M.magFilter===Wn||M.minFilter===Dt||M.minFilter===Fa||M.minFilter===co||M.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,G[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,G[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,G[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==co&&M.minFilter!==Wn||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Fe(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,ce=d.get($);ce===void 0&&(ce={},d.set($,ce));let ee=q(M);if(ee!==A.__cacheKey){ce[ee]===void 0&&(ce[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ce[ee].usedTimes++;let Ue=ce[A.__cacheKey];Ue!==void 0&&(ce[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(M)),A.__cacheKey=ee,A.__webglTexture=ce[ee].texture}return k}function X(A,M,k){return Math.floor(Math.floor(A/k)/M)}function ue(A,M,k,$){let ee=A.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,$,M.data);else{ee.sort((pe,we)=>pe.start-we.start);let Ue=0;for(let pe=1;pe<ee.length;pe++){let we=ee[Ue],He=ee[pe],Ne=we.start+we.count,be=X(He.start,M.width,4),Je=X(we.start,M.width,4);He.start<=Ne+1&&be===Je&&X(He.start+He.count-1,M.width,4)===be?we.count=Math.max(we.count,He.start+He.count-we.start):(++Ue,ee[Ue]=He)}ee.length=Ue+1;let ye=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let pe=0,we=ee.length;pe<we;pe++){let He=ee[pe],Ne=Math.floor(He.start/4),be=Math.ceil(He.count/4),Je=Ne%M.width,D=Math.floor(Ne/M.width),xe=be,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Je,D,xe,ve,k,$,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ye),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function V(A,M,k){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let ce=Fe(A,M),ee=M.source;t.bindTexture($,A.__webglTexture,n.TEXTURE0+k);let Ue=i.get(ee);if(ee.version!==Ue.__version||ce===!0){t.activeTexture(n.TEXTURE0+k);let ye=it.getPrimaries(it.workingColorSpace),Pe=M.colorSpace===Dn?null:it.getPrimaries(M.colorSpace),Le=M.colorSpace===Dn||ye===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let pe=x(M.image,!1,s.maxTextureSize);pe=Ee(M,pe);let we=r.convert(M.format,M.colorSpace),He=r.convert(M.type),Ne=v(M.internalFormat,we,He,M.colorSpace,M.isVideoTexture);Te($,M);let be,Je=M.mipmaps,D=M.isVideoTexture!==!0,xe=Ue.__version===void 0||ce===!0,ve=ee.dataReady,Ce=C(M,pe);if(M.isDepthTexture)Ne=_(M.format===ar,M.type),xe&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ne,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,we,He,null));else if(M.isDataTexture)if(Je.length>0){D&&xe&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,Je[0].width,Je[0].height);for(let me=0,le=Je.length;me<le;me++)be=Je[me],D?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,be.width,be.height,we,He,be.data):t.texImage2D(n.TEXTURE_2D,me,Ne,be.width,be.height,0,we,He,be.data);M.generateMipmaps=!1}else D?(xe&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,pe.width,pe.height),ve&&ue(M,pe,we,He)):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,we,He,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ne,Je[0].width,Je[0].height,pe.depth);for(let me=0,le=Je.length;me<le;me++)if(be=Je[me],M.format!==vn)if(we!==null)if(D){if(ve)if(M.layerUpdates.size>0){let De=Kl(be.width,be.height,M.format,M.type);for(let qe of M.layerUpdates){let ht=be.data.subarray(qe*De/be.data.BYTES_PER_ELEMENT,(qe+1)*De/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,qe,be.width,be.height,1,we,ht)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,we,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Ne,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,we,He,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Ne,be.width,be.height,pe.depth,0,we,He,be.data)}else{D&&xe&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,Je[0].width,Je[0].height);for(let me=0,le=Je.length;me<le;me++)be=Je[me],M.format!==vn?we!==null?D?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,be.width,be.height,we,He,be.data):t.texImage2D(n.TEXTURE_2D,me,Ne,be.width,be.height,0,we,He,be.data)}else if(M.isDataArrayTexture)if(D){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ne,pe.width,pe.height,pe.depth),ve)if(M.layerUpdates.size>0){let me=Kl(pe.width,pe.height,M.format,M.type);for(let le of M.layerUpdates){let De=pe.data.subarray(le*me/pe.data.BYTES_PER_ELEMENT,(le+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,pe.width,pe.height,1,we,He,De)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,He,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,pe.width,pe.height,pe.depth,0,we,He,pe.data);else if(M.isData3DTexture)D?(xe&&t.texStorage3D(n.TEXTURE_3D,Ce,Ne,pe.width,pe.height,pe.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,He,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,pe.width,pe.height,pe.depth,0,we,He,pe.data);else if(M.isFramebufferTexture){if(xe)if(D)t.texStorage2D(n.TEXTURE_2D,Ce,Ne,pe.width,pe.height);else{let me=pe.width,le=pe.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,Ne,me,le,0,we,He,null),me>>=1,le>>=1}}else if(Je.length>0){if(D&&xe){let me=Re(Je[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ne,me.width,me.height)}for(let me=0,le=Je.length;me<le;me++)be=Je[me],D?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,we,He,be):t.texImage2D(n.TEXTURE_2D,me,Ne,we,He,be);M.generateMipmaps=!1}else if(D){if(xe){let me=Re(pe);t.texStorage2D(n.TEXTURE_2D,Ce,Ne,me.width,me.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,He,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ne,we,He,pe);g(M)&&p($),Ue.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function te(A,M,k){if(M.image.length!==6)return;let $=Fe(A,M),ce=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let ee=i.get(ce);if(ce.version!==ee.__version||$===!0){t.activeTexture(n.TEXTURE0+k);let Ue=it.getPrimaries(it.workingColorSpace),ye=M.colorSpace===Dn?null:it.getPrimaries(M.colorSpace),Pe=M.colorSpace===Dn||Ue===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Le=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,we=[];for(let le=0;le<6;le++)!Le&&!pe?we[le]=x(M.image[le],!0,s.maxCubemapSize):we[le]=pe?M.image[le].image:M.image[le],we[le]=Ee(M,we[le]);let He=we[0],Ne=r.convert(M.format,M.colorSpace),be=r.convert(M.type),Je=v(M.internalFormat,Ne,be,M.colorSpace),D=M.isVideoTexture!==!0,xe=ee.__version===void 0||$===!0,ve=ce.dataReady,Ce=C(M,He);Te(n.TEXTURE_CUBE_MAP,M);let me;if(Le){D&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Je,He.width,He.height);for(let le=0;le<6;le++){me=we[le].mipmaps;for(let De=0;De<me.length;De++){let qe=me[De];M.format!==vn?Ne!==null?D?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,qe.width,qe.height,Ne,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,qe.width,qe.height,Ne,be,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,qe.width,qe.height,0,Ne,be,qe.data)}}}else{if(me=M.mipmaps,D&&xe){me.length>0&&Ce++;let le=Re(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Je,le.width,le.height)}for(let le=0;le<6;le++)if(pe){D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,we[le].width,we[le].height,Ne,be,we[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,we[le].width,we[le].height,0,Ne,be,we[le].data);for(let De=0;De<me.length;De++){let ht=me[De].image[le].image;D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,ht.width,ht.height,Ne,be,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,ht.width,ht.height,0,Ne,be,ht.data)}}else{D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ne,be,we[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Ne,be,we[le]);for(let De=0;De<me.length;De++){let qe=me[De];D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,Ne,be,qe.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,Ne,be,qe.image[le])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function _e(A,M,k,$,ce,ee){let Ue=r.convert(k.format,k.colorSpace),ye=r.convert(k.type),Pe=v(k.internalFormat,Ue,ye,k.colorSpace),Le=i.get(M),pe=i.get(k);if(pe.__renderTarget=M,!Le.__hasExternalTextures){let we=Math.max(1,M.width>>ee),He=Math.max(1,M.height>>ee);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ee,Pe,we,He,M.depth,0,Ue,ye,null):t.texImage2D(ce,ee,Pe,we,He,0,Ue,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Q(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ce,pe.__webglTexture,0,ie(M)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ce,pe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(A,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let $=M.depthTexture,ce=$&&$.isDepthTexture?$.type:null,ee=_(M.stencilBuffer,ce),Ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=ie(M);Q(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ee,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,A)}else{let $=M.textures;for(let ce=0;ce<$.length;ce++){let ee=$[ce],Ue=r.convert(ee.format,ee.colorSpace),ye=r.convert(ee.type),Pe=v(ee.internalFormat,Ue,ye,ee.colorSpace),Le=ie(M);k&&Q(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,M.width,M.height):Q(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let ce=$.__webglTexture,ee=ie(M);if(M.depthTexture.format===Zs)Q(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(M.depthTexture.format===ar)Q(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Oe(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",ce)};$.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=$}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=A.texture.mipmaps;$&&$.length>0?he(M.__webglFramebuffer[0],A):he(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),de(M.__webglDepthbuffer[$],A,!1);else{let ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}else{let $=A.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),de(M.__webglDepthbuffer,A,!1);else{let ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(A,M,k){let $=i.get(A);M!==void 0&&_e($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Oe(A)}function T(A){let M=A.texture,k=i.get(A),$=i.get(M);A.addEventListener("dispose",I);let ce=A.textures,ee=A.isWebGLCubeRenderTarget===!0,Ue=ce.length>1;if(Ue||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,o.memory.textures++),ee){k.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ye]=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)k.__webglFramebuffer[ye][Pe]=n.createFramebuffer()}else k.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)k.__webglFramebuffer[ye]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ye=0,Pe=ce.length;ye<Pe;ye++){let Le=i.get(ce[ye]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Q(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){let Pe=ce[ye];k.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ye]);let Le=r.convert(Pe.format,Pe.colorSpace),pe=r.convert(Pe.type),we=v(Pe.internalFormat,Le,pe,Pe.colorSpace,A.isXRRenderTarget===!0),He=ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,we,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,k.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),de(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Te(n.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)_e(k.__webglFramebuffer[ye][Pe],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe);else _e(k.__webglFramebuffer[ye],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,Pe=ce.length;ye<Pe;ye++){let Le=ce[ye],pe=i.get(Le),we=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(we=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),Te(we,Le),_e(k.__webglFramebuffer,A,Le,n.COLOR_ATTACHMENT0+ye,we,0),g(Le)&&p(we)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,$.__webglTexture),Te(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)_e(k.__webglFramebuffer[Pe],A,M,n.COLOR_ATTACHMENT0,ye,Pe);else _e(k.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ye,0);g(M)&&p(ye),t.unbindTexture()}A.depthBuffer&&Oe(A)}function O(A){let M=A.textures;for(let k=0,$=M.length;k<$;k++){let ce=M[k];if(g(ce)){let ee=y(A),Ue=i.get(ce).__webglTexture;t.bindTexture(ee,Ue),p(ee),t.unbindTexture()}}}let U=[],B=[];function Z(A){if(A.samples>0){if(Q(A)===!1){let M=A.textures,k=A.width,$=A.height,ce=n.COLOR_BUFFER_BIT,ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(A),ye=M.length>1;if(ye)for(let Le=0;Le<M.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Pe=A.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<M.length;Le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let pe=i.get(M[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,k,$,0,0,k,$,ce,n.NEAREST),c===!0&&(U.length=0,B.length=0,U.push(n.COLOR_ATTACHMENT0+Le),A.depthBuffer&&A.resolveDepthBuffer===!1&&(U.push(ee),B.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let Le=0;Le<M.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let pe=i.get(M[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ie(A){return Math.min(s.maxSamples,A.samples)}function Q(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ne(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Ee(A,M){let k=A.colorSpace,$=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ns&&k!==Dn&&(it.getTransfer(k)===ct?($!==vn||ce!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=Xe,this.setupRenderTarget=T,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Q}function Hy(n,e){function t(i,s=Dn){let r,o=it.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ol)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nl)return n.BYTE;if(i===Fl)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Oa)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===kl)return n.ALPHA;if(i===zl)return n.RGB;if(i===vn)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===za)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===Vl)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===lo||i===uo||i===ho||i===fo)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ja||i===$a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Ja)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ka||i===ja||i===Qa||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===cc||i===lc||i===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===dc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===gc||i===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:Gy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ai{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new uu,p={},y=t.getContextAttributes(),v=null,_=null,C=[],E=[],I=new fe,P=null,S=new Rt;S.viewport=new at;let b=new Rt;b.viewport=new at;let R=[S,b],N=new wa,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=C[V];return te===void 0&&(te=new Ks,C[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=C[V];return te===void 0&&(te=new Ks,C[V]=te),te.getGripSpace()},this.getHand=function(V){let te=C[V];return te===void 0&&(te=new Ks,C[V]=te),te.getHandSpace()};function J(V){let te=E.indexOf(V.inputSource);if(te===-1)return;let _e=C[te];_e!==void 0&&(_e.update(V.inputSource,V.frame,l||o),_e.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",se);for(let V=0;V<C.length;V++){let te=E[V];te!==null&&(E[V]=null,C[V].disconnect(te))}F=null,q=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(v),f=null,d=null,h=null,s=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,de=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?ar:Zs,de=y.stencil?or:Di);let Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new hn(d.textureWidth,d.textureHeight,{format:vn,type:pn,depthTexture:new rs(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new hn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(V){for(let te=0;te<V.removed.length;te++){let _e=V.removed[te],de=E.indexOf(_e);de>=0&&(E[de]=null,C[de].disconnect(_e))}for(let te=0;te<V.added.length;te++){let _e=V.added[te],de=E.indexOf(_e);if(de===-1){for(let Oe=0;Oe<C.length;Oe++)if(Oe>=E.length){E.push(_e),de=Oe;break}else if(E[Oe]===null){E[Oe]=_e,de=Oe;break}if(de===-1)break}let he=C[de];he&&he.connect(_e)}}let W=new L,G=new L;function re(V,te,_e){W.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(_e.matrixWorld);let de=W.distanceTo(G),he=te.projectionMatrix.elements,Oe=_e.projectionMatrix.elements,Xe=he[14]/(he[10]-1),T=he[14]/(he[10]+1),O=(he[9]+1)/he[5],U=(he[9]-1)/he[5],B=(he[8]-1)/he[0],Z=(Oe[8]+1)/Oe[0],ie=Xe*B,Q=Xe*Z,ne=de/(-B+Z),Ee=ne*-B;if(te.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ee),V.translateZ(ne),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),he[10]===-1)V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Re=Xe+ne,A=T+ne,M=ie-Ee,k=Q+(de-Ee),$=O*T/A*Re,ce=U*T/A*Re;V.projectionMatrix.makePerspective(M,k,$,ce,Re,A),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function oe(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let te=V.near,_e=V.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),N.near=b.near=S.near=te,N.far=b.far=S.far=_e,(F!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,q=N.far),N.layers.mask=V.layers.mask|6,S.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let de=V.parent,he=N.cameras;oe(N,de);for(let Oe=0;Oe<he.length;Oe++)oe(he[Oe],de);he.length===2?re(N,S,b):N.projectionMatrix.copy(S.projectionMatrix),Te(V,N,de)};function Te(V,te,_e){_e===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(_e.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=is*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let Fe=null;function X(V,te){if(u=te.getViewerPose(l||o),m=te,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let de=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let T=0;T<_e.length;T++){let O=_e[T],U=null;if(f!==null)U=f.getViewport(O);else{let Z=h.getViewSubImage(d,O);U=Z.viewport,T===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let B=R[T];B===void 0&&(B=new Rt,B.layers.enable(T),B.viewport=new at,R[T]=B),B.matrix.fromArray(O.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(O.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(U.x,U.y,U.width,U.height),T===0&&(N.matrix.copy(B.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(B)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let T=h.getDepthInformation(_e[0]);T&&T.isValid&&T.texture&&g.init(T,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let T=0;T<_e.length;T++){let O=_e[T].camera;if(O){let U=p[O];U||(U=new Xr,p[O]=U);let B=h.getCameraImage(O);U.sourceTexture=B}}}}for(let _e=0;_e<C.length;_e++){let de=E[_e],he=C[_e];de!==null&&he!==void 0&&he.update(de,te,l||o)}Fe&&Fe(V,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let ue=new jd;ue.setAnimationLoop(X),this.setAnimationLoop=function(V){Fe=V},this.dispose=function(){}}},xs=new en,Xy=new tt;function qy(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Yl(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,xs.copy(_),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(xs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",g));let C=v.program;i.updateUBOMapping(y,C);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),C=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],_=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,I=_.length;E<I;E++){let P=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=P.length;S<b;S++){let R=P[S];if(f(R,E,S,C)===!0){let N=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],q=0;for(let J=0;J<F.length;J++){let Y=F[J],se=x(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,N+q,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,q),q+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,v,_,C){let E=y.value,I=v+"_"+_;if(C[I]===void 0)return typeof E=="number"||typeof E=="boolean"?C[I]=E:C[I]=E.clone(),!0;{let P=C[I];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[I]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,C=16;for(let I=0,P=v.length;I<P;I++){let S=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,R=S.length;b<R;b++){let N=S[b],F=Array.isArray(N.value)?N.value:[N.value];for(let q=0,J=F.length;q<J;q++){let Y=F[q],se=x(Y),W=_%C,G=W%se.boundary,re=W+G;_+=G,re!==0&&C-re<se.storage&&(_+=C-re),N.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=se.storage}}}let E=_%C;return E>0&&(_+=C-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Sc=class{constructor(e={}){let{canvas:t=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=Lt;let E=0,I=0,P=null,S=-1,b=null,R=new at,N=new at,F=null,q=new Ge(0),J=0,Y=t.width,se=t.height,W=1,G=null,re=null,oe=new at(0,0,Y,se),Te=new at(0,0,Y,se),Fe=!1,X=new Qs,ue=!1,V=!1,te=new tt,_e=new L,de=new at,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Xe(){return P===null?W:1}let T=i;function O(w,z){return t.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",me,!1),T===null){let z="webgl2";if(T=O(z,w),T===null)throw O(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let U,B,Z,ie,Q,ne,Ee,Re,A,M,k,$,ce,ee,Ue,ye,Pe,Le,pe,we,He,Ne,be,Je;function D(){U=new h_(T),U.init(),Ne=new Hy(T,U),B=new s_(T,U,e,Ne),Z=new zy(T,U),B.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ie=new p_(T),Q=new Ay,ne=new Vy(T,U,Z,Q,B,Ne,ie),Ee=new o_(_),Re=new u_(_),A=new vg(T),be=new n_(T,A),M=new d_(T,A,ie,be),k=new g_(T,M,A,ie),pe=new m_(T,B,ne),ye=new r_(Q),$=new Ey(_,Ee,Re,U,B,be,ye),ce=new qy(_,Q),ee=new Ry,Ue=new Ny(U),Le=new t_(_,Ee,Re,Z,k,f,c),Pe=new By(_,k,B),Je=new Yy(T,ie,B,Z),we=new i_(T,U,ie),He=new f_(T,U,ie),ie.programs=$.programs,_.capabilities=B,_.extensions=U,_.properties=Q,_.renderLists=ee,_.shadowMap=Pe,_.state=Z,_.info=ie}D();let xe=new hu(_,T);this.xr=xe,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=U.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=U.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(Y,se,!1))},this.getSize=function(w){return w.set(Y,se)},this.setSize=function(w,z,K=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,se=z,t.width=Math.floor(w*W),t.height=Math.floor(z*W),K===!0&&(t.style.width=w+"px",t.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Y*W,se*W).floor()},this.setDrawingBufferSize=function(w,z,K){Y=w,se=z,W=K,t.width=Math.floor(w*K),t.height=Math.floor(z*K),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,z,K,j){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,z,K,j),Z.viewport(R.copy(oe).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Te)},this.setScissor=function(w,z,K,j){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,z,K,j),Z.scissor(N.copy(Te).multiplyScalar(W).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(w){Z.setScissorTest(Fe=w)},this.setOpaqueSort=function(w){G=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,K=!0){let j=0;if(w){let H=!1;if(P!==null){let ge=P.texture.format;H=ge===Ga||ge===Ha||ge===Va}if(H){let ge=P.texture.type,Se=ge===pn||ge===Di||ge===rr||ge===or||ge===Ba||ge===ka,Ie=Le.getClearColor(),Ae=Le.getClearAlpha(),Ve=Ie.r,We=Ie.g,Be=Ie.b;Se?(m[0]=Ve,m[1]=We,m[2]=Be,m[3]=Ae,T.clearBufferuiv(T.COLOR,0,m)):(x[0]=Ve,x[1]=We,x[2]=Be,x[3]=Ae,T.clearBufferiv(T.COLOR,0,x))}else j|=T.COLOR_BUFFER_BIT}z&&(j|=T.DEPTH_BUFFER_BIT),K&&(j|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Le.dispose(),ee.dispose(),Ue.dispose(),Q.dispose(),Ee.dispose(),Re.dispose(),k.dispose(),be.dispose(),Je.dispose(),$.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Bn),xe.removeEventListener("sessionend",ku),Gi.stop()};function ve(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=ie.autoReset,z=Pe.enabled,K=Pe.autoUpdate,j=Pe.needsUpdate,H=Pe.type;D(),ie.autoReset=w,Pe.enabled=z,Pe.autoUpdate=K,Pe.needsUpdate=j,Pe.type=H}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let z=w.target;z.removeEventListener("dispose",le),De(z)}function De(w){qe(w),Q.remove(w)}function qe(w){let z=Q.get(w).programs;z!==void 0&&(z.forEach(function(K){$.releaseProgram(K)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,K,j,H,ge){z===null&&(z=he);let Se=H.isMesh&&H.matrixWorld.determinant()<0,Ie=Rp(w,z,K,j,H);Z.setMaterial(j,Se);let Ae=K.index,Ve=1;if(j.wireframe===!0){if(Ae=M.getWireframeAttribute(K),Ae===void 0)return;Ve=2}let We=K.drawRange,Be=K.attributes.position,je=We.start*Ve,lt=(We.start+We.count)*Ve;ge!==null&&(je=Math.max(je,ge.start*Ve),lt=Math.min(lt,(ge.start+ge.count)*Ve)),Ae!==null?(je=Math.max(je,0),lt=Math.min(lt,Ae.count)):Be!=null&&(je=Math.max(je,0),lt=Math.min(lt,Be.count));let _t=lt-je;if(_t<0||_t===1/0)return;be.setup(H,j,Ie,K,Ae);let dt,ut=we;if(Ae!==null&&(dt=A.get(Ae),ut=He,ut.setIndex(dt)),H.isMesh)j.wireframe===!0?(Z.setLineWidth(j.wireframeLinewidth*Xe()),ut.setMode(T.LINES)):ut.setMode(T.TRIANGLES);else if(H.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),Z.setLineWidth(ze*Xe()),H.isLineSegments?ut.setMode(T.LINES):H.isLineLoop?ut.setMode(T.LINE_LOOP):ut.setMode(T.LINE_STRIP)}else H.isPoints?ut.setMode(T.POINTS):H.isSprite&&ut.setMode(T.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))ut.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ze=H._multiDrawStarts,pt=H._multiDrawCounts,st=H._multiDrawCount,an=Ae?A.get(Ae).bytesPerElement:1,Rs=Q.get(j).currentProgram.getUniforms();for(let cn=0;cn<st;cn++)Rs.setValue(T,"_gl_DrawID",cn),ut.render(ze[cn]/an,pt[cn])}else if(H.isInstancedMesh)ut.renderInstances(je,_t,H.count);else if(K.isInstancedBufferGeometry){let ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,pt=Math.min(K.instanceCount,ze);ut.renderInstances(je,_t,pt)}else ut.render(je,_t)};function ht(w,z,K){w.transparent===!0&&w.side===Gn&&w.forceSinglePass===!1?(w.side=Ut,w.needsUpdate=!0,So(w,z,K),w.side=oi,w.needsUpdate=!0,So(w,z,K),w.side=Gn):So(w,z,K)}this.compile=function(w,z,K=null){K===null&&(K=w),p=Ue.get(K),p.init(z),v.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==K&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let j=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Se=0;Se<ge.length;Se++){let Ie=ge[Se];ht(Ie,K,H),j.add(Ie)}else ht(ge,K,H),j.add(ge)}),p=v.pop(),j},this.compileAsync=function(w,z,K=null){let j=this.compile(w,z,K);return new Promise(H=>{function ge(){if(j.forEach(function(Se){Q.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){H(w);return}setTimeout(ge,10)}U.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ot=null;function jn(w){ot&&ot(w)}function Bn(){Gi.stop()}function ku(){Gi.start()}let Gi=new jd;Gi.setAnimationLoop(jn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(w){ot=w,xe.setAnimationLoop(w),w===null?Gi.stop():Gi.start()},xe.addEventListener("sessionstart",Bn),xe.addEventListener("sessionend",ku),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(z),z=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,P),p=Ue.get(w,v.length),p.init(z),v.push(p),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(te,Rn,z.reversedDepth),V=this.localClippingEnabled,ue=ye.init(this.clippingPlanes,V),g=ee.get(w,y.length),g.init(),y.push(g),xe.enabled===!0&&xe.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&Bc(ge,z,-1/0,_.sortObjects)}Bc(w,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(G,re),Oe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Oe&&Le.addToRenderList(g,w),this.info.render.frame++,ue===!0&&ye.beginShadows();let K=p.state.shadowsArray;Pe.render(K,w,z),ue===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,H=g.transmissive;if(p.setupLights(),z.isArrayCamera){let ge=z.cameras;if(H.length>0)for(let Se=0,Ie=ge.length;Se<Ie;Se++){let Ae=ge[Se];Vu(j,H,w,Ae)}Oe&&Le.render(w);for(let Se=0,Ie=ge.length;Se<Ie;Se++){let Ae=ge[Se];zu(g,w,Ae,Ae.viewport)}}else H.length>0&&Vu(j,H,w,z),Oe&&Le.render(w),zu(g,w,z);P!==null&&I===0&&(ne.updateMultisampleRenderTarget(P),ne.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,z),be.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ue===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Bc(w,z,K,j){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){j&&de.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let Se=k.update(w),Ie=w.material;Ie.visible&&g.push(w,Se,Ie,K,de.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let Se=k.update(w),Ie=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),de.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),de.copy(Se.boundingSphere.center)),de.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(Ie)){let Ae=Se.groups;for(let Ve=0,We=Ae.length;Ve<We;Ve++){let Be=Ae[Ve],je=Ie[Be.materialIndex];je&&je.visible&&g.push(w,Se,je,K,de.z,Be)}}else Ie.visible&&g.push(w,Se,Ie,K,de.z,null)}}let ge=w.children;for(let Se=0,Ie=ge.length;Se<Ie;Se++)Bc(ge[Se],z,K,j)}function zu(w,z,K,j){let H=w.opaque,ge=w.transmissive,Se=w.transparent;p.setupLightsView(K),ue===!0&&ye.setGlobalState(_.clippingPlanes,K),j&&Z.viewport(R.copy(j)),H.length>0&&bo(H,z,K),ge.length>0&&bo(ge,z,K),Se.length>0&&bo(Se,z,K),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Vu(w,z,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new hn(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?Ui:pn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ge=p.state.transmissionRenderTarget[j.id],Se=j.viewport||R;ge.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ae=_.getActiveCubeFace(),Ve=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(q),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&Le.render(K);let We=_.toneMapping;_.toneMapping=di;let Be=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ue===!0&&ye.setGlobalState(_.clippingPlanes,j),bo(w,K,j),ne.updateMultisampleRenderTarget(ge),ne.updateRenderTargetMipmap(ge),U.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let lt=0,_t=z.length;lt<_t;lt++){let dt=z[lt],ut=dt.object,ze=dt.geometry,pt=dt.material,st=dt.group;if(pt.side===Gn&&ut.layers.test(j.layers)){let an=pt.side;pt.side=Ut,pt.needsUpdate=!0,Hu(ut,K,j,ze,pt,st),pt.side=an,pt.needsUpdate=!0,je=!0}}je===!0&&(ne.updateMultisampleRenderTarget(ge),ne.updateRenderTargetMipmap(ge))}_.setRenderTarget(Ie,Ae,Ve),_.setClearColor(q,J),Be!==void 0&&(j.viewport=Be),_.toneMapping=We}function bo(w,z,K){let j=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ge=w.length;H<ge;H++){let Se=w[H],Ie=Se.object,Ae=Se.geometry,Ve=Se.group,We=Se.material;We.allowOverride===!0&&j!==null&&(We=j),Ie.layers.test(K.layers)&&Hu(Ie,z,K,Ae,We,Ve)}}function Hu(w,z,K,j,H,ge){w.onBeforeRender(_,z,K,j,H,ge),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(_,z,K,j,w,ge),H.transparent===!0&&H.side===Gn&&H.forceSinglePass===!1?(H.side=Ut,H.needsUpdate=!0,_.renderBufferDirect(K,z,j,H,w,ge),H.side=oi,H.needsUpdate=!0,_.renderBufferDirect(K,z,j,H,w,ge),H.side=Gn):_.renderBufferDirect(K,z,j,H,w,ge),w.onAfterRender(_,z,K,j,H,ge)}function So(w,z,K){z.isScene!==!0&&(z=he);let j=Q.get(w),H=p.state.lights,ge=p.state.shadowsArray,Se=H.state.version,Ie=$.getParameters(w,H.state,ge,z,K),Ae=$.getProgramCacheKey(Ie),Ve=j.programs;j.environment=w.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(w.isMeshStandardMaterial?Re:Ee).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",le),Ve=new Map,j.programs=Ve);let We=Ve.get(Ae);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Se)return Wu(w,Ie),We}else Ie.uniforms=$.getUniforms(w),w.onBeforeCompile(Ie,_),We=$.acquireProgram(Ie,Ae),Ve.set(Ae,We),j.uniforms=Ie.uniforms;let Be=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=ye.uniform),Wu(w,Ie),j.needsLights=Pp(w),j.lightsStateVersion=Se,j.needsLights&&(Be.ambientLightColor.value=H.state.ambient,Be.lightProbe.value=H.state.probe,Be.directionalLights.value=H.state.directional,Be.directionalLightShadows.value=H.state.directionalShadow,Be.spotLights.value=H.state.spot,Be.spotLightShadows.value=H.state.spotShadow,Be.rectAreaLights.value=H.state.rectArea,Be.ltc_1.value=H.state.rectAreaLTC1,Be.ltc_2.value=H.state.rectAreaLTC2,Be.pointLights.value=H.state.point,Be.pointLightShadows.value=H.state.pointShadow,Be.hemisphereLights.value=H.state.hemi,Be.directionalShadowMap.value=H.state.directionalShadowMap,Be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Be.spotShadowMap.value=H.state.spotShadowMap,Be.spotLightMatrix.value=H.state.spotLightMatrix,Be.spotLightMap.value=H.state.spotLightMap,Be.pointShadowMap.value=H.state.pointShadowMap,Be.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function Gu(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Wu(w,z){let K=Q.get(w);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Rp(w,z,K,j,H){z.isScene!==!0&&(z=he),ne.resetTextureUnits();let ge=z.fog,Se=j.isMeshStandardMaterial?z.environment:null,Ie=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ns,Ae=(j.isMeshStandardMaterial?Re:Ee).get(j.envMap||Se),Ve=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,We=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Be=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,lt=!!K.morphAttributes.color,_t=di;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=_.toneMapping);let dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=dt!==void 0?dt.length:0,ze=Q.get(j),pt=p.state.lights;if(ue===!0&&(V===!0||w!==b)){let Ht=w===b&&j.id===S;ye.setState(j,w,Ht)}let st=!1;j.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==pt.state.version||ze.outputColorSpace!==Ie||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Ae||j.fog===!0&&ze.fog!==ge||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ye.numPlanes||ze.numIntersection!==ye.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==We||ze.morphTargets!==Be||ze.morphNormals!==je||ze.morphColors!==lt||ze.toneMapping!==_t||ze.morphTargetsCount!==ut)&&(st=!0):(st=!0,ze.__version=j.version);let an=ze.currentProgram;st===!0&&(an=So(j,z,H));let Rs=!1,cn=!1,yr=!1,mt=an.getUniforms(),gn=ze.uniforms;if(Z.useProgram(an.program)&&(Rs=!0,cn=!0,yr=!0),j.id!==S&&(S=j.id,cn=!0),Rs||b!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(T,"projectionMatrix",w.projectionMatrix),mt.setValue(T,"viewMatrix",w.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(T,_e.setFromMatrixPosition(w.matrixWorld)),B.logarithmicDepthBuffer&&mt.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&mt.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,cn=!0,yr=!0)}if(H.isSkinnedMesh){mt.setOptional(T,H,"bindMatrix"),mt.setOptional(T,H,"bindMatrixInverse");let Ht=H.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(T,"boneTexture",Ht.boneTexture,ne))}H.isBatchedMesh&&(mt.setOptional(T,H,"batchingTexture"),mt.setValue(T,"batchingTexture",H._matricesTexture,ne),mt.setOptional(T,H,"batchingIdTexture"),mt.setValue(T,"batchingIdTexture",H._indirectTexture,ne),mt.setOptional(T,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(T,"batchingColorTexture",H._colorsTexture,ne));let xn=K.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&pe.update(H,K,an),(cn||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,mt.setValue(T,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(gn.envMap.value=Ae,gn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(gn.envMapIntensity.value=z.environmentIntensity),cn&&(mt.setValue(T,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Ip(gn,yr),ge&&j.fog===!0&&ce.refreshFogUniforms(gn,ge),ce.refreshMaterialUniforms(gn,j,W,se,p.state.transmissionRenderTarget[w.id]),ur.upload(T,Gu(ze),gn,ne)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ur.upload(T,Gu(ze),gn,ne),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&mt.setValue(T,"center",H.center),mt.setValue(T,"modelViewMatrix",H.modelViewMatrix),mt.setValue(T,"normalMatrix",H.normalMatrix),mt.setValue(T,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ht=j.uniformsGroups;for(let $t=0,kc=Ht.length;$t<kc;$t++){let Wi=Ht[$t];Je.update(Wi,an),Je.bind(Wi,an)}}return an}function Ip(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Pp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,z,K){let j=Q.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Q.get(w.texture).__webglTexture=z,Q.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let K=Q.get(w);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0};let Lp=T.createFramebuffer();this.setRenderTarget=function(w,z=0,K=0){P=w,E=z,I=K;let j=!0,H=null,ge=!1,Se=!1;if(w){let Ae=Q.get(w);if(Ae.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(T.FRAMEBUFFER,null),j=!1;else if(Ae.__webglFramebuffer===void 0)ne.setupRenderTarget(w);else if(Ae.__hasExternalTextures)ne.rebindTextures(w,Q.get(w.texture).__webglTexture,Q.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&Q.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(w)}}let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let We=Q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[z])?H=We[z][K]:H=We[z],ge=!0):w.samples>0&&ne.useMultisampledRTT(w)===!1?H=Q.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[K]:H=We,R.copy(w.viewport),N.copy(w.scissor),F=w.scissorTest}else R.copy(oe).multiplyScalar(W).floor(),N.copy(Te).multiplyScalar(W).floor(),F=Fe;if(K!==0&&(H=Lp),Z.bindFramebuffer(T.FRAMEBUFFER,H)&&j&&Z.drawBuffers(w,H),Z.viewport(R),Z.scissor(N),Z.setScissorTest(F),ge){let Ae=Q.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,K)}else if(Se){let Ae=z;for(let Ve=0;Ve<w.textures.length;Ve++){let We=Q.get(w.textures[Ve]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ve,We.__webglTexture,K,Ae)}}else if(w!==null&&K!==0){let Ae=Q.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ae.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(w,z,K,j,H,ge,Se,Ie=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){Z.bindFramebuffer(T.FRAMEBUFFER,Ae);try{let Ve=w.textures[Ie],We=Ve.format,Be=Ve.type;if(!B.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-j&&K>=0&&K<=w.height-H&&(w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ie),T.readPixels(z,K,j,H,Ne.convert(We),Ne.convert(Be),ge))}finally{let Ve=P!==null?Q.get(P).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,z,K,j,H,ge,Se,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(z>=0&&z<=w.width-j&&K>=0&&K<=w.height-H){Z.bindFramebuffer(T.FRAMEBUFFER,Ae);let Ve=w.textures[Ie],We=Ve.format,Be=Ve.type;if(!B.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,je),T.bufferData(T.PIXEL_PACK_BUFFER,ge.byteLength,T.STREAM_READ),w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ie),T.readPixels(z,K,j,H,Ne.convert(We),Ne.convert(Be),0);let lt=P!==null?Q.get(P).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,lt);let _t=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Md(T,_t,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,je),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ge),T.deleteBuffer(je),T.deleteSync(_t),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,K=0){let j=Math.pow(2,-K),H=Math.floor(w.image.width*j),ge=Math.floor(w.image.height*j),Se=z!==null?z.x:0,Ie=z!==null?z.y:0;ne.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,K,0,0,Se,Ie,H,ge),Z.unbindTexture()};let Dp=T.createFramebuffer(),Up=T.createFramebuffer();this.copyTextureToTexture=function(w,z,K=null,j=null,H=0,ge=null){ge===null&&(H!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let Se,Ie,Ae,Ve,We,Be,je,lt,_t,dt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(K!==null)Se=K.max.x-K.min.x,Ie=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,We=K.min.y,Be=K.isBox3?K.min.z:0;else{let xn=Math.pow(2,-H);Se=Math.floor(dt.width*xn),Ie=Math.floor(dt.height*xn),w.isDataArrayTexture?Ae=dt.depth:w.isData3DTexture?Ae=Math.floor(dt.depth*xn):Ae=1,Ve=0,We=0,Be=0}j!==null?(je=j.x,lt=j.y,_t=j.z):(je=0,lt=0,_t=0);let ut=Ne.convert(z.format),ze=Ne.convert(z.type),pt;z.isData3DTexture?(ne.setTexture3D(z,0),pt=T.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ne.setTexture2DArray(z,0),pt=T.TEXTURE_2D_ARRAY):(ne.setTexture2D(z,0),pt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,z.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,z.unpackAlignment);let st=T.getParameter(T.UNPACK_ROW_LENGTH),an=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Rs=T.getParameter(T.UNPACK_SKIP_PIXELS),cn=T.getParameter(T.UNPACK_SKIP_ROWS),yr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,dt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,dt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ve),T.pixelStorei(T.UNPACK_SKIP_ROWS,We),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Be);let mt=w.isDataArrayTexture||w.isData3DTexture,gn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let xn=Q.get(w),Ht=Q.get(z),$t=Q.get(xn.__renderTarget),kc=Q.get(Ht.__renderTarget);Z.bindFramebuffer(T.READ_FRAMEBUFFER,$t.__webglFramebuffer),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,kc.__webglFramebuffer);for(let Wi=0;Wi<Ae;Wi++)mt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Q.get(w).__webglTexture,H,Be+Wi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Q.get(z).__webglTexture,ge,_t+Wi)),T.blitFramebuffer(Ve,We,Se,Ie,je,lt,Se,Ie,T.DEPTH_BUFFER_BIT,T.NEAREST);Z.bindFramebuffer(T.READ_FRAMEBUFFER,null),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Q.has(w)){let xn=Q.get(w),Ht=Q.get(z);Z.bindFramebuffer(T.READ_FRAMEBUFFER,Dp),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,Up);for(let $t=0;$t<Ae;$t++)mt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,xn.__webglTexture,H,Be+$t):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,xn.__webglTexture,H),gn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ht.__webglTexture,ge,_t+$t):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ht.__webglTexture,ge),H!==0?T.blitFramebuffer(Ve,We,Se,Ie,je,lt,Se,Ie,T.COLOR_BUFFER_BIT,T.NEAREST):gn?T.copyTexSubImage3D(pt,ge,je,lt,_t+$t,Ve,We,Se,Ie):T.copyTexSubImage2D(pt,ge,je,lt,Ve,We,Se,Ie);Z.bindFramebuffer(T.READ_FRAMEBUFFER,null),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(pt,ge,je,lt,_t,Se,Ie,Ae,ut,ze,dt.data):z.isCompressedArrayTexture?T.compressedTexSubImage3D(pt,ge,je,lt,_t,Se,Ie,Ae,ut,dt.data):T.texSubImage3D(pt,ge,je,lt,_t,Se,Ie,Ae,ut,ze,dt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ge,je,lt,Se,Ie,ut,ze,dt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ge,je,lt,dt.width,dt.height,ut,dt.data):T.texSubImage2D(T.TEXTURE_2D,ge,je,lt,Se,Ie,ut,ze,dt);T.pixelStorei(T.UNPACK_ROW_LENGTH,st),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,an),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Rs),T.pixelStorei(T.UNPACK_SKIP_ROWS,cn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,yr),ge===0&&z.generateMipmaps&&T.generateMipmap(pt),Z.unbindTexture()},this.initRenderTarget=function(w){Q.get(w).__webglFramebuffer===void 0&&ne.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ne.setTextureCube(w,0):w.isData3DTexture?ne.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ne.setTexture2DArray(w,0):ne.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,Z.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Tc=class extends ss{constructor(){super();let e=new Pt;e.deleteAttribute("uv");let t=new xt({side:Ut}),i=new xt,s=new Pn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Wr(e,i,6),a=new bt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new et(e,fr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new et(e,fr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new et(e,fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new et(e,fr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new et(e,fr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new et(e,fr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fr(n){return new io({color:0,emissive:16777215,emissiveIntensity:n})}var mo=new L;function Mn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mo.copy(e),mo[i]=0,mo.normalize();let l=.5*o/(o+a),u=1-mo.angleTo(n)/c;return Math.sign(mo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ni=class n extends Pt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,u=new L(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new L,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[y+0]=Mn(x,l,"z","y",r,i),f[y+1]=1-Mn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-Mn(x,l,"z","y",r,i),f[y+1]=1-Mn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-Mn(x,l,"x","z",r,e),f[y+1]=Mn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[y+0]=1-Mn(x,l,"x","z",r,e),f[y+1]=1-Mn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[y+0]=1-Mn(x,l,"x","y",r,e),f[y+1]=1-Mn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=Mn(x,l,"x","y",r,e),f[y+1]=1-Mn(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function rf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=sf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=sf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function sf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new It(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var go=[-Math.PI/2,0,0],Nt=[Math.PI/2,0,0],mn=Math.PI*2,tn=(n,e,t)=>new L(n,e,t);function fu(n,e,t,i){let s=new St;return s.setAttribute("position",new rt(n,3)),s.setIndex(e),s.setAttribute("uv",new rt(t||new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),i&&(s.userData.tones=i),s}function zt(n,e=5,t=!1,i=0){let s=[],r=[],o=[],a=4*(e+1)+i*2;if(n.forEach(([c,l,u,h,d=1],f)=>{let m=Math.min(u,c/2-.001,l/2-.001);for(let x=0;x<4;x++){let g=(c/2-m)*(x===0||x===3?1:-1),p=(l/2-m)*(x<2?1:-1);for(let y=0;y<=e;y++){let v=(x+y/e)*mn/4;s.push(g+m*Math.cos(v),p+m*Math.sin(v),h),o.push(d)}if(x%2===0)for(let y=1;y<=i;y++)s.push(g*(1-2*y/(i+1)),(1-x)*l/2,h),o.push(d)}if(f)for(let x=0;x<a;++x){let g=(f-1)*a+x,p=(f-1)*a+(x+1)%a;r.push(g,p,g+a,g+a,p,p+a)}}),t&&i){let c=(n.length-1)*a;for(let l=0;l<a/2-1;l++){let u=c+l,h=c+a-1-l;r.push(u,u+1,h,h,u+1,h-1)}}else if(t){let c=(n.length-1)*a,l=s.length/3;s.push(0,0,n.at(-1)[3]),o.push(n.at(-1)[4]??1);for(let u=0;u<a;u++)r.push(c+u,c+(u+1)%a,l)}return fu(s,r,null,o)}function Nn(n,e,t=!1){if(typeof document>"u")return{};let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return{};t&&(s.fillStyle="#ffffff",s.fillRect(0,0,n,e));let r=new li(i);return r.colorSpace=Lt,r.anisotropy=4,{ctx:s,map:r}}function Zy(){let n=new Uint8Array(65536),e=127;for(let i=0;i<n.length;i+=4)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=n[i+1]=n[i+2]=234+Math.floor(22*e/4294967296),n[i+3]=255;let t=new Ii(n,128,128);return t.wrapS=t.wrapT=ts,t.generateMipmaps=!0,t.minFilter=Wn,t.magFilter=Dt,t.needsUpdate=!0,t}var Fi=class{constructor(){this.group=new jt,this.group.name="MAGIUS / Desk hardware",this.batches=new Map,this.mesh={},this.ink=Nn(2048,1024),this.labelID=0;let e=Zy(),t=Nn(768,320);if(t.ctx){let i=t.ctx;i.fillStyle="#efe6d9",i.fillRect(0,0,768,320);let s=42731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<3700;o++){let a=r()*329-4,c=r()*920-230;i.strokeStyle=r()<.52?"rgba(75,30,9,.16)":"rgba(255,251,242,.23)",i.beginPath(),i.lineWidth=.21+r()*.95;let l=r()*390;for(let u=0;u<l;u+=6)i.lineTo(c+u,a+Math.sin((c+u)*.021+a*.08)*1.6+Math.cos(u*.05)*.44);i.stroke()}t.map.wrapS=t.map.wrapT=ts,t.map.anisotropy=4}this.finish={veneerBody:{roughness:.425,map:t.map||null,bumpMap:t.map||null,bumpScale:17e-5},resin:{roughness:.52,map:e,bumpMap:e,bumpScale:12e-5},rubber:{roughness:.78},steel:{roughness:.32,metalness:.65},gold:{roughness:.24,metalness:.84,emissive:3283200,emissiveIntensity:.35},enamel:{roughness:.24,metalness:.24},bulb:{roughness:.3,emissive:16766369},jade:{roughness:.14,metalness:.1,emissive:1483363},pilot:{roughness:.22,emissive:16734224,emissiveIntensity:1.6},ink:{roughness:.64,map:this.ink.map,transparent:!0,depthWrite:!1}}}put(e,t,i,s=0,r=0,o=0,a){this.capture&&(t=this.capture),a&&(a.isQuaternion?e.applyQuaternion(a):e.applyMatrix4(new tt().makeRotationFromEuler(new en(...a)))),e.translate(s,r,o);let{position:c,uv:l}=e.attributes;if(e.index||e.setIndex(Array.from({length:c.count},(f,m)=>m)),t==="veneerBody")for(let f=0;f<c.count;f++)l.setXY(f,(c.getX(f)+.9*c.getZ(f))/640,(c.getY(f)-.6*c.getZ(f))/224);if(t==="resin")for(let f=0;f<c.count;f++){let m=c.getZ(f);l.setXY(f,(c.getX(f)+m*.71)/64,(c.getY(f)-m*.83)/64)}let u=new Ge(i),h=new It(new Float32Array(c.count*3),3),d=e.userData.tones;for(let f=0;f<c.count;f++){let m=d?.[f]??1;h.setXYZ(f,u.r*m,u.g*m,u.b*m)}e.setAttribute("color",h),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(e)}box(e,t,i,s,r,o,a,c,l=0,u){let h=l?new Ni(o,a,c,l>=6?3:1,l):new Pt(o,a,c);this.put(h,e,t,i,s,r,u)}turn(e,t,i,s,r,o,a,c=32){let l=new In(o.map(([u,h])=>new fe(u,h)),c);this.put(l,e,t,i,s,r,a)}tube(e,t,i,s,r=42,o=8){let a=new Vn(s.map(c=>tn(...c)));this.put(new ui(a,r,i,o),e,t)}mark(e,t,i,s,r,o,a,c,l=700){let u=this.ink.ctx;if(!u)return;let h=this.labelID++,d=h%8*256,f=Math.floor(h/8)*64;if(f>=1024)throw new RangeError("Panel label atlas full");u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.font=l+" 47px Arial, sans-serif";let m=Math.min(244,u.measureText(e).width+3);u.fillText(e,d+128,f+34,m);let x=new qt(o,a),g=x.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,(d+128+(g.getX(p)-.5)*m)/2048,1-(f+4+56*(1-g.getY(p)))/1024);this.put(x,"ink",t,i,s,r,c)}bake(){for(let[e,t]of this.batches){let i=rf(t);i.scale(.001,.001,.001);let s=new xt({vertexColors:!0,...this.finish[e]});s.name="Hardware / "+e;let r=new et(i,s);r.name=e,r.receiveShadow=!["bulb","pilot"].includes(e),r.castShadow=!["ink","bulb","pilot","jade"].includes(e),this.group.add(r),this.mesh[e]=r;for(let o of t)o.dispose()}this.mesh.veneerBody||this.finish.veneerBody.map?.dispose(),this.batches.clear()}};var Vt=2302758,qn=921617,yt=4605765,bn=12236200,vs=15458500,Jy=16760896;function gu(n,e,t,i,s,r,o){let a=s*.75,c=s*.071,l=(f,m,x=1)=>[s+f*2,a+f*2,c+f*.57,m,x];n.put(zt([l(19,3,.24),l(19,29,.55),l(18,35,.83),l(16,38),l(14,39),l(10,39),l(8,38.5),l(7.5,37,.68),l(7.5,26,.46)],10),"resin",r,t,i),n.put(zt([l(11.5,38.9),l(11,39.4),l(9.8,39.4),l(9.3,38.8)],10),"steel",o,t,i),n.put(zt([l(8,36,.5),l(7,37.5),l(6,37.4),l(0,34,.75),l(-1.3,32,.48),l(-1.3,17,.2)],10),"enamel",Vt,t,i),n.box("rubber",qn,t,i,10,s+15,a+15,10,4);let u=new qt(s,a,88,66),h=u.attributes.position;for(let f=0;f<h.count;f++){let m=h.getX(f),x=h.getY(f),g=Math.max(0,Math.abs(m)-s/2+c),p=Math.max(0,Math.abs(x)-a/2+c),y=Math.hypot(g,p)/c,v=y?y*c/Math.max(g,p):1,_=Math.max(0,(y-.72)/(v-.72)),C=y?(v-1)*_**1.5/y:0,E=m-Math.sign(m)*C*g,I=x-Math.sign(x)*C*p,P=-10*(E/(s/2))**2-8*(I/(a/2))**2;h.setXYZ(f,E*.001,I*.001,P*.001)}u.computeVertexNormals(),u.computeBoundingBox();let d=new et(u,e);return d.name="CRT / Phosphor",d.position.set(t*.001,i*.001,.04),d.userData.size={width:s/1e3,height:a/1e3},n.group.add(d),d}function af(n,e,t,i,s){let r=s/628,o=new tr;o.moveTo(-248,152),o.lineTo(248,152),o.bezierCurveTo(248,113,231,110,193,95),o.bezierCurveTo(145,7,69,-56,0,-55),o.bezierCurveTo(-69,-56,-145,7,-193,95),o.bezierCurveTo(-231,110,-248,113,-248,152);for(let h of[-1,1])for(let[d,f,m,x,g,p,y,v,_,C,E,I]of[[79,122,161,119,170,114,154,96,142,83,125,97],[66,100,89,49,103,27,116,44,131,62,97,77],[49,85,49,21,58,-4,71,5,87,16,65,50]]){let P=new os;P.moveTo(h*d,f),P.bezierCurveTo(h*m,x,h*g,p,h*y,v),P.bezierCurveTo(h*_,C,h*E,I,h*d,f),o.holes.push(P)}let a=new eo(o,{depth:16,bevelEnabled:!0,bevelSize:3,bevelThickness:3.5,bevelSegments:3,curveSegments:9}),c=n.staged?"medal":"gold";n.staged&&(n.finish.medal={roughness:.43,metalness:.66});let l=n.staged?9537394:Jy;n.put(a.scale(r,r,n.staged?r*1.6:r),c,l,e,t,i);let u=i+(n.staged?27:16)*r;n.turn(c,l,e,t,u,[[0,-314],[48,-314],[49,-311],[49,-297],[19,-278],[19,-260],[47,-236],[47,-223],[36,-54],[38,-51],[12,285],[9,304],[5,312],[0,314]].map(([h,d])=>[h*r,d*r]));for(let h=0;h<10;h++){let d=h*mn/10;n.tube(c,n.staged?l:4796943,3.7*r,[-220,-57].map(f=>{let m=r*(36+(-f-54)*.065);return[e+Math.sin(d)*m,t+f*r,u+Math.cos(d)*m]}),2,5)}}function cf(n,e,t,i,s=.4){n.turn("steel",yt,e,t,i,[[3.5,-.5],[3.4,.4],[2.4,1],[0,1]],Nt,12),n.box("rubber",qn,e,t,i+1.15,4.3,.75,.4,0,[0,0,s])}function xu(n,e,t,i){for(let s of[-e,e])for(let r of[t,-46])n.box("rubber",Vt,s,i/2,r,51,i,47,3)}function _u(n,e,t,i,s,r,o=6){for(let a=0;a<s;a++)n.box("rubber",Vt,e+o*(a-(s-1)/2),t,i,o*.53,.6,r)}function $y(n,e,t,i,s,r,o=4.35){let a=s*o+7,c=r*o+7;n.box("rubber",qn,e,t,i-1,a+3,c+3,2.5,1),n.box("resin",yt,e,t,i,a,c,2,.9);let l=new In([[1.73,1.01],[1.4,1.29],[1.15,1.07],[0,1.07]].map(h=>new fe(...h)),8);l.rotateX(Math.PI/2);let u=Array.from({length:36},(h,d)=>[1.1,.66,.08,.025][d%4]);for(let h=0;h<r;h++)for(let d=0;d<s;d++){let f=l.clone();f.userData.tones=u,n.put(f,"rubber",yt,e+(d-(s-1)/2)*o,t+(h-(r-1)/2)*o,i)}l.dispose()}function pu(n,e,t,i,s,r,o=!1){let a=o?20:13;n.turn("steel",bn,e,t,i,[[s+3,0],[s+3,1],[s+2,2],[s,2],[s,0]],Nt),n.staged&&(n.capture=o?"size":e===232?"font":"phosphor",n.finish[n.capture]={roughness:.33,metalness:.36},r=0),n.turn("resin",Vt,e,t,i,[[s-1,0],[s,4],[s,a-2],[s-1.5,a],[0,a]],Nt,48);let c=o?48:24;for(let l=0;l<c;++l){let u=mn*l/c;n.box("resin",yt,e+Math.sin(u)*s,t+Math.cos(u)*s,i+a/2+1,1.08,.95,a-6,0,[0,0,-u])}n.turn("steel",o?bn:8750719,e,t,i+a,[[s*.83,0],[s*.79,1.5],[s*.68,1.85],[0,1.85]],Nt,40),o&&n.turn("steel",yt,e,t,i+a,[[s*.63,1.8],[s*.62,2.5],[s*.6,2.8],[0,2.8]],Nt),n.box("resin",o?15972180:vs,e+Math.sin(r)*s*.59,t+Math.cos(r)*s*.59,i+a+2.7,2.25,s*.62,.95,.35,[0,0,-r]),n.capture=null;for(let l=0;l<12;++l){let u=(l-5.5)*(o?mn/12:.41),h=s+5.6;n.box("steel",bn,e+Math.sin(u)*h,t+Math.cos(u)*h,i+.34,l%3?.65:1.3,3,.55,0,[0,0,-u]),o&&n.mark(""+(l+1),vs,e+Math.sin(u)*(s+11),t+Math.cos(u)*(s+11),i+.48,l<9?3.5:6,7)}}function of(n,e,t){xu(n,223,-286,21),n.box("rubber",Vt,0,24,-152,540,17,303,6),n.box("resin",yt,0,249,-208,589,428,329,34),n.box("resin",Vt,0,246,-366,436,339,84,31),n.box("rubber",Vt,0,250,-95,617,452,49,18),n.box(n.staged?"veneerBody":"resin",e,0,250,-33,624,460,92,17);for(let i of[-157,157])_u(n,i,463,-221,36,104);n.put(zt([[610,446,18,9],[610,446,18,21],[607,443,17,26],[603,439,16,28],[599,435,14,28],[596,432,12,24],[596,432,12,11,.5]]),n.staged?"veneerBody":"resin",e,0,250),n.put(zt([[602,438,14,27.8],[601,437,13,28.5],[599,435,13,27.8]]),"steel",bn,0,250),n.box("resin",Vt,252,250,20,84,422,18,5),n.put(zt([[87,425,5,13],[87,425,5,30],[86,424,5,31],[83,421,4,31],[82,420,4,29]]),"steel",9603445,252,250),af(n,252,419,29.5,59),n.mark("M A G I U S",12827556,252,378,29.55,60,12),n.box("steel",bn,252,367,29.4,66,.8,.6),pu(n,252,321,29,24.5,-Math.PI/4,!0),n.mark("SIZE",vs,252,276,29.5,35,7),pu(n,232,247,29,11.6,-.61),pu(n,272,247,29,11.6,.45),n.mark("FONT",bn,232,223,29.5,16,7),n.mark("TINT",bn,272,223,29.5,20,7),$y(n,252,155,30.5,15,25),n.box("rubber",qn,237,64,30,35,22,4,1.5),n.box("resin",9911081,237,65,34,31,17,9,1,[-.16,0,0]),n.mark("POWER",vs,237,65,39,23,6.7,[-.16,0,0]),n.turn("pilot",14496275,263,65,29,[[3.2,0],[3,2],[0,3]],Nt,16),n.turn("steel",bn,280,65,29,[[7,0],[7,3],[5,4],[4,3],[4,0]],Nt,18),n.turn("rubber",qn,280,65,29,[[4,.2],[0,.2]],Nt,18),n.box("steel",yt,-224,51,15.5,111,15,6,1.5),n.mark("S T E R E O    /    CT-84",vs,-224,51,18.8,94,8);for(let i of[-283,191])cf(n,i,452,13);return gu(n,t,-46,260,454,yt,bn)}function mu(n,e,t,i,s,r,o){n.box("resin",yt,e,t,i,s,r,7,2),n.box("rubber",qn,e,t+r*.1,i+3.5,s-24,7.5,1.6,.7),n.box("rubber",qn,e-6,t+r*.1,i+3.5,28,17,1.8,.8),n.box("steel",7565671,e-6,t+r*.1,i+5,23,5,4,.8),n.turn("resin",Vt,e+s*.32,t-4,i+3.5,[[9,0],[9,5],[8,6],[0,6]],Nt,20),n.box("resin",6513496,e+s*.32,t+3,i+12,9,31,7,2.4),n.mark(o+":",vs,e-s/2+15,t-r*.26,i+4,11,8),n.box(o==="A"?"pilot":"enamel",9772815,e-s/2+33,t-r*.26,i+4,10,3,1.8,.8)}function Ky(n,e,t){xu(n,242,-305,19),n.box("resin",e,0,204,-194,595,378,354,23),n.box("rubber",yt,0,204,-25,602,382,28,12),n.box("resin",e,0,204,-6,606,386,36,13),n.put(zt([[606,386,16,-4],[606,386,16,53],[602,382,14,60],[597,377,12,62],[585,365,10,62],[581,361,8,58],[576,356,7,13,.4]]),"resin",e,0,204),n.put(zt([[590,370,11,62],[588,368,10,63],[586,366,10,62]]),"rubber",yt,0,204),n.box("resin",yt,0,204,12,564,335,11,4),n.box("resin",e,178,205,24,201,309,22,5),n.box("rubber",Vt,178,252,36,187,157,6,2),mu(n,178,290,40,179,69,"A"),mu(n,178,214,40,179,69,"B"),n.box("rubber",yt,119,122,37,47,80,8,2),n.turn("steel",bn,119,142,42,[[10,0],[10,4],[8,6],[0,6]],Nt,24),n.box("rubber",qn,119,142,48,3,13,.8),n.box("rubber",qn,119,104,43,26,21,5,2),n.box("rubber",Vt,119,104,53,16,13,23,2),n.mark("M A G I U S",Vt,207,135,35.6,91,17),n.mark("PORTABLE    08",Vt,207,112,35.6,71,11);for(let i of[-262,264])for(let s of[45,361])cf(n,i,s,17.6);for(let i of[-241,241])n.box("steel",yt,i,23,61,43,12,9,2),n.box("steel",bn,i,23,66,34,9,6,2);for(let i of[-190,190])_u(n,i,393,-207,24,128);n.box("rubber",yt,0,392,-138,183,8,64,4),n.box("resin",Vt,0,402,-138,155,17,29,6);for(let i of[-73,73])n.box("steel",bn,i,398,-138,21,17,38,4);return gu(n,t,-109,206,321,5855568,Vt)}function jy(n,e,t){xu(n,221,-321,14),n.box("resin",e,0,57,-174,529,93,396,7),n.box("rubber",Vt,0,57,21,525,91,10,4),n.box("resin",e,0,57,28,520,86,10,4);for(let i=0;i<8;++i)n.box("rubber",yt,-68,32+i*7,33,170,3.1,1.4,.6);n.box("rubber",yt,-203,57,34,76,62,4,2),af(n,-203,62,36.3,37),n.mark("M A G I U S",vs,-203,35,36.5,55,9),n.box("rubber",qn,52,59,34,27,39,5,2),n.box("resin",11878173,52,59,38,21,32,9,2,[.17,0,0]),mu(n,161,57,35,168,61,"A"),n.turn("resin",yt,0,103,-164,[[138,0],[138,9],[130,12],[108,13],[101,19],[98,36],[0,36]]),n.box("resin",e,0,318,-184,435,341,379,36),n.box("rubber",yt,0,318,-46,452,362,35,16),n.box("resin",e,0,318,-9,465,372,52,13);for(let i of[-104,104])_u(n,i,488.5,-211,24,138);n.box("rubber",yt,161,146,18,98,11,5,2),n.box("pilot",16147760,198,146,21,7,3.3,1.3,.6);for(let i=0;i<3;i++)n.box("resin",e,132+21*i,146,21,15,7,7,1);return n.mark("MAGIUS    /    MX-16",yt,-154,146,17.4,100,9),gu(n,t,0,320,394,e,yt)}function lf(n,e,t,i){let r=({tv:of,portable:Ky,desktop:jy}[e]??of)(n,t,i);return n.tube("rubber",1907481,3.9,[[110,42,-313],[205,9,-405],[276,4.5,-431],[377,4.1,-450],[426,4,-604],[446,4,-647]]),r}var Yt=19.05,xo=26,pr=300,Mu=2631720,Oi=2368294,ke=(n,e,t=1,i="mod",s=1)=>({code:n,legend:e,w:t,style:i,h:s}),yu=n=>Array.from(n,e=>ke("Key"+e,e,1,"light")),vu=n=>ke("F"+n,"F"+n,1,Math.floor((n-1)/4)%2?"mod":"light"),Yn=(n,e,t=1)=>ke("Numpad"+n,n+`
`+e,t,"light");function Qy(n,e){let t=[],i=[],s=-(n?21.9:22.8)*Yt/2,r=n?2.5:0,o=pr+(e?20:0)-(n?1.94:1.35)*Yt,a=(d,f,m)=>{for(let x of m){if(typeof x=="number"){d+=x;continue}t.push({...x,row:f,x:s+(d+x.w/2)*Yt,z:o+(f+(x.h-1)/2)*Yt}),d+=x.w}},c=[];function l(d,f,m,x){i.push({x:s+(d+m/2)*Yt,z:o+(f+(x-1)/2)*Yt,w:m*Yt+4,d:x*Yt+4})}l(r,0,15,5);let u="!@#$%^&*()";a(r,0,[n?ke("Escape","Esc",1,"accent"):ke("Backquote","~\n`",1,"light"),...Array.from("1234567890",(d,f)=>ke("Digit"+d,u[f]+`
`+d,1,"light")),ke("Minus",`_
-`,1,"light"),ke("Equal",`+
=`,1,"light"),ke("Backspace","← Backspace",2)]),a(r,1,[ke("Tab","Tab",1.5),...yu("QWERTYUIOP"),ke("BracketLeft",`{
[`,1,"light"),ke("BracketRight",`}
]`,1,"light"),ke("Backslash",`|
\\`,1.5,"light")]),a(r,2,[n?ke("ControlLeft","Ctrl",1.75):ke("CapsLock","Caps Lock",1.75),...yu("ASDFGHJKL"),ke("Semicolon",`:
;`,1,"light"),ke("Quote",`"
'`,1,"light"),ke("Enter","Enter ↵",2.25,n?"accent":"mod")]),a(r,3,[ke("ShiftLeft","⇧ Shift",2.25),...yu("ZXCVBNM"),ke("Comma",`<
,`,1,"light"),ke("Period",`>
.`,1,"light"),ke("Slash",`?
/`,1,"light"),ke("ShiftRight","Shift ⇧",2.75)]),a(r,4,n?[1.5,ke("AltLeft","Alt",1.75),ke("Space","",8.5,"light"),ke("CapsLock","Caps Lock",1.75)]:[ke("ControlLeft","Ctrl",1.5),1.5,ke("AltLeft","Alt",1.5),ke("Space","",6,"light"),ke("AltRight","Alt",1.5),1.5,ke("ControlRight","Ctrl",1.5)]);for(let d of n?[0,13.5]:[1.5,12])c.push({x:s+(r+d+.75)*Yt,z:o+4*Yt});if(n){l(0,0,2,5);for(let d=0;d<5;d++)a(0,d,[vu(d*2+1),vu(d*2+2)])}else{l(0,-1.42,1,1),a(0,-1.42,[ke("Escape","Esc",1,"accent")]);for(let m=0;m<3;m++){let x=2+m*4.5;l(x,-1.42,4,1),a(x,-1.42,Array.from({length:4},(g,p)=>vu(m*4+p+1)))}l(15.4,-1.42,3,1),a(15.4,-1.42,[ke("PrintScreen",`Print
Scrn`),ke("ScrollLock",`Scroll
Lock`),ke("Pause","Pause")]),l(15.4,0,3,2),a(15.4,0,[ke("Insert","Ins"),ke("Home","Home"),ke("PageUp",`Page
Up`)]),a(15.4,1,[ke("Delete","Del"),ke("End","End"),ke("PageDown",`Page
Dn`)]),l(15.4+1,3,1,1),l(15.4,4,3,1),a(15.4+1,3,[ke("ArrowUp","↑",1,"light")]),a(15.4,4,[ke("ArrowLeft","←",1,"light"),ke("ArrowDown","↓",1,"light"),ke("ArrowRight","→",1,"light")])}let h=n?17.9:18.8;return l(h,0,4,5),a(h,0,[ke("NumLock",`Num
Lock`),ke("NumpadDivide","/"),ke("NumpadMultiply","*"),ke("NumpadSubtract","−")]),a(h,1,[Yn(7,"Home"),Yn(8,"↑"),Yn(9,"PgUp"),ke("NumpadAdd","+",1,"mod",2)]),a(h,2,[Yn(4,"←"),Yn(5,""),Yn(6,"→")]),a(h,3,[Yn(1,"End"),Yn(2,"↓"),Yn(3,"PgDn"),ke("NumpadEnter","Enter",1,"mod",2)]),a(h,4,[Yn(0,"Ins",2),ke("NumpadDecimal",`.
Del`,1,"light")]),{keys:t,wells:i,plugs:c,rear:o}}function ev(n,e,t){let i=t%16*128+64,s=Math.floor(t/16)*128+64;if(n){n.save();let r=n.createRadialGradient(i-9,s-11,4,i,s,81);r.addColorStop(0,"#fffefa"),r.addColorStop(.74,"#f6f2e9"),r.addColorStop(1,"#cfc9bd"),n.fillStyle=r,n.fillRect(i-64,s-64,128,128);for(let a=0;a<410;a++){let c=(a*83+t*41)%127,l=Math.imul(a+1,3319+t*17)%1237*.103;n.fillStyle=a%3?"#3e2e1320":"#fff4d940",n.fillRect(i-64+c,s-64+l,1.35,1.35)}n.fillStyle="#222124",n.translate(i,s),n.scale(1/e.w,1/e.h),n.textAlign="center",n.textBaseline="middle";let o=e.legend.split(`
`);o.forEach((a,c)=>{let l=o.length===2?40:a.length===1?62:a.length===2?50:40;n.font="bold "+l+"px Arial, sans-serif",n.fillText(a,0,3+(c-(o.length-1)/2)*46,e.w*103)}),n.restore()}return(r,o,a)=>{let{position:c,uv:l}=r.attributes;for(let u=0;u<c.count;u++){let h=yc.clamp(c.getX(u)/o,-.5,.5),d=yc.clamp(c.getY(u)/a,-.5,.5);l.setXY(u,(i+h*122)/2048,1-(s-d*122)/1024)}}}function tv(n,e,t,i){if(i){let c=pr-t/2;n.tube("rubber",Oi,3.9,[[-85,17,c+6],[-92,14,c-13],[-115,10,c-25],[-140,9,c-22]]);let l=[];for(let u=0;u<=192;u++){let h=u/192,d=mn*h*19;l.push([-140-105*h,9+6*Math.sin(d),c-22-21*h+6*Math.cos(d)])}n.tube("rubber",Oi,2.45,l,228,6),n.tube("rubber",Oi,3.5,[l.at(-1),[-273,6,c-46],[-302,6,137],[-347,19,108],[-375,46,87]]);return}let s=e?224:pr-t/2-45,r=e?-47:-107;e?(n.box("rubber",Mu,r,35,s,164,3,28,1,[.09,0,0]),n.box("resin",5591108,r+72,39,s,12,8,22,2),n.tube("rubber",Oi,3.2,[[119,104,59],[113,97,103],[73,71,135],[20,54,194],[r+62,44,s+7]])):n.tube("rubber",Oi,3.2,[[r+62,11,s+7],[11,6,s-22],[177,4,111],[303,4,91],[338,5,22],[312,12,-89],[201,49,-100]]);let o=[],a=e?44:11;for(let c=0;c<=160;c++){let l=c*mn/10;o.push([r+62-c*.775,a+7*Math.sin(l),s+7*Math.cos(l)])}n.tube("rubber",Oi,2.45,o,240,6),e?n.tube("rubber",Oi,3,[[r-62,a,s+7],[r-71,a-2,s+4],[r-72,a-10,s]]):n.tube("rubber",Oi,3.2,[[r-62,a,s+7],[r-77,9,s+11],[r-80,14,s+39],[r-60,16,s+50]])}function uf(n,e,t,i=!1){let s=e==="F",r=s?.115:.084,o=t?556:s?451:471,a=t?214:s?165:188,c=G=>xo+(pr-G)*r,l=t?13289142:s?12038039:14539211,h={mod:s?11906718:12039337,light:s?15787982:15657696,accent:s?11781060:12108489},{keys:d,wells:f,plugs:m,rear:x}=Qy(s,t),g=zt([[o-14,a-14,8,0,.4],[o-5,a-5,9,4,.75],[o-3,a-3,9,7,.5],[o,a,10,9,.8],[o,a,10,xo-4],[o-3,a-3,9,xo-1],[o-9,a-9,8,xo],[o-14,a-14,6,xo]],6,!0),p=g.attributes.position;for(let G=0;G<p.count;G++)p.getZ(G)>10&&p.setZ(G,p.getZ(G)+p.getY(G)*r);g.computeVertexNormals(),n.put(g,"resin",l,0,0,pr,go);let y=Math.atan(r);for(let G of f){let re=G.w,oe=G.d/Math.cos(y);n.box("rubber",Mu,G.x,c(G.z),G.z,re,2.2,oe,.8,[y,0,0]),G.d>=2*Yt&&n.put(zt([[re+3,oe+3,4,0],[re+2.5,oe+2.5,3.5,1.8],[re+1,oe+1,3,2.2],[re-1,oe-1,2.5,2.2,.78],[re-2,oe-2,2,1,.32]],3),"resin",l,G.x,c(G.z),G.z,[y-Math.PI/2,0,0])}for(let G of m)n.box("resin",l,G.x,c(G.z)+1.1,G.z,Yt*1.43,3.3,Yt,1,[y,0,0]);let v=t?193:s?163:-174,_=t?221:s?232:218;if(n.box("steel",7697776,v,c(_)+1,_,61,2,13,.8,[y,0,0]),n.mark("M A G I U S",16182740,v,c(_)+2.45,_,50,8,[y-Math.PI/2,0,0]),!s)for(let G=0;G<3;++G){let re=155+G*24,oe=x-25;n.box(G===0?"pilot":"enamel",6629143,re,c(oe)+1,oe,6,2,3.7,.6,[y,0,0]),n.mark(["NUM","CAPS","SCROLL"][G],4999489,re,c(oe-7)+.4,oe-7,17,4.8,[y-Math.PI/2,0,0])}if(t)for(let G of[-249,249]){for(let re=0;re<7;re++){let oe=266+re*6;n.box("resin",8748914,G,c(oe),oe,27,1.2,2,.3,[y,0,0])}n.box("steel",9604737,G,c(402)+1.5,402,25,8,17,2),n.box("resin",Mu,G,c(402)+.5,409,16,5,8,1)}let C=pr+a/2-13;n.mark(s?"SERIES   F   /   83":"SERIES   M   /   101",5525058,o/2-(t?88:48),c(C)+.42,C,48,5.2,[y-Math.PI/2,0,0]),tv(n,t,a,i);let{ctx:E,map:I}=Nn(2048,1024,!0);n.finish.keycaps={roughness:.47,...I?{map:I}:{}};let P=new Map,S=new Map,b=0;d.forEach((G,re)=>{let oe=Yt*G.w-1.5,Te=Yt*G.h-1.5,Fe=oe-(s?4.6:3.7),X=Te-(s?3.5:2.9),ue=zt([[oe-1,Te-1,1.5,0,.24],[oe,Te,1.5,1.7,.55],[oe-.3,Te-.3,1.4,3,.73],[Fe+1.6,X+1.5,1.6,10.1,.88],[Fe+.9,X+.9,1.6,11.4],[Fe,X,1.5,11.9],[Fe-1.5,X-1.5,1,12.1]],2,!0,G.code==="Space"?0:3),V=ue.attributes.position;for(let _e=0;_e<V.count;_e++){let de=V.getZ(_e)/12,he=G.code==="Space"?-.68*(V.getY(_e)/(X/2))**2:.78*(V.getX(_e)/(Fe/2))**2;V.setZ(_e,V.getZ(_e)+de*he)}ue.computeVertexNormals(),ev(E,G,re)(ue,Fe,X);let te=y+(2-G.row)*.039;n.put(ue,"keycaps",new Ge(h[G.style]).multiplyScalar(.935+.062*(re*33%29/28)),G.x,c(G.z)+1.2,G.z,[te-Math.PI/2,0,0]),P.set(G.code,{first:b,count:V.count,held:new Set}),b+=V.count});let R=s?{ControlRight:"ControlLeft",AltRight:"AltLeft",ArrowLeft:"Numpad4",ArrowRight:"Numpad6",ArrowUp:"Numpad8",ArrowDown:"Numpad2",Delete:"NumpadDecimal",Insert:"Numpad0",Home:"Numpad7",End:"Numpad1",PageUp:"Numpad9",PageDown:"Numpad3"}:{},N=s?.0048:.00365,F,q;function J(G,re){for(let oe=G.first;oe<G.first+G.count;oe++)F.setY(oe,q[oe]+re);F.needsUpdate=!0}function Y(){let G=n.mesh.keycaps;G.userData.layout=e,G.userData.keys=Array.from(P.keys()),F=G.geometry.attributes.position,F.setUsage(Gl),q=Float32Array.from({length:F.count},(re,oe)=>F.getY(oe))}function se(G,re=!0){let oe=P.get(R[G]||G);if(!oe)return!1;let Te=!!re,Fe=oe.held.size>0;return Te?oe.held.add(G):oe.held.delete(G),Fe===oe.held.size>0||(J(oe,Te?-N:0),Te?S.delete(oe):S.set(oe,0)),!0}function W(G){if(!(!Number.isFinite(G)||G<=0))for(let[re,oe]of S){let Te=oe+G,Fe=s?.16:.11;if(Te>=Fe)J(re,0),S.delete(re);else{let X=Te/Fe;J(re,N*(s?.27:.18)*Math.sin(X*mn*1.6)*Math.exp(-4*X)),S.set(re,Te)}}}return{bind:Y,keyDown:se,update:W}}var _o=12884312,Ms=15187575,Ec=8414276,bu=2434601,nv=8947332,hf=[0,0,-Math.PI/2];function df(n,e,t,i){n.turn("rubber",bu,e,0,t,[[0,0],[96,0],[99,2],[99,6],[95,10]],null,64),n.turn(i?"gold":"enamel",i?_o:3158840,e,0,t,[[94,5],[101,7],[101,10],[98,13],[89,15],[88,17],[89,19],[85,23],[77,26],[57,30],[40,31],[0,31]],null,64),n.turn("gold",i?Ms:Ec,e,0,t,[[88,16],[90,17],[90,18],[88,19]],null,64),n.tube("rubber",bu,3.2,[[e,7,t-91],[e-30,4,t-158],[e-131,3.3,t-204],[e-160,3.3,t-337],[e-118,3.3,-493],[e-143,4,-648]])}function iv(n,e,t,i){let s=new Uint8Array(8192);for(let u=0;u<32;u++)for(let h=0;h<64;h++){let d=Math.abs(h/31.5-1),f=Math.abs(u/15.5-1),m=4*(u*64+h),x=(1-.89*d**4)*(1-.78*f**6);s[m]=s[m+1]=s[m+2]=18+Math.round(237*x),s[m+3]=255}let r=new Ii(s,64,32);r.magFilter=r.minFilter=Dt,r.needsUpdate=!0,n.finish.jade.emissiveMap=r;let o=44,a=[[-142,.015],[-142,.79],[-141.5,.86],[-140,.91],[-137,.95],[-132,.98],[-123,1],[-104,1.01],[0,1.015]];a.push(...a.slice(0,-1).reverse().map(([u,h])=>[-u,h]));let c=(u,h,d,f)=>{let m=f?.955:1;return[u*(f?.978:1),h*Math.cos(d)*70*m,h*Math.sin(d)*81*m]},l=1.94;for(let u of[!1,!0]){let h=[],d=[],f=[],m=[];a.forEach(([x,g],p)=>{for(let y=0;y<=o;++y){let v=(2*y/o-1)*l;if(h.push(...c(x,g,v,u)),m.push(.5+x/284,y/o),f.push((.6+.4*g)*(1-.38*(Math.abs(v)/l)**4)),y&&p){let _=p*(o+1)+y,C=_-o-1;u?d.push(C-1,_-1,_,C-1,_,C):d.push(C-1,C,_,C-1,_,_-1)}}}),n.put(fu(h,d,m,f),u?"bulb":"jade",u?15785915:297312,e,t,i)}for(let u of[-1,1]){let h=a.map(([f,m])=>c(f,m,u*l,!1)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("jade",288068,3.2,h,44);let d=a.map(([f,m])=>c(f,m,u*l,!0)).map(([f,m,x])=>[e+f,t+m,i+x]);n.tube("bulb",16772308,1.8,d,44)}}function sv(n){df(n,-562,-5,!0),n.turn("gold",_o,-562,0,-5,[[42,30],[43,33],[40,36],[28,38],[24,42],[21,48],[17,61],[16,63],[16,71],[12,72],[10,78],[10,252],[13,253],[14,256],[14,262],[18,268],[21,274],[22,283],[20,292],[13,299],[0,301]],null,44);for(let o of[61,71,253,261])n.turn("gold",Ms,-562,o,-5,[[12,-2],[17,-1],[17,1],[12,2]]);for(let o of[-1,1]){let a=[[0,281],[51,286],[110,307],[144,341],[156,383],[157,425]];n.tube("gold",_o,6.5,a.map(([c,l])=>[-562+o*c,l,-5]),42,12),n.turn("gold",_o,-562,425,-5,[[15,140],[16,143],[16,145],[11,147],[11,151],[14,153],[14,160],[11,164],[0,164]],[0,0,-o*Math.PI/2]),n.turn("gold",Ms,-562,425,-5,[[7,163],[7,171],[5,173],[0,173]],[0,0,-o*Math.PI/2],8)}iv(n,-562,425,-5),n.turn("bulb",16772304,-562,430,-5,[[0,-91],[14,-88],[22,-80],[25,-68],[25,68],[22,80],[14,88],[0,91]],hf),n.turn("gold",Ec,-562,430,-5,[[22,87],[22,106],[16,109],[16,141]],hf);for(let o of[-1,1])for(let a of[142,149])n.turn("gold",Ms,-562,425,-5,[[11,a],[17,a+1],[16,a+3],[11,a+4]],[0,0,-o*Math.PI/2],40);let s=-461,r=37;n.tube("gold",Ec,.74,[[s,445,r],[s,335,r],[s,263,r]],6,5);for(let o=0;o<29;o++)n.put(new to(1.86,6,4),"gold",Ms,s,408-o*5,r);return n.turn("gold",Ms,s,262,r,[[0,-20],[4,-18],[6,-12],[5,-4],[2,0],[2,6],[0,6]]),tn(-562,377,11)}function rv(n){df(n,-599,-75,!1),n.box("rubber",bu,-591,31,-19,23,8,34,3),n.box("enamel",10763814,-591,36,-19,18,8,26,2,[-.18,0,0]),n.turn("steel",nv,-599,0,-75,[[27,30],[27,34],[18,39],[15,43],[15,87],[13,91],[10,92],[10,102]]);let i=tn(-510,496,34),s=new Vn([tn(-599,87,-75),tn(-619,243,-87),tn(-640,418,-59),tn(-606,505,-40),tn(-542,531,3),i]),r=new ui(s,308,10,12),o=r.attributes.position;for(let u=0;u<=308;u+=2){let h=s.getPointAt(u/308);for(let d=u*13;d<u*13+13;d++){let f=tn().fromBufferAttribute(o,d).lerp(h,.145);o.setXYZ(d,f.x,f.y,f.z)}}r.computeVertexNormals(),n.put(r,"steel",5856094);let a=tn(-.52,.743,-.426).normalize(),c=new yn().setFromUnitVectors(tn(0,1,0),a),l=(u,h,d)=>n.turn(u,h,i.x,i.y,i.z,d,c,64);l("gold",_o,[[20,-8],[20,10],[17,15],[11,16],[8,9]]),l("enamel",4289641,[[92,-155],[93,-151],[91,-148],[87,-144],[86,-132],[78,-102],[68,-82],[56,-68],[39,-57],[36,-52],[36,-10],[32,-4],[22,-2],[13,-2]]);for(let u of[-51,-46,-11])l("gold",Ec,[[35,u],[37,u-.5],[37,u+1.5],[35,u+2]]);for(let u=0;u<20;u++){let h=mn*u/20,d=tn(35.9*Math.sin(h),-30,35.9*Math.cos(h)).applyQuaternion(c).add(i),f=c.clone().multiply(new yn().setFromAxisAngle(tn(0,1,0),h));n.box("rubber",1515037,d.x,d.y,d.z,3.8,20,1.45,.64,f)}return l("enamel",2381648,[[86,-139],[89,-140],[90,-142],[89,-144],[87,-145]]),l("gold",Ms,[[88,-157],[93,-156],[94,-152],[92,-149],[87,-152]]),l("bulb",15261899,[[14,-49],[48,-71],[64,-84],[76,-111],[88,-155]]),l("bulb",16770753,[[0,-163],[14,-159],[27,-149],[32,-132],[32,-119],[28,-108],[18,-97],[15,-90],[15,-57]]),i.clone().addScaledVector(a,-183)}function ff(n,e){let t=(e==="task"?rv:sv)(n).multiplyScalar(.001);function i(s){let r=s===!0?1:Math.max(0,Number(s)||0);n.mesh.bulb.material.emissiveIntensity=1.8*r,n.mesh.jade&&(n.mesh.jade.material.emissiveIntensity=.49*r)}return{position:t,setLamp:i}}function pf({device:n="tv",color:e,lamp:t="banker",keyboard:i="F",screenMaterial:s,staged:r=!1}={}){let o=new Fi,a=o.group;o.staged=r;let c=e??(n==="tv"?7824985:13420207),l=new Map;function u(E,I,P,S=0,b=0,R=1){let N=new tt().makeTranslation(E,0,I).multiply(new tt().makeRotationY(P)).multiply(new tt().makeScale(R,R,R)).multiply(new tt().makeTranslation(-S,0,-b));for(let[q,J]of o.batches){for(let Y=l.get(q)||0;Y<J.length;++Y)J[Y].applyMatrix4(N);l.set(q,J.length)}let F=N.clone();return F.elements[12]/=1e3,F.elements[14]/=1e3,F}let h=lf(o,n,c,s??new xt({color:1649190,roughness:.13,metalness:.16})),d=r?u(-302,94,.435):new tt;r&&h.applyMatrix4(d);let f=uf(o,i,n==="portable",r);r&&u(248,313,-.105,0,300,n==="portable"?1:1.14);let m=ff(o,t);if(r){let E=t==="banker"?u(177,-154,-.16,-562,-5,.9):u(104,-108,.12,-599,-75,1.02);m.position.applyMatrix4(E)}o.bake(),f.bind();let x=[],g=h.quaternion.clone();for(let E of["size","font","phosphor"]){let I=o.mesh[E];if(!I)continue;let P=new L(...xi[E].center).multiplyScalar(.001).applyMatrix4(d);I.geometry.translate(-P.x,-P.y,-P.z),I.geometry.applyQuaternion(g.clone().invert()),I.position.copy(P),x.push({id:E,obj:I})}function p(E){for(let{id:I,obj:P}of x)P.quaternion.copy(g),P.rotateZ(qu(I,E[I]))}m.setLamp(!0);let y=Object.values(o.mesh).concat(h),v=new Set(y.map(E=>E.geometry));for(let{material:E}of y)if(E!==s){v.add(E);for(let I of Object.values(E))I?.isTexture&&v.add(I)}let _=!1;function C(){if(!_){_=!0;for(let E of v)E.dispose();v.clear(),a.removeFromParent(),a.remove(...y)}}return{group:a,screen:h,receiver:d,tune:p,lampPoint:m.position,keyDown:f.keyDown,update:f.update,setLamp:m.setLamp,dispose:C}}var mf=["M108 194 H357 L349 386 C316 383 280 371 248 350 C214 329 188 300 169 242 L128 231 C116 228 108 218 108 204 Z M204 223 C224 221 259 222 300 226 L235 254 C216 262 204 253 203 241 C202 232 207 227 218 225 Z M236 274 L310 246 L259 311 C249 324 233 322 227 310 C222 299 225 287 236 274 Z M283 292 L330 251 L307 343 C303 359 289 363 279 355 C270 348 270 335 276 321 Z","M383 194 H632 V204 C632 218 624 228 612 231 L571 242 C552 300 526 329 492 350 C460 371 424 383 391 386 Z M536 223 C516 221 481 222 440 226 L505 254 C524 262 536 253 537 241 C538 232 533 227 522 225 Z M504 274 L430 246 L481 311 C491 324 507 322 513 310 C518 299 515 287 504 274 Z M457 292 L410 251 L433 343 C437 359 451 363 461 355 C470 348 470 335 464 321 Z","M366 60 L374 60 L388 390 H352 Z","M352 390 H388 L399 571 L370 594 L341 571 Z","M354 594 H386 L385 617 H355 Z","M334 617 H406 V631 H334 Z","M320 631 H420 V644 H320 Z","M351 398 L359 398 L357 553 L348 553 Z","M363 398 L369 398 L369 553 L361 553 Z","M371 398 L377 398 L379 553 L371 553 Z","M381 398 L389 398 L392 553 L383 553 Z","M366 60 L370 45 L374 60 Z"],gf=["M17.697 6.15H29.447Q35.797 6.15 37.756 9.4Q38.824 11.2 39.938 19.6L44.046 50.85L62.309 17.15Q65.584 11.15 70.019 8.4Q73.747 6.15 79.797 6.15H89.397L74.89 74.4H61.24L72.633 20.8L43.54 74.4H33.79L28.095 21.45L16.84 74.4H3.19ZM126.199 56.45H108.599L106.807 48.65L92.884 74.4H77.734L115.491 6.15H122.441Q126.341 6.15 130.266 8.15Q134.698 10.35 135.816 18.5L143.734 74.4H128.434ZM107.779 46.9H125.029L123.939 38.15L121.856 20.9ZM209.891 16.0H186.441Q179.541 16.0 178.296 16.45Q175.715 17.3 173.626 19.6Q170.311 23.2 169.259 28.15L164.434 50.85Q163.169 56.8 163.978 60.05Q164.327 61.7 165.651 63.0Q167.765 65.05 170.765 65.05H177.765Q181.915 65.05 184.579 62.4Q186.604 60.4 187.167 57.75L189.473 46.9H176.673L175.003 37.35H205.153L200.254 60.4Q198.373 69.25 191.206 72.15Q185.185 74.6 177.285 74.6H168.285Q152.585 74.6 150.107 66.5Q148.562 61.3 150.369 52.8L155.343 29.4Q158.457 14.75 167.044 9.4Q171.721 6.45 179.321 6.45H202.121Q209.621 6.45 209.891 16.0ZM215.893 74.3H202.243L216.697 6.3H230.347ZM234.262 6.2H247.912L237.731 54.1Q236.509 59.85 238.28 62.1Q240.073 64.25 243.117 64.75Q243.985 64.9 247.185 64.9H249.585Q254.485 64.9 256.919 63.8Q259.745 62.5 261.12 60.5Q262.77 58.15 263.631 54.1L273.791 6.3H287.441L276.898 55.9Q274.411 67.6 264.765 72.05Q261.768 73.45 258.587 73.95Q255.405 74.45 249.555 74.45H243.155Q235.605 74.45 232.547 73.55Q227.065 72.05 224.797 67.9Q222.168 63.1 223.698 55.9ZM277.011 64.75H303.361Q310.711 64.75 312.961 62.4Q314.611 60.75 315.919 54.6Q317.725 46.1 316.755 44.55Q315.931 43.25 312.281 43.25H297.531Q287.731 43.25 285.281 39.25Q283.018 35.55 284.882 27.25Q285.719 23.55 285.931 22.55Q287.121 16.95 289.138 14.05Q292.601 9.05 297.691 7.45Q301.806 6.2 309.006 6.2H328.156Q335.656 6.2 335.927 15.75H308.827Q303.627 15.75 301.559 17.95Q300.079 19.5 298.9 25.05Q297.933 29.6 298.389 31.45Q298.961 33.7 304.411 33.7H320.311Q331.161 33.7 331.539 41.8Q331.702 44.8 329.895 53.3Q327.992 62.25 326.669 64.95Q324.359 69.7 318.006 72.3Q313.231 74.3 304.331 74.3H284.781Q277.281 74.3 277.011 64.75Z","M107.097 85.15H120.747L108.27 143.85H140.17L138.14 153.4H106.24Q100.49 153.4 98.421 152.55Q93.217 150.45 95.034 141.9ZM157.055 153.3H143.405L157.859 85.3H171.509ZM161.528 153.4 176.035 85.15H187.835Q192.435 85.15 193.851 86.25Q195.654 87.65 196.806 93.05L205.703 134.7L216.235 85.15H229.185L214.678 153.4L201.649 153.3Q198.949 153.3 197.314 151.35Q195.886 149.6 194.478 143.05L185.52 101.45L174.478 153.4ZM240.417 111.55H250.767L270.897 85.3H285.797L260.511 118.4L271.311 153.45H256.661L247.738 121.1H238.388L231.511 153.45H217.861L232.347 85.3H245.997Z"];function xf(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function _f(n){let e="#fff6db",t="#093e3d",i="#997043";n.fillStyle=e,n.fillRect(0,0,1536,512);for(let[s,r,o]of[[22,7,t],[35,3,i],[459,3,i],[468,9,t]])n.fillStyle=o,n.fillRect(0,s,1536,r);n.save(),n.translate(768,48),n.scale(.38,.38),n.translate(-370,0),n.lineWidth=3,n.lineJoin="round",n.strokeStyle=t,mf.forEach((s,r)=>{let o=new Path2D(s);n.fillStyle=r>=7&&r<11?e:t,n.fill(o,"evenodd"),r<7&&n.stroke(o)}),n.restore(),n.save(),n.translate(768-341.927/2,296),gf.forEach((s,r)=>{n.fillStyle=r?"#196958":t,n.fill(new Path2D(s))}),n.restore()}function Ac(n){let e=xf(108);n.fillStyle="#713a21",n.fillRect(0,0,512,96);for(let t=0;t<360;t++){let i=e()*110-7;n.strokeStyle=e()<.5?"#1b090733":"#ffc68d29",n.lineWidth=.4+e()*1.5,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,i+4*Math.sin(.012*s+i*.065)+.4*Math.cos(s*.1+i));n.stroke()}}function yf(n,e){let t=n.getContext("2d"),{width:i,height:s}=n,r=e===1,o=xf(613+e),a=s*.61,c=i*(r?.36:.63),l=s*(r?.39:.26);function u(d,f,m){let x=t.createLinearGradient(0,d,0,f);m.forEach((g,p)=>x.addColorStop(p/(m.length-1),g)),t.fillStyle=x,t.fillRect(0,d,i,f-d)}function h(d,f){t.fillStyle=d,t.beginPath();for(let[m,x]of f)t.lineTo(m,x);t.closePath(),t.fill()}if(t.save(),u(0,s,r?["#5b4264","#ed8670","#ffe69a","#f28b62"]:["#142040","#317997","#e4e6bb","#426b80"]),!r){t.fillStyle="#fff2ca";for(let d=0;d<80;d++)t.fillRect(o()*i,o()*s*.41,2,2)}t.beginPath(),t.arc(c,l,r?64:44,0,Math.PI*2),t.fillStyle=r?"#ffe9aa":"#fff6d8",t.fill();for(let d=0;d<27;d++)t.fillStyle=r?"#ffe3ba38":"#e5faff22",t.fillRect(o()*i-80,o()*s*.45,o()*220+20,1+o()*7);for(let d=0;d<3;d++){let f=[[0,a+1]];for(let m=0;m<i+83;m+=82)f.push([m,a-(1-d*.29)*(o()*.15+.057)*s]);f.push([i,a+1]),h((r?["#bb6968","#834768","#553458"]:["#6597a3","#3b637e","#274258"])[d],f)}u(a,s,r?["#ffc088","#80445f"]:["#8dced1","#1d395f"]);for(let d=0;d<390;d++){let f=o()*i,m=o()*(s-a);t.fillStyle=Math.abs(f-c)<14+o()*57?"#fff5c3c4":"#241f501f",t.fillRect(f-16,a+m,o()*48+4,o()*3+1)}if(r){h("#302138",[[0,s],[0,397],[289,412],[475,355],[i,322],[i,s]]);for(let d=0;d<3;d++){let f=71+226*d,m=282-67*d;t.fillStyle="#302138",t.fillRect(f-5,m,10,s-m),t.fillRect(f-34,m+12,68,6);for(let x of[-23,23])t.beginPath(),t.strokeStyle="#302138",t.lineWidth=2.8,t.moveTo(f+x,m+10),t.quadraticCurveTo(f+x+119,m+48,f+x+226,m-57),t.stroke()}}else{h("#142b3a",[[0,s],[0,375],[113,419],[261,500],[i,611],[i,s]]),h("#224459",[[i,366],[425,374],[373,414],[i,438]]),h("#ffe5ae",[[424,380],[432,280],[450,280],[459,381]]),t.fillStyle="#b04a34",t.fillRect(429,317,24,21),t.fillStyle="#162d40",t.fillRect(421,256,40,30),t.fillStyle="#fff4af",t.fillRect(427,258,28,21),h("#162d40",[[416,256],[441,233],[466,256]]);for(let d=0;d<21;d++){let f=o()*250,m=400+f*.49,x=40+o()*(252-f*.8);for(let g=0;g<4;g++){let p=m-g*x*.2,y=x*(.22-g*.035);h("#142b3a",[[f-y,p],[f,p-x*.52],[f+y,p]])}}}t.restore()}var ov={index:"Choose the left or right frame.",type:"Choose a PNG, JPEG or WebP photograph.",size:"Choose a non-empty image of at most 8 MiB.",decode:"This image could not be opened. Try a different photograph.",storage:"Local photo storage is unavailable. The previous print is unchanged.",disposed:"The desk is closed."},Fn=n=>Object.assign(new Error(ov[n]),{code:n}),vf=new Map([["image/png",[137,80,78,71,13,10,26,10]],["image/jpeg",[255,216,255]],["image/webp",[82,73,70,70,null,null,null,null,87,69,66,80]]]);async function av(n,{width:e,height:t}){if(!(n instanceof Blob)||!vf.has(n.type))throw Fn("type");if(!n.size||n.size>8*1024*1024)throw Fn("size");let i=await n.slice(0,12).arrayBuffer().catch(()=>{throw Fn("decode")}),s=new Uint8Array(i);if(!vf.get(n.type).every((o,a)=>o===null||s[a]===o))throw Fn("type");let r;try{r=await createImageBitmap(n,{imageOrientation:"from-image"});let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),c=Math.min(r.width/e,r.height/t),l=e*c,u=t*c;return a.fillStyle="#fff6db",a.fillRect(0,0,e,t),a.imageSmoothingQuality="high",a.drawImage(r,(r.width-l)/2,(r.height-u)/2,l,u,0,0,e,t),a.getImageData(0,0,e,t).data}catch{throw Fn("decode")}finally{r?.close()}}function cv(){return new Promise((n,e)=>{let t=indexedDB.open("magius-nightdesk-album",1);t.onupgradeneeded=()=>t.result.createObjectStore("prints");let i=!1;t.onerror=t.onblocked=()=>{i=!0,e(Fn("storage"))},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>s.close(),i?s.close():n(s)}}).catch(()=>null)}function Mf(n,e){let t=cv(),i=new Set,s=!1;function r(){if(s)throw Fn("disposed")}async function o(h,d){let f=await t;if(r(),!f)throw Fn("storage");try{return await new Promise((m,x)=>{let g=f.transaction("prints",d===void 0?"readonly":"readwrite");i.add(g);let p=g.objectStore("prints");g.onabort=()=>{i.delete(g),x(Fn("storage"))};let y=d===void 0?p.get(h):d===null?p.delete(h):p.put(d,h);g.oncomplete=()=>{i.delete(g),m(y.result)}})}catch{throw r(),Fn("storage")}}function a(h,d){r();let f=n[h],m=f.image;if(d===null)e(m,h);else{if(!(d instanceof Uint8ClampedArray)||d.length!==4*m.width*m.height)return;let x=m.getContext("2d"),g=x.createImageData(m.width,m.height);g.data.set(d),x.putImageData(g,0,0)}f.needsUpdate=!0}let c=n.map((h,d)=>o(d).then(f=>a(d,f)).catch(()=>{}));async function l(h,d){if(r(),h!==0&&h!==1)throw Fn("index");let f=c[h].then(async()=>{r();let m=d===null?null:await av(d,n[h].image);await o(h,m),a(h,m)});return c[h]=f.catch(()=>{}),f}function u(){s=!0;for(let h of i)try{h.abort()}catch{}i.clear(),t.then(h=>h?.close())}return{setPhoto:l,dispose:u}}function Su(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d",{willReadFrequently:!0}),i);let s=new li(i);return s.colorSpace=Lt,s.anisotropy=4,s}function fi(n,e,t,i,s=0,r=0,o=0){let a=new et(t,i);return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function bf(n){return new In(n.map(([e,t])=>new fe(e,t)),80,-Math.PI)}function lv(n){let e=new jt;e.name="MAGIUS LINK / Porcelain",e.position.set(.232,0,.013),e.rotation.y=-.14,n.add(e);let t=[[0,.002],[.037,.002],[.039,1e-4],[.043,1e-4],[.045,.004],[.051,.007],[.054,.012],[.055,.018],[.058,.112],[.058,.12],[.057,.122],[.055,.123],[.053,.122],[.052,.12],[.051,.018],[.048,.013],[.043,.011],[0,.011]],i=bf(t),{uv:s}=i.attributes;for(let c=0;c<s.count;c++){let l=c%t.length;s.setXY(c,s.getX(c),l>11?1:t[l][1]/.123)}let r={roughness:.23,metalness:0},o=Su(1536,512,_f);fi(e,"Winged lance / MAGIUS LINK",i,new xt({...r,map:o}));let a=new Vn([[-.053,.095],[-.073,.098],[-.088,.09],[-.091,.073],[-.085,.056],[-.071,.039],[-.052,.032]].map(([c,l])=>new L(c,l,0)));fi(e,"Loop handle",new ui(a,36,.0065,12,!1),new xt({...r,color:16774875})),fi(e,"Gilt lip",new no(.055,.00105,8,80),new xt({color:15185503,metalness:.83,roughness:.24}),0,.1227).rotation.x=Math.PI/2,fi(e,"Amber tea",bf([[.052,.117],[.051,.116],[.049,.1155],[0,.1155]]),new ir({color:8204555,roughness:.18,clearcoat:1,clearcoatRoughness:.08,emissive:5249797,emissiveIntensity:.27}))}function Sf(n,e,t){let i=[],s=[],r=[];for(let a=0;a<4;a++)for(let c=0;c<t.length;c++){let[l,u]=t[c],h=n/2-l,d=e/2-l,f=[[-h,-d],[h,-d],[h,d],[-h,d]],m=i.length/3,x=c/(t.length-1);i.push(...f[a],u,...f[(a+1)%4],u),s.push(0,x,1,x),c&&r.push(m-2,m-1,m+1,m-2,m+1,m)}let o=new St;return o.setAttribute("position",new rt(i,3)),o.setAttribute("uv",new rt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function uv(n,e,t,i){let s=new jt,r=new jt,[o,a]=e?[640,480]:[512,640],c=o/4e3,l=a/4e3,u=c+.038,h=l+.038;s.name=e?"Right / Copper":"Left / Walnut",e?s.position.set(.62,0,-.142):s.position.set(.412,0,-.076),s.rotation.y=e?-.5:-.24,n.add(s),fi(s,"Plinth",new Ni(u*.86,.01,.052,2,.003),t,0,.005),r.rotation.x=-.14,r.position.set(0,.008+h/2*Math.cos(.14),-h/2*Math.sin(.14)),s.add(r),fi(r,"Mitred rails",Sf(u,h,[[0,-.009],[0,.006],[.001,.009],[.003,.01],[.008,.01],[.011,.007],[.012,.005],[.012,0]]),e?i:t),fi(r,"Inlay",Sf(u,h,[[.004,.0099],[.005,.0108],[.006,.0108],[.007,.0099]]),e?t:i).castShadow=!1,fi(r,"Ivory mount",new Pt(u-.018,h-.018,.011),new xt({color:15390383,roughness:.91}),0,0,-.0035);let f=Su(o,a,(x,g)=>yf(g,e)),m=fi(r,"Print",new qt(c,l),new ir({map:f,roughness:.72,clearcoat:.3,clearcoatRoughness:.19,emissive:16777215,emissiveMap:f,emissiveIntensity:.18}),0,0,.0026);return m.userData.photoIndex=e,m.castShadow=!1,f}function wf(n){let e=new jt;e.name="Desk keepsakes",lv(e);let t=Su(512,96,Ac),i=new xt({map:t,bumpMap:t,bumpScale:35e-5,roughness:.4}),s=new xt({color:15113569,metalness:.71,roughness:.33}),r=[0,1].map(l=>uv(e,l,i,s)),o=r.map(({image:l})=>l.getContext("2d").getImageData(0,0,l.width,l.height)),a=Mf(r,(l,u)=>l.getContext("2d").putImageData(o[u],0,0));n.add(e);function c(){a.dispose(),e.removeFromParent();let l=new Set;e.traverse(u=>{u.isMesh&&(l.add(u.geometry),l.add(u.material),u.material.map&&l.add(u.material.map))});for(let u of l)u.dispose();e.clear()}return{setPhoto:a.setPhoto,prints:r,dispose:c}}function Tf(){let n=document.createElement("canvas");n.width=320,n.height=240;let e=n.getContext("2d");function t(c,l,u,h,d){e.fillStyle=c,e.fillRect(l,u,h,d)}let i="#07101c",s="#47d5d3",r="#ff9254",o="#ffe8a6",a=["#142042","#203568","#3f5b88","#93778d","#dd7665","#ff9953","#ffc66d"];t(i,0,0,320,240);for(let c=0;c<110;c++)t(a[Math.floor(c/16)],16,24+c,288,1);for(let c=0;c<83;c++)t(c%2?o:s,17+c*947%282,25+c*733%51,1,1);for(let c=-31;c<=31;c++){let l=Math.round(Math.sqrt(961-c*c));(c<0||c%4)&&t(o,203-l,86+c,2*l,1)}for(let c=16;c<304;c++){let l=Math.floor(110+7*Math.sin(c*.076)+9*Math.cos(c*.033));t("#38405b",c,l,1,147-l);let u=12+Math.floor(c/9)*131%27;if(t("#0c1e34",c,147-u,1,u),c%6<2)for(let h=2;h<u-4;h+=6)c*h%11>5&&t(r,c,146-h,1,2)}for(let c=0;c<4;c++){let l=38+72*c,u=80+c*7;t(i,l,u,3,155-u),t(i,l-9,u+7,21,3);for(let h=0;h<2;h++)for(let d=0;d<72&&c<3;d++)t(i,l+d,Math.round(u+7+4*h+7*d/72+11*Math.sin(d/72*Math.PI)),1,1)}t(i,16,146,288,73);for(let c=0;c<43;c++){let l=Math.round(Math.max(0,21-Math.abs(c-21)));t(s,c+59,114-l,1,12+l),t(i,c+59,115-l,1,11+l)}t(s,63,118,36,22),t(i,65,120,32,20),t(r,69,123,24,16);for(let c=71;c<=88;c+=8)t(i,c,126,4,9);return e.fillStyle=o,e.font="900 30px monospace",e.fillText("N I G H T D E S K",31,176,258),t(s,32,185,256,1),n}function Ef(n,e,t,i,s,r){let o=t/56;n.save(),n.imageSmoothingEnabled=!1,n.fillStyle="#050910",n.fillRect(0,0,1280,960);let a=r?0:Math.min(1,o*5);for(let l=0;l<960;l+=24)n.fillStyle=(Math.floor(l/24)+(r?0:t>>2))%2?"#ee622d":"#ffd584",n.fillRect(0,l,1280,24);n.fillStyle="#050810",n.fillRect(64,58,1152,844);let c=r?190:Math.min(190,Math.max(0,Math.floor((o-.1)*338)));c>0&&n.drawImage(e,16,16,288,c,64,64,1152,c*4),n.font="44px "+s,n.fillStyle="#8cfff6",n.fillText("M-84  /  "+i.boot,128,834,753),n.fillText(Math.floor(100*o)+"%",1012,834),n.fillStyle="#ffe9b5",n.fillRect(128,852,1024*o,9),a<1&&!r&&(n.fillStyle="#ffe2ad",n.fillRect(0,460,1280,7)),n.restore()}function hv(n,e){let t=[],i=0;for(let[s,r]of n.entries()){for(let o of Array.from(r))t.push({glyph:o,i:s,at:i}),i+=e*(/[，。？！：、；….,?!:;]/u.test(o)?3.1:/[\x00-\x7f]/.test(o)?.6:1);i+=e*1.35}return t}function Af(){let n=document.createElement("canvas");n.width=1280,n.height=960;let e=n.getContext("2d"),t=Tf(),i=new li(n);i.minFilter=Dt,i.generateMipmaps=!1;let s={face:{value:i},time:{value:0},pulse:{value:0},steady:{value:0},day:{value:0},power:{value:1},lock:{value:-1},lamp:{value:0},sky:{value:new Ge},eye:{value:0}};for(let y of["scan","curve","sync","fringe","bloom","grain","shade"])s[y]={value:0};let r=new Xt({uniforms:s,vertexShader:`
  varying vec2 v;
  void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
  varying vec2 v;
  uniform sampler2D face;
  uniform vec3 sky;
  uniform float time, pulse, steady, day, power, lock, lamp, eye;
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
   float drift=fract(t*.26+sin(t*.7)*.07+wave*.095);
   float band=exp(-abs(q.y-drift)*29.);
   float agc=sync*(1.-steady);
   q.x+=shift*(.0022*sync+.042*broken*sync)+sync*broken*.014*sin(q.y*34.+time*32.)+agc*band*(.001+.014*slip);
   q.y+=agc*jitter*(.003+.093*slip+.22*broken)+start*.11*sin(t*53.)*min(1.,sync*5.);
   if(lock>=0.&&sync>0.) q.y=fract(q.y);
   vec2 gap=vec2(fringe*(.0016+r*.004+broken*.019),0.);
   vec3 col=vec3(texture2D(face,q+gap).r,texture2D(face,q).g,texture2D(face,q-gap).b);
   float raster=1.-.39*scan*(.5+.5*cos(q.y*1005.31));
   float snow=grain*(.072+broken*.73+.22*slip);
   float n=noise(gl_FragCoord.xy+floor(t*19.));
   float roll=1.-agc*.24*band;
   vec2 ref=v+vec2(eye*.85,.05*eye);
   // Blinds in the upper left glass and an amber lamp caught in the right bevel.
   vec2 off=(ref-vec2(.07,.84))*vec2(5.,4.);
   vec3 glass=vec3(.0018,.003,.004)+.035*sky*exp(-dot(off,off))*(.33+.67*smoothstep(-.1,.12,sin(74.*(ref.y+.052*ref.x))));
   float edge=pow(abs(p.x)*2.,9.)+pow(abs(p.y)*2.,13.);
   glass+=edge*(.012+.042*day)*vec3(.9,1.,1.);
   glass+=.24*lamp*vec3(1.,.51,.19)*exp(-pow(abs(ref.x-.966+.108*(ref.y-.5)*(ref.y-.5))*67.,2.)-pow(abs(ref.y-.77)*6.,2.));
   vec3 rgb=power*(col*raster*roll+n*snow)*(1.-1.21*shade*r);
   if(lock>=0. && steady==0. && sync>0.){
    float open=smoothstep(0.,.26,lock);
    rgb*=1.-smoothstep(open*.54,open*.54+.025,abs(p.y));
    rgb+=vec3(.92,.9,.76)*start*exp(-abs(p.y)*135.);
   }
   gl_FragColor=vec4(pow(max(rgb,vec3(0.)),vec3(2.05))*vec3(1.34,1.32,1.44)+glass,1.);
  }`}),o,a,c=-1,l="",u,h=0,d=-1,f=!1;function m(y){let v=[];for(let _ of y.split(`
`)){let C="";for(let E of _.match(/[A-Za-z0-9’'-]+\s?|./gu)||[])for(C&&e.measureText(C+E).width>1090&&!/^[。、，？！.,!?]/.test(E)&&(v.push(C),C=""),C+=E;e.measureText(C).width>1140;){let I=Array.from(C),P=I.length-1;for(;P>1&&e.measureText(I.slice(0,P).join("")).width>1100;)P--;v.push(I.slice(0,P).join("")),C=I.slice(P).join("")}v.push(C)}return v}function x(y){a=y;let{size:v=60,lang:_,text:C,page:E=0}=a,I=(_==="ja"?"MagiJP":"MagiCN")+', Consolas, "Microsoft YaHei", "Yu Gothic", monospace';o={pixel:I,sans:'"Microsoft YaHei", "Yu Gothic", sans-serif',serif:'SimSun, "Yu Mincho", serif',mono:'Consolas, "NSimSun", monospace'}[y.font]||I;let P=JSON.stringify([y.node,y.turn,y.title,C,E,_,v,o,y.rate,document.fonts.status]);if(P!==l){e.font=v+"px "+o;let S=m(C),b=Math.round(v*1.32),R=Math.max(1,Math.floor(564/b)),N=S.slice(E*R,E*R+R);u={rows:N,lead:b,pages:Math.ceil(S.length/R),events:hv(N,y.rate)},h=performance.now(),f=!y.rate||!!s.steady.value||!!y.command,l=P}return y.command&&(f=!0),d=-1,c<0&&g(performance.now()),u.pages}function g(y){if(c>=0||!u)return;let{title:v,command:_,info:C,phosphor:E,page:I=0,size:P}=a,{events:S,pages:b,rows:R,lead:N}=u,F=y-h,q=S.length;if(!f&&!s.steady.value)for(;q>0&&S[q-1].at>F;)q--;if(q===S.length&&(f=!0),q===d)return;d=q;let J=R.map(()=>""),[Y,se]=Qn[E]||Qn.green;for(let W=0;W<q;W++){let G=S[W];J[G.i]+=G.glyph}e.shadowBlur=0,e.fillStyle=se,e.fillRect(0,0,1280,960),e.fillStyle=Y,e.fillRect(77,68,1126,67),e.fillStyle="#141910",e.font="44px "+o,e.fillText("▸ "+v,98,117,850),e.fillText(String(I+1).padStart(2,"0")+" / "+String(b).padStart(2,"0"),985,117,205),e.fillStyle=Y,e.font=P+"px "+o,e.shadowColor=Y,e.shadowBlur=13*s.bloom.value,J.forEach((W,G)=>e.fillText(W,84,156+P+G*N,1124)),e.font="42px "+o,e.fillText(C,86,774,1090),e.fillRect(85,799,1102,3),e.font=Math.min(P,69)+"px "+o,e.fillText("> "+Array.from(_).slice(-20).join("")+"▌",84,877,1100),i.needsUpdate=!0}function p(y,v){let _=Math.floor(y*56);if(s.lock.value=y<0?-1:y*2.8,!!a){if(_<0){c>=0&&(h=v,d=-1,f=!a.rate||!!a.command),c=-1,g(v);return}c!==_&&(c=_,e.shadowBlur=0,Ef(e,t,_,a,o,s.steady.value||!s.sync.value),i.needsUpdate=!0)}}return{material:r,paint:x,boot:p,uniforms:s,finish(){f=!0},dispose(){i.dispose(),r.dispose()}}}var bs=1184532,Cc=3618615,Ss=14141097,Rc=16180934,dv=[63,6,91,79,102,109,125,7,127,111];function fv(n,e){let t=n.createLinearGradient(0,0,0,272);t.addColorStop(0,"#130a0b"),t.addColorStop(.47,"#2a1010"),t.addColorStop(1,"#100608"),n.fillStyle=t,n.fillRect(0,0,816,272),n.save(),n.translate(408,136),n.transform(1,0,-.076,1,0,0);let i=new Path2D,s=new Path2D;for(let[r,o]of[-269,-107,107,269].entries()){let a=dv[e[r]],c=(l,u,h,d=!1)=>{let f=a&l?i:s,m=d?43:48;f.moveTo(o+u+(d?0:-m),h+(d?-m:0));for(let[x,g]of[[12-m,-12],[m-12,-12],[m,0],[m-12,12],[12-m,12]])f.lineTo(o+u+(d?-g:x),h+(d?x:g));f.closePath()};c(1,0,-94),c(2,53,-47,!0),c(4,53,47,!0),c(8,0,94),c(16,-53,47,!0),c(32,-53,-47,!0),c(64,0,0)}for(let r of[-42,42])i.rect(-12,r-12,24,24);n.fillStyle="#391615",n.fill(s),n.shadowColor="#ff300a",n.shadowBlur=33,n.fillStyle="#ff3310",n.fill(i),n.shadowBlur=10,n.fillStyle="#ff7241",n.fill(i),n.restore(),n.fillStyle="#ffdfba0a",n.beginPath(),n.moveTo(0,0),n.lineTo(816,0),n.lineTo(816,58),n.lineTo(0,114),n.fill()}function pv(n){let e=n.createLinearGradient(0,0,0,192);e.addColorStop(0,"#071617"),e.addColorStop(.5,"#165050"),e.addColorStop(1,"#041313"),n.fillStyle=e,n.fillRect(0,0,688,192),n.textAlign="center",n.shadowColor="#40ffc0",n.shadowBlur=7;for(let[t,i]of[[!0,[88,92,96,100,104,108]],[!1,[53,60,75,95,120,160]]]){n.fillStyle=t?"#b7ffe1":"#74c8b3",n.font="bold 29px Arial, sans-serif",n.fillText(t?"FM":"AM",42,t?48:164),n.font="bold 30px Arial, sans-serif",i.forEach((s,r)=>n.fillText(s,104+108*r,t?48:164));for(let s=0;s<=50;s++){let r=s%5===0?31:s%2===0?19:12;n.fillRect(104+10.8*s,t?90:102,s%5?2:5,t?-r:r)}n.fillRect(23,t?90:99,640,3)}n.shadowBlur=0,n.fillStyle="#01060789",n.fillRect(478,0,13,192),n.shadowColor="#ff5b23",n.shadowBlur=13,n.fillStyle="#ff8443",n.fillRect(468,0,10,192),n.fillStyle="#ffe4ad",n.fillRect(471,0,3,192)}function Cf(n,e,t,i,s,r){n.put(zt([[s+5,r+5,2,61],[s+4,r+4,2,62.7],[s+3,r+3,1.5,63],[s-.6,r-.6,1,61.6,.18]]),"steel",9995113,t,i);let{ctx:o,map:a}=Nn(s*8,r*8);return n.finish[e]=a?{map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:e==="clock"?1.55:.86,roughness:.28,envMapIntensity:.12}:{roughness:.3},n.put(new qt(s,r),e,a?16777215:bs,t,i,61.9),o}function mv(n){n.turn("steel",Ss,100,28,61,[[14,0],[14,1],[13.5,2],[11,2],[11,0]],Nt),n.turn("rubber",Cc,100,28,62,[[12,0],[12,7],[11,8],[0,8]],Nt,48);for(let i=0;i<36;i++){let s=i*mn/36;n.box("resin",5789006,100+Math.sin(s)*12,28+Math.cos(s)*12,66,.88,.68,5.5,0,[0,0,-s])}n.turn("steel",Ss,100,28,69,[[10.5,0],[10,1.6],[9,2],[0,2]],Nt,48);for(let i=-7;i<=7;i++){let s=i*.32;n.box("resin",Rc,100+Math.sin(s)*16.5,28+Math.cos(s)*16.5,61.55,i%2?.6:1,i%2?1.6:2.8,.4,0,[0,0,-s])}n.mark("TUNING",Rc,100,12,61.65,20,4.2)}function gv(n){n.box("rubber",bs,-63,50.8,-5,103,1.7,101,.8);for(let t=0;t<25;t++)n.box("resin",Cc,-111+t*4,52,-5,2.3,1.6,98,.48);n.box("resin",Cc,55,50.8,-5,117,2,101,1);let e=(t,i,s,r,o)=>{n.box("rubber",bs,t,52,i,s+2,1,16,.45),n.box("resin",r,t,53.55,i,s,4.5,14,1.1),n.mark(o,bs,t,56,i,Math.min(s-3,o.length*2.8),4.8,go)};e(43,30,75,Ss,"S N O O Z E"),e(94,30,21,15234360,"SLEEP");for(let[t,i]of["ALARM","TIME","HOUR","MIN"].entries())e(17.5+25*t,6,21,10722189,i);for(let[t,i,s]of[[28,"AM      FM",11],[82,"VOLUME",-6]])n.box("rubber",bs,t,52,-26,42,1,6),n.box("resin",9012605,t+s,53.5,-26,11,4,10,.8),n.box("steel",Ss,t+s,55.7,-26,1.4,.6,8),n.mark(i,Rc,t,52.1,-40,27,5,go)}function Rf(){let n=new Fi,{group:e}=n;e.name="MAGIUS / CR-85";let t=Nn(512,96);t.ctx&&Ac(t.ctx),n.finish.veneer={roughness:.4,map:t.map??null};for(let u of[-103,103])for(let h of[-48,41])n.box("rubber",bs,u,2.5,h,22,5,19,1.6);n.box("rubber",Cc,0,6,-6,249,5,122,2),n.box("veneer",13350821,0,28,-6,258,46,130,3.2),n.box("resin",bs,0,28,58.5,249,42,6,1.7),n.put(zt([[252,43,3,56],[252,43,3,60],[251,42,3,62],[248,39,2,62],[247,38,2,61]]),"steel",Ss,0,28);let i=Cf(n,"clock",-66,28,102,34),s=Cf(n,"dial",34,23.5,86,24);s&&pv(s),n.mark("M A G I U S",Rc,9,41.8,61.7,32,6.2),n.box("steel",Ss,31,41.8,61.6,.7,4,.4),n.mark("CR-85     FM / AM",Ss,54,41.8,61.7,37,4.7),mv(n),gv(n),n.bake();for(let u of["clock","dial"])n.mesh[u].castShadow=n.mesh[u].receiveShadow=!1;let r=-1,o=0,a=!1;function c(u){if(a||u<o)return;o=u+200;let h=new Date,d=h.getHours()*60+h.getMinutes();if(r===d)return;r=d;let f=String(h.getHours()).padStart(2,"0"),m=String(h.getMinutes()).padStart(2,"0");n.mesh.clock.name="Clock / "+f+":"+m,i&&(fv(i,f+m),n.mesh.clock.material.map.needsUpdate=!0)}c(0);function l(){if(!a){a=!0,e.removeFromParent();for(let u of Object.values(n.mesh))u.geometry.dispose(),u.material.map?.dispose(),u.material.dispose();e.clear()}}return{group:e,update:c,dispose:l}}function Pf(n){let e=n;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function If(n,e,t=!1){let{ctx:i,map:s}=Nn(n,e),r=Pf(4786),o=n,a=e;t&&(i.translate(n,0),i.rotate(Math.PI/2),o=e,a=n),i.fillStyle=t?"#794535":"#95543b",i.fillRect(0,0,o,a);let c=a/(t?45:8);for(let l=0;l<a-.01;l+=c){let u=t?r()*.28:.06+r()*.18;i.fillStyle="rgba(20,6,6,"+u+")",i.fillRect(0,l,o,c),i.save(),i.beginPath(),i.rect(0,l,o,c),i.clip();let h=r()*o,d=l+r()*c;for(let f=0;f<c*5;f++){let m=l+r()*c,x=r()*o*1.35-o*.35,g=r()**2*o*.75+21;i.beginPath(),i.strokeStyle=r()<.46?"rgba(246,192,132,.12)":"rgba(46,12,2,.19)",i.lineWidth=.2+r()*1.23;for(let p=0;p<g;p+=9){let y=x+p,v=(y-h)*.004,_=(m-d)/c;i.lineTo(y,m+Math.sin(y*.01+m*.063)*1.5+Math.cos(y*.015+m*.12)+33*_*Math.exp(-v*v-5*_*_)+Math.sin(y*.064)*.47)}i.stroke()}if(i.restore(),t){let f=i.createLinearGradient(0,l,0,l+c);for(let[m,x]of[[0,"#1c0d0aee"],[.047,"#120602cc"],[.081,"#19080377"],[.23,"#c581560a"],[.68,"#ffb88612"],[.9,"#ffca8530"],[.96,"#ffbf853f"],[1,"#341606dd"]])f.addColorStop(m,x);i.fillStyle=f,i.fillRect(0,l,o,c)}else i.fillStyle="#280f0cc0",i.fillRect(0,l,o,1.4),i.fillStyle="#e7ae8266",i.fillRect(0,l+1.6,o,1.2)}for(let l=0;l<o*a/22;l++)i.fillStyle=r()<.55?"#ffe9b528":"#0a01053a",i.fillRect(r()*o,r()*a,r()*5+.3,r()*1.5);return s.anisotropy=8,s}function xv(){let{ctx:n,map:e}=Nn(768,896),t=Pf(945),i=n.createLinearGradient(0,0,0,896);i.addColorStop(0,"#16263d"),i.addColorStop(.53,"#418793"),i.addColorStop(1,"#112127"),n.fillStyle=i,n.fillRect(0,0,768,896);for(let s=0;s<16;++s){let r=s*58,o=176+t()*330;n.fillStyle=t()<.5?"#162131":"#0a1622",n.fillRect(r,896-o,72,540);for(let a=0;a<4;++a)for(let c=0;c<15;++c)t()>.21||(n.fillStyle=t()<.7?"#90bfc1":"#ffe6a9",n.shadowColor=n.fillStyle,n.shadowBlur=16,n.fillRect(r+a*16+4,911-o+c*26,8,11),n.shadowBlur=0)}for(let s=0;s<1300;s++){let r=768*t(),o=896*t();n.fillStyle="#a8e7ff40",n.fillRect(r,o,1+t(),2+Math.pow(t(),8)*92),n.fillStyle="#d5fffda6",n.fillRect(r,o+3,2,1.4)}return e}function _v(){let{ctx:n,map:e}=Nn(2048,1024);n.fillStyle="#fff",n.fillRect(0,0,2048,1024),n.translate(1024,512),n.scale(1024,1024);function t(i,s,r,o,a,c,l){n.save(),n.translate(i,s),n.rotate(a),n.filter="blur("+c+"px)",n.fillStyle="rgba(14,3,5,"+l+")",n.beginPath(),n.roundRect(-r/2,-o/2,r,o,Math.min(r,o)*.15),n.fill(),n.restore()}for(let[i,s,r,o,a]of[[-.36,-.049,.6,.37,-.435],[.248,.313,.526,.202,.105],[.232,.013,.092,.092,0],[.413,-.075,.145,.041,.24],[.621,-.14,.176,.04,.5],[.65,.18,.18,.121,.22]])t(i,s,r*1.06,o*1.09,a,26,.66),t(i,s,r*.98,o*.98,a,6,.86);return t(0,-.483,2,.13,0,47,.95),e.colorSpace=Dn,e}function yv(n){let e=new Fi,t=13943195,i=5849397,s=4404010;e.box("rubber",1907481,0,0,5,144,254,15,7),e.box("resin",t,0,0,26,144,253,42,12),e.box("resin",11377527,0,2,47,135,237,6,4),e.box("resin",t,0,0,51,133,234,7,5),e.box("rubber",s,30,-5,55,60,78,3,2);for(let o=0;o<12;o++){let a=12+o%3*18,c=22-Math.floor(o/3)*18;e.box("resin",o===11?10893600:10128241,a,c,59,15.2,15,7,2),e.mark("123456789*0#"[o],16773076,a,c,62.6,6,8)}e.box("steel",8216893,30,51,56,60,20,3,1),e.box("resin",15981997,30,51,58,56,16,2),e.mark("EXT.   317",s,30,51,59.15,44,10);for(let o=0;o<5;o++)e.box("rubber",s,30,-65-o*5,55,47,1.9,1.9,.65);e.box("pilot",14102549,31,86,56,25,7,4,2);for(let o of[-1,1]){let a=o*89;e.box("rubber",s,-34,a,55,58,60,12,6),e.box("resin",t,-34,a,76,61,64,43,12),e.box("resin",12035714,-34,a,61,62,62,3,1),e.turn("resin",11179894,-34,a,49,[[24,0],[27,4],[27,8],[23,10]],Nt)}for(let o=0;o<21;o++){let a=(o-10)*.1;o||e.tube("resin",15256994,22,[[-34,-98,88],[-34,-58,94],[-34,0,99],[-34,58,94],[-34,98,88]],32,20),o>=3&&o<=17&&e.box("resin",11244916,-34,a*78,77-a*a*8,25,2.4,6,1)}let r=[];for(let o=0;o<=380;o++){let a=o/380,c=a*2*Math.PI*38;r.push([-34+70*a+.7*Math.sin(a*6)+6*Math.cos(c)*Math.cos(a*Math.PI),-120-144*Math.sin(a*Math.PI)+6*Math.cos(c)*Math.sin(a*Math.PI),75-40*a+6*Math.sin(c)])}return e.tube("rubber",i,2.4,r,450,6),e.box("rubber",i,-32,-123,75,10,15,10,2),e.tube("resin",i,3.8,[[0,120,14],[0,178,11],[0,275,10],[0,560,11]]),e.bake(),e.group.position.set(.731,.474,-.505),e.group.name="Extension 317",n.add(e.group),o=>{e.mesh.pilot.material.emissiveIntensity=o?8:.07,e.group.rotation.z=o?.005:0}}function Lf(n){let e=[];function t(d,f,m,x,g,p,y,v=.68,_=0){let C=new et(_?new Ni(d,f,m,2,_):new Pt(d,f,m),new xt({color:y,roughness:v}));return C.position.set(x,g,p),C.castShadow=C.receiveShadow=!0,n.add(C),C}function i(d,f,m){e.push(f),Object.assign(d.material,{map:f,bumpMap:f,bumpScale:m})}let s=t(3.2,2,.04,0,.68,-.534,14732986,.71);i(s,If(2048,1024,!0),.0032);let r=t(2,.055,1,0,-.0275,0,15982028,.355,.009);i(r,If(2048,1024),82e-5);let o=_v();e.push(o),r.material.aoMap=o,r.material.aoMapIntensity=1,r.material.roughnessMap=r.material.map,r.material.roughness=1.06,t(2,.007,.98,0,-.043,.014,5581853,.36,.003),t(1.95,.49,.935,0,-.307,-.008,3152921,.82,.006);for(let d=-1;d<=1;d++){let f=d*.637,m=t(.627,.24,.048,f,-.187,.463,6961450,.6,.005);m.material.map=r.material.map,t(.189,.049,.016,f,-.128,.49,10251322,.38,.005).material.metalness=.72,t(.155,.024,.024,f,-.13,.507,4534563,.32,.005)}t(2,.031,.023,0,.016,-.488,3284761,.37,.004);let a=t(.98,1.05,.023,-.93,.648,-.478,2111566);a.castShadow=!1;let c=xv();e.push(c),a.material.emissive.set(13762303),a.material.emissiveMap=c;for(let d=0;d<16;d++){let f=t(1.03,.024,.05,-.93,.172+d*.061,-.426,2368809);f.rotation.x=-.44}for(let d=0;d<2;d++)t(.044,1.085,.102,-1.445+d*1.022,.64,-.437,2694941,.51,.002);t(1.095,.035,.16,-.934,.115,-.44,6044715,.54,.003);for(let d=0;d<2;d++)t(.003,.945,.005,-.55-d*.296,.627,-.397,6640709);for(let d=0;d<6;d++)t(.201,.0019,.124,.671+d*.002,.002+d*.0017,.182,15652006).rotation.y=-.09-d*.031;let l=t(.061,.014,.038,.679,.02,.204,7483942,.47,.003);l.rotation.y=.27;let u=new et(new In([[.016,0],[.016,.005],[.009,.013],[.007,.036],[.019,.043],[.022,.052],[.018,.066],[0,.071]].map(([d,f])=>new fe(d,f)),28),new xt({color:6501921,roughness:.36}));u.position.set(.679,.027,.204),u.castShadow=!0,n.add(u);let h=yv(n);return{panes:a,ring:h,dispose(){for(let d of e)d.dispose()}}}var vv=`
 varying vec2 uv0;
 void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,Mv=`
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
`,bv=`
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
`;function Df(n,e){let t=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new Xt({uniforms:t,vertexShader:vv,fragmentShader:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Uf(n){let e=n.extensions.has("EXT_color_buffer_float")?Ui:pn,t=new rs(1,1),i=new hn(1,1,{type:e,depthTexture:t,samples:Math.min(4,n.capabilities.maxSamples)}),s=[4,12,30].map(()=>new hn(1,1,{type:e,depthBuffer:!1})),r=Df(Mv,{frame:null,px:new fe,first:1}),o=Df(bv,{frame:i.texture,zbuf:t,px:new fe,day:0,clock:0,grain:0,focal:1.55,exposure:1,tight:s[0].texture,mid:s[1].texture,haze:s[2].texture}),a=new et(new qt(2,2),o);a.frustumCulled=!1;let c=new us(-1,1,1,-1,0,1),l=new fe;function u(){n.getDrawingBufferSize(l),i.setSize(l.x,l.y),s.forEach((d,f)=>{let m=[4,12,30][f];d.setSize(Math.ceil(l.x/m),Math.ceil(l.y/m))}),o.uniforms.px.value.set(1/l.x,1/l.y)}function h(d,f,m,x,g){n.setRenderTarget(i),n.render(d,f);let p=i;a.material=r;for(let v of s){let _=r.uniforms;_.px.value.set(1.38/p.width,1.38/p.height),_.frame.value=p.texture,_.first.value=+(p===i),n.setRenderTarget(v),n.render(a,c),p=v}let y=o.uniforms;y.clock.value=g.steady?0:Math.floor(x*.015),y.day.value=+g.day,y.grain.value=g.steady?.018:.044,y.exposure.value=g.day?.84:1.11,y.focal.value=m,a.material=o,n.setRenderTarget(null),n.render(a,c)}return{resize:u,render:h,dispose(){a.geometry.dispose(),o.dispose(),r.dispose(),i.dispose(),t.dispose(),s.forEach(d=>d.dispose())}}}function Nf(n,e,t,i){let s=new Sc({antialias:!1,alpha:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Ta,n.append(s.domElement);let r=new ss,o=new Rt(26,1,.025,9),a=new Tc,c=new hr(s),l=c.fromScene(a,.04);r.environment=l.texture,a.dispose(),c.dispose(),r.background=new Ge("#100c0d");let u=Af(),h=wf(r),d=Lf(r),f=Uf(s),m=Rf();r.add(m.group);let x=new et(new Pt(.251,.017,.066),new xt({color:2367003}));x.position.set(0,-.0085,-.039),m.group.add(x);let g=new ro(10201561,8479310,.25),p=new hs(8900351,.88);p.position.set(-1.3,1.35,-1.7);let y=new sr(16759672,1,1.88,.97,.74,2);y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.camera.near=.04,y.shadow.camera.far=2.3,y.shadow.bias=-2e-4,y.shadow.normalBias=.0011;let v=new Pn(16751197,.06,.93,2),_=new sr(16760689,.74,1.36,.705,.73,2);_.castShadow=!0,_.shadow.mapSize.set(512,512),_.shadow.camera.near=.08,_.shadow.bias=-4e-4,_.shadow.normalBias=.001;let C=new Pn(16756057,.12,.87,2),E=new Pn(4441054,.13,1.22,2);E.position.set(-.775,.56,-.11);let I=new Pn(16760713,.22,1.15,2);I.position.set(.47,.37,.025);let P=new Pn(6807020,.048,1.35,2);P.position.set(.012,.43,.115);let S=new hs(16768437,0);S.target.position.set(.03,0,.12),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-1.45,right:1.45,top:1.1,bottom:-1.1,near:.06,far:5}),S.shadow.camera.updateProjectionMatrix(),S.shadow.bias=-2e-4,S.shadow.normalBias=8e-4,S.shadow.autoUpdate=!1,r.add(S,S.target);let b=new hs(16768697,.3);b.position.set(1,1,1),r.add(g,p,y,y.target,_,_.target,v,C,E,b,I,P);let R,N,F=0,q="quiet",J=0,Y=!0,se=new L,W=new L,G=new L,re=new fe,oe=new L,Te=new L,Fe=Yu(s.domElement,(de,he)=>{if(e.device!=="tv"||!R)return"";let Oe=s.domElement.getBoundingClientRect(),Xe=1/0,T="";for(let[O,U]of Object.entries(xi)){if(Te.set(...U.center).multiplyScalar(.001).applyMatrix4(R.receiver).project(o),Math.abs(Te.z)>1)continue;let B=Oe.left+Oe.width*(.5+.5*Te.x),Z=Oe.top+Oe.height*(.5-.5*Te.y),ie=Math.hypot(de-B,he-Z),Q=.025*9/(9-(Te.z+1)*.5*(9-.025)),ne=Math.max(13,Oe.height*U.radius*5e-4*o.projectionMatrix.elements[5]/Q);ie<=ne&&ie<Xe&&(T=O,Xe=ie)}return T},t,i),X;function ue(){let{color:de,device:he,keyboard:Oe,lamp:Xe,day:T,theme:O}=e,U=[de,he,Oe,Xe].join("/");if(N!==U){let A=pf({device:he,color:de,keyboard:Oe,lamp:Xe,screenMaterial:u.material,staged:!0});R?.dispose(),R=A,N=U,r.add(R.group),y.position.copy(R.lampPoint),v.position.copy(R.lampPoint),y.target.position.set(.225,-.025,.082),_.position.copy(y.position),_.position.z-=.105,_.position.y-=.292,_.position.x-=.182,_.target.position.set(.468,.436,-.52);let{position:M,quaternion:k}=R.screen;oe.set(0,0,1).applyQuaternion(k),C.position.copy(M).addScaledVector(oe,.139),C.position.y-=.156;let $=he==="tv";m.group.position.set($?.116:he==="desktop"?.055:.148,$?.48:he==="desktop"?.504:.397,$?-.059:he==="desktop"?-.045:-.026),m.group.position.applyMatrix4(R.receiver),m.group.quaternion.copy(k),x.visible=$;for(let ce of[y,_])ce.shadow.autoUpdate=!1,ce.shadow.needsUpdate=!0}let B=e.sky,[Z,ie,Q,ne,Ee,Re]=Zu(B);R.tune(e),r.environmentIntensity=T?.4:B==="night"?.065:.092,d.panes.material.emissiveIntensity=ne,d.panes.material.emissive.set(ie),g.intensity=Q,g.color.set(Z),g.groundColor.set(Ee),p.intensity=T?1.25:B==="night"?.26:.68,p.color.set(Z),b.color.set(B==="night"?16772046:Z),b.intensity=T?.46:B==="night"?.094:.36,E.color.set(ie),E.intensity=.151+Re*.18+(B==="blueHour"?.132:0),S.position.set(-1.68,B==="noon"?1.42:B==="dawn"?.92:.56,-1.23),S.color.set(ie),S.intensity=Re*1.6,(X!==B||y.shadow.needsUpdate)&&(S.shadow.needsUpdate=!0),X=B,u.uniforms.sky.value.set(ie),C.color.set((Qn[e.phosphor]||Qn.green)[2]);for(let[A,M]of Object.entries(Eo(e,"tubeCRT")))u.uniforms[A].value=M;u.uniforms.steady.value=+e.steady,u.uniforms.day.value=+T}function V(){let de=n.clientWidth,he=n.clientHeight;!de||!he||(s.setPixelRatio(Math.min(window.devicePixelRatio,1.8,Math.sqrt(4608e3/(de*he)))),o.aspect=de/he,o.fov=2*Math.atan(Math.max(.231,.445/o.aspect))*180/Math.PI,o.updateProjectionMatrix(),s.setSize(de,he,!1),f.resize())}let te=new ResizeObserver(V);te.observe(n),n.addEventListener("pointermove",de=>{let he=n.getBoundingClientRect();re.set((de.clientX-he.left)/he.width-.5,(de.clientY-he.top)/he.height-.5)}),n.addEventListener("pointerleave",()=>re.set(0,0)),ue(),V();function _e(de){if(!n.clientWidth||!n.clientHeight){F=de;return}let he=Math.min(.09,Math.max(0,(de-F)/1e3));F=de;let Oe=(de-J)/1e3,Xe=q==="reboot",T=Xe||q==="loading",O=Oe-(Xe?.73:0);u.boot(T&&O>=0&&O<2.8?O/2.8:-1,de);let U=T&&O<.49&&O>=0?.97-O*1.6:q==="signal"?Math.max(0,1-Oe/1.26):0,B=Xe&&O<0?0:q==="blackout"&&Oe<1.6&&!e.steady?.045:1,Z=q==="lamp"&&Oe<1.65&&!e.steady?.56+.43*Math.cos(16*Oe):1,ie=e.lit?Z*(q==="blackout"?B:1):0,Q=e.lamp==="banker";R.setLamp(ie*(Q?1.67:2.85)),y.intensity=ie*(e.day?.23:Q?.67:1.13),I.intensity=ie*(Q?.021:.045),P.intensity=B*(e.day?.008:.025),_.intensity=ie*(Q?1.4:5.75),v.intensity=ie*.112,C.intensity=B*(.098+U*.043+(T&&O>=0&&O<2.8&&!e.steady?.163:0)),u.uniforms.lamp.value=ie,u.uniforms.eye.value=(o.position.x+.015)*.16,u.uniforms.pulse.value=U,u.uniforms.time.value=de*.001,u.uniforms.power.value=B;let ne=e.steady?1:1-Math.exp(-he*8),Ee=e.zoom;if(Ee){let{width:Re,height:A}=R.screen.userData.size,M=e.device==="tv"&&o.aspect>1.08,k=Math.max(A,Re/o.aspect)*(M?.865:.686)/Math.tan(o.fov*Math.PI/360);se.copy(R.screen.position),M&&(se.x+=.056,se.y+=.008),W.copy(se).addScaledVector(oe,k),M?(W.x-=.254*k,W.y-=.051,W.z+=.048):W.y+=.014}else se.set(-.012,.224,0),W.set(-.035,.407,1.795);e.steady||(W.x+=re.x*(Ee?.021:.064),W.y-=re.y*(Ee?.018:.032)),Y&&(o.position.copy(W),G.copy(se),Y=!1),o.position.lerp(W,ne),G.lerp(se,ne),o.lookAt(G),m.update(de),d.ring(q==="phone"&&Oe<3.6&&(e.steady||Oe%1.14<.52)),R.update(he),f.render(r,o,G.distanceTo(o.position)-.05,de,e)}return s.setAnimationLoop(_e),{update:ue,finish:u.finish,setPhoto:h.setPhoto,photos:h.prints.map(de=>de.image),paint:u.paint,key:(de,he)=>R.keyDown(de,he),event(de){q=de,J=performance.now()},dispose(){s.setAnimationLoop(null),Fe(),h.dispose(),te.disconnect(),R.dispose(),u.dispose(),l.dispose(),d.dispose(),m.dispose(),f.dispose(),y.shadow.dispose(),_.shadow.dispose(),S.shadow.dispose(),x.geometry.dispose(),x.material.dispose();let de=new Set;r.traverse(he=>{he.isMesh&&(de.add(he.geometry),de.add(he.material),he.material.map&&de.add(he.material.map))});for(let he of de)he.dispose();s.dispose(),s.domElement.remove()}}}var Ff=Math.PI*2;function Bi(n,e,t){let i=n.createBuffer(1,Math.ceil(e*32e3),32e3),s=i.getChannelData(0),r=55919;function o(c,l,u,h,d=h,f=6,m=55e-5){let x=Math.round(c*32e3),g=Math.min(Math.round(l*32e3),s.length-x),p=0,y=0,v=0,_=u,C=Math.exp(-f/g);for(let E=0;E<g;E++){let I=h+(d-h)*E/g,P;h<0?(r=Math.imul(r,1664525)+1013904223>>>0,y+=(r/2147483648-1-y)*Math.min(.95,-Ff*I/32e3),v+=(y-v)*.043,P=y-v):(p+=Ff*I/32e3,P=Math.sin(p)),s[x+E]+=P*_*Math.min(1,E/(m*32e3),(g-E-1)/100),_*=C}}function a(c,l,u){o(c,.033,.58*u,-4400,-800),o(c,.052,.34*u,l,l*.72),o(c+.004,.11,.26*u,l*.42,l*.39)}return t(o,a),i}function Sv(n,e,t,i){let s=t!=="normal",r=t==="space",o=(e?1.13:.93)*(r?.69:s?.82:1);return Bi(n,.34,(a,c)=>{let l=i?.007:.002,u=i?s?1.13:.92:.59;a(0,.018,.15,-2300,-700),c(l,(i?720:1030)*o,u),a(l,.021,.16*u,1740*o,980*o),a(l,e?.19:.101,.088*u,1370*o,1358*o),a(l+.001,e?.23:.12,(e?.056:.027)*u,2130*o),i?(c(.014,434*o,.63*u),a(.015,.118,s?.28:.13,184*o,152*o)):(a(.004,.044,.093,785*o,1520*o),a(.01,.16,.049,1756*o,1764*o),a(.012,.018,.19,-3700,-840)),s&&(c(.019,r?319:378,.4*u),a(.025,.098,.075*u,r?520:806),i&&!r&&c(.035,680,.28)),a(.018,.29,(s?.12:.061)*u,102,99),a(.023,.16,.05*u,251)})}function wv(n,e){e(0,525,.61),n(.003,.42,.16,74,124,3,.017),n(.007,.38,.061,156,239,2),n(.016,.447,.22,-980,-3700,2,.01),n(.18,.28,.049,925,1128,3,.032),e(.49,346,.67),e(.522,528,.31),n(.5,2.12,.04,71,72.6,.18,.055),n(.53,2.09,.052,-3450,-2580,.27,.046),n(.56,.26,.06,808,818,.1,.008),n(.56,.26,.016,1616,1636,.2,.008);for(let t=0;t<7;t++){let i=.845+t*.25;n(i,.19,.035,-1650,-4480,.6);for(let s=0;s<10;s++){let r=t*83+617>>s&1?1390:895;n(i+s*.0185,.0185,.047,r,r+6,.08,.002)}}e(2.61,460,.46),n(2.65,.148,.105,932,932,4),n(2.65,.13,.024,1864)}function Tv(n,e){if(e==="loading")return Bi(n,2.8,wv);if(e==="reboot"||e==="blackout")return Bi(n,.73,(t,i)=>{i(0,416,.94),i(.019,257,.65),t(.01,.36,.12,618,48),e==="reboot"&&(t(.024,.67,.35,57,48,4,.022),t(.024,.58,.22,114,96,4,.014),t(.027,.34,.085,228,192,4,.01),t(.02,.38,.31,-1220,-330,4))});if(e==="knock")return Bi(n,.76,(t,i)=>{for(let[s,r]of[[0,142],[.32,129]])i(s,r*2.3,.72),t(s,.34,.39,r,r*.85),t(s+.013,.22,.17,r*1.57)});if(e==="signal")return Bi(n,1.28,t=>{t(0,1.26,.41,-3800,-290,3);for(let i=0;i<8;i++){let s=58+i%3;t(i*.15,.16,.105-.011*i,s*2,s*1.8,2),t(i*.15,.14,.06-.006*i,s*4,s*3.6,3)}});if(e==="lamp"||e==="lampOn"||e==="lampOff")return Bi(n,e==="lamp"?1.58:.2,(t,i)=>{if(i(0,e==="lampOff"?443:618,.84),i(.029,373,.37),e==="lamp")for(let s of[.18,.52,.86,1.22])t(s,.24,.12,100,89),t(s,.16,.09,-2050,-700)});if(e==="phone")return Bi(n,2.12,(t,i)=>{for(let s of[0,.16,.32,.48,1.12,1.28,1.44,1.6])i(s,602,.16),t(s,.48,.135,1010,1008),t(s,.37,.1,1272,1274)});if(e==="dawn")return Bi(n,1.02,t=>{for(let i of[0,.33,.66])t(i,.24,.066,1510,2450,3,.021)})}function Of(){let n,e,t=!1,i=!1,s=new Map,r=new Set;function o(){if(!(i||!window.AudioContext)){if(!n){n=new window.AudioContext,e=n.createGain(),e.gain.value=t?0:.33;let d=n.createWaveShaper();d.curve=Float32Array.from({length:1025},(f,m)=>.71*Math.tanh((m-512)/364)),e.connect(d).connect(n.destination)}n.state==="suspended"&&n.resume().catch(()=>{})}}function a(d,f,m,x=1,g=!1){let p=n.createBufferSource(),y=n.createStereoPanner();p.buffer=d,p.playbackRate.value=x,y.pan.value=m,p.connect(y).connect(e);let v={source:p,transport:g};r.add(v),p.onended=()=>{r.delete(v),p.disconnect(),y.disconnect()},p.start(f)}function c(d,f="",m=!0){if(!n||t||i)return;let x=f==="Space"?"space":/^(Enter|NumpadEnter|Return)$/.test(f)?"return":"normal",g=[d==="F",x,m].join("/");s.has(g)||s.set(g,Sv(n,d==="F",x,m));let p=f.startsWith("Key")?"QAZWSXEDCRFVTGBYHNUJMIKOLP".indexOf(f[3]):-1,y=x==="return"?.26:p<0?0:(p-12)*.019,v=1+.21*y+(Math.random()-.5)*.05;a(s.get(g),n.currentTime,y,v)}function l(d){if(!n||t||i||d==="quiet")return;let f=d==="reboot",m=d==="loading",x=f?[d,"loading"]:[d];for(let y of x)if(!s.has(y)){let v=Tv(n,y);if(!v)return;s.set(y,v)}let g=n.currentTime;if(f||m||d==="blackout")for(let y of r)y.transport&&y.source.stop(g);let p={knock:-.77,phone:.52,dawn:-.58,lamp:-.62,lampOn:-.62,lampOff:-.62};a(s.get(d),g,p[d]??0,1,f||m),f&&a(s.get("loading"),g+.73,0,1,!0)}function u(d){if(t!==d&&(t=d,!(!n||i)&&(e.gain.setTargetAtTime(t?0:.33,n.currentTime,.005),t)))for(let f of r)f.source.stop(n.currentTime+.025)}function h(){i||(i=!0,r.clear(),s.clear(),n?.close().catch(()=>{}))}return{unlock:o,fx:l,key:c,mute:u,dispose:h}}var ws=8,wu=32768,sn=512*1024,Ic=16384,Bf="nightdesk/1",kf=new TextEncoder,nn=n=>{if(!n)throw new Error("protocol")},zf=n=>Number.isInteger(n)&&n>=0&&n<ws,Vf=(n,e)=>Number.isSafeInteger(e?.turn)&&e.turn>=0&&!!Kt(n,e.node),Hf=(n,e)=>n[(n.indexOf(e)+1)%n.length];function Gf(n,e){return nn(Vf(n,e)),{book:n,state:{node:e.node,turn:e.turn},me:0,order:[0],actor:0}}function Wf(n){let e=Array.from({length:ws},(t,i)=>i).find(t=>!n.order.includes(t));return nn(zf(e)),n.order.push(e),e}function Xf(n,e){nn(e!==0&&n.order.includes(e)),n.actor===e&&(n.actor=Hf(n.order,e)),n.order=n.order.filter(t=>t!==e)}function qf({order:n,actor:e,state:t},i){return{type:"seats",order:[...n],actor:e,state:{...t},me:i}}function Yf(n,e,{order:t,actor:i,state:s,me:r}){return nn(Array.isArray(t)&&t.length<=ws&&t.every(zf)&&t[0]===0&&new Set(t).size===t.length&&r!==0&&t.includes(r)&&t.includes(i)),nn(Vf(n,s)),e&&nn(e.me===r&&e.state.node===s.node&&e.state.turn===s.turn),{book:n,me:r,order:t,actor:i,state:{node:s.node,turn:s.turn}}}function Tu(n,e){return!!n&&n.order.length>=2&&n.actor===e&&n.state.turn<Number.MAX_SAFE_INTEGER&&Kt(n.book,n.state.node).choices.length>0}function Eu(n,e,t){if(!Tu(n,e))return!1;let i=Ls(n.book,n.state,t);return i?(n.state=i,n.actor=Hf(n.order,e),!0):!1}function Zf(n,{type:e,sdp:t}){let i=JSON.stringify({protocol:Bf,link:n,type:e,sdp:t});return Pc(i,e,n),i}function Pc(n,e,t){nn(typeof n=="string"&&n.length<=wu);let i=JSON.parse(n);nn(i?.protocol===Bf&&typeof i.link=="string"&&/^[0-9a-f]{32}$/.test(i.link)&&(!t||t===i.link)&&i.type===e&&typeof i.sdp=="string");let s=i.sdp.match(/^m=.*$/gm);return nn(s?.length===1&&/^m=application \d+ (?:UDP\/)?DTLS\/SCTP /.test(s[0])),nn(/^a=candidate:/m.test(i.sdp)),{link:i.link,description:{type:e,sdp:i.sdp}}}function Au(n){nn(typeof n=="string"&&n.length<=1024&&kf.encode(n).length<=1024);let e=JSON.parse(n);return nn(typeof e?.type=="string"),e}function Jf(n){let e=kf.encode(JSON.stringify(n));if(e.length>sn)throw new Error("tooLarge");return e}function $f(n){if(n>sn)throw new Error("tooLarge");nn(Number.isInteger(n)&&n>0);let e=new Uint8Array(n),t=0;return i=>(nn(i instanceof ArrayBuffer&&i.byteLength===Math.min(Ic,n-t)&&t<n),e.set(new Uint8Array(i),t),t+=i.byteLength,t===n?yi(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))):null)}var Ev={solo:["单机 · 可供 2–8 人直连","ソロ · 2～8 人で直接接続","Solo · 2–8 players over a direct connection"],host:["房主","ホスト","Host"],guest:["玩家","プレイヤー","Player"],online:["人在线","人が参加中","online"],yours:["轮到你了","あなたの番","Your turn"],next:["轮到","次の手番：","Playing: "],waiting:["等待玩家加入","参加者を待っています","Waiting for players"],sent:["等待房主确认行动…","ホストの確認待ち…","Waiting for confirmation…"],end:["已到结局 · 离开联机后可重开","終了 · 退出すると再開できます","The end · Leave to restart"],invite:["创建邀请","招待を作る","Create invitation"],another:["再邀请一人","もう一人招待","Invite another player"],join:["生成答复并加入","返信を作って参加","Create reply & join"],accept:["确认答复","返信を確定","Accept reply"],cancel:["取消邀请","招待を取り消す","Cancel invitation"],leave:["退出联机","退出する","Leave session"],input:["收到的邀请","届いた招待","Invitation from host"],reply:["收到的答复","届いた返信","Reply from guest"],offer:["将此邀请私发给一人，再粘贴对方答复。","この招待を一人に送り、届いた返信を貼り付けてください。","Send this invitation privately to one player, then paste their reply."],answer:["将此答复发回房主，等房主确认。","この返信をホストに送り、確認を待ってください。","Send this reply back to the host and wait for confirmation."],copy:["复制","コピー","Copy"],copied:["已复制","コピーしました","Copied"],manual:["请手动复制选中的连接码。","選択されたコードを手動でコピーしてください。","Copy the selected code manually."],stun:["使用 Google 公共 STUN（向其发送 IP 地址）","Google 公開 STUN を使用（IP アドレスを送信）","Use Google public STUN (shares your IP with Google)"],privacy:["仅与信任的人交换连接码，直连会暴露网络地址。房主共享当前完整剧本和进度。加入会替换当前游玩内容，请先保存。","信頼できる相手とだけコードを交換してください。直接接続では通信先に IP アドレスが伝わります。ホストは脚本全体と進行状況を共有します。参加するとプレイ中の作品が置き換わるので、先に保存してください。","Exchange codes only with trusted players. A direct connection can reveal network addresses. Hosting shares the full story and progress. Joining replaces your current game; save it first."],help:["默认无需服务器。跨网络时双方可勾选 STUN 后重试；部分 NAT 下仍可能失败。断线后由房主重新邀请。","初期設定ではサーバー不要。別の回線なら両者で STUN を有効にして再試行できます。NAT によっては接続できません。切断後はホストが再招待します。","No server by default. Across networks, both players can opt into STUN and retry. Some NATs still block direct play. To reconnect, ask the host for a new invitation."],unsupported:["此浏览器缺少 WebRTC 支持。","このブラウザーでは WebRTC が使えません。","WebRTC is unavailable in this browser."],gather:["正在生成连接码…","コードを作成中…","Preparing a connection code…"],connecting:["正在连接…","接続中…","Connecting…"],syncing:["同步剧本中…","脚本を同期中…","Syncing story…"],connected:["玩家已连入","接続しました","Connected"],lost:["连接中断，正在重试…","接続が途切れました。再試行中…","Connection interrupted. Retrying…"],dropped:["有玩家离线。可重新邀请。","参加者が退出しました。再招待できます。","A player disconnected. You can invite them again."],disconnected:["已断线。请向房主索取新邀请。","切断されました。新しい招待を受け取ってください。","Disconnected. Ask the host for a new invitation."],invalid:["连接码无效或与本次邀请不符。","無効なコード、または別の招待への返信です。","Invalid code or a reply to a different invitation."],failed:["连接失败，请用新邀请重试。","接続失敗。新しい招待で再試行してください。","Connection failed. Try a new invitation."],protocol:["联机数据有误，已断开此连接。","受信データが不正なため接続を閉じました。","Invalid session data. Connection closed."],tooLarge:["联机剧本上限为 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Multiplayer stories are limited to 512 KiB (UTF-8)."],rejected:["行动未生效，请核对回合和指令。","手番とコマンドを確認してください。","Move rejected. Check your turn and command."]};function Kf(n,e,t){let i=P=>Ev[P][{"zh-Hans":0,ja:1,en:2}[e()]??2];function s(P,S,b,R){let N=document.createElement(P);return b&&(N.dataset.peer=b),R&&(N.className=R),S.append(N),N}function r(P,S){let b=s("button",P,S);return b.type="button",b.addEventListener("click",t[S]),b}function o(P,S){let b=s("div",n,null,"peer-field"),R=s("label",b),N=s("span",R),F=s("textarea",R,P);return Object.assign(F,{readOnly:S,spellcheck:!1,rows:3,maxLength:wu+1,autocomplete:"off",dir:"ltr"}),F.setAttribute("autocapitalize","off"),{group:b,title:N,area:F}}let a=s("p",n,"status","peer-status");a.setAttribute("role","status");let c=s("p",n,null,"peer-note"),l=s("label",n,null,"peer-stun"),u=s("input",l,"stun"),h=s("span",l);u.type="checkbox",u.autocomplete="off";let d=s("div",n,null,"peer-actions"),f=r(d,"invite"),m=o("output",!0),x=r(m.group,"copy"),g=o("input",!1),p=s("div",n,null,"peer-actions"),y=r(p,"join"),v=r(p,"accept"),_=r(p,"cancel"),C=r(p,"leave"),E=s("p",n,null,"peer-note");function I({role:P,room:S,pending:b,sending:R,notice:N,supported:F}){let q=P==="host",J=!P,Y=b?.phase,se=Y&&Y!=="offer"&&Y!=="answer",W=S?.order.length>=ws,G=i("solo");if(S){let re=S.order.length===1?i("waiting"):R?i("sent"):S.actor===S.me?i("yours"):i("next")+"P"+(S.actor+1);G=i(P)+" P"+(S.me+1)+" · "+S.order.length+" "+i("online")+" · "+re}else J||(G=i(P));F||(G=i("unsupported")),N==="end"&&(G=i("end")),a.textContent=[G,se?i(Y):"",N&&N!=="end"?i(N):""].filter(Boolean).join(" · "),c.hidden=!J,c.textContent=i("privacy"),E.textContent=i("help"),l.hidden=!F||!!b||!J&&!q||W,h.textContent=i("stun"),d.hidden=l.hidden,f.textContent=i(q?"another":"invite"),m.group.hidden=!b?.code,m.area.value!==(b?.code||"")&&(m.area.value=b?.code||""),m.title.textContent=i(q?"offer":"answer"),x.textContent=i("copy"),g.group.hidden=!F||!J&&Y!=="offer",g.title.textContent=i(q?"reply":"input"),y.hidden=!F||!J,v.hidden=Y!=="offer",_.hidden=!q||!b,C.hidden=J;for(let re of[y,v,_,C])re.textContent=i(re.dataset.peer);return a.textContent}return{input:g.area,output:m.area,stun:u,draw:I}}var jf="nightdesk/1",Av=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Qf=n=>({turn:n?.turn,from:n?.from,edge:n?.edge}),yo=(n,e)=>{if(n.channel.bufferedAmount>1024*1024)throw new Error("backlog");n.channel.send(JSON.stringify(e))};function ep({container:n,getLocale:e,getBook:t,getState:i,onState:s,onStatus:r}){let o=typeof RTCPeerConnection=="function",a=new Set,c=null,l=null,u=null,h=null,d=!1,f="",m=()=>c!==null,x=()=>!m()||!d&&Tu(l,l?.me),g=Kf(n,e,{invite:re,join:oe,copy:Fe,accept:Te,leave:E,cancel:I});function p(){let X=l&&!Kt(l.book,l.state.node).choices.length;return g.draw({role:c,room:l,pending:u,sending:d,notice:X?"end":f,supported:o})}function y(X=""){f=X,r(p())}function v(X=""){d=!1,s(l.book,{...l.state}),y(X)}function _(X){a.delete(X),clearTimeout(X.deadline),clearTimeout(X.grace),X.stopGather?.(),X.channel?.close(),X.pc.close(),X.code="",u===X&&(u=null,g.input.value="")}function C(X){for(let ue of a)_(ue);c=l=u=h=null,d=!1,g.input.value="",y(X)}function E(){C("")}function I(){u&&P(u,"")}function P(X,ue){if(!a.has(X))return;let V=X.seat!==null;if(c==="guest"||!V&&a.size===1)return C(ue);_(X),V&&(Xf(l,X.seat),b()),y(ue)}function S(X){P(X,X.seat===null?"failed":c==="host"?"dropped":"disconnected")}function b(X){let ue=[];for(let V of a)if(V.seat!==null)try{yo(V,X||qf(l,V.seat))}catch{ue.push(V)}for(let V of ue)S(V)}function R(X,ue){return Eu(l,X,ue)?(b({type:"move",event:Qf(ue)}),v(),!0):!1}function N(X){if(!m()||!x()||!Ls(l.book,l.state,X))return!1;if(c==="host")return R(0,X);let[ue]=a;try{yo(ue,{type:"move",event:Qf(X)})}catch{return S(ue),!1}return d=!0,Y(ue,45e3),y(),!0}function F(X,ue){clearTimeout(X.deadline),X.seat=ue,X.code="",u=null,g.input.value=""}function q(X,ue){let V=Au(ue);if(X.seat===null&&V.type==="ready")F(X,Wf(l)),b(),y("connected");else if(X.seat!==null&&V.type==="move")R(X.seat,V.event)||yo(X,{type:"rejected"});else throw new Error("protocol")}function J(X,ue){if(X.receive){X.book=X.receive(ue),X.book&&(X.receive=null,yo(X,{type:"ready"}));return}let V=Au(ue);if(!X.book&&V.type==="book")X.receive=$f(V.size);else if(X.book&&V.type==="seats")l=Yf(X.book,l,V),X.seat===null?(F(X,0),v("connected")):y();else if(l&&V.type==="move"&&Eu(l,l.actor,V.event))clearTimeout(X.deadline),v();else if(l&&V.type==="rejected")clearTimeout(X.deadline),d=!1,y("rejected");else throw new Error("protocol")}function Y(X,ue){clearTimeout(X.deadline),X.deadline=setTimeout(()=>S(X),ue)}function se(X,ue){if(!a.has(X)||X.channel||ue.label!==jf||!ue.ordered||ue.maxPacketLifeTime!==null||ue.maxRetransmits!==null){ue.close(),P(X,"protocol");return}X.channel=ue,ue.binaryType="arraybuffer",ue.onclose=ue.onerror=()=>S(X),ue.onopen=()=>{if(a.has(X)&&(X.phase="syncing",Y(X,45e3),y(),c==="host"))try{yo(X,{type:"book",size:h.byteLength});for(let V=0;V<h.byteLength;V+=Ic)ue.send(h.subarray(V,V+Ic))}catch{S(X)}},ue.onmessage=({data:V})=>{if(a.has(X))try{c==="host"?q(X,V):J(X,V)}catch(te){P(X,te.message==="tooLarge"?"tooLarge":"protocol")}}}function W(X){let ue=g.stun.checked?[{urls:"stun:stun.l.google.com:19302"}]:[],V=new RTCPeerConnection({iceServers:ue}),te={pc:V,id:X,phase:"gather",code:"",seat:null};return a.add(te),u=te,V.ondatachannel=_e=>se(te,_e.channel),V.onconnectionstatechange=()=>{if(a.has(te))switch(V.connectionState){case"closed":case"failed":S(te);break;case"disconnected":te.grace||(te.grace=setTimeout(()=>S(te),1e4)),y("lost");break;case"connected":te.grace&&(clearTimeout(te.grace),te.grace=null,y("connected"))}},g.input.value="",y(),te}async function G(X,ue){if(!a.has(X))return;let{pc:V}=X;await V.setLocalDescription(ue),a.has(X)&&(V.iceGatheringState!=="complete"&&await new Promise(te=>{function _e(){clearTimeout(de),V.onicegatheringstatechange=null,X.stopGather=null,te()}let de=setTimeout(_e,12e3);X.stopGather=_e,V.onicegatheringstatechange=()=>{V.iceGatheringState==="complete"&&_e()}}),!(!a.has(X)||X.phase!=="gather")&&(X.code=Zf(X.id,V.localDescription),X.phase=ue.type,c==="guest"&&Y(X,12e4),y()))}async function re(){if(!o||u||c==="guest"||l?.order.length>=ws)return;let X;try{if(!m()){let ue=t();h=Jf(ue),l=Gf(yi(ue),i()),c="host"}X=W(Av()),se(X,X.pc.createDataChannel(jf,{ordered:!0})),await G(X,await X.pc.createOffer())}catch(ue){X?P(X,"failed"):a.size?y("failed"):C(ue.message==="tooLarge"?"tooLarge":"failed")}}async function oe(){if(!o||m())return;let X,ue;try{X=Pc(g.input.value,"offer")}catch{y("invalid");return}try{c="guest",ue=W(X.link),await ue.pc.setRemoteDescription(X.description),await G(ue,await ue.pc.createAnswer())}catch{ue?P(ue,"failed"):C("failed")}}async function Te(){let X=u;if(c!=="host"||X?.phase!=="offer")return;let ue;try{ue=Pc(g.input.value,"answer",X.id)}catch{y("invalid");return}X.phase="connecting",X.code="",g.input.value="",Y(X,45e3),y();try{await X.pc.setRemoteDescription(ue.description)}catch{P(X,"failed")}}async function Fe(){let X=u;if(X?.code)try{await navigator.clipboard.writeText(X.code),u===X&&y("copied")}catch{u===X&&(g.output.select(),y("manual"))}}return p(),{submit:N,active:m,canPlay:x,leave:E,render:p}}var Cv={sky:["窗外光线","窓の光","Window"],blueHour:["破晓冷蓝","薄明","Blue hour"],noon:["正午","正午","Noon"],sunset:["夕阳","夕暮れ","Sunset"],emerald:["窗外绿光","緑の光","Green spill"],violet:["窗外紫光","紫の光","Violet spill"],red:["窗外红光","赤い光","Red spill"],size:["字号","文字サイズ","Size"],font:["字体","書体","Font"],phosphor:["荧光色","発光色","Phosphor"],pixel:["像素","ピクセル","Pixel"],sans:["黑体","ゴシック","Sans"],serif:["宋体","明朝","Serif"],mono:["等宽","等幅","Mono"],cyan:["冰蓝","アイスブルー","Ice"],rose:["珊瑚红","珊瑚色","Coral"],power:["重启电视","再起動","Reboot TV"],rate:["出字速度","表示速度","Text speed"],instant:["立即","即時","Instant"],slow:["慢","低速","Slow"],normal:["标准","標準","Normal"],fast:["快","高速","Fast"],dialHelp:["转动旋钮：大旋钮调字号，左下换字体，右下换荧光色。点羽翼或按住 Shift 转右下旋钮换壳色，红键重启。","大：文字サイズ／左：書体／右：発光色。翼は本体色、赤ボタンは再起動。","Turn the large dial for size, left for font, right for phosphor. Click the wings for case colour or red for reboot."],full:["全屏","全画面","Fullscreen"],cinemaHelp:["隐藏界面，直接打字 · Esc 或双击退出 · PgDn 翻页","Esc またはダブルクリックで戻る","Type directly · Esc or double-click to return · PgDn for next page"],cinema:["沉浸","没入","Immersive"],exitCinema:["退出沉浸","戻る","Exit"],album:["桌面相册","写真立て","Desk album"],equipment:["书桌设备","機材設定","Equipment"],optics:["显像管调校","ブラウン管の調整","CRT tuning"],editorCRT:["编辑器","エディター","Editor"],tubeCRT:["小电视","テレビ","TV"],bypass:["全关","オフ","Off"],soft:["柔和","ソフト","Soft"],classic:["经典","標準","Classic"],worn:["旧磁带","古いテープ","Worn"],scan:["扫描线","走査線","Scanlines"],curve:["屏幕曲率","画面の湾曲","Curvature"],sync:["信号失真","信号の乱れ","Distortion"],fringe:["色散","色ずれ","RGB split"],bloom:["辉光强度","発光","Glow"],grain:["颗粒噪点","粒状ノイズ","Grain"],shade:["边缘暗角","周辺減光","Vignette"],opticsNote:["编辑器和电视可分别开关，共用强度。设为 0 即可单独关闭。只保存在本机，不随剧本分享。","適用先ごとに切り替えられます。強さは共通で、0 はオフ。この端末にのみ保存します。","Separate switches, shared levels. Set any slider to zero to disable it. Stored on this device, not in the story."],suggest:["你是说？ · 选词后再发送","候補 · 選んでから送信","Did you mean? · Fill, then send"],play:["放映室","上映室","Play"],edit:["剧本编辑","脚本編集","Write"],gear:["设备与相册","機材","Rig"],book:["剧本语言","物語の言語","Story language"],ui:["界面语言","表示言語","Interface language"],load:["载入放映室","上映する","Load & play"],export:["下载剧本","脚本を保存","Download"],import:["导入剧本","脚本を開く","Import"],copy:["复制分享链接","共有リンクをコピー","Share link"],copied:["分享链接已复制","共有リンクをコピーしました","Link copied"],copyFail:["请先下载剧本文件分享","ファイルを保存して共有してください","Share the downloaded file instead"],title:["剧本名称","作品名","Title"],node:["段落","場面","Passage"],body:["正文","本文","Story text"],words:["指令与别名（用 、 或 | 分隔）","コマンドと別名（| 区切り）","Command aliases (separate with |)"],to:["跳转至","移動先","Go to"],fx:["进入时触发","開始時の効果","On entry"],add:["添加段落","場面を追加","Add passage"],link:["添加分支","選択肢を追加","Add branch"],remove:["删除","削除","Remove"],new:["新建剧本","新規作成","New story"],confirm:["替换当前剧本？请先下载想保留的内容。","編集中の作品を置き換えますか？必要な場合は先に保存してください。","Replace this story? Download it first to keep it."],sample:["载入范例","サンプル","Example"],invalid:["检查空白、重复指令、孤立段落或缺失目标。","空欄・重複した指示・未接続の場面・移動先を確認してください。","Check empty fields, duplicate commands and broken or unreachable links."],fallback:["缺译时显示原文","未翻訳は原文を表示","Missing text uses the original"],lang:["译文","翻訳","Translation"],first:["开头","冒頭","Start"],turn:["回合","ターン","Turn"],again:["重新开始","最初から","Restart"],send:["发送","送信","Send"],input:["输入你的行动…","行動を入力…","What do you do?"],unknown:["听不清，再试一次。","聞き取れない。もう一度。","Lost in static. Try again."],end:["完","終","End"],hint:["提示","ヒント","Hints"],more:["翻页","次へ","Next page"],appearance:["外观","外観","Appearance"],day:["日间","昼","Day"],night:["夜间","夜","Night"],green:["荧光绿","蛍光グリーン","Phosphor"],amber:["琥珀黄","琥珀色","Amber"],paper:["象牙白","アイボリー","Ivory"],mode:["窗外","窓の外","Outside"],device:["显示设备","端末","Display"],tv:["显像管电视","ブラウン管テレビ","CRT television"],desktop:["分体台式机","デスクトップ","Desktop"],portable:["双软驱便携机","ポータブル機","Twin-drive portable"],color:["外壳颜色","筐体色","Enamel"],deskLamp:["台灯","卓上灯","Desk lamp"],banker:["绿玻璃银行灯","緑のバンカーズランプ","Green banker’s lamp"],task:["弯臂工作灯","アームライト","Task light"],switch:["点亮台灯","ランプ点灯","Lamp on"],keyboard:["键盘","キーボード","Keyboard"],mute:["静音","ミュート","Mute"],steady:["减弱闪烁","点滅を抑える","Reduce flicker"],focus:["放大屏幕","画面拡大","Zoom in"],wide:["显示书桌","机に戻る","Desk view"],flat:["当前使用平面阅读模式","平面表示モード","Text-only mode"],lampOff:["熄灯","ランプ消灯","Lamp off"],lampOn:["亮灯","ランプ点灯","Lamp on"],reboot:["电视重启","テレビ再起動","Restart CRT"],loading:["磁带加载","テープ読込","Load tape"],connect:["联机","通信","Connect"],source:["本机照片","端末の写真","Local photos"],clear:["还原","元に戻す","Reset"],photos:["相框照片仅保存在本机，不随剧本分享。","写真は端末だけに保存され、共有されません。","Photos stay on this device. They are never shared with the script."],photoError:["请选择 8 MB 以内的 PNG、JPEG 或 WebP，并允许本站保存数据。","8 MB 以下の PNG・JPEG・WebP を選び、保存を許可してください。","Allow local storage and choose PNG, JPEG or WebP up to 8 MB."],locked:["请先离开联机房间。","先に通信を終了してください。","Leave the session first."],sound:["声音","サウンド","Sound"],close:["关闭","閉じる","Close"],boot:["正在读取磁带","テープ読込中","LOADING TAPE"],ready:["等候输入","入力待ち","Ready"],monitor:["终端","端末","Terminal"],remote:["等待其他玩家","ほかの人の番です","Waiting for another player"],press:["点击放大屏幕切近景","画面を押して拡大","Tap screen to zoom"],excerpt:["显示文字稿","本文を表示","Transcript"],leftPhoto:["换左相框","左の写真立て","Left frame"],rightPhoto:["换右相框","右の写真立て","Right frame"],quiet:["无","なし","None"],knock:["两下敲击","ノック 2 回","Two knocks"],lamp:["台灯闪烁","ランプの揺らぎ","Lamp flicker"],signal:["信号干扰","映像の乱れ","Interference"],phone:["电话铃声","電話のベル","Telephone"],dawn:["天亮","夜明け","Dawn"],blackout:["断电","停電","Power cut"]},tp=Object.fromEntries(Object.keys(Tn).map((n,e)=>[n,Object.fromEntries(Object.entries(Cv).map(([t,i])=>[t,i[e]]))])),mr=(n,e)=>tp[n]?.[e]||tp.en[e]||e;var Ft={nodes:500,branches:24,title:96,body:1200,words:256},Ru="magius.nightdesk.draft.v1",Rv=new TextEncoder,ki=n=>Rv.encode(n).byteLength,Cu=n=>typeof n=="string"&&/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(n),np=n=>typeof n=="string"&&/^[a-z][a-z0-9_-]{0,39}$/i.test(n);function vt(n,e,t={}){if(!n)throw Object.assign(new Error(e),t)}function ip(n,e){vt(n?.version===1&&Cu(n.base)&&Array.isArray(n.nodes)&&n.nodes.length&&n.nodes.length<=Ft.nodes,"format");let{base:t,start:i}=n;function s(c,l,u={}){let h={...u,field:l};vt(c&&typeof c=="object"&&!Array.isArray(c)&&Object.keys(c).length<=24,"badText",h),e||vt(Object.hasOwn(c,t),"missingBase",{...h,lang:t});for(let[d,f]of Object.entries(c))vt(Cu(d)&&typeof f=="string"&&f.length<=Ft[l],"badText",{...h,lang:Cu(d)?d:void 0}),vt(f.trim(),d===t?"missingBase":"badText",{...h,lang:d});return{...c}}let r=s(n.title,"title"),o=new Set;n.nodes.forEach((c,l)=>{vt(np(c?.id)&&!o.has(c.id),"badId",{index:l}),o.add(c.id)}),vt(o.has(i),"badStart",{field:"first"});let a=n.nodes.map(({id:c,fx:l,text:u,choices:h},d)=>{let f=s(u,"body",{index:d});vt(qi.includes(l),"badEffect",{index:d,field:"fx"}),vt(Array.isArray(h)&&h.length<=Ft.branches,"badChoices",{index:d});let m=new Set,x=new Map,g=h.map((p,y)=>{let v={index:d,edge:y};vt(np(p?.id)&&!m.has(p.id),"badId",v),m.add(p.id),vt(o.has(p.to)||e&&p.to==="","badTarget",{...v,field:"to"});let _=s(p.words,"words",v);if(!e)for(let[C,E]of Object.entries(_))for(let I of E.split("|")){let P=_i(I),S=x.get(P),b={...v,lang:C,field:"words",other:S};vt(P,"emptyAlias",b),vt(S==null||S===y,"duplicate",b),x.set(P,y)}return{id:p.id,to:p.to,words:_}});return{id:c,fx:l,text:f,choices:g}});return{version:1,base:t,start:i,title:r,nodes:a}}function zi(n){let e=ip(n,!1),t=new Map(e.nodes.map(r=>[r.id,r])),i=new Set([e.start]);for(let r of i)for(let o of t.get(r).choices)i.add(o.to);let s=e.nodes.findIndex(r=>!i.has(r.id));return vt(s===-1,"orphan",{index:s}),vt(ki(JSON.stringify(e))<=sn,"tooLarge"),yi(e)}function Iu(n,e=!1){vt(typeof n=="string","format"),vt(ki(n)<=sn,"tooLarge");let t;try{t=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("badJSON")}return e?ip(t,!0):zi(t)}async function sp(n){vt(n.size<=sn,"tooLarge");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(await n.arrayBuffer())}catch{throw new Error("badJSON")}return Iu(e)}function rp(n,e){let t=new Set(n.map(s=>s.id)),i=1;for(;t.has(e+i);)i++;return e+i}function Lc(n){vt(n.nodes.length<Ft.nodes,"format");let e={id:rp(n.nodes,"n"),fx:"quiet",text:{},choices:[]};return n.nodes.push(e),e}function op(n){let e={version:1,base:n,title:{},nodes:[]};return e.start=Lc(e).id,e}function ap(n){vt(n.choices.length<Ft.branches,"badChoices");let e={id:rp(n.choices,"c"),to:"",words:{}};return n.choices.push(e),e}function cp(n,e){vt(n.nodes.length>1&&n.nodes[e],"format");let[t]=n.nodes.splice(e,1);n.start===t.id&&(n.start=n.nodes[0].id);for(let i of n.nodes)for(let s of i.choices)s.to===t.id&&(s.to="")}function lp(n,e,t){t.trim()?n[e]=t:delete n[e]}function Ts(n,e){return!Object.hasOwn(n,e)||!n[e].trim()}function up(n,e){let t=Number(Ts(n.title,e));for(let i of n.nodes){t+=Number(Ts(i.text,e));for(let s of i.choices)t+=Number(Ts(s.words,e))}return t}var On="zh-Hans",hp=`标题：值班室来电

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
效果：天亮`,Pu=Object.fromEntries(qi.map(n=>[mr(On,n),n])),Lu=n=>n.split(/[|｜、]/u).map(e=>e.trim()).join("|"),Zt=(n,e)=>{throw Object.assign(new Error(e),{line:n})},dp=/^【([^【】]+)】$/,Iv=/^(?:标题|剧名)\s*[:：]\s*(.*)$/,Pv=/^效果\s*[:：]\s*(.*)$/,Lv=/^(?:[>＞]|指令\s*[:：])\s*(.*?)\s*(?:→|->|=>|⇒)\s*(.*)$/;function Du(n){(typeof n!="string"||ki(n)>sn)&&Zt(1,"文本超过 512 KiB。");let e=n.replace(/^\uFEFF/,"").split(/\r\n?|\n/),t=new Map,i=[],s,r;for(let a=0;a<e.length;a++){let c=a+1,l=e[a].trim();if(!l){r&&r.body.push("");continue}if(!s){s=l.match(Iv)?.[1]?.trim(),(!s||s.length>Ft.title)&&Zt(c,"先写「标题：剧本名」，最多 96 个字。");continue}let u=l.match(dp);if(u){let h=u[1].trim();(!h||t.has(h))&&Zt(c,"段落名为空或重复。"),i.length>=Ft.nodes&&Zt(c,"一个剧本最多 500 段。"),r={number:c,label:h,id:"n"+(i.length+1),body:[],choices:[]},t.set(h,r.id),i.push(r)}else if(!r)Zt(c,"用【段落名】开始第一段。");else if(u=l.match(Pv)){r.fx&&Zt(c,"每段只能设置一种效果。");let h=u[1].trim();Object.hasOwn(Pu,h)||Zt(c,"找不到效果「"+h+"」，请按效果表填写。"),r.fx=Pu[h]}else if(u=l.match(Lv)){let h=Lu(u[1]);(!h||h.length>Ft.words||!u[2].trim())&&Zt(c,"请补全指令与目标段落，指令最多 256 字。"),r.choices.length>=Ft.branches&&Zt(c,"每段最多 24 个分支。"),r.choices.push({line:c,words:h,link:u[2].trim().replace(dp,"$1").trim()})}else/^(?:[>＞]|指令\s*[:：])/.test(l)?Zt(c,"分支写成「> 开门、推门 → 走廊」。"):l.startsWith("【")&&!l.includes("】")?Zt(c,"段落名缺少右括号「】」。"):r.body.push(e[a].replace(/^(\s*)\\(?=[>＞【\\]|效果[:：]|指令[:：])/,"$1"))}i.length||Zt(1,"需要剧本标题和至少一个【段落名】。");let o=i.map(({number:a,id:c,body:l,fx:u,choices:h})=>{let d=l.join(`
`).trim();return(!d||d.length>Ft.body)&&Zt(a,"正文需要 1 至 1200 个字。"),{id:c,text:{[On]:d},fx:u||"quiet",choices:h.map(({link:f,line:m,words:x},g)=>(t.has(f)||Zt(m,"找不到目标段落【"+f+"】。"),{id:"c"+(g+1),words:{[On]:x},to:t.get(f)}))}});try{return zi({version:1,base:On,start:o[0].id,title:{[On]:s},nodes:o})}catch(a){let c=i[a.index],l=c?.choices[a.edge]?.line||c?.number||1;Zt(l,{orphan:"从开头到不了这段，请补一个指向这里的分支。",duplicate:"这条指令已用于另一个分支。",emptyAlias:"分隔符之间需要有效指令。",tooLarge:"生成的剧本超过 512 KiB。"}[a.message]||"请检查正文和指令。")}}var fp="magius.nightdesk.sketch.v1";function pp({importBook:n,play:e}){let t=document.createElement("dialog");t.className="sketch",t.lang=On,t.setAttribute("aria-label","中文速写"),t.innerHTML='<div class="cap"><strong>中文速写</strong><button class="close">关闭</button></div><div class="stack"><p>用【段落名】分场，第一段是开头。用「&gt; 指令、别名 → 目标段落」连接；没有分支就是结局。</p><details><summary>可用效果</summary><p></p></details><textarea data-sketch="text" spellcheck="false" aria-label="速写正文"></textarea><output role="status"></output><div class="sketch-actions"><button data-sketch="check">检查</button><button data-sketch="download">下载 TXT</button><button data-sketch="import">转入编辑器</button><button data-sketch="play" class="primary">▶ 直接试玩</button></div></div>';let i=t.querySelector("textarea"),s=t.querySelector("output");t.querySelector("details p").textContent=Object.keys(Pu).join("、")+"。例如「效果：台灯闪烁」。",i.value=hp;try{i.value=localStorage.getItem(fp)??hp}catch{}s.textContent="试玩不会覆盖编辑器草稿。",i.oninput=()=>{try{if(ki(i.value)>sn)throw Error();localStorage.setItem(fp,i.value),s.textContent="速写已单独保存在本机。"}catch{s.textContent="速写尚未保存，请下载 TXT 备份。"}},t.querySelector(".close").onclick=()=>t.close(),t.onclose=()=>t.remove();for(let r of t.querySelectorAll("[data-sketch]:is(button)"))r.onclick=()=>{if(r.dataset.sketch==="download"){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([i.value],{type:"text/plain;charset=utf-8"})),a.download="夜班书桌-中文速写.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3);return}let o;try{o=Du(i.value)}catch(a){s.textContent="第 "+(a.line||1)+" 行："+a.message;let c=i.value.split(`
`),l=(a.line||1)-1,u=c.slice(0,l).reduce((h,d)=>h+d.length+1,0);i.focus(),i.setSelectionRange(u,u+(c[l]?.length||0)),i.scrollTop=Math.max(0,(l-3)*parseFloat(getComputedStyle(i).lineHeight));return}r.dataset.sketch==="import"?n(o)&&t.close():r.dataset.sketch==="play"?(t.close(),e(o)):s.textContent="检查通过 · "+o.nodes.length+" 段 · "+o.nodes.filter(a=>!a.choices.length).length+" 个结局"};document.body.append(t),t.showModal(),i.focus(),i.setSelectionRange(0,0)}var mp={optional:["翻译选项","翻訳オプション","Translations"],original:["原文语言","原文の言語","Original language"],writing:["编写语言","執筆言語","Writing in"],missing:["缺译","未訳","Missing"],required:["待填写","未入力","Required"],check:["检查剧本","脚本を確認","Check story"],valid:["检查通过，可以放映。","確認完了。上映できます。","Ready to play."],fresh:["编辑时自动保存到本机","編集時にこの端末に自動保存","Edits autosave on this device"],saved:["草稿已存至本机","この端末に保存済み","Draft saved on this device"],unsaved:["本机保存失败，请下载备份","保存できませんでした。ファイルを保存してください","Not saved locally. Download a backup."],damaged:["本机草稿损坏，已打开范例。","草稿を読めないため、サンプルを開きました。","Unreadable local draft. Showing the example."],imported:["已导入编辑器。放映中的剧本未改变。","読み込み完了。上映中の作品は変わりません。","Imported into the editor. Your game is unchanged."],preview:["预览效果","効果を試す","Preview"],choose:["选择目标…","移動先を選択…","Choose a passage…"],open:["打开目标段落","移動先を編集","Edit destination"],branch:["分支","選択肢","Branch"],ending:["没有分支时，故事在这里结束。","選択肢がなければここで物語が終わります。","The story ends here unless you add a branch."],deleteNode:["删除这个段落？指向它的分支需要重新选择目标。","この場面を削除しますか？この場面への移動先を選び直す必要があります。","Remove this passage? Any links to it will need a new destination."],deleteBranch:["删除这个分支和所有译文？","この選択肢と翻訳を削除しますか？","Remove this branch and its translations?"],tooLarge:["剧本超过 512 KiB（UTF-8）。","脚本の上限は 512 KiB（UTF-8）です。","Story exceeds 512 KiB (UTF-8)."],overLimit:["超出上限，最新更改尚未保存","容量超過のため変更は未保存です","Over the limit. Latest changes are not saved."],format:["需要第 1 版剧本 JSON，含 1–500 个段落。","形式はバージョン 1 の JSON、場面数は 1～500 です。","Expected a version 1 story JSON with 1–500 passages."],badJSON:["请选择有效的 UTF-8 JSON 文件。","UTF-8 の JSON ファイルを選んでください。","Choose a valid UTF-8 JSON file."],badId:["标识重复或格式不正确。","ID が重複しているか形式が違います。","Invalid or duplicate ID."],badText:["请检查语言代码、文本长度和空白译文。","言語コード・文字数・空白の翻訳を確認してください。","Check language codes, length and blank translations."],badStart:["请选择有效的开头段落。","冒頭の場面を選んでください。","Select an existing start passage."],badChoices:["每段最多 24 个分支。","選択肢は各場面 24 個までです。","Expected a list of up to 24 branches."],badTarget:["请重新选择跳转目标。","移動先を選び直してください。","Choose an existing destination."],badEffect:["未知的场景效果。","未対応の効果です。","Unknown scene effect."],missingBase:["请填写原文。","原文を入力してください。","Enter the original text."],duplicate:["指令与另一分支冲突","他の選択肢とコマンドが重複しています","Command already used in"],emptyAlias:["分隔符之间需要有效指令。","区切りごとにコマンドを入力してください。","Enter a command on each side of |."],orphan:["此段与开头尚未连通，请添加指向此处的分支。","冒頭から到達できません。ここへ移動する選択肢を追加してください。","Unreachable from the start. Add a branch leading here."]},Zn=n=>String(n+1).padStart(2,"0"),Dc=n=>Tn[n]||n;function nt(n,e,t,i){let s=document.createElement(e);return t&&(s.className=t),i!=null&&(s.textContent=i),n.append(s),s}var Jn=(n,e)=>nt(n,"div","ed-row "+e);function gp({container:n,getLocale:e,initial:t,onPlay:i,onShare:s,onEffect:r,onStatus:o}){let a=()=>Ao(e()),c=T=>mp[T]?.[{"zh-Hans":0,ja:1,en:2}[a()]]??mr(a(),T),l=zi(t),u=zi(l),h="fresh",d=null;try{let T=localStorage.getItem(Ru);if(T!=null)try{u=Iu(T,!0),h="saved"}catch{d=new Error("damaged")}}catch{h="unsaved"}let f=u.nodes.findIndex(T=>T.id===u.start),m=Object.hasOwn(u.title,a())?a():u.base,x=u.base!==On||m!==u.base,g=ki(JSON.stringify(u)),p,y,v,_,C,E,I,P,S=!1,b=()=>u.nodes[f],R=T=>Zn(T)+" · "+u.nodes[T].id,N=()=>structuredClone(u);n.classList.add("editor");function F(T,O,U,B=c(O),Z=""){let ie=nt(T,"button",Z,B);return ie.type="button",ie.dataset.edit=O,ie.addEventListener("click",U),ie}function q(T,O,U){return T.dataset.edit=O,U!=null&&(T.dataset.edge=String(U)),P.set(O+(U??""),T),T}function J(T,O,U,B,Z,ie){let Q=nt(T,"label","ed-field ed-"+O);nt(Q,"span","ed-label",c(O));let ne=q(nt(Q,"select"),O,ie);for(let[Ee,Re]of U)nt(ne,"option","",Re).value=Ee;return ne.value=B,ne.addEventListener("change",()=>Z(ne.value)),ne}function Y(T,O,U,B){let Z=nt(T,"label","ed-field ed-"+O),ie=nt(Z,"span","ed-label");nt(ie,"span","",c(O));let Q=nt(ie,"small","ed-marker"),ne=q(nt(Z,O==="body"?"textarea":"input"),O,B);ne.lang=m,ne.maxLength=Ft[O],ne.value=U[m]||"",ne.autocomplete="off",O==="body"&&(ne.rows=6);let Ee=m===u.base?"":U[u.base];ne.placeholder=Ee||c("required"),E.push(()=>{let Re=Ts(U,m);Q.textContent=Re?Ee?c("missing")+" → "+Dc(u.base):c("required"):O==="body"?ne.value.length+" / "+Ft[O]:"",Q.classList.toggle("ed-needed",Re)}),ne.addEventListener("input",()=>{lp(U,m,O==="words"&&/^zh/i.test(m)?Lu(ne.value):ne.value),W()})}function se(){v.textContent=c(g>sn?"overLimit":h)+" · "+Math.ceil(g/1024)+" / 512 KiB",v.classList.toggle("ed-warning",h==="unsaved"||g>sn);for(let[O,U]of I){let B=up(u,O);U.textContent=B?c(O===u.base?"required":"missing")+" "+B:"✓"}for(let O of E)O();let T=_e(b());C.textContent=T;for(let O of P.values()){if(!["first","to"].includes(O.dataset.edit))continue;let U=O.children[f+(O.dataset.edit==="to"?1:0)];U&&(U.textContent=Zn(f)+" · "+T.slice(0,20))}C.classList.toggle("ed-fallback",Ts(b().text,m))}function W(T=!1){d=null;let O=JSON.stringify(u);if(g=ki(O),h="unsaved",g<=sn)try{localStorage.setItem(Ru,O),h="saved"}catch{}if(T)Xe();else{y.hidden=!0;for(let U of P.values())U.removeAttribute("aria-invalid");se()}}function G(T,O=!1){y.hidden=!1,y.classList.toggle("ed-warning",O),y.textContent=T,o?.(T)}function re(T){let{index:O,edge:U,field:B,lang:Z,other:ie}=T,Q=[O!=null&&c("node")+" "+Zn(O),U!=null&&c("branch")+" "+Zn(U),B&&c(B),Z&&Dc(Z)].filter(Boolean),ne=c(Object.hasOwn(mp,T.message)?T.message:"invalid");return[...Q,ne+(ie!=null?" · "+c("branch")+" "+Zn(ie):"")].join(" / ")}function oe(T,O){let U=P.get(T+(O??""));return U?.focus(),U}function Te(T){let O;try{O=zi(u)}catch(U){U.index!=null&&(f=U.index),U.lang&&(m=U.lang),m!==u.base&&(x=!0),d=U,Xe(),oe(U.field||"body",U.edge)?.setAttribute("aria-invalid","true"),G(re(U),!0);return}d=null,y.hidden=!0,T(O)}function Fe(T,O=T.base){return window.confirm(c("confirm"))?(u=T,f=u.nodes.findIndex(U=>U.id===u.start),m=O,x=u.base!==On||m!==u.base,_&&(_.scrollTop=0),W(!0),oe("title"),!0):!1}async function X(T){let O=T.currentTarget,U=O.files[0];if(O.value="",!!U)try{let B;if(/\.txt$/i.test(U.name)){if(U.size>sn)throw Error("tooLarge");B=Du(new TextDecoder("utf-8",{fatal:!0}).decode(await U.arrayBuffer()))}else B=await sp(U);!S&&Fe(B)&&G(c("imported"))}catch(B){S||G(c("import")+" / "+(B.line?"第 "+B.line+" 行："+B.message:re(B)),!0)}}function ue(T){let O=new Blob([JSON.stringify(T)],{type:"application/json;charset=utf-8"}),U=nt(n,"a");U.download="nightdesk-story.json",U.href=URL.createObjectURL(O);try{U.click()}finally{U.remove(),setTimeout(()=>URL.revokeObjectURL(U.href),1e3)}}function V(){let T=Jn(n,"ed-bar");nt(T,"h2","",c("edit")),v=nt(T,"span","ed-save"),v.dataset.edit="save";let O=Jn(n,"ed-tools"),U=Jn(O,"ed-files");F(U,"new",()=>Fe(op(x?m:On))),a()===On&&F(U,"sketch",()=>pp({play:i,importBook:Z=>Fe(Z)}),"中文速写","ed-sketch"),F(U,"sample",()=>Fe(zi(l))),F(U,"import",()=>p.click()),p=nt(U,"input"),p.dataset.edit="file",p.type="file",p.accept=".json,.txt,application/json,text/plain",p.hidden=!0,p.addEventListener("change",X),F(U,"export",()=>Te(ue));let B=Jn(O,"ed-actions");F(B,"check",()=>Te(()=>G(c("valid")))),F(B,"copy",()=>Te(async Z=>{try{await s(Z)}catch{S||G(c("copyFail"),!0)}})),F(B,"load",()=>Te(i),"▶ "+c("load"),"ed-primary"),y=nt(n,"div","ed-notice"),y.dataset.edit="notice",y.setAttribute("role","status"),y.hidden=!d,d&&(y.classList.add("ed-warning"),y.textContent=re(d))}function te(T){let O=nt(n,"div","ed-meta ed-primary-meta");if(Y(O,"title",u.title),J(O,"first",T,u.start,Q=>{u.start=Q,W(!0)}),F(O,"optional",()=>{x=!x,x||(m=u.base),Xe()},c("optional")+(x?"  −":"  +")).setAttribute("aria-expanded",String(x)),!x)return;let B=Jn(n,"ed-languages"),Z=[...new Set([...Object.keys(Tn),u.base,m])];nt(B,"span","ed-caption",c("writing"));for(let Q of Z){let ne=F(B,"lang",()=>{m=Q,Xe()},Dc(Q));ne.dataset.lang=Q,ne.setAttribute("aria-pressed",String(Q===m)),I.set(Q,nt(ne,"small"))}nt(B,"span","ed-hint",c("fallback"));let ie=J(B,"original",Z.map(Q=>[Q,Dc(Q)]),u.base,Q=>{u.base=Q,W(!0)});ie.dataset.edit="base"}function _e(T){return Co(T.text,m,u.base).trim().split(`
`)[0]||c("required")}function de(T,O=!1){f=T,Xe(),O&&oe("body")}function he(T){let O=nt(T,"aside","ed-side"),U=Jn(O,"ed-side-top");nt(U,"strong","",c("node")+" · "+u.nodes.length),F(U,"add",()=>{Lc(u),f=u.nodes.length-1,W(!0),oe("body")},"+ "+c("add")).disabled=u.nodes.length>=Ft.nodes;let B=_?.scrollTop||0;_=nt(O,"div","ed-rail");let Z;u.nodes.forEach((ie,Q)=>{let ne=F(_,"node",()=>de(Q),"","ed-page");ne.dataset.index=String(Q),ne.title=R(Q),nt(ne,"b","",Zn(Q));let Ee=nt(ne,"span",Ts(ie.text,m)?"ed-fallback":"",_e(ie));ie.id===u.start?nt(ne,"small","",c("first")):ie.choices.length||nt(ne,"small","",c("end")),Q===f&&(ne.setAttribute("aria-current","true"),Z=ne,C=Ee)}),_.scrollTop=B,Z.offsetTop<_.scrollTop&&(_.scrollTop=Z.offsetTop),Z.offsetTop+Z.offsetHeight>_.scrollTop+_.clientHeight&&(_.scrollTop=Z.offsetTop+Z.offsetHeight-_.clientHeight)}function Oe(T,O){let U=nt(T,"section","ed-sheet"),B=b(),Z=Jn(U,"ed-sheet-top");nt(Z,"h3","",c("node")+" "+R(f)),F(Z,"removeNode",()=>{window.confirm(c("deleteNode"))&&(cp(u,f),f=Math.min(f,u.nodes.length-1),W(!0))},c("remove")+" · "+c("node"),"ed-remove").disabled=u.nodes.length<=1,Y(U,"body",B.text);let ie=Jn(U,"ed-effects");J(ie,"fx",qi.map(Ee=>[Ee,c(Ee)]),B.fx,Ee=>{B.fx=Ee,W()}),F(ie,"preview",()=>r(B.fx));let Q=Jn(U,"ed-branch-top");nt(Q,"strong","",c("branch")+" · "+B.choices.length),F(Q,"link",()=>{ap(B),W(!0),oe("words",B.choices.length-1)},"+ "+c("link")).disabled=B.choices.length>=Ft.branches,B.choices.length||nt(U,"p","ed-hint",c("ending"));let ne=[["",c("choose")],...O];u.nodes.length<Ft.nodes&&ne.push(["+","+ "+c("add")]),B.choices.forEach((Ee,Re)=>{let A=nt(U,"div","ed-branch");nt(A,"b","ed-ordinal",Zn(Re)),Y(A,"words",Ee.words,Re),J(A,"to",ne,Ee.to,ce=>{Ee.to=ce==="+"?Lc(u).id:ce,W(!0)},Re);let M=Jn(A,"ed-branch-tools"),k=F(M,"open",()=>de(u.nodes.findIndex(ce=>ce.id===Ee.to),!0),"↗");k.title=c("open"),k.setAttribute("aria-label",c("open")+" · "+Zn(Re)),k.disabled=!Ee.to;let $=F(M,"removeBranch",()=>{Object.keys(Ee.words).length&&!window.confirm(c("deleteBranch"))||(B.choices.splice(Re,1),W(!0))},"×","ed-remove");$.title=c("remove")+" · "+c("branch"),$.setAttribute("aria-label",$.title+" "+Zn(Re))})}function Xe(){if(S)return;let T=u.nodes.map((U,B)=>[U.id,Zn(B)+" · "+(_e(U).slice(0,20)||U.id)]);P=new Map,E=[],I=new Map,n.replaceChildren(),V(),te(T);let O=nt(n,"div","ed-work");he(O),Oe(O,T),se()}return Xe(),{render:Xe,snapshot:N,destroy(){S=!0,n.replaceChildren()}}}async function xp(){if(!(!globalThis.isSecureContext||!globalThis.navigator?.serviceWorker))try{return await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})}catch(n){console.warn("NIGHTDESK offline installation unavailable:",n)}}var mi=(n,e,t)=>({"zh-Hans":n,ja:e,en:t}),pi=(n,e,...t)=>({id:n,to:e,words:mi(...t)}),Es=(n,e,t,...i)=>({id:n,fx:e,text:t,choices:i}),_p={version:1,base:"zh-Hans",start:"desk",title:mi("退信处 · 03:17","還付郵便係・03:17","Dead Letters · 03:17"),nodes:[Es("desk","quiet",mi(`凌晨三点十七分，旧邮局的传送带自己转了起来。

一封湿透的信滑到你面前。收件人一栏，是你小时候的笔迹。`,`午前3時17分。古い郵便局のベルトコンベアがひとりでに動き出した。

ずぶ濡れの封筒が一通、目の前に滑ってくる。宛名は子供の頃の君の字だ。`,`At 03:17 the sorting belt starts by itself.

A soaked envelope slides to a stop. The address is in your childhood handwriting.`),pi("open","letter","拆信|打开信封|读信|打开信","手紙を開ける|封を切る|てがみをあける|読む","open letter|read letter|open envelope|open"),pi("stamp","stamp","查看邮戳|看邮戳|检查邮戳","消印を見る|けしいんをみる|消印を調べる","inspect stamp|check postmark|look at stamp")),Es("stamp","knock",mi(`邮戳是明天。寄件地址写着：分拣台下面。

木板底下，有人轻轻敲了两下。`,`消印は明日。差出人の住所は「仕分け台の下」。

板の向こうから、コツ、コツ、と音がした。`,`Postmarked tomorrow. Return address: UNDER THE SORTING DESK.

Two small knocks come from below.`),pi("reply","under","敲两下|敲桌子|回应","二回たたく|二度たたく|たたく|ノックする","knock twice|knock|answer"),pi("open","letter","拆信|读信|打开信封","封を切る|手紙を開ける|読む","open letter|read letter|open")),Es("letter","signal",mi(`里面只有一张取件单，字迹一点点浮出来：
「如果电话响了，别告诉我你的名字。」

值班室的电话响了。`,`中には引換証が一枚。文字が浮かび上がる。
「電話が鳴っても、ぼくに名前を教えないで」

宿直室の電話が鳴った。`,`One collection slip. Ink rises to the surface:
“If the phone rings, don’t tell me your name.”

The night porter’s phone rings.`),pi("answer","phone","接电话|接听|拿起听筒","電話に出る|でんわにでる|受話器を取る","answer phone|pick up|answer"),pi("ignore","dawn","等到天亮|等待|不接","朝まで待つ|待つ|まつ","wait until dawn|ignore|wait")),Es("under","lamp",mi("一只小手从抽屉缝里伸出来，掌心是颗褪色的糖。你想起第一次值夜班时，爸爸带你来过这里。","引き出しの隙間から小さな手が伸びてきた。手のひらに色あせた飴。そういえば父の初めての宿直の日、ここに連れてきてもらった。","A tiny palm offers a faded sweet through the drawer. You remember being here on Dad’s first night shift."),pi("give","dawn","递信|把信给他|交出信","手紙を渡す|渡す|わたす","give letter|deliver|hand over letter")),Es("phone","phone",mi(`「喂？你是来接我的吗？」

你认得自己的声音。`,`「もしもし、迎えに来てくれたの？」

その声は、君自身のものだった。`,`“Have you come to take me home?”

You recognise your own voice.`),pi("silence","dawn","保持沉默|沉默|不说话","黙る|だまる|黙っている","stay silent|say nothing|silence"),pi("name","loop","说出名字|报上姓名|回答","名乗る|なのる|名前を言う","say my name|give name|speak")),Es("loop","blackout",mi(`听筒里传来盖章声。你低头看手背：
「查无此人，退回原处。」`,`受話器の向こうで判を押す音。手の甲に赤い文字がある。
「宛所に尋ねあたらず」`,`A stamp comes down. A red imprint blooms on the back of your hand.
“ADDRESS UNKNOWN. RETURN TO SENDER.”`)),Es("dawn","dawn",mi("天亮时，邮袋空了。大门外一大一小两串脚印，走向了回家的路。","夜が明けた。郵袋は空っぽだ。門の外に大小二つの足跡が並び、家へと続いていた。","At dawn the mailbag is empty. Two sets of footprints, one large and one small, lead home."))]};var ae=n=>document.getElementById(n),Ye={...$u,sky:"night",size:60,font:"pixel",phosphor:"green",rate:"normal",device:"tv",lamp:"task",keyboard:"F",theme:"green",lit:!0,zoom:!1,color:"#6e4933",day:!1,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1},$n="zh-Hans",Jt=$n,At=structuredClone(_p),Mp=!1,bp="magius.nightdesk.settings.v1";try{let n=JSON.parse(localStorage.getItem(bp));if(n){for(let e in Ye)e!=="zoom"&&typeof n[e]==typeof Ye[e]&&(Ye[e]=n[e]);!n.sky&&n.day&&(Ye.sky="noon"),n.phosphor||(Ye.phosphor=Ye.theme),Object.hasOwn(Tn,n.lang)&&($n=n.lang),Object.hasOwn(Tn,n.storyLang)&&(Jt=n.storyLang)}}catch{}for(let[n,e]of Object.entries(xi))n!=="color"&&e.choices&&!e.choices.includes(Ye[n])&&(Ye[n]=e.choices[0]);Xi.includes(Ye.sky)||(Ye.sky="night");Ye.day=To(Ye.sky);if(location.hash.startsWith("#s="))try{if(location.hash.length>6e4)throw Error();At=yi(JSON.parse(new URLSearchParams(location.hash.slice(1)).get("s"))),!At.title[Jt]&&At.base==="zh-Hans"&&(Jt=At.base)}catch{Mp=!0}var Uc=()=>{try{localStorage.setItem(bp,JSON.stringify({...Ye,zoom:void 0,lang:$n,storyLang:Jt}))}catch{}},xr="",Uu,rn={node:At.start,turn:0},Sn=0,Vi=1,yp,Et,Nu,wn,Qe=n=>mr($n,n),gr=n=>Co(n,Jt,At.base),Nc=Ku(Ye,Uc,()=>{Et?.update(),on()},Qe);ae("crt").onclick=()=>{Hi.clear(),Nc.open()};var gi=Of();function Sp(){gi.unlock(),gi.mute(Ye.mute)}document.addEventListener("pointerdown",Sp,{capture:!0});document.addEventListener("keydown",Sp,{capture:!0});function Kn(n,e=3800){if(document.body.classList.contains("cinema")){xr=n,clearTimeout(Uu),Uu=setTimeout(()=>{xr="",on()},e),on();return}let t=ae("message");clearTimeout(yp),(document.querySelector("dialog[open]")||document.body).append(t),t.textContent=n,t.hidden=!n,yp=setTimeout(()=>{t.hidden=!0},e)}var wp=(n,e,t,i)=>{n.replaceChildren(...e.map(([s,r])=>new Option(r,s))),n.value=t,n.onchange=()=>i(n.value)};function As(){document.documentElement.lang=$n,document.documentElement.dataset.theme=Ye.theme;for(let n of document.querySelectorAll("[data-t]"))n.textContent=Qe(n.dataset.t);ae("locale").setAttribute("aria-label",Qe("ui")),wp(ae("locale"),Object.entries(Tn),$n,n=>{$n=n,Uc(),As(),Oc(),Nu.render(),ae("seat").textContent=wn.render(),Cs()}),ae("command").placeholder=Qe("input"),ae("command").setAttribute("aria-label",Qe("input")),ae("command").lang=Jt,ae("zoom").textContent=Qe(Ye.zoom?"wide":"focus"),ae("room").classList.toggle("zoom",Ye.zoom),ae("immersion").title=Qe("cinemaHelp"),ae("fullscreen").title=Qe("cinemaHelp"),ae("immersion").textContent=Qe(document.body.classList.contains("cinema")?"exitCinema":"cinema"),ae("zoom").setAttribute("aria-pressed",String(Ye.zoom)),Nc.render(),ae("transcript").setAttribute("aria-pressed",String(!ae("text").hidden))}function Dv(){Hi.clear(),document.querySelectorAll("#settings label,#settings .frameset").forEach(e=>e.remove());function n(e,t,i,s=t){let r=document.createElement("label");r.textContent=Qe(s);let o=document.createElement(i?"select":"input");o.id="opt-"+t;function a(c){t==="book"?(Jt=c,Sn=0,Oc()):Ye[t]=t==="size"?Number(c):c,t==="sky"&&(Ye.day=To(c)),t==="theme"&&(Ye.phosphor=c),(t==="size"||t==="font")&&(Sn=0),t==="theme"&&(ae("opt-phosphor").value=c),t==="mute"&&gi.mute(c),t==="lit"&&gi.fx(c?"lampOn":"lampOff"),As(),Uc(),Et?.update(),Cs()}i?wp(o,i.map(c=>[c,Tn[c]||{M:"IBM Model M · 101",F:"IBM Model F · 83"}[c]||Qe(c)]),t==="book"?Jt:Ye[t],a):t==="color"?(o.type="color",o.value=Ye.color,o.onchange=()=>a(o.value)):(o.type="checkbox",o.checked=Ye[t],o.onchange=()=>a(o.checked)),r.append(o),ae(e).append(r)}n("look","book",Object.keys(Tn)),n("look","theme",["green","amber","paper"],"appearance"),n("look","font",zc),n("look","size",Vc.map(String)),n("look","phosphor",Object.keys(Qn)),n("look","rate",["instant","fast","normal","slow"]),n("look","steady"),n("look","mute"),n("rig","sky",Xi),n("rig","device",["tv","desktop","portable"]),n("rig","color"),n("rig","lamp",["banker","task"],"deskLamp"),n("rig","lit",null,"switch"),n("rig","keyboard",["F","M"]);for(let e of[0,1]){let t=document.createElement("div"),i=document.createElement("input"),s=document.createElement("button"),r=document.createElement("button");t.className="frameset",i.type="file",i.accept="image/png,image/webp,image/jpeg",i.hidden=!0,s.textContent=Qe(e?"rightPhoto":"leftPhoto"),r.textContent=Qe("clear");async function o(a){s.disabled=r.disabled=!0,t.querySelector(".thumbnail").disabled=!0;try{await Et.setPhoto(e,a),Kn(Qe("ready"))}catch{Kn(Qe("photoError"))}finally{i.value="",s.disabled=r.disabled=!1,t.querySelector(".thumbnail").disabled=!1}}if(i.onchange=()=>{i.files[0]&&o(i.files[0])},s.onclick=()=>i.click(),r.onclick=()=>o(null),Et){let a=Et.photos[e];a.setAttribute("aria-label",Qe(e?"rightPhoto":"leftPhoto"));let c=document.createElement("button");c.className="thumbnail",c.type="button",c.append(a),c.title=s.textContent,c.onclick=()=>s.click(),t.append(c)}t.append(s,i,r),ae("frames").append(t)}ae("frames").hidden=!Et,ae("settings").showModal(),ae("viewer").hidden||(Ye.zoom&&ae("zoom").click(),document.body.classList.add("rig-open")),ae("settings").scrollTop=0}function on(){let n=Kt(At,rn.node);if(Vi=Et?.paint({title:gr(At.title),text:gr(n.text),command:ae("command").value,info:document.body.classList.contains("cinema")&&(xr||[...ae("matches").querySelectorAll("button")].map(e=>e.textContent).join(" / "))||(n.choices.length?wn?.canPlay()===!1?Qe("remote"):Qe("ready"):Qe("end")),node:rn.node,turn:rn.turn,lang:Jt,boot:Qe("boot"),phosphor:Ye.phosphor,size:Ye.size,font:Ye.font,rate:{instant:0,fast:12,normal:25,slow:54}[Ye.rate]??25,page:Sn})||1,Sn>=Vi)return Sn=0,on();ae("page").hidden=Vi===1||!ae("text").hidden,ae("page").textContent=Qe("more")+" "+(Sn+1)+"/"+Vi}function Cs(){Hi.clear();let n=Kt(At,rn.node),e=wn?.canPlay()!==!1;ae("reading").textContent=gr(n.text),ae("reading").lang=Jt,ae("reading").scrollTop=0,ae("name").textContent=gr(At.title),ae("turn").textContent=Qe("turn")+" "+String(rn.turn+1).padStart(2,"0"),ae("text").textContent=gr(n.text),ae("text").lang=Jt,ae("command").disabled=ae("hint").disabled=ae("submit").disabled=!n.choices.length||!e,ae("restart").disabled=!!wn?.active(),ae("command").placeholder=n.choices.length?Qe(e?"input":"remote"):Qe("end"),ae("hints").replaceChildren();for(let t of n.choices){let i=document.createElement("button");i.textContent=gr(t.words).split("|")[0],i.onclick=()=>{e&&(ae("command").value=i.textContent,Ou())},i.disabled=!e,ae("hints").append(i)}ae("seat").hidden=!wn?.active(),on()}function Fc(n){Xi.includes(n)&&(Ye.sky=n,Ye.day=To(n)),(n==="lampOff"||n==="lampOn")&&(Ye.lit=n==="lampOn"),Et?.update(),Et?.event(n),(!Xi.includes(n)||n==="dawn")&&gi.fx(n)}function Fu(n,e){xr="",At=n,rn=e,Sn=0,ae("command").value="",ae("hints").hidden=!0,Cs(),Fc(Kt(At,rn.node).fx)}function Mo(n){Hi.clear(),_r(!1),ae("studio").hidden=n!=="edit",ae("viewer").hidden=n==="edit";for(let e of["play","edit"])ae(e).setAttribute("aria-pressed",String(e===n));Nc.render(),n==="play"&&(Ye.zoom=!1,As(),Et?.update(),Cs())}function Tp(n){if(wn?.active()){Kn(Qe("locked"));return}!n.title[Jt]&&n.base==="zh-Hans"&&(Jt=n.base,As(),Oc()),Mo("play"),Fu(n,{node:n.start,turn:0})}function Ou(){if(ae("command").disabled||!ae("command").value.trim())return;let n=Ps(At,rn.node,ae("command").value);if(!n){if(Hi.refresh())return;Kn(Qe("unknown")),ae("command").select();return}let e={turn:rn.turn,from:rn.node,edge:n.id};wn.active()?(wn.submit(e)||Kn(Qe("remote")),Cs()):Fu(At,Ls(At,rn,e))}async function Oc(){let n=new Set([Jt,$n].map(e=>e==="ja"?"MagiJP":"MagiCN"));try{await Promise.all([...n].map(e=>document.fonts.load("48px "+e)))}catch{}on()}ae("command").addEventListener("input",()=>{xr="",on()});var vo=new Set;ae("command").addEventListener("keydown",n=>{n.repeat||n.ctrlKey||n.altKey||n.metaKey||!n.code||vo.has(n.code)||(!n.isComposing&&n.key==="Enter"&&!ae("command").value&&Et?.finish(),Et?.key(n.code,!0)&&(vo.add(n.code),gi.key(Ye.keyboard,n.code,!0)))});document.addEventListener("keyup",n=>{vo.delete(n.code)&&(Et?.key(n.code,!1),gi.key(Ye.keyboard,n.code,!1))});function Ep(){for(let n of vo)Et?.key(n,!1);vo.clear()}ae("command").addEventListener("blur",Ep);window.addEventListener("blur",Ep);var Ap=ju(ae("command"),Ou),Cp=new MutationObserver(()=>{document.body.classList.contains("cinema")&&on()});Cp.observe(ae("matches"),{childList:!0});var Hi=oh({field:ae("command"),container:ae("matches"),ready:Ap,paint:on,caption:()=>Qe("suggest"),context:()=>({book:At,node:rn.node,turn:rn.turn,locale:Jt,enabled:!ae("viewer").hidden&&ae("hints").hidden&&wn?.canPlay()!==!1&&!document.querySelector("dialog[open]")})});ae("submit").onclick=()=>{Ap()&&Ou()};ae("restart").onclick=()=>Tp(At);ae("hint").onclick=()=>{Hi.clear(),ae("hints").hidden=!ae("hints").hidden};ae("page").onclick=()=>{Sn=(Sn+1)%Vi,on()};ae("play").onclick=()=>Mo("play");ae("edit").onclick=()=>Mo("edit");ae("gear").onclick=Dv;ae("settings").addEventListener("close",()=>document.body.classList.remove("rig-open"));ae("connect").onclick=()=>{Hi.clear(),wn.render(),ae("session").showModal()};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();ae("transcript").onclick=()=>{ae("text").hidden=!ae("text").hidden,As(),on()};function _r(n){n&&(ae("room").querySelector("canvas")?.removeAttribute("title"),ae("message").hidden=!0,ae("text").hidden=!0,ae("hints").hidden=!0,Hi.clear(),ae("transcript").setAttribute("aria-pressed","false")),document.body.classList.toggle("cinema",n),ae("immersion").setAttribute("aria-pressed",String(n)),ae("immersion").textContent=Qe(n?"exitCinema":"cinema"),xr="",Et&&on(),n&&!ae("command").disabled&&ae("command").focus({preventScroll:!0})}ae("immersion").onclick=()=>_r(!document.body.classList.contains("cinema"));ae("fullscreen").hidden=!document.fullscreenEnabled;ae("fullscreen").onclick=async()=>{try{await document.documentElement.requestFullscreen(),_r(!0)}catch{_r(!0)}};document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||_r(!1)});function Bu(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),_r(!1)}ae("room").addEventListener("dblclick",n=>{document.body.classList.contains("cinema")&&!n.target.style.cursor&&Bu()});var vp=-1/0;ae("room").addEventListener("pointerup",n=>{n.pointerType==="touch"&&(document.body.classList.contains("cinema")&&n.timeStamp-vp<330&&Bu(),vp=n.timeStamp)});ae("zoom").onclick=()=>{Ye.zoom=!Ye.zoom,As(),Et?.update()};ae("room").onclick=()=>{ae("command").disabled||ae("command").focus({preventScroll:!0})};document.addEventListener("keydown",n=>{if(!(n.isComposing||ae("viewer").hidden||document.querySelector("dialog[open]"))){if(n.key==="PageUp"||n.key==="PageDown"){Vi>1&&ae("text").hidden&&(n.preventDefault(),Sn=(Sn+(n.key==="PageUp"?Vi-1:1))%Vi,on());return}n.key!=="Escape"||n.keyCode===229||(document.body.classList.contains("cinema")?Bu():Ye.zoom&&ae("zoom").click())}});ae("text").hidden=!0;function Uv(n,e){if(n==="power"){ae("message").hidden=!0,Fc("reboot");return}Ye[n]=Xu(xi[n].choices,Ye[n],e),(n==="font"||n==="size")&&(Sn=0),gi.key("M","Dial",!0),Uc(),Et?.update(),on(),document.body.classList.contains("cinema")||Kn(Qe(n)+" · "+Qe(String(Ye[n])),1050)}try{Et=Nf(ae("room"),Ye,Uv,Qe)}catch(n){console.error(n),ae("text").hidden=!1,ae("zoom").hidden=ae("transcript").hidden=ae("immersion").hidden=ae("fullscreen").hidden=!0,Kn(Qe("flat"))}wn=ep({container:ae("peers"),getLocale:()=>$n,getBook:()=>At,getState:()=>rn,onState:Fu,onStatus:n=>{ae("seat").textContent=n,Cs()}});Nu=gp({container:ae("studio"),initial:At,getLocale:()=>$n,onStatus:Kn,onPlay:Tp,onEffect:n=>{Mo("play"),Fc(n)},async onShare(n){let e=new URL(location.href);if(e.hash=new URLSearchParams({s:JSON.stringify(n)}).toString(),e.hash.length>6e4||!/^https?:$/.test(e.protocol))throw Error();await navigator.clipboard.writeText(e.href),Kn(Qe("copied"))}});As();Cs();Oc();Fc("reboot");location.hash==="#edit"&&Mo("edit");Mp&&Kn(Qe("invalid"));xp();window.addEventListener("pagehide",n=>{n.persisted||(Cp.disconnect(),clearTimeout(Uu),wn.leave(),Nc.dispose(),Et?.dispose(),gi.dispose(),Nu.destroy())});

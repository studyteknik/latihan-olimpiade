// "Belajar bareng Pipo": penjelasan materi yang belum paham, dipakai oleh Matematika dan Bahasa Inggris.
// Muncul di halaman hasil kalau nilai latihan di bawah 80 (skala 100). Anak memilih materinya sendiri.
// Alur: penjelasan → tes 1 → "sudah paham?" → belum: dijelaskan lagi dengan cara lain; sudah: tes 2 → dua tes benar = selesai.
// Tes yang belum benar mengembalikan anak ke penjelasan (cara lain) lalu ke tes itu lagi.
// Monster materi punya 2 hati; tiap tes yang benar mengambil satu hati. Selesai = dapat kartu jurus dan 10 koin.
// Isi materi: matematika/materi.js dan inggris/materi.js. Tampilan aplikasi diberikan lewat D (lihat BELAJAR(...) di tiap index.html).
window.BELAJAR=function(D){
  const BATAS=80,KOIN=10,{app,esc,M,matOf}=D,sh=D.shuffle;
  const css=document.createElement('style');css.textContent=`
.bj-list{display:grid;gap:10px;margin-top:12px}
.bj-m{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--tile);border:3px solid var(--edge);box-shadow:0 5px 0 var(--edge);padding:8px 12px;min-height:68px}
.bj-m:active{transform:translateY(3px);box-shadow:0 2px 0 var(--edge)}
.bj-m svg.mnst{width:52px;height:52px;flex:none}.bj-m .t{flex:1}.bj-m b{display:block;font-family:"Baloo 2";font-size:19px;line-height:1.15}.bj-m .t span{font-size:14px;color:var(--soft);font-weight:700}
.bj-m .go{flex:none;width:36px;height:36px;border-radius:50%;background:var(--org);color:#fff;display:grid;place-items:center;border:3px solid var(--edge);font-size:14px}
.bj-m.done .go{background:var(--ok)}
.bj-offer{background:linear-gradient(180deg,light-dark(#fff3c4,#3a3417),var(--paper) 70%)}
.bj-arena{display:flex;align-items:center;justify-content:space-between;gap:8px;border:3px solid var(--edge);border-radius:18px;padding:10px 14px;margin-bottom:12px;background:linear-gradient(180deg,light-dark(#bfe9ff,#1a2a6c) 0 68%,light-dark(#8fdc6a,#2c6e3a) 68%)}
.bj-arena .me svg,.bj-arena .mo svg{width:76px;height:76px;display:block}
.bj-arena .mid{text-align:center;flex:1}.bj-arena .mid b{font-family:"Baloo 2";font-size:19px;line-height:1.1;display:block;color:light-dark(#1b2340,#fff)}
.bj-hearts{display:flex;justify-content:center;gap:4px;margin-top:4px}.bj-hearts svg{width:30px;height:30px}
.bj-road{display:flex;align-items:center;margin:0 4px 14px}.bj-road i{flex:1;height:6px;border-radius:6px;background:var(--line)}.bj-road i.on{background:var(--ok)}
.bj-road span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--line);border:3px solid var(--edge);font-size:17px;line-height:1}
.bj-road span.on{background:var(--ok)}.bj-road span.cur{background:var(--sun);transform:scale(1.18)}
.bj-r{background:var(--sun);color:#3d2f00;border:3px solid var(--edge);border-radius:14px;padding:8px 12px;font-weight:800;font-size:18px;margin:12px 0;line-height:1.35}
.bj-r small{display:block;font-family:"Baloo 2";font-size:14px;letter-spacing:.3px}
.bj h3{font-size:23px;margin:4px 0 8px}.bj .story{margin:0 0 10px;font-size:18px;font-weight:600;line-height:1.6}
.bj-pic{background:var(--tile);border:3px solid var(--line);border-radius:16px;padding:12px}.bj-pic svg{display:block;width:100%;height:auto;margin:0 auto;max-height:230px}
.bj-card{width:210px;margin:6px auto 12px;border:4px solid var(--edge);border-radius:20px;padding:12px;background:linear-gradient(160deg,#fff3b0,#ffc928);color:#3d2f00;box-shadow:0 7px 0 var(--edge);text-align:center}
.bj-card svg.mnst{width:96px;height:96px}.bj-card b{font-family:"Baloo 2";font-size:20px;line-height:1.1;display:block}.bj-card span{font-size:14px;font-weight:700;line-height:1.3;display:block;margin-top:4px}
@media(max-width:520px){.bj .opts.mid{grid-template-columns:minmax(0,1fr)}}
.bj-ask{border:3px solid var(--edge);border-radius:18px;padding:12px 14px;margin-top:14px;background:var(--tile)}
@media(prefers-reduced-motion:no-preference){.bj-arena .mo svg{animation:bob 1.4s ease-in-out infinite}.bj-arena.hit .mo svg{animation:bjh .5s 2}@keyframes bjh{25%{transform:translateX(10px) rotate(10deg)}75%{transform:translateX(-8px) rotate(-8deg)}}
.bj-arena.miss .me svg{animation:bjh .5s}.bj-card{animation:bjc .7s ease-out}@keyframes bjc{from{transform:rotateY(180deg) scale(.4)}to{transform:none}}}`;document.head.appendChild(css);

  const HATI=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C4 15 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 20 15 12 21z" fill="${on?'#ff4d6d':'rgba(0,0,0,.18)'}" stroke="#1b2340" stroke-width="1.8"/></svg>`;
  const BJ=()=>{const st=D.state();if(!st.belajar)st.belajar={cur:null,done:{}};return st.belajar};
  const doneAt=k=>BJ().done[k]||0;
  const g=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};

  // ---- materi mana yang masih lemah ----
  function count(items,m,at){for(const {q:id,ok} of items){const q=D.byId[id],k=q&&matOf(q);if(!k||!M[k])continue;const s=m[k]=m[k]||{k,r:[],at:0};s.r.push(ok?1:0);if(!ok)s.at=Math.max(s.at,at||0)}}
  function rank(m){return Object.values(m).map(s=>{const r=s.r.slice(-10),c=r.reduce((a,b)=>a+b,0);return {k:s.k,c,n:r.length,pct:Math.round(100*c/r.length),at:s.at}}).filter(s=>s.pct<BATAS).sort((a,b)=>a.pct-b.pct||b.n-a.n)}
  const weakOf=a=>{const m={};count(a.items,m,a.at);return rank(m)};
  const weakAll=()=>{const m={};for(const a of [...D.attempts()].sort((x,y)=>x.at-y.at))if(a.level)count(a.items,m,a.at);return rank(m)};
  const fresh=s=>doneAt(s.k)<=s.at; // belum dipelajari sejak terakhir salah
  const order=l=>l.filter(fresh).concat(l.filter(s=>!fresh(s)));
  const btn=s=>{const d=!fresh(s);return `<button class="bj-m ${d?'done':''}" data-m="${s.k}">${D.MON(M[s.k].t,d?'happy':null)}<span class="t"><b>${esc(M[s.k].n)}</b><span>${d?'Jurus sudah didapat. Mau ulang?':`benar ${s.c} dari ${s.n}`}</span></span><span class="go">${d?'✓':'▶'}</span></button>`};
  const wire=back=>app.querySelectorAll('.bj-m').forEach(b=>b.onclick=()=>start(b.dataset.m,back));

  // ---- tawaran di halaman hasil ----
  function offerHTML(a,pct){if(pct>=BATAS||!a.items.length)return '';const l=order(weakOf(a));if(!l.length)return '';
    return `<div class="card bj-offer" id="bj-offer">${D.robi('happy',`Nilaimu ${pct}. Mau aku ajari jurus rahasianya? Pilih monster yang ingin kamu kalahkan!`)}
     <div class="bj-list">${l.slice(0,4).map(btn).join('')}</div>${l.length>4?`<details class="how"><summary>Lihat ${l.length-4} materi lain</summary><div class="bj-list">${l.slice(4).map(btn).join('')}</div></details>`:''}</div>`}
  // ---- kartu di peta: lanjutkan pelajaran, atau tawaran yang belum diambil dari latihan terakhir ----
  function homeHTML(){const c=BJ().cur;
    if(c&&M[c.m])return `<div class="card bj-offer">${D.robi('happy','Misi jurus kita belum selesai. Lanjut, yuk!')}<div class="bj-list"><button class="bj-m" data-res="1">${D.MON(M[c.m].t)}<span class="t"><b>${esc(M[c.m].n)}</b><span>${c.ok.filter(x=>x).length} dari 2 tes sudah benar</span></span><span class="go">▶</span></button></div></div>`;
    const last=[...D.attempts()].filter(a=>a.level&&a.items.length).sort((x,y)=>y.at-x.at)[0];
    if(!last||D.pctOf(last)>=BATAS||!weakOf(last).some(fresh))return '';
    return `<div class="card bj-offer">${D.robi('normal','Ada monster yang masih kuat. Mau belajar jurusnya bareng aku?')}<div class="row"><button class="btn alt" id="bj-pick">Pilih materi</button></div></div>`}
  function wireHome(){const r=app.querySelector('[data-res]');if(r)r.onclick=()=>{L=BJ().cur;L.ok=L.ok||[0,0];back=D.home;D.enter();explain()};g('bj-pick',()=>pick(D.home))}
  function pick(bk){D.enter();const l=order(weakAll()),jur=Object.keys(BJ().done).length;
    app.innerHTML=`<div class="card pop">${D.robi('happy','Mau belajar jurus yang mana? Kamu yang pilih!')}<h2>Pilih materi</h2>${jur?`<p class="muted" style="font-weight:700">🃏 Kartu jurusmu: ${jur} dari ${Object.keys(M).length}</p>`:''}
     <div class="bj-list">${l.length?l.map(btn).join(''):'<p>Semua materi sudah bagus. Hebat!</p>'}</div><div class="pausebar"><button id="bj-x">Kembali</button></div></div>`;
    wire(bk);g('bj-x',bk);window.scrollTo(0,0)}

  // ---- pelajaran ----
  let L=null,back=null; // L = {m: materi, w: cara ke-, ok:[tes1,tes2], used:[soal tes yang sudah dipakai]}
  const save=()=>{BJ().cur=L;D.save()};
  function start(k,bk){back=bk;L={m:k,w:0,ok:[0,0],used:[]};D.enter();save();explain()}
  function stop(){save();L=null;(back||D.home)()}
  const slot=()=>L.ok[0]?1:0;
  // langkah: 0 belajar, 1 tes 1, 2 paham?, 3 tes 2, 4 selesai
  const road=c=>`<div class="bj-road" aria-hidden="true">${['📖','⚔️','💡','⚔️','🏆'].map((x,i)=>(i?`<i class="${i<=c?'on':''}"></i>`:'')+`<span class="${i<c?'on':i===c?'cur':''}">${x}</span>`).join('')}</div>`;
  const arena=(fx,mood)=>{const hp=2-L.ok.filter(x=>x).length,m=M[L.m];return `<div class="bj-arena ${fx||''}"><div class="me">${D.ROBI(mood||'normal')}</div><div class="mid"><b>${esc(D.monName(m.t))}</b><div class="bj-hearts" role="img" aria-label="Hati monster: ${hp} dari 2">${HATI(hp>0)}${HATI(hp>1)}</div></div><div class="mo">${D.MON(m.t,hp?null:'happy')}</div></div>`};
  const pause='<div class="pausebar"><button id="bj-x">Istirahat dulu (lanjutkan nanti)</button></div>';
  const HAI=['Dengar ceritaku dulu, ya. Habis ini kita serang monsternya!','Tenang, aku jelaskan dengan cara lain. Coba bayangkan ini.','Yuk, kita coba cara yang ketiga. Pelan-pelan saja!','Kita ulang lagi bersama. Setiap mengulang, kamu makin kuat!'];
  function explain(kata){const m=M[L.m],c=m.cara[L.w%m.cara.length],t=slot(),x=c.x;
    app.innerHTML=`<div class="card pop bj">${road(0)}<div class="muted" style="font-weight:800">Misi jurus: ${esc(m.n)}</div>
     ${D.robi(L.w?'normal':'happy',esc(kata||HAI[Math.min(L.w,3)]))}
     <h3>${esc(c.h)}</h3><p class="story">${esc(c.t)}</p>${D.pic(c)}
     <div class="bj-r"><small>💥 JURUSNYA</small>${esc(c.r)}</div>
     <h3 style="font-size:20px">Lihat Pipo memakai jurusnya</h3><div class="qtext" style="font-size:20px">${esc(x[0])}</div>${D.steps(x[0],x[1],null,true)}
     <div class="row"><button class="btn big" id="bj-t">⚔️ Aku siap! Tes ${t+1}</button></div>${pause}</div>`;
    D.wireSteps(app);g('bj-t',()=>test(t));g('bj-x',stop);window.scrollTo(0,0)}
  function newTest(t){const m=M[L.m];let q;
    if(typeof m.tes==='function'){for(let i=0;i<20;i++){q=D.make(m,t);if(!L.used.includes(q.q))break}}
    else{let l=m.tes.filter(x=>!L.used.includes(x[0]));if(!l.length){L.used=L.used.slice(-1);l=m.tes.filter(x=>!L.used.includes(x[0]))}const x=sh(l)[0];q={q:x[0],o:x[1],e:x[2]}}
    L.used.push(q.q);L.used=L.used.slice(-12);save();return q}
  function test(t){const q=newTest(t),opts=sh(q.o.map((x,i)=>({t:x,ok:i===0})));let pickd=null;
    const draw=()=>{const ans=pickd!==null,ok=ans&&opts[pickd].ok,win=L.ok[0]&&L.ok[1],long=opts.some(o=>o.t.length>14);
      app.innerHTML=`<div class="card ${ans?'':'pop'} bj">${road(t?3:ans?2:1)}${arena(ans?(ok?'hit':'miss'):'',ans?(ok?'happy':'sad'):null)}
       <h3>Tes ${t+1} dari 2</h3><div class="qtext">${D.sayBtn||''}${esc(q.q)}</div>
       <div class="opts ${long?'long':opts.some(o=>/\S{6}/.test(o.t))?'mid':''}">${opts.map((o,k)=>`<button class="opt ${ans?(o.ok?'right':k===pickd?'wrong':''):''}" data-k="${k}" ${ans?'disabled':''}><span class="k">${'ABCD'[k]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
       ${ans?`<div class="fb ${ok?'ok':'no'}">${D.robi(ok?'happy':'normal',ok?'Kena! Satu hati monster hilang!':'Hampir! Monsternya menghindar. Lihat jurusnya, ya.')}${ok?`<details class="how"><summary>Lihat caranya</summary>${D.steps(q.q,q.st||q.e,q.o[0],false)}</details>`:D.steps(q.q,q.st||q.e,q.o[0],true)}</div>
        ${win?'<div class="row"><button class="btn big" id="bj-w">🏆 Ambil kartu jurus!</button></div>':
         t===0&&!L.ok[1]?`<div class="bj-ask"><h3 style="margin:0">💡 Kamu sudah paham materi ini?</h3><div class="row"><button class="btn" id="bj-y">👍 Sudah paham, Tes 2!</button><button class="btn alt" id="bj-n">🤔 Belum, jelaskan lagi</button></div></div>`:
         `<div class="bj-ask"><p style="margin:0;font-weight:800">${ok?'Tes 2 sudah benar! Tinggal Tes 1 yang tadi belum tepat. Kita ulang bagian itu sebentar, ya.':'Tidak apa-apa. Kita kembali ke jurusnya, aku jelaskan dengan cara lain.'}</p><div class="row"><button class="btn big" id="bj-n">Jelaskan dengan cara lain</button></div></div>`}`:''}
       ${win?'':pause}</div>`;
      D.wireSteps(app);app.querySelectorAll('.bj .say').forEach(b=>b.onclick=()=>D.say(q.q));
      app.querySelectorAll('.bj .opt').forEach(b=>b.onclick=()=>{if(pickd!==null)return;pickd=+b.dataset.k;const y=opts[pickd].ok;L.ok[t]=y?1:0;save();D.beep(y);if(y)D.confetti(24);draw();
        const f=app.querySelector('.fb');if(f&&f.scrollIntoView)f.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
      g('bj-w',finish);g('bj-x',stop);g('bj-y',()=>test(1));
      // "belum paham" sesudah tes 1: langkah itu diulang, walaupun tesnya kebetulan benar
      g('bj-n',()=>{if(t===0)L.ok[0]=0;L.w++;save();explain()})};
    draw();window.scrollTo(0,0)}
  function finish(){const k=L.m,m=M[k],B=BJ(),first=!B.done[k],kali=L.w+1,H=window.HADIAH;
    B.done[k]=Date.now();B.cur=null;D.save();if(first&&H){H.state().bonus+=KOIN;H.save()}
    try{window.notifyParent&&notifyParent('Selesai belajar materi '+D.subj,m.n+(kali>1?' (dijelaskan '+kali+' kali)':''))}catch(e){}
    const c=m.cara[0];L=null;
    app.innerHTML=`<div class="card pop bj" style="text-align:center">${road(5)}<h2>Monster kalah!</h2>
     <div class="bj-card">${D.MON(m.t,'happy')}<b>${esc(m.n)}</b><span>${esc(c.r)}</span></div>
     ${first&&H?`<div class="coins" style="justify-content:center">${D.COIN} +${KOIN} koin</div>`:''}
     ${D.robi('happy','Dua tes benar! Kartu jurus ini sekarang milikmu.')}
     <div class="row"><button class="btn" id="bj-o">Selesai</button><button class="btn alt" id="bj-m">Pilih materi lain</button></div></div>`;
    D.confetti(80);D.beep(true);window.scrollTo(0,0);const bk=back||D.home;g('bj-o',bk);g('bj-m',()=>pick(bk));try{H&&H.celebrate&&H.celebrate()}catch(e){}}
  return {offerHTML,wireOffer:bk=>wire(bk),homeHTML,wireHome,weakAll,_test:{newTest,set:l=>{L=l}}};
};

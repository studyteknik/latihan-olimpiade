// Parent email: ONE summary per day instead of an email for every session.
// The apps call notifyParent() when a session starts and ends; this file only records it on the device.
// The day's summary (what was done, scores, and an analysis) is emailed through FormSubmit (https://formsubmit.co):
//   - in the evening (from 19:00) when the app is closed or put in the background, or
//   - the next time the app is opened on a later day, for anything not sent yet.
// Emails wait in a queue on this device if sending fails, and are sent later.
(function(){
  var FORM='0453383534749e4b10d6472ae80a3939', QK='lat-notif-queue', LK='lat-notif-last', DK='lat-harian', EVENING=19;
  function load(){try{return JSON.parse(localStorage.getItem(QK)||'[]')}catch(e){return[]}}
  function store(q){try{localStorage.setItem(QK,JSON.stringify(q.slice(-30)))}catch(e){}}
  function last(s){try{localStorage.setItem(LK,new Date().toLocaleString('id-ID')+' · '+s)}catch(e){}}
  function send(m){
    return fetch('https://formsubmit.co/ajax/'+FORM,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:m.t,Pesan:m.b}),cache:'no-store'})
      .then(function(r){return r.text().then(function(t){var ok=r.ok&&/"success":\s*"?true/.test(t);last((ok?'terkirim ':'gagal ')+r.status+(ok?'':' '+t.slice(0,120)));return ok})})
      .catch(function(e){last('gagal: '+(e&&e.message||e));return false});
  }
  var busy=false;
  function flush(){
    if(busy)return;var q=load();if(!q.length)return;busy=true;
    send(q[0]).then(function(ok){busy=false;if(ok){var q2=load();q2.shift();store(q2);flush()}});
  }
  function queue(t,b){var q=load();q.push({t:t,b:b});store(q);flush()}
  // Per-session emails that were still waiting from the old version are dropped; they are in the daily log instead.
  (function(){var q=load(),q2=q.filter(function(m){return !/^(Mulai|Selesai) latihan/.test(m.t||'')});if(q2.length!==q.length)store(q2)})();

  // ---- daily log ----
  function pad(n){return (n<10?'0':'')+n}
  function dayKey(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function loadLog(){try{return JSON.parse(localStorage.getItem(DK)||'{}')}catch(e){return{}}}
  function saveLog(L){var ks=Object.keys(L).sort();while(ks.length>21)delete L[ks.shift()];try{localStorage.setItem(DK,JSON.stringify(L))}catch(e){}}
  function day(L,k){return L[k]||(L[k]={s:[],st:[]})}
  function subj(t){return /Inggris/.test(t)?'Bahasa Inggris':'Matematika'}
  function list(line){return line?line.replace(/^[^:]*:\s*/,'').split(/,\s*/).filter(Boolean):[]}
  function parse(title,body){
    var lines=String(body||'').split('\n'),g=function(re){for(var i=0;i<lines.length;i++)if(re.test(lines[i]))return lines[i];return ''};
    var m=/Benar (\d+) dari (\d+)(?: \((\d+) kosong\))?.*?waktu (\d+) menit/.exec(body||'')||[];
    var pc=/(\d+)%/.exec(title);
    return {at:Date.now(),sub:subj(title),what:lines[0]||'',pc:pc?+pc[1]:null,c:+m[1]||0,n:+m[2]||0,bl:+m[3]||0,min:+m[4]||0,
      good:list(g(/^Sudah bagus:/)),weak:list(g(/^Perlu dilatih:/)),tier:g(/^Tingkat soal:/).replace(/^Tingkat soal:\s*/,''),up:g(/^NAIK ke/),step:g(/^Latihan bertahap:/),sent:false};
  }
  window.notifyParent=function(title,body){
    title=String(title||'');var L=loadLog(),d=day(L,dayKey());
    if(/^Mulai latihan/.test(title))d.st.push({at:Date.now(),sub:subj(title),what:String(body||'').split(' · ').slice(0,2).join(' · ')});
    else if(/^Selesai latihan/.test(title))d.s.push(parse(title,body));
    else if(/^Selesai belajar materi/.test(title)){d.b=d.b||[];d.b.push({at:Date.now(),sub:subj(title),what:String(body||'')})}
    else{saveLog(L);queue(title,body);return}
    saveLog(L);
  };

  // ---- summary ----
  var HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BULAN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  function tgl(k){var p=k.split('-'),d=new Date(+p[0],p[1]-1,+p[2]);return HARI[d.getDay()]+', '+d.getDate()+' '+BULAN[d.getMonth()]+' '+d.getFullYear()}
  function jam(t){var d=new Date(t);return pad(d.getHours())+'.'+pad(d.getMinutes())}
  function avg(a){var c=0,n=0;a.forEach(function(x){c+=x.c;n+=x.n});return n?Math.round(100*c/n):null}
  function prevAvg(L,k,sub){var ks=Object.keys(L).filter(function(x){return x<k}).sort().reverse();for(var i=0;i<ks.length;i++){var a=(L[ks[i]].s||[]).filter(function(x){return x.sub===sub});if(a.length)return {k:ks[i],v:avg(a)}}return null}
  function compose(L,k,ss,late){
    var d=L[k],out=[],subs=['Matematika','Bahasa Inggris'],mins=0;
    ss.forEach(function(x){mins+=x.min});
    var sts=d.st||[],unf=sts.filter(function(st,i){var nx=sts.slice(i+1).filter(function(y){return y.sub===st.sub})[0];
      return !(d.s||[]).some(function(x){return x.sub===st.sub&&x.at>=st.at&&(!nx||x.at<nx.at)})});
    out.push('RANGKUMAN LATIHAN '+tgl(k).toUpperCase()+(late?' (tambahan, dikerjakan setelah rangkuman malam)':''));
    out.push(ss.length+' sesi selesai · total sekitar '+mins+' menit'+(unf.length?' · '+unf.length+' sesi dimulai tapi tidak diselesaikan':''));
    out.push('');out.push('YANG DIKERJAKAN');
    ss.forEach(function(x){out.push('• '+jam(x.at)+' '+x.sub+': '+x.what+' · nilai '+(x.pc==null?'-':x.pc)+' (benar '+x.c+'/'+x.n+(x.bl?', '+x.bl+' kosong':'')+') · '+x.min+' menit'+(x.up?' · '+x.up:''))});
    unf.forEach(function(x){out.push('• '+jam(x.at)+' '+x.sub+': '+x.what+' · tidak selesai')});
    if((d.b||[]).length){out.push('');out.push('MATERI YANG DIPELAJARI (dua tes sudah benar)');d.b.forEach(function(x){out.push('• '+jam(x.at)+' '+x.sub+': '+x.what)})}
    out.push('');out.push('NILAI');
    subs.forEach(function(sub){var a=ss.filter(function(x){return x.sub===sub});if(!a.length)return;
      var v=avg(a),p=prevAvg(L,k,sub),line='• '+sub+': rata-rata '+v+' dari '+a.length+' sesi';
      if(a.length>1){var hi=Math.max.apply(null,a.map(function(x){return x.pc})),lo=Math.min.apply(null,a.map(function(x){return x.pc}));line+=' (terendah '+lo+', tertinggi '+hi+')'}
      if(p&&p.v!=null)line+=' · '+(v>p.v?'naik dari ':v<p.v?'turun dari ':'sama dengan ')+p.v+' ('+tgl(p.k)+')';
      out.push(line)});
    out.push('');out.push('ANALISIS');
    var an=[],allWeak=[];
    subs.forEach(function(sub){var a=ss.filter(function(x){return x.sub===sub});if(!a.length)return;
      // the latest session decides whether a topic counts as strong or weak
      var st={},hits={};a.forEach(function(x){x.good.forEach(function(t){st[t]='g'});x.weak.forEach(function(t){st[t]='w';hits[t]=(hits[t]||0)+1})});
      var v=avg(a),good=Object.keys(st).filter(function(t){return st[t]==='g'}),
        weak=Object.keys(st).filter(function(t){return st[t]==='w'}).sort(function(x,y){return hits[y]-hits[x]}).map(function(t){return t+(hits[t]>1?' ('+hits[t]+'x)':'')});
      an.push(sub+': '+(v>=85?'sangat baik hari ini.':v>=70?'sudah baik, tinggal dirapikan.':v>=55?'cukup, masih ada materi yang belum kuat.':'masih berat, materinya perlu diulang pelan-pelan.'));
      if(good.length)an.push('  Sudah kuat: '+good.join(', '));
      if(weak.length){an.push('  Perlu dilatih: '+weak.join(', '));allWeak=allWeak.concat(weak.slice(0,2))}
      if(a.length>1){var f=a[0].pc,l=a[a.length-1].pc;if(l-f>=10)an.push('  Nilainya naik dari sesi pertama ('+f+') ke sesi terakhir ('+l+'), tanda dia belajar dari kesalahan.');else if(f-l>=10)an.push('  Nilainya turun dari sesi pertama ('+f+') ke sesi terakhir ('+l+'), mungkin sudah lelah.')}
      a.forEach(function(x){if(x.up)an.push('  '+x.up.replace(/^NAIK/,'Naik tingkat soal')+' Hebat!')});
      var step=a.filter(function(x){return x.step}).pop();if(step)an.push('  '+step.step);
      var tier=a.filter(function(x){return x.tier}).pop();if(tier&&!tier.up)an.push('  Tingkat soal sekarang: '+tier.tier);
    });
    var bl=0,n=0,fast=ss.filter(function(x){return x.n&&x.min*60/x.n<20&&x.pc!=null&&x.pc<70});ss.forEach(function(x){bl+=x.bl;n+=x.n});
    if(bl)an.push('Ada '+bl+' soal yang dikosongkan. Ajak dia tetap memilih jawaban terbaik, jangan dilewati.');
    if(fast.length)an.push(fast.length+' sesi dikerjakan sangat cepat dengan nilai di bawah 70, kemungkinan terburu-buru. Ingatkan untuk membaca soal sampai habis.');
    if(unf.length)an.push(unf.length+' sesi dimulai tapi tidak diselesaikan.');
    if(mins&&mins<10)an.push('Waktu latihan hari ini singkat (sekitar '+mins+' menit).');
    allWeak=allWeak.slice(0,3);
    if(allWeak.length)an.push('Saran untuk besok: fokus ke '+allWeak.map(function(t){return t.replace(/ \(\d+x\)$/,'')}).join(', ')+'. Latihan biasa di aplikasi sudah otomatis memberi lebih banyak soal dari materi yang lemah.');
    else if(ss.length)an.push('Tidak ada materi yang tertinggal hari ini. Pertahankan!');
    out=out.concat(an);
    var avgs=subs.map(function(sub){var a=ss.filter(function(x){return x.sub===sub});return a.length?(sub==='Matematika'?'MTK ':'B.Ing ')+avg(a):''}).filter(Boolean).join(', ');
    return {t:'Rangkuman latihan '+tgl(k)+(late?' (tambahan)':'')+(avgs?': '+avgs:''),b:out.join('\n')};
  }
  function summarize(force){
    var L=loadLog(),today=dayKey(),now=new Date(),changed=false;
    Object.keys(L).sort().forEach(function(k){
      var d=L[k],ss=(d.s||[]).filter(function(x){return !x.sent});
      var due=k<today||(k===today&&(force||now.getHours()>=EVENING));
      if(!due)return;
      var unfNew=(d.st||[]).length&&!d.stSent;
      if(!ss.length){if(k<today&&unfNew&&!d.mailed){ /* only unfinished starts that day */ var m=compose(L,k,[],false);queue(m.t,m.b);d.mailed=true;d.stSent=true;changed=true}return}
      var m=compose(L,k,ss,!!d.mailed);queue(m.t,m.b);
      ss.forEach(function(x){x.sent=true});d.mailed=true;d.stSent=true;changed=true;
    });
    if(changed)saveLog(L);
  }
  window.notifyTest=function(){return send({t:'Tes notifikasi latihan',b:'Kalau email ini masuk, notifikasi dari iPad sudah tersambung. Rangkuman latihan dikirim sekali sehari, mulai pukul '+EVENING+'.00 saat aplikasi ditutup, atau saat aplikasi dibuka lagi besoknya.'}).then(function(){return localStorage.getItem(LK)})};
  window.notifyStatus=function(){return {last:localStorage.getItem(LK),queued:load().length}};
  window.notifySummaryPreview=function(k){var L=loadLog();k=k||dayKey();return L[k]?compose(L,k,L[k].s||[],false):null};
  function tick(){summarize(false);flush()}
  addEventListener('online',flush);
  document.addEventListener('visibilitychange',tick);
  addEventListener('pagehide',function(){summarize(false)});
  setTimeout(tick,1500);setInterval(tick,5*60000);
})();

// "Menu" button back to the home page, shown inside the Matematika and Bahasa Inggris apps
// (the Home Screen app has no browser back button).
(function(){
  if(!/\/(matematika|inggris)\/?(index\.html)?$/.test(location.pathname))return;
  function add(){
    if(document.getElementById('menu-home'))return;
    var a=document.createElement('a');a.id='menu-home';a.href='../';a.setAttribute('aria-label','Kembali ke menu');
    a.textContent='🏠 Menu';
    a.style.cssText='display:inline-flex;align-items:center;gap:4px;margin:calc(8px + env(safe-area-inset-top)) 0 0 12px;background:rgba(255,255,255,.9);color:#24324a;text-decoration:none;font:700 14px/1 Nunito,system-ui,sans-serif;padding:8px 12px;border-radius:999px;box-shadow:0 2px 0 rgba(0,0,0,.15)';
    var w=document.createElement('div');w.style.cssText='position:relative;z-index:5';w.appendChild(a);
    document.body.insertBefore(w,document.body.firstChild);
  }
  if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();

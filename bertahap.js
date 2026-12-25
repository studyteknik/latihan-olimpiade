// Latihan bertahap: dipakai Matematika dan Bahasa Inggris kalau nilai latihan sangat rendah.
// - Mulai: latihan terakhir di pulau itu bernilai di bawah RENDAH.
// - Isi: sebagian besar materi yang sudah dikuasai + paling banyak 2 materi yang belum dikuasai.
// - Materi yang dilatih dianggap paham kalau minimal PAHAM_N jawaban terakhirnya benar PAHAM% ke atas,
//   atau semua soalnya (minimal 3) benar di latihan terakhir; baru materi lain ditambahkan.
// - Nilai latihan bertahap masih di bawah RENDAH: materi yang dilatih dikurangi jadi 1.
// - Setelah MAKS latihan belum paham juga: materi itu diistirahatkan dulu, diganti materi lain.
// - Selesai: semua materi sudah dilatih; latihan kembali lengkap seperti biasa.
// Keadaannya disimpan di tiap latihan: a.st = {k: materi dikuasai, a: materi dilatih, p: materi diistirahatkan}.
// Latihan yang punya a.st tidak menaikkan atau menurunkan tingkat soal (lihat ladder, iobStage, tierInfo di index.html).
window.BERTAHAP=function(D){
  const RENDAH=50,PAHAM=70,PAHAM_N=4,MAKS=4,MIN_KUAT=3,MIN_SOAL=6,{esc,TOPICS}=D;
  const css=document.createElement('style');css.textContent=`
.bt-g{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px}
.bt-g span{display:flex;align-items:center;gap:6px;background:var(--tile);border:3px solid var(--edge);border-radius:14px;padding:4px 12px 4px 6px;font-weight:800;font-size:15px;line-height:1.15;text-align:left}
.bt-g svg.mnst{width:40px;height:40px;flex:none}.bt-g .l{background:var(--sun);color:#3d2f00}
.bt h3{margin:8px 0 0;font-size:18px}`;document.head.appendChild(css);
  const rate=r=>r.length?100*r.filter(x=>x).length/r.length:null;
  const mine=tr=>D.attempts().filter(a=>a.level&&D.trackOf(a)===tr).sort((x,y)=>x.at-y.at);
  const ans=(a,t)=>a.items.filter(x=>D.byId[x.q]&&D.byId[x.q].t===t).map(x=>x.ok);
  const soal=tr=>D.pool(tr).filter(q=>!q.typ&&!q.enc);

  // Rencana latihan berikutnya, atau null kalau latihan biasa
  function next(tr){
    const l=mine(tr),last=l[l.length-1];if(!last)return null;
    const nilai=D.pctOf(last),prev=last.st;if(!prev&&nilai>=RENDAH)return null;
    const cnt={};for(const q of soal(tr))cnt[q.t]=(cnt[q.t]||0)+1;
    const topics=Object.keys(TOPICS).filter(t=>cnt[t]>=MIN_SOAL),st=D.stats();
    const pct=t=>st[t].pct===null?40:st[t].pct,byPct=(a,b)=>pct(b)-pct(a),lemahTadi=t=>{const r=ans(last,t);return r.length>=2&&rate(r)<60};
    let kuat,act=[],park=[],naik=[];
    if(prev&&prev.k){
      kuat=prev.k.filter(t=>topics.includes(t));park=(prev.p||[]).filter(t=>topics.includes(t));
      for(const t of prev.a.filter(t=>topics.includes(t))){
        let r=[],kali=0;for(let i=l.length-1;i>=0&&l[i].st&&l[i].st.a&&l[i].st.a.includes(t);i--){r=ans(l[i],t).concat(r);kali++}
        r=r.slice(-8);
        const baruSaja=ans(l[l.length-1],t);
        if((r.length>=PAHAM_N&&rate(r)>=PAHAM)||(baruSaja.length>=3&&rate(baruSaja)===100)){kuat.push(t);naik.push(t);park=park.filter(x=>x!==t)}
        else if(kali>=MAKS&&!park.includes(t))park.push(t);
        else act.push(t)}
      for(const t of kuat.slice()){const r=ans(last,t);if(!naik.includes(t)&&kuat.length>MIN_KUAT&&r.length>=3&&rate(r)<50)kuat=kuat.filter(x=>x!==t)}
    }else kuat=topics.filter(t=>st[t].n>=3&&pct(t)>=PAHAM&&!lemahTadi(t));
    const sisa=()=>topics.filter(t=>!kuat.includes(t)&&!act.includes(t));
    // belum ada cukup materi yang dikuasai: pakai yang nilainya paling baik
    for(const t of sisa().filter(t=>!park.includes(t)).sort(byPct))if(kuat.length<MIN_KUAT)kuat.push(t);
    const batas=prev&&nilai<RENDAH?1:2;
    act=act.sort(byPct).slice(0,batas);const lama=act.slice();
    // materi baru: yang paling dekat dengan paham dulu, yang diistirahatkan paling akhir
    for(const t of sisa().sort((a,b)=>park.includes(a)-park.includes(b)||byPct(a,b)))if(act.length<batas)act.push(t);
    if(!act.length)return null;
    return {k:kuat,a:act,p:park.filter(t=>!act.includes(t)),naik,baru:act.filter(t=>!lama.includes(t)),mulai:!prev,nilai}}

  // Susun soalnya. w(q, sedangDilatih) = bobot tambahan dari aplikasi (tingkat kesulitan, jalur lomba)
  function build(tr,g,size,w){
    const P=soal(tr),h=D.history(),l=mine(tr),tadi=new Set(l[l.length-1].items.map(x=>x.q)),pakai=new Set(),out=[];
    const bobot=(q,a)=>{const r=h[q.id],ok=r&&r[r.length-1];return (!r?2:ok?(tadi.has(q.id)?0.2:0.7):a?2.5:1.5)*w(q,a)*(0.5+Math.random())};
    function ambil(t,n,a){let k=0;const add=q=>{pakai.add(q.id);out.push(q);k++};
      const urut=L=>L.map(q=>[bobot(q,a),q]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
      const L=P.filter(q=>q.t===t&&!pakai.has(q.id)),bebas=L.filter(q=>!q.p),teks={};for(const q of L)if(q.p)(teks[q.p]=teks[q.p]||[]).push(q);
      for(const q of urut(bebas).slice(0,n))add(q);
      const ps=Object.values(teks).map(qs=>[qs.reduce((s,q)=>s+bobot(q,a),0)/qs.length,qs]).sort((x,y)=>y[0]-x[0]);
      for(const [,qs] of ps)for(const q of qs)if(k<n)add(q);
      return k}
    // materi yang dilatih: sekitar 40% soal (1 materi: 30%); sisanya dibagi rata ke materi yang sudah dikuasai
    const nA=Math.round(size*(g.a.length>1?0.4:0.3)/g.a.length);for(const t of g.a)ambil(t,nA,true);
    const ks=D.shuffle(g.k);let kosong=0;
    for(let i=0;out.length<size&&kosong<ks.length;i++)kosong=ambil(ks[i%ks.length],1,false)?0:kosong+1;
    for(const t of g.a)if(out.length<size)ambil(t,size-out.length,true);
    // dua soal pertama dari materi yang sudah dikuasai supaya percaya diri; soal bacaan dikelompokkan di akhir
    const awal=D.shuffle(out.filter(q=>!q.p)),i=awal.filter(q=>g.k.includes(q.t)).slice(0,2);
    const teks=out.filter(q=>q.p),ps=[...new Set(teks.map(q=>q.p))];
    return i.concat(awal.filter(q=>!i.includes(q)),ps.flatMap(p=>teks.filter(q=>q.p===p)))}

  const simpan=g=>({k:g.k,a:g.a,p:g.p});
  const nama=ts=>ts.map(D.monName).join(' dan ');
  const grup=(ts,mood,c)=>`<div class="bt-g">${ts.map(t=>`<span class="${c||''}">${D.MON(t,mood)}${esc(TOPICS[t])}</span>`).join('')}</div>`;
  const daftar=g=>`<h3>⭐ Sudah kamu bisa</h3>${grup(g.k,'happy')}<h3>⚔️ Sedang dilatih</h3>${grup(g.a,null,'l')}`;
  const pesan=(boss,n,mins)=>boss?`Edisi Bos! ${n} soal dalam ${mins} menit. Tenang, materinya hanya yang sedang kamu latih.`:'Kita naik selangkah demi selangkah. Kebanyakan soal dari materi yang sudah kamu bisa!';
  // kartu di halaman hasil
  function hasil(a,g){
    if(!g)return a.st?`<div class="card bt">${D.robi('happy','Hebat! Semua materi sudah kamu latih satu per satu. Latihan berikutnya kembali lengkap!')}</div>`:'';
    const m=g.mulai?`Kita pelan-pelan saja, ya. Latihan berikutnya kebanyakan materi yang kamu bisa, ditambah ${nama(g.a)}.`:
      g.naik.length?`${nama(g.naik)} sudah kamu kalahkan!`+(g.baru.length?` Sekarang ${nama(g.baru)} ikut bermain.`:' Lanjut kalahkan '+nama(g.a)+'.'):
      g.baru.length?`Kita coba ${nama(g.baru)} dulu, ya.`:`Kita latih ${nama(g.a)} sekali lagi sampai kalah.`;
    return `<div class="card bt">${D.robi(g.naik.length?'happy':'normal',esc(m))}<h2>Latihan berikutnya</h2>${daftar(g)}</div>`}
  // baris untuk rangkuman harian orang tua
  function email(a,g){const n=ts=>ts.map(t=>TOPICS[t]).join('; ');
    if(!g)return a.st?'\nLatihan bertahap: selesai, latihan berikutnya kembali lengkap.':'';
    return `\nLatihan bertahap: ${g.naik.length?'sudah paham '+n(g.naik)+'. ':''}Latihan berikutnya mengulang materi yang dikuasai (${n(g.k)}) sambil melatih ${n(g.a)}.`}
  const peta=tr=>{const g=next(tr);return g?`<div class="tierbox"><b>Latihan bertahap</b><div class="muted">Materi yang sudah kamu bisa, ditambah ${esc(g.a.map(t=>TOPICS[t]).join(' dan '))}.</div></div>`:''};
  return {next,build,simpan,daftar,pesan,hasil,email,peta};
};

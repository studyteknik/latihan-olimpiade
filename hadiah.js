/* Hadiah (rewards) shared by the home page and both games.
   - Koin: every correct answer in either game is 1 coin. Coins can be spent in "Toko Pipo" on outfits for Pipo.
   - Hari beruntun: a day counts when the child finishes a latihan or answers at least 5 questions that day.
   - Stiker: earned automatically (streaks, perfect score, coins, first island...). Each one can be sent to the
     parent's phone with the share sheet (Messages/iMessage gets the sticker picture) or as a text message.
   All art here is original, drawn from simple shapes. Nothing extra for the child to do: rewards come from normal latihan. */
(function(){
  var KEY='lat-hadiah-v1',DAYMIN=5;
  function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
  var H=read(KEY)||{};H.spent=H.spent||0;H.owned=H.owned||[];H.wear=H.wear||{};H.days=H.days||{};H.got=H.got||{};H.seen=H.seen||[];
  // IndexedDB mirror, so purchases survive if localStorage is cleared
  function idb(fn){try{var r=indexedDB.open('lat-hadiah',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv','readwrite').objectStore('kv'))}catch(e){}}}catch(e){}}
  function save(){var v=JSON.stringify(H);try{localStorage.setItem(KEY,v)}catch(e){}idb(function(s){s.put(v,KEY)})}
  if(!read(KEY))idb(function(s){var g=s.get(KEY);g.onsuccess=function(){try{var o=g.result&&JSON.parse(g.result);if(o&&o.owned){H=o;try{localStorage.setItem(KEY,g.result)}catch(e){}if(window.HADIAH&&HADIAH.onload)HADIAH.onload()}}catch(e){}}});

  function dkey(t){var d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
  function att(k){var s=read(k);return ((s&&s.attempts)||[]).filter(function(a){return a.level})}
  function okN(a){return (a.items||[]).length?a.items.filter(function(x){return x.ok}).length:Math.round((a.pct||0)/5)}
  function pct(a){return (a.items||[]).length?Math.round(100*okN(a)/a.items.length):(a.pct||0)}

  function stats(){
    var m=att('mat-olymp-v1'),e=att('eng-olymp-v1'),all=m.concat(e),earned=0,set={},best=0,cur=0;
    all.forEach(function(a){earned+=okN(a);if(a.at&&!a.syn)set[dkey(a.at)]=1});
    for(var k in H.days)if(H.days[k]>=DAYMIN)set[k]=1;
    // streaks: walk every day from the first active day up to today
    var keys=Object.keys(set);if(keys.length){
      var t0=Math.min.apply(null,keys.map(function(k){var p=k.split('-');return new Date(+p[0],p[1]-1,+p[2]).getTime()}));
      var run=0,d=new Date(t0),today=new Date();today.setHours(12);d.setHours(12);
      while(d<=today){if(set[dkey(d)]){run++;if(run>best)best=run}else run=0;d.setDate(d.getDate()+1)}
      var z=new Date();z.setHours(12);if(!set[dkey(z)])z.setDate(z.getDate()-1);
      while(set[dkey(z)]){cur++;z.setDate(z.getDate()-1)}
    }
    return {m:m,e:e,earned:earned,balance:Math.max(0,earned-H.spent),streak:cur,best:best,today:!!set[dkey(Date.now())],
      perfect:all.some(function(a){return pct(a)===100}),boss:all.some(function(a){return a.mode==='boss'&&pct(a)>=60}),n:all.length};
  }

  // ---------- stickers (all original) ----------
  var I={
   sprout:'<path d="M50 74V50" stroke="#2d7a22" stroke-width="5" stroke-linecap="round"/><path d="M50 54q-22 2-24-18q22-2 24 18z" fill="#5bc236" stroke="#1b2340" stroke-width="3"/><path d="M50 50q20 0 24-20q-22 0-24 20z" fill="#7bd84f" stroke="#1b2340" stroke-width="3"/><ellipse cx="50" cy="76" rx="16" ry="5" fill="#8a5a2b"/>',
   flame:'<path d="M50 22q20 18 18 36q-2 18-18 20q-16-2-18-20q0-12 8-20q0 10 6 12q-4-16 4-28z" fill="#ff7b2c" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M50 50q10 8 8 16q-2 8-8 8q-6 0-8-8q0-6 4-10q0 5 3 6q-2-6 1-12z" fill="#ffd84d"/>',
   star:'<path d="M50 18l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#ffd84d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><circle cx="43" cy="45" r="3" fill="#1b2340"/><circle cx="57" cy="45" r="3" fill="#1b2340"/><path d="M44 54q6 5 12 0" stroke="#1b2340" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
   rainbow:'<path d="M18 70a32 32 0 0164 0" stroke="#ff595e" stroke-width="7" fill="none"/><path d="M25 70a25 25 0 0150 0" stroke="#ffca3a" stroke-width="7" fill="none"/><path d="M32 70a18 18 0 0136 0" stroke="#8ac926" stroke-width="7" fill="none"/><path d="M39 70a11 11 0 0122 0" stroke="#1982c4" stroke-width="7" fill="none"/><ellipse cx="20" cy="72" rx="10" ry="6" fill="#fff" stroke="#1b2340" stroke-width="2.5"/><ellipse cx="80" cy="72" rx="10" ry="6" fill="#fff" stroke="#1b2340" stroke-width="2.5"/>',
   rocket:'<path d="M50 16q16 14 14 40H36q-2-26 14-40z" fill="#eef1ff" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="38" r="6" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5"/><path d="M36 48l-10 12h12zM64 48l10 12H62z" fill="#ff595e" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 58q8 22 16 0z" fill="#ff9a3d" stroke="#1b2340" stroke-width="2.5"/>',
   crown:'<path d="M22 66V36l14 12 14-20 14 20 14-12v30z" fill="#ffd84d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="62" width="56" height="10" rx="3" fill="#ffb703" stroke="#1b2340" stroke-width="3"/><circle cx="50" cy="52" r="5" fill="#ef476f"/><circle cx="34" cy="56" r="3.5" fill="#4d96ff"/><circle cx="66" cy="56" r="3.5" fill="#06d6a0"/>',
   mountain:'<path d="M14 76l22-36 12 16 10-14 28 34z" fill="#8ac926" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M30 50l6-10 6 8z" fill="#fff"/><path d="M58 42V18" stroke="#1b2340" stroke-width="3"/><path d="M58 18h16l-4 6 4 6H58z" fill="#ef476f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>',
   trophy:'<path d="M34 22h32v14q0 18-16 20q-16-2-16-20z" fill="#ffd84d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M34 28H24q0 14 12 14M66 28h10q0 14-12 14" fill="none" stroke="#1b2340" stroke-width="3"/><rect x="45" y="56" width="10" height="10" fill="#ffb703" stroke="#1b2340" stroke-width="2.5"/><rect x="34" y="66" width="32" height="9" rx="3" fill="#8a5a2b" stroke="#1b2340" stroke-width="2.5"/>',
   bag:'<path d="M38 30h24l-6 8q20 8 18 26q-2 12-24 12t-24-12q-2-18 18-26z" fill="#c98a3c" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="58" r="10" fill="#ffd84d" stroke="#b98b00" stroke-width="2.5"/><path d="M50 52v12" stroke="#b98b00" stroke-width="3"/>',
   chest:'<rect x="20" y="44" width="60" height="30" rx="4" fill="#a0642d" stroke="#1b2340" stroke-width="3"/><path d="M20 44q0-18 30-18t30 18z" fill="#c98a3c" stroke="#1b2340" stroke-width="3"/><rect x="44" y="40" width="12" height="14" rx="2" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5"/><circle cx="30" cy="26" r="6" fill="#ffd84d" stroke="#b98b00" stroke-width="2"/><circle cx="70" cy="24" r="5" fill="#ffd84d" stroke="#b98b00" stroke-width="2"/>',
   coins:'<g stroke="#b98b00" stroke-width="2.5"><ellipse cx="50" cy="70" rx="24" ry="7" fill="#ffc928"/><ellipse cx="50" cy="62" rx="24" ry="7" fill="#ffd84d"/><ellipse cx="50" cy="54" rx="24" ry="7" fill="#ffc928"/><ellipse cx="50" cy="46" rx="24" ry="7" fill="#ffd84d"/><ellipse cx="50" cy="38" rx="24" ry="7" fill="#ffc928"/><ellipse cx="50" cy="30" rx="24" ry="7" fill="#ffe27a"/></g>',
   king:'<circle cx="50" cy="54" r="22" fill="#ffd84d" stroke="#b98b00" stroke-width="3"/><circle cx="50" cy="54" r="15" fill="none" stroke="#e0a800" stroke-width="2.5"/><path d="M34 32V18l8 7 8-11 8 11 8-7v14z" fill="#ffb703" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>',
   num:'<ellipse cx="50" cy="70" rx="32" ry="8" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.5"/><path d="M24 68q8-28 26-28t26 28z" fill="#5bc236" stroke="#1b2340" stroke-width="3"/><text x="50" y="40" text-anchor="middle" font-size="26" font-weight="800" font-family="Arial Rounded MT Bold,Arial,sans-serif" fill="#ff8a3d" stroke="#1b2340" stroke-width="1.5" paint-order="stroke">1+2</text>',
   book:'<ellipse cx="50" cy="72" rx="32" ry="7" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.5"/><path d="M22 66V34q14-8 28 0v32q-14-8-28 0z" fill="#fff" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M50 34q14-8 28 0v32q-14-8-28 0z" fill="#fff" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><text x="36" y="56" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#4d96ff">A</text><text x="64" y="56" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#ef476f">b</text>',
   two:'<ellipse cx="30" cy="64" rx="20" ry="8" fill="#5bc236" stroke="#1b2340" stroke-width="2.5"/><ellipse cx="70" cy="64" rx="20" ry="8" fill="#5bc236" stroke="#1b2340" stroke-width="2.5"/><path d="M30 56v-22M70 56v-22" stroke="#1b2340" stroke-width="3"/><path d="M30 34h14l-4 5 4 5H30zM70 34h14l-4 5 4 5H70z" fill="#ffd84d" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M42 74q8 6 16 0" stroke="#fff" stroke-width="3" fill="none"/>',
   perfect:'<circle cx="50" cy="50" r="28" fill="#fff" stroke="#ef476f" stroke-width="5"/><text x="50" y="60" text-anchor="middle" font-size="28" font-weight="900" font-family="Arial Black,Arial,sans-serif" fill="#ef476f">100</text><path d="M24 30q-6-8 2-14M76 30q6-8-2-14" stroke="#ef476f" stroke-width="3" fill="none" stroke-linecap="round"/>',
   boss:'<path d="M26 74V44q0-22 24-22t24 22v30l-8-6-8 6-8-6-8 6-8-6z" fill="#9b5de5" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M32 26l-6-10 12 6M68 26l6-10-12 6" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 42q5-6 10 0M54 42q5-6 10 0" stroke="#1b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M42 52q8 8 16 0" stroke="#1b2340" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="34" cy="50" r="3.5" fill="#ff6f8a" opacity=".8"/><circle cx="66" cy="50" r="3.5" fill="#ff6f8a" opacity=".8"/>',
   stack:'<rect x="24" y="62" width="52" height="11" rx="3" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5"/><rect x="28" y="51" width="46" height="11" rx="3" fill="#ef476f" stroke="#1b2340" stroke-width="2.5"/><rect x="22" y="40" width="50" height="11" rx="3" fill="#06d6a0" stroke="#1b2340" stroke-width="2.5"/><rect x="30" y="29" width="42" height="11" rx="3" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5"/><path d="M60 16l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ff8a3d" stroke="#1b2340" stroke-width="1.5"/>'
  };
  var STK=[
   {id:'s2',n:'Tunas Rajin',why:'Latihan 2 hari berturut-turut',ic:'sprout',bg:'#c8f7b0',t:function(s){return s.best>=2}},
   {id:'s3',n:'Api Semangat',why:'Latihan 3 hari berturut-turut',ic:'flame',bg:'#ffd6b8',t:function(s){return s.best>=3}},
   {id:'s5',n:'Bintang Lima',why:'Latihan 5 hari berturut-turut',ic:'star',bg:'#fff1a8',t:function(s){return s.best>=5}},
   {id:'s7',n:'Pelangi Seminggu',why:'Latihan 7 hari berturut-turut',ic:'rainbow',bg:'#cfe9ff',t:function(s){return s.best>=7}},
   {id:'s10',n:'Roket Sepuluh',why:'Latihan 10 hari berturut-turut',ic:'rocket',bg:'#1b2a6b',t:function(s){return s.best>=10}},
   {id:'s14',n:'Mahkota Dua Minggu',why:'Latihan 14 hari berturut-turut',ic:'crown',bg:'#e7d4ff',t:function(s){return s.best>=14}},
   {id:'s21',n:'Puncak Gunung',why:'Latihan 21 hari berturut-turut',ic:'mountain',bg:'#bdf0ff',t:function(s){return s.best>=21}},
   {id:'s30',n:'Piala Sebulan',why:'Latihan 30 hari berturut-turut',ic:'trophy',bg:'#ffe08a',t:function(s){return s.best>=30}},
   {id:'p100',n:'Nilai Sempurna',why:'Dapat nilai 100 di satu latihan',ic:'perfect',bg:'#ffe0ea',t:function(s){return s.perfect}},
   {id:'boss',n:'Pemburu Bos',why:'Menang di latihan Bos',ic:'boss',bg:'#e9dcff',t:function(s){return s.boss}},
   {id:'m1',n:'Penjelajah Pulau Angka',why:'Selesai latihan Matematika pertama',ic:'num',bg:'#bfe7ff',t:function(s){return s.m.length>0}},
   {id:'e1',n:'Penjelajah Pulau Kata',why:'Selesai latihan Bahasa Inggris pertama',ic:'book',bg:'#c9f0e4',t:function(s){return s.e.length>0}},
   {id:'two',n:'Dua Pulau',why:'Sudah main di Pulau Angka dan Pulau Kata',ic:'two',bg:'#bfe7ff',t:function(s){return s.m.length>0&&s.e.length>0}},
   {id:'n10',n:'Menara Latihan',why:'Selesai 10 latihan',ic:'stack',bg:'#fff1a8',t:function(s){return s.n>=10}},
   {id:'c50',n:'Kantong Koin',why:'Kumpulkan 50 koin',ic:'bag',bg:'#ffeccc',t:function(s){return s.earned>=50}},
   {id:'c200',n:'Peti Harta',why:'Kumpulkan 200 koin',ic:'chest',bg:'#ffe3c2',t:function(s){return s.earned>=200}},
   {id:'c500',n:'Gunung Emas',why:'Kumpulkan 500 koin',ic:'coins',bg:'#fff1a8',t:function(s){return s.earned>=500}},
   {id:'c1000',n:'Raja Koin',why:'Kumpulkan 1000 koin',ic:'king',bg:'#ffe08a',t:function(s){return s.earned>=1000}}
  ];
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  // round sticker with a scalloped white edge; big=true adds the name on a ribbon (used for the picture sent to the parent)
  function stickerSVG(st,big){
    var sc='',i;for(i=0;i<16;i++){var a=i*Math.PI/8;sc+='<circle cx="'+(50+44*Math.cos(a)).toFixed(1)+'" cy="'+(50+44*Math.sin(a)).toFixed(1)+'" r="8" fill="#fff"/>'}
    var body='<g>'+sc+'<circle cx="50" cy="50" r="45" fill="#fff"/><circle cx="50" cy="50" r="39" fill="'+st.bg+'" stroke="#1b2340" stroke-width="3"/>'+I[st.ic]+'</g>';
    if(!big)return '<svg viewBox="-4 -4 108 108" aria-hidden="true">'+body+'</svg>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="600" height="700"><rect width="120" height="140" rx="16" fill="#4fb8ff"/>'+
      '<g transform="translate(10 6)">'+body+'</g><rect x="8" y="106" width="104" height="26" rx="13" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5"/>'+
      '<text x="60" y="124" text-anchor="middle" font-size="'+(st.n.length>16?9.5:12)+'" font-weight="800" font-family="Arial Rounded MT Bold,Arial,sans-serif" fill="#1b2340">'+esc(st.n)+'</text></svg>';
  }
  function earnedList(){var s=stats();return STK.filter(function(x){return x.t(s)})}
  // marks newly earned stickers with today's date; returns the ones not celebrated yet
  function fresh(){var s=stats(),now=[],ch=false;STK.forEach(function(x){if(x.t(s)){if(!H.got[x.id]){H.got[x.id]=Date.now();ch=true}if(H.seen.indexOf(x.id)<0)now.push(x)}});if(ch)save();return now}

  // ---------- Pipo outfits (Toko Pipo) ----------
  var SHOP=[
   {id:'pita',slot:'hat',n:'Bunga Rambut',p:30,svg:'<g transform="translate(52 16)"><circle r="5" cx="-6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cx="6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cy="-6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cy="6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="4" fill="#ffd84d" stroke="#1b2340" stroke-width="1.8"/></g>'},
   {id:'pesta',slot:'hat',n:'Topi Pesta',p:40,svg:'<path d="M28 21L40 2l12 19z" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 13l13 0M30 18h20" stroke="#ffd84d" stroke-width="3"/><circle cx="40" cy="3" r="3.5" fill="#ff595e" stroke="#1b2340" stroke-width="2"/>'},
   {id:'sihir',slot:'hat',n:'Topi Penyihir',p:100,svg:'<ellipse cx="40" cy="20" rx="24" ry="5" fill="#6a3fc4" stroke="#1b2340" stroke-width="2.5"/><path d="M27 19q8-14 10-18q8 0 16 18z" fill="#7e4fe0" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 9l1.5 3 3 .4-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.4z" fill="#ffd84d"/>'},
   {id:'mahkota',slot:'hat',n:'Mahkota Juara',p:150,svg:'<path d="M26 22V8l7 6 7-10 7 10 7-6v14z" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="16" r="2.6" fill="#ef476f"/><circle cx="31" cy="18" r="2" fill="#4d96ff"/><circle cx="49" cy="18" r="2" fill="#06d6a0"/>'},
   {id:'hitam',slot:'face',n:'Kacamata Keren',p:60,svg:'<rect x="19" y="32" width="18" height="12" rx="5" fill="#1b2340"/><rect x="43" y="32" width="18" height="12" rx="5" fill="#1b2340"/><path d="M37 36h6" stroke="#1b2340" stroke-width="3"/><path d="M22 35l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M46 35l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>'},
   {id:'bintang',slot:'face',n:'Kacamata Bintang',p:80,svg:'<g fill="#ff6fb5" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"><path d="M29 29l3 6 6 .8-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6-4.5-4.2 6-.8z"/><path d="M51 29l3 6 6 .8-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6-4.5-4.2 6-.8z"/></g><path d="M37 38h6" stroke="#1b2340" stroke-width="2.5"/>'},
   {id:'syal',slot:'neck',n:'Syal Hangat',p:50,svg:'<path d="M14 58q26 12 52 0l2 7q-28 12-56 0z" fill="#ef476f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 64l4 12h-8z" fill="#ef476f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 62l3 3M32 65l2 3M44 65l2 3" stroke="#fff" stroke-width="2"/>'},
   {id:'jubah',slot:'back',n:'Jubah Pahlawan',p:120,svg:'<path d="M18 36q-14 22-8 38h60q6-16-8-38z" fill="#e63946" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'},
   {id:'sayap',slot:'back',n:'Sayap Awan',p:200,svg:'<path d="M14 42q-16-10-12 6q-6 6 4 10q2 6 10 2z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M66 42q16-10 12 6q6 6-4 10q-2 6-10 2z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'},
   {id:'biru',slot:'color',n:'Pipo Biru',p:80,c:['#5ab0ff','#2f7fd6','#d6ecff']},
   {id:'hijau',slot:'color',n:'Pipo Hijau',p:80,c:['#6fd36a','#3c9a37','#dcf7d0']},
   {id:'ungu',slot:'color',n:'Pipo Ungu',p:80,c:['#b28cff','#7d55d9','#efe5ff']},
   {id:'pink',slot:'color',n:'Pipo Pink',p:80,c:['#ff8fc0','#d9568f','#ffe3f0']},
   {id:'emas',slot:'color',n:'Pipo Emas',p:300,c:['#ffd23f','#d4a00b','#fff4c2']}
  ];
  function item(id){for(var i=0;i<SHOP.length;i++)if(SHOP[i].id===id)return SHOP[i]}
  // dress Pipo: takes the Pipo SVG (with or without the <svg> wrapper) and adds the outfit the child wears
  function dress(s,wear){
    wear=wear||H.wear;var c=wear.color&&item(wear.color),out=s;
    if(c&&c.c)out=out.split('#ff9a3d').join(c.c[0]).split('#d9661a').join(c.c[1]).split('#ffd9a8').join(c.c[2]);
    var back=wear.back&&item(wear.back),front='';
    ['neck','face','hat'].forEach(function(k){var it=wear[k]&&item(wear[k]);if(it)front+=it.svg});
    if(back){var mk='fill="rgba(0,0,0,.18)"/>',p=out.indexOf(mk);if(p>=0)out=out.slice(0,p+mk.length)+back.svg+out.slice(p+mk.length);else out=back.svg+out}
    if(front){var q=out.lastIndexOf('</svg>');out=q>=0?out.slice(0,q)+front+out.slice(q):out+front}
    return out;
  }
  var PIPO='<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="76" rx="22" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M40 16q-2-9 6-12q2 8-6 12" fill="#3dbb4a" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'+
   '<ellipse cx="27" cy="72" rx="8" ry="4.5" fill="#d9661a" stroke="#1b2340" stroke-width="2.5"/><ellipse cx="53" cy="72" rx="8" ry="4.5" fill="#d9661a" stroke="#1b2340" stroke-width="2.5"/>'+
   '<path d="M40 15c19 0 30 14 30 31c0 15-12 25-30 25S10 61 10 46c0-17 11-31 30-31z" fill="#ff9a3d" stroke="#1b2340" stroke-width="3"/><ellipse cx="40" cy="55" rx="16" ry="11" fill="#ffd9a8"/>'+
   '<circle cx="21" cy="49" r="4" fill="#ff6f8a" opacity=".7"/><circle cx="59" cy="49" r="4" fill="#ff6f8a" opacity=".7"/>'+
   '<path d="M24 38q5-7 10 0M46 38q5-7 10 0" stroke="#1b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M32 47q8 10 16 0z" fill="#8a1d2c" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  function buy(id){var it=item(id),s=stats();if(!it||H.owned.indexOf(id)>=0||s.balance<it.p)return false;H.spent+=it.p;H.owned.push(id);H.wear[it.slot]=id;save();return true}
  function wearToggle(id){var it=item(id);if(!it||H.owned.indexOf(id)<0)return;H.wear[it.slot]=H.wear[it.slot]===id?null:id;save()}

  // ---------- styles ----------
  var css='.hd-ov{position:fixed;inset:0;z-index:50;background:rgba(10,16,48,.6);display:flex;align-items:center;justify-content:center;padding:16px}'+
   '.hd-box{background:#fff;color:#18204a;border:4px solid #1b2340;border-radius:24px;box-shadow:0 8px 0 #1b2340;max-width:380px;width:100%;padding:18px;text-align:center;font-family:Nunito,system-ui,sans-serif;max-height:92vh;overflow:auto}'+
   '.hd-box h2{margin:0 0 4px;font:800 26px/1.1 "Baloo 2",Nunito,sans-serif;color:#ff6a1a}.hd-box .hd-big{width:190px;height:190px;margin:6px auto}'+
   '.hd-box .hd-nm{font:800 22px "Baloo 2",Nunito,sans-serif}.hd-box p{margin:4px 0 10px;font-weight:700;color:#5a6390}'+
   '.hd-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;font:800 18px Nunito,system-ui,sans-serif;border:3px solid #1b2340;border-radius:16px;padding:12px;min-height:52px;cursor:pointer;text-decoration:none;box-shadow:0 4px 0 #1b2340}'+
   '.hd-send{background:#34c759;color:#fff}.hd-ok{background:#ffd84d;color:#3d2f00}.hd-no{background:#fff;color:#18204a}'+
   '.hd-fire{display:inline-flex;align-items:center;gap:6px;background:#fff3e8;border:3px solid #ff8a3d;color:#b5400f;border-radius:14px;padding:4px 12px;font:800 17px Nunito,sans-serif}'+
   '.hd-toast{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:49;background:#fff;color:#18204a;border:3px solid #1b2340;border-radius:18px;padding:10px 16px;font:800 16px Nunito,sans-serif;box-shadow:0 5px 0 #1b2340;max-width:92vw;text-align:center}'+
   '@media(prefers-reduced-motion:no-preference){.hd-box{animation:hdpop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes hdpop{from{transform:scale(.6);opacity:0}}.hd-big{animation:hdspin 1.2s ease-out}@keyframes hdspin{from{transform:rotate(-200deg) scale(.3)}}}';
  function addCss(){if(document.getElementById('hd-css'))return;var st=document.createElement('style');st.id='hd-css';st.textContent=css;document.head.appendChild(st)}

  // ---------- sending a sticker to the parent ----------
  var SITE=location.origin+location.pathname.replace(/(matematika|inggris)\/(index\.html)?$/,'').replace(/index\.html$/,'');
  function msgText(st){var s=stats();return 'Ibu, aku dapat stiker baru: '+st.n+'! ('+st.why+')'+(s.streak>1?' Sekarang sudah '+s.streak+' hari berturut-turut latihan.':'')+' '+SITE}
  function png(st){return new Promise(function(res){try{var img=new Image(),url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(stickerSVG(st,true));
    img.onload=function(){try{var c=document.createElement('canvas');c.width=600;c.height=700;c.getContext('2d').drawImage(img,0,0,600,700);c.toBlob(function(b){res(b)},'image/png')}catch(e){res(null)}};img.onerror=function(){res(null)};img.src=url}catch(e){res(null)}})}
  // prepares the picture first, so tapping the button can open the share sheet right away (iOS needs the tap)
  function sendButton(st,btn){
    var text=msgText(st),file=null;
    btn.setAttribute('href','sms:?&body='+encodeURIComponent(text));
    png(st).then(function(b){if(!b)return;try{var f=new File([b],'stiker-'+st.id+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))file=f}catch(e){}});
    btn.onclick=function(ev){if(!file||!navigator.share)return;ev.preventDefault();navigator.share({files:[file],text:text}).catch(function(e){if(e&&e.name!=='AbortError')location.href=btn.getAttribute('href')})};
  }
  function show(list,i,done){
    addCss();var st=list[i],s=stats(),ov=document.createElement('div');ov.className='hd-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="hd-box"><h2>'+(done?'Stiker kamu':'Stiker baru!')+'</h2><div class="hd-big">'+stickerSVG(st)+'</div><div class="hd-nm">'+esc(st.n)+'</div><p>'+esc(st.why)+'</p>'+
     (s.streak>1?'<div class="hd-fire">🔥 '+s.streak+' hari berturut-turut</div>':'')+
     '<a class="hd-btn hd-send" id="hd-send">Kirim ke Ibu</a><button class="hd-btn '+(done?'hd-no':'hd-ok')+'" id="hd-x">'+(i<list.length-1?'Stiker berikutnya ▶':done?'Tutup':'Simpan di album')+'</button></div>';
    document.body.appendChild(ov);sendButton(st,ov.querySelector('#hd-send'));
    if(!done&&H.seen.indexOf(st.id)<0){H.seen.push(st.id);save()}
    ov.querySelector('#hd-x').onclick=function(){ov.remove();if(i<list.length-1)show(list,i+1,done)};
    ov.onclick=function(e){if(e.target===ov&&done)ov.remove()};
  }
  function toast(t){addCss();var d=document.createElement('div');d.className='hd-toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},4500)}
  function nextStreakGoal(s){var g=[2,3,5,7,10,14,21,30];for(var i=0;i<g.length;i++)if(g[i]>s.streak&&g[i]>s.best)return g[i];return 0}
  // called after a latihan is finished (and on the home page): new stickers pop up, else a short streak note
  function celebrate(quiet){
    var n=fresh();if(n.length){setTimeout(function(){show(n,0,false)},900);return true}
    if(quiet)return false;var s=stats();if(s.streak>=1){var g=nextStreakGoal(s);setTimeout(function(){toast('🔥 '+s.streak+' hari berturut-turut!'+(g?' Latihan '+(g-s.streak)+' hari lagi untuk stiker baru.':''))},900)}
    return false;
  }
  function mark(){var k=dkey(Date.now());H.days[k]=(H.days[k]||0)+1;
    for(var d in H.days)if(Date.now()-new Date(d.replace(/-/g,'/')).getTime()>400*864e5)delete H.days[d];save()}

  window.HADIAH={stats:stats,balance:function(){return stats().balance},streak:function(){return stats().streak},dress:dress,PIPO:PIPO,
    SHOP:SHOP,STK:STK,stickerSVG:stickerSVG,earned:earnedList,got:function(){return H.got},owned:function(){return H.owned.slice()},wear:function(){return H.wear},
    buy:buy,wearToggle:wearToggle,celebrate:celebrate,mark:mark,show:show,nextStreakGoal:nextStreakGoal,css:addCss};
})();

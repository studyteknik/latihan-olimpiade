/* Hadiah (rewards) shared by the home page and both games.
   - Koin: every correct answer in either game is 1 coin. Coins can be spent in "Toko Pipo" on outfits for Pipo.
   - Hari beruntun: a day counts when the child finishes a latihan or answers at least 5 questions that day.
   - Stiker: earned automatically (streaks, perfect score, coins, first island...). Each one can be sent to the
     parent's phone with the share sheet (Messages/iMessage gets the sticker picture) or as a text message.
   All art here is original, drawn from simple shapes. Nothing extra for the child to do: rewards come from normal latihan. */
(function(){
  var KEY='lat-hadiah-v1',DAYMIN=5;
  function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
  var H=read(KEY)||{};H.spent=H.spent||0;H.owned=H.owned||[];H.wear=H.wear||{};H.days=H.days||{};H.got=H.got||{};H.seen=H.seen||[];H.bonus=H.bonus||0;H.ev=H.ev||{};H.extra=H.extra||[];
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
    earned+=H.bonus;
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
      perfect:all.some(function(a){return pct(a)===100}),boss:all.some(function(a){return a.mode==='boss'&&pct(a)>=60}),n:all.length,set:set,
      evN:Object.keys(H.ev).length,evPerfect:Object.keys(H.ev).some(function(k){var r=H.ev[k];return r.n>=5&&r.c===r.n}),wkN:H.extra.filter(function(x){return x.wk!=null}).length};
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
   ,moon:'<path d="M58 20a30 30 0 1 0 14 44a24 24 0 1 1-14-44z" fill="#ffe27a" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="48" r="3" fill="#1b2340"/><path d="M36 58q6 4 12 0" stroke="#1b2340" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M72 24l2 4 4 1-4 2-2 4-2-4-4-2 4-1z" fill="#fff"/>'
   ,ship:'<path d="M50 18v40" stroke="#1b2340" stroke-width="3"/><path d="M52 20q20 16 18 34H52z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M48 26q-14 12-14 28h14z" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 60h56l-8 14H30z" fill="#e63946" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M16 80q8-4 17 0t17 0 17 0 17 0" stroke="#4d96ff" stroke-width="3" fill="none"/>'
   ,whale:'<path d="M14 56q0-22 34-22q30 0 34 22q-4 18-34 18q-34 0-34-18z" fill="#4d96ff" stroke="#1b2340" stroke-width="3"/><path d="M80 52q10-10 10-20q-8 4-12 14" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 62q30 12 60 0" fill="#cfe9ff"/><circle cx="32" cy="50" r="3.5" fill="#1b2340"/><path d="M40 30q-4-10 2-14M40 30q4-10 10-12" stroke="#4d96ff" stroke-width="3" fill="none" stroke-linecap="round"/>'
   ,mushroom:'<path d="M18 50q0-28 32-28t32 28z" fill="#ef476f" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="38" r="5" fill="#fff"/><circle cx="58" cy="32" r="4" fill="#fff"/><circle cx="66" cy="44" r="3.5" fill="#fff"/><path d="M38 50h24v20q0 6-12 6t-12-6z" fill="#fff6e0" stroke="#1b2340" stroke-width="3"/><circle cx="45" cy="60" r="2.5" fill="#1b2340"/><circle cx="55" cy="60" r="2.5" fill="#1b2340"/>'
   ,kite:'<path d="M50 14l22 24-22 30-22-30z" fill="#ff8a3d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M50 14v54M28 38h44" stroke="#1b2340" stroke-width="2"/><path d="M50 68q-6 6 0 10t0 10" stroke="#1b2340" stroke-width="2" fill="none"/><path d="M44 76l6 2-6 3zM56 84l-6 2 6 3z" fill="#4d96ff"/>'
   ,cactus:'<path d="M42 76V30q0-8 8-8t8 8v46z" fill="#5bc236" stroke="#1b2340" stroke-width="3"/><path d="M42 50H32q-6 0-6-6v-8" fill="none" stroke="#1b2340" stroke-width="9" stroke-linecap="round"/><path d="M42 50H32q-6 0-6-6v-8" fill="none" stroke="#5bc236" stroke-width="4" stroke-linecap="round"/><path d="M58 44h8q6 0 6-6v-6" fill="none" stroke="#1b2340" stroke-width="9" stroke-linecap="round"/><path d="M58 44h8q6 0 6-6v-6" fill="none" stroke="#5bc236" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="20" r="5" fill="#ff6fb5" stroke="#1b2340" stroke-width="2"/><rect x="32" y="72" width="36" height="8" rx="3" fill="#c98a3c" stroke="#1b2340" stroke-width="2.5"/>'
   ,balloon:'<path d="M50 14q22 0 22 24q0 18-22 30q-22-12-22-30q0-24 22-24z" fill="#ff595e" stroke="#1b2340" stroke-width="3"/><path d="M38 24q-4 10 2 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M50 68l-4 6h8z" fill="#ff595e" stroke="#1b2340" stroke-width="2"/><path d="M50 74q-6 6 0 12" stroke="#1b2340" stroke-width="2" fill="none"/>'
   ,turtle:'<ellipse cx="50" cy="54" rx="26" ry="18" fill="#2a9d8f" stroke="#1b2340" stroke-width="3"/><path d="M38 44l12-6 12 6v12l-12 6-12-6z" fill="#8ac926" stroke="#1b2340" stroke-width="2"/><circle cx="82" cy="50" r="8" fill="#8ac926" stroke="#1b2340" stroke-width="2.5"/><circle cx="84" cy="48" r="2" fill="#1b2340"/><ellipse cx="34" cy="72" rx="7" ry="4" fill="#8ac926" stroke="#1b2340" stroke-width="2"/><ellipse cx="66" cy="72" rx="7" ry="4" fill="#8ac926" stroke="#1b2340" stroke-width="2"/>'
   ,planet:'<circle cx="50" cy="50" r="20" fill="#ff9a3d" stroke="#1b2340" stroke-width="3"/><path d="M34 44q16 6 32 0" stroke="#d9661a" stroke-width="3" fill="none"/><ellipse cx="50" cy="52" rx="34" ry="9" fill="none" stroke="#ffd84d" stroke-width="4" transform="rotate(-15 50 52)"/><circle cx="22" cy="24" r="2" fill="#fff"/><circle cx="78" cy="28" r="2.5" fill="#fff"/><circle cx="74" cy="76" r="2" fill="#fff"/>'
   ,butterfly:'<path d="M50 50q-10-30-30-24q-8 14 30 24z" fill="#9b5de5" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 50q10-30 30-24q8 14-30 24z" fill="#9b5de5" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 52q-8 22-24 18q-2-12 24-18zM50 52q8 22 24 18q2-12-24-18z" fill="#ff6fb5" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 36v36" stroke="#1b2340" stroke-width="4" stroke-linecap="round"/><path d="M50 36q-4-8-8-10M50 36q4-8 8-10" stroke="#1b2340" stroke-width="2" fill="none"/>'
   ,firework:'<g stroke-width="3.5" stroke-linecap="round"><path d="M50 50L50 18M50 50L78 36M50 50L72 72M50 50L28 72M50 50L22 36" stroke="#ffd84d"/><path d="M50 50L66 22M50 50L80 56M50 50L50 82M50 50L20 56M50 50L34 22" stroke="#ff6fb5"/></g><circle cx="50" cy="50" r="6" fill="#fff"/>'
   ,flower:'<g stroke="#1b2340" stroke-width="2.5"><circle cx="50" cy="30" r="11" fill="#ff6fb5"/><circle cx="68" cy="44" r="11" fill="#ff6fb5"/><circle cx="62" cy="64" r="11" fill="#ff6fb5"/><circle cx="38" cy="64" r="11" fill="#ff6fb5"/><circle cx="32" cy="44" r="11" fill="#ff6fb5"/><circle cx="50" cy="50" r="10" fill="#ffd84d"/></g>'
   ,pencil:'<path d="M28 72l6-16 34-34 10 10-34 34z" fill="#ffd84d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M28 72l6-16 10 10z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 28l10 10" stroke="#1b2340" stroke-width="3"/><path d="M68 22l10 10 4-4q2-4-2-8l-2-2q-4-4-8-2z" fill="#ff6fb5" stroke="#1b2340" stroke-width="2.5"/>'
   ,flag:'<path d="M30 16v64" stroke="#1b2340" stroke-width="4" stroke-linecap="round"/><path d="M32 20q20-6 40 0v16q-20-6-40 0z" fill="#e63946" stroke="#1b2340" stroke-width="2.5"/><path d="M32 36q20-6 40 0v16q-20-6-40 0z" fill="#fff" stroke="#1b2340" stroke-width="2.5"/>'
   ,heart:'<path d="M50 78Q18 56 18 36q0-14 14-16q12 0 18 12q6-12 18-12q14 2 14 16q0 20-32 42z" fill="#ef476f" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M30 34q2-6 8-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'
   ,shield:'<path d="M50 16l28 10v20q0 22-28 34q-28-12-28-34V26z" fill="#4d96ff" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M50 30l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2z" fill="#ffd84d" stroke="#1b2340" stroke-width="2"/>'
   ,house:'<path d="M22 50L50 24l28 26" fill="#e63946" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><rect x="28" y="48" width="44" height="30" fill="#fff6e0" stroke="#1b2340" stroke-width="3"/><rect x="44" y="58" width="12" height="20" rx="2" fill="#8a5a2b" stroke="#1b2340" stroke-width="2.5"/><rect x="32" y="54" width="9" height="9" fill="#9fd8ff" stroke="#1b2340" stroke-width="2"/><rect x="59" y="54" width="9" height="9" fill="#9fd8ff" stroke="#1b2340" stroke-width="2"/>'
   ,pond:'<ellipse cx="50" cy="60" rx="32" ry="14" fill="#4d96ff" stroke="#1b2340" stroke-width="3"/><path d="M26 56a26 22 0 0 1 48 0" fill="none" stroke="#8a5a2b" stroke-width="6"/><path d="M26 56a26 22 0 0 1 48 0" fill="none" stroke="#c98a3c" stroke-width="3"/><circle cx="36" cy="64" r="4" fill="#8ac926"/><path d="M60 30q4-10 8-4" stroke="#5bc236" stroke-width="3" fill="none"/>'
   ,bolt:'<path d="M56 14L26 54h20l-6 32 32-42H52z" fill="#ffd84d" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/>'
   ,target:'<circle cx="50" cy="50" r="28" fill="#fff" stroke="#1b2340" stroke-width="3"/><circle cx="50" cy="50" r="20" fill="#ef476f"/><circle cx="50" cy="50" r="12" fill="#fff"/><circle cx="50" cy="50" r="5" fill="#ef476f"/><path d="M50 50L80 20" stroke="#1b2340" stroke-width="3"/><path d="M80 20l-8 0 0-6M80 20l0 8 6 0" stroke="#1b2340" stroke-width="2.5" fill="none"/>'
   ,medal:'<path d="M36 14l14 26 14-26" fill="none" stroke="#4d96ff" stroke-width="8"/><circle cx="50" cy="56" r="20" fill="#ffd84d" stroke="#1b2340" stroke-width="3"/><path d="M50 44l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffb703" stroke="#1b2340" stroke-width="1.5"/>'
   ,tent:'<g transform="translate(11 13) scale(.78)"><path d="M50 24L18 74h64z" fill="#2a9d4a" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M50 24L38 74h24z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 40L44 74h12z" fill="#5a3a1a"/><path d="M50 26V12" stroke="#1b2340" stroke-width="3" stroke-linecap="round"/><path d="M51 12l15 5-15 5z" fill="#ff8a3d" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M14 76h72" stroke="#1b2340" stroke-width="3" stroke-linecap="round"/></g>'
   ,dragonegg:'<g transform="translate(9 11) scale(.82)"><path d="M24 66q-6-2-8 4q6 10 34 10t34-10q-2-6-8-4" fill="#c98a3c" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 18q22 14 22 36q0 20-22 20t-22-20q0-22 22-36z" fill="#2a9d8f" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M40 34l5-4 5 4-5 6zM54 42l5-4 5 4-5 6zM36 52l5-4 5 4-5 6zM52 60l5-4 5 4-5 6z" fill="#8ac926" stroke="#1b2340" stroke-width="1.5" stroke-linejoin="round"/><path d="M50 18l-3 9 7 5-4 8" fill="none" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 46q2-10 7-15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>'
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
   {id:'ev1',n:'Kilat Pertama',why:'Ikut event pertama',ic:'bolt',bg:'#e7d4ff',t:function(s){return s.evN>=1}},
   {id:'ev5',n:'Pemburu Event',why:'Ikut 5 event',ic:'target',bg:'#ffe0ea',t:function(s){return s.evN>=5}},
   {id:'ev15',n:'Medali Event',why:'Ikut 15 event',ic:'medal',bg:'#cfe9ff',t:function(s){return s.evN>=15}},
   {id:'cu',n:'Perisai Juara',why:'Semua benar di satu event (minimal 5 soal)',ic:'shield',bg:'#fff1a8',t:function(s){return s.evPerfect}},
   {id:'wk3',n:'Tiga Tantangan',why:'Selesaikan 3 tantangan mingguan',ic:'trophy',bg:'#c8f7b0',t:function(s){return s.wkN>=3}},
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
  function earnedList(){var s=stats();return STK.filter(function(x){return x.t(s)}).concat(H.extra)}

  // ---------- weekly challenge: a new goal and a new sticker every Monday, all from normal practice ----------
  var DAY=864e5,W0=new Date(2026,0,5).getTime(); // a Monday
  function monday(t){var d=new Date(t||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
  function wkOf(t){return Math.round((monday(t).getTime()-W0)/(7*DAY))}
  // weekly lists: an entry with mg:<week number> is new in that week and shown then; afterwards it joins the normal rotation
  function forWk(L,wk){for(var i=0;i<L.length;i++)if(L[i].mg===wk)return L[i];var a=L.filter(function(x){return !(x.mg>wk)}),N=a.length;return a[((wk%N)+N)%N]}
  var THEMES=[{n:'Bulan Sabit',ic:'moon',bg:'#1b2a6b'},{n:'Kapal Layar',ic:'ship',bg:'#cfe9ff'},{n:'Paus Biru',ic:'whale',bg:'#bdf0ff'},{n:'Jamur Ajaib',ic:'mushroom',bg:'#fff1a8'},
    {n:'Layang-layang',ic:'kite',bg:'#d9f4ff'},{n:'Kaktus Ceria',ic:'cactus',bg:'#ffeccc'},{n:'Balon Merah',ic:'balloon',bg:'#e7d4ff'},{n:'Penyu Laut',ic:'turtle',bg:'#c9f0e4'},
    {n:'Planet Cincin',ic:'planet',bg:'#1b2a6b'},{n:'Kupu-kupu',ic:'butterfly',bg:'#fff1a8'},{n:'Kembang Api',ic:'firework',bg:'#1b2a6b'},{n:'Bunga Mekar',ic:'flower',bg:'#c8f7b0'},
    {n:'Telur Naga',ic:'dragonegg',bg:'#ffd6b8',mg:51}];
  // t = difficulty (0..2): goes up by one after every 3 weekly stickers, so the challenge keeps growing
  var CH=[
   {g:function(t){return 40+15*t},d:function(g){return 'Kumpulkan '+g+' koin minggu ini'},p:function(w){return w.coins}},
   {g:function(t){return 3+t},d:function(g){return 'Latihan di '+g+' hari berbeda minggu ini'},p:function(w){return w.days}},
   {g:function(t){return 2+t},d:function(g){return 'Selesaikan '+g+' latihan minggu ini'},p:function(w){return w.n}},
   {g:function(t){return 1+t},d:function(g){return 'Dapat nilai 80 ke atas di '+g+' latihan minggu ini'},p:function(w){return w.hi}},
   {g:function(t){return 2+t},d:function(g){return 'Ikut '+g+' event minggu ini'},p:function(w){return w.ev}},
   {g:function(t){return 2*(1+t)},d:function(g){return 'Selesaikan '+(g/2)+' latihan di Pulau Angka dan '+(g/2)+' di Pulau Kata minggu ini'},p:function(w,g){return Math.min(w.nm,g/2)+Math.min(w.ne,g/2)}}
  ];
  var MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  function weekly(){
    var s=stats(),wk=wkOf(Date.now()),t0=monday().getTime(),t1=t0+7*DAY,i;
    var tier=Math.min(2,Math.floor(H.extra.filter(function(x){return x.wk!=null&&x.wk<wk}).length/3));
    var inW=function(a){return a.at>=t0&&a.at<t1&&!a.syn},w={coins:0,n:0,hi:0,nm:0,ne:0,days:0,ev:0};
    s.m.filter(inW).forEach(function(a){w.nm++});s.e.filter(inW).forEach(function(a){w.ne++});
    s.m.concat(s.e).filter(inW).forEach(function(a){w.coins+=okN(a);w.n++;if(pct(a)>=80)w.hi++});
    for(var k in H.ev)if(H.ev[k].at>=t0&&H.ev[k].at<t1){w.ev++;w.coins+=H.ev[k].coins||0}
    for(i=0;i<7;i++)if(s.set[dkey(t0+i*DAY+12*36e5)])w.days++;
    var c=CH[((wk%CH.length)+CH.length)%CH.length],th=forWk(THEMES,wk),g=c.g(tier),p=Math.min(g,c.p(w,g)),d0=new Date(t0),d1=new Date(t1-DAY);
    return {wk:wk,tier:tier,goal:g,prog:p,done:p>=g,desc:c.d(g),daysLeft:Math.ceil((t1-Date.now())/DAY),
      st:{id:'w'+wk,wk:wk,n:th.n,why:'Tantangan '+d0.getDate()+' '+MON[d0.getMonth()]+' – '+d1.getDate()+' '+MON[d1.getMonth()]+': '+c.d(g),ic:th.ic,bg:th.bg}};
  }
  function hasExtra(id){return H.extra.some(function(x){return x.id===id})}

  // ---------- events on certain days (optional, extra coins), questions from topics the child still needs to catch up on ----------
  var SPECIAL={'1-1':['Event Tahun Baru','firework','#1b2a6b'],'1-10':['Event Hari Sejuta Pohon','sprout','#c8f7b0'],'4-21':['Event Hari Kartini','flower','#ffe0ea'],'5-2':['Event Hari Pendidikan','pencil','#fff1a8'],
    '7-23':['Event Hari Anak','balloon','#cfe9ff'],'8-17':['Event Hari Merdeka','flag','#ffe3e3'],'10-28':['Event Sumpah Pemuda','star','#e7d4ff'],
    '11-10':['Event Hari Pahlawan','shield','#ffeccc'],'12-22':['Event Hari Ibu','heart','#ffe0ea']};
  function event(d){d=d?new Date(d):new Date();var k=(d.getMonth()+1)+'-'+d.getDate(),sp=SPECIAL[k],dw=d.getDay();
    if(sp)return {name:sp[0],n:6,pts:10,need:5,desc:'Event spesial! 6 soal dari materi yang masih perlu dikejar. Setiap jawaban benar 10 koin.',
      st:{id:'sp'+d.getFullYear()+'-'+k,n:sp[0].replace('Event ','')+' '+d.getFullYear(),why:'Benar minimal 5 dari 6 soal di '+sp[0]+' '+d.getFullYear(),ic:sp[1],bg:sp[2]}};
    if(dw===6||dw===0)return {name:'Kejar Monster Kuat',n:5,pts:6,desc:'Event akhir pekan: 5 soal dari monster yang masih kuat. Setiap jawaban benar 6 koin.'};
    if(dw===3)return {name:'Rabu Kilat',n:3,pts:5,desc:'3 soal kilat dari materi yang belum dikuasai. Setiap jawaban benar 5 koin.'};
    return null}
  var HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  function nextEvent(){for(var i=1;i<9;i++){var d=new Date();d.setDate(d.getDate()+i);var e=event(d);if(e)return {e:e,when:i===1?'besok':'hari '+HARI[d.getDay()]}}return null}
  function evKey(subj){return dkey(Date.now())+'|'+subj}
  function eventFor(subj){var E=event();return E?{E:E,done:H.ev[evKey(subj)]||null}:null}
  function eventDone(subj,c,n){var E=event();if(!E)return {c:c,n:n,coins:0};var k=evKey(subj);if(H.ev[k])return H.ev[k];
    var r={c:c,n:n,at:Date.now(),name:E.name,coins:c*E.pts};H.bonus+=r.coins;H.ev[k]=r;
    if(E.st&&c>=E.need&&!hasExtra(E.st.id)){var x={at:Date.now()};for(var q in E.st)x[q]=E.st[q];H.extra.push(x)}
    var kk=Object.keys(H.ev);if(kk.length>400)delete H.ev[kk[0]];save();return r}
  function eventBanner(subj){var x=eventFor(subj);if(!x)return '';addCss();var E=x.E,d=x.done;
    return '<div class="hd-evb'+(d?' done':'')+'"><div class="hd-evt">⚡ '+esc(E.name)+'</div><div>'+(d?'Sudah ikut hari ini: '+d.c+' dari '+d.n+' benar, +'+d.coins+' koin. Sampai jumpa di event berikutnya!':
      esc(E.desc)+(E.st?' Benar '+E.need+' dari '+E.n+' dapat stiker spesial!':'')+' Boleh dilewati.')+'</div>'+(d?'':'<button class="hd-btn hd-ok" id="hd-evgo">Main event ('+E.n+' soal)</button>')+'</div>'}
  function eventResultHTML(r,E,pipo,coin){var sp=E.st;
    return '<div class="card pop" style="text-align:center">'+pipo+'<h2>'+esc(E.name)+' selesai!</h2><div class="big">'+r.c+'/'+r.n+'</div>'+
      '<div class="coins" style="justify-content:center;margin:4px 0">'+(coin||'')+' +'+r.coins+' koin</div>'+
      (sp?'<p style="font-weight:700">'+(r.c>=E.need?'Stiker spesial '+esc(sp.n)+' masuk ke album!':'Stiker spesial butuh '+E.need+' jawaban benar. Coba lagi di event berikutnya, ya!')+'</p>':'')+
      '<p class="muted">Soal event dipilih dari materi yang masih perlu dikejar. Event tidak mengubah nomor latihanmu.</p>'+
      '<div class="row"><button class="btn" id="hd-home">Ke peta pulau</button></div></div>'}
  // marks newly earned stickers with today's date; returns the ones not celebrated yet
  function fresh(){var wk=weekly(),ch=false;if(wk.done&&!hasExtra(wk.st.id)){var x={at:Date.now()};for(var q in wk.st)x[q]=wk.st[q];H.extra.push(x);ch=true}
    var s=stats(),now=[];STK.forEach(function(x){if(x.t(s)){if(!H.got[x.id]){H.got[x.id]=Date.now();ch=true}if(H.seen.indexOf(x.id)<0)now.push(x)}});
    H.extra.forEach(function(x){if(H.seen.indexOf(x.id)<0)now.push(x)});if(ch)save();return now}

  // ---------- Pipo outfits (Toko Pipo) ----------
  var SHOP=[
   {id:'pita',hide:1,slot:'hat',n:'Bunga Rambut',p:30,svg:'<g transform="translate(52 16)"><circle r="5" cx="-6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cx="6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cy="-6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="5" cy="6" fill="#ff6f8a" stroke="#1b2340" stroke-width="1.8"/><circle r="4" fill="#ffd84d" stroke="#1b2340" stroke-width="1.8"/></g>'},
   {id:'pesta',slot:'hat',n:'Topi Pesta',p:40,svg:'<path d="M28 21L40 2l12 19z" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 13l13 0M30 18h20" stroke="#ffd84d" stroke-width="3"/><circle cx="40" cy="3" r="3.5" fill="#ff595e" stroke="#1b2340" stroke-width="2"/>'},
   {id:'sihir',slot:'hat',n:'Topi Penyihir',p:100,svg:'<ellipse cx="40" cy="20" rx="24" ry="5" fill="#6a3fc4" stroke="#1b2340" stroke-width="2.5"/><path d="M27 19q8-14 10-18q8 0 16 18z" fill="#7e4fe0" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 9l1.5 3 3 .4-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.4z" fill="#ffd84d"/>'},
   {id:'mahkota',slot:'hat',n:'Mahkota Juara',p:150,req:'s7',svg:'<path d="M26 22V8l7 6 7-10 7 10 7-6v14z" fill="#ffd84d" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="16" r="2.6" fill="#ef476f"/><circle cx="31" cy="18" r="2" fill="#4d96ff"/><circle cx="49" cy="18" r="2" fill="#06d6a0"/>'},
   {id:'hitam',slot:'face',n:'Kacamata Keren',p:60,svg:'<rect x="19" y="32" width="18" height="12" rx="5" fill="#1b2340"/><rect x="43" y="32" width="18" height="12" rx="5" fill="#1b2340"/><path d="M37 36h6" stroke="#1b2340" stroke-width="3"/><path d="M22 35l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M46 35l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>'},
   {id:'bintang',slot:'face',n:'Kacamata Bintang',p:80,svg:'<g fill="#ffb703" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"><path d="M29 29l3 6 6 .8-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6-4.5-4.2 6-.8z"/><path d="M51 29l3 6 6 .8-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6-4.5-4.2 6-.8z"/></g><path d="M37 38h6" stroke="#1b2340" stroke-width="2.5"/>'},
   {id:'syal',slot:'neck',n:'Syal Pahlawan',p:50,svg:'<path d="M14 58q26 12 52 0l2 7q-28 12-56 0z" fill="#ef476f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 64l4 12h-8z" fill="#ef476f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 62l3 3M32 65l2 3M44 65l2 3" stroke="#fff" stroke-width="2"/>'},
   {id:'jubah',slot:'back',n:'Jubah Pahlawan',p:120,svg:'<path d="M18 36q-14 22-8 38h60q6-16-8-38z" fill="#e63946" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'},
   {id:'sayap',slot:'back',n:'Sayap Awan',p:200,req:'p100',svg:'<path d="M14 42q-16-10-12 6q-6 6 4 10q2 6 10 2z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M66 42q16-10 12 6q6 6-4 10q-2 6-10 2z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'},
   {id:'biru',slot:'color',n:'Pipo Air',p:80,c:['#5ab0ff','#2f7fd6','#d6ecff']},
   {id:'hijau',slot:'color',n:'Pipo Daun',p:80,c:['#6fd36a','#3c9a37','#dcf7d0']},
   {id:'ungu',slot:'color',n:'Pipo Bayangan',p:80,c:['#b28cff','#7d55d9','#efe5ff']},
   {id:'pink',hide:1,slot:'color',n:'Pipo Pink',p:80,c:['#ff8fc0','#d9568f','#ffe3f0']},
   {id:'emas',slot:'color',n:'Pipo Petir Emas',p:300,req:'s14',c:['#ffd23f','#d4a00b','#fff4c2']}
   ,{id:'jubahb',slot:'back',n:'Jubah Bintang',p:250,req:'wk3',svg:'<path d="M18 36q-14 22-8 38h60q6-16-8-38z" fill="#3a2a8c" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 62l1.5 3 3 .4-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.4zM66 58l1.5 3 3 .4-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.4z" fill="#ffd84d"/>'}
   ,{id:'perisai',slot:'neck',n:'Medali Event',p:180,req:'ev5',svg:'<path d="M32 56l8 10 8-10" fill="none" stroke="#4d96ff" stroke-width="4"/><circle cx="40" cy="68" r="6" fill="#ffd84d" stroke="#1b2340" stroke-width="2"/><path d="M40 64.5l1 2 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#ffb703"/>'}
   // limited edition: 3 of these are on sale each week (they come back in later weeks)
   ,{id:'kelinci',hide:1,slot:'hat',lim:1,n:'Telinga Kelinci',p:70,svg:'<path d="M30 20q-6-16 0-18q6 2 4 18z" fill="#fff" stroke="#1b2340" stroke-width="2.5"/><path d="M50 20q-2-16 4-18q6 2 0 18z" fill="#fff" stroke="#1b2340" stroke-width="2.5"/><path d="M31 17q-3-10 0-12M52 17q1-10 3-12" stroke="#ff9ec4" stroke-width="2.5" fill="none" stroke-linecap="round"/>'}
   ,{id:'kucing',hide:1,slot:'hat',lim:1,n:'Bando Kucing',p:70,svg:'<path d="M18 26l4-16 12 10z" fill="#1b2340"/><path d="M62 26l-4-16-12 10z" fill="#1b2340"/><path d="M22 22l2-7 6 5zM58 22l-2-7-6 5z" fill="#ff9ec4"/>'}
   ,{id:'koki',slot:'hat',lim:1,n:'Topi Koki',p:90,svg:'<rect x="28" y="12" width="24" height="9" rx="2" fill="#fff" stroke="#1b2340" stroke-width="2.5"/><path d="M28 14q-8-2-6-8q4-6 10-2q2-6 8-4q6-2 8 4q6-4 10 2q2 6-6 8z" fill="#fff" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'}
   ,{id:'baret',slot:'hat',lim:1,n:'Baret Pelukis',p:80,svg:'<path d="M22 20q2-12 20-12q18 0 16 10q-12 6-36 2z" fill="#e63946" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 8q0-4 3-5" stroke="#1b2340" stroke-width="2.5" fill="none"/>'}
   ,{id:'headset',slot:'hat',lim:1,n:'Headphone',p:110,svg:'<path d="M14 40q0-30 26-30t26 30" fill="none" stroke="#1b2340" stroke-width="4"/><rect x="8" y="36" width="10" height="16" rx="4" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5"/><rect x="62" y="36" width="10" height="16" rx="4" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5"/>'}
   ,{id:'bandohati',hide:1,slot:'hat',lim:1,n:'Bando Hati',p:60,svg:'<path d="M18 24q22-14 44 0" fill="none" stroke="#ef476f" stroke-width="3.5"/><path d="M40 16q-6-8-11-4t3 10l8 6 8-6q8-6 3-10t-11 4z" fill="#ef476f" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'bulat',slot:'face',lim:1,n:'Kacamata Bulat',p:60,svg:'<circle cx="29" cy="39" r="9" fill="rgba(200,230,255,.35)" stroke="#8a5a2b" stroke-width="3"/><circle cx="51" cy="39" r="9" fill="rgba(200,230,255,.35)" stroke="#8a5a2b" stroke-width="3"/><path d="M38 38h4" stroke="#8a5a2b" stroke-width="3"/>'}
   ,{id:'topeng',slot:'face',lim:1,n:'Topeng Pahlawan',p:90,svg:'<path d="M16 36q24-10 48 0q0 12-10 12q-6 0-8-6h-12q-2 6-8 6q-10 0-10-12z" fill="#9b5de5" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="30" cy="39" rx="4.5" ry="3.5" fill="#fff"/><ellipse cx="50" cy="39" rx="4.5" ry="3.5" fill="#fff"/><circle cx="30" cy="39" r="2.2" fill="#1b2340"/><circle cx="50" cy="39" r="2.2" fill="#1b2340"/>'}
   ,{id:'dasi',slot:'neck',lim:1,n:'Dasi Kupu-kupu',p:50,svg:'<path d="M40 64l-10-6v12zM40 64l10-6v12z" fill="#e63946" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="64" r="3" fill="#b5172a" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'kalung',hide:1,slot:'neck',lim:1,n:'Kalung Bunga',p:80,svg:'<g stroke="#1b2340" stroke-width="1.6"><circle cx="20" cy="58" r="4" fill="#ff6fb5"/><circle cx="27" cy="63" r="4" fill="#ffd84d"/><circle cx="35" cy="66" r="4" fill="#ff8a3d"/><circle cx="45" cy="66" r="4" fill="#ff6fb5"/><circle cx="53" cy="63" r="4" fill="#ffd84d"/><circle cx="60" cy="58" r="4" fill="#ff8a3d"/></g>'}
   ,{id:'ransel',slot:'back',lim:1,n:'Ransel Petualang',p:100,svg:'<rect x="56" y="36" width="18" height="28" rx="6" fill="#8ac926" stroke="#1b2340" stroke-width="2.5"/><rect x="60" y="46" width="14" height="9" rx="3" fill="#5ea51e" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'balon',slot:'back',lim:1,n:'Balon Terbang',p:90,svg:'<path d="M68 54Q72 30 70 14" stroke="#1b2340" stroke-width="1.5" fill="none"/><ellipse cx="70" cy="10" rx="8" ry="9.5" fill="#ff595e" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'mint',slot:'color',lim:1,n:'Pipo Es',p:120,c:['#5fe0c2','#2ba98d','#dcfaf2']}
   ,{id:'merah',slot:'color',lim:1,n:'Pipo Api',p:120,c:['#ff6b6b','#c93c3c','#ffe0e0']}
   ,{id:'cokelat',slot:'color',lim:1,n:'Pipo Batu',p:120,c:['#c98a5a','#8a5a2b','#f3dcc4']}
   // adventure set (Dec 23 2026): explorer, knight, ninja, dragon, robot, pilot; all original shapes
   ,{id:'topipet',slot:'hat',n:'Topi Petualang',p:60,svg:'<ellipse cx="40" cy="19" rx="27" ry="5" fill="#b07a3a" stroke="#1b2340" stroke-width="2.5"/><path d="M28 19q0-15 12-15t12 15z" fill="#c98a4a" stroke="#1b2340" stroke-width="2.5"/><path d="M28.5 15h23" stroke="#5a3a1a" stroke-width="3"/>'}
   ,{id:'topibola',slot:'hat',n:'Topi Bisbol Biru',p:50,svg:'<path d="M23 21q1-17 17-17t17 17z" fill="#3d6ff0" stroke="#1b2340" stroke-width="2.5"/><path d="M55 20q12-1 17 4q-9 3-18 0z" fill="#2a4fc0" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><circle cx="40" cy="5" r="2.5" fill="#fff" stroke="#1b2340" stroke-width="1.5"/><path d="M40 6v14" stroke="#2a4fc0" stroke-width="1.5"/>'}
   ,{id:'helm',slot:'hat',n:'Helm Ksatria',p:140,req:'boss',svg:'<path d="M15 31q0-27 25-27t25 27z" fill="#c9d1e0" stroke="#1b2340" stroke-width="2.5"/><path d="M15 31h50" stroke="#1b2340" stroke-width="2.5"/><path d="M40 5v26" stroke="#8a93a8" stroke-width="3"/><path d="M40 6q-2-6 4-6q8 0 10 8q-8-4-14-2z" fill="#e63946" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/>'}
   ,{id:'kacapilot',slot:'face',n:'Kacamata Pilot',p:70,svg:'<path d="M11 39h58" stroke="#5a3a1a" stroke-width="4"/><circle cx="29" cy="39" r="9" fill="rgba(120,200,255,.55)" stroke="#8a5a2b" stroke-width="3.5"/><circle cx="51" cy="39" r="9" fill="rgba(120,200,255,.55)" stroke="#8a5a2b" stroke-width="3.5"/><path d="M25 35l4-2M47 35l4-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'}
   ,{id:'pedang',slot:'back',n:'Pedang dan Perisai',p:130,svg:'<path d="M14 64L2 20" stroke="#1b2340" stroke-width="6" stroke-linecap="round"/><path d="M14 64L2 20" stroke="#dfe6f2" stroke-width="3" stroke-linecap="round"/><path d="M8 58l12-4" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="52" r="12" fill="#3d6ff0" stroke="#1b2340" stroke-width="2.5"/><path d="M68 45l2 4.5 5 .6-3.7 3.4 1 5-4.3-2.5-4.3 2.5 1-5-3.7-3.4 5-.6z" fill="#ffd84d"/>'}
   ,{id:'jetpack',slot:'back',n:'Jetpack Roket',p:180,req:'s5',svg:'<rect x="4" y="36" width="12" height="26" rx="5" fill="#8a93a8" stroke="#1b2340" stroke-width="2.5"/><rect x="64" y="36" width="12" height="26" rx="5" fill="#8a93a8" stroke="#1b2340" stroke-width="2.5"/><path d="M6 62l4 12 4-12M66 62l4 12 4-12" fill="#ff8a3d" stroke="#e63946" stroke-width="1.5" stroke-linejoin="round"/><path d="M6 42h8M66 42h8" stroke="#e63946" stroke-width="3"/>'}
   ,{id:'ninja',slot:'hat',lim:1,n:'Ikat Kepala Ninja',p:60,svg:'<path d="M12 30q28-12 56 0v7q-28-12-56 0z" fill="#e63946" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M66 32l10-6-2 8 8 2-12 2" fill="#e63946" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><circle cx="40" cy="27" r="3" fill="#dfe6f2" stroke="#1b2340" stroke-width="1.5"/>'}
   ,{id:'antena',slot:'hat',lim:1,n:'Antena Robot',p:70,svg:'<path d="M20 24q20-12 40 0" fill="none" stroke="#8a93a8" stroke-width="5"/><path d="M28 18L22 4M52 18l6-14" stroke="#1b2340" stroke-width="2.5"/><circle cx="22" cy="4" r="3.5" fill="#06d6a0" stroke="#1b2340" stroke-width="1.8"/><circle cx="58" cy="4" r="3.5" fill="#ff595e" stroke="#1b2340" stroke-width="1.8"/>'}
   ,{id:'tanduk',slot:'hat',lim:1,n:'Tanduk Naga',p:80,svg:'<path d="M24 24q-10-8-8-22q8 10 16 16z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M56 24q10-8 8-22q-8 10-16 16z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/>'}
   ,{id:'sayapnaga',slot:'back',lim:1,n:'Sayap Naga',p:150,svg:'<path d="M14 44Q0 30 2 14q6 8 10 6q2 8 8 8q0 8 6 10z" fill="#2a9d4a" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M66 44Q80 30 78 14q-6 8-10 6q-2 8-8 8q0 8-6 10z" fill="#2a9d4a" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/>'}
   ,{id:'jaring',slot:'back',lim:1,n:'Jaring Penangkap Monster',p:90,svg:'<path d="M70 70L64 22" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><ellipse cx="64" cy="14" rx="10" ry="9" fill="rgba(255,255,255,.5)" stroke="#1b2340" stroke-width="2.2"/><path d="M56 10l16 8M56 18l16-8M64 5v18" stroke="#1b2340" stroke-width="1"/>'}
   ,{id:'masker',slot:'face',lim:1,n:'Masker Ninja',p:70,svg:'<path d="M14 45q26 6 52 0q0 14-26 16q-26-2-26-16z" fill="#2b2f45" stroke="#1b2340" stroke-width="2.2"/>'}
   ,{id:'syalpetir',slot:'neck',lim:1,n:'Syal Petir',p:60,svg:'<path d="M14 58q26 12 52 0l2 7q-28 12-56 0z" fill="#ffd23f" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 63l5-3-1 4 5-3M44 66l5-3-1 4 5-3" stroke="#1b2340" stroke-width="1.8" fill="none"/>'}
   ,{id:'tamengdada',slot:'neck',lim:1,n:'Lencana Pahlawan',p:80,svg:'<path d="M40 58l8 3v6q0 6-8 9q-8-3-8-9v-6z" fill="#3d6ff0" stroke="#1b2340" stroke-width="2"/><path d="M40 61l1.5 3 3 .4-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.4z" fill="#ffd84d"/>'}
   ,{id:'robot',slot:'color',lim:1,n:'Pipo Robot',p:130,c:['#aab4c8','#6b7690','#e6ebf4']}
   // Dec 26 2026
   ,{id:'astronot',slot:'hat',lim:1,mg:51,n:'Helm Astronot',p:120,svg:'<circle cx="40" cy="38" r="34" fill="rgba(170,220,255,.12)" stroke="#1b2340" stroke-width="5"/><circle cx="40" cy="38" r="34" fill="none" stroke="#e6ebf4" stroke-width="2.5"/><path d="M13 30q4-13 15-18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="1" y="32" width="7" height="13" rx="3" fill="#ff8a3d" stroke="#1b2340" stroke-width="2"/><rect x="72" y="32" width="7" height="13" rx="3" fill="#ff8a3d" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'duridino',slot:'back',lim:1,mg:51,n:'Duri Dinosaurus',p:100,svg:'<path d="M12 44L2 37L14 35zM14 35L6 24L19 27zM19 27L15 13L26 21zM26 21L27 5L35 17zM45 17L53 5L54 21zM54 21L65 13L61 27zM61 27L74 24L66 35zM66 35L78 37L68 44z" fill="#2a9d4a" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/>'}
   // Jan 2 2027: two new slots, hand (dipegang) and pet (teman kecil), plus more adventure gear; all original shapes
   ,{id:'obor',nw:1,slot:'hand',n:'Obor Petualang',p:40,svg:'<path d="M9 66L7 42" stroke="#1b2340" stroke-width="6.5" stroke-linecap="round"/><path d="M9 66L7 42" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><path d="M7 20q8 9 7 16q-1 7-7 7t-7-7q0-5 3-8q1 3 3 4q-2-6 1-12z" fill="#ff7b2c" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M7 32q4 4 3 7q-1 3-3 3t-3-3q0-3 3-7z" fill="#ffd84d"/>'}
   ,{id:'kompas',nw:1,slot:'hand',n:'Kompas Ajaib',p:50,svg:'<circle cx="10" cy="48" r="9.5" fill="#ffd84d" stroke="#1b2340" stroke-width="2.2"/><circle cx="10" cy="48" r="6.5" fill="#fff"/><path d="M10 42l2.2 6h-4.4z" fill="#e63946"/><path d="M10 54l2.2-6h-4.4z" fill="#3d6ff0"/><circle cx="10" cy="36.5" r="2.5" fill="none" stroke="#1b2340" stroke-width="2"/>'}
   ,{id:'bumerang',nw:1,slot:'hand',n:'Bumerang Angin',p:70,svg:'<path d="M2 30q16-2 16 14l-3 14q-2 3-5 1l1-14q0-7-9-8q-3-4 0-7z" fill="#06b6a0" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 33.5q9 0 10 9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'}
   ,{id:'palu',nw:1,slot:'hand',n:'Palu Batu',p:80,svg:'<path d="M10 66L9 36" stroke="#1b2340" stroke-width="6" stroke-linecap="round"/><path d="M10 66L9 36" stroke="#a0642d" stroke-width="3.2" stroke-linecap="round"/><rect x="1" y="24" width="17" height="14" rx="3" fill="#aab4c8" stroke="#1b2340" stroke-width="2.2"/><path d="M5 28l4 3-2 4M13 27l-1 4" stroke="#6b7690" stroke-width="1.6" fill="none"/>'}
   ,{id:'tongkat',nw:1,slot:'hand',n:'Tongkat Petir',p:100,svg:'<path d="M10 70L8 32" stroke="#1b2340" stroke-width="5.5" stroke-linecap="round"/><path d="M10 70L8 32" stroke="#7e4fe0" stroke-width="2.8" stroke-linecap="round"/><path d="M10 12L1 27h6l-2 11L15 23H9z" fill="#ffd23f" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/>'}
   ,{id:'tamengapi',nw:1,slot:'hand',n:'Tameng Api',p:120,svg:'<path d="M11 34l10 4v10q0 11-10 16Q1 59 1 48V38z" fill="#e63946" stroke="#1b2340" stroke-width="2.3" stroke-linejoin="round"/><path d="M11 40q5 5 5 10q0 6-5 6t-5-6q0-3 2-5q1 2 2 2q-1-4 1-7z" fill="#ffd84d" stroke="#b5400f" stroke-width="1.2"/>'}
   ,{id:'monsterair',nw:1,slot:'pet',n:'Monster Tetes Air',p:110,svg:'<path d="M67 48q11 12 11 20q0 9-11 9t-11-9q0-8 11-20z" fill="#4db5ff" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><circle cx="63" cy="67" r="1.9" fill="#1b2340"/><circle cx="71" cy="67" r="1.9" fill="#1b2340"/><path d="M64 71q3 3 6 0" stroke="#1b2340" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M62 60q1-3 3-5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'}
   ,{id:'batukecil',nw:1,slot:'pet',n:'Golem Batu Kecil',p:110,svg:'<path d="M57 61l5-7h10l6 7v11l-4 5H60l-4-5z" fill="#a9a29a" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M62 54l3-4 3 4" fill="#5bc236" stroke="#1b2340" stroke-width="1.6" stroke-linejoin="round"/><rect x="61" y="63" width="4" height="4" rx="1" fill="#ffd84d" stroke="#1b2340" stroke-width="1.2"/><rect x="70" y="63" width="4" height="4" rx="1" fill="#ffd84d" stroke="#1b2340" stroke-width="1.2"/><path d="M64 72h7" stroke="#1b2340" stroke-width="1.8" stroke-linecap="round"/>'}
   ,{id:'kelelawar',nw:1,slot:'pet',n:'Kelelawar Gua',p:120,svg:'<path d="M62 14q-6-8-12-4q4 2 3 8q5-2 9 2zM72 14q4-9 8-8q-2 5 0 11q-4 0-8 3z" fill="#7d55d9" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M62 9l1-5 3 3h3l3-3 1 5z" fill="#7d55d9" stroke="#1b2340" stroke-width="1.6" stroke-linejoin="round"/><circle cx="67" cy="14" r="7" fill="#9b78ee" stroke="#1b2340" stroke-width="2"/><circle cx="64.5" cy="13" r="1.6" fill="#1b2340"/><circle cx="69.5" cy="13" r="1.6" fill="#1b2340"/><path d="M65 17l1 2 1-2 1 2 1-2" fill="#fff" stroke="#1b2340" stroke-width=".8"/>'}
   ,{id:'robotmini',nw:1,slot:'pet',n:'Robot Mini',p:130,svg:'<path d="M67 54v-5" stroke="#1b2340" stroke-width="2"/><circle cx="67" cy="48" r="2.2" fill="#ff595e" stroke="#1b2340" stroke-width="1.3"/><rect x="57" y="54" width="20" height="13" rx="4" fill="#dfe6f2" stroke="#1b2340" stroke-width="2.2"/><rect x="60" y="57" width="14" height="7" rx="3" fill="#1b2340"/><circle cx="64" cy="60.5" r="1.7" fill="#5ff0d0"/><circle cx="70" cy="60.5" r="1.7" fill="#5ff0d0"/><rect x="60" y="67" width="14" height="8" rx="2" fill="#4d96ff" stroke="#1b2340" stroke-width="2"/><circle cx="62" cy="77" r="2.3" fill="#1b2340"/><circle cx="72" cy="77" r="2.3" fill="#1b2340"/>'}
   ,{id:'bayinaga',nw:1,slot:'pet',n:'Bayi Naga',p:160,svg:'<path d="M58 66q-8-6-5-13q5 2 9 7zM75 62q3-7 5-8v13z" fill="#ffb703" stroke="#1b2340" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="67" cy="70" rx="9" ry="7.5" fill="#e6463c" stroke="#1b2340" stroke-width="2.2"/><ellipse cx="67" cy="72" rx="5" ry="4" fill="#ffd9a8"/><path d="M61 54l-2-6 5 3M73 54l2-6-5 3" fill="#ffe3a3" stroke="#1b2340" stroke-width="1.6" stroke-linejoin="round"/><circle cx="67" cy="58" r="8" fill="#e6463c" stroke="#1b2340" stroke-width="2.2"/><circle cx="64" cy="57" r="1.8" fill="#1b2340"/><circle cx="70" cy="57" r="1.8" fill="#1b2340"/><path d="M64 61q3 3 6 0" stroke="#1b2340" stroke-width="1.5" fill="none" stroke-linecap="round"/>'}
   ,{id:'tambang',nw:1,slot:'hat',n:'Helm Penjelajah Gua',p:70,svg:'<path d="M17 25q0-21 23-21t23 21z" fill="#ffc928" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 25h54" stroke="#1b2340" stroke-width="5" stroke-linecap="round"/><path d="M14 25h52" stroke="#e0a800" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="15" r="6" fill="#dfe6f2" stroke="#1b2340" stroke-width="2"/><circle cx="40" cy="15" r="3.4" fill="#fff6a8"/>'}
   ,{id:'kaptenlaut',nw:1,slot:'hat',n:'Topi Kapten Laut',p:90,svg:'<path d="M12 24q4-20 28-22q24 2 28 22q-12-7-28-7t-28 7z" fill="#22305e" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 23q12-7 26-7t26 7" stroke="#ffd84d" stroke-width="2.2" fill="none"/><path d="M40 5v9M36.500 7.500h7M35 11q1 4 5 4t5-4" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round"/>'}
   ,{id:'viking',nw:1,slot:'hat',n:'Helm Bertanduk',p:110,svg:'<path d="M19 20Q6 18 6 3q6 8 16 8zM61 20Q74 18 74 3q-6 8-16 8z" fill="#fff3d6" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 26q0-22 23-22t23 22z" fill="#a9b3c6" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><rect x="15" y="21" width="50" height="6.500" rx="2" fill="#c98a3c" stroke="#1b2340" stroke-width="2"/><path d="M40 4v17" stroke="#c98a3c" stroke-width="4"/>'}
   ,{id:'penutupmata',nw:1,slot:'face',n:'Penutup Mata Bajak Laut',p:40,svg:'<path d="M14 30L66 36" stroke="#1b2340" stroke-width="2.800"/><path d="M42 31q9-1 18 2q1 12-9 12q-9-1-9-14z" fill="#1b2340"/>'}
   ,{id:'visor',nw:1,slot:'face',n:'Visor Laser',p:90,svg:'<path d="M12 33h56l-3 12H46l-6-4-6 4H15z" fill="#e63946" stroke="#1b2340" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 37h46" stroke="#ffe27a" stroke-width="3" stroke-linecap="round"/>'}
   ,{id:'taring',nw:1,slot:'neck',n:'Kalung Taring',p:50,svg:'<path d="M15 57q25 14 50 0" stroke="#5a3a1a" stroke-width="2.800" fill="none"/><path d="M27 61h7l-3 8zM46 61h7l-4 8zM36 63h8l-4 11z" fill="#fff6e0" stroke="#1b2340" stroke-width="1.700" stroke-linejoin="round"/>'}
   ,{id:'selam',nw:1,slot:'back',n:'Tabung Selam',p:90,svg:'<g stroke="#1b2340" stroke-width="2.300"><rect x="61" y="30" width="15" height="34" rx="7" fill="#ffc928"/><rect x="65" y="24" width="7" height="7" rx="2" fill="#8a93a8"/></g><path d="M62 42h13M62 52h13" stroke="#1b2340" stroke-width="2"/><path d="M66 26Q50 12 40 20" stroke="#1b2340" stroke-width="3" fill="none"/>'}
   ,{id:'sayappetir',nw:1,slot:'back',n:'Sayap Petir',p:170,svg:'<path d="M14 50L1 42l6-3-6-9 8 1-5-15 15 16zM66 50l13-8-6-3 6-9-8 1 5-15-15 16z" fill="#ffd23f" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/>'}
   ,{id:'lava',nw:1,slot:'color',n:'Pipo Lava',p:100,c:['#e8502a','#8f2412','#ffcf5c']}
   ,{id:'angkasa',nw:1,slot:'color',n:'Pipo Angkasa',p:140,c:['#5a62e0','#353a9e','#bfe8ff']}
   // weekly stock, already drawn: new items appear by themselves every Monday (week 52 = Jan 4 2027, 53 = Jan 11, 54 = Jan 18, 55 = Jan 25)
   ,{id:'gurita',slot:'pet',lim:1,mg:52,n:'Gurita Mini',p:120,svg:'<path d="M58 70q-5 2-4 7M62 72q-2 3-1 6M67 73v5M72 72q2 3 1 6M76 70q4 2 3 7" stroke="#1b2340" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M58 70q-5 2-4 7M62 72q-2 3-1 6M67 73v5M72 72q2 3 1 6M76 70q4 2 3 7" stroke="#ff8a3d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M56 70q-2-18 11-18t11 18q-11 6-22 0z" fill="#ff8a3d" stroke="#1b2340" stroke-width="2.200"/><circle cx="63" cy="63" r="2" fill="#1b2340"/><circle cx="71" cy="63" r="2" fill="#1b2340"/><circle cx="67" cy="68" r="1.500" fill="#1b2340"/>'}
   ,{id:'pedangkristal',slot:'hand',lim:1,mg:52,n:'Pedang Kristal',p:130,svg:'<path d="M8 14l5 7-2 30H6L3 21z" fill="#8fe9ff" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M8 18v31" stroke="#fff" stroke-width="1.800"/><path d="M1 52h15" stroke="#1b2340" stroke-width="6" stroke-linecap="round"/><path d="M1 52h15" stroke="#ffd84d" stroke-width="3" stroke-linecap="round"/><path d="M9 55v10" stroke="#1b2340" stroke-width="5" stroke-linecap="round"/>'}
   ,{id:'helmnaga',slot:'hat',lim:1,mg:52,n:'Helm Naga',p:140,svg:'<path d="M17 18L8 3l15 7zM63 18l9-15-15 7z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M15 29q0-25 25-25t25 25l-9-4-5 5-5-5-6 5-6-5-5 5-5-5z" fill="#2a9d4a" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M36 9l4-7 4 7z" fill="#ffb703" stroke="#1b2340" stroke-width="1.800" stroke-linejoin="round"/><circle cx="31" cy="15" r="3" fill="#ffd84d" stroke="#1b2340" stroke-width="1.500"/><circle cx="49" cy="15" r="3" fill="#ffd84d" stroke="#1b2340" stroke-width="1.500"/>'}
   ,{id:'ufo',slot:'pet',lim:1,mg:53,n:'Piring Terbang Mini',p:140,svg:'<path d="M60 18l-4 12h22l-4-12z" fill="#b8ffcf" opacity=".6"/><path d="M60 12q0-9 7-9t7 9z" fill="#9fe8ff" stroke="#1b2340" stroke-width="1.800"/><circle cx="67" cy="9" r="2.200" fill="#5bc236" stroke="#1b2340" stroke-width="1"/><ellipse cx="67" cy="14" rx="12" ry="4.500" fill="#aab4c8" stroke="#1b2340" stroke-width="2"/><circle cx="60" cy="14.500" r="1.300" fill="#ffd84d"/><circle cx="67" cy="15.500" r="1.300" fill="#ff595e"/><circle cx="74" cy="14.500" r="1.300" fill="#ffd84d"/>'}
   ,{id:'lentera',slot:'hand',lim:1,mg:53,n:'Lentera Malam',p:80,svg:'<circle cx="10" cy="52" r="13" fill="#ffe27a" opacity=".45"/><path d="M5 42q0-7 5-7t5 7" stroke="#1b2340" stroke-width="2.200" fill="none"/><rect x="3" y="42" width="14" height="4" rx="1.500" fill="#8a5a2b" stroke="#1b2340" stroke-width="1.800"/><rect x="4" y="46" width="12" height="13" fill="#fff6a8" stroke="#1b2340" stroke-width="2"/><path d="M10 48q4 5 0 9q-4-4 0-9z" fill="#ff7b2c"/><rect x="3" y="59" width="14" height="4" rx="1.500" fill="#8a5a2b" stroke="#1b2340" stroke-width="1.800"/>'}
   ,{id:'selancar',slot:'back',lim:1,mg:53,n:'Papan Selancar',p:100,svg:'<g transform="rotate(18 64 36)"><ellipse cx="64" cy="36" rx="9" ry="33" fill="#3fc1ff" stroke="#1b2340" stroke-width="2.400"/><path d="M64 4v64" stroke="#fff" stroke-width="2"/><path d="M56 22l16 6M56 30l16 6" stroke="#ff8a3d" stroke-width="3.500"/></g>'}
   ,{id:'dinomini',slot:'pet',lim:1,mg:54,n:'Dino Mini',p:140,svg:'<path d="M60 70q-7 0-8 6q7 2 12-1z" fill="#5bc236" stroke="#1b2340" stroke-width="2"/><path d="M60 77V62q0-12 10-12q9 0 9 7q0 5-6 5v15z" fill="#5bc236" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M61 56l-5-1 3 5-5 1 5 4" fill="#ff8a3d" stroke="#1b2340" stroke-width="1.600" stroke-linejoin="round"/><circle cx="70" cy="55" r="1.900" fill="#1b2340"/><path d="M72 60q3 0 5-1" stroke="#1b2340" stroke-width="1.500" stroke-linecap="round"/><path d="M71 67l4 1" stroke="#1b2340" stroke-width="2.200" stroke-linecap="round"/>'}
   ,{id:'mahkotaes',slot:'hat',lim:1,mg:54,n:'Mahkota Es',p:130,svg:'<path d="M21 24l-3-14 9 5 3-13 7 11 3-12 3 12 7-11 3 13 9-5-3 14z" fill="#a8ecff" stroke="#1b2340" stroke-width="2.400" stroke-linejoin="round"/><path d="M30 8l2 11M40 7v12M50 8l-2 11" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'}
   ,{id:'busur',slot:'hand',lim:1,mg:54,n:'Busur Daun',p:110,svg:'<path d="M14 24Q-6 48 14 72" stroke="#1b2340" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M14 24Q-6 48 14 72" stroke="#3dbb4a" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M14 24v48" stroke="#1b2340" stroke-width="1.200"/><path d="M4 48h18M18 45l5 3-5 3" stroke="#8a5a2b" stroke-width="2" fill="none"/>'}
   ,{id:'hantu',slot:'pet',lim:1,mg:55,n:'Hantu Ceria',p:130,svg:'<path d="M57 76V61q0-11 10-11t10 11v15l-3.500-3-3 3-3.500-3-3.500 3-3-3z" fill="#fff" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><circle cx="63.500" cy="60" r="2" fill="#1b2340"/><circle cx="70.500" cy="60" r="2" fill="#1b2340"/><ellipse cx="67" cy="66" rx="2.500" ry="3" fill="#8a1d2c"/>'}
   ,{id:'sayaprobot',slot:'back',lim:1,mg:55,n:'Sayap Robot',p:170,svg:'<path d="M14 46L2 34V12l8 6v8l6 2z" fill="#aab4c8" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M66 46l12-12V12l-8 6v8l-6 2z" fill="#aab4c8" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M6 20v12M74 20v12" stroke="#5ff0d0" stroke-width="2.500" stroke-linecap="round"/>'}
   ,{id:'kapak',slot:'hand',lim:1,mg:55,n:'Kapak Guntur',p:120,svg:'<path d="M11 70V28" stroke="#1b2340" stroke-width="5.500" stroke-linecap="round"/><path d="M11 70V28" stroke="#a0642d" stroke-width="2.800" stroke-linecap="round"/><path d="M9 30Q3 26 1 24q-2 12 1 22q3-3 7-4zM13 32l5-3v12l-5-2z" fill="#8fb6ff" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/>'}
   // story rewards (cerita.js): never sold, given when a chapter is finished
   ,{id:'teropong',cerita:1,slot:'hand',n:'Teropong Kapten',p:0,svg:'<g transform="rotate(-35 10 46)"><rect x="6" y="48" width="9" height="16" rx="2" fill="#c98a3c" stroke="#1b2340" stroke-width="2.200"/><rect x="4.500" y="32" width="12" height="17" rx="2" fill="#8a5a2b" stroke="#1b2340" stroke-width="2.200"/><rect x="3" y="27" width="15" height="6" rx="2" fill="#ffd84d" stroke="#1b2340" stroke-width="2"/></g>'}
   ,{id:'lumi',cerita:2,slot:'pet',n:'Lumi si Kunang-Monster',p:0,svg:'<circle cx="67" cy="65" r="13" fill="#d9ff7a" opacity=".5"/><path d="M62 54q-3-7-7-7M72 54q3-7 7-7" stroke="#1b2340" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="55" cy="47" r="2.500" fill="#ffe27a" stroke="#1b2340" stroke-width="1.300"/><circle cx="78" cy="47" r="2" fill="#ffe27a" stroke="#1b2340" stroke-width="1.300"/><ellipse cx="67" cy="65" rx="10" ry="11.500" fill="#3dbb8a" stroke="#1b2340" stroke-width="2.200"/><ellipse cx="67" cy="70" rx="6" ry="5" fill="#eaff9a"/><circle cx="63.500" cy="61" r="2.300" fill="#1b2340"/><circle cx="70.500" cy="61" r="2.300" fill="#1b2340"/><path d="M64.500 65.500q2.500 2 5 0" stroke="#1b2340" stroke-width="1.500" fill="none" stroke-linecap="round"/>'}
   ,{id:'jubahnaga',cerita:3,slot:'back',n:'Jubah Sahabat Naga',p:0,svg:'<path d="M16 32Q0 50 2 76l8-5 6 6 8-5h32l8 5 6-6 8 5q2-26-14-44z" fill="#d93a2b" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M8 58q-1 6-1 10M72 58q1 6 1 10" stroke="#ffb703" stroke-width="3" stroke-linecap="round"/><path d="M14 36L6 26l12 2zM66 36l8-10-12 2z" fill="#ffd84d" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/>'}
  ];
  // this week's shelf: up to 6 limited items the child does NOT own yet, so it is never filled with things already bought.
  // Items with mg:<this week> come first (new every Monday); later weeks (mg > week) stay hidden. Buying one brings in the next.
  var SHELF=6;
  function limited(){var wk=wkOf(Date.now()),N=SHOP.length,own=function(x){return H.owned.indexOf(x.id)>=0},ord=function(x){return x.mg===wk?-1:(SHOP.indexOf(x)*7+wk*11)%N};
    return SHOP.filter(function(x){return x.lim&&!x.hide&&!(x.mg>wk)&&!own(x)}).sort(function(a,b){return ord(a)-ord(b)||SHOP.indexOf(a)-SHOP.indexOf(b)}).slice(0,SHELF)}
  function coming(){var wk=wkOf(Date.now());return SHOP.filter(function(x){return x.mg===wk+1&&!x.hide&&H.owned.indexOf(x.id)<0})}
  // story rewards (cerita.js) go straight to the child's collection
  function give(id){if(!item(id)||H.owned.indexOf(id)>=0)return false;H.owned.push(id);save();return true}
  function reqOK(it){if(!it.req)return true;return earnedList().some(function(x){return x.id===it.req})}
  function reqName(it){for(var i=0;i<STK.length;i++)if(STK[i].id===it.req)return STK[i].n;return ''}
  function item(id){for(var i=0;i<SHOP.length;i++)if(SHOP[i].id===id)return SHOP[i]}
  // dress Pipo: takes the Pipo SVG (with or without the <svg> wrapper) and adds the outfit the child wears
  function dress(s,wear){
    wear=wear||H.wear;var c=wear.color&&item(wear.color),out=s;
    if(c&&c.c)out=out.split('#ff9a3d').join(c.c[0]).split('#d9661a').join(c.c[1]).split('#ffd9a8').join(c.c[2]);
    var back=wear.back&&item(wear.back),front='';
    ['neck','face','hat'].forEach(function(k){var it=wear[k]&&item(wear[k]);if(it)front+=it.svg});
    if(back){var mk='fill="rgba(0,0,0,.18)"/>',p=out.indexOf(mk);if(p>=0)out=out.slice(0,p+mk.length)+back.svg+out.slice(p+mk.length);else out=back.svg+out}
    var hd=wear.hand&&item(wear.hand),pt=wear.pet&&item(wear.pet);
    if(hd)front+=hd.svg+'<ellipse cx="11" cy="55" rx="6" ry="5" fill="'+(c&&c.c?c.c[0]:'#ff9a3d')+'" stroke="#1b2340" stroke-width="2.2"/>';
    if(pt)front+=pt.svg;
    if(front){var q=out.lastIndexOf('</svg>');out=q>=0?out.slice(0,q)+front+out.slice(q):out+front}
    return out;
  }
  var PIPO='<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="76" rx="22" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M40 16q-2-9 6-12q2 8-6 12" fill="#3dbb4a" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/>'+
   '<ellipse cx="27" cy="72" rx="8" ry="4.5" fill="#d9661a" stroke="#1b2340" stroke-width="2.5"/><ellipse cx="53" cy="72" rx="8" ry="4.5" fill="#d9661a" stroke="#1b2340" stroke-width="2.5"/>'+
   '<path d="M40 15c19 0 30 14 30 31c0 15-12 25-30 25S10 61 10 46c0-17 11-31 30-31z" fill="#ff9a3d" stroke="#1b2340" stroke-width="3"/><ellipse cx="40" cy="55" rx="16" ry="11" fill="#ffd9a8"/>'+
   '<circle cx="21" cy="49" r="4" fill="#ff6f8a" opacity=".7"/><circle cx="59" cy="49" r="4" fill="#ff6f8a" opacity=".7"/>'+
   '<path d="M24 38q5-7 10 0M46 38q5-7 10 0" stroke="#1b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M32 47q8 10 16 0z" fill="#8a1d2c" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  function buy(id){var it=item(id),s=stats();if(!it||it.hide||it.cerita||H.owned.indexOf(id)>=0||s.balance<it.p||!reqOK(it))return false;if(it.lim&&limited().indexOf(it)<0)return false;H.spent+=it.p;H.owned.push(id);H.wear[it.slot]=id;save();return true}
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
  css+='.hd-evb{background:linear-gradient(135deg,#6a3fc4,#c2338f);color:#fff;border:4px solid #1b2340;border-radius:22px;box-shadow:0 6px 0 #1b2340;padding:12px 14px;margin:0 0 16px;font-weight:700;font-size:16px;line-height:1.4}.hd-evb.done{background:#7b7fa6}.hd-evt{font:800 22px/1.1 "Baloo 2",Nunito,sans-serif;color:#ffd84d;margin-bottom:4px}';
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
    if(quiet)return false;if(H.cerita&&H.cerita.more){setTimeout(function(){toast('📖 Episode baru cerita Pipo terbuka! Baca di halaman utama.')},900);return false}
    var s=stats();if(s.streak>=1){var g=nextStreakGoal(s);setTimeout(function(){toast('🔥 '+s.streak+' hari berturut-turut!'+(g?' Latihan '+(g-s.streak)+' hari lagi untuk stiker baru.':''))},900)}
    return false;
  }
  function mark(){var k=dkey(Date.now());H.days[k]=(H.days[k]||0)+1;
    for(var d in H.days)if(Date.now()-new Date(d.replace(/-/g,'/')).getTime()>400*864e5)delete H.days[d];save()}

  function addExtra(st){if(hasExtra(st.id))return false;var x={at:Date.now()};for(var q in st)x[q]=st[q];H.extra.push(x);save();return true}
  window.HADIAH={state:function(){return H},save:save,addExtra:addExtra,okN:okN,pct:pct,wkOf:wkOf,forWk:forWk,THEMES:THEMES,dkey:dkey,stats:stats,balance:function(){return stats().balance},streak:function(){return stats().streak},dress:dress,PIPO:PIPO,
    SHOP:SHOP,STK:STK,stickerSVG:stickerSVG,earned:earnedList,got:function(){return H.got},owned:function(){return H.owned.slice()},wear:function(){return H.wear},
    buy:buy,give:give,item:item,coming:coming,wearToggle:wearToggle,limited:limited,reqOK:reqOK,reqName:reqName,weekly:weekly,event:event,nextEvent:nextEvent,eventFor:eventFor,eventDone:eventDone,eventBanner:eventBanner,eventResultHTML:eventResultHTML,celebrate:celebrate,mark:mark,show:show,nextStreakGoal:nextStreakGoal,css:addCss};
})();

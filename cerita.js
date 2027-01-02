/* Cerita Pipo: an original picture story on the home page, told in chapters (BAB) of 5 short episodes.
   One finished latihan opens one episode (up to 3 can wait), so the story moves only with normal practice, no extra tasks.
   The child reads, looks for hidden things, and makes choices that come back later. Finishing a chapter gives an accessory and a sticker.
   Saved in HADIAH's state as H.cerita = {i: episodes read, used: latihan already turned into episodes, ch: choices, more: is there a next episode}.
   Weekly updates: append a new chapter to the end of BAB (never change, remove or reorder old ones). All characters and art are original. */
(function(){
  if(!window.HADIAH)return;
  var R=HADIAH,E='#1b2340',SIMPAN=3,KOIN=5;

  // ---------- characters, drawn in an 80x80 box ----------
  var TOKOH={
   pipo:{n:'Pipo',c:'#ff8a3d'},
   nara:{n:'Nara si Burung Hantu',c:'#7d55d9',svg:'<ellipse cx="40" cy="76" rx="20" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M20 24L16 8l14 8zM60 24l4-16-14 8z" fill="#7d55d9" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 12q24 0 24 32q0 30-24 30T16 44q0-32 24-32z" fill="#9b78ee" stroke="#1b2340" stroke-width="3"/><ellipse cx="40" cy="58" rx="14" ry="13" fill="#efe5ff"/><path d="M34 54l3 3 3-3 3 3 3-3M34 62l3 3 3-3 3 3 3-3" stroke="#7d55d9" stroke-width="1.8" fill="none"/><path d="M16 42q-8 12 2 22M64 42q8 12-2 22" fill="#7d55d9" stroke="#1b2340" stroke-width="2.5"/><circle cx="30" cy="34" r="10" fill="#fff" stroke="#c98a3c" stroke-width="3"/><circle cx="50" cy="34" r="10" fill="#fff" stroke="#c98a3c" stroke-width="3"/><circle cx="31" cy="35" r="4" fill="#1b2340"/><circle cx="49" cy="35" r="4" fill="#1b2340"/><path d="M36 43h8l-4 7z" fill="#ffb703" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/>'},
   koko:{n:'Koko si Dino Kecil',c:'#2a9d4a',svg:'<ellipse cx="40" cy="76" rx="22" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M56 62q16 2 20-10q4 18-16 22z" fill="#5bc236" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 30l-9-3 5 9-8 3 8 6-5 7 10 1" fill="#ff8a3d" stroke="#1b2340" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 74V34q0-20 20-20q20 0 20 16q0 11-12 11q8 6 8 18v15z" fill="#6fd34a" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M34 74V58q0-8 9-8t9 8v16z" fill="#e6fbd0"/><circle cx="44" cy="26" r="3.6" fill="#1b2340"/><path d="M50 34q6 1 10-3" stroke="#1b2340" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="59" cy="23" r="1.5" fill="#1b2340"/><path d="M54 52l8 3" stroke="#1b2340" stroke-width="4" stroke-linecap="round"/><path d="M26 20q12-14 30-6" stroke="#3d6ff0" stroke-width="5" fill="none" stroke-linecap="round"/>'},
   capit:{n:'Kapten Capit',c:'#e63946',svg:'<ellipse cx="40" cy="76" rx="26" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M20 62l-8 10M28 66l-5 9M60 62l8 10M52 66l5 9" stroke="#1b2340" stroke-width="4" stroke-linecap="round"/><path d="M14 50Q4 46 6 34M66 50q10-4 8-16" stroke="#1b2340" stroke-width="5" fill="none"/><path d="M8 34Q-4 26 6 14l4 9 6-7q4 12-8 18zM72 34q12-8 2-20l-4 9-6-7q-4 12 8 18z" fill="#e63946" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 36q26 0 26 17q0 17-26 17T14 53q0-17 26-17z" fill="#ff5a5f" stroke="#1b2340" stroke-width="3"/><path d="M32 40v-8M48 40v-8" stroke="#1b2340" stroke-width="3"/><circle cx="32" cy="30" r="5.5" fill="#fff" stroke="#1b2340" stroke-width="2.2"/><circle cx="48" cy="30" r="5.5" fill="#1b2340"/><circle cx="33" cy="31" r="2.3" fill="#1b2340"/><path d="M34 56q6-5 12 0" stroke="#1b2340" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M20 24q2-18 20-16q18-2 20 16q-20-8-40 0z" fill="#22305e" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 14l4 3 4-3" stroke="#ffd84d" stroke-width="2.5" fill="none"/>'},
   lumi:{n:'Lumi',c:'#1f8f68',svg:'<circle cx="40" cy="48" r="34" fill="#d9ff7a" opacity=".45"/><ellipse cx="40" cy="76" rx="18" ry="3.5" fill="rgba(0,0,0,.18)"/><path d="M31 24q-4-14-13-14M49 24q4-14 13-14" stroke="#1b2340" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="17" cy="10" r="4.5" fill="#ffe27a" stroke="#1b2340" stroke-width="2"/><circle cx="63" cy="10" r="4.500" fill="#ffe27a" stroke="#1b2340" stroke-width="2"/><ellipse cx="40" cy="48" rx="22" ry="26" fill="#3dbb8a" stroke="#1b2340" stroke-width="3"/><ellipse cx="40" cy="60" rx="13" ry="11" fill="#eaff9a"/><circle cx="32" cy="40" r="5" fill="#1b2340"/><circle cx="48" cy="40" r="5" fill="#1b2340"/><circle cx="33.500" cy="38" r="1.600" fill="#fff"/><circle cx="49.500" cy="38" r="1.600" fill="#fff"/><path d="M35 50q5 4 10 0" stroke="#1b2340" stroke-width="2.500" fill="none" stroke-linecap="round"/>'},
   naga:{n:'Gora si Naga Tua',c:'#d9661a',svg:'<ellipse cx="40" cy="76" rx="32" ry="3.500" fill="rgba(0,0,0,.18)"/><path d="M14 46Q-4 34 4 14q6 10 14 10q0 10 8 14zM66 46q18-12 10-32q-6 10-14 10q0 10-8 14z" fill="#ffb703" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M12 74q0-34 28-34t28 34z" fill="#e0532f" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M26 74q0-22 14-22t14 22z" fill="#ffd9a8"/><path d="M28 60h24M26 67h28" stroke="#e9a968" stroke-width="2"/><path d="M26 16L18 2l14 8zM54 16l8-14-14 8z" fill="#fff3d6" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M22 24q0-16 18-16t18 16q0 20-18 22q-18-2-18-22z" fill="#f0683c" stroke="#1b2340" stroke-width="3"/><circle cx="32" cy="22" r="3.600" fill="#1b2340"/><circle cx="48" cy="22" r="3.600" fill="#1b2340"/><path d="M26 15l9 3M54 15l-9 3" stroke="#1b2340" stroke-width="2.500" stroke-linecap="round"/><circle cx="36" cy="32" r="1.500" fill="#1b2340"/><circle cx="44" cy="32" r="1.500" fill="#1b2340"/><path d="M32 37q8 6 16 0" stroke="#1b2340" stroke-width="2.500" fill="none" stroke-linecap="round"/>'}
  };
  function strip(s){return s.replace(/^<svg[^>]*>|<\/svg>$/g,'')}
  function tokohSVG(id,o){if(id!=='pipo')return TOKOH[id].svg;
    var w={};for(var k in R.wear())w[k]=R.wear()[k];if(w.pet==='lumi'&&o.indexOf('lumi')>=0)w.pet=null;return strip(R.dress(R.PIPO,w))} // no second Lumi when Lumi is in the scene

  // ---------- places, 360x240 ----------
  function grad(a,b){return '<defs><linearGradient id="crsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="360" height="240" fill="url(#crsky)"/>'}
  function at(x,y,k,s){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>'}
  function awan(x,y,k){return at(x,y,k,'<path d="M0 20q-10-14 6-16q6-14 20-4q16-4 14 12q8 8-4 8z" fill="#fff" opacity=".9"/>')}
  function palem(x,y,k){return at(x,y,k,'<path d="M0 0q-4-40 8-70" stroke="#1b2340" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 0q-4-40 8-70" stroke="#a0703a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8-70q-32-12-46 10q24-8 46-10zM8-70q28-16 48 6q-26-4-48-6zM8-70q-12-26-36-20q22 4 36 20zM8-70q8-26 32-22q-20 6-32 22z" fill="#3dbb4a" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/>')}
  function pohon(x,y,k,c){return at(x,y,k,'<path d="M-9 0q5-40 0-90h20q-5 50 1 90z" fill="#7a5230" stroke="#1b2340" stroke-width="3"/><circle cx="-20" cy="-88" r="26" fill="'+c+'" stroke="#1b2340" stroke-width="3"/><circle cx="24" cy="-90" r="28" fill="'+c+'" stroke="#1b2340" stroke-width="3"/><circle cx="2" cy="-110" r="30" fill="'+c+'" stroke="#1b2340" stroke-width="3"/><circle cx="2" cy="-88" r="24" fill="'+c+'"/>')}
  function mercu(x,y,k,on){return at(x,y,k,(on?'<path d="M0-84L-120-120v50zM0-84L120-120v50z" fill="#fff6a8" opacity=".65"/>':'')+'<path d="M-16 0l6-70h20l6 70z" fill="#fff" stroke="#1b2340" stroke-width="3"/><path d="M-14-20h28M-12-44h24" stroke="#e63946" stroke-width="10"/><path d="M-16 0l6-70h20l6 70z" fill="none" stroke="#1b2340" stroke-width="3"/><rect x="-9" y="-88" width="18" height="18" fill="'+(on?'#ffe27a':'#56607f')+'" stroke="#1b2340" stroke-width="3"/><path d="M-14-88L0-102l14 14z" fill="#e63946" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/>')}
  var ombak='<path d="M0 150q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
  var KAPAL=[
   '<path d="M0 0V-62" stroke="#1b2340" stroke-width="4"/><path d="M3-60q34 22 30 50H3z" fill="#fff" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M-3-52q-24 18-24 42h24z" fill="#ffd84d" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M-52-8H52L38 16h-76z" fill="#e63946" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/>',
   '<path d="M0 0V-56" stroke="#1b2340" stroke-width="4"/><path d="M2-56h34l-8 12 8 12H2z" fill="#5bc236" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><g fill="#c98a3c" stroke="#1b2340" stroke-width="2.500"><rect x="-54" y="-8" width="108" height="9" rx="4"/><rect x="-50" y="1" width="100" height="9" rx="4"/></g><path d="M-32-9v20M32-9v20" stroke="#fff3d6" stroke-width="4"/>',
   '<path d="M10-28v-20h14" stroke="#1b2340" stroke-width="5" fill="none"/><path d="M-16-26h32v-8q0-4-4-4h-24q-4 0-4 4z" fill="#ffb703" stroke="#1b2340" stroke-width="2.500"/><ellipse cx="0" cy="-6" rx="54" ry="22" fill="#ffc928" stroke="#1b2340" stroke-width="3"/><path d="M52-6l12-12v24z" fill="#ff8a3d" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><g fill="#9fe8ff" stroke="#1b2340" stroke-width="2.500"><circle cx="-26" cy="-6" r="8"/><circle cx="0" cy="-6" r="8"/><circle cx="26" cy="-6" r="8"/></g>'];
  function kapal(x,y,k){return '<g class="cr-bob">'+at(x,y,k,KAPAL[pilihan('kapal')])+'</g>'}
  var LATAR={
   pantai:function(){return grad('#5ec8ff','#d9f4ff')+'<circle cx="310" cy="36" r="20" fill="#ffd84d"/>'+awan(60,24,1)+awan(200,40,.8)+'<rect y="118" width="360" height="60" fill="#3fa9f5"/>'+ombak+mercu(292,122,.55,0)+'<path d="M0 176q90-24 190-8t170-2v74H0z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2.500"/>'+palem(34,192,1)+'<path d="M330 216l5 6-7 4 8 2" stroke="#e0b866" stroke-width="3" fill="none"/>'},
   laut:function(){return grad('#4fb8ff','#e3f7ff')+'<circle cx="44" cy="38" r="20" fill="#ffd84d"/>'+awan(120,22,1)+awan(260,36,.9)+'<rect y="130" width="360" height="110" fill="#2f8fe0"/>'+ombak+kapal(180,150,1.15)+'<path d="M20 196q12-6 24 0t24 0M150 214q12-6 24 0t24 0M280 190q12-6 24 0t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>'},
   kabut:function(){return grad('#5b6690','#aab3cf')+'<rect y="130" width="360" height="110" fill="#3b5688"/>'+ombak+mercu(300,140,.8,0)+kapal(150,156,1)+'<g fill="#e6eaf5" opacity=".55"><ellipse cx="60" cy="110" rx="90" ry="18"/><ellipse cx="260" cy="90" rx="110" ry="20"/><ellipse cx="200" cy="140" rx="120" ry="14"/><ellipse cx="330" cy="160" rx="80" ry="14"/></g>'},
   rimba:function(){return grad('#9fe08a','#e9ffd0')+'<path d="M0 120q60-40 130-16t120-10 110 10v80H0z" fill="#6cc96a"/>'+pohon(40,186,1.1,'#2f9e44')+pohon(320,186,1.2,'#2f9e44')+pohon(150,160,.7,'#4db556')+pohon(226,162,.75,'#4db556')+'<path d="M0 178q100-18 200-4t160-4v70H0z" fill="#4fae2d" stroke="#1b2340" stroke-width="2.500"/><path d="M90 30q20 40 4 74M262 20q-14 40 2 80" stroke="#2a7a22" stroke-width="4" fill="none"/>'},
   malam:function(){var s='';for(var i=0;i<16;i++)s+='<circle class="cr-tw" style="animation-delay:-'+(i%5)*.5+'s" cx="'+((i*71)%340+10)+'" cy="'+((i*43)%130+12)+'" r="3" fill="#eaff9a"/>';return grad('#14224a','#2f5a5e')+'<path d="M300 20a20 20 0 1 0 12 34a16 16 0 1 1-12-34z" fill="#fff6c9"/>'+pohon(40,186,1.1,'#1d5c3c')+pohon(326,186,1.1,'#1d5c3c')+pohon(180,166,.8,'#256b46')+'<path d="M0 178q100-18 200-4t160-4v70H0z" fill="#1f6b3a" stroke="#1b2340" stroke-width="2.500"/>'+s},
   sungai:function(){return LATAR.rimba()+'<path d="M120 240q30-40 0-66h90q40 30 20 66z" fill="#4db5ff" stroke="#1b2340" stroke-width="2.500"/><path d="M140 200q10-5 20 0t20 0M150 222q10-5 20 0t20 0" stroke="#fff" stroke-width="3" fill="none"/>'+(pilihan('jalan')===0?'<path d="M96 176q70 34 140 0" stroke="#1b2340" stroke-width="10" fill="none"/><path d="M96 176q70 34 140 0" stroke="#c98a3c" stroke-width="6" fill="none"/><path d="M96 156q70 34 140 0M120 166v18M145 172v20M170 174v20M195 172v20M215 166v18" stroke="#8a5a2b" stroke-width="2.500" fill="none"/>':'<g fill="#a9a29a" stroke="#1b2340" stroke-width="2.500"><ellipse cx="128" cy="190" rx="16" ry="7"/><ellipse cx="168" cy="196" rx="17" ry="7"/><ellipse cx="208" cy="190" rx="16" ry="7"/></g>')},
   gunung:function(){return grad('#ff9a5a','#ffe3b0')+'<path d="M30 190L140 62h70l120 128z" fill="#7b5a52" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M140 62h70l-10 16-12-6-12 22-14-18-12 8z" fill="#ff5a2c" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><g fill="#8d8594" opacity=".7"><circle cx="170" cy="44" r="14"/><circle cx="190" cy="28" r="18"/><circle cx="216" cy="14" r="15"/></g><path d="M0 184q90-18 190-6t170-4v66H0z" fill="#a67c52" stroke="#1b2340" stroke-width="2.500"/><path d="M26 206l12-14 14 14zM312 214l14-18 16 18z" fill="#7b5a52" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/>'},
   gua:function(){return '<rect width="360" height="240" fill="#4a3550"/><path d="M50 190q0-140 130-140t130 140z" fill="#2c1f38"/><path d="M0 0h360v34l-20 26-18-30-26 46-22-44-34 24-30-30-30 34-30-38-28 44-24-36-22 20-26-40-20 24-30-20z" fill="#6b4d6e" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round"/><path d="M0 184h120q10 20 60 20t60-20h120v56H0z" fill="#6b4d6e" stroke="#1b2340" stroke-width="2.500"/><path d="M120 186q20 18 60 18t60-18q-20 40-60 40t-60-40z" fill="#ff7b2c" stroke="#1b2340" stroke-width="2.500"/><path d="M140 200q20 10 40 10t40-10" stroke="#ffd84d" stroke-width="4" fill="none" class="cr-tw"/>'},
   padam:function(){return LATAR.puncak(1)},
   puncak:function(mati){return grad('#2a2370','#ff9a8a')+mercu(290,176,1.15,!mati)+'<path d="M0 176q90-20 190-4t170-2v70H0z" fill="#8a6a5a" stroke="#1b2340" stroke-width="2.500"/><g fill="#fff"><circle cx="40" cy="30" r="2"/><circle cx="90" cy="54" r="2.500"/><circle cx="150" cy="24" r="2"/><circle cx="204" cy="44" r="2"/></g>'}
  };
  // little things to look for in a scene
  var BENDA={botol:'<path d="M-4-16h8v8q7 3 7 10v12q0 4-4 4h-14q-4 0-4-4V2q0-7 7-10z" fill="#9fe8c9" stroke="#1b2340" stroke-width="2.200"/><rect x="-5" y="-20" width="10" height="5" fill="#a0642d" stroke="#1b2340" stroke-width="1.800"/>',
   papan:'<path d="M-16-5l32-4v10l-32 4z" fill="#c98a3c" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M-10-1h6M4-3h6" stroke="#8a5a2b" stroke-width="2"/>',
   jejak:'<ellipse cy="4" rx="9" ry="8" fill="#6b4a25" stroke="#1b2340" stroke-width="2"/><circle cx="-9" cy="-6" r="3.500" fill="#6b4a25" stroke="#1b2340" stroke-width="1.500"/><circle cy="-10" r="3.500" fill="#6b4a25" stroke="#1b2340" stroke-width="1.500"/><circle cx="9" cy="-6" r="3.500" fill="#6b4a25" stroke="#1b2340" stroke-width="1.500"/>',
   kristal:'<path d="M0-16l9 9-4 20H-5l-4-20z" fill="#ffd84d" stroke="#1b2340" stroke-width="2.200" stroke-linejoin="round"/><path d="M-9-7H9" stroke="#1b2340" stroke-width="1.500"/>'};

  // ---------- the story ----------
  // step = ['tokoh','kalimat'] or ['tokoh','kalimat',['pilihan',k]] (only after that choice),
  // {cari:'perintah', b:'benda', di:[[x,y],...]}  or  {pilih:'id', t:'pertanyaan', o:[['tombol','jawaban Pipo'],...]}
  // {bg:'latar', o:['tokoh',...]} changes the place. {kapal} in a sentence becomes the boat the child chose.
  var NAMAKAPAL=['perahu layar','rakit bambu','kapal selam kuning'];
  var BAB=[
   {id:'bab1',n:'Peta di Dalam Botol',h:'teropong',st:{id:'cr-bab1',n:'Pelaut Pemberani',why:'Menamatkan Bab 1 cerita Pipo',ic:'ship',bg:'#cfe9ff'},ep:[
    {n:'Botol Misterius',bg:'pantai',o:['pipo'],s:[
      ['pipo','Hari yang cerah! Eh, apa itu yang berkilau di pasir?'],
      {cari:'Bantu Pipo! Ketuk botol yang terdampar.',b:'botol',di:[[236,206]]},
      ['pipo','Ada gulungan kertas di dalamnya. Ini... peta kuno!'],
      ['pipo','Ada gambar tiga menara cahaya, dan tulisan kecil: "Tolong, kabut datang."'],
      ['pipo','Siapa yang menulis ini? Aku harus tanya Nara!']]},
    {n:'Rahasia Nara',bg:'pantai',o:['pipo','nara'],s:[
      ['nara','Hu-huu! Dari mana kamu dapat peta ini, Pipo?'],
      ['pipo','Dari botol di pantai. Ini gambar apa, Nara?'],
      ['nara','Itu tiga Mercusuar Cahaya. Dulu sinarnya menjaga semua pulau dari kabut.'],
      ['nara','Lihat ke laut. Mercusuar di sana sudah padam. Kristal cahayanya hilang!'],
      ['pipo','Kalau begitu, aku akan menemukan kristalnya dan menyalakan semuanya lagi!']]},
    {n:'Membuat Kapal',bg:'pantai',o:['pipo','nara'],s:[
      ['nara','Untuk menyeberang laut, kamu butuh kapal. Kumpulkan kayu dulu.'],
      {cari:'Ketuk 3 papan kayu di pantai.',b:'papan',di:[[22,222],[185,190],[342,208]]},
      {pilih:'kapal',t:'Kapal apa yang mau dibuat Pipo?',o:[['Perahu layar','Perahu layar! Angin akan mendorong kita dengan cepat.'],['Rakit bambu','Rakit bambu! Kuat dan tidak mudah tenggelam.'],['Kapal selam','Kapal selam kuning! Kita bisa mengintip ikan di bawah laut.']]},
      ['nara','Hebat! Besok pagi, {kapal} ini siap berlayar.']]},
    {n:'Penumpang Gelap',bg:'laut',o:['pipo'],s:[
      ['pipo','Selamat tinggal, pantai! Ayo, {kapal}, maju!'],
      ['pipo','Hmm... kok bekal pisangku tinggal kulitnya?'],
      {bg:'laut',o:['pipo','koko']},
      ['koko','Hik! Maaf... itu aku. Namaku Koko. Aku sembunyi di tong bekal.'],
      ['pipo','Koko! Kenapa kamu sembunyi?'],
      ['koko','Aku ingin jadi petualang, tapi semua bilang aku terlalu kecil.'],
      ['pipo','Petualang tidak diukur dari besar badannya. Selamat bergabung, Koko!']]},
    {n:'Kapten Capit!',bg:'kabut',o:['pipo','koko'],s:[
      ['koko','Pipo, kabutnya tebal sekali. Aku tidak bisa melihat apa-apa.'],
      {bg:'kabut',o:['pipo','capit']},
      ['capit','Ha-ha-ha! Akulah Kapten Capit, raja lautan! Serahkan peta itu!'],
      ['pipo','Tidak! Peta ini untuk menyalakan mercusuar!'],
      ['capit','Justru itu. Aku suka gelap! Hap!'],
      ['pipo','Dia merobek separuh peta kita! Tapi lihat, teropongnya jatuh di sini.'],
      {bg:'kabut',o:['pipo','koko']},
      ['koko','Lewat teropong ini aku melihat pulau hijau. Ada cahaya kecil berkedip di sana!'],
      ['pipo','Itu pasti Rimba Bisik. Ke sana, Koko!']]}]},
   {id:'bab2',n:'Rimba Bisik',h:'lumi',st:{id:'cr-bab2',n:'Sahabat Rimba',why:'Menamatkan Bab 2 cerita Pipo',ic:'mushroom',bg:'#c8f7b0'},ep:[
    {n:'Jejak Raksasa',bg:'rimba',o:['pipo','koko'],s:[
      ['koko','Pohon-pohon di sini seperti berbisik. Dengar tidak?'],
      ['pipo','Sst... mereka berbisik, "Hati-hati, ada monster."'],
      {cari:'Ketuk 3 jejak kaki di tanah.',b:'jejak',di:[[22,220],[185,212],[342,222]]},
      ['koko','Jejaknya besar sekali! Monsternya pasti sebesar rumah!'],
      ['pipo','Mungkin. Tapi jejak ini menuju cahaya yang tadi kita lihat.']]},
    {n:'Menyeberangi Sungai',bg:'rimba',o:['pipo','koko'],s:[
      ['pipo','Ada sungai yang deras. Bagaimana kita menyeberang?'],
      {pilih:'jalan',t:'Pilih jalan untuk Pipo dan Koko!',o:[['Jembatan gantung','Pelan-pelan lewat jembatan gantung. Jangan lihat ke bawah!'],['Lompat di batu','Lompat dari batu ke batu. Satu, dua, tiga!']]},
      {bg:'sungai',o:['koko','pipo']},
      ['koko','Jembatannya bergoyang! Huaaa... eh, ternyata seru!',['jalan',0]],
      ['koko','Hup! Hup! Aku bisa melompat lebih jauh dari yang kukira!',['jalan',1]],
      ['pipo','Kamu hebat, Koko. Berani itu artinya takut, tapi tetap mencoba.']]},
    {n:'Monster di Malam Hari',bg:'malam',o:['pipo','koko'],s:[
      ['koko','Sudah malam. P-Pipo, ada mata besar di balik pohon!'],
      ['pipo','Tenang. Halo? Kami tidak akan menyakitimu.'],
      {bg:'malam',o:['pipo','lumi']},
      ['lumi','Lu...mi? Lumi takut. Lumi sendirian.'],
      ['pipo','Ternyata kamu kecil! Jejak besar itu milikmu?'],
      ['lumi','Lumi pakai sepatu daun besar. Supaya semua takut pada Lumi.'],
      ['pipo','Kamu tidak perlu menakuti siapa pun. Kamu boleh berteman dengan kami.']]},
    {n:'Kristal yang Tersembunyi',bg:'malam',o:['lumi','pipo'],s:[
      ['lumi','Lumi tahu batu yang bersinar. Kapten merah menyembunyikannya di sini.'],
      {cari:'Cari dan ketuk 2 kristal yang bersinar!',b:'kristal',di:[[62,84],[186,208]]},
      ['pipo','Ketemu! Ini kristal untuk Mercusuar Rimba!'],
      ['lumi','Dulu cahayanya hangat. Semua monster hutan menari di bawahnya.'],
      ['pipo','Kalau begitu, besok mereka akan menari lagi. Janji!']]},
    {n:'Cahaya Pertama',bg:'padam',o:['pipo','koko','lumi'],s:[
      ['koko','Kristalnya pas! Tiga, dua, satu...'],
      {bg:'puncak',o:['pipo','koko','lumi']},
      ['lumi','TERANG! Mercusuarnya menyala!'],
      ['pipo','Satu sudah menyala. Tinggal dua lagi!'],
      ['koko','Lihat, sinarnya menunjuk ke gunung yang berasap itu.'],
      ['lumi','Itu Gunung Naga Tidur. Lumi ikut! Lumi bisa jadi lampu kalian.'],
      ['pipo','Kamu teman yang hebat, Lumi. Ayo kita berangkat!']]}]},
   {id:'bab3',n:'Gunung Naga Tidur',h:'jubahnaga',st:{id:'cr-bab3',n:'Sahabat Naga',why:'Menamatkan Bab 3 cerita Pipo',ic:'mountain',bg:'#ffd6b8'},ep:[
    {n:'Gunung yang Mendengkur',bg:'gunung',o:['pipo','koko'],s:[
      ['koko','Grrrok... grrrok... Gunungnya mendengkur?'],
      ['pipo','Itu bukan gunungnya. Ada naga yang tidur di dalam!'],
      ['koko','N-naga? Peta ini bilang kristal kedua ada di dalam gua.'],
      ['pipo','Kalau begitu kita masuk pelan-pelan. Ssst... jalan pakai ujung kaki.']]},
    {n:'Suara Minta Tolong',bg:'gua',o:['pipo','lumi'],s:[
      ['lumi','Lumi menyala! Sekarang guanya terang.'],
      ['pipo','Dengar! Ada yang berteriak, "Tolooong!"'],
      {bg:'gua',o:['capit','pipo']},
      ['capit','Aduh! Capitku terjepit batu, dan lavanya makin dekat!'],
      {pilih:'tolong',t:'Bagaimana Pipo menolong Kapten Capit?',o:[['Dorong batunya','Semua dorong bersama! Satu, dua, TIGA!'],['Tarik dengan tali','Pegang tali ini, Kapten! Kami tarik dari sini!']]},
      ['capit','Aku bebas! Tapi... kenapa kalian menolongku? Aku kan jahat.'],
      ['pipo','Orang yang kesulitan harus ditolong. Itu saja.']]},
    {n:'Cerita Kapten Capit',bg:'gua',o:['capit','pipo'],s:[
      ['capit','Sebenarnya aku yang mengambil semua kristal itu.'],
      ['pipo','Kenapa, Kapten?'],
      ['capit','Dulu aku penjaga mercusuar. Tapi tidak ada yang pernah mengunjungiku.'],
      ['capit','Kupikir kalau gelap, orang akan sadar mercusuarku penting. Aku salah.'],
      ['pipo','Kamu kesepian. Ikutlah dengan kami. Kita perbaiki bersama!'],
      ['capit','Hiks... ini separuh petamu. Maafkan aku, Pipo.']]},
    {n:'Naga Terbangun',bg:'gua',o:['pipo','naga'],s:[
      ['naga','HOAAAM! Siapa yang ramai-ramai di kamarku?'],
      ['pipo','M-maaf, Tuan Naga! Kami mencari kristal cahaya.'],
      ['naga','Kristal? Oh, benda kuning yang membuat kasurku silau itu?'],
      {cari:'Ketuk 3 kristal di dalam gua!',b:'kristal',di:[[24,204],[184,150],[342,200]]},
      ['naga','Ambillah. Namaku Gora. Sudah seratus tahun tidak ada tamu yang sopan.'],
      ['pipo','Terima kasih, Gora! Maukah kamu melihat mercusuar menyala?']]},
    {n:'Terbang Bersama Gora',bg:'gunung',o:['naga','pipo','koko'],s:[
      ['naga','Naiklah ke punggungku. Pegangan yang kuat!'],
      ['koko','KITA TERBANG! Aku petualang sungguhan!'],
      {bg:'padam',o:['pipo','capit','naga']},
      ['capit','Biar aku yang memasang kristalnya. Ini tugasku sejak dulu.'],
      {bg:'puncak',o:['pipo','capit','naga']},
      ['capit','Menyala! Dan kali ini, aku tidak sendirian.'],
      ['pipo','Dua mercusuar menyala! Tinggal satu lagi. Tapi di mana?'],
      ['naga','Yang terakhir ada di atas awan. Tidak ada yang pernah kembali dari sana...'],
      ['pipo','Kalau begitu, kita akan jadi yang pertama!']]}]}
  ];
  var ALL=[];BAB.forEach(function(b,bi){b.ep.forEach(function(e,ei){ALL.push({b:b,bi:bi,e:e,ei:ei})})});

  // ---------- progress ----------
  function C(){var h=R.state(),n=R.stats().n,c=h.cerita;if(!c)c=h.cerita={i:0,used:n-1,ch:{}};if(c.used>n)c.used=n;
    var more=c.i<ALL.length?1:0;if(c.more!==more){c.more=more;R.save()}return c}
  function simpanan(){return Math.min(SIMPAN,R.stats().n-C().used)}
  function pilihan(id){return (C().ch||{})[id]||0}
  function selesai(k){var c=C();if(k!==c.i||simpanan()<1)return false;c.used=R.stats().n-simpanan()+1;c.i++;c.more=c.i<ALL.length?1:0;R.state().bonus+=KOIN;
    var x=ALL[k];if(x.ei===x.b.ep.length-1){R.give(x.b.h);R.addExtra(x.b.st)}R.save();return true}

  // ---------- drawing ----------
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function scene(bg,o,who,extra){var n=o.length,pos=n===1?[122]:n===2?[42,212]:[10,128,246],k=n===3?1.3:1.45,s='';
    o.forEach(function(id,i){var act=id===who;s+='<g transform="translate('+pos[i]+' '+(228-76*k)+') scale('+k+')"><g class="'+(act?'cr-talk':'')+'"'+'>'+tokohSVG(id,o)+'</g></g>'});
    return '<svg viewBox="0 0 360 240" role="img" aria-label="Gambar cerita">'+LATAR[bg]()+s+(extra||'')+'</svg>'}

  var css='.cr{background:#fff;border:4px solid #1b2340;border-radius:24px;box-shadow:0 8px 0 #1b2340;overflow:hidden;margin-top:14px;color:#18204a}'+
   '.cr .sc{position:relative}.cr .sc svg{display:block;width:100%;height:auto;aspect-ratio:2.1;object-fit:cover}.cr .sc.shut svg{filter:saturate(.45) brightness(.9)}'+
   '.cr .ttl{position:absolute;left:10px;top:10px;background:#1b2340;color:#ffd84d;border-radius:12px;padding:3px 12px;font:800 16px "Baloo 2",Nunito,sans-serif}'+
   '.cr .bar{padding:10px 14px 14px}.cr h2{margin:0;font:800 22px/1.15 "Baloo 2",Nunito,sans-serif}.cr .sub{font-weight:700;color:#5a6390;font-size:15px;margin:2px 0 8px}'+
   '.cr-dots{display:flex;gap:6px;margin:6px 0 10px}.cr-dots i{flex:1;height:12px;border-radius:7px;border:2.5px solid #1b2340;background:#e4e7f2}.cr-dots i.on{background:#ff8a3d}.cr-dots i.nx{background:#ffd84d}'+
   '.cr-go{width:100%;font:800 18px Nunito,sans-serif;border:3px solid #1b2340;border-radius:16px;padding:12px;min-height:52px;cursor:pointer;background:#ff8a3d;color:#1b2340;box-shadow:0 4px 0 #1b2340}'+
   '.cr-go:disabled{background:#e4e7f2;color:#5a6390;box-shadow:none;cursor:default}.cr details{margin-top:8px}.cr summary{cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center;color:#3d4a86}'+
   '.cr-list b{display:block;font:800 16px "Baloo 2",sans-serif;margin:6px 0 4px}.cr-list button{font:700 15px Nunito,sans-serif;border:2.5px solid #1b2340;border-radius:12px;background:#f6f8ff;color:#18204a;padding:8px 12px;min-height:44px;margin:0 6px 6px 0;cursor:pointer}'+
   '.cr-ov{position:fixed;inset:0;z-index:48;background:#10183f;display:flex;align-items:center;justify-content:center;padding:calc(8px + env(safe-area-inset-top)) 10px calc(8px + env(safe-area-inset-bottom));overflow:auto}'+
   '.cr-box{width:100%;max-width:min(680px,105vh);margin:auto;background:#fff;color:#18204a;border:4px solid #fff;border-radius:24px;overflow:hidden;font-family:Nunito,system-ui,sans-serif}'+
   '.cr-top{display:flex;align-items:center;gap:10px;padding:6px 6px 6px 14px;font:800 17px/1.2 "Baloo 2",Nunito,sans-serif}.cr-top span{flex:1}.cr-top button{width:44px;height:44px;border:3px solid #1b2340;border-radius:14px;background:#fff;font:800 20px Nunito,sans-serif;color:#18204a;cursor:pointer}'+
   '.cr-pic svg{display:block;width:100%;height:auto}.cr-say{padding:12px 14px 14px;min-height:178px;display:flex;flex-direction:column;cursor:pointer}'+
   '.cr-nm{align-self:flex-start;color:#fff;border-radius:10px;padding:2px 12px;font:800 15px Nunito,sans-serif;text-shadow:0 1px 1px rgba(0,0,0,.45)}.cr-say p{margin:8px 0 12px;font-weight:700;font-size:20px;line-height:1.4;flex:1}'+
   '.cr-say .cr-go+.cr-go{margin-top:10px}.cr-benda{cursor:pointer}.cr-gift{width:170px;height:170px;margin:4px auto}.cr-gift svg{width:100%;height:100%}.cr-end{text-align:center}'+
   '@media(prefers-reduced-motion:no-preference){.cr-talk{animation:crt .5s ease-in-out 2;transform-box:fill-box;transform-origin:center bottom}@keyframes crt{50%{transform:translateY(-6px) scale(1.03)}}'+
   '.cr-bob{animation:crb 3s ease-in-out infinite}@keyframes crb{50%{transform:translateY(5px)}}.cr-tw{animation:crw 2s ease-in-out infinite}@keyframes crw{50%{opacity:.35}}.cr-benda{animation:crw 1.6s ease-in-out infinite}}';
  function addCss(){if(document.getElementById('cr-css'))return;var st=document.createElement('style');st.id='cr-css';st.textContent=css;document.head.appendChild(st)}
  function nada(f){try{var c=nada.c=nada.c||new (window.AudioContext||window.webkitAudioContext)(),g=c.createGain();g.gain.value=.06;g.connect(c.destination);f.forEach(function(x,i){var o=c.createOscillator();o.frequency.value=x;o.connect(g);o.start(c.currentTime+i*.09);o.stop(c.currentTime+i*.09+.12)})}catch(e){}}

  function buka(k,done){
    addCss();var x=ALL[k],s=x.e.s,i=0,bg=x.e.bg,o=x.e.o,ov=document.createElement('div'),last=document.activeElement;
    ov.className='cr-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Cerita Pipo');
    ov.innerHTML='<div class="cr-box"><div class="cr-top"><span>Bab '+(x.bi+1)+' · '+esc(x.e.n)+'</span><button aria-label="Tutup cerita">✕</button></div><div class="cr-pic"></div><div class="cr-say" aria-live="polite"></div></div>';
    document.body.appendChild(ov);var old=document.body.style.overflow;document.body.style.overflow='hidden';
    var pic=ov.querySelector('.cr-pic'),say=ov.querySelector('.cr-say');
    function tutup(){document.body.style.overflow=old;ov.remove();if(last&&last.focus)try{last.focus()}catch(e){}if(done)done()}
    ov.querySelector('.cr-top button').onclick=tutup;
    function teks(t){return esc(t.replace(/\{kapal\}/g,NAMAKAPAL[pilihan('kapal')]))}
    function bicara(who,t,btn,next){pic.innerHTML=scene(bg,o,who);
      say.innerHTML='<span class="cr-nm" style="background:'+TOKOH[who].c+'">'+TOKOH[who].n+'</span><p>'+teks(t)+'</p><button class="cr-go">'+btn+'</button>';
      say.onclick=function(){say.onclick=null;nada([520]);next()}}
    function maju(){
      if(i>=s.length){akhir();return}
      var q=s[i++];
      if(q.length){if(q[2]&&pilihan(q[2][0])!==q[2][1]){maju();return}bicara(q[0],q[1],'Lanjut ▶',maju);return}
      if(q.bg){bg=q.bg;o=q.o;maju();return}
      if(q.cari){cari(q);return}
      say.onclick=null;pic.innerHTML=scene(bg,o,'pipo');
      say.innerHTML='<p>'+esc(q.t)+'</p>'+q.o.map(function(v,n){return '<button class="cr-go" data-n="'+n+'">'+esc(v[0])+'</button>'}).join('');
      Array.prototype.forEach.call(say.querySelectorAll('button'),function(b){b.onclick=function(ev){ev.stopPropagation();var n=+b.dataset.n;C().ch[q.pilih]=n;R.save();nada([523,784]);bicara('pipo',q.o[n][1],'Lanjut ▶',maju)}})}
    function cari(q){var sisa=q.di.length;say.onclick=null;
      pic.innerHTML=scene(bg,o,'',q.di.map(function(p,n){return '<g transform="translate('+p[0]+' '+p[1]+')"><g class="cr-benda" role="button" tabindex="0" aria-label="benda '+(n+1)+'"><circle r="28" fill="#fff" opacity=".01"/>'+BENDA[q.b]+'</g></g>'}).join(''));
      var t=function(){say.innerHTML='<p>🔍 '+esc(q.cari)+'</p><div style="font-weight:800;color:#5a6390">Ditemukan: '+(q.di.length-sisa)+' dari '+q.di.length+'</div>'};t();
      Array.prototype.forEach.call(pic.querySelectorAll('.cr-benda'),function(g){var f=function(){if(!g.parentNode)return;g.remove();sisa--;nada([784,1047]);t();if(!sisa)setTimeout(maju,500)};g.onclick=f;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}})}
    function akhir(){var baru=selesai(k),tamat=x.ei===x.b.ep.length-1,it=R.item(x.b.h),n=ALL[k+1];nada([523,659,784,1047]);say.onclick=null;
      if(baru&&tamat){var w={};for(var z in R.wear())w[z]=R.wear()[z];w[it.slot]=it.id;
        pic.innerHTML='';say.className='cr-say cr-end';say.innerHTML='<h2 style="margin:0;font:800 26px \'Baloo 2\',sans-serif;color:#b5400f">Bab '+(x.bi+1)+' tamat!</h2><div class="cr-gift">'+R.dress(R.PIPO,w)+'</div><p>Hadiah untukmu: '+esc(it.n)+', stiker '+esc(x.b.st.n)+', dan +'+KOIN+' koin.</p><button class="cr-go" id="cr-p">Pakai sekarang</button><button class="cr-go" id="cr-t" style="background:#fff">Simpan dulu</button>';
        say.querySelector('#cr-p').onclick=function(){if(R.wear()[it.slot]!==it.id)R.wearToggle(it.id);tutup()};say.querySelector('#cr-t').onclick=tutup;return}
      var lagi=n&&k+1===C().i&&simpanan()>0;
      say.className='cr-say cr-end';say.innerHTML='<p>'+(baru?'Episode selesai! +'+KOIN+' koin. ':'Episode selesai. ')+(!n?'Bab baru sedang ditulis.':lagi?'Episode berikutnya sudah terbuka!':baru?'Selesaikan 1 latihan untuk tahu lanjutannya.':'')+'</p>'+
        (lagi?'<button class="cr-go" id="cr-n">Lanjut: '+esc(n.e.n)+' ▶</button>':'')+'<button class="cr-go" id="cr-t" style="background:'+(lagi?'#fff':'#ffd84d')+'">Kembali</button>';
      say.querySelector('#cr-t').onclick=tutup;if(lagi)say.querySelector('#cr-n').onclick=function(){var d=done;done=null;tutup();buka(k+1,d)}}
    maju();
  }

  function render(el,onchange){
    addCss();var c=C(),nx=ALL[c.i],x=nx||ALL[ALL.length-1],ok=!!nx&&simpanan()>0,it=R.item(x.b.h),tutup=function(){render(el,onchange);if(onchange)onchange();R.celebrate(true)};
    var lama=BAB.map(function(b,bi){var l=ALL.map(function(a,k){return [a,k]}).filter(function(a){return a[0].bi===bi&&a[1]<c.i});
      return l.length?'<b>Bab '+(bi+1)+': '+esc(b.n)+'</b>'+l.map(function(a){return '<button data-k="'+a[1]+'">'+(a[0].ei+1)+'. '+esc(a[0].e.n)+'</button>'}).join(''):''}).join('');
    var open=el.querySelector('details');open=open&&open.open;el.className='cr';
    el.innerHTML='<div class="sc'+(nx&&!ok?' shut':'')+'">'+scene(x.e.bg,x.e.o,'').replace('viewBox="0 0 360 240"','viewBox="0 55 360 176" preserveAspectRatio="xMidYMid slice"')+'<span class="ttl">Cerita Pipo</span></div><div class="bar"><h2>Bab '+(x.bi+1)+': '+esc(x.b.n)+'</h2>'+
      '<div class="sub">'+(nx?'Episode '+(x.ei+1)+' dari '+x.b.ep.length+': '+esc(x.e.n)+' · hadiah bab: '+esc(it.n):'Semua episode sudah dibaca. Bab baru datang di pembaruan mingguan.')+'</div>'+
      '<div class="cr-dots" aria-hidden="true">'+x.b.ep.map(function(_,n){return '<i class="'+(!nx||n<x.ei?'on':n===x.ei&&ok?'nx':'')+'"></i>'}).join('')+'</div>'+
      (nx?'<button class="cr-go" id="cr-go"'+(ok?'':' disabled')+'>'+(ok?'Baca episode '+(x.ei+1)+' ▶':'🔒 Selesaikan 1 latihan untuk membuka')+'</button>':'')+
      (lama?'<details'+(open?' open':'')+'><summary>Baca lagi episode lama</summary><div class="cr-list">'+lama+'</div></details>':'')+'</div>';
    var go=el.querySelector('#cr-go');if(go&&ok)go.onclick=function(){buka(c.i,tutup)};
    Array.prototype.forEach.call(el.querySelectorAll('.cr-list button'),function(b){b.onclick=function(){buka(+b.dataset.k,tutup)}});
  }
  window.CERITA={render:render,BAB:BAB,ALL:ALL,TOKOH:TOKOH,LATAR:LATAR,BENDA:BENDA,scene:scene};
})();

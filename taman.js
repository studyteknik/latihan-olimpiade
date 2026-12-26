/* Taman Pipo: a garden and house the child restores step by step on the home page.
   Bintang (stars) come only from normal practice: 1 per finished latihan, +1 for nilai 80 or more, +1 per event.
   Each step costs stars; some steps let the child pick one of three styles. Finishing an area gives a sticker.
   The sky and decorations follow a theme that changes every Monday (TEMA). All art is original, drawn from shapes.
   Weekly updates: append new areas to AREAS and new themes to TEMA (never change or remove existing ids). */
(function(){
  if(!window.HADIAH)return;
  var R=HADIAH;

  // ---------- weekly theme (changes every Monday) ----------
  var TEMA=[
   {id:'bunga',n:'Musim Bunga',sky:['#7fd3ff','#e3f7ff'],page:['#4fb8ff','#d9f4ff'],sun:'sun',deco:'petal'},
   {id:'malam',n:'Malam Berbintang',sky:['#1b2a6b','#4a3f9e'],page:['#1b2a6b','#6a5fc4'],dark:1,sun:'moon',deco:'star'},
   {id:'hujan',n:'Hujan dan Pelangi',sky:['#8fb3d9','#dbe9f7'],page:['#7fa6cf','#dbe9f7'],sun:'rainbow',deco:'rain'},
   {id:'layang',n:'Festival Layang-layang',sky:['#5ec8ff','#fff1c2'],page:['#4fb8ff','#fff1c2'],sun:'sun',deco:'kite'},
   {id:'pantai',n:'Liburan Pantai',sky:['#3fc1ff','#c9f4ff'],page:['#2fb3f0','#c9f4ff'],sun:'sun',deco:'gull'},
   {id:'gugur',n:'Daun Berguguran',sky:['#ffb36b','#ffe8c7'],page:['#f59a4a','#ffe8c7'],sun:'sun',deco:'leaf'},
   {id:'lampion',n:'Festival Lampion',sky:['#2a2370','#c2338f'],page:['#2a2370','#c2338f'],dark:1,sun:'moon',deco:'lantern'},
   {id:'salju',n:'Salju Ajaib',sky:['#a9c9f0','#f2f8ff'],page:['#8fb6e6','#f2f8ff'],sun:'sun',deco:'snow'},
   {id:'kembangapi',n:'Pesta Kembang Api',sky:['#141a4d','#3b4fa8'],page:['#141a4d','#4a5fc0'],dark:1,sun:'moon',deco:'firework',mg:51}
  ];
  function tema(){return R.forWk(TEMA,R.wkOf(Date.now()))}

  // ---------- areas and build steps ----------
  // v = style choices [name, colour]; the scene draws each step from its id
  var AREAS=[
   {id:'halaman',n:'Halaman Depan',st:{id:'a-halaman',n:'Halaman Rapi',why:'Selesai membangun Halaman Depan di Taman Pipo',ic:'flower',bg:'#c8f7b0'},steps:[
     {id:'rumput',n:'Cabut rumput liar',c:1},
     {id:'pagar',n:'Pasang pagar',c:2,v:[['Putih','#ffffff'],['Biru','#6fb6ff'],['Merah','#ff7b7b']]},
     {id:'bunga',n:'Tanam bunga',c:2,v:[['Merah muda','#ff6fb5'],['Kuning','#ffd84d'],['Ungu','#9b5de5']]},
     {id:'jalan',n:'Buat jalan batu',c:2},
     {id:'surat',n:'Pasang kotak surat',c:1,v:[['Merah','#e63946'],['Biru','#3d6ff0'],['Hijau','#2a9d4a']]}]},
   {id:'rumah',n:'Rumah Pipo',st:{id:'a-rumah',n:'Rumah Baru',why:'Selesai memperbaiki Rumah Pipo',ic:'house',bg:'#ffe3c2'},steps:[
     {id:'atap',n:'Perbaiki atap',c:3,v:[['Merah','#e63946'],['Biru','#3d6ff0'],['Hijau','#2a9d4a']]},
     {id:'dinding',n:'Cat dinding',c:2,v:[['Krem','#fff1d6'],['Kuning','#ffe27a'],['Biru muda','#cfe9ff']]},
     {id:'pintu',n:'Pasang pintu baru',c:2,v:[['Kayu','#a0642d'],['Hijau','#2a9d8f'],['Ungu','#7e4fe0']]},
     {id:'jendela',n:'Jendela dan tirai',c:2,v:[['Tirai merah','#ff7b7b'],['Tirai kuning','#ffd84d'],['Tirai hijau','#8ac926']]},
     {id:'lampu',n:'Lampu teras',c:1}]},
   {id:'kolam',n:'Kolam dan Taman Belakang',st:{id:'a-kolam',n:'Taman Impian',why:'Selesai membangun Kolam dan Taman Belakang',ic:'pond',bg:'#bdf0ff'},steps:[
     {id:'kolam',n:'Gali kolam ikan',c:3},
     {id:'pohon',n:'Tanam pohon buah',c:2,v:[['Apel','#ff595e'],['Jeruk','#ff9a3d'],['Mangga','#ffd23f']]},
     {id:'jembatan',n:'Bangun jembatan kayu',c:2},
     {id:'ayunan',n:'Pasang ayunan',c:2,v:[['Merah','#e63946'],['Biru','#3d6ff0'],['Kuning','#ffb703']]},
     {id:'mancur',n:'Air mancur',c:3}]},
   {id:'markas',n:'Markas Petualang',st:{id:'a-markas',n:'Markas Petualang',why:'Selesai membangun Markas Petualang di Taman Pipo',ic:'tent',bg:'#ffeccc'},steps:[
     {id:'tenda',n:'Dirikan tenda',c:3,v:[['Hijau hutan','#2a9d4a'],['Oranye api','#ff8a3d'],['Biru laut','#3d6ff0']]},
     {id:'unggun',n:'Nyalakan api unggun',c:2},
     {id:'harta',n:'Temukan peti harta karun',c:2},
     {id:'menara',n:'Bangun menara pandang',c:2},
     {id:'bendera',n:'Kibarkan bendera petualang',c:1,v:[['Merah api','#e63946'],['Kuning petir','#ffd23f'],['Hijau daun','#5bc236']]}]}
  ];
  var ALL=[];AREAS.forEach(function(a){a.steps.forEach(function(s){s.area=a;ALL.push(s)})});

  function H(){var h=R.state();h.built=h.built||{};h.starSpent=h.starSpent||0;return h}
  function starsEarned(){var s=R.stats(),n=0;s.m.concat(s.e).forEach(function(a){n+=1+(R.pct(a)>=80?1:0)});n+=s.evN;return n}
  function stars(){return Math.max(0,starsEarned()-H().starSpent)}
  function next(){var b=H().built;for(var i=0;i<ALL.length;i++)if(!(ALL[i].id in b))return ALL[i];return null}
  function col(id,def){var b=H().built,st=null;for(var i=0;i<ALL.length;i++)if(ALL[i].id===id)st=ALL[i];if(!(id in b))return null;return st&&st.v?st.v[b[id]][1]:def}
  function build(step,v){var h=H();if(step!==next()||stars()<step.c)return false;h.built[step.id]=v||0;h.starSpent+=step.c;R.save();
    var a=step.area;if(a.steps.every(function(x){return x.id in h.built}))R.addExtra(a.st);return true}

  // ---------- the scene ----------
  function deco(t){var o='',i;
    if(t.deco==='star')for(i=0;i<14;i++)o+='<circle cx="'+((i*53)%350+5)+'" cy="'+((i*37)%90+6)+'" r="'+(i%3?1.3:2.2)+'" fill="#fff"/>';
    if(t.deco==='petal')for(i=0;i<10;i++)o+='<ellipse class="tm-fall" style="animation-delay:-'+i*.7+'s" cx="'+((i*61)%340+10)+'" cy="'+((i*29)%100+5)+'" rx="3.5" ry="2" fill="#ff9ec4" transform="rotate('+(i*40)+' '+((i*61)%340+10)+' '+((i*29)%100+5)+')"/>';
    if(t.deco==='rain')for(i=0;i<22;i++)o+='<path class="tm-fall" style="animation-delay:-'+(i%7)*.4+'s" d="M'+((i*47)%350+5)+' '+((i*23)%110)+'l-3 8" stroke="#5a86c9" stroke-width="2" stroke-linecap="round"/>';
    if(t.deco==='kite')o+='<g stroke="#1b2340" stroke-width="1.5"><path d="M60 20l10 12-10 14-10-14z" fill="#ff595e"/><path d="M60 46q4 20-10 40" fill="none"/><path d="M290 30l8 10-8 12-8-12z" fill="#ffd84d"/><path d="M290 52q-6 16 6 36" fill="none"/><path d="M200 12l7 9-7 10-7-10z" fill="#4d96ff"/></g>';
    if(t.deco==='gull')o+='<path d="M70 40q6-6 12 0q6-6 12 0M240 26q5-5 10 0q5-5 10 0M150 56q4-4 8 0q4-4 8 0" stroke="#1b2340" stroke-width="2" fill="none"/>';
    if(t.deco==='leaf')for(i=0;i<10;i++)o+='<path class="tm-fall" style="animation-delay:-'+i*.8+'s" d="M'+((i*67)%340+10)+' '+((i*31)%100+5)+'q6-6 10 0q-4 6-10 0z" fill="'+['#ff8a3d','#e63946','#ffb703'][i%3]+'"/>';
    if(t.deco==='lantern')for(i=0;i<6;i++){var x=30+i*58,y=18+(i%2)*16;o+='<path d="M'+x+' 0V'+y+'" stroke="#ffd84d" stroke-width="1"/><ellipse cx="'+x+'" cy="'+(y+9)+'" rx="8" ry="10" fill="#ff595e" stroke="#ffd84d" stroke-width="1.5"/><ellipse cx="'+x+'" cy="'+(y+9)+'" rx="4" ry="7" fill="#ffb703" opacity=".6"/>'}
    if(t.deco==='snow')for(i=0;i<20;i++)o+='<circle class="tm-fall" style="animation-delay:-'+(i%8)*.5+'s" cx="'+((i*43)%350+5)+'" cy="'+((i*27)%120)+'" r="'+(i%2?2:3)+'" fill="#fff"/>';
    if(t.deco==='firework')[[60,40,'#ffd84d','#ff8a3d'],[132,24,'#7fe0ff','#ffffff'],[222,28,'#8ae36a','#ffd84d'],[326,86,'#ff7b7b','#ffd84d'],[22,84,'#c9a6ff','#7fe0ff']].forEach(function(f,k){var r=k<3?20:13;
      for(i=0;i<10;i++){var a=i*Math.PI/5,p=function(d){return (f[0]+d*Math.cos(a)).toFixed(1)+' '+(f[1]+d*Math.sin(a)).toFixed(1)},q=p(r+4).split(' ');o+='<path d="M'+p(r*.35)+'L'+p(r)+'" stroke="'+f[2]+'" stroke-width="2.2" stroke-linecap="round"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.6" fill="'+f[3]+'"/>'}});
    return o}
  function sky(t){var o='';
    if(t.sun==='sun')o+='<circle cx="318" cy="34" r="18" fill="#ffd84d"/><circle cx="318" cy="34" r="24" fill="#ffd84d" opacity=".3"/>';
    if(t.sun==='moon')o+='<path d="M318 16a20 20 0 1 0 14 34a16 16 0 1 1-14-34z" fill="#fff6c9"/>';
    if(t.sun==='rainbow')o+='<g fill="none" stroke-width="5" opacity=".85"><path d="M250 120a60 60 0 0 1 110 0" stroke="#ff595e"/><path d="M256 120a54 54 0 0 1 98 0" stroke="#ffca3a"/><path d="M262 120a48 48 0 0 1 86 0" stroke="#8ac926"/><path d="M268 120a42 42 0 0 1 74 0" stroke="#1982c4"/></g>';
    return o}
  function scene(fresh){
    var t=tema(),b=H().built,has=function(id){return id in b},nw=function(id){return fresh===id?' class="tm-new"':''},o='',i;
    o+='<svg viewBox="0 0 360 240" role="img" aria-label="Taman Pipo"><defs><linearGradient id="tmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+t.sky[0]+'"/><stop offset="1" stop-color="'+t.sky[1]+'"/></linearGradient></defs>';
    o+='<rect width="360" height="240" fill="url(#tmsky)"/>'+sky(t)+deco(t);
    o+='<path d="M0 132q90-22 180-8t180-6V240H0z" fill="'+(t.id==='salju'?'#e9f3ff':'#6cc93f')+'"/><path d="M0 150q90-14 180-4t180-4V240H0z" fill="'+(t.id==='salju'?'#f7fbff':'#5bc236')+'"/>';
    // lookout tower with a flag, behind the fence
    if(has('menara'))o+='<g'+nw('menara')+'><path d="M260 160l6-52M294 160l-6-52" stroke="#1b2340" stroke-width="6.5" stroke-linecap="round"/><path d="M260 160l6-52M294 160l-6-52M264 128l27 14M290 128l-27 14" stroke="#a0642d" stroke-width="3.5" stroke-linecap="round"/><path d="M273 160v-52M281 160v-52M273 150h8M273 140h8M273 130h8M273 120h8" stroke="#5a3a1a" stroke-width="2"/><path d="M264 94V78M290 94V78" stroke="#1b2340" stroke-width="3"/><rect x="258" y="94" width="38" height="15" rx="2" fill="#c98a3c" stroke="#1b2340" stroke-width="2.5"/><path d="M267 95v13M277 95v13M287 95v13" stroke="#8a5a2b" stroke-width="1.5"/><path d="M254 80l23-17 23 17z" fill="#8a5a2b" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/></g>';
    if(has('bendera'))o+='<g'+nw('bendera')+'><path d="M277 64V38" stroke="#1b2340" stroke-width="2.5" stroke-linecap="round"/><path d="M276 39q-8-4-14 0t-12 0v13q6 4 12 0t14 0z" fill="'+col('bendera')+'" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M264 41l-4 5h3l-1 5 5-6h-3z" fill="#fff" stroke="#1b2340" stroke-width=".8" stroke-linejoin="round"/></g>';
    // fence
    if(has('pagar')){var fc=col('pagar');o+='<g'+nw('pagar')+'><path d="M4 146H356M4 158H356" stroke="#1b2340" stroke-width="4"/><path d="M4 146H356M4 158H356" stroke="'+fc+'" stroke-width="2"/>';for(i=8;i<356;i+=16)o+='<path d="M'+i+' 162V140l3-4 3 4v22z" fill="'+fc+'" stroke="#1b2340" stroke-width="1.3"/>';o+='</g>'}
    else o+='<g opacity=".55">'+[20,60,100,260,300,340].map(function(x,k){return '<path d="M'+x+' 162l'+(k%2?3:-3)+'-16" stroke="#8a6a4a" stroke-width="3"/>'}).join('')+'</g>';
    // tree + swing (left)
    if(has('pohon')){var fr=col('pohon');o+='<g'+nw('pohon')+'><rect x="40" y="118" width="11" height="58" rx="3" fill="#8a5a2b" stroke="#1b2340" stroke-width="2"/><circle cx="45" cy="104" r="30" fill="#3dbb4a" stroke="#1b2340" stroke-width="2.5"/><circle cx="30" cy="96" r="4" fill="'+fr+'"/><circle cx="52" cy="88" r="4" fill="'+fr+'"/><circle cx="60" cy="108" r="4" fill="'+fr+'"/><circle cx="38" cy="114" r="4" fill="'+fr+'"/></g>'}
    else o+='<rect x="38" y="160" width="14" height="14" rx="3" fill="#8a5a2b" stroke="#1b2340" stroke-width="2"/><ellipse cx="45" cy="160" rx="7" ry="2.5" fill="#c98a3c"/>';
    if(has('ayunan')){var sw=col('ayunan');o+='<g'+nw('ayunan')+'><path d="M50 122h38" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M70 124v38M86 124v38" stroke="#1b2340" stroke-width="1.5"/><rect x="66" y="160" width="24" height="5" rx="2" fill="'+sw+'" stroke="#1b2340" stroke-width="1.5"/></g>'}
    // mailbox
    if(has('surat')){o+='<g'+nw('surat')+'><path d="M112 196v-22" stroke="#8a5a2b" stroke-width="4"/><path d="M102 176v-8q0-8 10-8t10 8v8z" fill="'+col('surat')+'" stroke="#1b2340" stroke-width="2"/><path d="M122 166h4v-6h-4" fill="#ffd84d" stroke="#1b2340" stroke-width="1.2"/></g>'}
    // house
    var wall=col('dinding')||'#c9c4bd',roof=col('atap'),door=col('pintu');
    o+='<g><rect x="138" y="100" width="92" height="76" fill="'+wall+'" stroke="#1b2340" stroke-width="3"'+(has('dinding')?nw('dinding'):'')+'/>';
    if(!has('dinding'))o+='<path d="M150 112l8 10-4 8M214 150l-8 6 6 8" stroke="#7a756e" stroke-width="2" fill="none"/>';
    if(roof)o+='<path'+nw('atap')+' d="M128 104L184 58l56 46z" fill="'+roof+'" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><rect x="206" y="66" width="12" height="22" fill="'+roof+'" stroke="#1b2340" stroke-width="2.5"/>';
    else o+='<path d="M128 104L184 58l56 46z" fill="#9d978f" stroke="#1b2340" stroke-width="3" stroke-linejoin="round"/><path d="M170 80l14 8 10-6 6 10-16 4z" fill="#4a4540" stroke="#1b2340" stroke-width="1.5"/>';
    if(door)o+='<g'+nw('pintu')+'><rect x="172" y="136" width="24" height="40" rx="3" fill="'+door+'" stroke="#1b2340" stroke-width="2.5"/><circle cx="191" cy="158" r="2.2" fill="#ffd84d"/></g>';
    else o+='<rect x="172" y="136" width="24" height="40" fill="#5a4a3a" stroke="#1b2340" stroke-width="2.5"/><path d="M170 146l28 6M170 164l28-6" stroke="#a0642d" stroke-width="5"/>';
    var win=function(x){return has('jendela')?'<g'+nw('jendela')+'><rect x="'+x+'" y="118" width="22" height="20" fill="#9fd8ff" stroke="#1b2340" stroke-width="2.5"/><path d="M'+x+' 118h7l-2 20h-5zM'+(x+22)+' 118h-7l2 20h5z" fill="'+col('jendela')+'"/><path d="M'+(x+11)+' 118v20" stroke="#1b2340" stroke-width="1.5"/></g>':
      '<rect x="'+x+'" y="118" width="22" height="20" fill="#3a3530" stroke="#1b2340" stroke-width="2.5"/><path d="M'+(x-2)+' 122l26 12M'+(x-2)+' 134l26-12" stroke="#a0642d" stroke-width="4"/>'};
    o+=win(146)+win(202)+'</g>';
    if(has('lampu'))o+='<g'+nw('lampu')+'><circle cx="234" cy="140" r="14" fill="#ffd84d" opacity=".35"/><path d="M234 176v-30" stroke="#1b2340" stroke-width="3"/><rect x="228" y="134" width="12" height="12" rx="3" fill="#fff6a8" stroke="#1b2340" stroke-width="2"/></g>';
    // path
    if(has('jalan')){o+='<g'+nw('jalan')+'>';[[184,184,12],[180,198,13],[187,212,14],[181,228,15]].forEach(function(p){o+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+p[2]+'" ry="5" fill="#d8d2c8" stroke="#1b2340" stroke-width="1.8"/>'});o+='</g>'}
    // flowers
    if(has('bunga')){var fl=col('bunga');o+='<g'+nw('bunga')+'>';[104,118,132,244,258,272].forEach(function(x,k){var y=k%2?198:204;o+='<path d="M'+x+' '+(y+10)+'v-8" stroke="#2a7a22" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+fl+'" stroke="#1b2340" stroke-width="1.3"/><circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#fff6a8"/>'});o+='</g>'}
    // pond, bridge, fountain (right)
    if(has('kolam'))o+='<g'+nw('kolam')+'><ellipse cx="312" cy="212" rx="40" ry="15" fill="#4d96ff" stroke="#1b2340" stroke-width="2.5"/><path d="M292 210q6-4 12 0M318 216q6-4 12 0" stroke="#cfe9ff" stroke-width="2" fill="none"/><path d="M300 214l-6 3 6 3z" fill="#ff9a3d"/></g>';
    else o+='<ellipse cx="312" cy="212" rx="34" ry="12" fill="#a0784f" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="5 4"/>';
    if(has('jembatan'))o+='<g'+nw('jembatan')+'><path d="M276 214q36-26 72 0" fill="none" stroke="#1b2340" stroke-width="7"/><path d="M276 214q36-26 72 0" fill="none" stroke="#c98a3c" stroke-width="4"/><path d="M286 206v-8M300 200v-8M312 198v-8M324 200v-8M338 206v-8" stroke="#8a5a2b" stroke-width="2"/></g>';
    if(has('mancur'))o+='<g'+nw('mancur')+'><path d="M296 178h32l-4 10h-24z" fill="#d8d2c8" stroke="#1b2340" stroke-width="2"/><path d="M312 178v-16" stroke="#9fd8ff" stroke-width="4"/><path d="M312 162q-10 2-12 14M312 162q10 2 12 14" stroke="#9fd8ff" stroke-width="2.5" fill="none"/></g>';
    // adventurer's camp (bottom left): tent, campfire, treasure chest
    if(has('tenda')){var tc=col('tenda');o+='<g'+nw('tenda')+'><path d="M34 182L6 224h56z" fill="'+tc+'" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 182L24 224h20z" fill="#ffe3a3" stroke="#1b2340" stroke-width="2" stroke-linejoin="round"/><path d="M34 196l-5 28h10z" fill="#5a3a1a"/><path d="M34 183v-7" stroke="#1b2340" stroke-width="2.5" stroke-linecap="round"/><path d="M12 216l-8 10M56 216l8 10" stroke="#1b2340" stroke-width="1.5"/></g>'}
    if(has('unggun'))o+='<g'+nw('unggun')+'><circle cx="82" cy="216" r="16" fill="#ffd84d" opacity=".28"/><path d="M72 228l20-6M72 222l20 6" stroke="#1b2340" stroke-width="6" stroke-linecap="round"/><path d="M72 228l20-6M72 222l20 6" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><path d="M82 200q9 9 7 17q-1 7-7 7t-7-7q0-5 3-8q0 4 2 5q-2-7 2-14z" fill="#ff7b2c" stroke="#1b2340" stroke-width="1.8" stroke-linejoin="round"/><path d="M82 212q4 4 3 7q-1 3-3 3t-3-3q0-3 3-7z" fill="#ffd84d"/></g>';
    if(has('harta'))o+='<g'+nw('harta')+'><path d="M105 222q0-8 13-8t13 8z" fill="#c98a3c" stroke="#1b2340" stroke-width="2"/><path d="M108 222q2-4 5-2q3-4 6 0q4-3 8 2z" fill="#ffd84d" stroke="#b98b00" stroke-width="1"/><rect x="105" y="222" width="26" height="12" rx="2" fill="#a0642d" stroke="#1b2340" stroke-width="2"/><rect x="115" y="220" width="6" height="7" rx="1" fill="#ffd84d" stroke="#1b2340" stroke-width="1.3"/></g>';
    // weeds until cleared
    if(!has('rumput'))[[20,200],[70,214],[130,222],[220,206],[250,226],[96,186],[280,190],[330,236],[160,232]].forEach(function(p){o+='<path d="M'+p[0]+' '+p[1]+'l-5-12M'+p[0]+' '+p[1]+'l1-14M'+p[0]+' '+p[1]+'l6-11" stroke="#7a6a2a" stroke-width="2.5" stroke-linecap="round"/>'});
    // Pipo in the garden, wearing the outfit from Toko Pipo
    o+='<g transform="translate(130 176) scale(.62)">'+R.dress(R.PIPO).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>';
    return o+'</svg>';
  }

  var css='.tm{background:#fff;border:4px solid var(--edge,#1b2340);border-radius:24px;box-shadow:0 8px 0 var(--edge,#1b2340);overflow:hidden;margin-top:18px}'+
   '.tm .sc svg{display:block;width:100%;height:auto}.tm .bar{padding:10px 14px 14px}.tm h2{margin:0;font:800 22px/1.1 "Baloo 2",Nunito,sans-serif;display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
   '.tm h2 .st{margin-left:auto;font-size:18px;background:#fff3c4;border:3px solid #c9a514;border-radius:14px;padding:2px 10px;color:#7a5a00}'+
   '.tm .sub{font-weight:700;color:#5a6390;font-size:14px;margin:2px 0 8px}.tm .pbar{margin:4px 0 10px}'+
   '.tm .go{width:100%;font:800 18px Nunito,sans-serif;border:3px solid #1b2340;border-radius:16px;padding:12px;min-height:52px;cursor:pointer;background:#ffd84d;color:#3d2f00;box-shadow:0 4px 0 #1b2340}'+
   '.tm .go:disabled{background:#e4e7f2;color:#5a6390;box-shadow:none;cursor:default}.tm .how{font-size:13px;color:#5a6390;font-weight:700;margin-top:8px}'+
   '.tm-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.tm-pick button{border:3px solid #1b2340;border-radius:14px;background:#f6f8ff;padding:8px 4px;font:800 14px Nunito,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;color:#18204a}'+
   '.tm-pick i{width:40px;height:40px;border-radius:50%;border:3px solid #1b2340;display:block}'+
   '@media(prefers-reduced-motion:no-preference){.tm-new{animation:tmpop .9s cubic-bezier(.2,1.6,.4,1);transform-box:fill-box;transform-origin:center bottom}@keyframes tmpop{from{transform:scale(.2);opacity:0}}'+
   '.tm-fall{animation:tmfall 6s linear infinite}@keyframes tmfall{from{transform:translateY(-20px)}to{transform:translateY(140px);opacity:0}}}';
  function addCss(){if(document.getElementById('tm-css'))return;var st=document.createElement('style');st.id='tm-css';st.textContent=css;document.head.appendChild(st)}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  function render(el,fresh){
    addCss();var t=tema(),nx=next(),st=stars(),a=nx?nx.area:AREAS[AREAS.length-1],done=a.steps.filter(function(x){return x.id in H().built}).length;
    el.className='tm';
    el.innerHTML='<div class="sc">'+scene(fresh)+'</div><div class="bar"><h2>Taman Pipo<span class="st">★ '+st+'</span></h2>'+
      '<div class="sub">Tema minggu ini: '+esc(t.n)+' · '+(nx?esc(a.n)+' '+done+'/'+a.steps.length:'Semua bagian selesai!')+'</div>'+
      '<div class="pbar"><i style="width:'+Math.round(100*done/a.steps.length)+'%"></i></div>'+
      (nx?'<button class="go" id="tm-go"'+(st<nx.c?' disabled':'')+'>'+(st<nx.c?'Butuh ★'+nx.c+' untuk: '+esc(nx.n):'Kerjakan: '+esc(nx.n)+' · ★'+nx.c)+'</button>':
       '<button class="go" disabled>Bagian taman baru datang di pembaruan mingguan</button>')+
      '<div class="how">Dapat ★ dari latihan biasa: 1 latihan selesai = ★1, nilai 80 ke atas = ★1 lagi, ikut event = ★1.</div></div>';
    var go=el.querySelector('#tm-go');if(go)go.onclick=function(){if(!nx.v){doBuild(el,nx,0);return}pick(el,nx)};
  }
  function pick(el,step){
    var ov=document.createElement('div');ov.className='hd-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');R.css();
    ov.innerHTML='<div class="hd-box"><h2>'+esc(step.n)+'</h2><p>Pilih gaya yang kamu suka:</p><div class="tm-pick">'+step.v.map(function(v,k){return '<button data-k="'+k+'"><i style="background:'+v[1]+'"></i>'+esc(v[0])+'</button>'}).join('')+'</div><button class="hd-btn hd-no" id="tm-x">Nanti saja</button></div>';
    document.body.appendChild(ov);addCss();
    Array.prototype.forEach.call(ov.querySelectorAll('.tm-pick button'),function(b){b.onclick=function(){ov.remove();doBuild(el,step,+b.dataset.k)}});
    ov.querySelector('#tm-x').onclick=function(){ov.remove()};
  }
  function doBuild(el,step,v){if(!build(step,v))return;render(el,step.id);
    try{var c=new (window.AudioContext||window.webkitAudioContext)(),g=c.createGain();g.gain.value=.07;g.connect(c.destination);[523,659,784,1047].forEach(function(f,i){var o=c.createOscillator();o.frequency.value=f;o.connect(g);o.start(c.currentTime+i*.09);o.stop(c.currentTime+i*.09+.12)})}catch(e){}
    setTimeout(function(){R.celebrate(true);if(window.TAMAN.onchange)TAMAN.onchange()},900)}

  window.TAMAN={render:render,tema:tema,TEMA:TEMA,AREAS:AREAS,stars:stars,scene:scene};
})();

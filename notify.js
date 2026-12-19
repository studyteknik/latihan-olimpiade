// Sends a short note to the parent's phone through ntfy (https://ntfy.sh).
// Messages wait in a queue on this device if sending fails, and are sent later.
(function(){
  var TOPIC='latihan-687a2c750d042e0c', QK='lat-notif-queue', LK='lat-notif-last';
  function load(){try{return JSON.parse(localStorage.getItem(QK)||'[]')}catch(e){return[]}}
  function store(q){try{localStorage.setItem(QK,JSON.stringify(q.slice(-30)))}catch(e){}}
  function last(s){try{localStorage.setItem(LK,new Date().toLocaleString('id-ID')+' · '+s)}catch(e){}}
  function send(m){
    return fetch('https://ntfy.sh/'+TOPIC+'?title='+encodeURIComponent(m.t)+'&tags='+encodeURIComponent(m.g||''),{method:'POST',body:m.b,mode:'cors',cache:'no-store'})
      .then(function(r){return r.text().then(function(t){last((r.ok?'terkirim ':'gagal ')+r.status+(r.ok?'':' '+t.slice(0,120)));return r.ok})})
      .catch(function(e){last('gagal: '+(e&&e.message||e));return false});
  }
  var busy=false;
  function flush(){
    if(busy)return;var q=load();if(!q.length)return;busy=true;
    send(q[0]).then(function(ok){busy=false;if(ok){var q2=load();q2.shift();store(q2);flush()}});
  }
  window.notifyParent=function(title,body,tags){var q=load();q.push({t:title,b:body,g:tags||''});store(q);flush()};
  window.notifyTest=function(){return send({t:'Tes notifikasi latihan',b:'Kalau pesan ini masuk, notifikasi dari iPad sudah tersambung.',g:'white_check_mark'}).then(function(){return localStorage.getItem(LK)})};
  window.notifyStatus=function(){return {last:localStorage.getItem(LK),queued:load().length}};
  addEventListener('online',flush);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')flush()});
  setTimeout(flush,1500);setInterval(flush,30000);
})();

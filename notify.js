// Sends a short note to the parent's phone through ntfy (https://ntfy.sh).
// Messages wait in a queue on this device if there is no internet, and are sent later.
(function(){
  var TOPIC='latihan-687a2c750d042e0c', QK='lat-notif-queue';
  function load(){try{return JSON.parse(localStorage.getItem(QK)||'[]')}catch(e){return[]}}
  function store(q){try{localStorage.setItem(QK,JSON.stringify(q.slice(-30)))}catch(e){}}
  var busy=false;
  function flush(){
    if(busy)return;var q=load();if(!q.length)return;busy=true;var m=q[0];
    fetch('https://ntfy.sh/'+TOPIC+'?title='+encodeURIComponent(m.t)+'&tags='+encodeURIComponent(m.g||''),{method:'POST',body:m.b,keepalive:true})
      .then(function(r){busy=false;if(r.ok){var q2=load();q2.shift();store(q2);flush()}})
      .catch(function(){busy=false});
  }
  window.notifyParent=function(title,body,tags){var q=load();q.push({t:title,b:body,g:tags||''});store(q);flush()};
  addEventListener('online',flush);setTimeout(flush,2000);setInterval(flush,60000);
})();

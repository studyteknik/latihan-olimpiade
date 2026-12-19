// Sends a short email to the parent through FormSubmit (https://formsubmit.co), using the form's random alias.
// Messages wait in a queue on this device if sending fails, and are sent later.
(function(){
  var FORM='0453383534749e4b10d6472ae80a3939', QK='lat-notif-queue', LK='lat-notif-last';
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
  window.notifyParent=function(title,body,tags){var q=load();q.push({t:title,b:body,g:tags||''});store(q);flush()};
  window.notifyTest=function(){return send({t:'Tes notifikasi latihan',b:'Kalau email ini masuk, notifikasi dari iPad sudah tersambung.',g:'white_check_mark'}).then(function(){return localStorage.getItem(LK)})};
  window.notifyStatus=function(){return {last:localStorage.getItem(LK),queued:load().length}};
  addEventListener('online',flush);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')flush()});
  setTimeout(flush,1500);setInterval(flush,30000);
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

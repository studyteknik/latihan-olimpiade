// Background music while the child answers questions. Original tunes written for this site and
// played live by the browser (Web Audio), so there is no music file to download.
// bgm.start('main'|'boss') starts or keeps playing, bgm.stop() stops. The child can switch music
// off with the music button; the choice is kept in localStorage 'lat-music'.
(function(){
  var KEY='lat-music', ac=null, out=null, timer=null, step=0, next=0, tune=null, want=null;
  var R=null; // rest
  // Each tune: tempo, 8 bars of 8 eighth notes (MIDI numbers), and one bass root per bar.
  var TUNES={
    // "Pulau Ceria": bright, light, calm enough to think
    main:{bpm:112,lead:[
      76,79,84,79, 76,79,81,79,  74,79,83,79, 74,77,76,74,
      72,76,81,76, 72,76,79,76,  77,81,84,81, 79,77,76,74,
      76,79,84,79, 76,79,81,79,  74,79,83,79, 74,77,76,74,
      72,76,81,76, 79,R,76,R,    77,76,74,R, 72,R,R,R],
      bass:[48,43,45,41,48,43,45,43]},
    // "Monster Bos": a little more tense for the timed boss Latihan, still quiet
    boss:{bpm:100,lead:[
      69,R,72,76, 74,72,71,R,   65,R,69,72, 71,69,67,R,
      67,R,72,76, 79,77,76,R,   67,R,71,74, 76,74,71,R,
      69,R,72,76, 81,79,76,R,   65,R,69,72, 77,76,72,R,
      67,72,76,79, 77,76,74,72, 71,R,74,R, 69,R,R,R],
      bass:[45,41,48,43,45,41,48,40]}
  };
  function enabled(){try{return localStorage.getItem(KEY)!=='0'}catch(e){return true}}
  function hz(n){return 440*Math.pow(2,(n-69)/12)}
  function tone(t,n,dur,type,vol,cut){
    var o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
    o.type=type;o.frequency.value=hz(n);f.type='lowpass';f.frequency.value=cut;
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(f);f.connect(g);g.connect(out);o.start(t);o.stop(t+dur+0.05)}
  function tick(){
    var e=60/tune.bpm/2; // one eighth note
    while(next<ac.currentTime+0.25){
      var i=step%tune.lead.length,n=tune.lead[i],bar=Math.floor(i/8);
      if(n!==R)tone(next,n,e*0.9,'square',0.05,1600);
      if(i%2===0)tone(next,tune.bass[bar]+(i%4===2?12:0),e*1.6,'triangle',0.09,900);
      next+=e;step++}
  }
  function play(kind){
    if(!enabled())return;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    try{
      if(!ac){ac=new AC();out=ac.createGain();out.gain.value=0.55;out.connect(ac.destination)}
      if(ac.state==='suspended')ac.resume();
      if(timer&&tune===TUNES[kind])return;
      clearInterval(timer);tune=TUNES[kind]||TUNES.main;step=0;next=ac.currentTime+0.1;tick();timer=setInterval(tick,80);
    }catch(e){}
  }
  function halt(){clearInterval(timer);timer=null;tune=null}
  window.bgm={
    start:function(kind){want=kind||'main';play(want)},
    stop:function(){want=null;halt()},
    enabled:enabled,
    toggle:function(){var on=!enabled();try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}if(on&&want)play(want);else halt();return on}
  };
  document.addEventListener('visibilitychange',function(){if(document.hidden)halt();else if(want)play(want)});
  addEventListener('pagehide',halt);
})();

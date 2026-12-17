(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  // live London clock
  var clk=$('[data-clock]');
  if(clk){var tick=function(){var d=new Date();clk.textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'})+' · London '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/London'})};tick();setInterval(tick,15000)}
  // search
  var dlg=$('#search'),q=$('#q'),res=$('#results'),lab=$('#resultLabel'),idx=null;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(){if(!idx)return;var v=q.value.trim().toLowerCase();var list=v?idx.filter(function(r){return(r.k+' '+r.h).toLowerCase().indexOf(v)>-1}).slice(0,8):idx.slice(0,5);
    lab.textContent=v?(list.length?list.length+' matching articles':'Nothing yet for "'+q.value+'". Try another word.'):'Popular right now';
    res.innerHTML=list.map(function(r){return '<a class="card" href="'+esc(r.u)+'"><span class="k">'+esc(r.k)+'</span><span class="h">'+esc(r.h)+'</span></a>'}).join('')}
  function openSearch(){if(!dlg)return;dlg.classList.add('open');q.focus();if(!idx){fetch('/search.json').then(function(r){return r.json()}).then(function(d){idx=d;render()}).catch(function(){lab.textContent='Search is not available right now.'})}else render()}
  function closeSearch(){dlg.classList.remove('open');q.value=''}
  $$('[data-open-search]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();closeDrawer();openSearch()})});
  if(dlg){$('[data-close-search]').addEventListener('click',closeSearch);dlg.addEventListener('click',function(e){if(e.target===dlg)closeSearch()});q.addEventListener('input',render);dlg.addEventListener('keydown',function(e){if(e.key==='Escape')closeSearch()})}
  // drawer
  var dr=$('#drawer');
  function closeDrawer(){if(dr)dr.classList.remove('open')}
  $$('[data-open-menu]').forEach(function(b){b.addEventListener('click',function(){dr.classList.add('open')})});
  if(dr){$('[data-close-menu]').addEventListener('click',closeDrawer);dr.addEventListener('click',function(e){if(e.target===dr)closeDrawer()});dr.addEventListener('keydown',function(e){if(e.key==='Escape')closeDrawer()})}
  // top stories tabs
  $$('[data-tab]').forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-tab');$$('[data-tab]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$$('[data-list]').forEach(function(l){l.hidden=l.getAttribute('data-list')!==t})})});
  // newsletter
  $$('form[data-news]').forEach(function(f){var hint=$('.hint',f.parentNode);f.addEventListener('submit',function(e){e.preventDefault();var em=$('input',f).value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){hint.textContent='Please enter a full email address, like you@example.com.';hint.classList.add('err');return}
    var ok=document.createElement('div');ok.className='done';ok.setAttribute('role','status');
    ok.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFB59E" stroke-width="2.4" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg><span><strong style="font:600 20px/1.2 Newsreader,Georgia,serif;display:block">You are on the list.</strong><span style="font:400 14px/1.4 Inter,sans-serif;color:#D8D4CB">The first issue of The Stack goes to '+esc(em)+' this Friday.</span></span>';
    f.replaceWith(ok);if(hint)hint.remove()})});
  // article
  var bar=$('.progress');
  if(bar){var onS=function(){var d=document.documentElement,m=d.scrollHeight-innerHeight;bar.style.width=(m>0?Math.min(100,scrollY/m*100):0)+'%'};addEventListener('scroll',onS,{passive:true});onS()}
  var body=$('.body');
  if(body){var fs=+(store.get('ss-fs')||19);var setFs=function(){body.style.setProperty('--fs',fs+'px');store.set('ss-fs',fs)};setFs();
    $$('[data-size]').forEach(function(b){b.addEventListener('click',function(){fs=Math.max(16,Math.min(24,fs+(+b.getAttribute('data-size'))));setFs()})})}
  var save=$('[data-save]');
  if(save){var key='ss-saved-'+location.pathname;var paint=function(on){save.classList.toggle('on',on);save.setAttribute('aria-pressed',on);$('span',save).textContent=on?'Saved':'Save';$('path',save).setAttribute('fill',on?'currentColor':'none')};paint(store.get(key)==='1');
    save.addEventListener('click',function(){var on=store.get(key)!=='1';store.set(key,on?'1':'0');paint(on)})}
  function flash(btn,txt,cls){var old=btn.innerHTML;btn.textContent=txt;if(cls)btn.classList.add(cls);setTimeout(function(){btn.innerHTML=old;if(cls)btn.classList.remove(cls)},2000)}
  $$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=$(b.getAttribute('data-copy')).innerText;try{navigator.clipboard.writeText(t)}catch(e){}flash(b,'Copied','ok')})});
  var sh=$('[data-share]');
  if(sh)sh.addEventListener('click',function(){if(navigator.share){navigator.share({title:document.title,url:location.href}).catch(function(){})}else{try{navigator.clipboard.writeText(location.href)}catch(e){}flash(sh,'Link copied')}});
  $$('[data-vote]').forEach(function(b){b.addEventListener('click',function(){var box=b.closest('.vote');box.innerHTML='<span role="status">'+(b.getAttribute('data-vote')==='yes'?'Thanks. We update this guide every month.':'Thanks for telling us. We read every reply and fix what is missing.')+'</span>'})});
  // section filter
  var grid=$('[data-grid]');
  if(grid){var cards=$$('a',grid),shown=6,job='all',more=$('[data-more]'),cnt=$('[data-count]'),ttl=$('[data-gridtitle]');
    var apply=function(){var list=cards.filter(function(c){return job==='all'||c.getAttribute('data-job')===job});cards.forEach(function(c){c.hidden=true});list.slice(0,shown).forEach(function(c){c.hidden=false});
      cnt.textContent=list.length+(list.length===1?' guide':' guides');more.hidden=list.length<=shown;ttl.textContent=job==='all'?ttl.getAttribute('data-default'):'AI guides for '+$('.chip.on').textContent.toLowerCase()};
    $$('.chip').forEach(function(c){c.addEventListener('click',function(){$$('.chip').forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});job=c.getAttribute('data-job');shown=6;apply()})});
    more.addEventListener('click',function(){shown+=6;apply()});apply()}
})();

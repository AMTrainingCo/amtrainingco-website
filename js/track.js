/* Visitor counting for Google Analytics (G-JZYD002LBW). Loads before the Google tag on every page.
   Skip your own visits: open amtrainingco.com/?skip=me once in each browser. Undo: ?skip=off */
(function(){
  var KEY='am-skip-count',ask=(/[?&]skip=(me|off)(&|$)/.exec(location.search)||[])[1],skip=false;
  try{
    if(ask==='me')localStorage.setItem(KEY,'1');
    if(ask==='off')localStorage.removeItem(KEY);
    skip=localStorage.getItem(KEY)==='1';
  }catch(e){}
  if(skip||navigator.webdriver||!/(^|\.)amtrainingco\.com$/.test(location.hostname))window['ga-disable-G-JZYD002LBW']=true;

  function send(name){if(typeof window.gtag==='function')window.gtag('event',name)}

  /* Which part of the page a button sits in */
  function place(a){
    if(a.closest('.topbar'))return'top_strip';
    if(a.closest('.mbar'))return'phone_bar';
    if(a.closest('header'))return'menu';
    if(a.closest('footer.foot'))return'footer';
    if(a.closest('#gp'))return'guide_popup';
    return section(a.closest('section'))||'page';
  }
  function section(s){return s?(s.id||s.className.replace(/\bsection\b/,'').trim().split(/\s+/)[0]).replace(/-/g,'_'):''}

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,button');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('forms.gle')>-1){send('apply_click');send('apply_from_'+place(a))}
    else if(h.indexOf('calendar.app.google')>-1)send('call_click');
    else if(h.indexOf('bckd.co')>-1)send('shop_click');
    else if(a.id==='copy-code')send('copy_discount_code');
  });
  document.addEventListener('submit',function(e){if(e.target.id==='gp-form')send('guide_signup')});

  document.addEventListener('DOMContentLoaded',function(){
    if('IntersectionObserver' in window){
      var o=new IntersectionObserver(function(es){es.forEach(function(x){
        if(x.isIntersecting){o.unobserve(x.target);send('saw_'+section(x.target))}
      })},{rootMargin:'-50% 0px -49% 0px'});
      document.querySelectorAll('section').forEach(function(s){if(section(s))o.observe(s)});
    }
    if(ask){
      var d=document.createElement('div');
      d.setAttribute('role','status');
      d.textContent=ask==='me'?(skip?'Done. Visits from this browser are not counted.':'This browser would not save the setting.'):'Visits from this browser are counted again.';
      d.style.cssText='position:fixed;left:16px;right:16px;top:90px;z-index:9999;max-width:420px;margin:auto;padding:16px 20px;border-radius:12px;background:#0A141C;color:#fff;font:600 16px/1.4 Poppins,sans-serif;text-align:center';
      document.body.appendChild(d);setTimeout(function(){d.remove()},8000);
    }
  });
})();

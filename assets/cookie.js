/* TealKin — banner de cookies / aviso. Ligero, se recuerda en localStorage. */
(function(){
  var KEY='tk-cookie-ok';
  try{ if(localStorage.getItem(KEY)==='1') return; }catch(e){}
  var es=(document.documentElement.lang||'').toLowerCase().indexOf('es')===0;
  var aviso = es ? '/es/aviso-de-privacidad' : '/privacy';
  var txt = es
    ? 'Este sitio usa cookies y análisis para mejorar la experiencia. Puedes rechazarlas desde tu navegador.'
    : 'This site uses cookies and analytics to improve your experience. You can reject them in your browser.';
  var linkTxt = es ? 'Aviso de privacidad' : 'Privacy notice';
  var btnTxt = es ? 'Entendido' : 'Got it';

  var css='#tk-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:760px;margin:0 auto;'
    +'background:rgba(13,19,17,.97);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);border-radius:10px;'
    +'padding:16px 18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;'
    +"font-family:'Inter',system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.4)}"
    +'#tk-cookie p{margin:0;flex:1;min-width:220px;font-size:13px;line-height:1.5;color:#d6dcd6}'
    +'#tk-cookie a{color:#2dbfad;text-decoration:none;border-bottom:1px solid rgba(45,191,173,.4)}'
    +"#tk-cookie button{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:600;font-size:13px;"
    +'background:#2dbfad;color:#05100e;border:none;border-radius:4px;padding:10px 20px;cursor:pointer;white-space:nowrap}'
    +'#tk-cookie button:hover{background:#f3efe6}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var bar=document.createElement('div');bar.id='tk-cookie';
  bar.innerHTML='<p>'+txt+' <a href="'+aviso+'">'+linkTxt+'</a></p><button type="button">'+btnTxt+'</button>';
  function show(){document.body.appendChild(bar);}
  if(document.body) show(); else document.addEventListener('DOMContentLoaded',show);
  bar.querySelector('button').addEventListener('click',function(){
    try{localStorage.setItem(KEY,'1');}catch(e){}
    bar.remove();
  });
})();

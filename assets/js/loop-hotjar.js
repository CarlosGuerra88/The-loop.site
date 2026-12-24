// The Loop • Hotjar. Loads only after the visitor accepts recordings. Shared by the site and blog notices.
(() => {
  'use strict';
  if (window.tlHotjar) return;
  const key = 'tl_hotjar_v1', id = 6858310, version = 6;
  // Text that repeats what the visitor typed. Hotjar already masks the fields themselves.
  const personal = '#mensaje,.done,output,.math,[aria-live],[role="status"],.pass,.program-list,input,textarea,select';
  let choice = null, started = false;
  try { choice = localStorage.getItem(key); } catch {}
  function start() {
    if (started) return;
    started = true;
    document.querySelectorAll(personal).forEach(el => el.setAttribute('data-hj-suppress',''));
    window.hj = window.hj || function(){(window.hj.q = window.hj.q || []).push(arguments)};
    window._hjSettings = {hjid:id,hjsv:version};
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://static.hotjar.com/c/hotjar-'+id+'.js?sv='+version;
    document.head.appendChild(s);
  }
  function forget() {
    const root = location.hostname.replace(/^www\./,'');
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n.startsWith('_hj')).forEach(n => {
      ['',';domain='+location.hostname,';domain=.'+root].forEach(d => { document.cookie = n+'=;path=/;max-age=0'+d; });
    });
    ['localStorage','sessionStorage'].forEach(name => {
      try { Object.keys(window[name]).filter(k => k.startsWith('_hj')).forEach(k => window[name].removeItem(k)); } catch {}
    });
  }
  function apply(value) {
    choice = value;
    if (value === 'yes') start();
    else {
      forget();
      // Hotjar has no off switch once running, so a reload ends the recording.
      if (started) location.reload();
    }
  }
  window.tlHotjar = {
    choice: () => choice,
    active: () => started,
    save(allow) {
      const value = allow ? 'yes' : 'no';
      try { localStorage.setItem(key,value); } catch {}
      apply(value);
    }
  };
  window.addEventListener('storage',e => { if (e.key === key || e.key === null) apply(e.newValue); });
  if (choice === 'yes') start();
})();

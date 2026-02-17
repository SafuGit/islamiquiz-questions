(async function(){
  try {
    const res = await fetch('./assets.json', {cache: 'no-store'});
    const assets = await res.json();

    (assets.css || []).forEach(href => {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      document.head.appendChild(l);
    });

    for (const src of (assets.js || [])) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.type = 'module';
        s.src = src;
        s.onload = () => resolve();
        s.onerror = (e) => reject(e);
        document.body.appendChild(s);
      });
    }

    if (window.initApp) {
      window.initApp();
    }
  } catch (err) {
    console.error('Asset loader failed', err);
  }
})();

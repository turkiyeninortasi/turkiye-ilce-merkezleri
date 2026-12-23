/**
 * Türkiye İlçe Merkezi Widget
 * Kullanım: <div class="ilce-widget" data-ilce="Kadıköy" data-il="İstanbul"></div>
 *           <script src="https://turkiyeninortasi.github.io/turkiye-ilce-merkezleri/widget.js"></script>
 */
(function(){
  'use strict';
  const DATA_URL = 'https://raw.githubusercontent.com/turkiyeninortasi/turkiye-ilce-merkezleri/main/data/turkiye_ilceler.json';
  let _cache = null;

  async function getData(){
    if(_cache) return _cache;
    const r = await fetch(DATA_URL);
    _cache = await r.json();
    return _cache;
  }

  function latS(v){ return Math.abs(v).toFixed(4)+'°'+(v>=0?'N':'S'); }
  function lonS(v){ return Math.abs(v).toFixed(4)+'°'+(v>=0?'E':'W'); }

  async function render(el){
    const ilce = el.getAttribute('data-ilce')||'';
    const il   = el.getAttribute('data-il')||'';
    const tema = el.getAttribute('data-tema')||'koyu';
    const harita = el.getAttribute('data-harita')!=='false';

    if(!ilce){ el.innerHTML='<p style="color:red;font-size:.8rem">data-ilce gerekli</p>'; return; }

    const d = await getData();
    const data = d.ilceler.find(i=>i.ilce===ilce&&(!il||i.il===il));
    if(!data){ el.innerHTML=`<p style="color:red;font-size:.8rem">${ilce} bulunamadı</p>`; return; }

    const bg   = tema==='koyu' ? '#1a1430' : '#ffffff';
    const text = tema==='koyu' ? '#f0e8ff' : '#1a0a2e';
    const muted= tema==='koyu' ? '#b8a8d8' : '#6b6080';
    const gold = '#fbbf24';
    const acc  = '#a855f7';

    el.innerHTML = `
      <div style="background:${bg};border:1px solid #2d2050;border-radius:12px;overflow:hidden;font-family:-apple-system,sans-serif;max-width:360px">
        <div style="background:linear-gradient(135deg,#7c3aed,#a855f7);padding:.85rem 1rem;display:flex;align-items:center;gap:.7rem">
          <div>
            <div style="color:rgba(255,255,255,.75);font-size:.68rem;text-transform:uppercase;letter-spacing:.5px">${data.il} İlçesi</div>
            <div style="color:#fff;font-weight:700;font-size:1rem">${data.ilce}</div>
          </div>
        </div>
        <div style="padding:.9rem 1rem">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-bottom:.7rem">
            <div style="background:rgba(168,85,247,.08);border-radius:8px;padding:.6rem;text-align:center">
              <div style="font-size:.6rem;color:${muted};text-transform:uppercase;letter-spacing:.4px">Enlem</div>
              <div style="font-family:monospace;color:${gold};font-weight:700;margin-top:2px">${latS(data.latitude)}</div>
            </div>
            <div style="background:rgba(168,85,247,.08);border-radius:8px;padding:.6rem;text-align:center">
              <div style="font-size:.6rem;color:${muted};text-transform:uppercase;letter-spacing:.4px">Boylam</div>
              <div style="font-family:monospace;color:${gold};font-weight:700;margin-top:2px">${lonS(data.longitude)}</div>
            </div>
          </div>
          <div style="display:flex;gap:.5rem">
            <a href="${data.google_maps}" target="_blank" rel="noopener"
               style="flex:1;background:${acc};color:#fff;padding:.5rem;border-radius:7px;text-decoration:none;font-size:.78rem;font-weight:600;text-align:center;display:block">
              📍 Google Maps
            </a>
            <a href="${data.openstreetmap}" target="_blank" rel="noopener"
               style="flex:1;background:rgba(168,85,247,.1);color:${acc};border:1px solid rgba(168,85,247,.2);padding:.5rem;border-radius:7px;text-decoration:none;font-size:.78rem;font-weight:600;text-align:center;display:block">
              🗺 OSM
            </a>
          </div>
          <div style="margin-top:.5rem;text-align:center;font-size:.65rem;color:${muted}">
            <a href="https://turkiyeninortasi.github.io/turkiye-ilce-merkezleri" target="_blank" style="color:${muted};text-decoration:none">turkiyeninortasi.github.io/turkiye-ilce-merkezleri</a>
          </div>
        </div>
      </div>`;
  }

  function init(){
    document.querySelectorAll('.ilce-widget').forEach(render);
    new MutationObserver(muts=>muts.forEach(m=>m.addedNodes.forEach(n=>{
      if(n.nodeType===1){
        if(n.classList&&n.classList.contains('ilce-widget')) render(n);
        n.querySelectorAll&&n.querySelectorAll('.ilce-widget').forEach(render);
      }
    }))) .observe(document.body,{childList:true,subtree:true});
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();

  window.TurkiyeIlce = { getData, version:'1.0.0' };
})();

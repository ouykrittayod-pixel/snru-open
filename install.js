/* แถบชวนติดตั้งเป็นแอป (มือถือเท่านั้น)
 * Android/Chrome: ปุ่ม "ติดตั้ง" กดครั้งเดียว
 * iPhone/iPad: บอกวิธี แชร์ → เพิ่มไปยังหน้าจอโฮม (Apple ไม่มีปุ่มติดตั้งให้)
 * LINE/Facebook/IG: เปิดในเบราว์เซอร์ก่อน
 * ติดตั้งแล้ว / เปิดจากไอคอน → ไม่ขึ้น · กดปิด → ไม่ขึ้นอีก 3 วัน */
(function () {
  var ua = navigator.userAgent, KEY = 'snru_inst_' + location.pathname;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (standalone) return;
  var touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 1;
  if (!touch) return;   // คอม / จอทีวี ไม่ต้องชวน
  try { if (Date.now() - (Number(localStorage.getItem(KEY)) || 0) < 3 * 864e5) return; } catch (e) {}
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inapp = /Line\/|FBAN|FBAV|FB_IAB|Instagram|Messenger|TikTok|Twitter/i.test(ua);
  var t = document.querySelector('meta[name=apple-mobile-web-app-title]');
  var name = t ? t.content : 'แอป';
  var icon = (document.querySelector('link[rel=apple-touch-icon]') || {}).href || '';
  var dp = null, box = null;

  var css = '#inst{position:fixed;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9;display:flex;align-items:center;gap:12px;' +
    'background:#fff;color:#14211A;border-radius:18px;padding:12px 12px 12px 12px;box-shadow:0 10px 32px rgba(0,0,0,.35);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;' +
    'max-width:520px;margin:0 auto;transform:translateY(140%);transition:transform .35s cubic-bezier(.2,.9,.3,1)}' +
    '#inst.on{transform:none}#inst img{width:48px;height:48px;border-radius:12px;flex:none}' +
    '#inst .tx{flex:1;min-width:0;display:flex;flex-direction:column}#inst .tx span{font-size:13.5px;color:#4E5C54}' +
    '#inst .sh{display:inline-block;width:15px;height:17px;vertical-align:-3px;margin:0 2px}' +
    '#inst .go{flex:none;border:0;border-radius:999px;background:#17763A;color:#fff;font:inherit;font-weight:700;padding:9px 16px;cursor:pointer}' +
    '#inst .x{flex:none;width:32px;height:32px;border:0;border-radius:50%;background:#EEF1EF;color:#4E5C54;font-size:18px;line-height:32px;cursor:pointer;padding:0}' +
    '#inst .ar{position:absolute;left:50%;bottom:-9px;width:18px;height:18px;margin-left:-9px;background:#fff;transform:rotate(45deg)}' +
    '@media (prefers-reduced-motion:reduce){#inst{transition:none}}';
  var SHARE = '<svg class="sh" viewBox="0 0 15 17" fill="none" stroke="#1A73E8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 1v10M4 4.5 7.5 1 11 4.5"/><path d="M5 7H2.5v9h10V7H10"/></svg>';

  function hide(remember) {
    if (remember) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
    if (box) { box.classList.remove('on'); setTimeout(function () { if (box && box.parentNode) box.parentNode.removeChild(box); box = null; }, 400); }
  }
  function show(title, sub, btn, arrow) {
    if (box) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'inst'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', title);
    box.innerHTML = (icon ? '<img src="' + icon + '" alt="">' : '') + '<div class="tx"><b>' + title + '</b><span>' + sub + '</span></div>' +
      (btn ? '<button class="go">' + btn + '</button>' : '') + '<button class="x" aria-label="ปิด">×</button>' + (arrow ? '<i class="ar"></i>' : '');
    document.body.appendChild(box);
    box.querySelector('.x').onclick = function () { hide(true); };
    var go = box.querySelector('.go');
    if (go) go.onclick = function () {
      if (!dp) return;
      dp.prompt();
      dp.userChoice.then(function (r) { hide(r && r.outcome !== 'accepted'); dp = null; }, function () { hide(false); });
    };
    requestAnimationFrame(function () { requestAnimationFrame(function () { box && box.classList.add('on'); }); });
  }

  if (inapp) {
    setTimeout(function () {
      show('เปิดในเบราว์เซอร์เพื่อติดตั้ง', 'แตะ ⋯ มุมขวาบน → เปิดในเบราว์เซอร์ (Safari / Chrome) แล้วติดตั้ง ' + name + ' เป็นไอคอนได้');
    }, 2500);
    return;
  }
  if (ios) {
    setTimeout(function () {
      show('ติดตั้ง ' + name + ' ไว้ที่หน้าจอโฮม', 'แตะ ' + SHARE + ' ปุ่มแชร์ แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”', null, !/iPad/.test(ua) && navigator.maxTouchPoints > 1 && screen.width < 700);
    }, 2500);
    return;
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); dp = e;
    setTimeout(function () { show('ติดตั้ง ' + name, 'เปิดจากไอคอนบนหน้าจอได้ทันที ไม่ต้องหาลิงก์', 'ติดตั้ง'); }, 1500);
  });
  window.addEventListener('appinstalled', function () { hide(true); });
})();

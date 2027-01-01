/* 저작권의 뒤 연도: 해가 바뀌면 저절로 바뀐다. 기기 날짜가 틀려도 2027 아래로는 안 내려간다 */
document.querySelectorAll('.yr').forEach(function (e) { e.textContent = Math.max(2027, new Date().getFullYear()); });
(function () {
  'use strict';
  var d = document, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return d.querySelector(s); }, all = function (s) { return [].slice.call(d.querySelectorAll(s)); };

  function go(x) { var p = x.play(); if (p) p.catch(function () {}); }

  /* 휴대폰 메뉴 */
  var bg = $('.burger');
  function menu(on) { d.body.classList.toggle('open', on); bg.setAttribute('aria-expanded', on); bg.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기'); }
  bg.addEventListener('click', function () { menu(!d.body.classList.contains('open')); });
  all('.hd nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* 첫 화면 영상: 보일 때만 재생, 단추로 멈춤 */
  if ($('.phone video')) {
  var v = $('.phone video'), pb = $('.play'), want = !still;
  function mark() { pb.classList.toggle('off', v.paused); pb.setAttribute('aria-label', v.paused ? '영상 재생' : '영상 멈추기'); }
  v.addEventListener('play', mark); v.addEventListener('pause', mark); mark();
  pb.addEventListener('click', function () { want = v.paused; if (want) go(v); else v.pause(); });

  }
  if ('IntersectionObserver' in window) {
    if (v) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && want) go(v); else v.pause(); }); }, { threshold: 0.15 }).observe(v);
    var touch = matchMedia('(hover: none)').matches;
    if (!still && touch) {
      var o2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) go(e.target); else e.target.pause(); }); }, { threshold: 0.6 });
      all('.hov').forEach(function (x) { o2.observe(x); });
    }
    if (!still) {
      d.documentElement.classList.add('js');
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.05 });
      all('.rv').forEach(function (x) { io.observe(x); });
    }
  } else if (v && want) go(v);
  /* 사업 분야: 가리킨 칸이 넓어진다 */
  var co = all('.col');
  co.forEach(function (c) { ['mouseenter', 'focusin', 'click'].forEach(function (t) { c.addEventListener(t, function () { co.forEach(function (x) { x.classList.toggle('on', x === c); }); }); }); });

  /* 작업 크게 보기 */
  if ($('.lb')) {
  var lb = $('.lb'), box = $('.lb-m');
  all('.grid button').forEach(function (b) {
    b.addEventListener('click', function () {
      var vd = b.getAttribute('data-vid'), x = d.createElement(vd ? 'video' : 'img');
      if (vd) { x.controls = true; x.loop = true; x.muted = true; x.playsInline = true; x.poster = b.getAttribute('data-img'); }
      x.src = vd || b.getAttribute('data-img'); if (!vd) x.alt = b.getAttribute('data-t');
      box.replaceChildren(x); lb.querySelector('p').textContent = b.getAttribute('data-t'); lb.showModal(); if (vd) go(x);
    });
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lb-x')) lb.close(); });
  lb.addEventListener('close', function () { box.replaceChildren(); });

  all('.hov').forEach(function (x) {
    x.parentNode.addEventListener('mouseenter', function () { go(x); });
    x.parentNode.addEventListener('mouseleave', function () { x.pause(); });
  });

  }

  /* 펼침 메뉴: 고르면 닫힌다 */
  var mg = $('.mega'), hs = $('.has');
  all('.mega a').forEach(function (a) { a.addEventListener('click', function () { mg.classList.add('shut'); a.blur(); }); });
  hs.addEventListener('mouseleave', function () { mg.classList.remove('shut'); }); hs.addEventListener('focusin', function () { mg.classList.remove('shut'); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') mg.classList.add('shut'); });

  /* 작업 종류 고르기 */
  var gr = $('.grid');
  all('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-f');
      all('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      all('.grid [data-c]').forEach(function (x) { x.hidden = !!k && x.getAttribute('data-c') !== k; });
      gr.classList.toggle('pick', !!k);
    });
  });

  /* 문의: 누른 상품을 골라 둔다. */
  var f = $('form'); if (!f) return;
  var n = +(new URLSearchParams(location.search).get('svc') || 0); if (n > 0 && n < f.elements.svc.options.length) f.elements.svc.selectedIndex = n;
  all('[data-svc]').forEach(function (a) { a.addEventListener('click', function () { f.elements.svc.selectedIndex = +a.getAttribute('data-svc'); }); });
  /* 문의: 적은 내용을 채운 메일 쓰기 창을 연다. 홈페이지에는 저장하지 않는다 */
  var TO = 'info@subaks.kr', say = $('.msg'), cp = $('.cp');
  function text() { return '회사 또는 성함: ' + f.elements.shop.value.trim() + '\n필요한 것: ' + f.elements.svc.value + '\n\n' + f.elements.msg.value.trim(); }
  function copy() { return navigator.clipboard ? navigator.clipboard.writeText(text()) : Promise.reject(); }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var miss = !f.elements.shop.value.trim() ? 'shop' : !f.elements.msg.value.trim() ? 'msg' : '';
    if (miss) { say.textContent = miss === 'shop' ? '회사 이름이나 성함을 적어 주세요.' : '문의 내용을 적어 주세요.'; f.elements[miss].focus(); return; }
    var head = 'mailto:' + TO + '?subject=' + encodeURIComponent('SUBAKS AI 사업 문의' + (f.elements.shop.value.trim() ? ' - ' + f.elements.shop.value.trim().slice(0, 40) : '')) + '&body=';
    var url = head + encodeURIComponent(text().replace(/\r?\n/g, '\r\n'));
    cp.hidden = false;
    say.textContent = '메일 쓰기 창에서 보내기를 눌러야 접수됩니다. 창이 안 열리면 내용을 복사해 ' + TO + '로 보내 주세요.';
    /* 윈도 메일 프로그램은 긴 주소를 열지 못해, 길면 복사해 두고 붙여 넣게 한다 */
    if (url.length > 2000 && !matchMedia('(hover: none)').matches) {
      copy().then(function () { say.textContent = '내용이 길어 복사해 두었습니다. 열린 메일 쓰기 창에 붙여 넣고 보내 주세요. 받는 곳은 ' + TO + '입니다.'; location.href = head; }, function () { location.href = head; say.textContent = '내용이 길어 메일에 다 넣지 못했습니다. 아래 단추로 복사해 메일에 붙여 넣어 주세요.'; });
    } else location.href = url;
  });
  cp.addEventListener('click', function () { copy().then(function () { say.textContent = '복사했습니다. ' + TO + '로 메일을 쓰고 붙여 넣어 주세요.'; }, function () { say.textContent = '복사하지 못했습니다. 문의 내용을 길게 눌러 직접 복사해 주세요.'; }); });
})();

/* 하위 메뉴: 내려 읽으면 접고, 올리면 보인다 */
(function () {
  'use strict';
  var n = document.querySelector('.lnb'), h = document.querySelector('.hd'), y = window.scrollY;
  if (!n || !h) return;
  addEventListener('scroll', function () {
    var s = Math.max(0, window.scrollY), d = s - y;
    if (Math.abs(d) < 6) return;
    n.classList.toggle('up', d > 0 && s + h.offsetHeight > n.parentNode.offsetTop + n.previousElementSibling.offsetTop + n.previousElementSibling.offsetHeight + 40);
    y = s;
  }, { passive: true });
})();

/* 맨 아래 메일 주소 옆 「주소 복사」 */
(function () {
  'use strict';
  var m = document.querySelector('.ft2 .ml');
  if (!m) return;
  var ad = m.textContent.trim(), b = document.createElement('button'), w;
  b.type = 'button'; b.className = 'mc'; b.textContent = '주소 복사'; b.setAttribute('aria-label', '이메일 주소 복사'); b.setAttribute('aria-live', 'polite');
  m.insertAdjacentElement('afterend', b);
  function old() {                       /* 복사 기능이 막힌 창(앱 안 브라우저 등)을 위한 예전 방식 */
    var t = document.createElement('textarea'); t.value = ad; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
    document.body.appendChild(t); t.select(); t.setSelectionRange(0, ad.length);
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok;
  }
  function say(ok) { b.textContent = ok ? '복사했습니다' : '길게 눌러 복사해 주세요'; clearTimeout(w); w = setTimeout(function () { b.textContent = '주소 복사'; }, 2500); }
  b.addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(ad).then(function () { say(true); }, function () { say(old()); });
    else say(old());
  });
})();

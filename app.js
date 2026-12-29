(function () {
  'use strict';
  var d = document, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return d.querySelector(s); }, all = function (s) { return [].slice.call(d.querySelectorAll(s)); };

  /* 휴대폰 메뉴 */
  var bg = $('.burger');
  function menu(on) { d.body.classList.toggle('open', on); bg.setAttribute('aria-expanded', on); bg.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기'); }
  bg.addEventListener('click', function () { menu(!d.body.classList.contains('open')); });
  all('.hd nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* 첫 화면 영상: 보일 때만 재생, 단추로 멈춤 */
  var v = $('.phone video'), pb = $('.play'), want = !still;
  function mark() { pb.classList.toggle('off', v.paused); pb.setAttribute('aria-label', v.paused ? '영상 재생' : '영상 멈추기'); }
  v.addEventListener('play', mark); v.addEventListener('pause', mark); mark();
  function go(x) { var p = x.play(); if (p) p.catch(function () {}); }
  pb.addEventListener('click', function () { want = v.paused; if (want) go(v); else v.pause(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && want) go(v); else v.pause(); }); }, { threshold: 0.15 }).observe(v);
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
  } else if (want) go(v);
  /* 면 이동: 오른쪽 1면~7면 표시, 보고 있는 면을 알려 준다 */
  var pgs = all('.pg'), rail = $('.rail'), hd = $('.hd');
  pgs.forEach(function (p, i) {
    var a = d.createElement('a'); a.href = '#' + p.id;
    a.innerHTML = '<b>' + (i + 1) + '면</b><span>' + p.getAttribute('data-n') + '</span>'; rail.appendChild(a);
  });
  var ra = all('.rail a'), cur = -1;
  function here() {
    var k = 0, m = innerHeight * .45; pgs.forEach(function (p, i) { if (p.getBoundingClientRect().top <= m) k = i; });
    hd.classList.toggle('solid', scrollY > 30);
    if (k === cur) return; cur = k;
    ra.forEach(function (x, i) { if (i === k) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    pgs[k].classList.add('seen'); rail.classList.toggle('dk', /p4|p6/.test(pgs[k].className));
  }
  addEventListener('scroll', here, { passive: true }); addEventListener('resize', here); here();
  /* 사업 분야: 가리킨 칸이 넓어진다 */
  var co = all('.col');
  co.forEach(function (c) { ['mouseenter', 'focusin', 'click'].forEach(function (t) { c.addEventListener(t, function () { co.forEach(function (x) { x.classList.toggle('on', x === c); }); }); }); });

  /* 작업 크게 보기 */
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

  /* 문의: 누른 상품을 골라 둔다. 접수 기능은 아직 없어 저장·전송하지 않는다 */
  var f = $('form');
  all('[data-svc]').forEach(function (a) { a.addEventListener('click', function () { f.elements.svc.selectedIndex = +a.getAttribute('data-svc'); }); });
  f.addEventListener('submit', function (e) { e.preventDefault(); $('.msg').textContent = '아직 접수를 시작하지 않아 보내지지 않았습니다. 적으신 내용은 저장하지 않았습니다.'; });
})();

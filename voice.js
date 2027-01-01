/* 첫 화면 「수어·음성으로 보기」: 누르면 회사 소개를 읽어 주고, 다시 누르면 멈춘다. 저절로 소리가 나지 않는다 */
(function () {
  'use strict';
  var b = document.querySelector('.listen'), a = document.getElementById('hq-voice');
  if (!b || !a) return;
  var t = b.querySelector('span');
  function mark() { var on = !a.paused && !a.ended; b.classList.toggle('on', on); t.textContent = on ? '멈추기' : '수어·음성으로 보기'; }
  ['play', 'pause', 'ended'].forEach(function (e) { a.addEventListener(e, mark); });
  a.addEventListener('error', function () { b.hidden = true; });
  b.addEventListener('click', function () {
    if (!a.paused) { a.pause(); a.currentTime = 0; return; }
    a.currentTime = 0; var p = a.play(); if (p) p.catch(mark);
  });
  b.hidden = false;
  /* 수어 영상: 소리와 함께 나오고 함께 멈춘다. 영상이 안 열리면 소리만 나온다 */
  var g = document.querySelector('.sign'), v = g && g.querySelector('video'), bad = false;
  if (!v) return;
  v.muted = true;
  var f = g.closest('.p1');
  var tm = 0;
  function near() { if (!g.hidden && f.classList.contains('sg')) g.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }
  function follow() { if (g.hidden || !f.classList.contains('sg') || g.dataset.open) return; near(); requestAnimationFrame(follow); }
  g.addEventListener('transitionend', function (e) { if (e.target === g && e.propertyName === 'height' && f.classList.contains('sg')) { near(); g.dataset.open = 1; } });
  /* 단추 옆에서 부드럽게 펼쳐지고 접힌다 */
  function show(on) {
    clearTimeout(tm);
    if (on) { if (f.classList.contains('sg')) return; g.hidden = false; void g.offsetHeight; f.classList.add('sg'); follow(); }
    else { delete g.dataset.open; f.classList.remove('sg'); tm = setTimeout(function () { g.hidden = true; }, 620); }
  }
  b.addEventListener('pointerenter', function () { a.preload = v.preload = 'auto'; }, { once: true });
  b.addEventListener('click', function () { if (!a.paused && !bad) { mark(); v.currentTime = 0; show(true); } });
  a.addEventListener('play', function () {
    if (bad) return;
    show(true); v.currentTime = a.currentTime; var p = v.play(); if (p) p.catch(function () {});
  });
  a.addEventListener('pause', function () { v.pause(); if (!a.ended) show(false); });
  a.addEventListener('ended', function () { setTimeout(function () { if (a.paused) show(false); }, 900); });
  a.addEventListener('timeupdate', function () { if (!a.paused && Math.abs(v.currentTime - a.currentTime) > 0.35) v.currentTime = a.currentTime; });
  v.addEventListener('error', function () { bad = true; show(false); });
  g.querySelector('button').addEventListener('click', function () { a.pause(); a.currentTime = 0; show(false); b.focus(); });
})();

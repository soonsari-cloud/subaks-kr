/* 첫 화면 「소리로 듣기」: 누르면 회사 소개를 읽어 주고, 다시 누르면 멈춘다. 저절로 소리가 나지 않는다 */
(function () {
  'use strict';
  var b = document.querySelector('.listen'), a = document.getElementById('hq-voice');
  if (!b || !a) return;
  var t = b.querySelector('span');
  function mark() { var on = !a.paused && !a.ended; b.classList.toggle('on', on); t.textContent = on ? '멈추기' : '소리로 듣기'; }
  ['play', 'pause', 'ended'].forEach(function (e) { a.addEventListener(e, mark); });
  a.addEventListener('error', function () { b.hidden = true; });
  b.addEventListener('click', function () {
    if (!a.paused) { a.pause(); a.currentTime = 0; return; }
    a.currentTime = 0; var p = a.play(); if (p) p.catch(mark);
  });
  b.hidden = false;
})();

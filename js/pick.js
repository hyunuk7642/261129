/*
 * pick.js — 상자를 클릭하면 네 가지 색 중 하나를 무작위로 칠합니다.
 * ------------------------------------------------------------------
 * - 평소에는 흑백. 클릭할 때만 색이 나옵니다(바로 전 색과는 다른 색).
 * - 카드·칸 상자: 클릭하면 색이 칠해지고, 한 번 더 클릭하면 지워집니다.
 * - 페이지로 가는 상자(바로가기·목차·내려받기): 색이 잠깐 칠해진 뒤 이동합니다.
 * - 다른 스크립트(js/site.js의 복사 버튼)는 window.pickColor(요소)로 같은 색칠을 씁니다.
 */
(function () {
  'use strict';

  const COLORS = ['#f25022', '#7fba00', '#00a4ef', '#ffb900'];
  const TOGGLE = '.card, .rule-body > div, .flow li';            // 눌러서 켜고 끄는 상자
  const LINKS = '.hub a, .quick a, #toc a, .dl-all, .dl-table a';  // 누르면 이동하는 상자
  const INNER = 'a, button, input, select, textarea, label, summary';
  let last = '';

  function randomColor() {
    const pool = COLORS.filter(c => c !== last);
    last = pool[Math.floor(Math.random() * pool.length)];
    return last;
  }

  // 요소에 무작위 색을 칠합니다. ms를 주면 그 시간 뒤에 지웁니다.
  function pickColor(el, ms) {
    el.style.setProperty('--pick', randomColor());
    el.classList.add('is-picked');
    if (ms) setTimeout(() => el.classList.remove('is-picked'), ms);
  }
  window.pickColor = pickColor;

  document.addEventListener('click', e => {
    // 이동하는 상자
    const link = e.target.closest(LINKS);
    if (link) {
      const href = link.getAttribute('href') || '';
      const leaves = href && !href.startsWith('#') && !link.hasAttribute('download') && link.target !== '_blank';
      const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
      pickColor(link, leaves ? 0 : 900);
      if (leaves && plain) {
        e.preventDefault();
        setTimeout(() => { location.href = link.href; }, 180);   // 색이 보이도록 잠깐 기다렸다가 이동
      }
      return;
    }

    // 켜고 끄는 상자 — 안쪽 버튼·링크를 누르거나 글자를 드래그해 고를 때는 건드리지 않습니다.
    if (e.target.closest(INNER)) return;
    const box = e.target.closest(TOGGLE);
    if (!box) return;
    const sel = window.getSelection && window.getSelection();
    if (sel && String(sel).length) return;
    if (box.classList.contains('is-picked')) box.classList.remove('is-picked');
    else pickColor(box);
  });

  // 뒤로 가기로 돌아왔을 때 이동 직전에 칠한 색이 남아 있지 않게 지웁니다.
  window.addEventListener('pageshow', ev => {
    if (ev.persisted) document.querySelectorAll(LINKS).forEach(a => a.classList.remove('is-picked'));
  });
})();

/*
 * downloads.js — 첫 화면의 [PDF 모두 내려받기] 버튼
 * ------------------------------------------------------------------
 * zip으로 묶지 않고, 표(.dl-table)에 있는 PDF 링크를 하나씩 차례로 눌러 각각 내려받게 합니다.
 * 브라우저는 처음에 "여러 파일 다운로드를 허용할까요?"라고 한 번 묻습니다.
 */
(function () {
  'use strict';

  const btn = document.getElementById('dl-all');
  if (!btn) return;
  const label = btn.querySelector('strong');
  const original = label.textContent;
  let running = false;

  btn.addEventListener('click', () => {
    if (running) return;
    const links = Array.from(document.querySelectorAll('.dl-table a[download]'));
    if (!links.length) return;
    running = true;
    let i = 0;
    const next = () => {
      if (i >= links.length) {
        label.textContent = `${links.length}개 모두 보냈습니다`;
        setTimeout(() => { label.textContent = original; running = false; }, 2500);
        return;
      }
      // 링크마다 임시 a 요소를 만들어 누릅니다. 너무 빠르면 브라우저가 일부를 막아서 간격을 둡니다.
      const a = document.createElement('a');
      a.href = links[i].href;
      a.download = links[i].getAttribute('download');
      document.body.appendChild(a);
      a.click();
      a.remove();
      i += 1;
      label.textContent = `내려받는 중… ${i} / ${links.length}`;
      setTimeout(next, 400);
    };
    next();
  });
})();

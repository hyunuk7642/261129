/*
 * drawer.js — [세부 과정 보기]를 누르면 오른쪽에서 열리는 패널 (agent.html)
 * ------------------------------------------------------------------
 * - 내용은 data/agent-steps.js 의 window.AGENT_STEPS 에서 가져옵니다.
 * - 카드의 버튼(data-detail="STEP 1")을 누르면 열리고, [닫기]·Esc로 닫힙니다.
 * - 넓은 화면에서는 본문을 왼쪽으로 비켜서 카드와 패널을 나란히 봅니다.
 * - 주소 끝에 #detail-STEP-3 처럼 붙여 두면 그 단계 패널이 바로 열립니다.
 * - 흑백만 씁니다. 버튼을 누를 때만 js/pick.js의 무작위 색이 잠깐 칠해집니다.
 */
(function () {
  'use strict';

  const STEPS = window.AGENT_STEPS || {};
  const drawer = document.getElementById('drawer');
  if (!drawer) return;
  const tagEl = drawer.querySelector('.drawer-tag');
  const titleEl = drawer.querySelector('.drawer-title');
  const bodyEl = drawer.querySelector('.drawer-body');
  const closeBtn = drawer.querySelector('.drawer-close');
  let opener = null;     // 패널을 연 버튼(닫을 때 그 자리로 돌아가기)
  let current = null;

  // 데이터 파일 안의 글(html)은 이 저장소에서만 오므로 그대로 쓰고, 일반 글자는 바꿔 씁니다.
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function block(b) {
    switch (b.t) {
      case 'n':
        return `<div class="d-step"><span class="d-num">${esc(b.n)}</span><p>${b.html}</p></div>`;
      case 'p':
        return `<p class="d-p">${b.html}</p>`;
      case 'h':
        return `<h3 class="d-h">${esc(b.text)}</h3>`;
      case 'ul':
        return `<ul class="d-ul">${b.items.map(x => `<li>${x}</li>`).join('')}</ul>`;
      case 'quote':
        return `<blockquote class="d-quote">${b.html}</blockquote>`;
      case 'note':
        return `<div class="d-note${b.strong ? ' strong' : ''}">${b.title ? `<b class="d-note-title">${esc(b.title)}</b>` : ''}<div>${b.html}</div></div>`;
      case 'code':
        return `<div class="d-code"><div class="d-code-head"><span>붙여 넣는 글</span><button type="button" class="copy-btn" data-copy-text>복사</button></div><pre>${esc(b.text)}</pre></div>`;
      case 'table':
        return `<div class="d-table-wrap"><table class="d-table"><thead><tr>${b.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>` +
          `<tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'img': {
        const gif = /\.gif$/i.test(b.src);
        // 움직이는 화면(GIF)은 크기가 커서, 패널을 연 뒤 보일 때만 내려받습니다(loading="lazy").
        return `<figure class="d-fig"><a href="${encodeURI(b.src)}" target="_blank" rel="noopener" title="새 탭에서 크게 보기">` +
          `<img src="${encodeURI(b.src)}" alt="${esc(b.cap)}" loading="lazy" decoding="async"></a>` +
          `<figcaption>${gif ? '<b>움직이는 화면</b> · ' : ''}${esc(b.cap)}</figcaption></figure>`;
      }
      default:
        return '';
    }
  }

  function open(key, btn) {
    const step = STEPS[key];
    if (!step) return;
    current = key;
    opener = btn || null;
    tagEl.textContent = step.tag;
    titleEl.textContent = step.title;
    bodyEl.innerHTML = step.blocks.map(block).join('') +
      '<p class="d-src">출처: Notion 「성신여고 Agent Builder 261015」 · 화면 사진을 누르면 새 탭에서 크게 볼 수 있습니다.</p>';
    bodyEl.scrollTop = 0;
    drawer.hidden = false;
    document.body.classList.add('drawer-open');
    document.querySelectorAll('[data-detail]').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.detail === key)));
    history.replaceState(null, '', '#detail-' + key.replace(/\s+/g, '-'));
    titleEl.focus();
  }

  function close() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('drawer-open');
    document.querySelectorAll('[data-detail]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    history.replaceState(null, '', location.pathname + location.search);
    current = null;
    if (opener && document.contains(opener)) opener.focus();
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-detail]');
    if (btn) {
      if (window.pickColor) window.pickColor(btn, 900);
      if (current === btn.dataset.detail && !drawer.hidden) close();
      else open(btn.dataset.detail, btn);
      return;
    }
    const copy = e.target.closest('[data-copy-text]');
    if (copy) {
      const text = copy.closest('.d-code').querySelector('pre').textContent;
      const done = () => {
        copy.textContent = '복사됨';
        if (window.pickColor) window.pickColor(copy, 1500);
        setTimeout(() => { copy.textContent = '복사'; }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => { copy.textContent = '직접 선택해 복사'; });
      else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove();
        ok ? done() : (copy.textContent = '직접 선택해 복사');
      }
    }
  });

  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // 주소 끝 #detail-STEP-3 → 그 패널 열기 (처음 열 때와, 주소의 # 부분만 바뀔 때)
  function fromHash() {
    const m = location.hash.match(/^#detail-(.+)$/);
    if (!m) return;
    const raw = decodeURIComponent(m[1]);
    const key = STEPS[raw] ? raw : raw.replace(/-/g, ' ');
    if (STEPS[key] && key !== current) open(key, document.querySelector(`[data-detail="${key}"]`));
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();

/*
 * site.js — 카드 데이터(data/practice.js 또는 data/agent.js)를 화면에 그립니다.
 * ------------------------------------------------------------------
 * - <body data-source="PRACTICE"> 처럼 어떤 데이터를 쓸지 body에 적어 둡니다.
 * - 같은 part끼리 한 구역으로 묶습니다. 색은 쓰지 않고, 클릭할 때 js/pick.js가 칠합니다.
 * - place: 'aside'인 카드는 오른쪽 칸(#aside)에 고정하고, 나머지는 가운데에 한 줄에 하나씩 놓습니다.
 * - 구역마다 왼쪽 목차(#toc)에 링크를 만들고, 지금 보는 구역을 검정으로 표시합니다.
 * - 프롬프트마다 [복사] 버튼과 "첨부 n/3" 표시가 붙습니다(attach가 글자면 "참조 …" — 전자 필기장).
 * - detail: '키'가 있는 카드에는 [세부 과정 보기] 버튼이 붙고, 누르면 오른쪽 패널이 열립니다(js/drawer.js).
 */
(function () {
  'use strict';

  const SOURCE = document.body.dataset.source || 'PRACTICE';
  const CARDS = window[SOURCE] || [];
  const PROMPTS = window.PROMPTS || {};
  const MAX_FILES = 3;   // Copilot 한 메시지에 붙일 수 있는 파일 수
  const root = document.getElementById('cards');
  const toc = document.getElementById('toc');
  const aside = document.getElementById('aside');

  // HTML 특수문자를 안전한 글자로 바꿉니다.
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // 칸 세 개짜리 표시: 쓴 만큼 칠합니다.
  function meter(n) {
    let s = '';
    for (let i = 0; i < MAX_FILES; i++) s += `<i class="${i < n ? 'on' : ''}"></i>`;
    return `<span class="meter" aria-hidden="true">${s}</span>`;
  }

  // 프롬프트 상자 하나
  function promptHTML(ref) {
    const item = typeof ref === 'string' ? { id: ref } : ref;
    const p = PROMPTS[item.id];
    if (!p) return `<div class="prompt"><pre>프롬프트 "${esc(item.id)}"를 찾을 수 없습니다.</pre></div>`;
    let attach = '';
    if (typeof item.attach === 'string') {
      // 전자 필기장: 파일을 메시지마다 붙이지 않고 필기장 참조로 한 번 넣어 둔 경우
      attach = `<div class="attach"><span class="lab">참조</span><span class="none">${esc(item.attach)}</span></div>`;
    } else if (Array.isArray(item.attach)) {
      const n = item.attach.length;
      const chips = n
        ? item.attach.map(a => `<span class="chip">${esc(a)}</span>`).join('')
        : '<span class="none">없음 — 같은 대화에서 이어서 보내기</span>';
      attach = `<div class="attach"><span class="lab">첨부 ${n}/${MAX_FILES} ${meter(n)}</span>${chips}</div>`;
    }
    return `
      <div class="prompt${p.long ? ' long' : ''}">
        <div class="prompt-head"><span>${esc(p.title)}</span>
          <button type="button" class="copy-btn" data-copy="${esc(item.id)}">복사</button></div>
        ${attach}
        <pre>${esc(p.text)}</pre>
      </div>`;
  }

  function list(items, cls) {
    return items && items.length ? `<ul class="${cls}">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  }

  // 오른쪽 패널을 여는 버튼: 화면 사진이 몇 장인지 함께 보여 줍니다.
  function detailBtn(c) {
    const steps = window.AGENT_STEPS || {};
    const d = c.detail && steps[c.detail];
    if (!d) return '';
    const shots = d.blocks.filter(b => b.t === 'img').length;
    const label = shots ? `세부 과정 보기 — 화면 사진 ${shots}장` : '세부 과정 보기';
    return `<button type="button" class="detail-btn" data-detail="${esc(c.detail)}" aria-controls="drawer" aria-expanded="false">${label} <span aria-hidden="true">→</span></button>`;
  }

  function cardHTML(c) {
    const files = (c.files || []).map(f => {
      if (!f.href) return `<li>${esc(f.label)}</li>`;
      const dl = f.download ? ` download="${esc(f.download)}"` : '';
      return `<li><a href="${encodeURI(f.href)}"${dl}>${esc(f.label)}</a></li>`;
    }).join('');
    const how = (c.how || []).length ? `<ol class="how">${c.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
    const prompts = (c.prompts || []).map(promptHTML).join('');
    // warn은 이 저장소의 데이터 파일에서만 오므로 <b> 같은 간단한 태그를 그대로 씁니다.
    return `
      <article class="card">
        ${c.step ? `<span class="step-no">${esc(c.step)}</span>` : ''}
        <h3>${esc(c.title)}</h3>
        ${c.goal ? `<p class="goal">${esc(c.goal)}</p>` : ''}
        ${c.todo ? `<p class="todo">${esc(c.todo)}</p>` : ''}
        ${detailBtn(c)}
        ${how ? `<div class="block"><h4>따라 하기</h4>${how}</div>` : ''}
        ${files ? `<div class="block"><h4>자료</h4><ul class="files">${files}</ul></div>` : ''}
        ${prompts ? `<div class="block"><h4>프롬프트</h4>${prompts}</div>` : ''}
        ${c.checks && c.checks.length ? `<div class="block"><h4>확인 포인트</h4>${list(c.checks, 'checks')}</div>` : ''}
        ${c.warn ? `<p class="warn">${c.warn}</p>` : ''}
        ${c.swap ? `<p class="swap">${esc(c.swap)}</p>` : ''}
      </article>`;
  }

  // 오른쪽 칸이 있는 페이지면 place: 'aside' 카드를 그쪽으로
  if (aside) aside.innerHTML = CARDS.filter(c => c.place === 'aside').map(cardHTML).join('');

  const groups = [];
  CARDS.filter(c => !(aside && c.place === 'aside')).forEach(card => {
    let g = groups.find(x => x.part === card.part);
    if (!g) { g = { part: card.part, cards: [] }; groups.push(g); }
    g.cards.push(card);
  });

  groups.forEach((g, i) => {
    const id = `part-${i + 1}`;
    if (toc) toc.insertAdjacentHTML('beforeend', `<a href="#${id}" data-target="${id}">${esc(g.part)}</a>`);
    root.insertAdjacentHTML('beforeend', `
      <section class="part" id="${id}">
        <h2>${esc(g.part)}</h2>
        <div class="cards">${g.cards.map(cardHTML).join('')}</div>
      </section>`);
  });

  // 구역은 스크립트가 만들기 때문에, 주소 끝의 #part-3 같은 위치로는 그린 뒤에 직접 이동합니다.
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  // 지금 보고 있는 구역을 목차에 검정으로 표시합니다.
  if (toc && 'IntersectionObserver' in window) {
    const links = Array.from(toc.querySelectorAll('a'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.toggle('active', a.dataset.target === en.target.id));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('.part').forEach(sec => io.observe(sec));
  }

  // 복사: 클립보드 API가 막힌 환경(파일로 직접 연 경우 등)에서는 textarea로 대신 복사합니다.
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const p = PROMPTS[btn.dataset.copy];
    if (!p) return;
    copyText(p.text).then(() => {
      btn.textContent = '복사됨';
      if (window.pickColor) window.pickColor(btn, 1500);   // 무작위 색으로 잠깐 칠함
      setTimeout(() => { btn.textContent = '복사'; }, 1500);
    }, () => {
      btn.textContent = '직접 선택해 복사';
    });
  });
})();

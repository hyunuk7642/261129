/*
 * practice.js — Copilot 채팅 실습 카드 (practice.html) · 교사 업무 기준
 * ------------------------------------------------------------------
 * 2026. 11. 27. 성수고 연수(senGPT)의 교사 실습을 Microsoft Copilot(A3 학교 계정)에 맞게 다시 짰습니다.
 * 원칙: Copilot은 한 메시지에 파일을 3개까지만 붙일 수 있으므로 모든 프롬프트를 "첨부 3개 이하"로 나눴습니다.
 *
 * 카드 필드
 *   part    : 구역 이름(같은 이름끼리 한 구역)
 *   place   : 'aside'이면 오른쪽 칸에 고정(좁은 화면에서는 제목 아래)
 *   files   : [{ label, href, download }]       (href가 없으면 글자만)
 *   prompts : ['프롬프트 id'] 또는 [{ id, attach: ['붙일 파일', ...] }]
 *             attach가 [] 이면 "첨부 없음(같은 대화에서 이어서)"으로 표시합니다.
 *   checks  : 확인 포인트    swap : 바꿔 쓰기 안내    warn : 주의
 */
const M = 'materials/';
window.PRACTICE = [
  /* ───────── 오른쪽 고정 칸 ───────── */
  {
    part: '시작 전', place: 'aside',
    title: 'Copilot 들어가기와 안전 원칙',
    goal: '학교 계정으로 로그인하고, 무엇을 올리면 안 되는지 확인합니다.',
    checks: [
      '주소: copilot.cloud.microsoft (예전 주소 m365.cloud.microsoft도 자동 연결) → 학교 Microsoft 365 계정으로 로그인',
      '방패 표시(엔터프라이즈 데이터 보호)가 보이면 학교 계정으로 들어온 것',
      '올리지 않기: 학생 실명·학번·연락처가 든 실제 자료, 상담 원본, 성적 원부',
      '올려도 됨: 교과서·공개 지침, 이름을 지운 양식, 오늘 실습용 가상 자료',
      'AI의 답은 초안 — 점수·기록·문항은 교사가 읽고 고친 뒤 씀'
    ]
  },
  {
    part: '시작 전', place: 'aside',
    title: '파일은 한 번에 3개까지',
    goal: '첨부 칸이 3개라고 생각하고, 넘치면 아래 방법 중 하나를 고릅니다.',
    checks: [
      '나눠 보내기: 3개씩 차례로 올려도 같은 대화 안에서는 앞 파일을 계속 참고함',
      '합치기: 엑셀 여러 개는 시트로 합친 통합 문서 1개로',
      '글로 붙이기: 루브릭처럼 짧은 자료는 파일 대신 본문에 붙여 넣기',
      '에이전트 안내에 넣기: 매번 쓰는 기준은 에이전트에 넣어 두면 파일 칸을 아낌'
    ]
  },

  /* ───────── 0. Copilot 첫걸음 ───────── */
  {
    part: '0. Copilot 첫걸음',
    title: '파일 올리기 두 가지 — [+]와 [/]',
    goal: '내 컴퓨터 파일은 [+]로, OneDrive에 있는 파일은 입력창에 / 를 쳐서 불러옵니다.',
    prompts: ['c_hello', { id: 'c_slash', attach: ['/ 로 고른 OneDrive 파일 1개'] }],
    checks: [
      '[+] → 장치에서 업로드: 올린 파일은 내 OneDrive에 복사본이 저장됨',
      '/ 를 치면 최근 파일 목록이 뜸 → 파일 이름 일부를 이어 쳐서 좁히고 눌러 붙이기',
      '계산·바이트 세기·표 만들기는 "코드로 해 줘"라고 쓰면 Python으로 정확히 계산함'
    ]
  },
  {
    part: '0. Copilot 첫걸음',
    title: '3개를 넘는 자료 다루기',
    goal: '자료가 4개 이상이면 미리 알려 두고 나눠 보내거나, 엑셀을 통합 문서 하나로 합칩니다.',
    prompts: [
      { id: 'c_keep', attach: ['첫 묶음 3개'] },
      { id: 'c_merge', attach: ['엑셀 1', '엑셀 2', '엑셀 3'] }
    ],
    checks: ['합친 통합 문서를 내려받아 두면 다음부터는 파일 1개로 끝', '합칠 때는 행 수가 그대로인지 확인']
  },

  /* ───────── 1. 평가와 피드백 ───────── */
  {
    part: '1. 평가와 피드백',
    title: '채점·피드백 보조 — 기준 1개 + 학생 2명씩',
    goal: '채점 기준표 1개 + 탐구계획서 2편 = 3개. 다음 2명은 기준표 없이 2편만 올립니다.',
    files: [
      { label: '수행평가 채점 기준(가상).pdf', href: M + 'teacher-rubric.pdf', download: '수행평가 채점 기준(가상).pdf' },
      { label: '탐구계획서_김서연(가상).pdf', href: M + 'work-1-inquiry-plan.pdf', download: '탐구계획서_김서연(가상).pdf' },
      { label: '탐구계획서_이준혁(가상).pdf', href: M + 'work-2-inquiry-plan.pdf', download: '탐구계획서_이준혁(가상).pdf' },
      { label: '탐구계획서_박지우(가상).pdf', href: M + 'work-3-inquiry-plan.pdf', download: '탐구계획서_박지우(가상).pdf' },
      { label: '탐구계획서_최민준(가상).pdf', href: M + 'work-4-inquiry-plan.pdf', download: '탐구계획서_최민준(가상).pdf' }
    ],
    prompts: [
      { id: 'grade_rubric', attach: ['채점 기준.pdf', '탐구계획서_김서연.pdf', '탐구계획서_이준혁.pdf'] },
      { id: 'grade_next', attach: ['탐구계획서_박지우.pdf', '탐구계획서_최민준.pdf'] }
    ],
    checks: ['인용한 문장이 실제 제출물에 있는지 두세 개만 찾아보기', '점수는 제안일 뿐 — 최종 점수는 교사가'],
    swap: '매번 같은 루브릭을 쓴다면 Agent Builder의 「제출물 피드백 비서」에 루브릭을 넣어 두고 학생 파일 3개를 한 번에 봅니다.'
  },
  {
    part: '1. 평가와 피드백',
    title: '서·논술형 문항 → 채점 포인트 → 루브릭',
    goal: '교과서 PDF 1개로 문항 초안을 받고, 같은 대화에서 루브릭까지 이어서 Word로 받습니다.',
    files: [{ label: '교과서 PDF (해당 단원만 잘라서)' }],
    prompts: [
      { id: 'essay_items', attach: ['교과서 단원.pdf'] },
      { id: 'essay_rubric', attach: [] }
    ],
    checks: ['교과서 전체보다 해당 단원만 잘라 올리면 근거를 더 잘 찾음', '쪽수 근거가 실제 쪽과 맞는지']
  },

  /* ───────── 2. 학교생활기록부 ───────── */
  {
    part: '2. 학교생활기록부',
    title: '상담 녹음 → 누가기록',
    goal: '상담 STT(txt)에서 기록에 남길 사실만 골라 500바이트 누가기록을 받습니다. 한 번에 학생 1명씩.',
    files: [
      { label: '권나윤 상담 내용(가상).txt', href: M + 'counsel-1.txt', download: '권나윤 상담 내용(가상).txt' },
      { label: '정하준 상담 내용(가상).txt', href: M + 'counsel-2.txt', download: '정하준 상담 내용(가상).txt' },
      { label: '최지우 상담 내용(가상).txt', href: M + 'counsel-3.txt', download: '최지우 상담 내용(가상).txt' },
      { label: '한지민 상담 내용(가상).txt', href: M + 'counsel-4.txt', download: '한지민 상담 내용(가상).txt' },
      { label: '기초조사(가상).xlsx — 행동특성 쓸 때 함께', href: M + 'basic-survey.xlsx', download: '기초조사(가상).xlsx' },
      { label: '나이스 바이트 계산기', href: 'tools/neis-byte.html' }
    ],
    prompts: [{ id: 'counsel_record', attach: ['권나윤 상담 내용.txt'] }],
    checks: ['AI가 센 바이트를 계산기로 한 번 더 확인', '성별·가정 이야기 같은 민감한 내용이 빠졌는지']
  },
  {
    part: '2. 학교생활기록부',
    title: '세특 초안과 바이트',
    goal: '관찰 메모 + 기재요령 = 파일 2개로 초안을 받고, 바이트는 계산기로 재서 숫자로 줄이게 합니다.',
    files: [
      { label: '생기부 기재요령 요약.md', href: M + 'record-guidelines.md', download: '생기부 기재요령 요약.md' },
      { label: '발표 스크립트 STT(가상).xlsx — 관찰 메모 대신', href: M + 'presentation-stt.xlsx', download: '발표 스크립트 STT(가상).xlsx' },
      { label: '나이스 바이트 계산기', href: 'tools/neis-byte.html' }
    ],
    prompts: [
      { id: 'record_draft', attach: ['발표 스크립트 STT.xlsx', '기재요령 요약.md'] },
      { id: 'record_count', attach: [] },
      { id: 'record_trim', attach: [] }
    ],
    checks: ['발표 스크립트에는 학생 4명이 들어 있음 — 프롬프트에 학생 번호를 지정하기', '메모에 없는 활동이 들어가지 않았는지']
  },

  /* ───────── 3. 학급·업무 문서 ───────── */
  {
    part: '3. 학급·업무 문서',
    title: '가정통신문 틀 만들기',
    goal: '지난 가정통신문 하나로 다음에도 쓰는 틀을 만들고, Word 파일로 받아 둡니다.',
    files: [{ label: '지난 학기 가정통신문 1건 (개인정보 삭제)' }],
    prompts: [{ id: 'teacher_template', attach: ['가정통신문.docx'] }],
    checks: ['학생·보호자 이름, 연락처는 지우고 올리기', '틀이 마음에 들면 Agent Builder에서 「가정통신문 비서」로 저장']
  },
  {
    part: '3. 학급·업무 문서',
    title: '제각각인 학생 명단 정리',
    goal: '가상 명단으로만 정리해 봅니다. 연락처가 든 실제 명단은 올리지 않고 엑셀 수식을 받습니다.',
    files: [{ label: '학생 명단 정제 전(가상).xlsx', href: M + 'messy-roster.xlsx', download: '학생 명단 정제 전(가상).xlsx' }],
    prompts: [
      { id: 'roster_clean', attach: ['명단 정제 전(가상).xlsx'] },
      { id: 'roster_formula', attach: [] }
    ],
    checks: ['받은 수식을 가상 명단에 먼저 넣어 결과 확인', '실제 명단은 내 엑셀에서 수식으로만']
  },
  {
    part: '3. 학급·업무 문서',
    title: '수업 물품 구입 품의 — 품목내역과 수문',
    goal: '상품 화면이 5장이라 3장 + 2장으로 나눕니다. 금액은 코드로 계산하게 합니다.',
    files: [
      { label: '상품 화면 1.pdf', href: M + 'purchase-item-1.pdf', download: '상품 화면 1.pdf' },
      { label: '상품 화면 2.pdf', href: M + 'purchase-item-2.pdf', download: '상품 화면 2.pdf' },
      { label: '상품 화면 3.pdf', href: M + 'purchase-item-3.pdf', download: '상품 화면 3.pdf' },
      { label: '상품 화면 4.pdf', href: M + 'purchase-item-4.pdf', download: '상품 화면 4.pdf' },
      { label: '상품 화면 5.pdf', href: M + 'purchase-item-5.pdf', download: '상품 화면 5.pdf' },
      { label: '품목내역 양식.xlsx', href: M + 'purchase-form.xlsx', download: '품목내역 양식.xlsx' },
      { label: '품의 수문 예시.pdf', href: M + 'purchase-memo-example.pdf', download: '품의 수문 예시.pdf' }
    ],
    prompts: [
      { id: 'pumui_items', attach: ['상품 화면 1.pdf', '상품 화면 2.pdf', '상품 화면 3.pdf'] },
      { id: 'pumui_more', attach: ['상품 화면 4.pdf', '상품 화면 5.pdf'] },
      { id: 'pumui_sumun', attach: ['품의 수문 예시.pdf'] }
    ],
    checks: ['한글 금액과 숫자 금액이 맞는지', '수문 예시에는 일부러 틀린 곳이 있음 — AI가 찾아내는지 보기']
  }
];

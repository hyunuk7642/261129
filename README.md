# Copilot으로 교사 업무 가볍게

Microsoft 365 A3 학교 계정의 **Copilot**과 **Agent Builder**, **OneDrive**로 교사 업무를 줄이는 실습 사이트입니다.
빌드 없이 바로 열리는 정적 사이트입니다.

- `index.html` 시작 페이지 (실습 자료 내려받기 표 · 자료 모두 내려받기 버튼)
- `practice.html` Copilot 채팅 실습 (프롬프트 복사 · 실습 자료 내려받기)
- `agent.html` Agent Builder + OneDrive 단계별 안내와 에이전트 안내(Instructions) 견본
- `notebook.html` Copilot 전자 필기장 실습 (학교 계획서 22개 zip → 압축 풀어 참조로 넣기 → 지침 → 프롬프트)
- `tools/neis-byte.html` 나이스 바이트 계산기
- `materials/` 실습 자료 33개 — 엑셀 4개는 xlsx 그대로, 상담 STT 4개는 txt, 생기부 기재요령 요약은 md, 전자 필기장용 학교 계획서 묶음(블라인드 PDF 22개) 1개는 zip, 나머지 23개는 PDF (모두 연수용 가상 자료, zip 없이 파일마다 바로 내려받기)

## 고칠 곳

| 고치고 싶은 것 | 파일 |
| --- | --- |
| 프롬프트 문구 | `data/prompts.js` |
| Copilot 실습 카드 | `data/practice.js` |
| Agent Builder 단계·견본 | `data/agent.js` |
| 전자 필기장 실습 카드 | `data/notebook.js` |
| 색·모양 | `css/base.css`, `css/pages.css` (흑백) · 클릭 색 `js/pick.js` |

평소에는 흑백 검정 네모만 씁니다. 상자를 클릭하면 `#f25022` · `#7fba00` · `#00a4ef` · `#ffb900` 중 하나가 무작위로 칠해집니다.

## 설계 원칙: 파일은 한 메시지에 3개까지

Copilot은 한 메시지에 파일을 3개까지만 붙일 수 있습니다. 그래서 모든 프롬프트에 `attach`(붙일 파일)를 적고, 화면에 **첨부 n/3**으로 보여 줍니다.
자료가 많으면 나눠 보내기 · 엑셀 합치기 · 기준표는 에이전트 안내에 글로 넣기 · `/`로 3명씩 불러오기로 해결합니다.

## 출처

- 2026. 11. 27. 성수고 교직원 연수 자료의 교사 실습(senGPT) — Copilot에 맞게 다시 짬
- Notion 「성신여고 Agent Builder 261015」, 「신진과학기술고등학교 연수」
- Microsoft Learn — Agent Builder 지식 원본, Copilot Chat 에이전트 라이선스

## GitHub Pages로 배포

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/(root)** → Save.

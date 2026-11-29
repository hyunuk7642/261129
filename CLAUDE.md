# 이 저장소에서 작업할 때

- 정적 사이트(빌드 없음). 교사 업무 기준(행정실 업무는 다루지 않음). 프롬프트는 `data/prompts.js`, 카드는 `data/practice.js`·`data/agent.js`·`data/notebook.js`(전자 필기장), 그리는 코드는 `js/site.js`, 클릭 색은 `js/pick.js`.
- **디자인을 건드리기 전에 `.claude/skills/site-design/SKILL.md`를 따른다.** 평소에는 흑백 검정 네모만, 색은 상자를 클릭할 때 네 색 중 무작위로만. 색 선·색 띠·구역별 색은 넣지 않는다(사용자 요청).
- 모든 페이지는 **가운데 한 칼럼**(글 폭 720px, `css/pages.css`의 `--col`)으로 둔다. 왼쪽 목차·오른쪽 고정 칸·카드 2열 격자는 만들지 않는다(사용자 요청, 가독성). 단, Agent Builder 카드의 [세부 과정 보기]는 누를 때만 오른쪽에서 열리는 패널로 보여 준다(사용자 요청) — 내용은 `data/agent-steps.js`, 화면 사진은 `images/agent/`(출처: Notion 「성신여고 Agent Builder 261015」).
- Copilot은 한 메시지에 파일을 3개까지만 붙일 수 있다. 새 프롬프트에는 `attach`를 적고 3개를 넘기지 않는다. 전자 필기장 프롬프트는 파일을 필기장 참조(A3는 50개까지)로 넣으므로 `attach`에 글자로 "필기장의 참조 …"라고 적는다.
- 실습 자료는 **한 파일씩** `materials/`에 둔다(zip으로 묶지 않음). 예외: 전자 필기장 실습용 학교 계획서 22개는 사용자가 준 zip 그대로 `notebook-school-plans.zip` 하나로 둔다(사용자 요청 — 압축을 풀어 필기장 참조로 넣는 실습). **한글(hwp·hwpx)만 PDF로 바꾸고, 엑셀(xlsx)은 엑셀 그대로 둔다**(사용자 요청). 상담 STT(`counsel-*.txt`)는 상담 받아쓰기만 남긴 txt로 둔다 — AI가 정리한 누가기록 예시는 넣지 않는다(사용자 요청). 생기부 기재요령 요약(`record-guidelines.md`)도 md 원본 그대로 둔다(사용자 요청). 파일 이름은 영어, 내려받을 때 이름은 `download="한글 이름.확장자"`로.
- 자료를 더하거나 바꾸면 `index.html`의 내려받기 표(.dl-table)에도 링크를 넣는다. [자료 모두 내려받기] 버튼(`js/downloads.js`)은 이 표의 링크를 차례로 받는다.

# 이 저장소에서 작업할 때

- 정적 사이트(빌드 없음). 교사 업무 기준(행정실 업무는 다루지 않음). 프롬프트는 `data/prompts.js`, 카드는 `data/practice.js`·`data/agent.js`, 그리는 코드는 `js/site.js`, 클릭 색은 `js/pick.js`.
- **디자인을 건드리기 전에 `.claude/skills/site-design/SKILL.md`를 따른다.** 평소에는 흑백 검정 네모만, 색은 상자를 클릭할 때 네 색 중 무작위로만. 색 선·색 띠·구역별 색은 넣지 않는다(사용자 요청).
- Copilot은 한 메시지에 파일을 3개까지만 붙일 수 있다. 새 프롬프트에는 `attach`를 적고 3개를 넘기지 않는다.
- 실습 자료는 모두 **PDF 한 파일씩** `materials/`에 둔다(zip으로 묶지 않음, hwpx·xlsx·docx 원본도 두지 않음). 파일 이름은 영어, 내려받을 때 이름은 `download="한글 이름.pdf"`로.
- 자료를 더하거나 바꾸면 `index.html`의 내려받기 표(.dl-table)에도 링크를 넣는다. [PDF 모두 내려받기] 버튼(`js/downloads.js`)은 이 표의 링크를 차례로 받는다.

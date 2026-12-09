/**
 * Insights data (auto-generated from data/insights.json)
 * Do not edit by hand. Run scripts/generate-post.mjs or scripts/build-insights-data.mjs.
 */
window.INSIGHTS = [
  {
    "id": "2026-12-09-ai-ready-design-system-docs",
    "category": "design",
    "date": "2026-12-09",
    "title": "AI 에이전트가 읽는 디자인 시스템 문서 쓰는 법",
    "rawTitle": "How To Make Your Design System Documentation AI-Ready",
    "summary": "약 1,000번의 에이전트 테스트 결과, 디자인 시스템 문서가 AI에게 실패하는 이유는 MCP 같은 배관보다 '글쓰기'에 있었다.",
    "bodyHtml": "<p>Smashing Magazine에 실린 zeroheight의 Luke Murphy 글 「How To Make Your Design System Documentation AI-Ready」는 AI 에이전트가 디자인 시스템 문서를 실제로 어떻게 읽고 어디서 막히는지를 다룬다. 필자는 에이전트에게 컴포넌트 선택, props·기본값 나열, 토큰 찾기, 키보드 동작 설명 등 8가지 과제를 주는 무료 도구 DS ARC로 수백 개 디자인 시스템을 약 1,000회 테스트했다. 결론은 MCP 서버나 llms.txt 같은 '배관'보다, 이미 답을 아는 사람을 전제로 쓴 문장이 에이전트를 가장 많이 넘어뜨린다는 것이다. (zeroheight가 후원한 글이며, 필자도 zeroheight 소속이다.)</p><blockquote>\"The docs had been written for a reader who already knew most of the answers.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>글이 인용한 zeroheight 조사에서 실무자 123명 중 82%가 팀에서 AI를 쓰고, 59%는 디자인 시스템 밖에서 UI가 만들어진다고 답했으며, MCP 서버를 운영하는 팀은 48%지만 문서가 'AI 준비가 잘 됐다'고 본 곳은 17%뿐이었다. 실패 유형은 문서에 답이 없는 공백, 실행할 때마다 답이 달라지는 모호성, 근거 페이지 없이 답하는 환각 위험으로 나뉘었고, 가장 큰 공백은 props였다(파일럿 4개 시스템 중 3개가 props 질문에 답하지 못함). 같은 질문을 반복했을 때 답변이 겹치는 단어 비율이 28~61%에 그쳤다는 점은, 사람에겐 충분한 문장이 에이전트에겐 해석의 여지로 작동한다는 뜻이다.</p><h3>실무 적용</h3><p>필자의 처방은 네 가지다 — props·타입·기본값·토큰 값을 코드에서 생성해 텍스트로 페이지에 올리고, 규칙마다 must·must-not·should·should-not 강도를 밝히고, '고스트+위험' 버튼처럼 허용되지 않는 조합을 적고, '키보드 접근 가능' 대신 Enter·Space·Escape 등 키를 하나씩 명시하는 것이다. 구조 점수가 44%인 시스템도 답이 글로 적혀 있으면 8개 과제를 모두 통과했으니, 한 분기가 주어진다면 스키마 재설계보다 빈칸 채우기가 먼저라는 조언이다. 당장 해볼 수 있는 점검으로는 자바스크립트를 끄고 컴포넌트 페이지를 열어 보기, 문서에서 'avoid'·'가능하면' 같은 표현을 찾아 강도를 정하기, 같은 질문을 에이전트에 다섯 번 던져 답이 같은지 보기가 제시된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/design-systems-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Design Systems 101</a> — 디자인 시스템의 구성 요소(스타일 가이드·컴포넌트 라이브러리·패턴 라이브러리)와 도입 효과를 정리한 기본 가이드.</li><li><a href=\"https://www.nngroup.com/articles/design-system-enforcer/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Your Design System Needs an Enforcer</a> — 문서화된 규칙도 지키게 만드는 역할이 없으면 무너진다는 관점 — must/must-not을 명시하라는 이번 글과 맞닿는다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 'AI 시대의 디자인 시스템 문서는 사람용 설명서이자 에이전트용 명세서'라는 신호로 읽는다. 바이브 코딩으로 만든 화면이 실제 제품에 섞이는 지금, 규칙의 강도와 금지 조합을 문장으로 박아 두는 일은 에이전트뿐 아니라 새로 합류한 디자이너·개발자에게도 그대로 도움이 된다. 다만 후원사 도구의 측정치인 만큼, 수치보다는 '답을 글로 적어 두라'는 원칙을 자체 문서 점검에 적용하는 편이 실용적이라고 본다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/",
    "tags": [
      "Design Systems",
      "Documentation",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-09-nano-banana-3",
    "category": "ai",
    "date": "2026-12-09",
    "title": "구글 나노 바나나 3, 이미지 생성을 편집 작업으로",
    "rawTitle": "Nano Banana 3 brings precise creative control to your images",
    "summary": "구글이 객체 분리·레이어 분할·투명 배경·SVG 출력을 지원하는 이미지 모델 나노 바나나 3를 공개하고 Adobe·Figma 등에 동시 배포했다.",
    "bodyHtml": "<p>구글은 12월 8일 공식 블로그에서 새 이미지 모델 나노 바나나 3(Nano Banana 3)를 발표했다. 탭·낙서·프롬프트로 이미지 속 객체의 픽셀 경계를 잡아 그 부분만 수정하고, 평면 이미지를 배경·객체·텍스트 레이어로 나누며 가려졌던 부분까지 채워 넣는 것이 핵심이다. 헥스 코드 재색상, 폰트 이름으로 글자 스타일 바꾸기, 투명 배경 생성, API와 Google Flow에서의 SVG 출력(편집 가능한 텍스트·장면 인식 효과)도 함께 지원한다.</p><blockquote>\"Nano Banana 3 turns image generation into a true editing workflow.\"<cite>Google</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 생성형 이미지의 가장 큰 약점은 마음에 안 드는 한 부분을 고치려면 전체를 다시 뽑아야 한다는 점이었다. 나노 바나나 3는 여러 차례 수정해도 구도와 캐릭터·제품의 일관성을 유지하고, 다수의 참조 이미지로 스타일을 고정해 '디자인 시스템처럼' 일관된 이미지 세트를 만들도록 설계됐다. 출력은 네이티브 1K·2K에 4K·8K 업스케일 옵션이 있으며, 생성·편집된 모든 이미지에 SynthID 워터마크와 C2PA 콘텐츠 자격증명이 붙는다.</p><h3>실무 적용</h3><p>모델은 Gemini 앱·Google 검색·Gemini Notebook에 전 세계 동시 배포되고, 디자이너용으로는 Google Flow와 Adobe·Comfy·Figma Weave, 개발자용으로는 Gemini API 유료 티어·AI Studio·Antigravity, 기업용으로는 Workspace(Docs·Slides·Drive)와 Google Ads에 들어간다. 웹 제작 실무에서는 포스터 헤드라인 교체, 다국어 배너의 이미지 내 텍스트 번역, 로고·아이콘의 투명 배경 추출처럼 그동안 포토샵 수작업이 필요했던 단계를 프롬프트 몇 줄로 줄일 수 있다. 다만 SVG·레이어 기능은 제품별로 지원 범위가 다르다고 명시돼 있으니, 도입 전에 쓰려는 채널에서 실제 지원 여부를 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Bringing Nano Banana 3 to Google Flow</a> — Google Flow에 나노 바나나 3와 새 이미지 편집기, 전용 편집 도구(Flow Tools)를 함께 도입한다는 같은 날 발표.</li><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Introducing Nano Banana 3 and a fresh new image experience in Gemini</a> — Gemini 앱에 스타일 팩과 정밀 편집 컨트롤을 더한 새 이미지 경험을 소개한 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표의 의미를 화질보다 '레이어'와 '일관성'에서 찾는다. 생성 이미지가 레이어·SVG로 나오고 브랜드 스타일을 유지한다면, AI 이미지는 시안용 장난감이 아니라 실제 운영 에셋 파이프라인의 한 단계가 된다. 동시에 워터마크·자격증명이 기본 탑재된 만큼, 클라이언트 작업에서는 AI 편집 사실을 투명하게 고지하는 가이드라인도 함께 갖춰야 한다고 본다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
    "tags": [
      "Image Generation",
      "Gemini",
      "Creative Tools"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-08-ai-moderated-interviews",
    "category": "design",
    "date": "2026-12-08",
    "title": "AI가 진행하는 사용자 인터뷰, 어디까지 맡길까",
    "rawTitle": "AI-Moderated Interviews: If, When, and How to Use Them",
    "summary": "NN/g가 AI 인터뷰어 2종을 10명과 시험한 결과, 구조화된 피드백엔 유용하지만 심층 탐색 인터뷰를 대신하긴 이르다고 결론 내렸다.",
    "bodyHtml": "<p>NN/g의 Maria Rosala는 「AI-Moderated Interviews: If, When, and How to Use Them」에서 사람 대신 합성 음성의 AI가 인터뷰를 진행하는 도구 Marvin과 UserFlix를 8개국 참가자 10명과 직접 시험한 결과를 정리했다. 참가자는 원하는 시간에 혼자 접속해 인터뷰를 마칠 수 있고, 연구자는 인터뷰 가이드와 질문별 추가 질문(프로빙) 수준만 정해 두면 된다. 결론은 분명하다 — 이미 무엇을 물을지 아는 구조화된 인터뷰에는 쓸 만하지만, 반구조화된 심층 탐색 인터뷰를 대신하기에는 아직 이르다.</p><blockquote>\"They follow the script, not the insight.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>참가자들은 AI가 자신의 말을 간결하게 요약해 줄 때 '이해받았다'고 느꼈지만, AI는 요약 후 확인할 틈을 주지 않고 바로 다음 질문으로 넘어갔고 표정·끄덕임 같은 비언어 신호가 없어 대화가 어색했다고 답했다. 같은 스크립트인데도 인터뷰 길이가 13분에서 56분까지 들쭉날쭉했는데, 두 도구 모두 목표 시간을 정할 수 없어 '분위기를 읽고' 질문 수를 조절하지 못했기 때문이다. 즉 AI 인터뷰어의 약점은 말솜씨가 아니라 예상 밖의 단서를 붙잡고 질문을 재구성하는 판단력에 있다.</p><h3>실무 적용</h3><p>글은 AI 인터뷰가 맞는 경우로 출시 후·베타 단계의 제품 피드백, 전담 리서처가 없는 팀의 첫걸음, 통역 없이 진행하는 다국어 인터뷰, 참가자 선별(스크리닝)을 꼽는다. 반대로 전문 용어가 많은 도메인, 아직 문제를 모르는 초기 탐색, 참가자마다 다른 경로가 필요한 연구, 화면을 공유하며 행동을 관찰해야 하는 연구에는 쓰지 말라고 권한다. 웹 리뉴얼 프로젝트라면 설문 대신 짧은 AI 인터뷰로 출시 후 피드백을 넓게 모으고, 핵심 사용자 몇 명은 여전히 사람이 직접 깊게 인터뷰하는 이원 구조가 현실적이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/interview-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Writing an Effective Guide for a UX Interview</a> — AI 인터뷰어도 결국 가이드대로 움직이므로, 열린 질문과 후속 질문을 설계하는 인터뷰 가이드 작성법이 품질을 좌우한다.</li><li><a href=\"https://www.nngroup.com/articles/discovery-phase/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Discovery: Definition</a> — 문제 공간을 처음 탐색하는 디스커버리 단계의 정의 — AI 인터뷰어가 아직 맡기 어려운 영역이 바로 이 단계다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 인터뷰어를 '리서처의 대체재'가 아니라 '설문의 업그레이드'로 본다. 체크박스 대신 사용자의 말과 사례를 저렴하게 대량으로 모을 수 있다는 점은 리서치 예산이 작은 중소 프로젝트에 큰 기회다. 다만 무엇을 물어야 할지 모르는 단계에서 AI에게 인터뷰를 맡기면 빠르게 엉뚱한 답만 쌓이므로, 탐색은 사람이 하고 확인은 AI가 하는 순서를 지키는 것이 좋다고 생각한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-interviewers/",
    "tags": [
      "User Interviews",
      "AI Research Tools",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-08-harness-adapters-for-all",
    "category": "ai",
    "date": "2026-12-08",
    "title": "하네스 어댑터, 이제 누구나 직접 학습한다",
    "rawTitle": "Harness Adapters for All, Now!",
    "summary": "Hugging Face가 오픈 모델을 특정 코딩 에이전트 도구에 맞추는 LoRA '하네스 어댑터' 학습 레시피와 실험 결과를 공개했다.",
    "bodyHtml": "<p>Hugging Face 팀은 12월 7일 블로그 글 「Harness Adapters for All, Now!」에서 오픈 웨이트 모델이 Pi·Codex CLI·Hermes Agent 같은 에이전트 하네스(도구 실행 환경)를 더 잘 쓰도록 돕는 '하네스 어댑터'의 학습 경험과 레시피를 공개했다. 어댑터는 기본 가중치는 그대로 두고 작은 LoRA 가중치만 학습하는 방식으로, Inkling 2 Mini용으로 6종을 만들었다. Hub에는 이미 harness-adapter 태그로 약 200개의 학습 실행 결과가 올라와 있다.</p><blockquote>\"Harness adapters are small sets of weights that you add to a language model to help it use a particular harness.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>같은 모델도 하네스마다 프롬프트·도구·작업 방식이 달라 성능이 갈리는데, 어댑터는 이 '도구 적응' 문제를 작은 가중치로 해결한다. 팀 자체 평가에서 Pi 어댑터는 Terminal-Bench 2.1의 89개 과제 중 70.8%를 세 번 안에 풀어 기본 모델(56.2%)을 앞섰고, 시간 제한을 4시간으로 늘려 정답률이 비슷해진 경우에도 출력 토큰은 38%, 도구 호출은 22% 적게 썼다. Hermes Agent 어댑터도 SWE-bench Pro 어려운 과제 50개 중 42개를 풀어 기본 모델(36개)보다 많았다 — 다만 모두 작성 주체인 Hugging Face 팀의 실험 결과다.</p><h3>실무 적용</h3><p>학습은 하네스가 샌드박스에서 과제를 수행하면 검증기가 테스트로 채점하고, TRL의 비동기 GRPO가 도구 호출이 적은 성공 시도에 더 높은 보상을 주는 구조다. 글이 강조하는 핵심은 과제 선택으로, 항상 성공하거나 항상 실패하는 과제는 학습 신호가 없으므로 성공과 실패가 섞이는 난이도를 골라야 한다고 설명한다(약 5천 개 과제를 담은 UltraTerminal을 구축). 사내 코딩 에이전트를 오픈 모델로 운영하는 팀이라면, 자주 쓰는 하네스와 자체 저장소 과제로 어댑터를 만들어 비용과 응답 속도를 함께 줄이는 시나리오를 검토해 볼 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/harness-adapters-at-scale\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Introducing harness adapters: adapt your favorite model to your harness to improve performance and cost</a> — 하네스 어댑터 개념을 처음 소개하며 모델을 하네스에 맞춰 성능과 비용을 함께 개선하는 접근을 제시한 11월 글.</li><li><a href=\"https://huggingface.co/blog/inkling2mini\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Welcome Inkling 2 Mini, Cutting-edge Performance for your Local Setup</a> — 이번 어댑터 실험의 기반 모델인 Inkling 2 Mini를 로컬 실행용 고성능 모델로 소개한 출시 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 흐름을 '더 큰 모델'보다 '우리 도구에 맞춘 모델'이 실무 생산성을 좌우하는 단계로 읽는다. 같은 정답률이라도 토큰과 도구 호출이 줄면 비용과 대기 시간이 바로 줄어든다. 특히 학습 레시피와 과제 데이터까지 열려 있어, 폐쇄형 API에 의존하지 않고 팀의 작업 방식에 맞춘 에이전트를 실험할 수 있는 문턱이 한층 낮아졌다고 본다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/harness-adapters-for-all",
    "tags": [
      "AI Agents",
      "LoRA",
      "Reinforcement Learning"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-07-heuristic-evaluation-how-to",
    "category": "design",
    "date": "2026-12-07",
    "title": "휴리스틱 평가, 혼자 하면 놓치는 이유",
    "rawTitle": "How to Conduct a Heuristic Evaluation",
    "summary": "NN/g는 3~5명이 각자 독립적으로 1~2시간 평가한 뒤 결과를 모으는 휴리스틱 평가 절차를 단계별로 정리했다.",
    "bodyHtml": "<p>NN/g의 Kate Moran과 Kelley Gordon은 가이드 글 「How to Conduct a Heuristic Evaluation」에서 사용자 없이도 인터페이스의 사용성 문제를 찾아내는 휴리스틱 평가의 절차를 준비·독립 평가·통합의 3단계로 정리했다. 평가 기준으로는 Jakob Nielsen의 10가지 사용성 휴리스틱을 권하고, 프로토타입부터 게임·VR·음성 인터페이스까지 거의 모든 대상에 적용할 수 있다고 설명한다. 핵심은 한 명의 전문가가 아니라 3~5명이 서로의 결과를 보지 않은 채 각자 평가해야 한다는 점이다.</p><blockquote>\"Heuristics are guidelines, not laws.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>아무리 숙련된 평가자라도 혼자서는 문제의 일부만 발견하기 때문에, 서로 영향을 주지 않는 독립 평가가 방법의 성패를 가른다. 글은 범위를 한 가지 과업·한 섹션·한 사용자군·한 기기로 좁히고, 평가 시간은 1~2시간으로 제한하며, 첫 바퀴는 제품을 익히는 데만 쓰고 두 번째 바퀴에서 위반 사항을 기록하라고 권한다. 동시에 휴리스틱 위반이 곧 수정 대상은 아니라고 선을 긋는다 — 모바일의 햄버거 메뉴는 '기억보다 인식' 원칙을 어기지만 좁은 화면에서는 합리적인 절충일 수 있다.</p><h3>실무 적용</h3><p>리뉴얼 제안 단계에서 디자이너·기획자·개발자 3명이 같은 과업(예: 모바일에서 문의 접수)을 각자 평가하고, 스프레드시트에 '문제–위반 휴리스틱–개선안'을 한 줄씩 적은 뒤 어피니티 다이어그램으로 묶으면 반나절 안에 근거 있는 개선 목록이 나온다. 이렇게 모은 이슈 중 의견이 갈리거나 비즈니스 영향이 큰 항목을 다음 사용성 테스트의 검증 대상으로 넘기면, 적은 리서치 예산을 효과적으로 쓸 수 있다. 다만 글의 경고처럼 휴리스틱 평가는 사용자 리서치를 대체하지 못하므로 '가설 목록'으로 다루는 것이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/theory-heuristic-evaluations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Theory Behind Heuristic Evaluations</a> — 19명의 평가자가 16개 문제를 찾은 사례로, 평가자마다 발견하는 문제가 크게 달라 여러 명이 필요하다는 근거를 제시한 1994년 원전.</li><li><a href=\"https://www.nngroup.com/articles/ten-usability-heuristics/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: 10 Usability Heuristics for User Interface Design</a> — 평가의 기준이 되는 10가지 사용성 원칙의 정의와 예시를 정리한 대표 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 휴리스틱 평가를 '전문가 의견'이 아니라 '팀이 같은 언어로 문제를 말하게 만드는 도구'로 본다. 클라이언트 미팅에서 \"보기 불편하다\" 대신 \"8번 원칙(미니멀 디자인) 위반\"처럼 근거를 붙이면 수정 우선순위 논의가 훨씬 빨라진다. AI가 화면을 빠르게 만들어 내는 요즘일수록, 짧고 반복 가능한 이 점검 루틴이 품질의 하한선을 지켜 준다고 생각한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/",
    "tags": [
      "Heuristic Evaluation",
      "Usability",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-07-molmo3-open-3d-vision-model",
    "category": "ai",
    "date": "2026-12-07",
    "title": "Ai2 Molmo 3, 사진 속 3D 공간을 읽는 오픈 모델",
    "rawTitle": "Molmo 3: Bringing 3D understanding and grounding to an open vision-language model",
    "summary": "Ai2가 깊이·표면 방향·다중 시점 대응까지 이해하는 오픈 비전-언어 모델 Molmo 3(4B·8B)를 가중치·데이터·코드와 함께 공개했다.",
    "bodyHtml": "<p>Ai2(Allen Institute for AI)가 12월 3일 Hugging Face 블로그에서 비전-언어 모델 Molmo 3를 공개했다. 이미지를 설명하는 데 그치지 않고 물체까지의 거리, 표면의 방향, 다른 카메라 시점에서 같은 지점의 위치와 가려짐 여부까지 추정하는 것이 특징이다. 4B·8B 두 크기의 가중치와 학습 데이터, 학습 코드를 모두 공개했으며, Ai2가 일주일간 진행한 오픈 연구 공개 시리즈 'Beyond the Model'의 마지막 발표다.</p><blockquote>\"A vision-language model can accurately describe an image but still struggle to understand its 3D geometry.\"<cite>Hugging Face (Ai2)</cite></blockquote><h3>왜 중요한가</h3><p>Ai2 자체 평가에서 Molmo 3 8B는 지점별 깊이 추정 벤치마크 Depth-Eval에서 83.0점으로 Gemini 4 Argon(62.0)을 앞섰고, 두 지점 간 3D 거리 추정(Distance-Eval)에서도 76.0%로 Gemini 4 Argon(58.3%)·GPT-6 Astra(55.2%)보다 높았다. 다만 자연어 지시에 따른 포인팅·분할에서는 Gemini 4 Argon에 근소하게 뒤지는 등 모든 영역에서 우세한 것은 아니며, 수치는 모두 개발사가 직접 만든 벤치마크 결과라는 점도 감안해야 한다. 그럼에도 사진 한 장에서 '무엇이'뿐 아니라 '어디에, 얼마나 멀리'를 답하는 능력이 오픈 모델로 풀렸다는 것은 로보틱스·AR·3D 재구성 분야의 진입 장벽을 크게 낮춘다.</p><h3>실무 적용</h3><p>Molmo 3는 좌표를 텍스트로 생성하지 않고 특수 토큰으로 위치를 가리키는 구조에 분할 마스크와 3D 바운딩 박스를 더했고, 질의한 대상이 없으면 '찾지 못함'을 돌려주도록 신뢰도 임계값을 조절할 수 있다. 웹·커머스 쪽에서는 상품 사진에서 부위별 사용법을 짚어 주는 가이드, 공간 사진 기반 가구 배치 미리보기, 전시·체험 공간의 AR 안내처럼 '위치를 가리키는 UI'를 설계할 때 검토해 볼 만하다. 4B 모델도 공개됐으니 자체 이미지로 정확도와 '모른다'고 답하는 비율부터 측정한 뒤 도입 여부를 판단하는 것이 좋다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/allenai/molmoweb2\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Introducing MolmoWeb 2: Advancing open visual web agents with reinforcement learning</a> — 같은 주 Ai2가 공개한 오픈 시각 웹 에이전트로, 27B 모델이 Odysseys 복합 브라우징 과제 46.0%를 완수했다고 밝혔다.</li><li><a href=\"https://allenai.org/blog/molmopoint\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Ai2: MolmoPoint</a> — Molmo 3가 기반으로 삼은, 특수 토큰으로 이미지 속 위치를 가리키는 어텐션 기반 포인팅 구조를 소개한 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 Molmo 3를 '보는 AI'가 '공간을 이해하는 AI'로 넘어가는 신호로 읽는다. 특히 모르는 지점에 답을 거부하는 기능은 화려한 벤치마크보다 실제 서비스 신뢰도에 더 중요한 설계 포인트다. 데이터와 코드까지 열려 있는 만큼, 고객 프로젝트에서도 폐쇄형 API에 묶이지 않고 공간 인식 기능을 실험해 볼 여지가 생겼다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/molmo3",
    "tags": [
      "Vision-Language Model",
      "Spatial AI",
      "Open Source AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-06-interviewing-users-limits",
    "category": "design",
    "date": "2026-12-06",
    "title": "사용자 인터뷰, 어디까지 믿어야 할까",
    "rawTitle": "Interviewing Users",
    "summary": "NN/g는 인터뷰가 태도·인상 탐색엔 유용하지만 과거 행동 회상이나 기능 선호 예측엔 약하다고 짚는다.",
    "bodyHtml": "<p>NN/g의 Jakob Nielsen은 상시 가이드 글 「Interviewing Users」에서 사용자 인터뷰가 잘하는 일과 못하는 일을 구분한다. 사람들은 과거 행동을 정확히 기억하지 못하고 기억을 합리화하며, 설명만 듣고 새로운 기술이 어떻게 작동할지 상상하는 데에도 서툴다. 그래서 인터뷰는 구체적 UI 결정이 아니라 태도와 전반적 인상을 탐색하는 도구로 써야 한다는 것이 요지다.</p><blockquote>\"People can make up an opinion about anything, and they'll do so if asked.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 버튼 색, 드롭다운과 라디오 버튼 중 선택, 내비게이션 깊이 같은 질문은 인터뷰가 아니라 실제 디자인을 쓰는 모습을 관찰하거나 비교 테스트로 답해야 한다고 말한다. 질문을 받으면 없던 의견도 만들어 내는 '질의 효과' 때문에, 사용자가 원한다고 말한 것만 근거로 큰 디자인 변경을 하면 위험하다. 기능 수요를 물을 때 존재하지 않는 가짜 기능을 몇 개 섞어 기준선으로 삼으라는 조언도 눈에 띈다 — 사용자는 그런 기능도 칭찬하기 때문이다.</p><h3>실무 적용</h3><p>웹사이트 리뉴얼 초기 인터뷰는 \"어떤 기능이 있으면 쓰겠습니까\"보다 브랜드 인상, 가장 좋았거나 최악이었던 경험(중요 사건 기법) 같은 탐색형 질문에 집중하는 편이 낫다. 화면 구성이나 속도 체감처럼 행동으로 확인할 수 있는 항목은 프로토타입 사용성 테스트나 로그 분석으로 넘기고, 테스트 중 사용자가 자발적으로 내뱉는 말을 더 무게 있게 기록한다. 한 가지 방법만 쓸 예산이라면 글의 권고대로 인터뷰보다 사용성 테스트를 먼저 고르고, 가능하면 여러 방법으로 교차 검증한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: First Rule of Usability? Don't Listen to Users</a> — 사용자의 말보다 실제 행동을 관찰해야 한다는 원칙을 정리한 NN/g의 대표 글.</li><li><a href=\"https://www.nngroup.com/articles/critical-incident-technique/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Critical Incident Technique in UX</a> — 인터뷰에서 극단적 경험을 회상하게 해 구체적 인사이트를 끌어내는 중요 사건 기법을 소개한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 클라이언트 인터뷰와 사용자 인터뷰 모두에서 \"무엇을 원하나요\"라는 질문이 가장 위험한 질문이라고 본다. 인터뷰는 문제의 결을 파악하는 데 쓰고, 해결책의 정답은 관찰과 테스트에서 찾는 것이 우리 프로젝트 방식이다. 오래된 글이지만 AI로 리서치 속도가 빨라진 지금일수록 '말과 행동의 차이'라는 기본기가 더 중요해졌다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/interviewing-users/",
    "tags": [
      "User Research",
      "Interviews",
      "Usability"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-06-ash-compact-robot-vla",
    "category": "ai",
    "date": "2026-12-06",
    "title": "로봇 AI 모델 Ash, 60% 줄이고 엣지에서 구동",
    "rawTitle": "Ash: a leading Physical AI model built for the edge",
    "summary": "Multiverse Computing이 π0.5를 약 60% 압축한 로봇용 VLA 모델 Ash를 공개, 엣지 기기 구동과 성능 향상을 내세웠다.",
    "bodyHtml": "<p>Multiverse Computing이 12월 4일 Hugging Face 블로그에서 로봇용 비전-언어-행동(VLA) 모델 Ash를 공개했다. Physical Intelligence의 오픈소스 모델 π0.5에 자사 압축 기술 CompactifAI를 적용한 것으로, 범용형 Ash-Droid(1.51B)와 특화형 Ash-Libero(1.46B) 두 버전 모두 원본(3.62B)보다 약 60% 작다. 가중치 파일도 7.47GB에서 약 3GB로 줄었다.</p><blockquote>\"Most importantly, it fits on an off-the-shelf edge computer, where the original, as released, runs out of memory.\"<cite>Hugging Face (Multiverse Computing)</cite></blockquote><h3>왜 중요한가</h3><p>작성 팀이 직접 돌린 시뮬레이션 벤치마크에서 Ash-Droid는 RoboLab 120개 과제 41.8%(원본 30.6%), MolmoSpaces 30.8%(원본 20.5%)를 기록했고, Ash-Libero는 LIBERO-PRO에서 58.1%(원본 53.7%)를 냈다. 압축 모델이 원본보다 높게 나온 셈인데, 모두 시뮬레이션 결과이고 실제 로봇 테스트는 아직이라는 점은 본문도 밝힌다. 속도는 RTX 5080에서 53.6ms→25.7ms, 메모리는 약 7GB→3.5GB 수준으로 줄었고, 원본이 메모리 부족으로 돌지 않던 Jetson Orin Nano Super 8GB에서 약 0.2초대에 판단을 내린다.</p><h3>실무 적용</h3><p>두 모델은 Hugging Face에 공개됐고, 연 매출 2,000만 달러 미만 조직은 상업적 용도까지 무료로 쓸 수 있다(그 이상은 비상업 무료·상업 라이선스 별도). 하드웨어 스타트업이나 전시·체험형 프로젝트처럼 클라우드 연결이 불안정한 현장에서 로봇·키오스크 제어를 기기 안에서 처리하는 시나리오를 검토해 볼 만하다. 다만 도입 전에는 라이선스 조건과, 자체 환경에서의 실제 성공률을 반드시 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/MultiverseComputingCAI/quantization-aware-healing\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Quantization-Aware Healing: a compressed, 4-bit model that outperforms its full-precision original</a> — 같은 팀이 앞서 압축 모델이 원본을 넘어설 수 있다고 주장한 4비트 '힐링' 접근법.</li><li><a href=\"https://huggingface.co/blog/lerobot/lerobot-release-v070\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LeRobot v0.7.0: From Terabytes to Prompting Robots</a> — 오픈소스 로봇 학습 생태계 LeRobot의 최신 릴리스로, VLA 모델을 실제 로봇에 붙이는 도구 흐름을 보여준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 Ash를 'AI 경량화'가 텍스트 모델을 넘어 물리 세계로 확장되는 신호로 본다. 압축 모델이 원본보다 낫다는 결과는 흥미롭지만 작성 주체가 해당 팀이고 시뮬레이션 수치뿐이라, 실제 하드웨어 검증 결과가 나올 때까지는 가능성으로 읽는 것이 맞다. 그럼에도 8GB 엣지 보드에서 로봇 모델이 돈다는 사실만으로, 웹과 실물 공간을 잇는 인터랙티브 프로젝트의 설계 선택지는 분명히 넓어졌다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model",
    "tags": [
      "Physical AI",
      "Model Compression",
      "Edge AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-05-better-usability-tasks",
    "category": "design",
    "date": "2026-12-05",
    "title": "사용성 테스트 과제, 이렇게 쓰면 결과가 틀어진다",
    "rawTitle": "Write Better Qualitative Usability Tasks: Top 10 Mistakes to Avoid",
    "summary": "NN/g가 정리한 사용성 테스트 과제 작성의 10가지 실수 — 과제 문구 하나가 연구 결과를 바꾼다.",
    "bodyHtml": "<p>Nielsen Norman Group의 에이미 셰이드(Amy Schade)가 쓴 「Write Better Qualitative Usability Tasks: Top 10 Mistakes to Avoid」는 정성 사용성 테스트에서 참가자에게 주는 '과제' 문장을 어떻게 써야 하는지 다룬 상시 가이드다. 인터페이스에 있는 단어를 그대로 쓰거나, 해야 할 단계를 미리 알려 주거나, '어떻게 하시겠어요?'라고 묻는 식의 흔한 실수 10가지를 짚는다. 테스트 자체보다 그 앞단의 문장 설계가 결과를 좌우한다는 점을 상기시키는 글이다.</p><blockquote>\"how the task is written directly impacts the success of the study\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>과제에 화면의 메뉴명이 그대로 들어가면 참가자는 탐색 대신 단어 찾기를 하게 되고, 팀은 '잘 찾는다'는 잘못된 결론을 얻는다. 글은 또 정보를 찾는 데서 끝나지 않고 그 정보를 활용해야 하는 과제, 짧고 현실적인 시나리오, 마케팅 문구·내부 용어를 뺀 사용자 언어를 권한다. 감정을 자극하는 설정이나 정치·건강·종교·돈처럼 민감한 소재도 피하라고 한다. 모두 참가자의 행동이 아니라 과제 문장이 결과를 만들어 버리는 위험을 줄이기 위한 장치다.</p><h3>실무 적용</h3><p>웹사이트 리뉴얼 전후로 간단한 사용성 테스트를 할 때, 과제 초안을 쓴 뒤 화면 레이블과 단어가 겹치는지부터 점검하자. '회원가입을 하세요'처럼 기능을 지시하기보다 '다음 주 상담을 예약해 보세요'처럼 사용자의 최종 목표에서 출발하면 가입·로그인 같은 중간 단계의 문제도 자연스럽게 드러난다. 시즌성 콘텐츠나 날짜가 들어간 과제는 테스트 직전에 유효한지 다시 확인한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/task-scenarios-usability-testing/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Turn User Goals into Task Scenarios for Usability Testing</a> — 사용자 목표를 행동을 유도하는 시나리오로 바꾸되, 인터페이스 사용법은 드러내지 않는 방법을 다룬 짝 글이다.</li><li><a href=\"https://www.nngroup.com/articles/usability-testing-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Usability Testing 101</a> — 진행자·과제·참가자로 이뤄진 사용성 테스트의 기본 구조를 정리한 입문 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 사용성 테스트의 품질이 참가자 수보다 과제 문장에서 먼저 갈린다고 본다. 특히 AI로 테스트 과제나 설문 문항을 빠르게 뽑아 쓰는 경우가 늘면서, 화면 문구를 그대로 베낀 과제가 섞이기 쉬워졌다. 우리는 고객사 테스트를 준비할 때 이 10가지 실수를 체크리스트로 두고, 과제 초안을 참가자 관점에서 한 번 더 소리 내어 읽어 보는 과정을 거친다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/better-usability-tasks/",
    "tags": [
      "Usability Testing",
      "UX Research",
      "Task Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-05-qwen4-on-device-moe",
    "category": "ai",
    "date": "2026-12-05",
    "title": "Qwen 4 공개, 온디바이스 겨냥한 35B MoE",
    "rawTitle": "Welcome Qwen 4: Cutting-edge intelligence on-device",
    "summary": "알리바바 Qwen 팀이 토큰당 약 3.8B만 활성화하는 멀티모달 MoE 모델 Qwen4-35B-A3B를 Apache-2.0으로 공개했다.",
    "bodyHtml": "<p>Hugging Face가 12월 4일 알리바바 Qwen 팀과 함께 Qwen 4 출시 소식을 전했다. 첫 모델 Qwen4-35B-A3B는 텍스트·이미지·영상을 입력받는 네이티브 멀티모달 MoE 모델로, 주 파라미터 약 35B 가운데 토큰당 약 3.8B만 활성화되며 컨텍스트 창은 100만 토큰이다. 라이선스는 Apache-2.0이고, BF16·FP8과 함께 GGUF(Q4_K_M·Q6_K·Q8_0), MLX용 체크포인트가 함께 공개됐다.</p><blockquote>\"Qwen4-35B-A3B brings Qwen's full next-generation hybrid design into production.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>구조적으로는 Gated DeltaNet 레이어 3개와 Qwen Sparse Attention 레이어 1개를 묶은 패턴을 반복하는 하이브리드 설계에, 256개 전문가 중 8개와 공유 전문가 하나를 쓰는 MoE를 결합했다. 블로그는 훨씬 큰 Qwen 3.8 Flash Next와 비슷하거나 일부 과제에서 더 낫다고 설명하지만, 본문에 개별 벤치마크 수치는 없고 모델 카드로 안내한다. 대신 H200 한 장에서 vLLM 기준 단일 요청 약 330 tok/s, 동시 64요청 약 2,660 tok/s라는 서빙 수치와, Apple M5에서 MTP 추측 디코딩으로 생성 속도가 22% 빨라졌다는 결과를 제시했다.</p><h3>실무 적용</h3><p>transformers, llama.cpp, vLLM, SGLang, MLX, TRL 등 주요 도구가 출시 당일부터 지원하므로, 사내 서버나 고성능 노트북에서 바로 시험해 볼 수 있다. 추론 강도를 'xhigh'부터 'off'까지 조절하는 옵션이 있어, 단순 분류·요약은 낮게, 복잡한 문서 분석은 높게 두는 식으로 속도와 품질을 나눠 쓸 수 있다. 이미지·영상 입력까지 한 모델로 처리하니 상품 이미지 설명 생성이나 매뉴얼 영상 요약 같은 웹 서비스 기능을 외부 API 없이 구성하는 선택지가 생긴다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/qvac/visionpsy2-blog\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs</a> — 1B 미만 온디바이스 VLM 두 종을 Apache 2.0으로 공개했으며, 850M 모델이 26개 벤치마크 평균 69.30을 기록했다고 밝혔다.</li><li><a href=\"https://huggingface.co/blog/Arm/edge-ai-in-wonderland\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Edge AI in wonderland</a> — Arm CPU만으로 2비트 양자화 번역 모델(약 600MB, 33개 언어)과 음성 합성을 기기 안에서 돌리는 사례를 소개한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 Qwen 4를 '큰 모델의 능력을 작은 활성 파라미터로 쓰는' 흐름이 실무 단계에 들어섰다는 신호로 본다. 다만 벤치마크 수치가 본문이 아닌 모델 카드에만 있고 비교 대상도 자사 모델이라, 도입 전에는 우리 데이터로 직접 검증하는 과정이 필요하다. 우리는 개인정보나 사내 문서를 외부로 보내기 어려운 고객사 프로젝트에서 이런 오픈 모델을 우선 후보로 검토할 계획이다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/qwen4",
    "tags": [
      "Qwen",
      "Open Models",
      "On-Device AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-04-definition-of-user-experience",
    "category": "design",
    "date": "2026-12-04",
    "title": "UX의 정의, 다시 읽는 노먼·닐슨의 원칙",
    "rawTitle": "The Definition of User Experience (UX)",
    "summary": "돈 노먼과 제이콥 닐슨이 정리한 UX의 정의는 UI·사용성보다 넓은, 회사와의 모든 접점을 아우르는 개념이다.",
    "bodyHtml": "<p>Nielsen Norman Group의 대표 글 「The Definition of User Experience (UX)」는 돈 노먼과 제이콥 닐슨이 1998년에 처음 정리한 뒤 지금까지 UX라는 말의 기준점 역할을 해 왔다. 글은 UX를 최종 사용자가 한 회사와 그 서비스·제품과 맺는 상호작용의 모든 측면으로 정의하고, 이를 사용자 인터페이스나 사용성과 분명히 구분한다. AI 기능과 에이전트가 쏟아지는 지금, 'UX가 무엇을 책임지는가'를 다시 확인하기에 좋은 출발점이다.</p><blockquote>\"The first requirement for an exemplary user experience is to meet the exact needs of the customer, without fuss or bother.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글이 강조하는 핵심은 UX가 화면 하나의 완성도로 결정되지 않는다는 점이다. 영화 리뷰 사이트의 검색 UI가 완벽해도 데이터베이스에 대형 스튜디오 작품만 있다면 사용자 경험은 나쁘다는 예시처럼, 경험은 콘텐츠·서비스 운영·마케팅까지 포함한 전체의 결과다. 또한 사용성은 UI의 품질 속성(배우기 쉬움, 효율, 만족감 등)이고 UX는 그보다 넓은 개념이라는 구분은 지금도 팀 간 역할을 정리할 때 유효하다.</p><h3>실무 적용</h3><p>웹사이트 리뉴얼에서 흔히 '디자인을 새로 하면 경험이 좋아진다'고 기대하지만, 이 정의에 따르면 고객의 실제 필요를 정확히 채우는 콘텐츠·기능·응대 흐름이 먼저다. 기획 단계에서 화면 목록보다 '사용자가 이 사이트에서 해결하려는 일'을 먼저 정의하고, 엔지니어링·마케팅·그래픽·인터페이스 디자인이 한 경험으로 맞물리는지 점검하는 체크리스트를 두는 것이 좋다. 체크리스트에 고객 요구를 충족하는 것 이상의 단순함과 우아함이 있는지도 함께 묻는다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/usability-101-introduction-to-usability/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Usability 101: Introduction to Usability</a> — 본문이 직접 연결하는 사용성의 정의로, UX와 사용성의 범위 차이를 이해하는 짝 글이다.</li><li><a href=\"https://www.nngroup.com/articles/ux-basics-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: UX Basics: Study Guide</a> — UX 기초 개념을 주제별로 묶은 학습 가이드로, 팀 온보딩 자료로 활용하기 좋다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 오래된 정의가 오히려 AI 시대에 더 날카로워졌다고 본다. 챗봇이나 자동화 기능을 붙여도 고객의 '정확한 필요'를 번거로움 없이 해결하지 못하면 경험은 나아지지 않는다. 우리는 고객사 프로젝트를 시작할 때 UI 시안보다 먼저 고객 여정 전체에서 막히는 지점을 찾는 것을 기본 순서로 삼고 있다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/definition-user-experience/",
    "tags": [
      "UX",
      "Usability",
      "UX Fundamentals"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-04-medgemma-2-open-health-model",
    "category": "ai",
    "date": "2026-12-04",
    "title": "구글, 오프라인 의료 AI 오픈 모델 MedGemma 2 공개",
    "rawTitle": "Introducing MedGemma 2: our most advanced open model for healthcare",
    "summary": "Gemma 4 기반 의료 특화 오픈 모델 MedGemma 2가 26B MoE와 온디바이스용 E4B 두 가지로 공개됐다.",
    "bodyHtml": "<p>구글이 12월 3일 의료 특화 오픈 모델 MedGemma 2를 공개했다. Gemma 4를 바탕으로 확장된 임상 지식을 학습했으며, 추론 시 4B 파라미터만 활성화하는 26B MoE 모델과 휴대폰·태블릿·노트북에서 돌아가는 온디바이스용 E4B 모델 두 가지로 나왔다. 2025년 첫 버전은 18개월 동안 1,000만 회 이상 다운로드되고 1,000개가 넘는 파생 모델을 낳았다고 구글은 밝혔다.</p><blockquote>\"개발자는 이제 MedGemma 2로 임상의가 환자 이력을 조회하고 … 병원 가이드라인을 인용할 수 있는, 완전히 오프라인으로 동작하는 맞춤형 임상 도구를 만들 수 있다.\"<cite>Google Blog (번역)</cite></blockquote><h3>왜 중요한가</h3><p>이번 버전의 초점은 '환자 데이터가 있는 곳에서 실행되는' 의료 AI다. FHIR 전자의무기록을 다루는 도구 사용, 가이드라인에 따라 임상 점수를 계산하는 코드 생성, 기관 가이드라인이나 PubMed 구절 인용 같은 기능을 오픈 모델로 제공해, 민감한 데이터를 외부로 보내지 않고도 임상 보조 도구를 만들 수 있게 했다. 다만 발표문에는 벤치마크 수치가 없고, 임상의 감독과 현장 검증을 전제로 설계됐다고 명시돼 있다.</p><h3>실무 적용</h3><p>모델은 Hugging Face, llama.cpp, Ollama, Unsloth, MLX, LiteRT-LM 등 익숙한 경로로 바로 받아 쓸 수 있고, Google Cloud에서도 배포할 수 있다. 의료·헬스케어 고객사의 웹·앱을 만드는 팀이라면 E4B를 활용한 오프라인 문진 보조나 내부 가이드라인 검색처럼 개인정보 부담이 적은 시나리오부터 시험해 볼 만하다. 결과물은 반드시 '진단'이 아닌 '임상의 보조'로 UI 문구와 흐름을 설계해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://research.google/blog/medgemma-our-most-capable-open-models-for-health-ai-development/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Research: MedGemma 첫 공개 글</a> — 2025년 첫 MedGemma 발표로, 이번 2세대가 무엇을 확장했는지 비교하는 기준점이다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Introducing mid-conversation instructions in the Gemini API</a> — 같은 날 공개된 기능으로, 대화 도중 시스템 지시와 도구를 바꾸면서도 프롬프트 캐시를 유지할 수 있어 에이전트형 서비스 설계에 참고가 된다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 MedGemma 2를 '규제 산업도 오픈 모델로 AI를 도입할 수 있다'는 신호로 본다. 클라우드 API로는 넘기 어려웠던 개인정보 장벽을 온디바이스 실행이 낮춰 주기 때문이다. 다만 의료 영역에서는 모델 성능보다 책임 소재와 고지 문구가 먼저이므로, 우리는 관련 프로젝트에서 출처 표시와 '전문가 확인 필요' 안내를 화면 설계의 기본 요소로 둘 것이다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/health/medgemma-2/",
    "tags": [
      "MedGemma",
      "Healthcare AI",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-03-december-2026-wallpapers",
    "category": "design",
    "date": "2026-12-03",
    "title": "15년 넘게 이어진 커뮤니티 월페이퍼, 12월호",
    "rawTitle": "A Little Magic In December’s Hustle (2026 Wallpapers Edition)",
    "summary": "Smashing Magazine이 전 세계 작가들이 직접 만든 2026년 12월 데스크톱 월페이퍼 모음을 달력 포함·미포함 버전으로 공개했다.",
    "bodyHtml": "<p>Smashing Magazine이 11월 30일 Cosima Mielke 명의로 2026년 12월 데스크톱 월페이퍼 모음을 공개했다. 전 세계 디자이너·일러스트레이터가 직접 기획한 작품을 달력이 들어간 버전과 빠진 버전으로 나눠, 320×480 모바일 해상도부터 2560×1440까지 다양한 크기로 내려받을 수 있게 했다. 15년 넘게 매달 이어져 온 연재로, 이번 호에도 진저브레드 하우스, 리투아니아 크리스마스이브 식탁, 눈 덮인 숲속 발자국, 얼어붙은 호수 항공 사진 등 작가마다 전혀 다른 해석이 실렸다.</p><blockquote>\"So why not take a moment amid the end-of-year hustle to set the mood for December.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>이 연재의 핵심은 주제를 매체가 정하지 않는다는 점이다. Smashing은 작품의 테마가 작가 스스로 처음부터 디자인한 것이라고 밝히며, 참여 안내 페이지 하나로 누구나 다음 호에 응모할 수 있게 열어 두었다. 15년 넘게 같은 형식이 유지된 것은 '정해진 틀 + 자유로운 내용'이라는 구조가 커뮤니티 참여를 꾸준히 끌어내는 데 효과적이라는 방증이다.</p><h3>실무 적용</h3><p>작품을 보는 것 이상으로 배울 점은 배포 방식이다. 하나의 그래픽을 달력 유무·해상도별로 체계적으로 파생시키는 작업은 반응형 이미지 세트나 SNS 채널별 에셋을 만드는 일과 같은 문제다. 연말 시즌 캠페인을 준비하는 팀이라면 마스터 아트보드 하나에서 모바일·데스크톱·와이드 비율을 일관된 규칙으로 뽑아내는 템플릿을 미리 만들어 두는 것이 좋고, 텍스트(날짜·문구)가 들어가는 버전과 들어가지 않는 버전을 분리해 두면 재사용성이 크게 높아진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://smashingmagazine.com/2026/10/desktop-wallpaper-calendars-november-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: A Spark Of Color In November’s Gray (2026 Wallpapers Edition)</a> — 바로 앞선 11월호로, 같은 형식 안에서 계절에 따라 색감과 소재가 어떻게 달라지는지 비교해 볼 수 있다.</li><li><a href=\"https://www.smashingmagazine.com/2015/12/desktop-wallpaper-calendars-join-in/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: 월페이퍼 연재 참여 안내</a> — 다음 호에 작품을 응모하려는 디자이너를 위한 참여 방법 페이지로, 이 연재가 커뮤니티 기여로 운영된다는 점을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 연재를 '꾸준함이 브랜드가 되는' 대표적인 콘텐츠 운영 사례로 본다. 거창한 기획 없이도 매달 같은 날 같은 형식으로 발행하는 리듬 자체가 독자에게 기다림을 만든다. 브랜드 사이트를 운영하는 고객사에도 시즌 배경화면이나 월간 일러스트처럼 작고 반복 가능한 콘텐츠 포맷을 하나 정해, 디자인 템플릿과 발행 일정을 고정해 두는 방식을 권하고 싶다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/11/desktop-wallpaper-calendars-december-2026/",
    "tags": [
      "Wallpapers",
      "Illustration",
      "Community"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-03-gemini-4-live-translate",
    "category": "ai",
    "date": "2026-12-03",
    "title": "Gemini 4 Live, 첫 음성 응답 0.39초 시대",
    "rawTitle": "Introducing Gemini 4 Live and Gemini 4 Live Translate",
    "summary": "구글이 첫 응답 지연을 3배 넘게 줄인 실시간 음성 모델 Gemini 4 Live와 70개+ 언어 동시통역 Gemini 4 Live Translate를 공개했다.",
    "bodyHtml": "<p>구글이 12월 2일 실시간 음성 AI 모델 Gemini 4 Live와 Gemini 4 Live Translate를 발표했다. Gemini 4 Live는 이전 세대인 Gemini 3.8 Live 대비 첫 음성 응답까지의 시간을 3배 넘게 줄여 0.39초를 기록했고, 음성 에이전트 벤치마크 Tau Voice v2에서 65.1%에서 79.6%로 점수를 끌어올렸다. Live Translate는 70개 이상 언어에서 통역 시작 대기 시간을 3초 이상에서 2초 미만으로 거의 절반 줄였다.</p><blockquote>\"Gemini 4 Live and Gemini 4 Live Translate deliver faster, higher-quality, real-time audio experiences\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>음성 인터페이스에서 1초 남짓한 지연은 대화를 '기다림'으로 바꾸는 경계선이다. 0.39초는 사람 사이 대화의 턴 전환 간격에 가까워, 음성 AI가 비로소 자연스러운 대화 상대처럼 느껴질 수 있는 수준이다. 여기에 여러 단계의 도구 호출이 백그라운드에서 도는 동안 사용자에게 먼저 응답해 주는 기능, 카메라·화면 변화에 모델이 먼저 말을 거는 '프로액티브 비디오', 2,000개가 넘는 프리셋 음성이 더해져 단순 음성 비서를 넘어 실시간 에이전트로 성격이 바뀌고 있다. 모든 오디오에는 SynthID 워터마크가 들어간다.</p><h3>실무 적용</h3><p>개발자는 Google AI Studio와 Gemini Live API, Antigravity에서 프리뷰로 바로 써 볼 수 있다(커스텀 음성 복제는 Gemini API Tier 3 프로젝트 한정). 고객 상담, 예약 접수, 매장 안내처럼 응답 속도가 체감 품질을 좌우하는 서비스라면 이번 세대부터 음성 채널 도입을 다시 검토할 만하다. Live Translate는 Android·iOS의 Google 번역 앱과 Google Meet(자격 있는 구독자)에 순차 적용되며, 한국은 스마트 안경 초기 출시국에도 포함돼 다국어 응대가 필요한 현장 서비스에서 활용 여지가 크다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-gemini-3-8-live-extended-thinking/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Gemini 3.8 Live 발표</a> — 이번 모델의 직전 세대로, 지연 시간과 벤치마크 개선 폭을 비교하는 기준점이 된다.</li><li><a href=\"https://ai.google.dev/gemini-api/docs/live-api\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google AI for Developers: Gemini Live API 문서</a> — 실시간 음성·영상 스트리밍 세션을 구현하는 공식 개발 문서로, 프로액티브 비디오 등 프리뷰 기능을 연동할 때 출발점이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표를 '음성이 웹사이트의 정식 인터페이스가 되는 시점'의 신호로 읽는다. 지연이 사람 대화 수준으로 내려오면, 문의 폼이나 챗봇 대신 음성으로 바로 묻고 답하는 경험이 현실적인 선택지가 된다. 다만 음성 복제와 워터마크 정책처럼 신뢰와 관련된 요소를 설계 초기부터 함께 고려해야 하며, 우리는 고객사 사이트에 음성 기능을 제안할 때 응답 속도 측정과 고지 문구를 기본 체크 항목으로 넣을 계획이다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
    "tags": [
      "Gemini",
      "Voice AI",
      "Real-time Translation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-02-cross-browser-testing-checklist",
    "category": "design",
    "date": "2026-12-02",
    "title": "내 실수로 만드는 크로스브라우저 테스트 체크리스트",
    "rawTitle": "Building A Personal Cross-Browser Testing Checklist From Hard-Won Mistakes",
    "summary": "Smashing Magazine이 실제 기기 테스트로 날짜 파싱·100vh·100vw 같은 브라우저 차이를 짚고, 과거 실패에서 체크리스트를 만드는 법을 정리했다.",
    "bodyHtml": "<p>Smashing Magazine에 12월 1일 실린 Naima Nasrullah의 글은 Chrome·Edge·Firefox·Safari 데스크톱과 실제 iPhone·Pixel에서 같은 코드 수십 줄을 돌려 본 결과를 바탕으로, '쓸모 있는' 크로스브라우저 테스트 체크리스트를 어떻게 쓰는지 보여 준다. 핵심은 '레이아웃 확인' 같은 막연한 항목 대신, 브라우저·조건·눈에 보이는 결과를 한 문장에 담은 구체적인 항목을 쓰라는 것이다. 개발에 쓰는 브라우저 하나만 보면 이런 차이는 전부 보이지 않는다는 점이 출발점이다.</p><blockquote>\"A checklist built from your own past failures is going to be far sharper than a generic one.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>글이 든 사례는 하나같이 실제 사용자 피해로 이어지는 것들이다. \"10-03-2024\"를 new Date()에 넘기면 Chromium과 Firefox는 10월 3일로 읽고 Safari는 Invalid Date를 돌려줘, 예약 날짜가 틀리거나 폼이 아예 제출되지 않는다. 휴대폰에서 100vh는 툴바가 접힌 상태 기준이라 iPhone 16에서는 82px, Pixel 9에서는 56px이 툴바 뒤에 가려지고, Windows의 Chrome·Edge에서는 100vw가 스크롤바 폭 15px만큼 가로 스크롤을 만든다. 모두 맥북 데스크톱 리뷰에서는 드러나지 않는 버그다.</p><h3>실무 적용</h3><p>당장 반영할 수 있는 항목은 분명하다. 시스템 간 날짜는 ISO 8601로 주고받고 사용자 입력 날짜는 명시적 포맷으로 파싱하며, 전체 높이 섹션은 100svh·100dvh를, 전체 폭 섹션은 100vw 대신 width: 100%를 쓴다. 그리고 QA 체크리스트를 \"실제 iPhone에서 Safari 툴바가 펼쳐진 상태로 하단 고정 버튼이 보인다\"처럼 기기·조건·결과 형식으로 다시 쓰고, Chrome 개발자 도구의 기기 모드는 어디까지나 근사치이므로 실기기 확인을 대체하지 않는다는 점을 팀 규칙으로 둔다.</p><h3>교차 참고</h3><ul><li><a href=\"https://smashingmagazine.com/2026/11/ai-sped-up-build-how-can-accessibility-testing-keep-up/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: AI Sped Up The Build: How Can Accessibility Testing Keep Up?</a> — AI로 빨라진 구현 속도에 맞춰 접근성 테스트를 어떻게 릴리스 과정에 붙일지 다룬 글로, 테스트 자동화라는 같은 고민을 공유한다.</li><li><a href=\"https://smashingmagazine.com/2026/11/modern-css-might-make-your-front-end-more-complex/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Modern CSS Might Make Your Front-End More Complex</a> — 새 CSS 기능이 늘수록 브라우저별 지원 차이와 검증 부담도 커진다는 점을 짚은 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글의 가장 큰 가치를 '체크리스트는 사고 기록'이라는 관점에서 찾는다. 프로젝트마다 들어온 브라우저 관련 문의를 기기·조건·결과 한 줄로 남겨 두면, 그 목록이 곧 다음 프로젝트의 QA 기준이 된다. 특히 랜딩 페이지의 하단 고정 CTA와 예약·문의 폼은 전환과 직결되므로, 실제 iPhone과 Android 기기 확인을 출시 전 필수 단계로 고정해 두는 것이 가장 비용 대비 효과가 큰 투자다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/12/building-personal-cross-browser-testing-checklist/",
    "tags": [
      "Cross-Browser Testing",
      "CSS",
      "QA"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-02-dr-tulu-2-open-deep-research-agent",
    "category": "ai",
    "date": "2026-12-02",
    "title": "Ai2 DR Tulu 2, 시뮬레이션으로 키운 4B 리서치 에이전트",
    "rawTitle": "Introducing DR Tulu 2: An open deep research agent trained in diverse simulated environments",
    "summary": "Ai2가 오프라인 시뮬레이션 검색 환경에서 학습한 4B 오픈 딥리서치 에이전트 DR Tulu 2와 환경 생성 프레임워크 DR-Anything을 공개했다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 12월 1일 Hugging Face 블로그를 통해 오픈 딥리서치 에이전트 DR Tulu 2와, 그 학습 환경을 자동으로 만들어 주는 프레임워크 DR-Anything을 공개했다. 40억(4B) 파라미터에 증류 없이 학습한 DR-Tulu2-4B는 일반 웹·금융·과학 리서치를 아우르는 10개 벤치마크 중 9개에서 오픈 딥리서치 에이전트 최고 성능을 기록했다고 Ai2는 밝혔다. 모델 가중치, 방법론, 학습 인프라와 시뮬레이션 환경까지 모두 공개했다.</p><blockquote>\"Training in these simulated environments transfers to searching on the live web with no observed sim-to-real gap.\"<cite>Ai2 (Hugging Face Blog)</cite></blockquote><h3>왜 중요한가</h3><p>딥리서치 에이전트를 강화학습으로 훈련하려면 한 번의 과제에 100회 넘는 검색이 필요하고, 학습 한 번에 약 1천만 건의 검색 쿼리가 쌓인다. 첫 DR Tulu는 검색 API 비용만 학습 1회당 약 5천 달러가 들었는데, DR-Anything은 문서를 미리 모아 로컬에서 검색을 서빙해 같은 실험의 검색 비용을 4,548달러에서 17.52달러로, 검색 대기 시간을 평균 186초에서 0.8초로 줄였다. 덕분에 12만 8천 토큰 컨텍스트와 과제당 최대 150회의 도구 호출이라는 긴 호흡의 학습이 가능해졌고, 결과적으로 가장 강한 오픈 베이스라인보다 평균 9.7점 높은 성능을 냈다.</p><h3>실무 적용</h3><p>눈여겨볼 점은 문서 묶음과 소수의 시드 질문만으로 학습 질문·채점 기준·검색 환경을 자동 생성한다는 구조다. Ai2 실험에서는 질문 100개 정도로도 새로운 리서치 과제 성능이 개선됐다. 금융·과학처럼 특정 문서 집합이 중요한 도메인이라면, 상용 웹검색 API에 의존하지 않고 사내 문서로 소형 리서치 에이전트를 맞춤 학습하는 길이 현실적인 선택지로 열린 셈이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face (IBM Research): Harness Engineering Through Configuration: What VAKRA Taught CUGA</a> — 같은 GPT-OSS-120B 모델로 하네스만 개선해 멀티홉 과제 성공률을 19%에서 52.8%로 끌어올린 사례로, '모델 밖'의 설계가 에이전트 성능을 좌우한다는 같은 흐름을 보여 준다.</li><li><a href=\"https://huggingface.co/blog/agentic-evals\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: How to build and maintain an agentic evaluation</a> — 에이전트 평가를 어떻게 설계하고 유지할지 다룬 글로, DR Tulu 2의 벤치마크 수치를 읽을 때 함께 볼 만하다.</li></ul><h3>Wemeet의 관점</h3><p>DR Tulu 2가 던지는 메시지는 '큰 모델'보다 '좋은 학습 환경'이 경쟁력이 된다는 것이다. 4B 모델이 훨씬 큰 모델 기반 에이전트를 앞섰다는 결과는, 웹 서비스에 리서치·검색형 AI 기능을 붙일 때 비용과 응답 속도를 크게 낮출 여지를 보여 준다. Wemeet은 고객사의 자체 콘텐츠·문서를 기반으로 한 사내 검색·요약 기능을 설계할 때, 이런 소형 오픈 에이전트를 우선 검토 대상에 올릴 계획이다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/dr-tulu2",
    "tags": [
      "AI Agents",
      "Deep Research",
      "Open Source AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-01-open-ended-vs-closed-questions",
    "category": "design",
    "date": "2026-12-01",
    "title": "사용자 리서치, 질문을 '어떻게' 열어야 할까",
    "rawTitle": "Open-Ended vs. Closed Questions in User Research",
    "summary": "NN/g가 정리한 열린 질문과 닫힌 질문의 차이, 유도 질문을 피하는 법, 인터뷰·사용성 테스트에서 바로 쓰는 질문 패턴을 짚었다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Maria Rosala가 쓴 「Open-Ended vs. Closed Questions in User Research」는 인터뷰와 사용성 테스트에서 질문의 형태가 얻을 수 있는 인사이트의 양을 결정한다는 점을 정리한 상시 가이드다. 열린 질문은 참가자가 무엇을 얼마나 자세히 말할지 스스로 고르게 하고, 닫힌 질문은 '예/아니오'나 짧은 사실처럼 제한된 답만 돌려준다. 글은 두 유형의 쓰임새를 구분하고, 닫힌 질문을 열린 질문으로 바꾸는 구체적인 문장 패턴까지 제시한다.</p><blockquote>\"The greatest benefit of open-ended questions is that they allow you to find more than you anticipate.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>닫힌 질문은 대화를 멈추게 하고, 연구자가 미리 예상한 답만 확인하게 만든다. 더 큰 문제는 \"그 경험이 도움이 됐나요?\"처럼 답을 암시하는 유도 질문이 되기 쉽다는 점이다. NN/g는 '했나요(did)·였나요(was)'로 시작하는 질문을 '어떻게(how)·무엇을(what)'로 바꾸는 것만으로도 참가자의 멘탈 모델과 예상치 못한 동기를 끌어낼 수 있다고 설명한다. 반대로 설문처럼 통계 분석이 목적일 때는 닫힌 질문이 응답률과 분석 효율 면에서 여전히 유리하다.</p><h3>실무 적용</h3><p>인터뷰 가이드를 쓸 때 \"자녀가 있나요? 직장인인가요?\" 같은 사실 질문을 나열하지 말고 \"본인 소개를 조금 해 주세요\" 하나로 묶어 보는 것이 출발점이다. 사용성 테스트 중에는 \"이해되시나요?\" 대신 \"이 화면을 어떻게 보셨어요?\", \"예상과 어떻게 달랐나요?\"처럼 묻고, 답이 나오면 \"조금 더 말씀해 주세요\" 같은 탐색 질문으로 이어 간다. 닫힌 질문은 세부 사실을 확인하는 후속 질문에만 아껴 쓰는 것이 원칙이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/the-funnel-technique-in-qualitative-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Funnel Technique in Qualitative User Research</a> — 넓은 열린 질문에서 시작해 점차 좁은 질문과 닫힌 질문으로 내려가며 타당성을 지키는 깔때기 기법.</li><li><a href=\"https://www.nngroup.com/articles/user-interviews/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: User Interviews 101</a> — 인터뷰 준비부터 진행, 분석까지 사용자 인터뷰의 기본 절차를 정리한 입문 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객 인터뷰의 품질이 질문 '목록'보다 질문 '문장'에서 갈린다고 본다. 특히 클라이언트 담당자가 직접 인터뷰를 진행하면 확인하고 싶은 가설을 닫힌 질문으로 던지기 쉬운데, 이렇게 하면 이미 아는 답만 다시 듣게 된다. 리서치 킥오프 때 '닫힌 질문 → 열린 질문' 변환표를 함께 나눠 두는 것만으로도 인터뷰에서 얻는 발견의 밀도가 눈에 띄게 달라진다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/open-ended-questions/",
    "tags": [
      "User Research",
      "Interviewing",
      "Usability Testing"
    ],
    "thumb": ""
  },
  {
    "id": "2026-12-01-state-of-open-source-hf-fall-2026",
    "category": "ai",
    "date": "2026-12-01",
    "title": "오픈소스 AI, 프런티어와 몇 달 차·비용은 10분의 1",
    "rawTitle": "State of Open Source on Hugging Face: Fall 2026",
    "summary": "Hugging Face의 2026 가을 오픈소스 현황 보고서는 오픈 모델이 비용 대비 성능으로 프런티어를 바짝 추격하고 에이전트가 Hub의 주요 사용자로 떠올랐다고 분석했다.",
    "bodyHtml": "<p>Hugging Face 정책·커뮤니티 팀(Irene Solaiman, Avijit Ghosh, Adina Yakefu 등)이 11월 30일 「State of Open Source on Hugging Face: Fall 2026」을 발표했다. Hub는 공개 모델 300만 개, 데이터셋 100만 개, Spaces 150만 개를 넘어섰고, 올해 10개월 동안 약 200만 개의 저장소가 새로 생겼다. 보고서는 오픈 모델이 독점 프런티어 모델에 비해 벤치마크에 따라 2~5개월 정도 뒤처져 있지만, 비용은 대략 10분의 1 수준이라고 정리한다.</p><blockquote>\"Open models overall now trail the proprietary frontier by only a few months at roughly a tenth of the cost.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>보고서에 따르면 Qwen3.8-27B는 공개 첫 달에 1만 3천 개 이상의 좋아요를 받아 역대 가장 빠른 확산 기록을 세웠고, 가장 많은 좋아요를 받은 오픈 모델 대다수가 Qwen·Kimi·DeepSeek 등 중국 연구소에서 나왔다. 동일 하네스로 평가한 소프트웨어 엔지니어링 리더보드에서 GLM-5.3과 Kimi K3는 과제 69%를 해결해 최상위권과 몇 %포인트 차이에 그쳤고, 과제당 비용은 약 70% 낮았다. 다만 과학 연구형 벤치마크에서는 여전히 격차가 크다고 보고서는 솔직하게 짚는다.</p><h3>실무 적용</h3><p>눈여겨볼 대목은 에이전트다. 9월 Hub에서 새로 만들어진 저장소 일곱 개 중 하나가 에이전트 태그가 붙은 클라이언트에서 나왔고, 에이전트가 만든 Spaces는 4월 약 3천 개에서 9월 6천5백 개로 두 배 넘게 늘었다. 제품 팀 입장에서는 '최고 성능 모델 하나'를 고르기보다 과제별로 비용 대비 성능을 따져 오픈 모델과 상용 모델을 섞어 쓰는 구성이 현실적인 선택지가 됐다. 라이선스도 소형 모델은 MIT·Apache 2.0, 초대형 모델은 MaaS 제한을 둔 커스텀 라이선스로 갈리고 있어 도입 전 확인이 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source on Hugging Face (Spring 2026)</a> — 같은 팀이 봄에 낸 이전 보고서로, 이번 가을판과 비교하면 반년 사이의 변화 속도가 보인다.</li><li><a href=\"https://huggingface.co/blog/inkling2mini\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Welcome Inkling 2 Mini, Cutting-edge Performance for your Local Setup</a> — 보고서가 '서구 오픈 모델 중 Hub 최단기 흥행'으로 꼽은 Inkling-2-Mini의 출시 소개.</li></ul><h3>Wemeet의 관점</h3><p>이 보고서는 Hugging Face가 직접 작성한 것이라 오픈 생태계에 우호적인 시각이 깔려 있다는 점을 감안해 읽어야 한다. 그럼에도 '몇 달 늦지만 10분의 1 가격'이라는 구도는 중소 규모 웹 서비스에 AI 기능을 붙이는 방식 자체를 바꾼다. Wemeet은 고객사 프로젝트에서 요약·분류처럼 반복 호출이 많은 기능은 오픈 모델로, 고난도 추론은 상용 모델로 나누는 하이브리드 구성을 기본 설계안으로 검토할 생각이다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
    "tags": [
      "Open Source AI",
      "Hugging Face",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-30-ux-research-cheat-sheet",
    "category": "design",
    "date": "2026-11-30",
    "title": "언제 어떤 UX 리서치를 할까: 단계별 치트시트",
    "rawTitle": "UX Research Cheat Sheet",
    "summary": "NN/g의 UX 리서치 치트시트를 바탕으로 발견·탐색·테스트·경청 4단계별 대표 방법과 '오늘 당장 시작하라'는 원칙을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Susan Farrell이 2017년에 쓰고 이후 갱신해 온 「UX Research Cheat Sheet」는 프로젝트 단계마다 쓸 수 있는 리서치 방법을 한 장의 메뉴처럼 정리한 상시 가이드다. 단계는 발견(Discover)·탐색(Explore)·테스트(Test)·경청(Listen) 네 가지로 나뉘고, 현장 조사·다이어리 스터디·카드 소팅·벤치마크 테스트·설문·분석 리뷰 같은 방법이 각 단계에 배치된다. '언제 리서치를 해야 하느냐'는 가장 흔한 질문에 대한 NN/g의 답이 이 글에 담겨 있다.</p><blockquote>\"The important thing is not to execute a giant list of activities in rigid order, but to start somewhere and learn more and more as you go along.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글의 답은 세 가지다. 지금 있는 단계에서 바로 하라, 모든 단계에서 하라, 예산이 부족하면 대부분을 초기에 쓰되 후반 보완 리서치 몫을 남겨 두라. 특히 단 하나만 할 수 있다면 기존 시스템 개선에는 정성적(소리 내어 생각하기) 사용성 테스트가 가장 효과적이라고 못 박는다. 분석 데이터는 '무엇'을 알려 주지만 '왜'는 알려 주지 않으므로, 데이터가 던진 질문을 들고 다시 사용자 테스트로 가라는 조언이 핵심이다.</p><h3>실무 적용</h3><p>웹 리뉴얼 프로젝트라면 발견 단계에서 영업·고객지원 담당자 인터뷰와 상담 기록 청취로 '사용자와 직원 사이의 어휘 차이'부터 찾는 것이 가장 싸고 빠른 출발점이다. 탐색 단계에서는 의견을 모으지 말고 종이·클릭 프로토타입으로 과업 완수 여부를 관찰하라는 원칙을, 출시 후에는 검색 로그·FAQ·사용성 버그 리뷰를 정기 루틴으로 돌리는 방식을 적용할 수 있다. 사이클마다 방법을 바꿔 가며 쓰라는 권고도 같은 인사이트만 반복 확인하는 함정을 피하는 데 유용하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/field-studies/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Field Studies</a> — 사용자가 실제로 일하고 생활하는 맥락으로 찾아가 관찰하는 발견 단계의 대표 방법.</li><li><a href=\"https://www.nngroup.com/articles/diary-studies/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Diary Studies</a> — 일정 기간 사용자가 스스로 행동과 경험을 기록하게 해 장기적 사용 패턴을 이해하는 방법.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 리서치를 '큰 예산이 생기면 하는 일'로 미루는 것이 가장 비싼 선택이라고 본다. 이 치트시트가 말하듯 정답 순서는 없고, 중요한 건 이번 주에 사용자 한 명을 만나는 것이다. 우리는 프로젝트마다 발견 단계 인터뷰 한 번과 출시 전 사용성 테스트 한 번을 최소 기준으로 두고, 나머지는 단계와 예산에 맞춰 이 메뉴에서 골라 쓴다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
    "tags": [
      "UX Research",
      "Research Methods",
      "Usability Testing"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-30-gemini-api-file-slicing",
    "category": "ai",
    "date": "2026-11-30",
    "title": "Gemini API, 파일에서 필요한 부분만 읽는다",
    "rawTitle": "Introducing file slicing controls in the Gemini API",
    "summary": "Gemini API에 문서 페이지·시트 범위·영상 구간만 골라 모델에 넣는 서버 측 파일 슬라이싱이 추가돼, 큰 파일의 토큰 비용을 줄일 수 있게 됐다.",
    "bodyHtml": "<p>Google DeepMind의 Rohan Doshi와 Ben Caine이 2026년 11월 23일 Gemini API의 '파일 슬라이싱 컨트롤'을 발표했다. 개발자는 파일 전체 대신 특정 페이지, 스프레드시트의 시트·셀 범위, 영상·오디오의 시간 구간만 지정해 모델이 읽게 할 수 있고, 잘라내기·렌더링·토큰화는 모두 서버에서 처리된다. 모든 Gemini 4 모델에서 동작하며 Google AI Studio와 Gemini 플랫폼 API로 바로 쓸 수 있다.</p><blockquote>\"This keeps context focused on the relevant parts of a file while billing tokens only for the parts Gemini inspects.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 긴 PDF나 대용량 엑셀을 다루려면 클라이언트에서 LibreOffice·PDF 렌더러·ffmpeg로 직접 잘라 올려야 했다. 이제 문서는 <code>start_page</code>/<code>end_page</code>와 해상도·콘텐츠 레이어(텍스트 또는 페이지 이미지), 스프레드시트는 시트 인덱스와 셀 범위, 영상은 시작·종료 오프셋과 fps·자막/프레임/오디오 레이어를 파라미터로 지정하면 된다. 과금도 모델이 실제로 들여다본 부분에만 붙는다. 발표에 실린 파트너 사례(Google이 아닌 각 사의 측정)로는 Vercel이 페이지를 추출 텍스트로 훑을 때 PDF 전체 렌더링 대비 토큰을 14배 덜 썼고, LiteLLM은 PDF에서 67%, 워크북에서 33% 프롬프트 토큰을 줄였다고 밝혔다.</p><h3>실무 적용</h3><p>파일은 Files API URI로 사용자 턴에 넣거나 함수 호출 결과(<code>function_result</code>) 안에 담아 돌려줄 수 있어, 에이전트가 목차를 먼저 보고 필요한 장만 다시 요청하는 '훑어보고 파고드는' 흐름을 만들기 쉬워졌다. 사내 매뉴얼 Q&A나 견적서·계약서 검토 봇처럼 수십~수백 페이지 문서를 반복해서 읽는 서비스라면 비용과 지연을 동시에 줄일 수 있다. 함께 발표된 Microsoft Office·OpenDocument 형식 네이티브 업로드 지원으로 변환 파이프라인도 걷어낼 수 있지만, 기존 파일 크기·페이지 한도는 그대로라는 점은 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://ai.google.dev/gemini-api/docs/document-processing#customize-document-processing\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google AI for Developers: Document processing — customize document processing</a> — 페이지 범위·해상도·콘텐츠 레이어 옵션을 정리한 공식 문서.</li><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Introducing Gemini 4 Neon</a> — 이번 기능의 예제 코드에도 쓰인 Gemini 4 Neon 모델 출시 발표.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 컨텍스트 창이 커질수록 '무엇을 넣지 않을지'가 더 중요한 설계 문제가 된다고 본다. 파일 슬라이싱은 그 판단을 클라이언트의 전처리 코드가 아니라 API 파라미터 수준으로 끌어올렸다는 점에서 의미가 크다. 고객사의 문서형 AI 기능을 만들 때 먼저 목차·요약 레이어만 읽히고 필요한 구간을 다시 요청하는 2단계 구조를 기본값으로 삼을 생각이다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/",
    "tags": [
      "Gemini API",
      "Context Engineering",
      "Token Cost"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-29-design-thinking-101",
    "category": "design",
    "date": "2026-11-29",
    "title": "디자인 씽킹, 실행까지 가야 완성된다",
    "rawTitle": "Design Thinking 101",
    "summary": "NN/g의 디자인 씽킹 입문 가이드를 바탕으로 6단계 프로세스와 반복·확장의 원칙, 그리고 가장 자주 잊히는 '실행' 단계의 의미를 짚었다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Sarah Gibbons가 쓴 대표 입문 글 「Design Thinking 101」은 디자인 씽킹을 하나의 이념이자 그것을 뒷받침하는 프로세스로 정의한다. 큰 흐름은 이해(understand)·탐색(explore)·구체화(materialize)이며, 그 안에 공감·정의·아이디어·프로토타입·테스트·실행의 6단계가 들어 있다. 2016년 처음 발행된 뒤 2026년 7월 갱신된 이 글은 여전히 NN/g 목록 상단에 자리한 기본 가이드다.</p><blockquote>\"Design thinking does not free you from the actual design doing.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글이 가장 힘주어 말하는 부분은 마지막 단계인 '실행(implement)'이다. 가장 중요하지만 가장 자주 잊히는 단계라는 것이고, 아무리 좋은 워크숍과 포스트잇도 실제 사용자의 삶을 바꾸는 결과물로 이어지지 않으면 혁신이 아니라는 지적이다. AI로 아이디어와 시안을 무한히 뽑아낼 수 있게 된 지금, 이 경고는 오히려 더 날카로워졌다. 아이디어의 양이 병목이던 시대는 끝났고, 무엇을 끝까지 만들어 검증하느냐가 차이를 만든다.</p><h3>실무 적용</h3><p>NN/g는 이 프로세스를 정해진 레시피가 아니라 필요할 때 기대는 비계(scaffolding)로 쓰라고 권한다. 단계는 선형이 아니라 순환적이어서, 첫 프로토타입을 테스트한 뒤 공감·정의 단계로 돌아가 무엇을 더 알아야 하는지 다시 확인하는 일이 자연스럽다. 웹 프로젝트라면 온보딩 개선처럼 범위를 좁힌 문제부터 시작해, 와이어프레임 → 내부 피드백 → 간단한 코드 프로토타입 → 실제 고객 테스트로 빠르게 돌려 보는 방식이 현실적이다. 정의 단계에서 팀의 배경이 서로 다를수록 시간을 더 쓰는 것이 이후 합의 비용을 줄인다는 조언도 실무에 그대로 통한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/user-need-statements/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: User Need Statements</a> — 해결책을 만들기 전에 풀 문제를 한 문장으로 정의하고 팀이 합의하도록 돕는 '정의' 단계의 도구.</li><li><a href=\"https://www.nngroup.com/articles/the-myth-of-the-genius-designer/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Myth of the Genius Designer</a> — 뛰어난 디자이너가 있어도 사용자 테스트 같은 체계적 사용성 프로세스는 여전히 필요하다는 주장.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 디자인 씽킹을 '생각하는 방법'보다 '끝까지 만드는 습관'으로 본다. 생성형 AI가 공감 지도와 아이디어 목록을 몇 초 만에 만들어 주는 환경에서는, 실제 사용자를 만나 확인하고 결과물을 출시하는 단계에 시간을 몰아주는 팀이 이긴다. 우리는 프로젝트마다 정의 단계의 문제 문장 하나와 출시 후 테스트 일정 하나를 반드시 남기는 것을 최소한의 디자인 씽킹으로 삼는다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/design-thinking/",
    "tags": [
      "Design Thinking",
      "UX Process",
      "Prototyping"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-29-llamacpp-amd-bench",
    "category": "ai",
    "date": "2026-11-29",
    "title": "AMD에서 llama.cpp 성능을 한눈에 보는 대시보드",
    "rawTitle": "Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon",
    "summary": "ggml-org가 AMD Ryzen·Radeon에서 llama.cpp 빌드·모델·양자화별 추론 성능을 추적하는 공개 벤치마크 대시보드와 원자료를 내놓았다.",
    "bodyHtml": "<p>ggml-org 팀(angt, Simon Pagezy, Abdennacer Badaoui)이 2026년 11월 26일 Hugging Face에 llama.cpp × AMD 벤치마크 대시보드를 공개했다. 하드웨어·모델·llama.cpp 빌드를 고르면 양자화별 성능을 비교하고, 빌드가 바뀔 때마다 성능이 어떻게 변했는지 추적할 수 있다. 현재 하드웨어는 Radeon 8060S(gfx1151)와 Radeon AI Pro R9700S(gfx1201) 두 종이다.</p><blockquote>\"Local inference performance changes as models, kernels, and builds evolve.\"<cite>Hugging Face Blog (ggml-org)</cite></blockquote><h3>왜 중요한가</h3><p>로컬 추론 성능은 한 번 재고 끝나는 숫자가 아니라 모델·커널·빌드가 바뀔 때마다 움직이는 값이다. 대시보드는 프롬프트 처리 속도(PP512, 입력 512토큰)와 생성 속도(TG128, 출력 128토큰)를 초당 토큰 수로 보여 주고, 컨텍스트가 길어질수록 생성 속도가 어떻게 떨어지는지도 따로 볼 수 있게 했다. 벤치마크는 llama-bench로 매주 자동 실행되며 Flash Attention 켜기/끄기 각각 10회 반복한 평균값을 쓴다. 작성 주체가 llama.cpp 개발팀이고 AMD가 테스트 인프라를 제공했다는 점은 감안해서 읽을 필요가 있지만, 측정 방식과 원자료를 모두 공개했다는 점이 신뢰를 보완한다.</p><h3>실무 적용</h3><p>사내 PC나 엣지 장비에 로컬 LLM을 올리려는 팀이라면, 이제 'AMD에서 이 모델이 쓸 만한가'를 추측 대신 데이터로 판단할 수 있다. 모델 세트에는 Inkling 2 Mini·Qwen·Gemma·gpt-oss·LFM 등 dense와 MoE 구조가 섞여 있고, Q4_K_M·Q8_0부터 BF16·F16까지 양자화 포맷별로 비교된다. 결과는 공개 Storage Bucket에 빌드/하드웨어/모델/양자화 구조의 JSONL로 쌓이므로, 자체 장비에서 돌린 값과 나란히 놓고 차트를 만들어 도입 근거 자료로 쓰기 좋다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/llama-cpp-v1\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (ggml-org): llama.cpp v1.0.0 : A stronger foundation for the local AI ecosystem</a> — 이번 대시보드가 추적하는 llama.cpp가 1.0을 맞으며 로컬 AI 생태계의 기반을 다지겠다고 밝힌 발표.</li><li><a href=\"https://huggingface.co/blog/huggingface/llama-windows\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing Llama Windows: llama.cpp in your Windows tray</a> — llama.cpp를 Windows 트레이 앱으로 감싸 일반 사용자 PC에서도 바로 쓰게 만든 시도.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 로컬 AI 도입에서 가장 큰 장벽이 '우리 장비에서 얼마나 빠른가'에 대한 불확실성이라고 본다. 빌드마다 갱신되는 공개 벤치마크는 그 불확실성을 줄여 주는 공공재에 가깝고, NVIDIA 중심이던 로컬 추론 선택지를 넓힌다는 의미도 있다. 고객사에 온디바이스 AI 기능을 제안할 때 이런 공개 수치를 출발점으로 삼고, 실제 장비 측정으로 마무리하는 흐름을 표준으로 만들 생각이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench",
    "tags": [
      "llama.cpp",
      "Local Inference",
      "AMD"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-28-usability-testing-101",
    "category": "design",
    "date": "2026-11-28",
    "title": "AI 시대에도 사용성 테스트가 빠질 수 없는 이유",
    "rawTitle": "Usability Testing 101",
    "summary": "NN/g가 사용성 테스트 입문 가이드를 갱신해, 진행자·과제·디자인·참가자 네 요소와 AI 활용의 범위·한계를 다시 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kate Moran과 Maria Rosala가 대표 입문 글 「Usability Testing 101」을 갱신해 2026년 11월 27일 다시 발행했다. 사용성 테스트는 실제 사람이 현실적인 과제를 수행하는 모습을 관찰해 문제와 개선 기회를 찾는 방법이며, 이번 개정판은 AI 전사·분석 도구와 AI 모더레이터를 어디까지 믿을 수 있는지에 대한 설명을 새로 담았다.</p><blockquote>\"Usability testing is a research method in which researchers observe people attempting a realistic task with one or more user interfaces, to identify usability problems and opportunities for improvement.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 아무리 뛰어난 디자이너나 AI 디자인 도구라도 실제 사용자를 관찰하는 반복 없이는 좋은 경험을 만들 수 없다고 못 박는다. 같은 패턴도 주변 맥락과 사용자의 목적에 따라 다르게 작동하고, 사용자는 다른 제품에서 굳어진 멘탈 모델을 가지고 오기 때문이다. 특히 AI로 화면을 더 빨리 만들고 바꿀 수 있게 된 만큼, 결정이 실제 행동에 근거하도록 테스트를 더 자주 해야 할 수도 있다는 지적이 눈에 띈다.</p><h3>실무 적용</h3><p>가장 단순한 형태는 3일이면 된다. 첫날 계획하고, 둘째 날 5명과 테스트하고, 셋째 날 결과를 분석해 다음 반복을 위한 개선안으로 바꾸는 식이다. 과제 문장은 작은 표현 차이로도 참가자를 유도(priming)할 수 있으니 소리 내어 읽게 하고, 가능하면 스크린 리더 사용자처럼 장애가 있는 참가자도 포함하라고 권한다. AI 전사와 하이라이트 클립은 시간을 줄여 주지만 해석은 원본 영상과 대조해 검증해야 하고, 현재의 AI 모더레이터는 화면 조작을 다 보지 못하거나 적절한 후속 질문을 못 할 수 있어 비교적 단순한 연구에 맞는다는 것이 NN/g의 판단이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Thinking Aloud: The #1 Usability Tool</a> — 참가자가 생각을 말로 풀어내는 소리 내어 생각하기 기법이 싸고, 튼튼하고, 배우기 쉬운 첫 번째 도구라는 주장.</li><li><a href=\"https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Why You Only Need to Test with 5 Users</a> — 대규모 테스트 한 번보다 5명 이하의 작은 테스트를 여러 번 돌리는 편이 낫다는 '5명 원칙'의 근거.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 시안 제작 속도를 끌어올린 지금, 병목이 '만드는 것'에서 '맞는지 확인하는 것'으로 옮겨 갔다고 본다. 전사·클립은 AI에 맡기되 세션을 직접 보고 해석하는 일은 팀이 지키는 분업, 그리고 스프린트마다 5명 규모의 작은 테스트를 고정 일정으로 넣는 습관이 빠른 제작을 안전하게 만드는 가장 현실적인 방법이다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/usability-testing-101/",
    "tags": [
      "Usability Testing",
      "UX Research",
      "AI in UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-28-video-trainium3-ltx",
    "category": "ai",
    "date": "2026-11-28",
    "title": "Trainium3로 10초 영상을 22초 만에 만든 실험",
    "rawTitle": "Taking Trainium3 to the Track: Generating Videos with LTX-2.5",
    "summary": "Hugging Face가 AWS Trainium3에서 LTX-2.5로 2048×1024 음성 포함 10초 영상을 22~23초에 생성하며, 첫 시도 대비 14배 빨라진 과정을 공개했다.",
    "bodyHtml": "<p>Hugging Face의 David Corvoysier·Jingya Huang·Sayak Paul이 AWS Trainium3 인스턴스(trn3.48xlarge, NeuronCore 64개)에서 Lightricks의 영상·음성 동시 생성 모델 LTX-2.5를 diffusers로 돌린 기록을 공개했다(2026년 11월 27일). 모델 로딩 후 2048×1024 해상도의 음성 포함 10초 클립 하나를 머신 절반(코어 32개)으로 22~23초에 만들었는데, LTX가 밝힌 자사 유료 API 수치(1080p 10초 23.7초)와 맞먹는다. 같은 길이 클립에 5분 20초가 걸리던 첫 시도보다 약 14배 빠르다.</p><blockquote>\"A film needs more than prompts.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>처음에는 트랜스포머가 코어 하나에 들어가지 않아 아예 돌아가지 않았다. 텐서 병렬화로 4개 코어에 가중치를 나누고, 그 위에 시퀀스 병렬화로 영상 토큰을 8갈래로 나눠 32개 코어를 한 클립에 투입한 뒤에야 목표 해상도가 열렸다. 더 큰 절감은 오히려 호스트 쪽에서 나왔다. 클립당 호스트 시간이 약 280초에서 8초로 줄었고, 가속기 연산 시간은 45초에서 15초가 됐다. GPU가 아닌 가속기에서도 오픈 생태계 도구로 상용 API급 영상 생성이 가능하다는 사례이자, 병목이 칩보다 파이프라인 주변에 있는 경우가 많다는 교훈이다.</p><h3>실무 적용</h3><p>제작 측면의 발견도 실용적이다. 저자는 샷 목록을 JSON '스토리보드'로 쓰고, 각 샷이 앞 샷의 마지막 프레임에서 시작하거나 다음 샷의 첫 프레임으로 끝나도록 이어 붙여 등장 대상의 일관성을 지켰다. 프롬프트만으로는 캐릭터가 샷 사이에서 유지되지 않고, 같은 프롬프트로도 염소가 4번 중 3번은 엉뚱한 뿔을 달고 나와 샷마다 4개 테이크를 만들어 골랐다고 한다. 시드와 필름 파일이 같으면 바이트 단위로 같은 결과가 나오지만, 샷당 최대 20초 제한과 샷 간 사운드 단절 때문에 아직은 '초안' 용도라는 점도 분명히 밝혔다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/torch-neuronx-model-support\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Does Your Model Run on AWS Trainium? Look It Up</a> — 같은 저자가 만든, Hub 인기 모델이 Trainium에서 수정 없이 돌아가는지 찾아볼 수 있는 Space 소개.</li><li><a href=\"https://huggingface.co/blog/hf-torchtpu\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Hugging Face ❤️ TorchTPU: TPUs, Natively</a> — Transformers·Diffusers를 TPU에서도 네이티브 PyTorch 장치처럼 쓰게 한 발표로, GPU 이외 가속기 지원 흐름을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글에서 성능 수치보다 '샷을 프레임으로 잇는 스토리보드 구조'에 더 주목한다. 브랜드 영상이나 제품 소개 콘티를 AI로 초안화할 때, 핵심 장면을 먼저 확정하고 앞뒤 샷을 거기에 맞춰 붙이는 방식은 바로 쓸 수 있는 작업법이다. 다만 테이크를 여러 번 뽑아 골라야 하는 만큼, 제작 일정에는 생성 시간보다 선별·검수 시간을 더 넉넉히 잡아야 한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/video-trainium3",
    "tags": [
      "Video Generation",
      "AWS Trainium",
      "Diffusers"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-27-card-sorting-definition",
    "category": "design",
    "date": "2026-11-27",
    "title": "카드 소팅으로 사용자의 머릿속 메뉴 구조 읽기",
    "rawTitle": "Card Sorting: Uncover Users' Mental Models for Better Information Architecture",
    "summary": "NN/g는 카드 소팅을 사용자가 콘텐츠를 어떻게 묶는지 직접 보여 주는 IA 리서치로 정리하며, 카드 30~50장과 목적별 참가자 수를 권한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Samhita Tankala와 Katie Sherwin은 카드 소팅을 '사용자가 사이트의 정보 구조를 머릿속에 어떻게 그리고 있는지' 드러내는 리서치 방법으로 정리한다. 참가자는 페이지·링크·설명이 적힌 카드를 자기 기준대로 묶고, 묶음마다 이름을 붙인다. 팀은 그 결과를 모아 내비게이션과 카테고리 이름을 사용자 기대에 맞춘다.</p><blockquote>\"Card sorting is a research method in which study participants place individually labeled cards into groups according to criteria that make the most sense to them.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>메뉴 구조는 대개 조직도나 내부 용어를 따라 만들어지지만, 사용자는 전혀 다른 기준으로 정보를 찾는다. 글은 렌터카 사이트가 '이코노미·인터미디엇·풀사이즈' 같은 업계 분류를 쓰면 고객이 차이를 알기 어렵다는 예를 들며, 카드 소팅으로 사용자가 실제로 만드는 묶음을 보라고 권한다. 동시에 한계도 분명히 적는다. 카드는 맥락 없이 따로 놓인 항목이라 화면의 이미지·링크가 주는 단서를 반영하지 못하고, 한 단계 분류만 보여 주며, 카드가 50장을 넘으면 참가자가 지쳐 '기타' 묶음에 몰아넣는다.</p><h3>실무 적용</h3><p>리뉴얼 프로젝트에서 사이트맵을 확정하기 전에 주요 페이지 30~50개를 카드로 만들어 원격 도구로 개방형 카드 소팅을 돌려 보자. 이유를 알고 싶은 정성 조사라면 최소 15명, 묶음의 통계적 경향을 보려면 30~50명을 모집하라는 것이 NN/g의 권장이다. 'Toyota Camry, Toyota Matrix'처럼 같은 단어가 반복되는 라벨은 내용과 무관하게 한데 묶이니 피하고, 그룹 이름은 반드시 분류를 마친 뒤에 붙이게 해야 결과가 왜곡되지 않는다. 비조정 방식으로 대규모로 돌리더라도 조정 세션 몇 건을 곁들여 왜 그 카드가 놓기 어려웠는지 들어 두면 해석이 쉬워진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/card-sorting-tree-testing-differences/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Card Sorting vs. Tree Testing</a> — 카드 소팅은 구조를 만들 때, 트리 테스트는 만든 구조를 검증할 때 쓰는 방법이라는 구분.</li><li><a href=\"https://www.nngroup.com/articles/tree-testing/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Tree Testing: Evaluate Menu Labels and Categories</a> — 카드 소팅으로 만든 메뉴 라벨과 카테고리를 과제 기반으로 검증하는 방법.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 사이트맵 논의가 '어느 부서 메뉴를 앞에 둘까'로 흐를 때 카드 소팅 결과가 가장 강력한 중재자가 된다고 본다. 개방형 카드 소팅으로 구조 초안을 얻고, 트리 테스트로 그 구조에서 사용자가 실제로 길을 찾는지 확인하는 두 단계를 묶어 운영하면, 디자인 시안 전에 정보 구조의 위험을 대부분 걸러낼 수 있다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/card-sorting-definition/",
    "tags": [
      "Card Sorting",
      "Information Architecture",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-27-training-swarms-multi-agent",
    "category": "ai",
    "date": "2026-11-27",
    "title": "작은 모델 네 개가 협업을 배우는 법",
    "rawTitle": "Swarms, Flocks, Gangs: How to build, train, and evaluate multi-agent systems",
    "summary": "Hugging Face가 Qwen3-0.6B 하나를 공유하는 에이전트 네 명을 강화학습으로 훈련해, 팀 성공률을 6.6%에서 82.3%로 올리고 토큰은 37% 줄인 실험을 공개했다.",
    "bodyHtml": "<p>Hugging Face의 Ben Burtenshaw와 Kashif Rasul이 멀티에이전트 시스템을 만들고, 훈련하고, 평가하는 연재의 첫 글을 공개했다(2026년 11월 26일). 첫 실험은 각자 1~99 사이 숫자 하나만 아는 에이전트 네 명이 메시지를 주고받아 전체 숫자를 정렬된 목록으로 제출하는 과제로, 네 에이전트 모두 하나의 Qwen3-0.6B 정책을 공유하며 TRL로 훈련했다. 예제는 H200 두 장에서 약 5시간, 비용으로는 50달러 안팎이면 Hugging Face Jobs에서 재현할 수 있다.</p><blockquote>\"when agents communicate, does it actually help, or are we just spending more compute?\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>글은 에이전트를 많이 붙였다는 사실만으로 협업 효과가 증명되지 않는다고 강조한다. 네 에이전트가 따로 시도하면 시도 횟수가 늘어난 만큼 성공률이 오를 뿐이니, 같은 토큰 예산 안에서 비교해야 공정하다는 것이다. 보상도 그에 맞춰 설계했다. 성공한 팀만 보상을 받고, 쓴 토큰이 많을수록 최대 25%까지 깎이며, 메시지를 보낸다고 따로 주는 점수는 없다. 그 결과 75번의 업데이트 동안 훈련 성공률은 6.6%에서 82.3%로, 보류 문제 32개 중 26개(81.25%)를 풀었고, 시도당 토큰은 약 13k에서 8k로 37.4% 줄었다. 흥미롭게도 같은 기간 팀당 브로드캐스트는 2.38회에서 5.73회로 오히려 늘었다.</p><h3>실무 적용</h3><p>AI 에이전트 여러 개를 엮는 서비스를 기획한다면, 성능 지표 옆에 반드시 토큰 비용을 같은 축으로 놓고 '단일 에이전트에 같은 예산을 줬을 때'와 비교해야 한다. 이번 과제는 각자 가진 정보가 달라 소통 없이는 풀 수 없게 설계됐기에 협업 효과를 직접 증명하는 실험은 아니라고 저자들도 밝히고, 다음 글에서 단일 에이전트도 풀 수 있는 과제로 동일 예산 비교를 하겠다고 예고한다. 또 오케스트레이터만 훈련하고 하위 에이전트는 고정하는 계층형 구조처럼, 시스템 전체를 다시 학습시키지 않고도 협업 방식을 개선하는 선택지가 있다는 점도 소개한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/harness-adapters-at-scale\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Introducing harness adapters: adapt your favorite model to your harness to improve performance and cost</a> — 같은 TRL 기반 강화학습으로, 모델을 특정 에이전트 하네스에 맞춰 성능과 비용을 함께 개선하는 접근.</li><li><a href=\"https://huggingface.co/blog/agentic-evals\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: How to build and maintain an agentic evaluation</a> — 에이전트 시스템의 성공을 어떻게 측정하고 평가셋을 유지할지 다룬 글로, 연재가 다음에 다룰 '스웜 평가'의 바탕이 된다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 '에이전트가 많을수록 똑똑하다'는 기대보다 '같은 비용으로 더 나은가'라는 질문이 실무에서 훨씬 쓸모 있다고 본다. 0.6B짜리 작은 모델로도 소통 규칙을 학습시킬 수 있다는 결과는 고객사 맞춤형 에이전트를 저비용으로 운영할 가능성을 보여 주지만, 도입 판단은 언제나 단일 에이전트 기준선과의 동일 예산 비교 위에서 내려야 한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/training-swarms",
    "tags": [
      "Multi-Agent",
      "Reinforcement Learning",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-26-how-might-we-questions",
    "category": "design",
    "date": "2026-11-26",
    "title": "'어떻게 하면' 질문으로 문제를 바로 세우기",
    "rawTitle": "Using “How Might We” Questions to Ideate on the Right Problems",
    "summary": "NN/g는 디스커버리 결과를 'How Might We' 질문으로 바꿔야 팀이 엉뚱한 해법 대신 진짜 문제에 아이디어를 모은다고 말한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Maria Rosala는 디스커버리 리서치가 끝난 뒤 팀이 곧바로 해법 회의로 넘어가는 대신, 발견한 문제를 'How might we(어떻게 하면 ~할 수 있을까)' 질문으로 먼저 정리하라고 권한다. 1970년대 P&amp;G가 처음 쓰고 IDEO가 퍼뜨린 이 형식은, 각자 마음에 품은 해법을 밀어붙이는 일을 막고 아이디어 회의의 초점을 실제 사용자 문제에 맞춘다. 2021년 글이며 2026년 8월에 다시 검토됐다.</p><blockquote>\"Constructing how-might-we questions generates creative solutions while keeping teams focused on the right problems to solve.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글이 제시하는 다섯 가지 원칙은 단순하지만 놓치기 쉽다. 리서치에서 나온 문제에서 출발할 것, 질문 안에 해법을 넣지 말 것, 넓게 쓰되 문제를 잃을 만큼 넓히지 말 것, 증상이 아니라 원하는 결과를 겨냥할 것, 그리고 '줄이다·막다' 대신 '높이다·만들다' 같은 긍정형 동사로 쓸 것이다. 예컨대 '어떻게 하면 고객 전화를 줄일까'는 연락처를 숨기는 식의 해법으로 흐르기 쉽지만, '어떻게 하면 신청 과정에 확신을 줄까'는 근본 원인을 다룬다.</p><h3>실무 적용</h3><p>웹사이트 리뉴얼 킥오프에서 '사용자 경험을 개선하려면?' 같은 막연한 질문 대신, 인터뷰·데이터 분석에서 확인한 상위 발견 3~5개를 각각 HMW 문장으로 옮겨 보자. 팀원이 각자 HMW를 쓴 뒤 '문제 기반인가, 결과를 겨냥하는가, 긍정형인가, 충분히 넓은가, 해법을 암시하지 않는가' 체크리스트로 고르고, 겹치는 것은 하나로 합치거나 프로젝트 영향도로 우선순위를 매기면 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/affinity-diagram/\" target=\"_blank\" rel=\"noopener\">Nielsen Norman Group: Affinity Diagramming for Sorting UX Findings and Ideas</a> — HMW를 쓰기 전 리서치 발견을 묶고 정리하는 어피니티 다이어그램 방법.</li><li><a href=\"https://www.nngroup.com/articles/diverge-converge/\" target=\"_blank\" rel=\"noopener\">Nielsen Norman Group: The Diverge-and-Converge Technique for UX Workshops</a> — 각자 발산한 뒤 함께 수렴하는 워크숍 진행법으로, HMW 작성·선정 단계에 그대로 쓸 수 있다.</li></ul><h3>Wemeet의 관점</h3><p>에이전시 프로젝트에서 가장 비싼 실수는 잘못된 문제를 훌륭하게 푸는 것이다. 클라이언트가 '배너를 바꿔 달라'고 할 때도 우리는 그 요청 뒤의 결과를 HMW 한 문장으로 되묻는 습관을 들이려 한다. 질문 한 줄을 다듬는 10분이 시안 몇 차례의 수정보다 훨씬 싸다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/how-might-we-questions/",
    "tags": [
      "Ideation",
      "Discovery",
      "Design Thinking"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-26-scientists-draw-line-ai-agents",
    "category": "ai",
    "date": "2026-11-26",
    "title": "과학자들이 AI 에이전트에 긋는 선",
    "rawTitle": "Where scientists draw the line on AI agents",
    "summary": "Ai2가 과학자 17명을 인터뷰해 연구용 AI 에이전트에 필요한 신뢰의 다섯 축과, 정답보다 과정을 검증할 수 있어야 한다는 요구를 정리했다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 Hugging Face 블로그에 자연·응용·사회과학 분야 연구자 17명을 인터뷰한 결과를 공개했다(2026년 11월 25일). 연구 작업을 자율적으로 수행하는 AI 에이전트를 어디까지 맡길지, 무엇이 잘못될 수 있는지, 어떤 안전장치가 있어야 믿고 쓸 수 있는지를 물었다. 핵심 결론은 '정답을 내는가'만으로는 부족하다는 것이다.</p><blockquote>\"Delegating research tasks to AI does not remove scientists’ responsibility for how the work is accomplished.\"<cite>Ai2 (Hugging Face Blog)</cite></blockquote><h3>왜 중요한가</h3><p>Ai2는 과학자의 신뢰를 검증 가능성·프라이버시·객관성·책임성·투명성의 다섯 축으로 정리했다. 연구자들은 에이전트가 어떤 출처를 빠뜨렸는지, 요청한 방법론을 지켰는지, 허가 범위 밖의 파일에 접근하지 않았는지까지 알고 싶어 했다. 그래서 문헌 리뷰 벤치마크는 반대 증거를 놓치는지, 코딩 벤치마크는 승인 범위 밖 접근을 하는지까지 시험해야 한다고 제안한다. 한편 이 연구는 미국 연구자 17명 대상의 탐색적 조사여서 대표성 있는 결론은 아니라는 점도 스스로 밝힌다.</p><h3>실무 적용</h3><p>이 요구는 과학 밖의 업무용 에이전트에도 그대로 적용된다. 에이전트를 도입하는 제품이라면 결과물과 함께 작업 기록(어떤 도구·파일·출처를 썼는지)을 보여 주는 화면, 데이터 접근 범위를 세밀하게 정하는 권한 설정을 기본 기능으로 설계해야 한다. 한 연구자가 AI로 원고를 고친 뒤 '어디까지가 내 기여인지 모르겠다'며 논문을 통째로 다시 썼다는 일화처럼, 사용자가 자기 몫을 구분할 수 있게 하는 것도 UX 과제다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/agentic-evals\" target=\"_blank\" rel=\"noopener\">Hugging Face: How to build and maintain an agentic evaluation</a> — 에이전트 평가를 설계·유지하는 방법으로, 결과뿐 아니라 과정을 시험하자는 Ai2의 제안을 구현할 때 참고가 된다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트의 가치는 '얼마나 많이 대신하느냐'보다 '사용자가 그 결과를 자기 이름으로 책임질 수 있느냐'에서 결정된다고 본다. 우리가 AI 기능을 설계할 때도 자동화 범위를 늘리기 전에 작업 과정을 들여다보고 되돌릴 수 있는 장치를 먼저 둔다. 투명성은 부가 기능이 아니라 신뢰의 전제 조건이다.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents",
    "tags": [
      "AI Agents",
      "AI for Science",
      "Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-25-four-dimensions-tone-of-voice",
    "category": "design",
    "date": "2026-11-25",
    "title": "브랜드 말투를 설계하는 네 가지 축",
    "rawTitle": "The Four Dimensions of Tone of Voice",
    "summary": "NN/g는 브랜드의 말투를 격식·유머·존중·열의의 네 축으로 나눈다. 같은 내용도 말투만 바꾸면 인상이 달라진다는 점을 설문으로 확인했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 이 글은 콘텐츠의 말투(tone of voice)를 네 개의 스펙트럼으로 분석하는 틀을 제안한다. 격식과 편안함, 진지함과 유머, 존중과 불손함, 담담함과 열의다. 2016년에 공개되어 2023년 8월에 다시 검토된 글로, 웹사이트의 말투를 나타내는 단어 37개를 묶고 추려 만들었다.</p><blockquote>\"The tone of any piece of content can be analyzed along 4 dimensions: humor, formality, respectfulness, and enthusiasm.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>말투는 취향으로 다뤄지기 쉽지만 사용자의 인식을 실제로 바꾼다. NN/g가 말투만 다른 가상 사이트 문안 네 쌍을 미국인 50명에게 평가하게 한 결과, 각 쌍의 친근함과 격식 점수는 예상한 방향으로 유의미하게 갈렸다. 다만 차이는 5점 척도에서 0.5~1점 정도여서, 말투만으로 인상이 크게 뒤집힌다고 기대하기는 어렵다.</p><h3>실무 적용</h3><p>먼저 네 축에서 브랜드의 위치를 정하고, 구체적인 말투 단어 몇 개와 피해야 할 단어를 덧붙이는 순서가 좋다. 브랜드의 성격은 유지하되 오류 화면이나 결제처럼 사용자의 감정이 달라지는 지점에서는 말투를 조절한다. 정한 말투는 축별 리커트 척도나 제품 반응 테스트로 실제 사용자에게 확인하고, 이메일과 매장 안내까지 같은 기준을 적용한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/tone-voice-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Impact of Tone of Voice on Users&#39; Brand Perception</a> — 미국인 100명 설문에서 신뢰감이 추천 의향 변동의 약 52%를 설명했고, 친근함이 더한 설명력은 약 8%였다.</li><li><a href=\"https://www.nngroup.com/videos/humanizing-your-brand-voice/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Humanizing Your Brand Voice</a> — 맥락에 말투를 맞추고 반복적인 개성 표현을 피하며 구체적인 문구로 신뢰를 쌓으라고 권하는 4분 영상이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI로 문구를 빠르게 만드는 지금, 말투 기준이 더 중요해졌다고 본다. &quot;친근하게&quot; 같은 막연한 지시 대신 네 축의 위치와 금지 표현을 프롬프트와 가이드에 함께 적어 두면 작성자가 바뀌어도 결과의 편차를 줄일 수 있다. 한국어에서는 여기에 존댓말의 단계와 종결어미 규칙을 더해야 실무에서 쓸 만한 기준이 된다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/tone-of-voice-dimensions/",
    "tags": [
      "Tone of Voice",
      "UX Writing",
      "Brand"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-25-humanitys-first-exam",
    "category": "ai",
    "date": "2026-11-25",
    "title": "쉬운 문제를 매번 맞히는가, AI 신뢰성 시험",
    "rawTitle": "Humanity's First Exam: Testing LLM reliability",
    "summary": "Google DeepMind가 초등 수준 문제 544개로 LLM의 일관성을 재는 벤치마크 HFE를 공개하고, 모델이 틀리는 일상 문제를 모으는 Kaggle 대회를 열었다.",
    "bodyHtml": "<p>Google DeepMind가 11월 24일 LLM의 신뢰성을 재는 벤치마크 Humanity&#39;s First Exam(HFE)을 Kaggle에 공개했다. 20가지 기초 능력을 다루는 초등 수준의 텍스트·이미지 문제 544개로 구성된다. 최신 모델이 여전히 틀리는 일상적인 질문을 모으는 대회도 12월 15일까지 3주간 함께 열린다.</p><blockquote>\"HFE measures whether models can consistently solve tasks (and slight variations) every single time.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>대부분의 벤치마크는 수학·코딩·과학처럼 전문 영역에서 모델이 도달할 수 있는 최고점을 측정한다. HFE는 방향을 바꿔, 쉬운 문제와 그 변형을 매번 맞히는지를 본다. 공개된 예시는 네온사인 사진에서 각 단어의 세 번째 글자 색을 순서대로 답하는 문제다. DeepMind는 최근 6개월간 최신 모델이 크게 발전했다고 밝혔지만, 발표 글 자체에는 구체적인 점수가 없다.</p><h3>실무 적용</h3><p>AI 기능을 검수할 때 한 번 성공한 시연을 합격으로 보지 않는 것이 출발점이다. 실제 업무 질문을 고르고 표현·순서·이미지를 조금씩 바꾼 변형을 만든 뒤, 각각을 여러 번 실행해 모두 맞힌 비율을 따로 기록한다. 평균 정답률이 같아도 매번 맞히는 모델과 가끔 틀리는 모델은 사람의 검토가 필요한 정도가 다르기 때문이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.kaggle.com/benchmarks/deepmind/hfe\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Kaggle: Humanity&#39;s First Exam (HFE) Leaderboard</a> — 모델별 결과를 확인할 수 있는 HFE의 공개 리더보드다.</li><li><a href=\"https://huggingface.co/blog/agentic-evals\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: How to build and maintain an agentic evaluation</a> — 한 모델이 8개 과제 중 7개를 한 번 이상 풀었지만 세 번 모두 성공한 과제는 1개뿐이었던 사례로, 일관성 측정의 필요성을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객이 체감하는 AI 품질이 최고 성능보다 기본 과제의 일관성에 더 크게 좌우된다고 본다. 어려운 문제를 푸는 챗봇도 영업시간이나 가격을 가끔 틀리면 신뢰를 잃는다. 도입 전에 &quot;절대 틀리면 안 되는 쉬운 질문&quot; 목록을 만들고, 모델이나 프롬프트를 바꿀 때마다 다시 돌려 보는 것을 권한다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/",
    "tags": [
      "LLM Reliability",
      "Benchmark",
      "Google DeepMind"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-24-user-journeys-vs-user-flows",
    "category": "design",
    "date": "2026-11-24",
    "title": "사용자 여정과 사용자 플로우, 언제 무엇을 쓸까",
    "rawTitle": "User Journeys vs. User Flows",
    "summary": "NN/g가 여러 채널에 걸친 거시적 여정과 한 제품 안의 미시적 플로우를 비교하고, 둘 중 무엇을 그릴지 정하는 세 가지 질문을 제시했다.",
    "bodyHtml": "<p>Nielsen Norman Group이 자주 혼용되는 두 도구, 사용자 여정(user journey)과 사용자 플로우(user flow)의 차이를 정리했다. 2023년에 처음 공개되어 2026년 8월 다시 검토된 글이다. 여정은 여러 채널과 긴 시간에 걸친 경험 전체를, 플로우는 한 제품 안에서 특정 과제를 마치기까지의 상호작용을 다룬다.</p><blockquote>\"User flows can be thought of as a deep dive into specific areas of the high-level user journey.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>두 도구는 담는 정보부터 다르다. 여정 지도는 행동과 함께 생각·감정·채널을 이야기로 엮고, 와이어플로우나 순서도로 그리는 플로우는 사용자 행동과 시스템 반응에 집중한다. 어울리는 조사 방법도 여정은 현장 조사·다이어리 스터디, 플로우는 사용성 테스트로 갈린다. NN/g는 둘을 결합하면 좋지만 조직 구조와 측정 체계, 역량의 한계로 대부분의 팀이 체계적으로 연결하지 못한다고 지적한다.</p><h3>실무 적용</h3><p>프로젝트 초기에 세 가지를 물어보면 된다. 둘 이상의 채널이나 제품을 오가는가, 목표 달성에 며칠 이상 걸리는가, 감정과 생각까지 이해해야 하는가. 그렇다는 답이 많으면 여정부터, 회원가입이나 결제처럼 짧고 한 제품 안에서 끝나는 과제라면 플로우부터 그리는 편이 맞다. 여정에서 디지털 접점을 골라 각각의 플로우를 붙이면 화면 설계의 우선순위도 함께 정할 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/journey-mapping-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Journey Mapping 101</a> — 사용자 여정을 시각화하는 여정 지도의 기본 개념을 다룬다.</li><li><a href=\"https://www.nngroup.com/articles/wireflows/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Wireflows: A UX Deliverable for Workflows and Apps</a> — 와이어프레임과 순서도를 결합해, 화면 수는 적지만 내용이 동적으로 바뀌는 앱의 흐름을 기록하는 방법을 소개한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 두 문서 중 하나를 고르는 것보다 서로를 연결하는 것이 중요하다고 본다. 플로우만 다듬으면 화면은 매끄러워도 광고나 상담, 방문과 이어지는 지점이 끊기기 쉽고, 여정만 그리면 제작 단계에서 쓰이지 않는 그림으로 남는다. 여정의 핵심 접점마다 해당 플로우를 연결해 두는 간단한 습관이 기획과 화면 설계의 간격을 줄여 준다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/user-journeys-vs-user-flows/",
    "tags": [
      "User Journey",
      "User Flow",
      "UX Mapping"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-24-agentic-evals-guide",
    "category": "ai",
    "date": "2026-11-24",
    "title": "AI 에이전트 평가, 점수보다 채점부터 의심하라",
    "rawTitle": "How to build and maintain an agentic evaluation",
    "summary": "Hugging Face가 에이전트 평가를 만들고 유지하는 8단계를 실제 사례로 공개했다. 채점기를 속이는 지름길을 찾고 실행 기록을 읽는 과정이 핵심이다.",
    "bodyHtml": "<p>Hugging Face가 11월 23일 AI 에이전트 평가를 만들고 유지하는 가이드를 공개했다. 주장 정의부터 과제 선정, 원본 실행, 수정, 검증, 실행 기록(trace) 확인, 점수 보고, 모델 비교까지 8단계를 물리 실험실의 라만 스펙트럼 분석 에이전트 사례로 따라간다. 공개 과제와 도구를 재사용하고, 사람의 노력은 도메인 지식과 검증에 집중하자는 것이 골자다.</p><blockquote>\"The shortcut got the right answer for the wrong reason, like a student who copies the final number without the working.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>에이전트 점수는 모델만의 성적이 아니다. 글이 인용한 Terminal-Bench 감사에서는 모델을 고정하고 에이전트 하네스만 바꿔도 정확도가 최대 29.9%p 달라졌다. 저자들의 사례에서도 실제 분석을 건너뛴 지름길 스크립트가 8개 과제 모두에서 기대한 비율 값을 냈고, 이를 걸러 내려면 결과값 외에 개별 피크의 적합까지 확인해야 했다. 벤치마크 자체의 오류도 흔해, OpenAI의 SWE-bench Verified 감사에서는 검토한 138문항 중 59.4%에서 중대한 문제가 발견됐다.</p><h3>실무 적용</h3><p>업무용 에이전트를 도입할 때는 정답 풀이, 아무것도 하지 않는 에이전트, 요령만 부린 풀이를 먼저 채점기에 넣어 보는 것이 좋다. 첫 번째는 통과하고 나머지 둘은 실패해야 한다. 반복 실행의 일관성도 따로 봐야 하는데, 사례의 gpt-oss-120b는 8개 과제 중 7개를 세 번 중 한 번 이상 성공했지만 세 번 모두 성공한 과제는 1개뿐이었다. 사람이 검토하는 업무라면 전자를, 무인 처리라면 후자를 기준으로 삼아야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/cwe-bench\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: CWE-bench v2: More coverage, quality, and transparency</a> — 91개 CWE를 아우르는 공개 과제 100개로 범위와 투명성을 넓힌 벤치마크 개정 사례다.</li><li><a href=\"https://www.nngroup.com/articles/agent-harness/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Agent Harness: Definition</a> — 점수를 크게 좌우하는 요소인 에이전트 하네스의 개념을 정의한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 도입의 첫 산출물이 데모가 아니라 작은 평가 세트여야 한다고 본다. 공개 순위표는 후보를 좁히는 데 유용하지만, 우리 업무의 예외와 권한 문제까지 대신 검증해 주지는 않는다. 실제 업무 사례 몇 건과 명확한 실패 기준을 먼저 만들고, 점수와 함께 실행 기록을 읽는 것이 가장 현실적인 출발점이다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/agentic-evals",
    "tags": [
      "AI Agents",
      "Evaluation",
      "Benchmark"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-23-service-blueprints-definition",
    "category": "design",
    "date": "2026-11-23",
    "title": "서비스 블루프린트, 화면 뒤를 그리는 지도",
    "rawTitle": "Service Blueprints: Definition",
    "summary": "NN/g가 고객 여정 뒤에서 움직이는 사람·증거물·프로세스를 한 장에 잇는 서비스 블루프린트의 구성 요소와 세 가지 경계선을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 서비스 블루프린트 정의 글은 고객 여정의 각 접점에 직접 연결된 사람, 증거물(물리적·디지털), 프로세스의 관계를 시각화하는 방법을 설명한다. 고객 행동, 프론트스테이지 행동, 백스테이지 행동, 지원 프로세스라는 네 층을 상호작용선·가시선·내부 상호작용선으로 나누고, 그 위에 증거물 층을 얹는 구조다. 가전 판매점 사례로 웹사이트 방문부터 배송 수령까지를 한 장에 펼쳐 보인다.</p><blockquote>\"Blueprints are treasure maps that help businesses discover weaknesses.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>나쁜 사용자 경험의 원인은 화면이 아니라 조직 내부의 약한 고리인 경우가 많다. 버튼이 깨진 것은 바로 보이지만, 데이터 오류나 긴 대기 시간의 근본 원인은 부서 간 의존 관계를 그려 보기 전에는 잘 드러나지 않는다. 고객은 어느 부서가 어떤 접점을 맡는지 모르고 관심도 없기 때문에, 부서별 목표 달성과 전체 경험의 품질이 어긋나는 지점을 찾는 데 블루프린트가 유용하다.</p><h3>실무 적용</h3><p>웹·앱 리뉴얼 프로젝트에서 여정 지도를 만들었다면, 그 아래에 &quot;이 화면이 동작하려면 누가 무엇을 해야 하는가&quot;를 한 층 더 그려 보는 것이 출발점이다. 예를 들어 초기에 받은 고객 정보를 뒤 단계에서 다시 묻지 않도록 연결하면 고객의 수고, 직원의 재입력, 데이터 불일치를 동시에 줄일 수 있다. 시간·규정·감정 같은 보조 요소는 프로젝트 목표에 맞춰 필요한 것만 추가하면 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/journey-mapping-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Journey Mapping 101</a> — 블루프린트의 &quot;1부&quot;에 해당하는 고객 여정 지도의 정의와 작성 기본을 다룬다.</li><li><a href=\"https://www.nngroup.com/articles/ux-maps-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Maps: Glossary</a> — 여정 지도·경험 지도·블루프린트 등 여러 UX 지도의 차이를 용어집 형태로 비교한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 웹사이트를 &quot;서비스의 앞면&quot;으로 본다. 문의 폼 하나도 접수 담당자, 응답 기준, CRM 입력 같은 백스테이지가 받쳐 주지 않으면 좋은 디자인이 금방 빛을 잃는다. 그래서 제작 초기에 고객사와 가벼운 블루프린트를 함께 그려 화면 설계와 운영 흐름을 같이 맞추는 과정이 결과물의 실제 성과를 좌우한다고 생각한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/service-blueprints-definition/",
    "tags": [
      "Service Design",
      "Service Blueprint",
      "Customer Journey"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-23-rumble-2-flash-speech-model",
    "category": "ai",
    "date": "2026-11-23",
    "title": "0.5B로 40개 언어, 작은 음성 인식 모델",
    "rawTitle": "Rumble-2-Flash: an open 0.5B speech model for 40+ languages",
    "summary": "Reson8이 40개 이상 언어를 지원하는 0.5B 음성 인식 모델 Rumble-2-Flash를 Apache 2.0으로 공개했다. 3~60배 큰 모델과 겨룬다는 주장이다.",
    "bodyHtml": "<p>Reson8이 Hugging Face 블로그를 통해 0.5B 파라미터 음성 인식(ASR) 모델 Rumble-2-Flash를 Apache 2.0 라이선스로 공개했다. 40개 이상 언어의 자동 언어 감지를 지원하고, Qwen3-ASR 아키텍처를 채택해 Transformers와 vLLM에서 별도 코드 없이 바로 돌아간다. 자사 대형 모델 Rumble-2를 온폴리시 증류로 압축했으며, 토크나이저가 다른 두 모델 사이의 증류는 GOLD 기법으로 해결했다고 설명한다.</p><blockquote>\"It's a 0.5B-parameter speech recognition model for 40+ languages that competes with models 3-60x its size.\"<cite>Hugging Face Blog (Reson8)</cite></blockquote><h3>왜 중요한가</h3><p>발표된 수치에 따르면 Open ASR Leaderboard 다국어 트랙 평균 오류율 6.96%로 15배 큰 Meta omniASR-LLM 7B와 Whisper large-v3를 앞섰고, 꽉 찬 배치에서는 7,000 RTFx 이상, 즉 1시간 분량 오디오를 약 0.5초에 처리한다. 잡음 많은 실제 콜센터 통화(302시간, 14개 영어 억양) 벤치마크에서도 WER 7.86%로 NVIDIA Nemotron 3.5 Transcribe(30B)의 7.78%와 비슷했다. 다만 이 비교는 모델을 만든 Reson8 팀이 직접 작성한 결과라는 점은 감안해야 한다.</p><h3>실무 적용</h3><p>회의록, 상담 녹취, 영상 자막처럼 음성을 텍스트로 바꾸는 기능을 서비스에 넣을 때, 작은 오픈 모델은 자체 서버 운영 비용과 개인정보 이슈를 함께 낮출 수 있는 선택지다. 숫자를 숫자 또는 단어로 출력하거나 간투어·반복을 그대로 남기는 등 출력 제어 옵션도 있어 용도별 후처리가 줄어든다. 다만 공개 수치는 주요 유럽·아시아 언어와 영어 위주이므로, 한국어 서비스라면 자체 샘플로 정확도를 먼저 검증해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-granite/granite-speech-5\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Granite Speech 5.0: Transcribe, Translate, and Attribute more Accurately and Faster</a> — IBM의 오픈 음성 모델로, 전사·번역·화자 구분까지 묶은 다른 접근을 비교해 볼 수 있다.</li><li><a href=\"https://huggingface.co/blog/phonon-tts\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: A Closer Look at Phonon TTS. Launching High-Quality On-Device Speech That Tops the Benchmarks.</a> — 반대 방향인 음성 합성(TTS)에서도 온디바이스 소형 모델 경쟁이 진행 중임을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 AI의 무게중심이 &quot;가장 큰 모델&quot;에서 &quot;충분히 정확하고 싸게 돌릴 수 있는 모델&quot;로 옮겨 가고 있다고 본다. 표준 런타임에서 바로 동작한다는 점은 PoC에서 운영까지의 거리를 크게 줄여 준다. 음성 기능을 고민하는 고객사라면 상용 API와 소형 오픈 모델을 같은 샘플로 나란히 비교해 보는 것부터 시작하길 권한다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/rumble-2-flash",
    "tags": [
      "Speech Recognition",
      "Open Source",
      "Distillation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-22-qualitative-research-methods-guide",
    "category": "design",
    "date": "2026-11-22",
    "title": "정성 리서치, 질문에서 방법을 고르는 법",
    "rawTitle": "Qualitative User-Research Methods: An Overview",
    "summary": "NN/g가 사용성 테스트·인터뷰·현장 조사·다이어리 스터디 4가지 정성 방법을 비용·난이도와 함께 비교하고, 연구 질문에서 방법을 고르는 기준을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group이 가장 많이 쓰이는 정성 UX 리서치 방법 4가지, 즉 정성 사용성 테스트, 사용자 인터뷰, 현장 조사(맥락 질문법 포함), 다이어리 스터디를 한 문서로 정리했다. 각 방법을 용도·비용·수집과 분석 난이도·행동형/태도형·사용 맥락 기준으로 비교한 표를 제공하며, 앞서 공개된 정량 리서치 개관과 짝을 이루는 글이다.</p><blockquote>\"Pick the wrong method or run the right one carelessly, and you’ll end up with misleading findings and a false sense of confidence.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>정성 리서치는 &quot;몇 명 지켜보고 몇 명과 이야기하면 되는&quot; 일처럼 보여 오히려 잘못 운영되기 쉽다. NN/g는 방법 자체가 정성·정량을 가르는 것이 아니라 연구 질문과 설계가 가른다고 강조한다. 같은 사용성 테스트라도 5명 안팎으로 문제와 원인을 찾으면 정성, 40명 규모로 성공률과 과제 시간을 재면 정량이 된다는 설명이 그 핵심이다.</p><h3>실무 적용</h3><p>방법 선택은 질문 유형에서 출발하면 된다. 디자인의 문제와 원인을 찾는 평가형 질문이면 정성 사용성 테스트, 사용자의 니즈·행동을 이해하려는 생성형 질문이면 인터뷰·현장 조사·다이어리 스터디 중에서 고른다. 이때 &quot;실제 행동을 봐야 하는가&quot;, &quot;환경이 경험을 좌우하는가&quot;, &quot;경험이 며칠~몇 주에 걸쳐 펼쳐지는가&quot; 세 가지 예/아니오 질문으로 범위를 좁히면 제안서 단계에서 리서치 계획을 설득력 있게 세울 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/quantitative-user-research-methods/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Quantitative User-Research Methodologies: An Overview</a> — 이번 글의 짝이 되는 정량 방법 개관으로, &quot;얼마나 많이·자주&quot;를 재야 할 때 참고할 수 있다.</li><li><a href=\"https://www.nngroup.com/articles/quant-vs-qual/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Quantitative vs. Qualitative Usability Testing</a> — 같은 사용성 테스트를 정성과 정량으로 운영할 때 목적·표본·결과물이 어떻게 달라지는지 비교한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 작은 예산의 프로젝트일수록 &quot;어떤 방법을 쓸까&quot;보다 &quot;무엇을 알아야 하는가&quot;를 먼저 문장으로 적는 습관이 리서치 품질을 결정한다고 본다. AI가 리서치 분석을 빠르게 해 주는 지금도, 잘못 고른 방법에서 나온 데이터는 아무리 빨리 정리해도 잘못된 결론으로 이어진다. 프로젝트 킥오프 때 연구 질문과 방법을 한 쌍으로 기록해 두길 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/qual-research-methods/",
    "tags": [
      "UX Research",
      "Qualitative Methods",
      "Usability Testing"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-22-harness-adapters-at-scale",
    "category": "ai",
    "date": "2026-11-22",
    "title": "에이전트 하네스에 맞춰 모델을 RL로 길들이다",
    "rawTitle": "Introducing harness adapters: adapt your favorite model to your harness to improve performance and cost",
    "summary": "Hugging Face가 에이전트 하네스 안에서 RL로 학습한 LoRA ‘하네스 어댑터’로 Qwen3.8-27B의 정확도는 높이고 토큰 사용량은 줄인 재현 가능한 레시피를 공개했다.",
    "bodyHtml": "<p>Hugging Face 팀이 에이전트 하네스(pi, OpenCode, Hermes Agent)마다 하나씩 LoRA 어댑터를 강화학습(RL)으로 학습시킨 &quot;하네스 어댑터&quot; 확장 실험을 공개했다. 기본 가중치는 고정한 채, 하네스를 수정 없이 그대로 돌리며 실제 소프트웨어 엔지니어링 과제로 학습했다. 예컨대 Qwen3.8-27B는 pi 하네스에서 Terminal-Bench 2.1 점수가 39%(과제당 평균 2.9K 토큰)였는데, 어댑터를 붙이자 pass@1 55%, 평균 1.5K 토큰으로 개선됐다고 한다.</p><blockquote>\"With RL, you can train a custom harness adapter that squeezes everything out of your model for your harness and task combination.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>범용 모델은 특정 하네스나 업무에 최적화돼 있지 않아, 조합하는 순간 성능과 효율을 일부 놓치게 된다. 이번 결과는 개선 대부분이 &quot;덜 추론하고, 도구를 덜 부르고, 첫 시도에 더 잘 해내는&quot; 데서 나왔다는 점에서 비용 절감과 품질 향상을 동시에 노릴 수 있음을 보여 준다. 세 어댑터를 하나로 병합한 &quot;슈퍼 어댑터&quot;가 세 하네스 모두에서 그대로 동작한다는 점도 운영 측면에서 의미가 크다. 다만 수치는 작성 주체인 Hugging Face 팀의 자체 실험 결과다.</p><h3>실무 적용</h3><p>데이터셋 구성, TRL의 AsyncGRPOTrainer 학습, 에이전트 롤아웃이 모두 Hub의 Jobs 위에서 돌아가고 어댑터·GGUF·RL 과제·safeagents 플러그인까지 공개돼, 자체 하네스와 과제 분포로 재현해 볼 수 있다. 사내에서 특정 코딩 에이전트를 반복 업무에 쓰고 있다면, 모델을 바꾸기 전에 그 업무로 검증 가능한 과제 세트를 만들어 작은 어댑터를 붙이는 방향이 더 경제적일 수 있다. 보상 해킹을 막기 위해 모든 도구 호출을 사전 검사하는 safeagents 같은 안전장치를 함께 설계해야 한다는 점도 참고할 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/harness-hub/harness-adapters\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Harness adapters: Safe RL for efficient agentic development</a> — 11월 6일 공개된 첫 하네스 어댑터 글로, 하네스별 LoRA와 safeagents 기반 안전 RL의 출발점을 설명한다.</li><li><a href=\"https://www.nngroup.com/articles/agent-harness/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Agent Harness: Definition</a> — 모델을 감싸 도구·메모리·실행 흐름을 제공하는 &quot;하네스&quot; 개념을 UX 관점에서 정의한 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 경쟁의 축이 &quot;더 큰 모델&quot;에서 &quot;모델과 하네스, 업무의 궁합&quot;으로 옮겨 가고 있다고 본다. 같은 모델이라도 어떤 하네스에서 어떤 과제를 맡기느냐에 따라 비용과 결과가 크게 달라진다는 점은, AI 기능을 도입하는 기업이 벤치마크 순위보다 자기 업무 기준의 평가 세트를 먼저 갖춰야 하는 이유다. 작은 어댑터 하나가 모델 교체보다 큰 효과를 낼 수 있다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/harness-adapters-at-scale",
    "tags": [
      "AI Agents",
      "Reinforcement Learning",
      "LoRA"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-21-ai-design-synthesized-research",
    "category": "design",
    "date": "2026-11-21",
    "title": "AI에 원데이터보다 정리된 리서치를 줘야 하는 이유",
    "rawTitle": "Can AI Generate Good Designs from Raw User Data?",
    "summary": "NN/g 실험 결과, AI가 원본 사용자 코멘트보다 종합된 발견·권고안을 받았을 때 더 나은 화면을 만들었다.",
    "bodyHtml": "<p>Nielsen Norman Group이 AI 모델에 항공편 재예약 폼과 다단계 체크아웃 화면을 설계하게 하면서, 입력 맥락만 바꿔 결과를 비교했다. 한쪽은 과제당 약 100개의 원본 사용자 코멘트, 다른 쪽은 같은 코멘트를 리서처가 종합한 발견과 권고안이었다. 조건별로 8개씩 생성한 디자인을 사람 채점자가 블라인드로 평가한 결과, 종합된 리서치를 받은 쪽이 평균 77.9%의 기준을 충족해 원데이터 쪽(69.5%)보다 8.4%p 높았다(p &lt; 0.001).</p><blockquote>\"With raw data alone, the AI tool has to guess what to build.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>AI가 데이터 분석부터 화면 생성까지 한 번에 해 주니 리서치 종합 단계를 건너뛰고 싶은 유혹이 커졌다. 이번 실험은 그 생략이 품질 손실로 이어진다는 근거를 처음으로 수치화했다. 예컨대 재예약 과제에서 마일리지 불만은 몇 건뿐이었는데, 원데이터 기반 디자인은 하나도 이를 반영하지 못한 반면 종합 리서치 기반 디자인은 모두 반영했다. 연구진은 데이터가 실제보다 깨끗하고 과제가 익숙한 패턴이었던 만큼, 현실에서는 격차가 더 커질 수 있다고 본다.</p><h3>실무 적용</h3><p>리서치 산출물의 독자가 이제 팀원과 AI 도구 둘이라는 점을 전제로 작업 흐름을 바꿔야 한다. 인터뷰·리뷰 원문을 통째로 프롬프트에 붙이기보다, 우선순위가 매겨진 발견과 구체적인 설계 권고를 짧은 문서로 정리해 AI 디자인 도구의 맥락으로 넣는 편이 낫다. NN/g는 이를 &quot;UX-context design&quot;, 즉 AI가 참고할 UX 지식을 고르고 구조화하고 유지하는 일로 정의한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/qual-research-methods/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Qualitative User-Research Methods: An Overview</a> — 같은 날 공개된 정성 리서치 방법 개관으로, 종합할 원데이터를 어떤 방법으로 모을지 정리하는 출발점이 된다.</li><li><a href=\"https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation</a> — 합성 사용자는 결론은 비슷해도 응답의 다양성이 줄어든다는 연구로, AI에 무엇을 맡기고 무엇을 사람이 판단할지 함께 고민하게 한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 시대에 리서처의 역할이 줄기보다 &quot;해석과 결정의 편집자&quot;로 무게가 옮겨 간다고 본다. 비즈니스 목표, 기술 제약, 이전에 시도한 것들을 저울질하는 일은 여전히 사람의 몫이고, 그 판단을 AI가 읽을 수 있는 형태로 남기는 것이 곧 디자인 품질을 좌우한다. 프로젝트마다 &quot;AI용 리서치 요약&quot;을 표준 산출물로 두는 것을 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/raw-data-vs-synthesized-data/",
    "tags": [
      "UX Research",
      "AI Design",
      "Context Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-21-inkling-2-mini-local-model",
    "category": "ai",
    "date": "2026-11-21",
    "title": "루프 구조로 덩치를 줄인 로컬 모델 Inkling 2 Mini",
    "rawTitle": "Welcome Inkling 2 Mini, Cutting-edge Performance for your Local Setup",
    "summary": "Thinking Machines Lab의 Inkling 2 Mini가 중간 레이어를 세 번 반복하는 구조로 3B 활성 파라미터의 로컬용 멀티모달 MoE를 선보였다.",
    "bodyHtml": "<p>Hugging Face가 Thinking Machines Lab의 새 모델 Inkling 2 Mini를 소개했다. 총 약 26B 파라미터 중 토큰당 3B만 활성화되는 멀티모달 Mixture-of-Experts 모델로, 이미지와 텍스트를 입력받고 최대 100만 토큰 컨텍스트를 지원한다. 핵심은 24개 물리 레이어 중 가운데 12개를 같은 가중치로 세 번 반복 실행해, 48개 레이어를 가진 것처럼 동작하게 한 &quot;루프 트랜스포머&quot; 구조다.</p><blockquote>\"Inkling 2 Mini is much, much smaller than Inkling 2 Small, and is designed for local AI setups.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>모델 성능을 키우는 방법이 &quot;파라미터를 더 쌓는 것&quot;에서 &quot;같은 가중치를 더 깊게 쓰는 것&quot;으로 확장되고 있다는 신호다. 반복 패스 사이에는 이전 결과를 전달하는 메시지와 게이트가 있어 각 패스가 앞선 계산을 다듬는 방식이다. Hugging Face에 따르면 Gemma 4 31B, Qwen3.8-27B 등과 비교한 48개 벤치마크 중 32개에서 앞섰고, 혼합 정밀도(NVFP4·MXFP8) 가중치와 추론 가속용 드래프터도 함께 배포됐다. 수치는 제공사와 배포 파트너 측 발표라는 점은 감안해야 한다.</p><h3>실무 적용</h3><p>출시 당일부터 transformers, llama.cpp 기반 Llama App, MLX, SGLang 지원이 갖춰져 노트북이나 사내 서버에서 바로 시험해 볼 수 있다. 민감한 고객 데이터를 외부 API로 보내기 어려운 프로젝트라면 코딩 보조나 문서 처리용 로컬 모델 후보로 검토할 만하다. 루프 횟수를 1~2회로 줄여 속도를 높이는 연구용 변형도 공개돼, 품질과 응답 속도를 상황에 맞게 조절하는 실험도 가능하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/thinkingmachines-inkling\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Welcome Inkling by Thinking Machines</a> — 7월에 공개된 첫 Inkling 소개글로, 이번 Mini가 이어받은 모델 계보를 확인할 수 있다.</li><li><a href=\"https://huggingface.co/blog/moe-expert-streaming\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: 180B Parameters, 32GB of RAM: Pushing MoE Inference to the Limit with Transformers</a> — 전문가 가중치를 필요할 때만 불러와 대형 MoE를 적은 메모리로 돌리는 기법으로, 로컬 추론의 또 다른 접근을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 로컬 모델 경쟁이 &quot;작지만 충분히 쓸 만한&quot; 구간으로 빠르게 들어서고 있다고 본다. 클라우드 API 비용과 데이터 반출 부담을 줄이려는 기업에게 3B 활성 규모의 멀티모달 모델은 현실적인 선택지가 된다. 다만 바이브 테스트와 자체 벤치마크만으로 판단하지 말고, 실제 업무 데이터로 짧은 평가 세트를 만들어 검증한 뒤 도입하길 권한다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/inkling2mini",
    "tags": [
      "Local LLM",
      "Mixture of Experts",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-20-which-ux-research-methods",
    "category": "design",
    "date": "2026-11-20",
    "title": "언제 어떤 UX 리서치 방법을 쓸까",
    "rawTitle": "When to Use Which User-Experience Research Methods",
    "summary": "NN/g의 리서치 방법 지도는 20가지 방법을 세 축과 제품 단계로 나눠, 질문에 맞는 방법을 고르는 기준을 제시한다.",
    "bodyHtml": "<p>NN/g의 Christian Rohrer가 정리한 「When to Use Which User-Experience Research Methods」는 20가지 UX 리서치 방법을 하나의 지도 위에 배치한 대표 글이다. 2022년에 게시돼 2026년 7월 다시 검토됐으며, 방법 목록보다 &quot;내 질문에 어떤 방법이 맞는가&quot;를 판단하는 틀에 무게를 둔다.</p><blockquote>&quot;The key question is what to use when.&quot;<cite>Nielsen Norman Group</cite></blockquote><p>틀은 세 개의 축으로 이뤄진다. 사람들이 말하는 것(태도)과 실제로 하는 것(행동), &quot;왜·어떻게 고칠까&quot;에 답하는 정성과 &quot;얼마나 많이&quot;에 답하는 정량, 그리고 제품을 자연스럽게 쓰는지·정해진 과제로 쓰는지·아예 쓰지 않는지 같은 사용 맥락이다. 여기에 전략(탐색) → 디자인(형성) → 출시·평가(총괄)라는 제품 단계가 더해진다.</p><h3>왜 중요한가</h3><p>AI로 설문 작성과 인터뷰 요약이 빨라지면서 리서치를 &quot;일단 돌려 보는&quot; 일이 쉬워졌지만, 방법이 질문과 맞지 않으면 빠르게 얻은 결과도 쓸모가 없다. 사용자가 실제로 어디서 막히는지 알고 싶은데 설문으로 의견을 모으는 식의 불일치가 대표적이다. 세 축은 이런 실수를 시작 전에 걸러 주는 간단한 점검표 역할을 한다.</p><h3>실무 적용</h3><p>리서치 계획서 첫 줄에 질문을 적고, 그 질문이 태도형인지 행동형인지, 정성인지 정량인지, 지금이 어느 제품 단계인지 세 칸을 채워 보면 후보 방법이 두세 개로 좁혀진다. 초기 기획에서는 인터뷰·현장 조사로 문제를 탐색하고, 시안 단계에서는 소규모 사용성 테스트로 다듬고, 출시 후에는 분석 데이터나 정량 테스트로 성과를 확인하는 식으로 단계별 조합을 미리 정해 두면 일정과 예산을 짜기도 쉬워진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/usability-testing-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Usability (User) Testing 101</a> — Kate Moran이 진행자·과제·참가자라는 기본 구성과, 참가자 5명으로 3일 안에 끝내는 소규모 테스트 방식을 설명한다.</li><li><a href=\"https://www.nngroup.com/articles/user-interviews/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: User Interviews 101</a> — Maria Rosala·Kara Pernice가 목표 설정부터 후속 질문까지 6단계 인터뷰 절차와 자기 보고의 한계를 정리했다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 리서치 예산이 작은 프로젝트일수록 방법 선택이 결과의 질을 좌우한다고 본다. 고객사가 &quot;설문 한번 돌려 보자&quot;고 할 때 이 지도를 함께 펼쳐 놓고 질문의 성격부터 맞추면, 같은 비용으로 훨씬 실행 가능한 인사이트를 얻을 수 있다. 화려한 방법보다 질문에 맞는 방법 하나가 낫다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/which-ux-research-methods/",
    "tags": [
      "UX Research",
      "Research Methods",
      "User Testing"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-20-gemini-api-tool-retrieval",
    "category": "ai",
    "date": "2026-11-20",
    "title": "Gemini API, 필요한 도구만 불러오는 Tool Retrieval",
    "rawTitle": "Introducing Tool Retrieval in the Gemini API",
    "summary": "Gemini API에 도구 스키마를 필요할 때만 불러오는 Tool Retrieval이 프리뷰로 추가됐다. 별도 인덱스 없이 서버에서 검색한다.",
    "bodyHtml": "<p>Google의 Lucia Loher(Gemini API 프로덕트 매니저)와 Nora Kassner(Google DeepMind 연구원)는 11월 19일 Gemini Interactions API에 Tool Retrieval을 프리뷰로 추가했다고 밝혔다. 매 요청마다 전체 도구 목록의 파라미터 스키마를 보내는 대신, 모델이 필요한 도구를 검색해 그 스키마만 그때그때 불러오는 방식이다.</p><blockquote>&quot;There&#39;s no index to build or host.&quot;<cite>Google Blog</cite></blockquote><p>요청에 <code>tool_search</code> 도구를 넣고, 뒤로 미룰 도구에 <code>defer_loading: true</code>를 지정하면 된다. 모델은 미뤄 둔 도구의 이름과 설명은 계속 보고, 검색은 같은 요청 안에서 Gemini 서버가 처리한다. 원격 MCP 서버 전체를 지연 로딩할 수 있고, 자체 도구 레지스트리를 쓰는 팀은 클라이언트 측 검색도 선택할 수 있다(검색마다 왕복 1회 추가). 별도 요금은 없고 불러온 스키마가 이후 대화의 입력 토큰으로 과금되며, Gemini 3.6 이상과 모든 Gemini 4 모델에서 지원된다.</p><h3>왜 중요한가</h3><p>에이전트에 연결하는 도구가 수십, 수백 개로 늘면서 스키마 자체가 프롬프트를 채우는 비용이 커졌다. 도구가 많을수록 토큰이 늘고, 모델이 비슷한 도구 사이에서 헷갈릴 가능성도 커진다. Google은 지연 로딩된 스키마가 캐시된 프롬프트 앞부분을 바꾸지 않아 프리픽스 캐싱도 그대로 유지된다고 설명하는데, 도구 확장과 비용 관리 사이의 오랜 줄다리기를 플랫폼 차원에서 풀려는 시도로 읽힌다.</p><h3>실무 적용</h3><p>MCP 서버 여러 개를 붙인 사내 에이전트나 고객 지원 봇처럼 도구가 많은 구성이라면, 자주 쓰는 핵심 도구만 항상 로딩하고 나머지를 지연 로딩으로 돌린 뒤 토큰 사용량과 도구 선택 정확도를 비교해 볼 만하다. 지연 로딩된 도구는 이름과 설명만으로 검색되므로, 도구 설명을 &quot;무엇을 할 때 쓰는지&quot; 분명하게 쓰는 것이 곧 성능 튜닝이 된다. 아직 프리뷰이니 운영 투입 전에 응답 지연과 실패 사례를 따로 기록해 두는 편이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Genie 4 is now available on the Gemini API</a> — 텍스트·이미지로 720p·24fps의 조작 가능한 세계를 생성하는 Genie 4가 같은 날 Gemini API와 AI Studio에 열렸다.</li><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Let Gemini tackle repetitive chores on your Mac</a> — Mac용 Gemini 앱이 별도 백그라운드 창에서 앱과 웹을 조작해 여러 단계 작업을 대신 처리하는 컴퓨터 사용 기능을 미국에 출시했다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 개발의 병목이 모델 성능에서 &quot;도구와 맥락을 어떻게 공급하느냐&quot;로 옮겨 가고 있다고 본다. Tool Retrieval은 도구를 많이 붙일수록 느려지고 비싸지는 문제를 줄여, 작은 팀도 다양한 기능을 가진 에이전트를 설계할 여지를 넓혀 준다. 결국 경쟁력은 도구의 수가 아니라 잘 정리된 도구 설명과 권한 설계에서 나올 것이다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/",
    "tags": [
      "Gemini API",
      "AI Agents",
      "Tool Use"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-19-ten-usability-heuristics",
    "category": "design",
    "date": "2026-11-19",
    "title": "닐슨의 10가지 사용성 휴리스틱, 다시 읽기",
    "rawTitle": "10 Usability Heuristics for User Interface Design",
    "summary": "1994년에 정리된 닐슨의 10가지 사용성 원칙은 AI 시대의 인터페이스 점검에도 여전히 가장 빠른 체크리스트다.",
    "bodyHtml": "<p>NN/g의 대표 글 「10 Usability Heuristics for User Interface Design」은 Jakob Nielsen이 1990년 Rolf Molich와 함께 휴리스틱 평가용으로 만든 원칙을, 1994년 249개 사용성 문제를 요인 분석해 다듬은 결과다. 2020년에 Kate Moran과 Feifei Liu가 설명과 예시를 보강했고, 2024년 1월에 다시 검토됐지만 원칙 자체는 1994년 이후 바뀌지 않았다.</p><blockquote>&quot;They are called &quot;heuristics&quot; because they are broad rules of thumb and not specific usability guidelines.&quot;<cite>Nielsen Norman Group</cite></blockquote><p>10가지는 시스템 상태의 가시성, 시스템과 현실 세계의 일치, 사용자 통제와 자유, 일관성과 표준, 오류 예방, 회상보다 인식, 사용의 유연성과 효율성, 미학적이고 미니멀한 디자인, 오류의 인식·진단·복구 지원, 도움말과 문서다. 특정 화면 규칙이 아니라 넓은 경험칙이라는 점이 30년 넘게 유효한 이유다.</p><h3>왜 중요한가</h3><p>AI 에이전트, 채팅형 UI, 생성형 기능이 늘면서 인터페이스의 모양은 크게 달라졌지만, 사용자가 겪는 문제의 유형은 놀랄 만큼 비슷하다. 에이전트가 지금 무엇을 하는지 보이지 않거나(상태 가시성), 잘못된 실행을 되돌릴 수 없거나(통제와 자유), 오류 메시지가 원인을 알려 주지 않는 문제는 1994년의 목록에 이미 들어 있다. 새로운 패턴일수록 오래된 기준으로 먼저 걸러 볼 가치가 있다.</p><h3>실무 적용</h3><p>NN/g의 휴리스틱 평가 가이드는 평가자 3~5명이 각자 독립적으로, 1~2시간 정도로 시간을 정해 점검한 뒤 결과를 합치라고 권한다. 시안 리뷰나 QA 단계에 10개 항목을 체크리스트로 붙이고, 발견한 문제마다 어떤 휴리스틱을 어겼는지 태그를 달면 피드백이 &quot;느낌&quot;이 아니라 근거 있는 언어로 바뀐다. 다만 이 가이드도 강조하듯 휴리스틱 평가는 실제 사용자 리서치를 대체하지 못한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How to Conduct a Heuristic Evaluation</a> — Kate Moran·Kelley Gordon이 평가자 수, 시간 배분, 결과 정리 방법까지 단계별로 정리한 실행 가이드다.</li><li><a href=\"https://www.nngroup.com/articles/usability-101-introduction-to-usability/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Usability 101: Introduction to Usability</a> — 학습 용이성·효율성·기억 용이성 등 사용성의 기본 구성 요소를 정의한 입문 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 새로운 도구가 쏟아질수록 팀이 공유하는 &quot;공통 언어&quot;가 더 중요해진다고 본다. 10가지 휴리스틱은 디자이너·개발자·기획자가 같은 단어로 문제를 지적하게 해 주는 가장 가벼운 표준이다. 프로젝트 킥오프 때 이 목록을 함께 읽고, 출시 전 리뷰에서 항목별로 한 번씩 확인하는 것만으로도 놓치는 문제가 눈에 띄게 줄어든다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ten-usability-heuristics/",
    "tags": [
      "Usability",
      "Heuristic Evaluation",
      "UX Principles"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-19-introducing-gemini-4-neon",
    "category": "ai",
    "date": "2026-11-19",
    "title": "Google, 균형형 모델 Gemini 4 Neon 공개",
    "rawTitle": "Introducing Gemini 4 Neon",
    "summary": "Google이 깊이와 효율의 균형을 내세운 Gemini 4 Neon을 공개했다. Carbon보다 작업당 비용이 32% 낮고 100만 토큰 컨텍스트를 지원한다.",
    "bodyHtml": "<p>Google DeepMind의 Koray Kavukcuoglu는 11월 18일 Google 블로그를 통해 Gemini 4 Neon을 발표했다. Google은 Gemini 4 라인업에서 Carbon을 길고 어려운 프로젝트용, Hydrogen을 빠른 일상 작업용으로, Neon을 그 사이에서 &quot;깊이와 효율의 균형&quot;을 맞춘 모델로 자리매김했다. 복잡한 코딩, 분석적 추론, 기업의 실제 운영 워크플로가 주요 대상이다.</p><blockquote>&quot;bringing frontier-level intelligence with fast end-to-end task completion&quot;<cite>Google Blog</cite></blockquote><p>Google이 밝힌 수치로는 Artificial Analysis Intelligence Index 61점(전체 3위, xhigh 사고 설정), Artificial Analysis Coding Agent Index 1위(58.6), Terminal-Bench 4.1 65.2%, HLE-Diamond 71.3%다. 기본(high) 설정에서 작업당 비용은 Carbon보다 32% 낮고, API 가격은 입력 100만 토큰당 3달러(캐시 입력 0.15달러), 출력 15달러이며 컨텍스트는 100만 토큰이다. 수치는 모두 Google 측 발표 기준이다.</p><h3>왜 중요한가</h3><p>최상위 모델 경쟁이 성능에서 &quot;같은 일을 얼마에 끝내는가&quot;로 옮겨 가고 있다는 신호다. 에이전트형 코딩이나 긴 업무 자동화는 호출 횟수가 많아 단가 차이가 곧 운영비 차이로 이어지는데, Neon은 최상위 모델에 가까운 품질을 더 낮은 비용으로 쓰는 선택지를 노린다. 라인업을 용도별로 나누는 구성은 모델 선택 자체가 설계 결정이 됐다는 점도 보여 준다.</p><h3>실무 적용</h3><p>Neon은 Gemini API 유료 티어, Google AI Studio, Android Studio, 기업용 Gemini, Google Antigravity(AI Pro·Ultra 구독자), Gemini 앱(Pro·Ultra)에서 쓸 수 있다. 이미 Carbon이나 다른 상위 모델로 코딩 에이전트·문서 분석 파이프라인을 돌리고 있다면, 같은 작업 세트를 Neon으로 돌려 품질 저하 없이 비용이 얼마나 줄어드는지 먼저 비교해 볼 만하다. 가장 어려운 작업만 Carbon에 남기고 나머지를 Neon으로 넘기는 라우팅 구성도 현실적인 선택이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/products-and-platforms/products/gemini/gemini-4-carbon-builders/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: See what 5 builders are making with Gemini 4 Carbon</a> — 상위 모델 Carbon으로 만든 대규모 시뮬레이션·인터랙티브 도구 사례 5가지를 소개한 글이다.</li><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/gemini-lower-memory-devices/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: The Gemini app is now available on lower-memory Android devices</a> — 저사양 Android(Go 에디션) 기기용으로 Gemini 앱을 재설계해 내놓았다는 같은 날 소식이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능을 붙인 웹·앱 프로젝트에서 모델 선택이 이제 &quot;가장 좋은 모델 하나&quot;가 아니라 작업별 조합의 문제라고 본다. Neon 같은 중간 등급 모델은 품질과 비용 사이에서 기본값으로 삼기 좋은 위치에 있다. 다만 벤치마크는 발표사 기준이니, 도입 전에 실제 업무 샘플로 품질·비용·응답 속도를 직접 측정하길 권한다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
    "tags": [
      "Google",
      "Gemini",
      "LLM"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-18-ai-build-accessibility-testing",
    "category": "design",
    "date": "2026-11-18",
    "title": "AI로 빨라진 제작, 접근성 검증은 따라가고 있나",
    "rawTitle": "AI Sped Up The Build: How Can Accessibility Testing Keep Up?",
    "summary": "AI로 기획·디자인·개발은 빨라졌지만 QA는 30%만 체감했다. Smashing은 사람의 판단을 찾기·고치기·기록 세 지점에 심으라고 제안한다.",
    "bodyHtml": "<p>Smashing Magazine에 11월 17일 실린 글에서 Level Access의 CPO Andrew Chung은, AI가 제작 속도를 끌어올리는 동안 접근성 검증은 제자리라는 &quot;2단 속도 워크플로&quot;를 지적한다. 근거는 2,500명 이상을 조사한 Level Access의 2026 디지털 접근성 리포트로, AI가 일을 빠르게 해 줬다고 답한 비율이 기획 58%, 디자인 61%, 개발 51%였던 반면 QA·테스트는 30%에 그쳤다. (이 글은 Level Access가 후원한 글이며, 조사 역시 같은 회사가 진행했다.)</p><blockquote>&quot;AI is helping us hit fast-forward on the build, but testing practices haven’t kept up.&quot;<cite>Smashing Magazine</cite></blockquote><p>글은 WebAIM의 상위 100만 홈페이지 조사에서 자동 감지 오류가 1년 새 페이지당 51개에서 56.1개로 10.1% 늘었고, WebAIM이 AI 보조 코딩을 가능한 원인 중 하나로 꼽았다는 점도 인용한다. 흥미로운 대목은 접근성 지표가 고르게 개선된 조직(&quot;improvers&quot;)을 가른 요인이 AI 도입률이 아니었다는 것이다. 이들의 차이는 교육, 소통, 접근성 문화 같은 주변 성숙도에서 나왔고, 성숙한 조직의 실무자는 AI가 이슈 우선순위를 잡는 데 도움이 된다고 답할 확률이 약 6배 높았다(설문 기반 상관관계라는 단서가 붙는다).</p><h3>왜 중요한가</h3><p>AI는 결과물의 양을 늘리지만, 그 결과물이 키보드·스크린리더·400% 확대 환경에서 쓸 만한지 판단하는 일은 여전히 사람 몫이다. 검증 단계를 그대로 둔 채 앞단만 빨라지면, 절약한 시간을 출시 직전의 수정이나 출시 후 장벽으로 되갚게 된다. 글이 AI를 &quot;강한 프로그램의 증폭기&quot;로 보는 이유가 여기에 있다.</p><h3>실무 적용</h3><p>글은 사람의 판단을 찾기·고치기·기록 세 지점에 기존 절차(핸드오프, PR, 리뷰)에 붙여 넣으라고 권한다. 핸드오프 단계에서 포커스 순서, 접근 가능한 이름, 상태, 오류 시 안내를 명시하고, 그 내용을 사양 문서만이 아니라 디자인 시스템 컴포넌트와 AGENTS.md 같은 규칙 파일에도 넣어야 모델이 기본값으로 빈칸을 채우지 않는다. PR에는 eslint-plugin-jsx-a11y, Pa11y, Lighthouse CI 같은 자동 게이트를 두되, 자동 검사를 통과한 드롭다운의 하위 메뉴가 키보드로 안 열리는 식의 문제는 사람이 확인하도록 담당자를 정해 두는 것이 핵심이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/why-accessibility-operational-capability-not-feature/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Accessibility Is An Operational Capability, Not A Feature</a> — 접근성을 일회성 감사가 아니라 상시 운영 역량으로 다뤄야 한다는 앞선 논의다.</li><li><a href=\"https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Making Immersive LLM Chat Experiences More Accessible</a> — AI 채팅 UI를 보조기술 사용자에게 열어 주는 구체적 구현 기법을 정리한 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI로 시안과 코드를 빠르게 뽑을수록 &quot;누가 언제 접근성을 확인했는가&quot;를 기록으로 남기는 일이 더 중요해진다고 본다. 최근 출시한 화면 하나를 골라 Figma 첫 프레임부터 배포까지 사람이 접근성을 판단한 순간을 세어 보라는 글의 제안은, 팀 규모와 상관없이 바로 해 볼 만한 점검법이다. 다만 후원사 조사라는 점을 감안해 수치는 방향성 정도로 받아들이는 편이 좋다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/11/ai-sped-up-build-how-can-accessibility-testing-keep-up/",
    "tags": [
      "Accessibility",
      "QA Testing",
      "AI Workflow"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-18-embeddinggemma-2-technical-report",
    "category": "ai",
    "date": "2026-11-18",
    "title": "EmbeddingGemma 2 기술 보고서 공개",
    "rawTitle": "EmbeddingGemma 2 technical report and model overview",
    "summary": "Google이 텍스트·이미지·오디오·영상을 한 벡터 공간에 담는 온디바이스 임베딩 모델 EmbeddingGemma 2의 기술 보고서를 공개했다.",
    "bodyHtml": "<p>Google의 EmbeddingGemma 2 팀이 11월 17일 블로그를 통해 이 모델의 공식 기술 보고서를 공개했다. 보고서에는 학습 전략, 평가 방법론, 실험 결과가 담겼고, Gemma 4와 Gemini Embedding 2의 기술을 바탕으로 하나의 통합 벡터 공간을 학습한 방식이 설명돼 있다. 모델 자체는 10월 6일에 먼저 공개됐다.</p><blockquote>&quot;It maps text, images, audio, and video, or any combination of them, into a single embedding space, all while compressing the model backbone into a more compact profile.&quot;<cite>Google Blog</cite></blockquote><p>10월 출시 글에 따르면 EmbeddingGemma 2는 Gemma 4 아키텍처 기반의 7억 4천만 파라미터 모델로 Apache 2.0 라이선스로 배포된다. 텍스트 전용이면 2억 7천만 파라미터만으로 동작하고 비전(1억 7천만)·오디오(3억) 인코더를 선택적으로 붙이는 모듈 구조다. 컨텍스트는 8K 토큰으로 1세대의 4배이며, MTEB Code 점수는 68.76에서 78.68로 올랐다고 Google은 밝혔다(수치는 Google 측 발표). Matryoshka 방식으로 768차원 벡터를 128차원까지 줄여 저장 공간을 최대 6배 아낄 수 있다.</p><h3>왜 중요한가</h3><p>멀티모달 검색은 지금까지 모달리티별 모델을 따로 두거나 클라우드 API에 의존하는 경우가 많았다. 1B 미만 모델 하나로 텍스트 질의로 영상 장면을, 음성 메모로 사진을 찾는 일을 기기 안에서 처리할 수 있다는 점은 개인정보와 지연 시간 면에서 의미가 크다. 기술 보고서가 함께 공개되면서 성능 주장을 외부에서 검증하고 재현할 근거도 생겼다.</p><h3>실무 적용</h3><p>사내 문서·미디어 라이브러리 검색이나 RAG를 만드는 팀이라면, 차원 축소 옵션으로 벡터 DB 비용을 먼저 시뮬레이션해 볼 만하다. 출시 글은 transformers, sentence-transformers, llama.cpp, Ollama, transformers.js·WebGPU 등 지원 환경을 폭넓게 나열하고 있어, 브라우저나 모바일 앱에서 오프라인 검색 기능을 시험해 보기도 쉬워졌다. 다만 한국어 성능은 자체 데이터로 따로 평가해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: EmbeddingGemma 2: an open, lightweight multimodal embedding model</a> — 10월 6일 출시 글로, 파라미터 구성과 온디바이스 메모리 사용량, 지원 도구를 정리했다.</li><li><a href=\"https://huggingface.co/blog/token-pooling\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Token Pooling-Aware Training for Multi-Vector Embedding Models</a> — 임베딩 저장 비용을 줄이는 또 다른 접근으로, 풀링 후 성능 손실을 줄이는 학습법을 다룬다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 웹사이트와 앱의 검색 경험이 &quot;키워드 일치&quot;에서 &quot;의미 일치&quot;로 넘어가는 비용이 빠르게 낮아지고 있다고 본다. 서버 없이 기기에서 돌아가는 멀티모달 임베딩은 포트폴리오, 쇼핑몰 이미지 검색처럼 중소 규모 프로젝트에도 현실적인 선택지가 된다. 도입 전에는 임베딩 차원과 저장 비용, 한국어 품질 세 가지를 작은 파일럿으로 확인하길 권한다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2-technical-report/",
    "tags": [
      "Google",
      "Embeddings",
      "On-Device AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-17-complex-app-user-types",
    "category": "design",
    "date": "2026-11-17",
    "title": "파워 유저만 보지 마라: 복잡한 앱의 세 사용자 유형",
    "rawTitle": "Supporting “Power Users” Isn’t Enough: 3 Complex-App User Types",
    "summary": "NN/g는 복잡한 앱 사용자를 초보/전문가 이분법이 아닌 레거시·레전드·러너 세 유형으로 나눠 설계하라고 제안한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kate Kaplan은 2025년 6월 글에서, 복잡한 업무용 소프트웨어의 사용자를 &quot;초보 대 전문가&quot;로만 나누면 중요한 사람들을 놓친다고 지적한다. 글은 사용자를 레거시(Legacy), 레전드(Legend), 러너(Learner) 세 유형으로 구분하고, 각각에 필요한 지원이 다르다고 설명한다.</p><blockquote>&quot;A legacy user has used the software for years or even decades but hasn’t become truly efficient.&quot;<cite>Nielsen Norman Group</cite></blockquote><p>레거시는 오래 써 왔지만 효율은 낮은 사용자로, 흔히 파워 유저로 오해받는다. 레전드는 단축키와 매크로를 능숙하게 쓰는 진짜 전문가이고, 러너는 해당 업무 분야의 전문가이지만 이 소프트웨어는 처음인 사용자다. 글은 이 유형이 고정되지 않아서, 어떻게 지원하느냐에 따라 러너가 레전드가 될 수도, 레거시에 머물 수도 있다고 말한다.</p><h3>왜 중요한가</h3><p>레거시의 변화 거부는 변화 자체가 싫어서라기보다 생산성이 떨어질까 하는 두려움에서 나온다는 해석이 인상적이다. 레전드는 영향력이 크지만 성능 한계에 부딪히거나 더 나은 도구를 만나면 떠날 수 있어서 충성을 당연시하면 안 된다. 러너를 &quot;교육 문제&quot;로만 보면 사용성 부담이 사용자에게 넘어간다는 점도 짚는다.</p><h3>실무 적용</h3><p>리디자인 때는 레거시를 위해 큰 UI 변경을 미리 알리고 이전 화면을 전환 기간 동안 남겨 두는 방식이 안전하다. 레전드에게는 베타 참여와 경쟁 제품 감사로 성능 천장을 점검하고, 러너에게는 인라인 도움말, 샌드박스·템플릿, 실행 가능한 오류 메시지로 초기 이탈을 막는다. 사용성 테스트 모집 때 세 유형을 모두 포함하는 것이 출발점이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/complex-vs-complicated/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Complex vs. Complicated</a> — 4분 영상으로, &quot;복잡성은 디자인 실패가 아니지만 불필요한 복잡함(complication)은 실패&quot;라는 관점을 소개한다.</li><li><a href=\"https://www.nngroup.com/articles/complex-application-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Complex Application Design</a> — 복잡한 애플리케이션 설계의 기본 틀을 다룬 NN/g의 기존 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 B2B 대시보드나 어드민 같은 업무 도구를 만들 때 &quot;가장 시끄러운 파워 유저&quot;의 요구가 로드맵을 지배하기 쉽다고 본다. 세 유형 프레임은 요구를 누가 했는지로 가중치를 매기게 해 주는 실용적인 도구다. 기획 단계에서 화면마다 어느 유형을 위한 것인지 한 줄로 적어 두면 우선순위 논쟁이 훨씬 짧아진다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/complex-apps-users/",
    "tags": [
      "UX Research",
      "Complex Applications",
      "User Types"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-17-hf-openrouter-inference-providers",
    "category": "ai",
    "date": "2026-11-17",
    "title": "Hugging Face, 추론 라우터를 OpenRouter로 교체",
    "rawTitle": "Hugging Face and OpenRouter join forces to make open-weight models easy to run",
    "summary": "Hugging Face가 Inference Providers의 언어 모델 라우팅을 OpenRouter 기반으로 전환하고, 과금은 HF 계정으로 일원화한다.",
    "bodyHtml": "<p>Hugging Face가 11월 16일 블로그에서, Inference Providers의 자체 라우터를 OpenRouter 라우터로 바꾼다고 발표했다. 언어 모델 요청은 OpenRouter를 거치며 호출 코드는 그대로 유지된다. OpenRouter가 가격·속도·안정성에 따라 호출마다 공급자를 고르고, 실패하면 다른 공급자로 재시도한다.</p><blockquote>&quot;Today, we are switching Inference Providers from our own custom router to OpenRouter's.&quot;<cite>Hugging Face Blog</cite></blockquote><p>글에 따르면 새 라우팅은 용량 오류를 46% 줄였고 첫 토큰까지의 시간은 16.9%, 처리량은 16.3% 개선했다(수치는 작성 주체인 HF 측 발표). 오픈 웨이트 모델이 OpenRouter 토큰에서 차지하는 비중은 2025년 10월 26.8%에서 2026년 9월 말 71.7%로 커졌다고 한다. 지원 형식은 Chat, Responses, Anthropic Messages API이며, 마크업 없이 공급자 가격 그대로 HF 청구서에 합산된다.</p><h3>왜 중요한가</h3><p>오픈 웨이트 모델을 쓰는 가장 큰 마찰은 모델마다 다른 공급자, 키, 과금이었다. 대표적인 모델 허브가 라우팅과 폴백을 외부 전문 서비스에 맡기면서 &quot;모델 선택 이후의 운영&quot;을 표준화하려는 움직임이 분명해졌다. 반면 언어 모델 요청이 HF 계정 과금으로 고정되어, 자체 공급자 API 키를 쓰던 방식은 더 이상 되지 않는 호환성 변경이 있다(이미지·비디오 공급자는 기존 키가 유지된다).</p><h3>실무 적용</h3><p>HF Inference Providers를 이미 쓰는 팀은 공급자 키로 직접 과금하던 구성이 있는지 먼저 점검해야 한다. 모델 페이지의 새 Providers·Metrics 탭과 설정의 공급자 비활성화 기능으로 데이터 처리 위치나 지연 요건에 맞지 않는 공급자를 제외할 수 있다. 여러 모델을 비교하는 프로토타입 단계라면 단일 엔드포인트로 갈아타는 비용이 낮아진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/llama-cpp-v1\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (ggml-org): llama.cpp v1.0.0 : A stronger foundation for the local AI ecosystem</a> — 클라우드 라우팅과 대비되는 로컬 실행 쪽 생태계의 안정화 소식이다.</li><li><a href=\"https://huggingface.co/blog/hub-gcp-marketplace\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Pay for Hugging Face Hub with your Google Cloud Account</a> — HF 이용 요금을 클라우드 계정으로 합산하는 결제 연동 소식이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능을 제품에 넣을 때 모델 성능보다 &quot;공급자가 바뀌어도 서비스가 멈추지 않는 구조&quot;가 더 큰 리스크라고 본다. 라우터와 폴백이 기본 제공되는 흐름은 소규모 팀에 반가운 변화지만, 과금과 데이터 경로가 한 곳으로 모이는 만큼 이용 약관과 로그 정책을 확인한 뒤 도입하는 편이 좋다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/openrouter",
    "tags": [
      "Hugging Face",
      "OpenRouter",
      "Inference"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-16-ai-agents-as-users",
    "category": "design",
    "date": "2026-11-16",
    "title": "AI 에이전트도 사용자다: 인터페이스 설계의 새 전제",
    "rawTitle": "AI Agents as Users",
    "summary": "NN/g는 AI 에이전트가 사람용 인터페이스를 쓰는 시대에 접근성 기본기가 곧 에이전트 친화 설계라고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Sarah Gibbons와 Kate Moran은 2026년 4월 글 「AI Agents as Users」에서, AI 에이전트가 이미 사람을 위해 만든 화면을 직접 사용하고 있다고 진단한다. 에이전트도 목표가 있고, 인터페이스를 만나고, 그 인터페이스가 목표 달성을 돕거나 막는다는 점에서 기능적으로 하나의 사용자라는 주장이다.</p><blockquote>\"A core assumption needs updating: \"user\" is no longer synonymous with \"human.\"\"<cite>Nielsen Norman Group</cite></blockquote><p>글은 에이전트가 화면을 다루는 방식을 세 가지로 나눈다. 스크린샷을 보고 판단하는 비전 방식, 접근성 트리를 읽는 방식, API에 직접 접근하는 방식(MCP가 신흥 표준으로 언급됨)이다. 비용 차이도 구체적이어서, 스크린샷 한 장은 수만 토큰이 드는 반면 접근성 트리는 수천 토큰 수준이라고 설명한다.</p><h3>왜 중요한가</h3><p>지금까지 접근성은 법규 준수나 윤리의 영역으로 취급되기 쉬웠다. 에이전트가 접근성 트리를 읽어 작업을 수행한다면, 레이블과 의미 구조를 제대로 갖춘 화면이 곧 에이전트에게 더 싸고 정확한 화면이 된다. 글도 접근성에 \"분명한 비즈니스 근거\"가 생겼다고 표현한다.</p><p>동시에 에이전트 접근을 막는 선택도 전략의 문제다. 광고 기반 사이트, 규제가 강한 금융·의료, 경쟁 데이터를 지키려는 서비스처럼 막을 이유가 있는 경우가 있지만, 막는 쪽은 경쟁 측면의 위험을 감수해야 한다고 글은 경고한다.</p><h3>실무 적용</h3><p>당장 할 일은 새로운 기술이 아니라 기본기 점검이다. 명확한 레이블, 예측 가능한 패턴, 시맨틱 HTML과 ARIA 사용, 시각 정보에만 의존하지 않는 구조가 사람과 에이전트 모두를 위한 최소 조건이다. 디자인 QA 체크리스트에 &quot;접근성 트리만으로 핵심 흐름을 끝낼 수 있는가&quot;를 한 줄 추가해 보면 좋다.</p><p>장기적으로는 사람에게는 인터페이스가 계속 필요하겠지만 에이전트는 기저의 데이터와 로직을 직접 다루는 쪽으로 이동할 것이라는 전망이다. 그래서 화면 설계와 API·데이터 구조 설계를 따로 보지 않는 습관이 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation</a> — 사람을 흉내 내는 AI 사용자가 리서치에서 어디까지 사람을 대신할 수 있는지 비교한 글</li><li><a href=\"https://smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Making Immersive LLM Chat Experiences More Accessible</a> — AI 채팅 경험을 접근성 관점에서 다듬는 방법</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 &quot;에이전트를 위한 새 디자인&quot;이 아니라 &quot;기본기가 더 비싸졌다&quot;는 신호로 읽는다. 웹사이트를 만들 때 시맨틱 마크업과 정돈된 구조는 검색, 접근성, 그리고 이제는 에이전트 호환성까지 한 번에 챙기는 가장 저렴한 투자다. 고객사 제안서에도 접근성을 비용이 아닌 자동화 시대의 기반 시설로 설명하려 한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-agents-as-users/",
    "tags": [
      "AIAgents",
      "Accessibility",
      "UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-16-simready-pick-and-place",
    "category": "ai",
    "date": "2026-11-16",
    "title": "SimReady 에셋과 에이전트로 만드는 로봇 집기 시뮬레이션",
    "rawTitle": "Build a Robot Pick-and-Place Simulation with SimReady Assets",
    "summary": "NVIDIA는 SimReady Central 에셋과 AI 에이전트로 Isaac Sim 집기-놓기 시뮬레이션을 구성하는 과정을 공개했다.",
    "bodyHtml": "<p>NVIDIA의 Dillon Bailey, Pomi Lee, Rishabh Chadha는 11월 13일 Hugging Face 블로그에서 SimReady Central의 에셋만으로 로봇 집기-놓기(pick-and-place) 시뮬레이션을 만드는 튜토리얼을 공개했다. Isaac Sim 6.2 환경에서 UR17G 로봇 팔, Robotiq 2F-140 그리퍼, 음료 캔을 사용한다.</p><blockquote>\"These results apply to this scripted setup.\"<cite>NVIDIA, Hugging Face Blog</cite></blockquote><p>흐름은 세 단계다. 먼저 SimReady Central에서 세 에셋 폴더를 내려받고, 다음으로 Isaac Sim을 파이썬 서버 옵션과 함께 띄워 에이전트가 팔과 그리퍼를 하나의 관절 구조로 조립·검증하게 한다. 마지막으로 에이전트가 접근, 파지, 들어올리기, 유지, 이동, 해제 순서의 컨트롤러를 생성한다. 에셋에는 팔 Robot-Body 4.0.0, 그리퍼 Robot-Gripper 3.0.0 프로파일의 PhysX 관절 검증 통과 기록이 딸려 있다.</p><h3>왜 중요한가</h3><p>시뮬레이션 제작에서 병목은 보통 에셋 준비와 물리 설정이다. 검증 리포트가 붙은 표준 에셋과, 이를 조립하는 에이전트를 결합하면 반복 작업이 줄어든다. 또 글이 스스로 한계를 명시한 점이 눈에 띈다. 캔의 시작 위치는 고정, 비전은 없음, 충돌 검사는 제한적, 파지는 스크립트 방식이며 구동 토크 상한(2 N·m)은 시뮬레이션 테스트로 정했을 뿐 보정된 값이 아니라고 밝힌다. 작성 주체가 NVIDIA 자신이라는 점도 감안해 읽을 필요가 있다.</p><h3>실무 적용</h3><p>이 글에서 가져올 만한 것은 로봇공학 자체보다 작업 방식이다. 입력 자산에 검증 기록을 붙이고, 에이전트에게 실행 전 점검(관절 한계, 소폭 동작 테스트, 물체가 표면을 뚫지 않는지 확인)을 시키고, 결과의 적용 범위를 글로 못 박는 흐름은 웹·앱 자동화 파이프라인에도 그대로 옮길 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/simready-central-assets-robotics-ai-factories\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (NVIDIA): Announcing SimReady Central: An Open Library of Simulation-Ready 3D Assets for Robotics and AI Factories</a> — 이번 튜토리얼이 내려받는 에셋 라이브러리의 소개 글</li><li><a href=\"https://huggingface.co/blog/allenai/xybench\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (Ai2): XYBench: Helping with the problem behind the question</a> — AI가 질문 속 잘못된 전제까지 짚는지 재는 벤치마크</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 &quot;에이전트가 대신 만들어 준다&quot;는 데모보다 &quot;어디까지 검증했고 어디부터 아닌지&quot;를 적은 문장이 더 가치 있다고 본다. 우리도 AI로 만든 결과물을 납품할 때는 확인한 범위와 확인하지 못한 범위를 함께 전달해야 신뢰가 쌓인다고 생각한다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/simready-assets-robot-pick-and-place",
    "tags": [
      "Robotics",
      "Simulation",
      "Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-15-design-systems-101",
    "category": "design",
    "date": "2026-11-15",
    "title": "디자인 시스템 101: 도입·확장·자체 구축의 갈림길",
    "rawTitle": "Design Systems 101",
    "summary": "NN/g는 디자인 시스템을 재사용 컴포넌트와 패턴의 표준 묶음으로 정의하고, 채택·변형·자체 구축 세 갈래를 제시한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 입문 가이드 「Design Systems 101」(Therese Fessenden)은 2021년 글이지만 2026년 8월에 다시 검토되어 지금도 유효한 기준점으로 유지되고 있다. 핵심은 디자인 시스템이 예쁜 UI 키트가 아니라, 대규모로 디자인을 관리하기 위한 표준과 재사용 가능한 구성요소·패턴의 묶음이라는 점이다.</p><blockquote>\"A design system is a set of standards to manage design at scale by reducing redundancy while creating a shared language and visual consistency across different pages and channels.\"<cite>Nielsen Norman Group, Design Systems 101</cite></blockquote><h3>왜 중요한가</h3><p>제품이 커질수록 같은 버튼과 폼을 팀마다 다시 만들게 되고, 그 불일치가 사용자에게는 곧 학습 비용으로 돌아간다. 디자인 시스템은 중복을 줄이고 팀 사이에 공통 언어를 만든다는 점에서 속도와 일관성을 동시에 노리는 장치다. 다만 글이 짚듯 유지 비용과 사용법 교육이라는 부담이 따르므로 만들면 끝나는 자산이 아니라 운영해야 하는 제품에 가깝다.</p><h3>실무 적용</h3><p>글은 도입 경로를 기존 시스템을 그대로 쓰는 채택, 가져와 손보는 변형, 처음부터 만드는 자체 구축으로 나눈다. 인력과 일정이 빠듯한 중소 규모 팀이라면 검증된 시스템을 채택해 토큰과 핵심 컴포넌트만 브랜드에 맞게 조정하는 편이 대개 현실적이다. 저장소와 이를 책임질 담당 팀을 먼저 정하는 것이 도구 선택보다 앞서야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://smashingmagazine.com/2026/11/modern-css-might-make-your-front-end-more-complex/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Modern CSS Might Make Your Front-End More Complex</a> — 로직을 CSS와 JavaScript로 나눌수록 시스템 전체를 이해하기 어려워질 수 있다는 경고로, 컴포넌트 규칙을 어디에 둘지 정할 때 참고할 만하다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 디자인 시스템의 성패가 컴포넌트 개수가 아니라 쓰는 사람이 규칙을 믿고 따르는지에 달려 있다고 본다. 그래서 작은 팀에는 처음부터 완벽한 시스템보다 자주 쓰는 열 개 안팎의 패턴을 먼저 문서화하고, 실제 화면에서 검증하며 넓혀 가는 방식을 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/design-systems-101/",
    "tags": [
      "DesignSystem",
      "UX",
      "Consistency"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-15-xybench",
    "category": "ai",
    "date": "2026-11-15",
    "title": "XYBench: AI는 질문 속 잘못된 전제를 짚어내는가",
    "rawTitle": "XYBench: Helping with the problem behind the question",
    "summary": "Ai2의 XYBench(8,115문항)는 모델이 질문 뒤의 진짜 목표 대신 잘못된 방법에만 답하는 경향을 측정한다.",
    "bodyHtml": "<p>Ai2가 Hugging Face 블로그에 공개한 XYBench는 사용자가 목표(X) 대신 잘못 고른 방법(Y)을 물을 때, AI가 그 전제를 바로잡고 진짜 목표를 돕는지 재는 벤치마크다. 총 8,115개 문항이며 Stack Overflow 1,557건, Stack Exchange 184건, 직접 선별 102건, WikiHow 기반 생성 6,272건으로 구성된다.</p><blockquote>\"XYBench won the Best Resource Paper Award at EMNLP 2026.\"<cite>Ai2, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>Stack Overflow 문항에서 모델 응답의 75~86%는 묻는 방법에 대한 해법을 담았지만, 진짜 목표의 해법은 59~71%에 그쳤다. 응답의 초점도 진짜 목표 35~41%, 묻는 방법 47~57%로 질문자의 오해 쪽에 기울었다. 객관식에서는 목표 중심 답을 71~84% 고르면서 자유 서술에서는 35~41%만 그렇게 답해, 좋은 조언을 알아보는 능력과 직접 내놓는 능력 사이에 간극이 있음이 드러났다.</p><h3>실무 적용</h3><p>AI 챗봇이나 코딩 어시스턴트를 제품에 넣을 때 사용자 요청을 그대로 수행하는 것만으로는 부족하다. 시스템 프롬프트와 평가 세트에 이 요청의 최종 목표가 무엇인지 되묻거나 확인하는 단계를 넣고, 자유 서술 응답으로 품질을 점검해야 한다. 객관식 평가만으로는 이 약점을 놓친다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/qvac/botpsy\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: BotPsy</a> — 0.8B 규모 온디바이스 에이전트 모델로, 도구 호출 벤치마크 BFCL v4 점수를 23.4에서 44.0으로 끌어올렸다고 보고한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 결과를 UX 문제로 읽는다. 사용자가 틀린 방법을 물을 때 조용히 따라주는 AI보다, 목표를 확인하고 더 나은 길을 제안하는 AI가 신뢰를 얻는다. 웹사이트의 문의 챗봇이나 상담 흐름을 설계할 때도 요청 수행보다 목표 파악을 먼저 두는 것을 권한다.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/xybench",
    "tags": [
      "Benchmark",
      "LLM",
      "Evaluation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-14-research-in-the-loop",
    "category": "design",
    "date": "2026-11-14",
    "title": "AI 속도 개발 시대, UX 리서치는 루프 안으로",
    "rawTitle": "Research-In-The-Loop: How UXR Adapts to Development at AI Speed",
    "summary": "NN/g는 코딩 에이전트가 빠르게 배포하는 환경에서 리서치 요구사항을 스펙에 넣어 계측까지 함께 만드는 방식을 제안했다.",
    "bodyHtml": "<p>NN/g의 Tony Alicea는 AI 코딩 에이전트 덕에 기능을 하루 만에 출시할 수 있게 되면서, 출시 전 긴 리서치가 정당화되기 어려워졌다고 짚는다. 하지만 배포 후 대시보드는 사용자가 이탈했다는 사실만 알려줄 뿐 이유는 알려주지 않는다. 글은 이 간극을 메우는 접근을 research-in-the-loop라고 부른다.</p><blockquote>\"Research-in-the-loop is an approach to integrating UX research into AI-assisted software development, adapting research activities to faster development cycles.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 리서치 활동을 평가(예측한 결과가 나왔는가), 조사(사람들이 왜 그렇게 행동했는가), 발견(팀이 예상하지 못한 니즈는 무엇인가) 세 가지로 나눈다. 계측으로는 앞의 두 가지를 효율화할 수 있지만 독립적인 발견 리서치를 대체할 수는 없다고 선을 긋는다. 빠르게 잘못된 것을 만드는 일도 여전히 실패라는 점을 잊지 않는다.</p><h3>실무 적용</h3><p>구체적인 방법은 기능 스펙에 Research 섹션을 추가하는 것이다. 기대하는 결과, 성공과 문제를 시사하는 신호, 추적할 이벤트, 언제 사람을 만나 물을지를 평문으로 적어 두면 코딩 에이전트가 기능과 함께 이벤트 로깅과 대시보드까지 구현한다. 다만 글은 지표 변화만으로는 인과를 증명하지 못하므로 비교 설계가 필요할 수 있다고 덧붙인다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-agentic-software-factories/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Role of UX in Agentic Software Factories</a> — 요구사항이 들어가면 소프트웨어가 나오는 에이전트형 개발 흐름에서 UX가 어디에 개입해야 하는지 다룬 글이다.</li><li><a href=\"https://www.nngroup.com/articles/agent-harness/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Agent Harness: Definition</a> — 에이전트를 둘러싼 실행 환경을 정의한 글로, 리서치 계측을 어디에 걸지 상상하는 데 도움이 된다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 제안의 핵심이 새로운 도구가 아니라 \"무엇을 측정할지 기획 단계에서 문장으로 합의하는 습관\"이라고 본다. 웹사이트 제작 프로젝트에서도 출시 기준에 가설과 확인할 지표를 한두 줄 적어 두면, 런칭 후 개선 논의가 감이 아닌 데이터에서 시작된다. 다만 계측은 이유를 말해주지 않으므로 사용자를 직접 만나는 시간은 계속 확보해야 한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/research-in-the-loop/",
    "tags": [
      "UX Research",
      "AI Development",
      "Instrumentation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-14-llama-cpp-v1-0-0",
    "category": "ai",
    "date": "2026-11-14",
    "title": "llama.cpp v1.0.0, 로컬 AI의 안정적 기반을 선언",
    "rawTitle": "llama.cpp v1.0.0 : A stronger foundation for the local AI ecosystem",
    "summary": "llama.cpp와 ggml이 v1.0.0을 내고, API·ABI 호환성이 깨질 때만 메이저 버전을 올리는 규칙을 공표했다.",
    "bodyHtml": "<p>Hugging Face 블로그에 올라온 ggml-org 팀 글에 따르면, llama.cpp와 ggml 라이브러리가 v1.0.0에 도달했다. 프로젝트 시작 3년 반 만이며, 앞으로 두 프로젝트는 API와 ABI 비호환이 생길 때 메이저 버전을 올려 그 경계를 하위 사용자에게 분명히 드러내겠다고 밝혔다.</p><blockquote>\"Moving forward, both llama.cpp and ggml will reflect API and ABI incompatibilities with major-version bumps.\"<cite>Hugging Face Blog (ggml-org)</cite></blockquote><h3>왜 중요한가</h3><p>세부 규칙은 공개 C API의 호환성을 깨면 MAJOR, 하위 호환 기능·백엔드·모델 지원 추가는 MINOR, API 변화 없는 버그 수정은 PATCH다. 글은 현재 150개가 넘는 아키텍처 변형과 주요 추측 디코딩 방식을 지원하며, Linux·macOS·Windows·Android·iOS 대상 사전 빌드와 Docker, Homebrew, Winget 등 배포 경로를 넓히겠다고 한다. 이 글은 프로젝트 운영 팀이 직접 쓴 공지라는 점을 감안해 읽어야 한다.</p><h3>실무 적용</h3><p>llama.cpp를 앱에 내장하거나 로컬 추론 서버로 쓰는 팀은 이제 버전 번호로 업그레이드 위험을 가늠할 수 있다. 마이너·패치 업데이트는 비교적 안전하게, 메이저 업데이트는 마이그레이션 시간을 확보하고 적용하는 식으로 정책을 세우면 된다. 개인정보를 외부로 보내기 어려운 고객 프로젝트에서 로컬 추론을 검토할 때도 유지보수 신뢰도가 판단 근거가 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: New in llama.cpp: Decision Models</a> — 같은 팀이 llama.cpp에 의사결정 모델 지원을 추가한 소식으로, 라이브러리가 기능 면에서도 계속 확장 중임을 보여준다.</li><li><a href=\"https://huggingface.co/blog/huggingface/llama-windows\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Introducing Llama Windows: llama.cpp in your Windows tray</a> — 윈도우 트레이에서 llama.cpp를 쓰게 해 주는 앱 소개 글로, 로컬 AI 사용 환경이 일반 사용자에게 넓어지는 흐름과 이어진다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 로컬 AI의 걸림돌이 성능보다 \"업데이트하면 깨지지 않을까\"라는 불안이라고 본다. 버전 규칙을 명문화한 이번 발표는 화려한 기능 소식은 아니지만, 이런 약속이 쌓여야 기업 고객도 로컬 모델을 제품에 얹을 수 있다. 서비스에 도입할 때는 버전을 고정하고, 업그레이드 시 회귀 테스트를 거치는 기본기를 지키는 편이 좋다.</p>",
    "source": "Hugging Face Blog (ggml-org)",
    "sourceUrl": "https://huggingface.co/blog/ggml-org/llama-cpp-v1",
    "tags": [
      "llama.cpp",
      "Local AI",
      "Semantic Versioning"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-13-ai-audit-four-questions",
    "category": "design",
    "date": "2026-11-13",
    "title": "AI를 붙일까? 제품팀을 위한 네 가지 질문",
    "rawTitle": "Should You Actually Add AI To That? A Four-Question Audit For Product Teams",
    "summary": "Smashing이 AI 기능의 손익분기선을 가늠하는 네 가지 질문을 제안했다. 사용자가 결과를 검증하는 비용이 핵심이다.",
    "bodyHtml": "<p>Smashing Magazine에 실린 Victor Yocco의 글은 AI 기능을 넣기 전에 따져볼 네 가지 질문을 제시한다. 글의 사례에서 보험 심사 담당자용 AI 판정문 작성 기능은 검토 시간이 직접 쓰는 시간과 비슷해 오히려 업무를 늘렸고, 관련 조항과 선례를 찾아주는 방식으로 범위를 줄이자 문제가 풀렸다. 기술은 같았고 달라진 것은 AI가 맡는 작업의 범위였다.</p><blockquote>\"An AI feature earns its place when what it returns beats what it costs the user to adjust, for one user doing one task.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>글은 이 기준을 손익분기선이라 부르고, 사용자가 얻는 이득을 노력 절감, 놓칠 오류의 포착, 사람 간 일관성 세 가지로 나눈다. 네 질문은 총 노력이 줄어드는지, 지금 쓰는 방식보다 나은지, 사용자가 오류를 알아챌 수 있는지, 1년 뒤에도 AI의 오류를 가려낼 판단력이 남는지다. AI가 쓴 결과를 검수하는 일이 새 업무가 된다는 점이 놓치기 쉬운 비용이다.</p><h3>실무 적용</h3><p>기능이 제안 단계일 때, 그 일을 직업으로 하는 사람을 한 명이라도 만나 정신적 노력이 어디에 쏠려 있는지 먼저 확인하라는 것이 글의 조언이다. 오류가 눈에 잘 띄지 않고 파급이 큰 기능에는 출처와 생성 시점을 보여주는 근거 표시와 검증 유도 장치를 붙이고, 그렇지 못하면 출시하지 않는 것이 글이 제시한 설계 조건이다. 사용자가 이미 빠르고 정확하게 답에 닿는 단계에서는 AI를 빼는 편이 낫다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Making Immersive LLM Chat Experiences More Accessible</a> — LLM 채팅 경험을 접근성 관점에서 다시 짚은 글로, AI 인터페이스가 모든 사용자에게 검증 가능한지 묻는 이번 감사와 맞닿는다.</li><li><a href=\"https://www.nngroup.com/articles/ai-in-ux-survey-26/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings</a> — UX 실무자의 AI 활용 설문으로, 속도 이득과 복잡한 감정이 함께 있다는 현장 분위기를 보여준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능 기획 회의에서 \"무엇을 자동화할까\"보다 \"사용자가 무엇을 확인해야 하나\"를 먼저 묻는 편이 낫다고 본다. 웹사이트와 서비스에 AI를 넣을 때도 입력 자동 채움처럼 쉬워 보이는 곳이 오히려 검수 부담을 옮길 수 있다. 화려한 데모보다 사용자 한 명의 한 가지 업무에서 이득이 남는지부터 확인하는 것이 우리의 기준이다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/11/should-you-add-ai-audit-product-teams/",
    "tags": [
      "AI UX",
      "Product Design",
      "Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-13-llmon-llm-native-markup",
    "category": "ai",
    "date": "2026-11-13",
    "title": "IBM Granite의 LLMON: JSON 대신 LLM 전용 마크업",
    "rawTitle": "LLMON: An LLM-Native Markup Language, now in Granite 4.1 3B and 8B",
    "summary": "IBM이 지시와 데이터를 구분하는 LLM 전용 마크업 LLMON과 Granite 4.1 3B·8B 프리뷰 모델을 공개했다.",
    "bodyHtml": "<p>IBM Granite 팀이 11월 12일 Hugging Face 블로그에서 LLMON(LLM Object Notation)을 공개했다. 시스템 프롬프트, 검색 문서, 도구 응답, 출력 요건 같은 컨텍스트 구성요소를 의미 있는 태그로 감싸고, 구분자는 예약된 특수 토큰으로 처리하는 XML 유사 마크업이다. 이를 읽고 쓰도록 학습한 실험적 프리뷰 모델 granite-4.1-3b-LLMON-preview와 8b 버전, 변환 도구가 담긴 GitHub 저장소도 함께 나왔다.</p><blockquote>\"JSON was designed for parsers, not for causal language models.\"<cite>IBM Granite, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>팀은 컨텍스트의 구조가 모델에 암묵적이거나 JSON처럼 모델용이 아닌 형식으로 전달되는 점이 작은 모델의 취약함과 프롬프트 인젝션의 원인이라고 설명한다. 각 지시를 고유 ID로 특정 데이터에 묶고, 실행 블록으로 연결된 지시만 권한을 갖게 해 데이터 속에 숨은 명령은 무시하도록 가르쳤다. 팀의 벤치마크(OPI)에서는 공격 방어율이 시험한 최고 프런티어 모델보다 47%, 최고 오픈소스 모델보다 95% 더 높았고 일반 성능은 Granite 4.1 Instruct와 비슷했다고 한다. 다만 이는 개발팀이 직접 밝힌 결과이며, 정적인 간접 인젝션에 대한 것이고 학습된 행동일 뿐 강제 보장은 아니라고 글이 스스로 선을 긋는다.</p><h3>실무 적용</h3><p>기존 chat template에 메시지의 instruction, data, requirement 부분을 이름 붙여 넘기기만 하면 템플릿이 LLMON 블록을 만들어 주므로 별도 변환 파이프라인 없이 시험해 볼 수 있다. 기존 JSON은 변환기로 무손실 왕복이 가능하고, 도메인 전용 태그를 정의해 LoRA를 얹는 방식도 가능하다. 외부 문서나 사용자 입력을 모델에 넣는 RAG·에이전트 제품이라면 프리뷰 모델로 인젝션 내성을 직접 측정해 볼 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/decision\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Decision Models in Hugging Face</a> — 허브에서 의사결정 모델을 다루는 방식을 소개한 글로, 모델이 구조화된 판단을 내리게 하는 흐름과 이어진다.</li><li><a href=\"https://huggingface.co/blog/ibm-research/cuga-harness\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Same Model, Different Harness: CUGA, Hermes, and Deep Agents — When to Pick CUGA?</a> — 같은 모델도 하네스에 따라 결과가 달라진다는 비교로, 컨텍스트 구조의 중요성을 다른 각도에서 보여준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 프롬프트 인젝션을 모델 바깥의 필터만으로 막기보다 입력 형식 자체에서 지시와 데이터를 분리하려는 이 접근이 실무적으로 흥미롭다고 본다. 다만 프리뷰 단계이고 수치도 제작사 자체 평가여서, 고객 서비스에 적용하기 전에는 우리 데이터로 별도 검증이 필요하다. AI 챗봇이나 문의 자동화를 웹에 붙일 때 권한 분리 설계를 먼저 점검하는 계기로 삼기 좋다.</p>",
    "source": "Hugging Face Blog (IBM Granite)",
    "sourceUrl": "https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite",
    "tags": [
      "LLMON",
      "Prompt Injection",
      "Granite"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-12-tabs-used-right",
    "category": "design",
    "date": "2026-11-12",
    "title": "탭 UI, 제대로 쓰는 법: NN/g 가이드 정리",
    "rawTitle": "Tabs, Used Right",
    "summary": "NN/g가 탭 컨트롤의 선택 표시·개수·라벨 원칙을 정리했다. 비교가 필요한 콘텐츠에는 탭을 피해야 한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Evan Sunwall이 2007년 Jakob Nielsen의 글을 바탕으로 탭 컨트롤 가이드를 갱신했다. 탭은 여러 패널 중 하나만 골라 보여주는 컨트롤이며, 긴 콘텐츠를 명확한 묶음으로 나눌 때 가장 잘 맞는다는 것이 출발점이다. 같은 주에 5분짜리 영상 '6 Tips for Better Tabs'도 공개됐다.</p><blockquote>\"Tabs allow users to selectively view a single panel of content from among a list of options.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>탭은 흔하지만 가장 자주 잘못 쓰이는 컴포넌트 중 하나다. 탭이 넘치면 캐러셀처럼 숨겨져 발견성이 떨어지고, 비활성 탭의 내용은 사용자가 놓치기 쉽다. 그래서 가이드는 탭 수를 적게 유지하고 기본 선택 탭에 가장 많이 쓰는 내용을 두라고 권한다.</p><h3>실무 적용</h3><p>선택 상태는 색 하나가 아니라 두 가지 이상 단서(굵기, 밑줄, 배경 등)로 표시하고, 1px 얇은 선이나 저대비 색은 피한다. 라벨은 1~2단어의 쉬운 말로 쓰고 전부 대문자로 쓰지 않는다. 탭 목록은 패널 위 한 줄로 두며, 내비게이션용 탭과 페이지 내 탭을 한 컨트롤에 섞지 않는다. 키보드 이동, 포커스 대비, ARIA 역할도 함께 점검해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/6-tips-for-better-tabs/\">NN/g: 6 Tips for Better Tabs</a> — 선택 표시, 가시성, 탭 개수, 라벨 등 여섯 가지 팁을 5분 영상으로 요약</li><li><a href=\"https://www.smashingmagazine.com/2026/10/accordion-icons-which-work-best/\">Smashing Magazine: Accordion Icons: Which Work Best?</a> — 모바일에서 탭의 대안인 아코디언의 아이콘 선택을 다룸</li></ul><h3>Wemeet의 관점</h3><p>탭은 정보를 숨기는 장치이기도 해서, 비교가 필요한 내용이라면 탭 대신 한 화면에 펼치는 편이 낫다. 우리는 데스크톱은 탭, 모바일은 아코디언으로 나누는 반응형 전환을 기본값으로 두고, 탭 안의 내용은 보조 정보로 한정한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/tabs-used-right/",
    "tags": [
      "Tabs",
      "UX Patterns",
      "Accessibility"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-12-hf-token-pooling-aware-training",
    "category": "ai",
    "date": "2026-11-12",
    "title": "토큰 풀링을 견디도록 학습한 멀티벡터 임베딩",
    "rawTitle": "Token Pooling-Aware Training for Multi-Vector Embedding Models",
    "summary": "Hugging Face가 풀링 후 성능 손실을 줄이는 학습법을 공개했다. 문서 벡터를 약 75% 줄이고도 성능 대부분을 유지한다.",
    "bodyHtml": "<p>Hugging Face의 Tom Aarsen이 ColBERT류 멀티벡터 검색 모델의 저장 비용을 줄이는 학습법을 소개했다. 멀티벡터 모델은 문서마다 토큰 벡터를 여럿 저장해 수백만 문서면 수억 개 벡터가 된다. 비슷한 토큰 벡터를 계층적 군집화로 합치는 토큰 풀링이 해법인데, 이 글은 모델이 처음부터 풀링을 전제로 학습하게 만든다.</p><blockquote>\"Pooling-aware training teaches the encoder to preserve the information that matters when its vectors are merged\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>ModernBERT-base를 MS MARCO 트리플렛 12만 건으로 1에폭 학습한 결과, pool_factor=4에서 NanoBEIR 기준 nDCG@10이 일반 모델 49.03에서 51.23으로 올랐다. 원래 성능 대비 유지율은 94.6%에서 97.8%로 개선됐다. 문서 벡터는 74.8% 줄고, 풀링하지 않은 검색 성능도 51.84에서 52.39로 소폭 올랐다.</p><h3>실무 적용</h3><p>RAG나 사이트 검색에서 인덱스 크기와 메모리가 병목이라면 임베딩 양자화, 토큰 풀링, Matryoshka 토큰 임베딩 순으로 적용해 보라는 것이 저자의 제안이다. 학습은 Sentence Transformers의 MultiVectorTokenPoolingLoss로 일반 검색 손실과 풀링 후 손실을 0.5씩 섞어 진행한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/qvac/botpsy\">Hugging Face: BotPsy — 0.8B 온디바이스 에이전트 모델</a> — 작은 모델에 후처리 학습을 더해 도구 호출 성능을 크게 끌어올린 사례</li><li><a href=\"https://huggingface.co/blog/hub-gcp-marketplace\">Hugging Face: Pay for Hugging Face Hub with your Google Cloud Account</a> — 조직이 Google Cloud 청구 계정으로 Hub 비용을 결제할 수 있게 됨</li></ul><h3>Wemeet의 관점</h3><p>AI 기능의 성패는 모델 크기보다 운영 비용에서 갈리는 경우가 많다. 검색 품질을 거의 그대로 두고 저장량을 4분의 1로 줄이는 접근은 중소 서비스에 현실적인 선택지다. 도입 전에는 우리 데이터로 풀링 배수별 품질을 직접 측정해 보길 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/token-pooling",
    "tags": [
      "Embeddings",
      "Retrieval",
      "Efficiency"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-11-dropdown-design-guidelines",
    "category": "design",
    "date": "2026-11-11",
    "title": "드롭다운 디자인 가이드: 덜 쓰고, 써야 한다면 이렇게",
    "rawTitle": "Dropdowns: Design Guidelines",
    "summary": "NN/g가 드롭다운의 네 가지 용도와 연동 메뉴, 긴 목록, 직접 입력이 빠른 경우를 피하라는 지침을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 드롭다운 가이드는 드롭다운을 명령 메뉴, 내비게이션 메뉴, 폼 입력, 속성 선택이라는 네 가지 용도로 나누고, 과용과 오용이 사용성 문제를 만든다고 정리한다. 화면 공간을 아끼고 잘못된 값 입력을 막아 주는 장점은 있지만, 가능하면 덜 쓰는 편이 낫다는 입장이다.</p><blockquote>\"Dropdown boxes and menus are overused and clunky but can be useful for revealing a list of options or commands.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>가이드가 꼽는 문제는 구체적이다. 한 메뉴에서 고른 값에 따라 다른 메뉴의 선택지가 사라지거나 생기는 연동 메뉴는 사용자를 혼란스럽게 하고, 항목이 길어 스크롤이 필요한 목록은 한눈에 비교할 수 없는 데다 마우스를 목록 밖으로 벗어나지 않게 조종해야 합니다. 주(州)나 국가 선택, 수량 선택처럼 직접 입력하는 쪽이 더 빠른 경우도 흔합니다.</p><h3>실무 적용</h3><p>선택할 수 없는 항목은 지우지 말고 회색으로 남겨 화면의 공간적 일관성을 지키고, 왜 비활성인지는 짧은 설명으로 알려 주는 편이 좋습니다. 항목이 많다면 단순 링크 목록이나 2차원으로 펼쳐지는 메가 메뉴 같은 대안을 먼저 검토하고, 사용자가 이미 답을 알고 있는 값은 입력 필드로 받는 것이 빠릅니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/listbox-dropdown/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Listboxes vs. Dropdown Lists</a> — 리스트박스와 드롭다운 목록을 언제 어떻게 구분해 쓸지 비교한 가이드</li></ul><h3>Wemeet의 관점</h3><p>드롭다운은 만들기 쉬워서 기본값처럼 쓰이는 컴포넌트입니다. Wemeet은 폼과 내비게이션을 설계할 때 \"이 선택지를 한눈에 보여 줄 수 있는가, 직접 입력이 더 빠르지는 않은가\"를 먼저 묻고, 그래도 필요한 자리에만 드롭다운을 남기는 방식으로 화면을 단순하게 유지합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/drop-down-menus/",
    "tags": [
      "Dropdown",
      "UX Design",
      "NN/g"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-11-hf-decision-models",
    "category": "ai",
    "date": "2026-11-11",
    "title": "텍스트 대신 확률을 돌려주는 결정 모델, Hugging Face에 들어오다",
    "rawTitle": "Decision Models in Hugging Face",
    "summary": "Hugging Face가 선택지별 확률로 결정을 내리는 결정 모델의 개념과 Transformers·llama.cpp 활용법을 소개했다.",
    "bodyHtml": "<p>Hugging Face 블로그가 \"Decision Models in Hugging Face\"를 공개했다. 텍스트를 생성하지 않고, 입력 상태와 미리 정한 선택지를 주면 각 선택지의 확률과 함께 구조화된 결정을 돌려주는 모델을 소개하는 글이다. 고객 문의를 어느 팀이 처리할지, 환불 요청인지 같은 라우팅·분류 작업이 대표 예시이고, Transformers의 \"decision\" 파이프라인과 llama.cpp 서빙, Hub 탐색, 학습 도구까지 다룬다.</p><blockquote>\"Instead of asking a model to generate an answer token by token, we ask it to assign probabilities to the answers that our application already understands.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>글은 LLM에 JSON 출력을 요청하는 기존 방식의 한계를 짚습니다. 스키마를 어기거나 허용되지 않은 값을 내놓을 수 있고, 제약 디코딩을 써도 추가 연산이 들며, 선택지만 고르면 되는 일에 전체 응답을 생성하는 것은 낭비라는 설명입니다. 결정 모델은 입력, 질문, 허용 답변을 받아 결정과 확률을 돌려주는 인터페이스로 이 문제를 줄입니다.</p><h3>실무 적용</h3><p>문의 분류, 우선순위 판정, 승인·거절 같은 단순 판단은 생성형 모델 대신 결정 모델 후보로 검토할 만합니다. 확률이 함께 나오므로 확신이 낮을 때만 사람에게 넘기는 기준을 정하기 쉽고, 결과가 항상 정해진 선택지 안에 있어 후처리 코드도 단순해집니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Decision Models in llama.cpp</a> — 같은 결정 모델을 llama.cpp에서 로컬로 돌리는 방법을 다룬 글</li></ul><h3>Wemeet의 관점</h3><p>AI 기능을 웹 서비스에 붙일 때 모든 일을 대화형 모델에 맡길 필요는 없습니다. Wemeet은 문의 분류나 폼 검증처럼 답의 범위가 정해진 단계는 작고 예측 가능한 모델로, 설명과 생성이 필요한 단계만 LLM으로 나누는 구성을 제안합니다. 속도와 비용, 결과의 일관성을 함께 잡을 수 있기 때문입니다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/decision",
    "tags": [
      "Decision Models",
      "Hugging Face",
      "LLM"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-10-in-house-ux-insiders-community",
    "category": "design",
    "date": "2026-11-10",
    "title": "사내 UX 담당자를 위한 커뮤니티, UX Insiders",
    "rawTitle": "A New Community For In-House UX People",
    "summary": "Paul Boag이 Smashing과 손잡고 사내 UX 실무자 전용 유료 커뮤니티를 열고, 혼자 싸우는 UX 팀의 외로움을 짚었다.",
    "bodyHtml": "<p>UX 컨설턴트 Paul Boag이 Smashing Magazine과 함께 조직 안에서 UX를 하는 사람만 모이는 소규모 유료 커뮤니티 'UX Insiders'를 발표했다. 매주 화요일 1시간 라이브 콜, 비공개 Slack, 녹화·요약본, 실제로 통과한 비즈니스 케이스·템플릿·리서치 계획 라이브러리로 구성되며 2027년 1월 5일 출범한다.</p><blockquote>\"The hardest part of the job usually isn't the design work. It's everything around it.\"<cite>Paul Boag, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>사내 UX 팀은 한두 명으로 운영되는 경우가 많고, 같은 조직 안에서는 같은 사각지대를 공유하기 쉽습니다. 이해관계자의 막판 수정 요구, 시작 못 하는 프로젝트, 'AI가 오후 만에 사용자 리서치를 끝낸다'는 경영진의 기대처럼 디자인 바깥의 문제가 실제 병목이라는 진단입니다. 모범 사례가 아직 정립되지 않은 AI 협업 영역에서는 외부 시선의 가치가 더 커집니다.</p><h3>실무 적용</h3><p>소규모 팀이라면 사내 합의용 비즈니스 케이스와 리서치 계획을 문서화해 두고, 다른 조직의 사례와 비교할 채널을 확보하는 것이 도움이 됩니다. 특히 UX의 가치를 숫자로 설명하는 능력은 디자인 실력만큼 중요해졌습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/09/building-ux-roi-case-survives-boardroom/\">Smashing Magazine: Building a UX ROI case that survives the boardroom</a> — 가상 B2B 사례로 목표 정의부터 비용 계산, 인과 검증, ROI 산출까지 단계별로 설명</li><li><a href=\"https://www.nngroup.com/articles/ai-in-ux-survey-26/\">NN/g: AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings</a> — UX 실무자 521명 설문에서 AI가 작업 속도를 높이지만 강제 도입과 불안정한 결과물 때문에 반응은 미지근하다고 분석</li></ul><h3>Wemeet의 관점</h3><p>좋은 디자인 산출물만으로는 조직 안에서 UX가 지켜지지 않습니다. 설득의 언어와 동료 네트워크가 함께 있어야 합니다. 외주 파트너로서 우리도 고객사 내부 담당자가 이 '조직 내 설득' 과정을 쉽게 할 수 있도록 근거 자료와 문서를 함께 제공하는 방식을 지향합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/11/ux-insiders-community-in-house-ux-people/",
    "tags": [
      "UX",
      "Community",
      "In-house"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-10-cwe-bench-v2-security-benchmark",
    "category": "ai",
    "date": "2026-11-10",
    "title": "CWE-bench v2, AI 보안 취약점 수정 능력을 공개 검증하다",
    "rawTitle": "CWE-bench v2: More coverage, quality, and transparency",
    "summary": "Collinear AI가 91개 CWE를 아우르는 공개 과제 100개를 내놓았고, 선두 모델도 19%는 매번 실패했다.",
    "bodyHtml": "<p>Collinear AI가 에이전트의 사이버 보안 역량을 재는 벤치마크 CWE-bench v2를 공개했습니다. 에이전트가 실제 오픈소스 저장소와 짧은 지시를 받아 보안 취약점을 찾고, 기존 기능을 깨뜨리지 않으며 고치는 방식이며, 채점은 전부 프로그램으로 이뤄져 재현 가능합니다. 공개 과제는 100개로 91개 CWE 유형을 다루고, 별도 비공개 세트로 진척을 추적합니다.</p><blockquote>\"Recognising a familiar pattern is not enough.\"<cite>Collinear AI, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>평가 11개 모델 중 Gemini 4 Argon이 pass@1 67.8%로 선두이고 Claude Opus 5.5가 67.3%로 바짝 뒤따릅니다. 하지만 선두 모델도 전체의 19%는 매 시도 실패하며, 최소 한 모델이 푼 과제는 95개로 과제 자체는 풀 수 있음을 보여줍니다. 비용 면에서는 DeepSeek V4.1 Flash가 롤아웃당 약 0.04달러에 57.0%를 기록해 효율 경계에 올랐습니다.</p><h3>실무 적용</h3><p>AI 코딩 에이전트에 보안 수정을 맡길 때 단일 점수보다 '성공률과 비용' 곡선을 함께 봐야 합니다. 공개 세트와 채점기, 하네스가 열려 있으므로 자사 파이프라인에 쓰는 모델을 직접 돌려 기준선을 만들 수 있습니다. 그래도 장기 꼬리 구간의 실패는 사람이 검토하는 단계가 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/mistral-large4\">Hugging Face Blog: Welcome Le Chonk: Mistral Large 4 on Hugging Face</a> — 오픈 웨이트 모델이 Artificial Analysis Cyber Index에서 82%를 기록했다고 소개</li></ul><h3>Wemeet의 관점</h3><p>웹 제작에서 보안은 마지막에 붙이는 점검이 되기 쉽습니다. 이런 공개 벤치마크는 AI가 어디까지 맡을 수 있고 어디서 사람이 봐야 하는지 경계를 알려 줍니다. 우리는 AI가 만든 수정안을 신뢰하기보다 테스트와 리뷰로 검증하는 흐름을 기본으로 삼습니다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/cwe-bench",
    "tags": [
      "AI",
      "Security",
      "Benchmark"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-09-ios26-liquid-glass-usability",
    "category": "design",
    "date": "2026-11-09",
    "title": "iOS 26 리퀴드 글래스, 예쁘지만 쓰기는 불편하다",
    "rawTitle": "Liquid Glass Is Cracked, and Usability Suffers in iOS 26",
    "summary": "NN/g가 애플 iOS 26의 투명 UI를 분석해 가독성·터치 영역·예측 가능성이 떨어졌다고 짚었다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu가 iOS 26의 새 시각 언어 '리퀴드 글래스'를 사용성 관점에서 해부했다. 반투명한 표면과 움직이는 컨트롤이 첫인상은 세련되지만, 실제로 쓰기 시작하면 콘텐츠를 가리고 익숙한 관습을 바꿔 불편을 만든다는 평가다.</p><blockquote>\"Motion for motion’s sake is not usability.\"<cite>Raluca Budiu, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 문제를 다섯 갈래로 정리한다. 투명한 요소는 배경 위에 얹힐수록 읽기 어렵고(메시지 배경 사진, 글자 위에 글자가 겹치는 메일 목록), 컨트롤이 계속 스스로 애니메이션되어 주의를 빼앗는다. 터치 대상은 더 좁고 촘촘해져, NN/g가 오래 권해 온 '대상 간 0.4cm 이상, 탭 영역 1cm×1cm' 기준과 멀어졌다고 본다.</p><p>예측 가능성도 흔들린다. 검색창이 상단에서 하단으로 옮겨지고, 탭 바가 접히거나 뒤로 가기 옆 이전 화면 이름이 사라지는 등 컨트롤이 상황에 따라 나타났다 사라진다. 글은 예전 MS 오피스의 적응형 메뉴가 사랑받지 못한 이유와 같은 맥락이라고 지적한다. 기존 사용자는 새 패턴을 다시 익혀야 해 단기적으로 생산성이 떨어진다는 점도 짚는다.</p><h3>실무 적용</h3><p>플랫폼 사업자의 새 스타일을 따라 하고 싶을 때 점검표로 쓸 수 있다. 반투명 레이어는 텍스트 대비를 실제 배경 이미지 위에서 측정하고, 버튼 크기와 간격은 모바일 기준치 아래로 줄이지 않으며, 장식용 모션은 반복 사용 시 피로를 주는지 따져 보자. 웹에서도 글래스모피즘 카드나 떠 있는 고정 버튼을 쓸 때 같은 위험이 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ui-elements-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: User-Interface Elements: Glossary</a> — 탭 바, 검색창, 버튼 같은 UI 요소의 용어를 정리해 이번 글의 논점을 공통 언어로 논의하게 해 준다.</li><li><a href=\"https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Making Immersive LLM Chat Experiences More Accessible</a> — 몰입형 채팅 인터페이스를 보조기술 사용자도 쓸 수 있게 만드는 실무 방법을 다루며, 화려함보다 접근성을 우선하라는 점에서 맥락이 닿는다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 시각적 완성도와 사용성이 대립하지 않는다고 믿지만, 충돌할 때의 우선순위는 분명하다. 읽히고, 눌리고, 예측되는 것이 먼저고 효과는 그다음이다. 고객 사이트에 최신 트렌드를 넣을 때도 '이 효과가 사용자의 과제를 도와주는가'를 먼저 묻는다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/liquid-glass/",
    "tags": [
      "Usability",
      "iOS 26",
      "Visual Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-09-phonon-on-device-tts",
    "category": "ai",
    "date": "2026-11-09",
    "title": "서버 없이 기기에서 돌아가는 65MB 음성 합성 모델 Phonon",
    "rawTitle": "A Closer Look at Phonon TTS. Launching High-Quality On-Device Speech That Tops the Benchmarks.",
    "summary": "Gradium이 공개한 온디바이스 TTS Phonon이 공개 2주 만에 20만 회 넘게 내려받혔고 CPU 첫 음성 지연에서 선두권이다.",
    "bodyHtml": "<p>Gradium이 Hugging Face 블로그에서 소형 음성 합성 모델 Phonon의 출시 과정과 성과를 정리했다. 서버나 네트워크 없이 사용자 기기에서 돌아가 입력한 텍스트가 밖으로 나가지 않는다는 점이 핵심이다.</p><blockquote>\"It needs no server and no network, and what you type stays with you.\"<cite>Gradium, Hugging Face 블로그</cite></blockquote><h3>왜 중요한가</h3><p>모델은 약 65MB와 75MB 두 가지 크기로, 영어·프랑스어·독일어·스페인어·포르투갈어를 지원하고 내장 음성이 100개 넘는다. 영어 전용 Phonon 31m은 Apache 2.0이라 상업 제품에도 쓸 수 있고, 5개 언어를 다루는 40m은 비상업 라이선스다. 공개 후 2주간 다운로드는 20만 회를 넘었다.</p><p>Hugging Face의 Open TTS Leaderboard(23개 언어, 명료도·속도·자연스러움 평가)에서 독일어와 스페인어 명료도 1위, 평가한 모든 언어에서 상위 3위 안에 들었고 최대 100배 큰 모델과 겨뤘다고 한다. CPU 스트리밍의 첫 음성 출력 시간은 선두다. 자체 추론 프레임워크 ptts는 CPU·GPU·NPU에 걸쳐 10개 넘는 백엔드를 지원하고, Transformers v5.21에도 기준 구현이 들어갔다. 순위는 제작사가 직접 쓴 글의 주장이라는 점은 감안해야 한다.</p><h3>실무 적용</h3><p>음성 안내나 접근성 읽어주기 기능을 넣을 때 클라우드 API만이 답은 아니게 됐다. 오프라인 동작, 개인정보 보호, 사용량 과금이 없는 구조가 필요한 키오스크·모바일 앱·브라우저 기능에 후보가 된다. 다만 한국어는 지원 언어에 없으니 국내 서비스에는 바로 쓰기 어렵고, 상업 이용 시 모델별 라이선스를 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/open-asr-leaderboard-liva\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Egyptian and Nigerian English join the Open ASR Leaderboard</a> — 비공개 평가 데이터를 추가해 이집트·나이지리아 억양까지 음성 인식 평가 범위를 넓혔다.</li><li><a href=\"https://huggingface.co/blog/cwe-bench\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (Collinear AI): CWE-bench v2</a> — 공개 100개 과제와 비공개 검증 세트를 함께 운영하는 벤치마크로, 평가의 투명성을 높이는 방식을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능을 고를 때 성능표보다 '어디서 돌아가는가'를 먼저 본다. 작은 모델이 기기 안에서 충분한 품질을 내면 비용과 개인정보 부담이 함께 줄어든다. 다만 리더보드 순위는 참고일 뿐이므로 실제 서비스 환경과 언어로 직접 들어 보고 결정하길 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/phonon-tts",
    "tags": [
      "TTS",
      "On-device AI",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-08-usability-101-introduction",
    "category": "design",
    "date": "2026-11-08",
    "title": "사용성 입문 가이드: 다섯 요소로 보는 쉬운 인터페이스",
    "rawTitle": "Usability 101: Introduction to Usability",
    "summary": "NN/g의 Raluca Budiu가 사용성의 다섯 구성 요소와 테스트 인원 기준, AI 시대의 주의점을 입문자용으로 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu가 입문용 가이드 \"Usability 101\"을 새로 정리했다. 사용성을 학습 용이성, 효율성, 기억 용이성, 오류, 만족도라는 다섯 요소로 풀어 설명하고, 이 요소의 비중이 제품 성격에 따라 달라진다고 짚는다. 1년에 한 번 쓰는 세금 신고 사이트는 처음 보는 사람도 헤매지 않는 학습 용이성이, 하루 종일 쓰는 CAD 도구는 효율성이 우선이라는 예시다.</p><blockquote>\"Usability refers to how easily people can successfully complete a task using an interface.\"<cite>Raluca Budiu, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 사용성이 사용자, 과제, 맥락에 따라 달라지는 상대적 개념이라고 강조한다. 열 칸짜리 비교표가 데스크톱 모니터에서는 괜찮아도 휴대폰에서는 쓰기 어려운 것처럼, 같은 화면도 상황이 바뀌면 점수가 달라진다. 또 쓸모 있는 제품은 필요한 기능(유틸리티)과 사용성이 함께 갖춰져야 하며, UX는 사용성 외에 접근성과 신뢰성까지 포함하는 더 넓은 개념으로 구분한다.</p><p>측정 방법에 대한 가이드도 실용적이다. 정성 테스트는 5명 안팎으로도 중요한 문제를 상당수 찾을 수 있으니 시안 단계부터 테스트·수정·재테스트를 반복하라고 권한다. 정량 지표가 필요하면 40명 안팎을 권장한다. 2020년 NN/g 분석에서는 리디자인 프로젝트가 목표로 삼은 UX 지표가 평균 75% 개선됐지만, 편차가 크고 투자수익률 추정치는 아니라고 단서를 단다.</p><h3>실무 적용</h3><p>웹사이트 제작 의뢰에서 \"예쁘게\"라는 요구를 \"누가, 어떤 과제를, 어떤 기기에서 끝내야 하는가\"로 바꿔 묻는 체크리스트로 쓰기 좋다. 다섯 요소 중 이번 프로젝트에서 무엇이 1순위인지 합의하면 디자인 논쟁이 취향이 아닌 기준 위에서 진행된다. 요즘은 대부분의 테스트가 원격으로 이뤄지지만, 키오스크·실물 제품·모바일 앱은 현장 관찰이 여전히 유효하다는 점도 기억해 둘 만하다.</p><p>AI 관련 단서도 눈에 띈다. 글은 합성 사용자나 디지털 트윈을 실제 사용자의 신뢰할 만한 대체물로 보지 말라고 하며, AI 에이전트가 시스템을 쓸 수 있다는 것과 사람이 쓰기 쉽다는 것은 별개라고 선을 긋는다.</p><h3>교차 참고</h3><ul><li><a href=\"https://smashingmagazine.com/2026/11/ux-insiders-community-in-house-ux-people/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: A New Community For In-House UX People</a> — Paul Boag가 조직 내부 UX 담당자를 위한 유료 커뮤니티 UX Insiders를 연다고 소개한다. 주간 온라인 모임과 비공개 Slack, 비즈니스 케이스·리서치 계획 템플릿 라이브러리를 제공하며 2027년 1월 5일 시작을 목표로 한다.</li><li><a href=\"https://www.nngroup.com/articles/ux-disciplines-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: UX Disciplines: Glossary</a> — UX 안의 세부 직무를 용어집으로 정리해, 사용성이 UX 전체에서 차지하는 자리를 가늠하게 해 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 사용성을 \"나중에 다듬는 마감 작업\"이 아니라 기획 단계의 의사결정 기준으로 본다. 소규모 프로젝트에서도 핵심 과제 3개를 정하고 5명 정도에게 시안을 보여 주는 것만으로 출시 후 수정 비용을 크게 줄일 수 있다. 좋은 사용성은 화려한 기능보다 사용자가 막히지 않는 경험에서 나온다고 믿는다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/usability-101-introduction-to-usability/",
    "tags": [
      "Usability",
      "UX Research",
      "NN/g"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-08-lerobot-v070",
    "category": "ai",
    "date": "2026-11-08",
    "title": "LeRobot v0.7.0: 테라바이트 데이터에서 프롬프트로 움직이는 로봇까지",
    "rawTitle": "LeRobot v0.7.0: From Terabytes to Prompting Robots",
    "summary": "Hugging Face LeRobot v0.7.0이 대규모 데이터셋, 학습 속도 개선, 대화형 롤아웃, 신뢰구간 평가를 담아 공개됐다.",
    "bodyHtml": "<p>Hugging Face의 LeRobot 팀이 오픈소스 로봇 학습 라이브러리 v0.7.0을 공개했다. 이번 릴리스는 데이터 규모와 학습 속도, 실행 중 대화형 제어를 한꺼번에 손본 업데이트다. 글은 이 모든 과정을 한 문장으로 요약한다.</p><blockquote>\"Every robot policy starts as terabytes of demonstrations and ends as a robot following instructions.\"<cite>Hugging Face LeRobot 팀</cite></blockquote><h3>왜 중요한가</h3><p>핵심 수치는 세 가지다. 첫째, Scale AI와 함께 공개한 FineART 데이터셋은 양팔 로봇 에피소드 4만 건 이상(약 1,718시간)에 하위 작업 주석 53만 건 이상, 용량은 LeRobot 형식으로 1.9TB다. 둘째, 디스크에 내려받지 않고 스트리밍하는 방식으로 DataLoader 작업자 4개 기준 초당 처리 샘플이 2.1~2.5배 늘었고, 증강을 GPU로 옮겨 ACT 학습이 H100에서 2.8배, A100에서 3.3배 빨라졌다고 한다. 셋째, 8×H200 노드에서 60억 파라미터급 모델의 체크포인트 저장이 3배 빨라지고 재개 시 GPU당 최대 메모리가 143GB에서 42GB로 줄었다.</p><p>실행 쪽 변화도 크다. 로봇 연결과 정책을 올려 둔 채 /subtask, /vqa, /autosteer 같은 명령으로 작업 도중 지시를 바꾸는 대화형 롤아웃이 들어왔고, 텍스트를 생성하지 못하는 정책에는 OpenAI 호환 API 뒤의 외부 VLM 플래너를 붙일 수 있다. 평가 도구는 95% 윌슨 신뢰구간을 보고해, 10번 중 9번 성공이라는 결과가 실제로는 59.6~98.2%의 넓은 범위일 수 있음을 숫자로 보여 준다. 글은 월드 액션 모델의 LIBERO 평균 성공률이 약 98%대라고 소개하며, 일부 모델은 비상업 커뮤니티 라이선스로 풀렸다고 밝힌다.</p><h3>실무 적용</h3><p>로봇이 아니어도 얻을 교훈이 있다. 성능 비교를 한두 번의 시도가 아니라 신뢰구간과 함께 보고하는 습관, 데이터 로딩과 증강 같은 파이프라인 병목을 먼저 줄이는 접근은 AI 기능 도입 프로젝트의 평가·운영 설계에도 그대로 쓸 수 있다. 모델별 라이선스가 다르다는 점도 상용 서비스에 쓰기 전에 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/allenai/toyblocks\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (Ai2): ToyBlocks: A controlled world for robot learning and evaluation</a> — 로봇 팔과 블록으로 이뤄진 시뮬레이션 프레임워크로, 자동 생성한 시연 데이터 85,336건(약 1,600시간)과 학습·평가 코드를 공개했다. 시뮬레이션 80.0%, 실제 로봇 81.1%의 기본 기술 성공률을 보고한다.</li><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-interactive-world-simulation\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (NVIDIA): New NVIDIA Cosmos 3 Open Models for Interactive World Simulation</a> — LeRobot이 지원하는 Cosmos 3 월드 모델을 소개한 NVIDIA의 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이런 오픈소스 릴리스를 \"당장 쓸 기술\"보다 \"AI 기능을 어떻게 평가하고 운영할지 배울 참고서\"로 읽는다. 데모 영상 한 편이 아니라 신뢰구간과 재현 가능한 도구를 함께 내놓는 문화가 웹 서비스의 AI 기능 품질 관리에도 필요하다. 고객에게 AI 기능을 제안할 때도 성공률을 범위와 함께 설명하는 편이 신뢰를 얻는다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/lerobot/lerobot-release-v070",
    "tags": [
      "Robotics",
      "Open Source",
      "LeRobot"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-07-agent-harness-definition",
    "category": "design",
    "date": "2026-11-07",
    "title": "에이전트 하네스: AI 제품 UX를 결정하는 보이지 않는 층",
    "rawTitle": "Agent Harness: Definition",
    "summary": "NN/g의 Caleb Sponheim이 AI 모델을 감싸 실행 루프를 돌리는 소프트웨어, 에이전트 하네스를 UX 관점에서 정의했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Caleb Sponheim은 AI 에이전트 제품을 이해하는 핵심 개념으로 '에이전트 하네스'를 정리했다. 모델은 스스로 행동하지 못하고 도구 사용을 요청할 뿐이며, 그 요청을 받아 권한을 확인하고 도구를 호출하고 결과를 돌려주는 소프트웨어가 하네스다. 이 반복 루프가 챗봇을 에이전트로 바꾼다고 설명한다.</p><blockquote>\"Its context, permissions, and limits shape what users can do.\"<cite>Caleb Sponheim, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 하네스가 하는 일을 세 가지로 나눈다. 첫째는 사용자 요청, 개발자 지침, 이전 대화, 저장된 선호, 연결된 데이터 등 모델이 받을 맥락을 조립하는 일이다. 저장된 정보도 하네스가 모델에 넘겨 줘야 비로소 쓸모가 있다. 둘째는 어떤 도구를 쓰게 할지, 어떤 행동에 사용자 승인이 필요한지 정하는 권한 관리다. 셋째는 시간·비용·단계 수 한도를 두고 필요하면 사람에게 확인을 구하며, 가드레일을 어긴 응답은 다시 요청하는 일이다.</p><p>같은 모델 위에 만든 두 일정 비서가 한쪽은 안건 편집만, 다른 쪽은 캘린더 조회와 초대 발송까지 하는 이유가 바로 하네스의 차이라는 예시가 인상적이다. 즉 사용자가 체감하는 능력은 모델 성능만이 아니라 맥락·권한·한도의 설계에서 나온다.</p><h3>실무 적용</h3><p>디자이너는 화면 시안만 그리지 말고 기본값, 권한 승인 대화상자, 선호 저장과 전달 방식, 작업 취소 시 동작, 승인이 필요한 행동의 목록을 엔지니어와 함께 명세해야 한다. 테스트도 캘린더 연결이 끊긴 경우, 선호가 바뀐 경우, 가능한 시간이 없는 경우처럼 현실적인 맥락과 권한으로 전체 과제를 돌려 보고, 사용자가 결과를 고치는 데 쓰는 노력을 기록하라고 권한다. 문제가 생기면 인터페이스, 하네스, 모델 중 어디가 원인인지 먼저 가려내는 습관도 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-agentic-software-factories/\">Nielsen Norman Group: The Role of UX in Agentic Software Factories</a> — 에이전트가 소프트웨어를 만드는 환경에서 UX 역할이 어떻게 달라지는지 다룬다.</li><li><a href=\"https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/\">Smashing Magazine: Making Immersive LLM Chat Experiences More Accessible</a> — AI 채팅 화면을 보조기술 사용자도 쓰게 만드는 구현 기법을 정리한다.</li></ul><h3>Wemeet의 관점</h3><p>AI 기능을 의뢰받는 현장에서 흔한 실수는 모델 이름만 정하고 나머지를 '개발 디테일'로 미루는 것이다. 하지만 사용자가 믿고 맡길 수 있는지는 어떤 행동에 승인을 묻고, 어디서 멈추는지 같은 하네스 설계에서 갈린다. Wemeet은 AI 화면을 기획할 때 UI 흐름과 함께 권한·한도 표를 첫 산출물로 만들 것을 제안한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/agent-harness/",
    "tags": [
      "AI UX",
      "Agent Harness",
      "Product Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-07-gemini-omni-1-2-flash",
    "category": "ai",
    "date": "2026-11-07",
    "title": "Gemini Omni 1.2 Flash, 영상 15초·가격 30% 인하로 출시",
    "rawTitle": "Gemini Omni 1.2 Flash: Fast and cost-effective with longer clips",
    "summary": "구글 딥마인드가 영상 생성 모델 Omni 1.2 Flash를 정식 출시했다. 클립 길이는 15초로 늘고 720p 초당 가격은 0.07달러다.",
    "bodyHtml": "<p>구글 딥마인드가 영상 생성 모델 Gemini Omni 1.2 Flash를 Gemini API와 Google Cloud에서 정식 출시했다. 네이티브 영상 생성 길이가 Omni 1.1의 10초에서 15초로 늘었고, 길이는 3초부터 15초까지 1초 단위로 지정할 수 있다. 속도와 비용 효율을 앞세운 'Flash' 라인이라는 점이 특징이다.</p><blockquote>\"We have dropped the price 30% from Gemini Omni 1.1 making it available at $0.07 per second for 720p video.\"<cite>Google DeepMind, Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>가격이 30% 내려 720p 기준 초당 0.07달러가 되면 15초 클립 한 편의 단가는 약 1.05달러다. 영상 생성이 실험에서 반복 가능한 제작 공정으로 넘어가는 지점이다. 구글은 360p 또는 720p로 초안을 빠르게 만들고 마음에 드는 결과만 1080p나 4K로 올리는 흐름을 제시한다. 이미지, 3초 이내의 모션 클립, 오디오 단서를 참조 입력으로 쓸 수 있고, 한 번 만든 클립을 배경이나 조명만 바꿔 대화형으로 이어서 수정하는 기능도 들어갔다. 결과물에는 눈에 띄지 않는 SynthID 워터마크가 붙는다.</p><p>제공 범위도 넓다. Google AI Studio, Cloud 콘솔과 API, Flow, Google Vids, Gemini 앱(AI Ultra 구독자 대상 순차 적용)에서 쓸 수 있다.</p><h3>실무 적용</h3><p>웹·마케팅 제작에서는 히어로 영상이나 제품 티저의 시안을 낮은 해상도로 여러 개 뽑아 방향을 정한 뒤 최종본만 고해상도로 올리는 워크플로가 현실적이다. 비용이 초 단위로 투명해졌으니 견적 단계에서 '영상 몇 초 × 시안 몇 회'로 예산을 계산할 수 있다. 다만 15초 한도 때문에 긴 영상은 여러 클립을 이어 붙이는 편집 설계가 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/products-and-platforms/products/workspace/omni-1-2-flash-google-vids/\">Google Blog: Generate longer AI videos with Omni 1.2 Flash in Google Vids at no cost</a> — Google Vids에서 계정당 월 3편의 15초 영상을 무료로 만들 수 있다.</li><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/turn-drawings-into-apps-gemini/\">Google Blog: Transform a quick drawing into a live app with Gemini</a> — 손그림을 올리면 Canvas에서 동작하는 앱 코드로 바꿔 준다.</li></ul><h3>Wemeet의 관점</h3><p>영상 생성 비용이 내려갈수록 병목은 생성 자체가 아니라 무엇을 만들지 정하는 기획과 브랜드 일관성 검수로 옮겨 간다. Wemeet은 AI 영상을 쓸 때도 콘셉트·톤·금지 표현을 먼저 문서로 고정하고, 사람의 최종 검수를 공정에 넣는 방식을 권한다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/",
    "tags": [
      "Gemini",
      "Video Generation",
      "Generative AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-06-accessible-immersive-llm-chat",
    "category": "design",
    "date": "2026-11-06",
    "title": "LLM 채팅 화면을 스크린 리더 사용자도 쓸 수 있게 만드는 법",
    "rawTitle": "Making Immersive LLM Chat Experiences More Accessible",
    "summary": "Smashing Magazine의 Eric Bailey가 전체 화면 LLM 채팅 UI를 보조기술 사용자에게 열어 주는 실무 기법을 정리했다.",
    "bodyHtml": "<p>Eric Bailey는 Claude, ChatGPT, Copilot, Gemini처럼 화면 전체를 차지하는 LLM 채팅 경험을 접근성 관점에서 다시 살핀다. 이런 화면도 웹 기술로 만든 일반적인 상호작용 UI이므로 WCAG의 틀을 그대로 적용할 수 있다는 것이 출발점이다. 사용자가 하는 일은 글을 입력해 보내고, 응답을 읽고 행동하는 것 두 가지뿐이며, 문제는 이 두 동작을 누구에게나 가능하게 만드느냐에 있다고 본다.</p><blockquote>\"Attempting to announce the message as it streams in may create a juddering and confusing experience that’s difficult for someone to parse.\"<cite>Eric Bailey, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>화면을 보는 사람은 응답이 나타나는 것을 바로 알지만, 포커스가 입력창에 머문 스크린 리더 사용자는 새 내용이 생겼다는 사실조차 알 수 없다. 글은 이를 라이브 리전 안내로 메운다. 메시지마다 aria-live를 붙이지 말고 DOM 끝에 전용 영역을 하나 두며, 스트리밍 중이 아니라 응답이 끝난 뒤 전체를 한 번에 알리라고 권한다. 처리 중이라는 신호도 시각 표시와 같은 문구로 알려야 하는데, 포함된 사용자 조사 기준으로 제출 5초 뒤부터 5초 간격으로 \"Loading\"류 안내를 반복하는 것이 적절하다고 한다.</p><p>탐색 구조도 구체적이다. 각 메시지를 article로 감싸고 \"You said:\"/\"{에이전트 이름} said:\"라는 화면에 보이지 않는 제목을 앞에 둔다. 시각적으로는 좌우 정렬로 구분되는 발화 주체를 소리로도 구분하게 하려는 장치다. 랜드마크는 nav·main·form·aside 정도에만 쓰고 메시지에는 쓰지 않는다. 메시지마다 랜드마크를 달면 목록이 오염돼 오히려 이동이 어려워지기 때문이다. 대화 목록은 복합 위젯으로 만들어 Tab 한 번에 지나가고 방향키로 항목을 고르게 하며, Home·End와 첫 글자 검색도 지원하라고 한다. 이 밖에 건너뛰기 링크, 윈도우 스크린 리더 사용자를 위한 Control+F6 영역 이동, 확대 시 레이아웃 점검도 다룬다. 최신 ariaNotify()는 아직 보조기술 환경의 업그레이드 지연을 고려해 기존 라이브 리전 방식을 당분간 유지하라는 입장이다.</p><h3>실무 적용</h3><p>채팅 UI를 만드는 팀이라면 디자인 시안 단계에서 \"응답이 끝났을 때, 처리 중일 때 무엇을 소리로 알릴 것인가\"를 화면 상태와 함께 명세에 넣어야 한다. 구현은 어렵지 않다. 숨김 제목과 article 구조는 마크업 몇 줄이고, 라이브 리전은 한 번 만들어 두면 전체 서비스에서 재사용된다. 사내 챗봇이나 고객 응대용 AI 화면을 납품한다면 키보드만으로 입력창에서 마지막 응답까지 오가는 흐름을 QA 항목에 포함해 보길 권한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dimensions-of-ai-chatbots/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The 5 Dimensions of Site-Specific AI Chatbots</a> — 사이트 전용 챗봇을 설계할 때 따져야 할 다섯 가지 속성</li><li><a href=\"https://smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Death Of The Button: Why The Best Interface Is No Interface</a> — 대화형 인터페이스로 옮겨 가는 흐름에서 화면 요소가 하는 역할을 다시 묻는 글</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 \"AI 화면일수록 접근성을 기본값으로 둬야 한다\"는 근거로 읽는다. 대화형 UI는 눈으로 보면 단순해 보여서 보조기술 사용자가 겪는 공백, 즉 응답이 왔는지조차 모르는 상황을 놓치기 쉽다. 새 AI 기능을 만들 때 시각 디자인과 함께 소리로 전달되는 상태 문구를 같은 비중으로 설계하는 것이 우리의 기준이다.</p><p>다만 글의 수치와 타이밍은 저자가 본 사용자 조사에 기댄 권고이므로, 실제 서비스에서는 우리 사용자에게 맞춰 검증하며 적용하겠다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/",
    "tags": [
      "Accessibility",
      "LLM Chat UX",
      "Screen Reader"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-06-nvidia-cosmos3-interactive-world-simulation",
    "category": "ai",
    "date": "2026-11-06",
    "title": "NVIDIA, 주행·로봇 월드 시뮬레이션용 Cosmos 3 모델 4종 공개",
    "rawTitle": "New NVIDIA Cosmos 3 Open Models for Interactive World Simulation",
    "summary": "NVIDIA가 Cosmos 3 Nano 기반의 오픈 가중치 체크포인트 4종을 내놓고 자율주행과 로봇용 상호작용 시뮬레이션을 지원한다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face 블로그를 통해 Cosmos 3 모델군에 오픈 가중치 체크포인트 네 개를 추가했다고 밝혔다. 모두 Cosmos 3 Nano를 후속 학습한 모델로 학습 가능한 파라미터는 160억 개이며, 라이선스는 OpenMDW 1.1로 상업적·비상업적 사용이 가능하다고 한다. 각각 주행 장면 생성, 스트리밍 주행 관측, 시뮬레이터 제어에서 영상 생성, 로봇 행동에서 영상 예측을 맡는다.</p><blockquote>\"Text guides appearance; physics and ground-truth state stay with the simulator.\"<cite>NVIDIA, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>Transfer-Auto는 날씨·조명·시간대를 바꿔 가며 최대 11개 카메라 시점의 영상을 만들고 LiDAR까지 함께 생성할 수 있는 오프라인 데이터 생성 모델이다. Sim-Auto는 이것을 인과적으로 증류해 몇 번의 디노이징만으로 카메라 영상과 LiDAR를 조각 단위로 이어서 만드는 스트리밍 변형이다. Sim-Transfer는 시뮬레이터의 깊이·분할·에지 제어값을 받아 정책이 쓸 RGB 관측으로 바꾸고, Sim-Bimanual은 행동이 낳을 영상을 예측한다.</p><p>눈여겨볼 대목은 역할 분담이다. 물리 계산과 정답 상태는 기존 시뮬레이터가 맡고, 생성 모델은 사람이 보고 정책이 소비할 외형만 채운다. 글도 이 모델들이 정책 학습과 평가를 얼마나 충실히 지원하는지 측정하고 한계를 파악하는 일이 남은 과제라고 스스로 밝힌다. NVIDIA 팀이 직접 쓴 소개글이므로 성능 주장은 독립 검증 전까지 참고로 보는 것이 맞다.</p><h3>실무 적용</h3><p>자율주행·로봇 쪽 개발팀이 아니더라도 구조는 참고할 만하다. 정확해야 하는 부분은 규칙 기반 엔진에 두고, 생성형 모델은 다양성과 외형에만 쓰는 방식은 다른 제품에도 옮길 수 있다. 자체 센서 구성이 있는 팀은 Transfer-Auto를 자신의 데이터로 후속 학습한 뒤 필요하면 스트리밍용으로 증류하는 경로가 문서로 제시돼 있어 실험 비용을 가늠하기 쉽다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/cosmos3-h-dreams\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: NVIDIA Cosmos3-H-Dreams: Bringing Clinical Surgery to Life Through Generative Simulation</a> — 같은 Cosmos 3 계열을 수술 장면의 상호작용 시뮬레이션에 적용한 사례</li><li><a href=\"https://huggingface.co/blog/nvidia/microduck-isaac-lab-sim-to-real\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Train in Simulation, Deploy on a Real Robot: Microduck with Isaac Lab 3.0</a> — 시뮬레이션에서 학습해 실제 로봇에 옮기는 흐름</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표를 \"생성 모델이 정답을 만드는 것이 아니라, 정답을 가진 시스템 옆에서 부족한 데이터를 채우는 도구로 자리 잡는다\"는 신호로 읽는다. 업무 서비스에 AI를 붙일 때도 계산과 검증은 기존 로직에 남기고 AI에는 변형과 확장을 맡기는 편이 안전하다.</p><p>다만 이 글은 모델을 만든 팀의 소개글이라 한계 검증은 이제 시작 단계다. 우리는 공개된 기술 보고서와 외부 평가가 나오는 것을 지켜보며 판단하겠다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/cosmos-interactive-world-simulation",
    "tags": [
      "NVIDIA Cosmos",
      "World Models",
      "Simulation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-05-digital-twins-synthetic-users-studies",
    "category": "design",
    "date": "2026-11-05",
    "title": "AI 시뮬레이션 사용자, 연구에서 얼마나 믿을 수 있나",
    "rawTitle": "Evaluating AI-Simulated Behavior: Insights from Three Studies on Digital Twins and Synthetic Users",
    "summary": "NN/g가 디지털 트윈과 합성 사용자 연구 세 건을 살펴 AI가 실제 응답자를 어디까지 대신할 수 있는지 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu는 AI 모델이 실제 사용자를 대신할 수 있는지 다룬 최근 연구 세 건을 비교했다. 개인 한 명을 흉내 내는 생성형 AI 모델인 디지털 트윈과, 더 넓은 사용자 집단을 흉내 내는 합성 사용자를 구분해서 본다. 설문 데이터로 미세조정한 트윈, 인터뷰 데이터를 쓴 트윈, 합성 사용자의 세 갈래다.</p><blockquote>\"Synthetic users are less impressive: they may capture trends in human behavior but not the magnitude of the effects or the variability in the human data.\"<cite>Raluca Budiu, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>첫 번째 연구는 1972년부터 약 6만 9천 명이 3,100개 넘는 질문에 답한 미국 종합사회조사(GSS)로 모델을 미세조정했다. 응답자가 건너뛴 문항이나 과거 설문에 없던 문항을 채우는 정확도는 78%였지만, 학습에 없던 완전히 새로운 질문에서는 67%로 떨어졌다. 아는 범위 안에서는 잘 메우지만 바깥으로 나가면 약해진다는 뜻이다.</p><p>글이 모은 결론은 분명하다. 인터뷰 데이터가 풍부한 트윈은 인구통계나 페르소나 설명만 준 합성 사용자보다 정확했고, 계층·인종·정치 성향에 따른 편향도 인터뷰를 많이 쓸수록 줄어드는 경향이 있었다. 가장 단순한 방식인 프롬프트에 인터뷰 데이터를 얹는 방법이 가장 좋은 결과를 냈다는 점도 눈에 띈다.</p><h3>실무 적용</h3><p>AI 사용자는 방향성을 빠르게 잡는 용도로는 쓸 만하지만, 효과의 크기와 응답의 다양성은 놓칠 수 있다. 그래서 가설을 좁히는 단계에서 쓰고 의사결정의 근거는 실제 사용자 조사로 확인하는 편이 안전하다. 페르소나 한 장짜리 프롬프트보다, 실제 인터뷰 기록을 맥락으로 넣을 때 품질이 올라간다는 점도 기억할 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation</a> — 합성 사용자가 같은 결론을 내면서도 변동성은 줄이는 사례</li><li><a href=\"https://www.nngroup.com/articles/ai-in-ux-survey-26/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings</a> — 실무자들이 AI 도입을 어떻게 체감하는지 조사한 결과</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 시뮬레이션을 조사를 대체하는 도구가 아니라 조사 설계를 앞당기는 도구로 쓴다. 인터뷰 질문 초안을 점검하거나 놓친 시나리오를 찾는 데는 유용하지만, 수치로 보고할 결론은 반드시 실제 응답자에게서 얻는다.</p><p>작은 프로젝트일수록 조사 예산이 빠듯해 합성 사용자의 유혹이 크다. 그럴수록 \"이 결과는 AI 추정이다\"라고 산출물에 표시하는 습관이 신뢰를 지킨다고 생각한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-simulations-studies/",
    "tags": [
      "Digital Twins",
      "Synthetic Users",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-05-cuga-same-model-different-harness",
    "category": "ai",
    "date": "2026-11-05",
    "title": "같은 모델, 다른 하네스: CUGA 실험이 보여준 30%와 81%",
    "rawTitle": "Same Model, Different Harness: CUGA, Hermes, and Deep Agents — When to Pick CUGA?",
    "summary": "IBM Research가 같은 모델로 에이전트 하네스만 바꿔 AppWorld 과제 성공률이 30%에서 81%까지 달라진다고 보고했다.",
    "bodyHtml": "<p>IBM Research 팀이 Hugging Face 블로그에 올린 글은 오픈 웨이트 모델 GLM-5.3-flash 하나를 고정하고 에이전트 하네스만 바꿔 비교했다. 하네스는 모델을 둘러싸고 도구 호출과 검증, 재시도를 맡는 실행 틀이다. 이메일·결제·파일 저장 같은 9개 앱과 457개 API를 다루는 AppWorld의 90개 과제로, IBM의 오픈소스 CUGA와 Hermes, Deep Agents를 시험했다.</p><blockquote>\"A prompt is an instruction, not enforcement.\"<cite>IBM Research, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>과제 통과율은 CUGA 81.1%(73/90), Hermes 46.7%(42/90), Deep Agents 30.0%(27/90)였다. 세 변형을 모두 통과해야 인정하는 시나리오 기준은 20개, 8개, 2개로 격차가 더 크다. 다만 CUGA가 AppWorld 전용 설정을 쓴 반면 다른 하네스는 그렇지 않았고, 단일 벤치마크의 90개 표본이라는 한계를 글쓴이들도 밝힌다. 작성 주체가 CUGA 팀이라는 점도 감안해 읽어야 한다.</p><p>핵심 주장은 규칙을 시스템 프롬프트가 아니라 하네스에 두라는 것이다. 프롬프트의 규칙은 모델이 잘못 읽거나 사용자가 설득해 풀 수 있지만, 도구 실행 전에 코드가 검사하는 가드는 모델의 판단과 무관하게 작동한다. 예시로 \"내가 갚을 돈 전부 내줘\"라는 요청에서 정책이 없는 에이전트는 추심 중인 거부된 청구까지 포함해 90달러를 냈고, 정책이 있는 쪽은 승인을 기다린 뒤 실제 기한이 된 10달러만 냈다.</p><h3>실무 적용</h3><p>에이전트를 고를 때 모델 순위표만 보지 말고 하네스를 같은 비중으로 평가해야 한다. 결제 승인이나 개인정보 반출 금지처럼 어기면 안 되는 규칙은 프롬프트 문장이 아니라 실행 단계의 승인과 차단으로 옮기는 것이 안전하다. 같은 조건에서 자사 업무로 재현 시험을 해 보는 과정도 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-research/altk-evolve-bc\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: ALTK-Evolve: How learned memory tops the τ²-bench leaderboard on customer service tasks without a frontier model</a> — 같은 IBM Research의 고객 서비스 에이전트 성능 개선 사례</li><li><a href=\"https://huggingface.co/blog/ibm-research/palette-deck-building\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Palette: teaching a small model to build decks in your design language</a> — 작은 모델을 특정 업무에 맞게 가르쳐 실무 산출물을 만드는 사례</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 \"AI 도입은 모델 선정 문제가 아니라 운영 구조 문제\"라는 근거로 읽는다. 고객사에 에이전트를 붙일 때 어떤 작업을 자동으로 두고 어떤 작업에 사람 승인을 거칠지부터 정해 두면, 모델이 바뀌어도 서비스의 안전선은 유지된다.</p><p>벤더가 쓴 벤치마크 글인 만큼 숫자는 참고만 하고, 승인·차단 구조를 먼저 설계하는 원칙만 가져가겠다.</p>",
    "source": "Hugging Face Blog (IBM Research)",
    "sourceUrl": "https://huggingface.co/blog/ibm-research/cuga-harness",
    "tags": [
      "AI Agents",
      "Agent Harness",
      "CUGA"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-04-modern-css-front-end-complexity",
    "category": "design",
    "date": "2026-11-04",
    "title": "모던 CSS가 오히려 프론트엔드를 복잡하게 만들 때",
    "rawTitle": "Modern CSS Might Make Your Front-End More Complex",
    "summary": "JS를 CSS로 바꿔 코드가 줄어도 시스템 전체는 더 복잡해질 수 있다는 Smashing Magazine의 경고.",
    "bodyHtml": "<p>Smashing Magazine에 실린 Gabriel Shoyombo의 글은 자바스크립트 50줄을 CSS 몇 줄로 바꾸고 흐뭇하게 PR을 합쳤는데, 일주일 뒤 카드가 사라지고 제목이 이상하게 커지는 상황에서 출발한다. 글쓴이는 모던 CSS가 나쁘다는 주장이 아니라, 한 파일의 코드가 줄어드는 지역적 단순함과 바꿔도 안전한지 이해해야 할 상호작용의 수, 즉 시스템 복잡도는 별개라는 점을 짚는다. 이를 공유 주택의 새 세입자에 비유해 네 가지 시나리오로 풀어낸다.</p><blockquote>\"A CSS feature can simplify a piece of code while making the wider application harder to reason about if you don't understand how it relates to existing code, be it CSS or JavaScript.\"<cite>Gabriel Shoyombo, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>글이 든 사례는 구체적이다. ResizeObserver를 컨테이너 쿼리로 바꿨는데 옛 JS가 다른 파일에 남아 있으면 같은 동작에 주인이 둘이 되고, 브레이크포인트를 바꾸는 순간 아무도 작성하지 않은 중간 상태가 생긴다. container-type: inline-size 한 줄은 마진 상쇄를 막고 float 배치를 바꾸며, 내용 폭에 의존하던 카드의 너비를 0px로 만들 수도 있다. :has()와 네이티브 중첩은 짧아 보여도 의외로 넓게 매칭되고 특이도가 높아진다.</p><p>성능도 단순하지 않다. 글쓴이가 행 5,000개짜리 목록으로 측정한 결과, body에 걸린 :has() 규칙 하나는 토글당 약 1.4ms로 괜찮았지만 두 규칙이 함께 있으면 5,001개 요소가 다시 계산되며 약 7ms가 들었다. 행을 20,000개로 늘리면 약 31ms로 거의 두 프레임에 달한다. 다만 측정은 Chrome 한 곳에서만 했다는 단서가 붙는다.</p><h3>실무 적용</h3><p>마이그레이션은 새 규칙을 추가하는 데서 끝나지 않고, 옛 옵저버·클래스·그 클래스를 언급한 선택자까지 지워야 끝난다. 역할 분담 기준은 단순하게 잡을 수 있다. 크기나 DOM 구조에서 나오는 표현은 CSS가, 요청 상태 같은 애플리케이션 상태는 JS가 맡는다.</p><p>container-type을 붙이기 전에는 폭이 어디서 오는지, 첫째·마지막 자식의 마진이 상쇄되고 있지 않은지, 실제 쓰이는 모든 레이아웃에서 테스트했는지를 확인한다. :has()는 자식 결합자(&gt;)로 범위를 좁히고, 중첩 목록은 :where()로 감싸 특이도를 낮추는 방법이 소개된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/09/stop-treating-css-container-queries-traditional-media-queries/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Stop Treating CSS Container Queries Like Traditional Media Queries</a> — 컨테이너 쿼리를 미디어 쿼리처럼 쓰면 생기는 함정</li><li><a href=\"https://www.smashingmagazine.com/2026/08/how-baseline-can-help-ship-less-javascript/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How Baseline Can Help You Ship Less JavaScript</a> — 브라우저 지원 기준을 근거로 JS를 줄이는 접근</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글이 디자인 시스템과 웹 제작을 함께 하는 팀에 특히 유효하다고 본다. 컴포넌트가 다양한 레이아웃에 들어가는 순간, 혼자 있을 때 멀쩡하던 CSS가 맥락에서 깨진다. \"코드가 줄었다\"를 성과로 삼기보다 \"바꾼 뒤에도 같은 상황을 재현할 수 있는가\"를 리뷰 기준으로 삼는 편이 낫다.</p><p>고객 사이트를 리뉴얼할 때도 최신 CSS 기능을 도입하기 전에 옛 스크립트의 소유권을 정리하는 체크리스트를 함께 제공하려 한다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/11/modern-css-might-make-your-front-end-more-complex/",
    "tags": [
      "Modern CSS",
      "Container Queries",
      "Front-end Architecture"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-04-statebench-long-context-state-tracking",
    "category": "ai",
    "date": "2026-11-04",
    "title": "긴 문서의 상태 변화를 LLM은 얼마나 따라가나, StateBench",
    "rawTitle": "StateBench: Testing how language models track state changes over long documents",
    "summary": "Ai2가 긴 입력에서 값이 바뀌는 과정을 모델이 추적하는지 난이도 4단계로 재는 벤치마크를 공개했다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 Hugging Face 블로그에 StateBench를 소개했다. 코드의 변수 재할당이나 소설 속 인물·물건의 위치 변화처럼, 긴 문서에서 개체의 상태가 바뀌어 가는 과정을 모델이 놓치지 않는지 보는 벤치마크다. 난이도는 값이 고정된 경우, 최신 값만 찾으면 되는 경우, x = x + 5처럼 이전 값에 의존하는 경우, 변수끼리 값을 주고받는 경우의 네 단계로 나뉜다.</p><blockquote>\"recurrent and hybrid models can generalize much farther than transformers when trained directly on these tasks.\"<cite>Ai2, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>결과를 요약하면 이렇다. Gemini 3.8 Flash, Claude Opus 5.5, GPT-6 Sol·Luna 네 가지 최신 모델은 쉬운 두 단계는 잘 풀었지만, 이전 값에 의존하거나 변수끼리 값을 주고받는 어려운 두 단계에서는 입력이 길어질수록 정확도가 급락했다. 가장 긴 가장 어려운 문제에서는 13% 이하까지 떨어졌다.</p><p>직접 학습시킨 2억 7,500만 파라미터 모델 실험에서는 최대 256번 할당으로 학습한 뒤 6만 4,000번 길이까지 시험했다. Gated DeltaNet과 하이브리드 구조는 앞의 세 단계를 거의 완벽히 일반화한 반면, 트랜스포머는 가장 어려운 단계를 끝내 배우지 못했다. 한편 사전학습된 공개 모델은 같은 구조라도 질문 형식(예: 스프레드시트 편집 형태)에 따라 성능이 크게 달라졌다.</p><h3>실무 적용</h3><p>긴 대화 기록이나 변경 이력, 주문 상태 같은 \"계속 바뀌는 값\"을 모델에 통째로 맡기는 설계는 위험하다는 신호다. 최종 상태는 코드나 DB로 계산하고, 모델에는 요약된 현재 상태를 전달하는 구조가 더 안전하다. 모델을 고를 때도 일반 긴 문맥 점수만이 아니라 내 업무가 요구하는 상태 추적 난이도를 직접 시험해 보는 편이 좋다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/sirluk/sliding-window-beats-linear-attention\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Sliding window beats linear attention, but only on short answers</a> — 긴 문맥 처리를 위한 어텐션 구조별 비교</li><li><a href=\"https://huggingface.co/blog/allenai/novelty-bench\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Can we trust LLMs to judge whether a research idea is novel?</a> — 같은 Ai2의 LLM 평가 신뢰도 연구</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 연구를 \"긴 문맥 지원\" 광고 문구를 읽는 새 기준으로 삼는다. 많이 넣을 수 있는 것과 변화를 정확히 따라가는 것은 다른 능력이다. 고객 서비스에 AI를 붙일 때는 모델에 맡길 일과 코드가 확정해야 할 일을 먼저 나눠 설계하겠다.</p><p>특히 예약·결제·재고처럼 상태가 어긋나면 곤란한 영역은 모델의 기억에 기대지 않는 것이 원칙이다.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/statebench",
    "tags": [
      "StateBench",
      "Long Context",
      "Gated DeltaNet"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-03-smashing-november-wallpapers-2026",
    "category": "design",
    "date": "2026-11-03",
    "title": "11월 월페이퍼 모음, 15년 넘게 이어진 월간 의식의 힘",
    "rawTitle": "A Spark Of Color In November’s Gray (2026 Wallpapers Edition)",
    "summary": "스매싱 매거진이 전 세계 디자이너의 작품으로 채운 2026년 11월 월페이퍼 모음을 공개했다.",
    "bodyHtml": "<p>Smashing Magazine의 Cosima Mielke가 11월 월페이퍼 모음을 내놓았다. 전 세계 창작자들이 만든 작품을 다양한 해상도로 무료 배포하는 월간 프로젝트로, 글에 따르면 15년 넘게 이어져 왔다. 이번 호에는 수염 기르기 한 달을 농담 삼은 작품, 리투아니아의 추모 풍습에서 따온 촛불 작품, 조지아 문자를 나무에 심은 작품, 영화 블레이드 러너의 대사를 빌린 작품 등이 실렸다.</p><blockquote>\"November can feel rather gray in many parts of the world, so what better way to brighten the month than with some colorful inspiration?\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>월페이퍼 자체보다 눈여겨볼 것은 운영 방식이다. 주제를 정해 주지 않고 작가에게 표현의 자유를 맡기며, 해상도별 파일과 달력 유무 버전을 함께 제공해 쓰는 사람의 수고를 줄인다. 이렇게 매달 같은 형식으로 참여의 문을 열어 두면, 작가는 부담 없이 작품을 내고 매체는 꾸준히 돌아올 이유를 얻는다.</p><h3>실무 적용</h3><p>브랜드 사이트나 뉴스레터에도 작은 반복 의례를 만들어 볼 만하다. 월별 배경화면, 이달의 일러스트, 고객 사례 한 컷처럼 부담이 적은 형식이면 충분하다. 외부 창작자 작품을 쓸 때는 작가 이름과 국가, 작품 의도를 함께 밝히고 사용 범위를 분명히 적는 것이 기본이다.</p><p>또 작품마다 여러 해상도를 준비하는 방식은 화면 크기가 제각각인 사용자를 배려하는 구체적인 사례라 반응형 자산 설계의 참고가 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/09/desktop-wallpaper-calendars-october-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Under Autumn's Spell (October 2026 Wallpapers Edition)</a> — 같은 월간 프로젝트의 10월 호</li><li><a href=\"https://smashingmagazine.com/2026/10/accordion-icons-which-work-best/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Accordion Icons: Which Work Best?</a> — 작은 인터페이스 선택도 연구로 검증할 수 있다는 같은 달의 실무 글</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 프로젝트를 콘텐츠 기획의 교과서로 본다. 거창한 캠페인보다 작아도 끊기지 않는 형식이 신뢰를 쌓는다. 업무용 디자인에서도 매달 반복할 수 있는 가벼운 틀을 먼저 정해 두는 편이 오래 간다.</p><p>고객에게도 한 번에 크게 보여 주는 이벤트보다 지속 가능한 주기를 먼저 설계해 보라고 권하고 싶다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/10/desktop-wallpaper-calendars-november-2026/",
    "tags": [
      "Wallpapers",
      "Design Community",
      "Content Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-03-nemotron-monsterhouse-voice-agent",
    "category": "ai",
    "date": "2026-11-03",
    "title": "엔비디아 Nemotron으로 만든 말하는 할로윈 집, 워크스테이션 한 대로",
    "rawTitle": "Building a Haunted House with NVIDIA Nemotron Open Models",
    "summary": "엔비디아 팀이 Nemotron 음성 에이전트로 트릭오어트릿 아이들과 대화하는 \"몬스터하우스\" 제작기를 공개했다.",
    "bodyHtml": "<p>엔비디아의 Rick Grandy와 Maryam Motamedi가 Hugging Face 블로그에 할로윈용 상호작용 프로젝션 MonsterHouse 제작기를 올렸다. 차고 문에 입을 달아, 찾아온 아이들의 말을 듣고 투덜거리는 늙은 해적선의 목소리로 대답하게 만든 작품이다. 방문객이 \"please\"나 \"thank you\"를 말하면 태도가 누그러지도록 설계했다.</p><blockquote>\"The house already had a mouth.\"<cite>NVIDIA, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>구성이 흥미롭다. 듣기는 Nemotron ASR, 생각은 작은 언어모델 Nemotron 3.5 Bolt E4B(LoRA 어댑터로 성격 부여), 말하기는 Magpie TTS Zeroshot, 입 움직임은 Audio2Face-3D, 방문객 인식은 Nemotron 3 Nano Omni와 YOLO·ByteTrack이 맡는다. 이 모두를 Nemotron Voice Agent가 엮어 RTX PRO 6000 Blackwell Max-Q 한 대와 RTX PRO 4000 Blackwell을 쓰는 단일 워크스테이션에서 돌린다.</p><p>음성 입출력, 대화, 캐릭터 연기를 클라우드 호출 없이 한 대 안에서 처리한 실례다. 글쓴이는 어려울 줄 알았던 대화 부분이 기본 제공 에이전트 덕분에 오히려 쉬웠고, 손이 많이 간 쪽은 캐릭터 리그와 애니메이션이었다고 말한다.</p><h3>실무 적용</h3><p>매장 키오스크나 전시 부스처럼 인터넷이 불안하거나 대화 내용을 밖으로 보내기 부담스러운 현장에서 참고할 만하다. 음성 에이전트는 모델 하나가 아니라 듣기·생각·말하기·표현의 조합이라, 각 단계를 교체 가능한 부품으로 나눠 두면 개선이 쉽다.</p><p>캐릭터 성격은 긴 지시문보다 가벼운 어댑터와 단계적 대화 흐름으로 잡는 방식도 눈여겨볼 점이다. 다만 어린이를 상대하는 서비스라면 응답 안전 장치와 로그 처리 방침을 먼저 정해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/llama-windows\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing Llama Windows: llama.cpp in your Windows tray</a> — 로컬 모델을 PC에서 바로 돌리게 해 주는 도구</li><li><a href=\"https://huggingface.co/blog/anylanguagemodel-1-0\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: AnyLanguageModel 1.0: One Year of Local Models on Apple Platforms</a> — 로컬·클라우드 모델을 같은 코드로 바꿔 쓰는 접근</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 기술 시연보다 체험 설계의 사례로 읽는다. 기술 구성보다 \"공손하게 말하면 마음을 연다\"는 규칙 하나가 경험을 기억에 남게 했다. AI 인터페이스도 성능 경쟁보다 대화에 어떤 규칙과 성격을 줄지가 차별점이 된다.</p><p>온라인 서비스에 챗봇을 붙이려는 고객에게도 모델 선택에 앞서 응답의 성격과 상호작용 규칙부터 정하자고 제안하고 싶다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-halloween",
    "tags": [
      "NVIDIA Nemotron",
      "Voice Agent",
      "On-device AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-02-research-findings-not-landing",
    "category": "design",
    "date": "2026-11-02",
    "title": "리서치 결과가 설득력을 잃는 이유와 리드아웃 설계법",
    "rawTitle": "Why Your Research Findings Aren't Landing",
    "summary": "NN/g는 리서치 리드아웃을 스토리 구조로 재설계해야 이해관계자가 행동으로 움직인다고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Rachel Krause가 3분짜리 영상으로 리서치 발표가 박수만 받고 끝나는 이유를 다뤘다. 핵심은 발견 사항을 나열하는 보고가 아니라, 청중이 다음에 무엇을 해야 하는지로 이어지는 이야기 구조로 리드아웃을 짜야 한다는 점이다.</p><blockquote>\"Great research means nothing if the story doesn't land.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>리서치의 가치는 인사이트의 정확성이 아니라 그것이 의사결정을 바꾸는지로 결정된다. 발표가 \"흥미롭네요\"로 끝나면 로드맵에는 아무 변화도 생기지 않는다. 그래서 산출물의 형식과 서사는 분석만큼 중요한 연구 설계 요소다.</p><h3>실무 적용</h3><p>발표 첫 장에 결론과 요청 사항을 먼저 두고, 근거는 사용자 장면·짧은 클립 중심으로 뒷받침해 보자. 발견 사항마다 담당자와 다음 액션을 붙이면 \"인정\"이 \"실행\"으로 바뀐다. 보고서 템플릿을 팀 표준으로 만들어 두면 매번 구조를 고민하는 비용도 줄어든다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/prevent-last-minute-design-requests-a-guide/\">NN/g: Prevent Last Minute Design Requests: A Guide</a> — 이해관계자가 작업을 이해하고 의도를 갖고 요청하도록 돕는 가이드</li><li><a href=\"https://www.nngroup.com/videos/storytelling-in-user-research\">NN/g: Storytelling in User Research</a> — 리서치 결과 전달에 이야기 기법을 쓰는 방법</li></ul><h3>Wemeet의 관점</h3><p>웹 제작 프로젝트에서도 사용자 테스트 결과가 \"참고 자료\"로 묻히는 일이 흔하다. Wemeet은 리서치 결과를 화면 단위 수정 요청과 우선순위로 번역해 전달해야 비로소 디자인 변경으로 이어진다고 본다. 발표 자료는 보고서가 아니라 의사결정 도구여야 한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/why-your-research-findings-arent-landing/",
    "tags": [
      "UX Research",
      "Stakeholders",
      "Storytelling"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-02-clover-35b-a3b-diffusion-llm",
    "category": "ai",
    "date": "2026-11-02",
    "title": "확산 방식 MoE 언어모델 Clover-35B-A3B 프리뷰 공개",
    "rawTitle": "Clover-35B-A3B-Preview: A New Way for Intelligence",
    "summary": "DiffuSpace가 활성 3B의 확산형 MoE 언어모델을 공개하며 속도와 코딩 벤치마크 성과를 내세웠다.",
    "bodyHtml": "<p>DiffuSpace가 총 350억·활성 30억 파라미터 구조의 확산(diffusion) 언어모델 Clover-35B-A3B-Preview를 공개했다. 자기회귀 방식 대비 빠른 생성 속도를 내세우며, 가중치는 Apache 라이선스로 공개하고 SGLang과 llama.cpp를 지원한다고 밝혔다.</p><blockquote>\"Clover-35B-A3B-Preview provides a clear answer: yes.\"<cite>DiffuSpace Core Team</cite></blockquote><h3>왜 중요한가</h3><p>개발팀 자체 발표 기준으로 SWE-bench Verified 73.6, GPQA Diamond 83.8을 기록했고, 단일 GB300에서 초당 680토큰, RTX 5070 Ti(INT4)에서 101.8토큰을 냈다고 한다. 확산 방식이 속도뿐 아니라 에이전트·코딩 작업에서도 경쟁력이 있음을 보이려는 시도다. 다만 수치는 내부 측정이라 독립 검증이 필요하다.</p><h3>실무 적용</h3><p>온디바이스나 로컬 환경에서 응답 지연이 중요한 코딩 보조·에이전트 워크플로에 후보로 검토할 수 있다. 도입 전에는 자사 작업 세트로 품질과 처리량을 직접 측정하고, 프리뷰 단계이므로 운영 서비스 적용은 신중해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/allenai/novelty-bench\">Hugging Face: Can we trust LLMs to judge whether a research idea is novel?</a> — LLM 평가자의 신뢰성이 프롬프트 문구에 따라 크게 흔들린다는 벤치마크</li><li><a href=\"https://huggingface.co/blog/ibm-granite/granite-switch-4-1-1\">Hugging Face: Granite Switch 4.1.1</a> — 기반 모델은 두고 일부 어댑터만 갱신하는 패치형 모델 업데이트</li></ul><h3>Wemeet의 관점</h3><p>새 모델 소식은 벤치마크 숫자보다 우리 업무에서 재현되는지가 중요하다. 같은 날 공개된 연구가 보여주듯 평가 자체도 흔들릴 수 있으므로, Wemeet은 서비스 도입 시 소규모 자체 테스트로 먼저 검증하는 방식을 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/Diffuspace/clover-35b-a3b-preview",
    "tags": [
      "Diffusion LLM",
      "MoE",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-01-experience-design-beyond-user",
    "category": "design",
    "date": "2026-11-01",
    "title": "UX에서 경험 디자인으로: 사용자 없는 시대의 디자인 범위",
    "rawTitle": "Experience Design: Dropping the \"User\" from \"User Experience\"",
    "summary": "NN/g의 Raluca Budiu는 AI 에이전트가 사람 대신 제품을 쓰는 시대에 UX가 경험 디자인으로 확장된다고 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu는 NN/g가 직함을 \"사용자 경험 전문가\"에서 \"경험 전문가\"로 바꾼 이유를 새롭게 해석했다. 이제 디자인 대상은 제품을 직접 쓰는 사람만이 아니라, 사람을 대신해 움직이는 AI 에이전트까지 포함한다는 것이다. 항공권 예약이나 구독 해지를 에이전트에게 맡기면 회사가 설계한 채널 바깥에서 에이전트가 제품의 첫 번째 사용자가 된다.</p><blockquote>\"The journey now spans not only multiple channels but also multiple actors.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 경험 디자인의 범위를 세 갈래로 나눈다. 사람이 직접 쓰는 제품, 사람을 대신해 에이전트가 쓰는 시스템, 그리고 사람과 에이전트가 한 여정에서 함께 만지는 시스템이다. 마지막 영역에서는 에이전트나 사람 중 하나만 관찰해서는 보이지 않는 문제가 생긴다. 예컨대 에이전트의 앱 내 브라우저에서 로그인하려는데 사용자의 비밀번호 관리자 확장이 없어 막히는 경우처럼, 문제는 둘 사이의 인계 지점에 있다.</p><p>그렇다고 사람이 뒤로 밀리는 것은 아니다. 필자는 성공의 최종 기준이 여전히 사람이 목표를 이뤘는지라고 못 박았다.</p><h3>실무 적용</h3><p>에이전트가 접근할 수 있는 제품이라면 화면 설계와 별개로 구조화된 데이터나 API 같은 에이전트용 표면을 점검해야 한다. 글은 에이전트가 언제 묻지 않고 행동할지, 무엇을 기억할지, 사람이 행동을 어떻게 확인하고 되돌릴지를 새로운 리서치 질문으로 든다.</p><p>방법론도 달라진다. 같은 과제를 반복 실행해 결과의 편차를 보고, 로그 추적을 살피고, 제어권이 사람과 에이전트 사이를 오가는 순간을 관찰하는 식의 보완이 필요하다. 합성 사용자 같은 AI 기반 방법은 엄격한 검증이 선행돼야 한다는 단서도 붙는다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-agentic-software-factories/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Role of UX in Agentic Software Factories</a> — AI 주도 개발 흐름에서 UX가 리서치와 평가 역할을 지켜야 한다는 같은 주 글</li><li><a href=\"https://www.nngroup.com/articles/ux-disciplines-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Disciplines Glossary</a> — UX 세부 분야의 용어를 정리한 참고 자료</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 용어 변경보다 점검 목록으로 읽는다. 우리 사이트나 서비스를 AI 에이전트가 대신 둘러보고 문의까지 넣는다면, 지금의 구조와 문구가 사람에게만 맞춰져 있지 않은지 물어야 한다.</p><p>작은 팀이라면 핵심 과업 하나를 골라 AI 비서에게 시켜 보고, 어디서 막히는지 기록하는 것으로 시작해 볼 만하다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-vs-experience-design/",
    "tags": [
      "Experience Design",
      "AI Agents",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-11-01-anylanguagemodel-1-0",
    "category": "ai",
    "date": "2026-11-01",
    "title": "AnyLanguageModel 1.0, 애플 앱에서 모델 교체가 한 줄로",
    "rawTitle": "AnyLanguageModel 1.0: One Year of Local Models on Apple Platforms",
    "summary": "Hugging Face가 Swift 앱에서 로컬·클라우드 모델을 같은 코드로 바꿔 쓰는 라이브러리의 1.0을 공개했다.",
    "bodyHtml": "<p>Hugging Face의 Mattt가 AnyLanguageModel 1.0 출시를 알렸다. 작년 11월 소개된 이 라이브러리는 애플 Foundation Models API와 호환되는 형태로, 앱이 쓰는 모델과 제공자를 바꿔 끼울 수 있게 해 준다. 이번에 swift-huggingface 1.0과 swift-xet 1.0도 함께 나왔고, 이 둘은 Hub의 모델을 Swift 앱으로 빠르게 내려받게 해 준다.</p><blockquote>\"A shared API makes it easier to choose the right model for each task.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>사용법은 import 문을 FoundationModels에서 AnyLanguageModel로 바꾸는 것이 출발점이다. 같은 세션 코드로 시스템 모델, llama.cpp·MLX·Core ML 기반 오픈 웨이트 모델, 그리고 OpenAI, Anthropic, Gemini, Ollama, Hugging Face Inference Providers 같은 호스팅 제공자를 모두 다룬다. 도구 호출과 구조화 생성은 모든 제공자에서 동작하고, 리눅스 서버에서도 같은 코드를 돌릴 수 있다.</p><p>글은 작은 모델이 쓸 만해진 점도 짚는다. Gemma 4 E2B(Q4_0 약 3.4GB)와 LFM2.5 2.6B(약 1.7GB)는 아이폰에 들어가고, Qwen3.8 27B의 MLX 4비트판(약 16GB)은 메모리 32GB 이상 맥에서 돌아간다고 소개했다.</p><h3>실무 적용</h3><p>앱에 AI 기능을 넣을 때 처음부터 한 업체에 묶이지 않는 구조를 만들 수 있다. 개인정보가 민감한 기능은 기기 안의 소형 모델로, 무거운 작업은 호스팅 모델로 나누고 코드는 그대로 두는 식이다. API 키를 문자열 대신 클로저로 받아 서버에서 단기 토큰을 발급받는 방식도 지원한다.</p><p>도입 전에는 대상 기기의 메모리와 모델 크기를 맞춰 보고, 사용자가 자기 키를 쓰게 할지 프록시를 둘지는 README의 안내를 따라 정하면 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/anydecisionmodel\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing AnySpeechRecognizer and AnyDecisionModel</a> — 같은 접근을 음성 인식과 의사결정 모델로 넓힌 후속 글</li><li><a href=\"https://huggingface.co/blog/huggingface/llama-windows\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing Llama Windows</a> — Windows 트레이에서 llama.cpp 로컬 모델을 쓰게 해 주는 도구 소개</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 1.0을 모델 성능 소식보다 교체 비용이 낮아졌다는 신호로 본다. 모델이 몇 달 단위로 바뀌는 시기에는 어떤 모델이 좋은가보다 쉽게 바꿀 수 있는 구조인가가 더 오래 남는 선택 기준이다.</p><p>앱이나 서비스에 AI를 붙이려는 고객에게도 모델 호출 부분을 한 겹으로 분리해 두라고 권하는 편이 현실적이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/anylanguagemodel-1-0",
    "tags": [
      "Hugging Face",
      "On-device AI",
      "Swift"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-31-ux-in-agentic-software-factories",
    "category": "design",
    "date": "2026-10-31",
    "title": "AI 소프트웨어 공장에서 UX가 맡아야 할 세 가지 역할",
    "rawTitle": "The Role of UX in Agentic Software Factories",
    "summary": "NN/g는 AI 네이티브 개발 방식이 UX를 AI용 맥락으로만 축소한다고 지적하며, 리서치와 평가까지 지킬 6가지 실천을 제안했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Tanner Kohler는 Anthropic이 2026년 8월 공개한 AI 네이티브 개발 수명주기(SDLC)를 분석했다. 이 방식은 아이디어를 intent.md로 쓰고, AI가 spec.md와 plan.md를 거쳐 코드를 만들며, 사람은 단계별 승인만 맡는다. NN/g는 Google·OpenAI의 비슷한 구상까지 포함해 이 모델들이 UX를 AI 생성을 안내하는 뒷단의 맥락 정도로만 다룬다고 본다.</p><blockquote>\"Context can encode only what we already know.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글의 핵심 주장은 UX에 세 역할이 있다는 것이다. 무엇을 만들 가치가 있는지 정하고 팀의 판단을 키우는 일, 만들어진 것을 평가하는 일, 그리고 AI에 맥락을 주는 일이다. 해당 플레이북은 세 번째만 다루고, 사용자 리서치는 언급조차 없다고 NN/g는 지적한다.</p><p>테스트 단계에서는 AI가 결과물을 팀이 만든 목업과 비교하므로 초기에 생긴 맹점이 그대로 통과한다. 유지보수 단계는 서버 오류 같은 기술 지표만 보기 때문에, 코드는 멀쩡한데 라벨이 헷갈려 기능이 외면받는 상황을 감지하지 못한다. 한편 NN/g는 AI 연구소가 이 전환으로 이익을 얻는 이해 충돌도 있다고 짚었다.</p><h3>실무 적용</h3><p>제안된 6가지 중 당장 쓸 만한 것은 이렇다. intent.md 양식에 해결책이 아니라 사용자가 하려는 일과 문제가 사실이라는 증거를 먼저 적게 하고, 내비게이션이나 정보 구조를 바꾸는 변경은 UX 전문가 검토를 거치도록 기준을 정한다. 과업 포기율, 전환율 하락, 문의 증가 같은 사용자 신호를 서버 오류와 같은 수준의 모니터링 경보로 올리는 것도 포함된다.</p><p>리서치 인사이트와 디자인 시스템을 AI가 읽을 수 있는 형식으로 정리해 두면, 에이전트가 요구를 쓰는 초기 단계부터 근거를 가져다 쓸 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-vs-experience-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX vs. Experience Design</a> — AI 에이전트가 사용자를 대신해 움직이는 시대에 UX 영역이 사람의 목표를 중심으로 어떻게 넓어지는지 다룬 같은 날 글</li><li><a href=\"https://www.nngroup.com/articles/ai-in-ux-survey-26/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings</a> — 실무자 설문으로 본 AI 도입의 속도와 우려</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 글을 AI로 만드는 속도가 빨라질수록 무엇을 만들지 검증하는 일의 비중이 커진다는 경고로 읽는다. 목업과 코드는 몇 분이면 나오지만, 그것이 실제 고객의 문제를 푸는지는 여전히 사람을 만나야 알 수 있다.</p><p>작은 팀에서는 거창한 파이프라인보다 요구서에 사용자 증거 한 줄을 요구하고, 출시 후 이탈 지표를 함께 보는 습관부터 들이는 것이 현실적이다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-agentic-software-factories/",
    "tags": [
      "UX",
      "AI Workflow",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-31-ibm-granite-speech-5",
    "category": "ai",
    "date": "2026-10-31",
    "title": "IBM Granite Speech 5.0, 더 정확하고 빠른 음성 인식 모델 3종",
    "rawTitle": "Granite Speech 5.0: Transcribe, Translate, and Attribute more Accurately and Faster",
    "summary": "IBM이 신규 2B 음성-언어 모델과 갱신된 모델 2종을 공개했다. 키워드 편향과 화자 구분이 강화됐다.",
    "bodyHtml": "<p>IBM Granite 팀이 Hugging Face 블로그에서 음성 모델 세 가지를 소개했다. 새로 나온 granite-speech-5.0-2b, 다국어로 확장된 470m 터보 CTC 모델, 화자와 시점 구분을 개선한 4.1-2b-plus다. 세 모델은 각각 고정밀 전사·번역, 엣지의 초고속 전사, 회의·통화 같은 다화자 녹음을 겨냥한다.</p><blockquote>\"Language ID prompting: Name the input language in the prompt to steer multilingual transcription.\"<cite>IBM Granite, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>5.0 2B는 파라미터 수가 4.1 2B와 같은데 소음과 잔향, 먼 마이크 환경에 더 강하고, 최대 2,000개의 키워드 목록으로 제품명·인명·약어에 전사를 맞출 수 있다. 영어, 프랑스어, 독일어, 스페인어, 포르투갈어, 일본어를 전사하고 영어와의 번역도 지원하며, 약 39만 시간의 공개 오디오로 학습됐다. 라이선스는 Apache 2.0이고 Transformers, vLLM, llama.cpp, mlx-audio를 지원한다.</p><p>다만 지원 언어에 한국어가 들어 있지 않다는 점은 국내 활용 전에 반드시 확인해야 한다.</p><h3>실무 적용</h3><p>회의록이나 상담 녹취를 자동화하는 서비스라면 키워드 목록 기능이 특히 쓸모 있다. 자사 제품명이나 업계 용어를 미리 넣어 오인식을 줄일 수 있기 때문이다. 상업 이용이 자유로운 라이선스라 자체 서버나 온디바이스로 돌려 음성 데이터를 외부 API에 보내지 않는 구성도 가능하다.</p><p>도입 전에는 실제 현장 녹음 몇 건으로 정확도와 처리 속도를 직접 재 보는 것이 순서다. 벤치마크 수치는 영어 중심이기 때문이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/nemotron-transcribe-granary\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: NVIDIA Nemotron 3.5 Transcribe and Granary v2</a> — 프롬프트로 조정하는 다국어 전사라는 같은 방향의 오픈 모델</li><li><a href=\"https://huggingface.co/blog/anydecisionmodel\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing AnySpeechRecognizer and AnyDecisionModel</a> — 음성 인식을 범용 LLM이 아닌 전용 소형 모델로 푸는 접근</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 인식이 이제 모델 한 개의 정확도 경쟁에서 용도별 구성 선택으로 넘어갔다고 본다. 빠른 엣지용, 정확한 서버용, 화자 구분용을 나눠 고를 수 있게 된 것이 이번 발표의 실질적 의미다.</p><p>한국어 서비스에서는 아직 선택지가 제한적이므로, 지원 언어와 라이선스부터 확인한 뒤 작은 파일럿으로 시작하길 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/ibm-granite/granite-speech-5",
    "tags": [
      "IBM Granite",
      "Speech Recognition",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-30-scroll-triggered-text-animations",
    "category": "design",
    "date": "2026-10-30",
    "title": "스크롤 텍스트 애니메이션이 사용자를 기다리게 만드는 이유",
    "rawTitle": "Scroll-Triggered Text Animations Delay Users",
    "summary": "NN/g 사용성 연구에서 스크롤하면 본문이 나타나는 효과가 사용자를 지연시켰고, 이를 피하는 3가지 가이드를 제시했다.",
    "bodyHtml": "<p>Nielsen Norman Group은 사용성 테스트에서 페이지를 내려가야 본문이 페이드·슬라이드로 나타나는 효과 때문에 참가자들이 정보를 읽기까지 기다리는 현상을 관찰했다. 이미지나 서버 지연이 아니라 순수한 시각 효과가 로딩 지연과 같은 불만을 만든 것이다. 한 참가자는 섹션마다 로드되는 느낌이 싫고 그냥 정보를 보고 싶다고 말했다.</p><blockquote>\"Task-focused users don't want to be wowed by a website — they want to get answers.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>사용자는 실제 시스템 지연과 연출용 지연을 구분하지 않고, 구분할 이유도 없다. 스크롤이라는 간접 트리거에 기대는 효과는 사용자가 통제할 수 없어 하나하나는 짧아도 쌓이면 체감 지연이 된다. 다만 NN/g는 모든 스크롤 애니메이션이 나쁜 것은 아니며, 눈에 띄지 않을 만큼 미묘한 효과는 연구에서 거의 언급되지 않았다고 밝혔다.</p><p>가이드는 세 가지다. 첫째 사이트의 목적과 주요 과업을 고려한다(의료·금융·B2B처럼 목표 지향적인 사이트는 불리하고, 미술관·쇼핑 같은 탐색형은 상대적으로 관대하다). 둘째 본문이 아니라 이미지 같은 보조 요소에 쓴다. 셋째 효과는 처음 내려갈 때 한 번만 재생한다.</p><h3>실무 적용</h3><p>랜딩 페이지에서 흔한 섹션별 fade-up 효과를 점검할 때, 본문 문단과 가격·연락처 같은 핵심 정보에는 효과를 빼는 것이 가장 안전하다. 다시 위로 올라갔을 때 같은 효과가 재생되지 않도록 한 번 실행 후 상태를 유지하는 것도 구현 비용이 거의 들지 않는 개선이다.</p><p>또한 모션 줄이기 설정을 켠 사용자에게는 효과를 끄는 처리를 기본으로 두면 접근성과 속도 인식을 함께 챙길 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/animation-purpose-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Role of Animation and Motion in UX</a> — 애니메이션이 정보 전달에 기여하는 목적과 한계를 정리한 글</li><li><a href=\"https://smashingmagazine.com/2026/10/embracing-playful-imperfection-css-random-function/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Embracing Playful Imperfection with the CSS random() Function</a> — CSS만으로 연출을 더하는 최근 사례, 효과를 쓸 때 절제가 필요한 이유를 반대로 보여준다</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 모션을 장식이 아니라 읽는 순서를 돕는 도구로 본다. 방문자가 문의처나 가격을 찾으러 온 사이트라면 먼저 읽을 수 있게 두는 것이 브랜드 인상에도 더 좋다.</p><p>그래서 Wemeet은 효과를 넣을 때 본문은 즉시 보이게 하고, 이미지와 배경에만 1회성 연출을 쓰는 원칙을 기본으로 삼는다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/scroll-animations/",
    "tags": [
      "Animation",
      "Web Usability",
      "Landing Page"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-30-mistral-large-4-open-weights",
    "category": "ai",
    "date": "2026-10-30",
    "title": "Mistral Large 4 공개: 1조 파라미터 오픈 웨이트, 보안·코딩 에이전트에 강점",
    "rawTitle": "Welcome Le Chonk: Mistral Large 4 on Hugging Face",
    "summary": "Mistral이 총 약 1T, 활성 49B 파라미터의 멀티모달 MoE 모델 Large 4를 공개하고 Hugging Face가 day-0 지원을 정리했다.",
    "bodyHtml": "<p>Hugging Face는 10월 29일 Mistral의 새 오픈 웨이트 모델 Mistral Large 4(별칭 Le Chonk)를 소개했다. 텍스트와 이미지를 입력받아 텍스트를 생성하는 다국어 MoE 모델로, 총 약 1T·활성 49B 파라미터에 100만 토큰 컨텍스트를 지원한다. FP8과 NVFP4 두 공식 버전이 있고, 라이선스는 서비스형 모델 제공에 제한을 둔 MIT 파생(Mistral Ecosystem Open-Weight License)이다.</p><blockquote>\"Mistral Large 4 is particularly strong for cybersecurity, coding agents, and multimodality.\"<cite>Hugging Face 블로그</cite></blockquote><h3>왜 중요한가</h3><p>Mistral이 내세운 수치는 코딩 에이전트 지표 DeepSWE v1.1 61.7%, Terminal-Bench 4 28.3%, Artificial Analysis 인텔리전스 지수 기준 오픈 웨이트 5위다. 보안 쪽에서는 실제 취약점 재현·패치 테스트 82%, Cybench 40문항 중 93%를 기록했다고 한다. 글은 닫힌 모델이 보안 업무를 공격으로 오인해 거부하는 경우가 있어, 사용 정책과 배포를 직접 통제할 수 있는 오픈 웨이트가 방어 업무에 유리하다고 주장한다.</p><p>구조 면에서는 72층 디코더에 128개 전문가 중 토큰당 4개와 공유 전문가 1개를 쓰고, 어텐션은 MLA와 희소 어텐션 인덱서를 결합했다. 모든 수치는 제조사와 Hugging Face가 제시한 것이므로 독립 평가로 교차 확인하는 것이 좋다.</p><h3>실무 적용</h3><p>모델이 매우 커서 중소 팀이 직접 호스팅하기는 현실적이지 않다. transformers, vLLM, llama.cpp를 day-0로 지원하고 Inference Endpoints와 Inference Providers로 배포할 수 있으므로, 먼저 호스팅 API로 자사 코드와 로그를 대상으로 성능을 시험해 보는 방식이 적합하다.</p><p>추론 강도는 low·medium·high 중 고를 수 있지만 추론을 끌 수는 없고 기본값이 high라, 지연과 비용을 함께 측정해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/anydecisionmodel\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing AnySpeechRecognizer and AnyDecisionModel</a> — 모든 일을 LLM에 맡기지 않고 음성 인식·결정 전용 소형 모델을 쓰는 반대 방향의 접근</li><li><a href=\"https://huggingface.co/blog/huggingface/train-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: A curriculum for post-training agents</a> — 에이전트 후학습 과정을 정리한 글, 검증 가능한 보상을 쓰는 방식이 이번 모델의 보안 과제와 맞닿아 있다</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표를 순위보다 선택지가 넓어졌다는 신호로 읽는다. 대형 오픈 웨이트가 늘면 민감한 코드를 외부에 보내기 어려운 조직도 자체 통제 아래 AI를 쓸 길이 생긴다.</p><p>다만 중소 비즈니스에는 가장 큰 모델이 정답이 아니다. 업무에 필요한 정확도를 가장 싼 구성으로 내는 모델을 직접 비교해 고르는 것이 먼저다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/mistral-large4",
    "tags": [
      "Mistral",
      "Open Weights",
      "MoE"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-29-researchops-study-guide",
    "category": "design",
    "date": "2026-10-29",
    "title": "리서치옵스 입문: 사용자 리서치를 규모 있게 굴리는 6가지 축",
    "rawTitle": "ResearchOps: Study Guide",
    "summary": "NN/g가 참여자·거버넌스·지식·도구·역량·옹호의 6개 영역으로 리서치옵스를 정리한 학습 가이드를 소개한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kate Kaplan과 Maria Rosala가 정리한 「ResearchOps: Study Guide」는 리서치옵스를 처음 접하는 팀이 어디서부터 읽어야 할지 알려주는 추천 읽기 순서 모음이다. 개요, 리서치 방법, 참여자 관리, 거버넌스, 지식 관리, 도구, 사내 확산 순으로 NN/g의 기존 글과 영상을 엮었다. 2022년에 처음 나왔고 2024년에 갱신된 상시 참고 자료다.</p><blockquote>\"ResearchOps refers to the orchestration and optimization of people, processes, and craft in order to amplify the value and impact of research at scale.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>가이드는 리서치옵스를 참여자, 거버넌스, 지식, 도구, 역량, 옹호의 여섯 영역으로 나눈다. 참여자 모집·일정·사례비, 동의와 개인정보 규칙, 인사이트 축적과 공유, 일관된 도구, 타 직군의 리서치 역량 교육, 리서치 가치의 사내 홍보가 각각 해당한다. 리서치가 늘수록 방법이 아니라 운영이 병목이 된다는 문제의식이 깔려 있다.</p><p>이 가이드는 새로운 발표가 아니라 기존 자료를 읽는 순서로 재구성한 것이라는 점도 알아둘 만하다. 새 소식을 좇기보다 팀이 이미 가진 문제에 맞춰 필요한 영역부터 골라 읽는 용도로 쓰는 편이 효율적이다.</p><h3>실무 적용</h3><p>리서치 전담 인력이 없는 작은 팀도 여섯 영역을 체크리스트로 쓸 수 있다. 인터뷰 대상자 후보 목록, 동의서 양식, 결과를 한곳에 모으는 문서 폴더만 정리해도 같은 사람에게 반복해 묻거나 이미 나온 결론을 다시 조사하는 낭비가 줄어든다.</p><p>웹사이트 제작 프로젝트라면 고객 인터뷰와 사용성 확인을 매번 새로 짜지 말고, 질문 템플릿과 결과 정리 형식을 고정해 두는 것이 첫걸음이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/research-ops-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: ResearchOps 101</a> — 리서치옵스의 정의와 구성 요소를 짧게 정리한 입문 글</li><li><a href=\"https://www.nngroup.com/articles/research-repositories/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Research Repositories for Tracking UX Research and Growing ResearchOps</a> — 흩어진 리서치 결과를 한곳에 모아 중복 조사를 줄이는 방법</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 리서치옵스를 대기업의 전유물로 보지 않는다. 규모가 작을수록 한 번 한 조사를 잃어버리는 비용이 더 크기 때문이다.</p><p>그래서 Wemeet은 프로젝트마다 고객 인터뷰 질문, 확인한 가정, 결론을 한 장짜리 기록으로 남기는 습관을 가장 먼저 만들 것을 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/research-ops-study-guide/",
    "tags": [
      "ResearchOps",
      "UX Research",
      "Study Guide"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-29-nemotron-transcribe-granary-v2",
    "category": "ai",
    "date": "2026-10-29",
    "title": "NVIDIA Nemotron 3.5 Transcribe: 받아쓰기·화자 구분·번역을 한 모델로",
    "rawTitle": "NVIDIA Nemotron 3.5 Transcribe and Granary v2: Intelligent Multilingual Transcription You Can Prompt and Adapt",
    "summary": "NVIDIA가 40개 언어 전사와 화자 구분, 번역, 오디오 Q&A를 하나로 묶은 오픈 가중치 모델과 Granary v2 데이터를 공개했다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face 블로그에서 Nemotron 3.5 Transcribe와 데이터 파이프라인 Granary v2를 함께 소개했다. 총 300억 파라미터 중 토큰당 약 40억만 활성화되는 Mamba-Transformer 혼합 전문가 구조로, 녹음 한 건당 최대 1시간, 화자 최대 8명까지 다룬다고 밝혔다.</p><blockquote>\"One open model for multilingual transcription, speaker attribution, translation, and audio Q&A, with top leaderboard results.\"<cite>NVIDIA (Hugging Face 블로그)</cite></blockquote><h3>왜 중요한가</h3><p>전사는 40개 언어, 번역은 영어와 오가는 31개 언어, 화자 구분은 13개 언어를 지원하고 오디오 Q&A는 영어만 된다. NVIDIA가 제시한 수치로는 HF Open ASR 영어 단어 오류율 5.33%로 오픈 가중치 1위, 다국어 화자 구분 평가에서 오류율 18.26%로 1위다. 학습 데이터 Granary v2는 48개 언어, 총 463,062시간 규모다. 모두 제조사 공개 수치라 독립 검증 결과를 함께 봐야 한다.</p><p>실제 활용성을 보여주는 사례로 인도 의료 음성 벤치마크 미세조정이 소개됐다. 전체 테스트 오류율이 30.8%에서 11.8%로 떨어졌고, 학습에는 GB300 한 장으로 약 14 GPU시간이 들었다고 한다. 범용 모델을 현장 용어에 맞게 다듬는 비용이 낮아지고 있다는 뜻이다.</p><h3>실무 적용</h3><p>회의록, 상담 녹취, 인터뷰 기록처럼 여러 사람이 말하는 오디오를 텍스트로 바꾸는 기능이 필요한 서비스라면 후보로 검토할 만하다. 다만 한국어가 40개 언어에 포함되는지, 업무 용어에서 실제 오류율이 얼마인지는 자체 샘플로 먼저 측정해야 한다.</p><p>모델이 크기 때문에 직접 호스팅하기보다 공개된 호스팅 엔드포인트나 vLLM 배포를 쓰는 선택지부터 비교하는 편이 현실적이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-granite/granite-switch-4-1\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(IBM Granite): Granite Switch 4.1: Chat, Decisions, and Speech from One Endpoint</a> — 대화·의사결정·음성을 하나의 엔드포인트로 묶는 또 다른 접근</li><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm3\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(Liquid AI): Build specialized multimodal models with LFM3</a> — 오디오를 포함한 소형 온디바이스 모델 계열</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 AI의 경쟁 축이 단순 받아쓰기 정확도에서 누가 말했는지, 무엇을 의미하는지까지 한 번에 처리하는 쪽으로 옮겨간다고 본다. 상담·예약이 많은 중소 비즈니스에는 이런 통합 기능이 업무 기록 자동화의 출발점이 된다.</p><p>도입 전에는 모델 순위보다 우리 현장의 녹음 품질과 용어로 뽑은 샘플 몇십 건의 결과를 먼저 보는 것이 안전하다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-transcribe-granary",
    "tags": [
      "Speech Recognition",
      "Open Weights",
      "NVIDIA"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-28-complex-application-design-guidelines",
    "category": "design",
    "date": "2026-10-28",
    "title": "복잡한 앱 디자인을 위한 8가지 가이드라인",
    "rawTitle": "8 Design Guidelines for Complex Applications",
    "summary": "NN/g가 전문가용 복잡 애플리케이션에 공통으로 적용되는 8가지 디자인 원칙과 단계적 노출 등 구체적 사례를 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kate Kaplan이 2020년에 쓴 「8 Design Guidelines for Complex Applications」는 분석 도구, 대시보드, 전문 소프트웨어처럼 숙련 사용자가 비선형 업무를 수행하는 앱에 공통으로 통하는 여덟 가지 원칙을 제시한다. 워크플로가 달라도 학습, 효율, 기억 부담, 정보 밀도라는 과제는 비슷하다는 관점이다.</p><blockquote>\"Staged disclosure, where options are shown to the user only when they are relevant to the task at hand or the item in focus, is one way to reduce clutter.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>여덟 원칙은 시행착오로 배우게 하기, 더 효율적인 방법 알려주기, 유연한 경로 제공, 행동과 사고 과정 기록, 도구 간 전환 지원, 기능을 줄이지 않고 어수선함 줄이기, 주·보조 정보 간 이동 쉽게 하기, 중요한 정보를 눈에 띄게 하기로 요약된다. 사용자는 튜토리얼보다 곧바로 써 보려 하고, 대부분은 만족스러운 수준에서 멈춘 채 비효율적인 방식을 수년간 반복한다는 관찰이 바탕이다.</p><p>특히 중요한 정보를 돋보이게 하려면 강조를 더하는 것만이 답이 아니라 불필요한 요소를 걷어내는 것이 더 효과적일 수 있다는 지적이 눈에 띈다. 기능을 숨기지 않으면서도 화면의 밀도를 낮추는 균형이 복잡한 제품 설계의 핵심 과제라는 뜻이다.</p><h3>실무 적용</h3><p>관리자 페이지나 대시보드를 설계할 때 모든 옵션을 처음부터 펼치지 말고, 선택한 항목과 관련된 고급 설정만 단계적으로 보여주는 구조를 기본값으로 삼을 수 있다. 차트 위에 마우스를 올리면 정확한 수치가 툴팁으로 뜨게 하는 것처럼, 화면을 벗어나지 않고 보조 정보를 확인하게 하는 장치도 비용이 낮다.</p><p>도구 간 전환 부담을 줄이는 것도 실무 포인트다. 엑셀 내보내기나 이미지 복사처럼 보고서 작성에 쓰이는 출구를 미리 마련해 두면, 사용자가 화면 캡처와 데이터 재가공에 쓰는 시간을 아낄 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dashboards-preattentive/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Dashboards: Making Charts and Graphs Easier to Understand</a> — 전주의적 속성을 활용해 대시보드에서 중요한 정보를 먼저 눈에 띄게 하는 방법</li><li><a href=\"https://www.nngroup.com/articles/listbox-dropdown/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Listboxes vs. Dropdown Lists</a> — 복잡한 폼에서 선택 컴포넌트를 고를 때 따져볼 기준</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 복잡한 제품일수록 기능을 더하는 일보다 무엇을 언제 보여줄지 정하는 일이 디자인의 본체라고 본다. 중소 비즈니스의 관리자 화면이나 예약·견적 도구도 규모는 작지만 같은 문제를 안고 있다.</p><p>그래서 Wemeet은 핵심 작업 하나를 먼저 고르고, 나머지 옵션은 단계적 노출로 접어 두는 방식으로 화면을 설계하길 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/complex-application-design/",
    "tags": [
      "Complex Applications",
      "Progressive Disclosure",
      "UX Guidelines"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-28-liquid-ai-lfm3-edge-models",
    "category": "ai",
    "date": "2026-10-28",
    "title": "Liquid AI LFM3: 하나의 백본으로 만든 6종의 온디바이스 모델",
    "rawTitle": "Build specialized multimodal models with LFM3",
    "summary": "Liquid AI가 텍스트·비전·오디오·옴니·의사결정 모델 6종을 2B급 단일 백본으로 묶은 LFM3를 공개했다.",
    "bodyHtml": "<p>Liquid AI가 Hugging Face 블로그를 통해 차세대 파운데이션 모델 LFM3를 소개했다. 텍스트, 비전, 오디오, 옴니, 의사결정 모델 여섯 종이 모두 LFM3-1.7B-Base라는 하나의 백본에서 갈라져 나오며, 전부 2B 파라미터 안팎이라 단일 GPU에서 미세조정하고 기기 위에서 돌릴 수 있다는 점을 내세운다.</p><blockquote>\"LFM3 is our new generation of Liquid Foundation Models (LFMs), built to be the starting point for specialized intelligence.\"<cite>Liquid AI (Hugging Face 블로그)</cite></blockquote><h3>왜 중요한가</h3><p>회사 설명에 따르면 LFM3-1.7B는 파라미터가 35% 적은데도 LFM2.5-2.6B를 앞서고, 4비트 양자화 시 약 1GB에 들어가며 컨텍스트 창은 256K 토큰이다. 합성곱 13층, 슬라이딩 윈도 어텐션 5층, 전역 어텐션 6층을 섞은 구조로, 8K 토큰 컨텍스트에서 LFM2-1.2B보다 약 25% 빠르다고 밝혔다. 모두 제조사가 직접 공개한 수치이므로 독립 검증 결과는 따로 확인해야 한다.</p><p>흐름 자체도 의미가 있다. 거대한 범용 모델 하나를 클라우드에서 부르는 대신, 입력 형태에 맞는 작은 모델을 골라 자기 데이터로 다듬어 사용자 기기에서 실행하는 쪽으로 선택지가 넓어지고 있다.</p><h3>실무 적용</h3><p>개인정보가 민감하거나 네트워크가 불안정한 환경, 응답 지연이 중요한 서비스라면 온디바이스 모델이 현실적인 후보가 된다. 다만 모델 크기가 작을수록 범용 지식은 얇아지므로, 업무 용어와 데이터에 맞춘 미세조정과 평가 세트를 먼저 준비해야 효과를 본다.</p><p>웹 서비스 관점에서는 브라우저나 앱 안에서 음성·이미지 입력을 처리하는 기능을 서버 호출 없이 붙이는 시나리오를 검토해 볼 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-granite/granite-switch-4-1\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(IBM Granite): Granite Switch 4.1: Chat, Decisions, and Speech from One Endpoint</a> — 대화·의사결정·음성을 하나의 엔드포인트로 묶는 또 다른 접근</li><li><a href=\"https://huggingface.co/blog/huggingface/llama-windows\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그: Introducing Llama Windows: llama.cpp in your Windows tray</a> — 로컬 PC에서 모델을 상시 실행하는 환경을 다룬 사례</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표를 모델 크기 경쟁에서 용도별 전문화로 무게추가 옮겨가는 신호로 읽는다. 중소 비즈니스에는 가장 똑똑한 모델보다 비용이 예측 가능하고 데이터가 밖으로 나가지 않는 모델이 더 맞는 경우가 많다.</p><p>AI 기능을 기획할 때 어떤 모델을 쓸지보다 어디에서 실행하고 무엇으로 평가할지를 먼저 정하는 편이 실패 비용을 줄인다.</p>",
    "source": "Hugging Face Blog (Liquid AI)",
    "sourceUrl": "https://huggingface.co/blog/LiquidAI/lfm3",
    "tags": [
      "On-device AI",
      "Multimodal",
      "Liquid AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-27-journey-mapping-101-basics",
    "category": "design",
    "date": "2026-10-27",
    "title": "저니 맵 기초: 사용자 여정을 한 장으로 그리는 법",
    "rawTitle": "Journey Mapping 101",
    "summary": "NN/g가 정리한 저니 맵의 정의와 5가지 핵심 요소, 경험 맵·서비스 블루프린트와의 차이를 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group이 2018년에 쓰고 2026년 7월 재검토한 입문 글 「Journey Mapping 101」은 저니 맵이 무엇인지, 무엇으로 구성되는지, 비슷한 기법과 어떻게 다른지를 한 번에 정리한다. 사용자 행동 목록에서 시작해 생각과 감정을 덧붙이고, 이를 하나의 서사와 시각물로 압축하는 흐름이 핵심이다.</p><blockquote>\"A journey map is a visualization of the process that a person goes through in order to accomplish a goal.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 저니 맵의 공통 요소를 액터, 시나리오와 기대, 여정 단계, 행동·사고방식·감정, 기회의 다섯 가지로 나눈다. 특히 한 장의 맵에는 하나의 관점만 담으라는 원칙이 눈에 띈다. 학생과 교수진의 여정이 다르다면 맵도 두 장이어야 한다는 식이다.</p><p>또 경험 맵은 특정 제품과 무관한 일반적 인간 경험을 다루고, 저니 맵은 특정 사용자·제품·시나리오에 묶이며, 서비스 블루프린트는 그 위에 기업 내부의 지원 프로세스를 얹는 확장판으로 구분한다. 용어 싸움보다 맵 안의 내용에 합의하는 것이 더 중요하다는 조언도 실무적이다.</p><h3>실무 적용</h3><p>맵을 그리기 전에 누구의 어떤 시나리오인지부터 한 문장으로 못 박아야 한다. 마인드셋 칸은 추측이 아니라 리서치에서 나온 사용자 발언으로 채우고, 마지막 기회 칸에는 개선 아이디어뿐 아니라 담당자와 측정 지표까지 적어야 맵이 문서로 끝나지 않는다.</p><p>웹사이트 리뉴얼이라면 방문부터 문의까지의 단계를 먼저 나누고, 각 단계에서 사용자가 던지는 질문을 콘텐츠 설계의 출발점으로 삼을 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-maps-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Maps: Glossary</a> — 저니 맵, 경험 맵, 서비스 블루프린트 등 UX 맵 용어를 한곳에 정리한 용어집</li><li><a href=\"https://www.nngroup.com/articles/ux-disciplines-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Disciplines: Glossary</a> — 맵을 누가 소유하고 활용하는지 가늠할 수 있는 UX 직무·분야 용어집</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 저니 맵의 가치가 예쁜 시각물이 아니라 팀이 같은 이야기를 보게 만드는 데 있다고 본다. 중소 비즈니스 웹 프로젝트에서는 거창한 워크숍 대신 핵심 시나리오 하나를 골라 단계별 질문과 감정 곡선만 그려도 구조 설계의 품질이 눈에 띄게 달라진다.</p><p>그래서 Wemeet은 기획 초기에 한 장짜리 여정 맵을 먼저 합의하고, 그 위에 페이지 구조를 올리는 순서를 권한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/journey-mapping-101/",
    "tags": [
      "Journey Mapping",
      "UX Research",
      "Service Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-27-ai2-litpivot-literature-pivot",
    "category": "ai",
    "date": "2026-10-27",
    "title": "Ai2 LitPivot: 논문을 읽다 생긴 연구 방향 전환을 돕는 AI",
    "rawTitle": "LitPivot: Developing research ideas through dynamic contextualization within the literature landscape",
    "summary": "Ai2와 펜실베이니아대가 연구 아이디어를 문헌 근거와 함께 다듬는 LitPivot을 공개했고, 17명 대상 실험에서 근거 충실도가 높게 평가됐다.",
    "bodyHtml": "<p>Ai2(Allen Institute for AI)가 펜실베이니아대 연구진과 함께 LitPivot을 소개했다. 연구자가 쓴 초안을 문제·기여·평가 계획의 세 측면으로 나누고, 선택한 측면에 맞는 논문을 묶어 보여주면서 근거 인용이 달린 비평과 수정안을 제안하는 시스템이다. 논문은 UIST 2026에서 발표될 예정이다.</p><blockquote>\"We call this process a literature-initiated pivot: a change in research direction prompted by reading prior work.\"<cite>Ai2 블로그 (Hugging Face)</cite></blockquote><h3>왜 중요한가</h3><p>연구진은 컴퓨터과학 프로젝트 네 건의 회의록에서 문헌 때문에 방향이 바뀐 사례를 21번 찾았다. 이미 누군가 했다는 사실을 알고 차별화하거나, 기존 연구에 맞춰 올라타는 두 유형이다. 기존 도구는 아이디어를 쓰는 일과 문헌에 견주는 일이 분리돼 있었다.</p><p>17명을 대상으로 한 실험에서 LitPivot으로 다듬은 아이디어는 텍스트 에디터와 AI 질의 도구 조합보다 문헌 근거가 탄탄하다는 평가를 전문가 두 명에게서 받았다. 참가자도 새로움과 유용성, 문헌 이해도가 올랐다고 답했다. 다만 표본이 작은 실험실 연구라는 점은 감안해야 한다.</p><h3>실무 적용</h3><p>이 설계의 핵심은 AI가 답을 대신 쓰는 것이 아니라, 어떤 논문으로 평가할지를 사람이 고르고 수정안을 수락·편집·거부하게 한 점이다. 기획서나 제안서, 시장조사 문서를 AI와 다듬을 때도 근거 자료의 선택권을 사용자에게 남기는 구조가 신뢰도를 높인다.</p><p>한 부분을 고치면 다른 부분이 낡아졌다고 표시해 주는 기능도 눈여겨볼 만하다. 긴 문서 작업형 AI 도구가 갖춰야 할 일관성 점검 패턴으로 응용할 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/kumo-relational\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(NVIDIA): NVIDIA Kumo Relational Outperforms Supervised Machine Learning on Relational Data, No Training Required</a> — 관계형 데이터 예측을 위한 사전학습 파운데이션 모델로, 별도 학습 없이 쓰는 방향을 제시</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 사례에서 AI 도구의 경쟁력이 모델 성능보다 작업 흐름 설계에 있다고 읽는다. 근거를 보여주고, 사람이 통제권을 쥐고, 변경의 파급을 알려주는 구조는 연구뿐 아니라 마케팅 기획과 웹 콘텐츠 제작에도 그대로 옮겨 쓸 수 있다.</p><p>AI를 도입할 때 무엇을 자동화할지보다 어디에서 사람이 판단하게 둘지를 먼저 정하는 편이 결과물의 품질을 지켜준다.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/litpivot",
    "tags": [
      "Research AI",
      "Human-in-the-loop",
      "Ai2"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-26-ux-disciplines-glossary",
    "category": "design",
    "date": "2026-10-26",
    "title": "UX 직무 28가지, 이름만 다르고 하는 일은 겹친다",
    "rawTitle": "UX Disciplines: Glossary",
    "summary": "NN/g가 UX 디자인·UI·서비스 디자인·DesignOps 등 28개 직무를 정의했다. 직함이 134종이나 쓰이는 혼란을 정리한 용어집이다.",
    "bodyHtml": "<p>NN/g의 Raluca Budiu가 UX 분야의 28개 직무를 정리한 용어집을 내놓았다. UX 디자인, UI 디자인, 비주얼 디자인, 인터랙션 디자인, 서비스 디자인, UX 리서치, DesignOps 등이 포함된다. 배경에는 직함이 표준화되지 않았다는 문제가 있다. 설문 응답자들이 쓴 UX 관련 직함만 134종이었다고 한다.</p><blockquote>\"UX design is the design practice within the UX field: designing products and services so that they are usable, useful, and appropriate for users' needs and context.\"<cite>NN/g, UX Disciplines: Glossary</cite></blockquote><h3>왜 중요한가</h3><p>직무 이름이 제각각이면 채용 공고, 역할 분담, 견적 범위에서 계속 오해가 생긴다. \"UX 디자이너\"를 뽑는다면서 실제로는 UI 제작이나 리서치까지 기대하는 일이 흔하다. 공통 정의가 있으면 누가 무엇에 책임지는지 말로 합의하기 쉬워진다.</p><h3>실무 적용</h3><p>프로젝트를 시작할 때 이 용어집을 기준으로 필요한 직무를 체크리스트처럼 나눠 보자. 팀에 없는 직무는 외부 협업이나 범위 제외로 명시하면 된다. 제안서와 계약서의 역할 표기도 같은 용어로 통일하면 이후 범위 분쟁을 줄일 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-in-ux-survey-26/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings</a> — UX 실무자 521명의 AI 활용과 직군별 불안을 조사한 설문이다.</li><li><a href=\"https://www.nngroup.com/articles/ux-maps-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Maps: Glossary</a> — 공감 지도, 여정 지도 등 UX 맵의 종류를 정리한 용어집이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 용어집의 가치가 정답 정의보다 대화의 기준선에 있다고 본다. 고객이 요청한 \"디자인\"이 화면 제작인지 사용자 조사인지부터 맞춰야 일정과 결과물이 어긋나지 않는다. 우리는 킥오프에서 직무와 산출물을 이런 공통 언어로 먼저 확인한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-disciplines-glossary/",
    "tags": [
      "UX Disciplines",
      "Glossary",
      "Roles"
    ]
  },
  {
    "id": "2026-10-26-simready-central-assets",
    "category": "ai",
    "date": "2026-10-26",
    "title": "엔비디아, 로봇 시뮬레이션용 3D 에셋 2천 개를 무료 공개",
    "rawTitle": "Announcing SimReady Central: An Open Library of Simulation-Ready 3D Assets for Robotics and AI Factories",
    "summary": "NVIDIA가 Hugging Face에 OpenUSD 기반 시뮬레이션용 3D 에셋 2,000여 개를 제한 없이 무료로 올렸다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face와 함께 로봇과 AI 팩토리 개발용 시뮬레이션 레디 3D 에셋 라이브러리 SimReady Central을 공개했다. 에셋은 2,000개 이상이며 OpenUSD 형식이다. 접근 제한 없이 무료로 쓸 수 있다. 로봇 팔, 그리퍼, 창고 설비, 랙, 냉각 인프라 등이 들어 있고 Comau, FANUC, Franka Robotics, Universal Robots, Vertiv 같은 업체가 참여했다.</p><blockquote>\"SimReady assets are 3D models that come prepared with the properties required for simulation workflows, reducing that manual work.\"<cite>NVIDIA, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>시뮬레이션에서 쓰려면 3D 모델에 충돌 형상, 질량, 마찰, 관절 구조, 의미 라벨이 붙어 있어야 한다. 지금까지는 이 준비 작업을 팀마다 손으로 반복했다. 표준 형식으로 미리 만든 에셋이 공개되면 로봇 학습의 진입 장벽과 중복 작업이 함께 줄어든다.</p><h3>실무 적용</h3><p>로봇이나 디지털 트윈 프로젝트를 한다면 에셋 제작보다 시뮬레이션 시나리오 설계에 시간을 쓸 수 있다. 웹에서 3D 제품 시각화를 다루는 팀도 OpenUSD 에셋의 구조를 참고할 만하다. 다만 라이선스와 제조사별 사용 조건은 도입 전에 직접 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/microduck-isaac-lab-sim-to-real\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Train in Simulation, Deploy on a Real Robot: Microduck with Isaac Lab 3.0</a> — 오픈소스 이족 로봇을 시뮬레이션에서 학습해 실제 하드웨어에 배포하는 흐름을 소개한다.</li><li><a href=\"https://huggingface.co/blog/nvidia/nemotron-retriever-world-class-agentic-retrieval\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: NVIDIA Nemotron 3.5 Embed, Rerank, and Parse</a> — 에이전트용 검색 모델 세트를 함께 공개한 같은 시기의 발표다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 공개를 AI 경쟁이 모델에서 데이터와 자산 표준으로 넓어지는 신호로 읽는다. 좋은 모델이 있어도 재료가 규격에 맞지 않으면 쓰기 어렵다. 우리도 콘텐츠와 에셋을 재사용 가능한 규격으로 정리해 두는 일이 AI 시대의 기본 체력이라고 생각한다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/simready-central-assets-robotics-ai-factories",
    "tags": [
      "SimReady",
      "OpenUSD",
      "Robotics"
    ]
  },
  {
    "id": "2026-10-25-ai-in-ux-survey",
    "category": "design",
    "date": "2026-10-25",
    "title": "UX 실무자 521명이 말하는 AI: 빨라졌지만 찜찜하다",
    "rawTitle": "AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings",
    "summary": "NN/g 설문에서 UX 실무자 99%가 생성형 AI를 쓰고 업무는 빨라졌지만, 서술형 의견의 69%는 부정적이었다.",
    "bodyHtml": "<p>NN/g의 Maria Rosala와 Rachel Banawa가 UX 실무자 521명(디자이너 246명, 리서처 145명 등)을 조사한 결과를 공개했다. 99%가 생성형 AI 도구에 접근할 수 있고, 66%는 에이전트형 도구를 하나 이상 쓴다. 스타트업은 85%, 비영리 조직은 36%로 조직 유형별 격차가 컸다.</p><blockquote>\"The biggest change is the constant push from management to use it more and more. I have to actively push against them on things I know AI doesn't do well yet.\"<cite>NN/g 설문 응답자</cite></blockquote><h3>왜 중요한가</h3><p>모든 업무에서 시간이 절약됐고 특히 코드 작성(73%)과 데스크 리서치(69%)에서 활용이 높았다. 그런데 만족도 평균은 5점 만점에 3.57로 미지근하고, 서술형 의견의 69%는 부정적이었다. 걸림돌로는 결과물 품질(54%)과 보안·개인정보(50%)가 꼽혔다. 일자리 안정성 인식도 직군별로 갈려 PM은 3.81, 리서처는 2.94였다.</p><h3>실무 적용</h3><p>속도가 붙었다고 품질 검증 단계를 줄이면 안 된다. AI가 잘하는 작업(초안, 자료 정리, 코드 스니펫)과 아직 못하는 작업을 팀 안에서 명시하고, 경영진이 도입을 밀어붙일 때 근거를 댈 수 있도록 사용 사례별 시간 절감과 오류율을 기록해 두자. 리서처처럼 불안이 큰 직군에는 AI 활용 범위를 투명하게 합의하는 과정이 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Synthetic Users vs. Human Respondents</a> — 합성 사용자 응답이 실제 응답자와 얼마나 같고 다른지 비교한 연구다.</li><li><a href=\"https://www.nngroup.com/articles/ux-disciplines-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Disciplines Glossary</a> — UX 디자인부터 리서치 운영까지 24개 직군의 정의를 정리한 용어집이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 설문에서 \"빨라졌는데 찜찜하다\"는 간극이 핵심이라고 본다. 속도는 도구가 주지만 판단과 책임은 여전히 사람의 몫이라서다. 우리는 AI로 초안을 빠르게 만들되, 사용자 맥락 확인과 최종 품질 책임은 사람이 지는 방식으로 제작 흐름을 짠다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-in-ux-survey-26/",
    "tags": [
      "AI in UX",
      "Survey",
      "Design Practice"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-25-olmoearth-v1-3",
    "category": "ai",
    "date": "2026-10-25",
    "title": "지구 전체를 10m 해상도로: OlmoEarth v1.3 공개",
    "rawTitle": "OlmoEarth v1.3: State-of-the-art embeddings for the whole planet",
    "summary": "Ai2가 전 지구 10m 픽셀 임베딩과 모델·데이터·코드를 모두 공개했고, 학습 비용은 약 2,720달러였다.",
    "bodyHtml": "<p>Allen AI(Ai2)가 위성 데이터 기반 파운데이션 모델 OlmoEarth의 v1.3을 공개했다. 지구 전체의 10m 픽셀마다 128차원(또는 64차원) 임베딩을 만들고, 연 단위로 미리 계산한 임베딩을 함께 내놓았다. 브라우저에서 결과를 살펴보는 Embeddings Explorer도 새로 나왔다.</p><blockquote>\"Everything behind them is fully open: the model weights, the pretraining data, and the pretraining code.\"<cite>Hugging Face 블로그 (Ai2)</cite></blockquote><h3>왜 중요한가</h3><p>128차원 모델은 6개 대륙에 걸친 27개 평가 중 20개에서 1위이고, 절반 크기인 64차원 모델도 18개에서 앞선다. 학습에는 v1.2 대비 53%의 연산만 들었고, 추정 사전학습 비용은 H100 임대 기준 약 2,720달러다. 대형 연구소만 하던 지구 관측 모델을 작은 팀도 다룰 수 있는 규모로 끌어내린 셈이다.</p><h3>실무 적용</h3><p>임베딩이 미리 계산돼 있어 작물 분류나 토지 변화 탐지 같은 서비스를 만들 때 위성 원본을 직접 처리하지 않아도 된다. 지도형 서비스를 기획한다면 임베딩 위에 가벼운 분류기만 얹는 구조를 먼저 시험해 볼 만하다. 다만 라이선스가 OlmoEarth Artifact License이므로 상업 이용 조건은 확인하고 쓰자.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/microduck-isaac-lab-sim-to-real\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(NVIDIA): Microduck with Isaac Lab 3.0</a> — 4,096개 병렬 GPU 환경에서 걷기 정책을 학습해 실제 로봇에 옮기는 과정을 다룬다.</li><li><a href=\"https://huggingface.co/blog/nvidia/scaling-indic-pretraining\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face 블로그(NVIDIA): Scaling Indic Pretraining</a> — 2.8조 토큰 규모의 인도어 사전학습과 오픈 데이터 생성 파이프라인을 소개한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 소식의 포인트를 모델 성능보다 \"공개 범위\"에서 찾는다. 가중치, 데이터, 코드가 모두 열리면 작은 팀도 재현하고 응용할 수 있다. 우리도 AI 기능을 기획할 때 처음부터 새로 만들기보다 공개된 임베딩 위에 서비스 가치를 쌓는 접근을 우선 검토한다.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/olmoearth-v1-3",
    "tags": [
      "OlmoEarth",
      "Geospatial AI",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-24-accordion-icons-caret",
    "category": "design",
    "date": "2026-10-24",
    "title": "아코디언 아이콘, 결국 캐럿(▼)이 답이다",
    "rawTitle": "Accordion Icons: Which Work Best?",
    "summary": "스매싱 매거진이 NN/g 연구를 근거로 아코디언에는 아래를 향한 캐럿이 가장 효과적이라고 정리했다.",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 아코디언 메뉴에 어떤 아이콘을 붙여야 하는지 정리했다. NN/g가 아이콘 없음, 화살표, 캐럿, 플러스/마이너스 네 가지를 비교한 연구를 바탕으로, 사용자가 '펼쳐진다'는 신호를 가장 잘 읽는 쪽은 아래를 향한 캐럿이라고 결론 짓는다.</p><blockquote>\"If it's a link, the easiest and most effective way is to simply underline it — without any arrow, caret, or other icon.\"<cite>Smashing Magazine (Vitaly Friedman)</cite></blockquote><h3>왜 중요한가</h3><p>아이콘은 장식이 아니라 '이 요소가 무엇을 하는지'를 알리는 어포던스다. 캐럿은 아이콘 자체를 눌러보는 비율이 높아 동작을 가장 잘 전달했고, 화살표나 플러스/마이너스는 다른 곳에서도 쓰여서 의미가 겹쳐 오해를 낳을 수 있다. 링크라면 밑줄이면 충분하다는 지적도 같은 맥락이다.</p><h3>실무 적용</h3><p>아코디언은 기본값을 아래 방향 캐럿으로 두고, 펼칠 때 회전시키는 것으로 상태를 보여주자. 텍스트는 페이지로 이동하고 아이콘만 메뉴를 여는 분리형 버튼은 피하고, 카테고리를 누르면 메뉴가 열리되 카테고리 페이지 링크는 메뉴 안에 두는 구조가 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/accordion-icons/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Accordion Icons</a> — 네 가지 아이콘을 비교한 원 연구로, 어떤 아이콘이 탭을 유도하는지 다룬다.</li><li><a href=\"https://www.nngroup.com/articles/animation-purpose-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Animation Purpose in UX</a> — 캐럿 회전 같은 전환 모션이 상태 변화를 알려주는 역할을 설명한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이런 작은 컴포넌트의 규칙이 곧 서비스의 신뢰감이라고 본다. 디자인 시스템에 '아코디언 = 아래 캐럿 + 회전'을 한 줄 규칙으로 못 박아 두면 화면마다 아이콘이 달라지는 일이 사라지고, 리뷰에서 취향 논쟁에 쓰는 시간도 줄어든다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/10/accordion-icons-which-work-best/",
    "tags": [
      "Accordion",
      "Icons",
      "UX Patterns"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-24-altk-evolve-tau2",
    "category": "ai",
    "date": "2026-10-24",
    "title": "파인튜닝 없이 에이전트를 키운다: ALTK-Evolve",
    "rawTitle": "ALTK-Evolve: How learned memory tops the τ²-bench leaderboard on customer service tasks without a frontier model",
    "summary": "IBM Research가 시도 기록에서 지침을 뽑아 프롬프트에 붙이는 방식으로 τ²-bench 리테일 1위를 기록했다.",
    "bodyHtml": "<p>IBM Research가 고객 서비스 에이전트 벤치마크 τ²-bench에서 '학습된 메모리' 방식인 ALTK-Evolve로 좋은 성적을 냈다고 밝혔다. 학습 과제를 풀어본 기록에서 행동 지침을 자동으로 추출해 시스템 프롬프트에 덧붙이는 구조라, 모델을 파인튜닝하지도 사람이 주석을 달지도 않는다.</p><blockquote>\"Learning guidelines around the model works across different base models.\"<cite>IBM Research</cite></blockquote><h3>왜 중요한가</h3><p>발표에 따르면 리테일에서 Pass^4 67.5%로 리더보드 1위였고, 파인튜닝된 RAFT-30B-A3B보다 6.1포인트 높았다. 항공 도메인에서는 GPT-5.5 기준 82.0%로 1위였다. 대가도 있다. 지침 때문에 입력 토큰이 리테일 65%, 항공 32% 늘지만 대화 턴은 약 0.3~0.4회 줄어 지연은 오히려 낮아진다고 한다.</p><h3>실무 적용</h3><p>에이전트 품질이 흔들릴 때 곧바로 파인튜닝을 떠올리기 전에, 실패·성공 로그에서 지침을 정리해 프롬프트로 환류하는 루프를 먼저 만들어볼 만하다. 모델을 바꿔도 지침 자산은 그대로 가져갈 수 있어 교체 비용이 낮다. 다만 토큰 증가분은 비용과 캐싱 전략에 반영해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/train-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Training Agents</a> — 에이전트를 후처리 학습으로 개선하는 커리큘럼을 정리해, 이번 '모델 밖 학습'과 대비해 볼 수 있다.</li><li><a href=\"https://huggingface.co/blog/ibm-research/altk-evolve-hmm\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">IBM Research: ALTK-Evolve (HMM)</a> — 같은 팀의 앞선 에이전트 메모리 연구다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 클라이언트 서비스에 AI 에이전트를 붙일 때 '모델 선택'보다 '운영 지식의 축적'이 차이를 만든다고 본다. 지침을 문서처럼 읽고 고칠 수 있는 형태로 쌓으면 품질 개선 과정이 투명해지고, 고객사에도 무엇이 왜 바뀌었는지 설명하기 쉬워진다.</p>",
    "source": "Hugging Face Blog (IBM Research)",
    "sourceUrl": "https://huggingface.co/blog/ibm-research/altk-evolve-bc",
    "tags": [
      "AI Agents",
      "Agent Memory",
      "Benchmark"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-23-five-design-principles-stripe",
    "category": "design",
    "date": "2026-10-23",
    "title": "Stripe 사이트로 보는 시각 디자인 원칙 5가지",
    "rawTitle": "5 Design Principles in Context: Stripe",
    "summary": "NN/g가 스케일·위계·균형·대비·게슈탈트 5원칙을 Stripe 웹사이트 실물로 4분 안에 설명했다.",
    "bodyHtml": "<p>NN/g의 Rachel Krause가 4분짜리 영상에서 시각 디자인의 다섯 가지 기본 원칙(스케일, 시각적 위계, 균형, 대비, 게슈탈트)을 Stripe 웹사이트에 대입해 보여준다. 교과서 속 개념을 실제 상용 페이지 위에서 확인시키는 방식이다.</p><blockquote>\"Every design has 5 key visual design principles.\"<cite>NN/g (Rachel Krause)</cite></blockquote><h3>왜 중요한가</h3><p>시각 원칙은 '감각'으로 취급되기 쉽지만, 사실은 사용성을 올리는 점검 가능한 기준이다. 이름을 붙여 두면 \"왠지 어색하다\"는 피드백이 \"위계가 두 곳에서 경쟁한다\"처럼 구체적인 수정 지시로 바뀐다.</p><h3>실무 적용</h3><p>시안 리뷰 때 다섯 원칙을 체크리스트로 쓰자. 가장 먼저 보여야 할 요소가 스케일과 대비로 실제 1순위가 되는지, 그룹핑이 게슈탈트 근접성으로 읽히는지 순서대로 확인하면 된다. 레퍼런스 사이트를 볼 때도 \"예쁘다\"에서 멈추지 말고 어떤 원칙이 작동하는지 한 줄로 적어 두면 내 작업에 옮기기 쉽다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dashboards-preattentive/\">NN/g: Dashboards: Making Charts and Graphs Easier to Understand</a> — 대시보드에서 전주의적 시각 속성으로 읽기 쉬움을 높이는 방법</li><li><a href=\"https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/\">Smashing Magazine: The Death Of The Button</a> — 인터페이스 요소를 덜어낼수록 위계가 선명해진다는 관점</li></ul><h3>Wemeet의 관점</h3><p>AI로 시안을 빠르게 뽑을 수 있게 될수록, 무엇이 좋은지 설명하는 언어가 디자이너의 경쟁력이 된다. 5원칙처럼 짧은 공통 어휘를 팀과 고객이 함께 쓰면 수정 라운드가 눈에 띄게 줄어든다. 우리는 시안 전달 때 원칙별 의도를 한 줄씩 덧붙이는 방식을 권한다.</p>",
    "source": "NN/g",
    "sourceUrl": "https://www.nngroup.com/videos/5-design-principles-in-context-stripe/",
    "tags": [
      "Visual Design",
      "Design Principles",
      "Web Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-23-llm-memory-belief-revision",
    "category": "ai",
    "date": "2026-10-23",
    "title": "긴 컨텍스트로도 안 되는 것: LLM의 믿음 수정",
    "rawTitle": "The Missing Piece in LLM Memory: Why Long Context and Retrieval Aren't Enough for Belief Revision",
    "summary": "과거를 기억하는 것과 새 증거로 고쳐 쓰는 것은 다르다. 덧셈식 메모리는 덮어쓰기 대신 값을 섞는다.",
    "bodyHtml": "<p>Hugging Face 블로그의 Rahul Vimalkanth와 Tanish Chudiwal은 LLM 메모리 논의에서 흔히 섞이는 두 동작, 즉 과거 정보에 '접근 유지'하는 일과 그 의미를 '수정'하는 일을 구분한다. 새 관측이 기존 상태에 무엇을 하는지를 뜻하는 '업데이트 의미론'을 비교 기준으로 제안한다.</p><blockquote>\"Retaining access to the past is not necessarily the same operation as revising it.\"<cite>Hugging Face Blog (Vimalkanth, Chudiwal)</cite></blockquote><h3>왜 중요한가</h3><p>글은 선형 어텐션 같은 덧셈식 연관 메모리를 분석한다. 키가 서로 직교하거나 안정적인 측정이 반복될 때는 단순 누적도 잘 동작하지만, 같은 키에 모순되는 값이 들어오면 교체가 아니라 옛 값과 새 값이 섞인 결과가 나온다. 컨텍스트 창을 늘리거나 검색을 붙여도 '무엇이 최신 사실인가'가 자동으로 정리되지는 않는다는 뜻이다.</p><h3>실무 적용</h3><p>에이전트나 챗봇에 장기 기억을 붙일 때 저장·검색 품질만 보지 말고, 정보가 바뀌었을 때의 처리 규칙을 따로 설계해야 한다. 가격·정책·고객 상태처럼 바뀌는 사실에는 타임스탬프와 '대체' 규칙을 두고, 변경 시나리오를 테스트 케이스로 넣어 두면 좋다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-granite/granite-switch-4-1\">Hugging Face (IBM Granite): Granite Switch 4.1: Chat, Decisions, and Speech from One Endpoint</a> — 채팅·판단·음성을 한 엔드포인트에서 묶는 8B·30B 모델</li><li><a href=\"https://huggingface.co/blog/huggingface/train-agents\">Hugging Face: A curriculum for post-training agents</a> — 에이전트 후속 학습을 단계별로 정리한 글</li></ul><h3>Wemeet의 관점</h3><p>많은 팀이 \"컨텍스트가 길어졌으니 기억 문제는 끝났다\"고 판단하지만, 고객 응대처럼 사실이 계속 바뀌는 업무에서는 오래된 정보가 조용히 섞이는 쪽이 더 위험하다. 기억 기능을 도입하기 전에 '무엇을 언제 덮어쓸 것인가'부터 정의하는 것이 우리가 권하는 순서다.</p>",
    "source": "Hugging Face (Boltwave)",
    "sourceUrl": "https://huggingface.co/blog/boltwave/llm-memory-belief-revision",
    "tags": [
      "LLM Memory",
      "Long Context",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-22-ux-maps-glossary",
    "category": "design",
    "date": "2026-10-22",
    "title": "이름이 비슷한 UX 맵 28종, 한 장으로 정리하기",
    "rawTitle": "UX Maps: Glossary",
    "summary": "NN/g가 28가지 UX 맵의 차이와 쓰임을 용어집으로 정리했다. 맵의 이름보다 목적을 먼저 정하라는 신호다.",
    "bodyHtml": "<p>NN/g의 Huei-Hsin Wang과 Hayat Sheikh는 UX 프로젝트에서 쓰이는 맵 28종을 한 용어집에 모았다. 저니 맵, 경험 맵, 서비스 블루프린트처럼 겉모습이 비슷하고 이름도 겹치는 기법들이 각각 무엇을 보여주고 언제 쓰이는지를 구분해 준다.</p><blockquote>\"In UX, a map is a visual representation of an experience, process, or system that helps teams build a shared understanding.\"<cite>NN/g (Huei-Hsin Wang, Hayat Sheikh)</cite></blockquote><h3>왜 중요한가</h3><p>팀마다 \"저니 맵\"이라고 부르는 산출물이 서로 다른 경우가 흔하다. 어떤 팀은 사용자 한 명의 시간 흐름을, 다른 팀은 내부 프로세스 전체를 같은 이름으로 그린다. 정의가 어긋나면 워크숍에서 시간을 쓰고도 결과물이 의사결정에 닿지 않는다. 용어집의 핵심 가치는 새 기법이 아니라 공통 어휘다.</p><h3>실무 적용</h3><p>맵을 그리기 전에 \"이 맵으로 누가 어떤 결정을 내릴 것인가\"를 한 줄로 적어 보자. 사용자의 감정과 사고를 다룬다면 공감 맵, 시간에 따른 접점이라면 저니 맵, 내부 지원 체계까지 봐야 한다면 서비스 블루프린트처럼 목적에서 기법이 정해진다. 28종을 모두 익힐 필요는 없고 팀이 쓰는 서너 가지의 경계만 문서로 합의해 두면 충분하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/journey-mapping-101/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Journey Mapping 101</a> — 저니 맵을 목표 달성 과정의 시각화로 정의하는 입문 글</li><li><a href=\"https://www.nngroup.com/articles/empathy-mapping/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Empathy Mapping</a> — 사용자가 말하고 생각하고 느끼는 것을 한 장에 담는 방법</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 맵을 산출물이 아니라 대화 도구로 본다. 예쁜 한 장을 납품하는 것보다, 클라이언트와 같은 용어로 같은 화면을 보며 우선순위를 정하는 시간이 프로젝트 속도를 좌우한다. 그래서 킥오프 때 어떤 맵을 쓸지와 그 정의를 먼저 맞춘다.</p>",
    "source": "NN/g",
    "sourceUrl": "https://www.nngroup.com/articles/ux-maps-glossary/",
    "tags": [
      "UX Research",
      "Journey Mapping",
      "Design Process"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-22-nemotron-3-5-retrieval",
    "category": "ai",
    "date": "2026-10-22",
    "title": "NVIDIA Nemotron 3.5, 에이전트용 검색 모델 5종 공개",
    "rawTitle": "NVIDIA Nemotron 3.5 Embed, Rerank, and Parse: Advancing Agents with World-Class Retrieval Models",
    "summary": "NVIDIA가 임베딩·리랭크·문서 파싱 모델 5종을 공개했다. 재순위화만으로 에이전트 토큰 비용이 13~14% 줄었다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face에서 Nemotron 3.5 검색 모델군을 공개했다. 임베딩 8B와 1B(BF16, NVFP4 양자화 포함), 리랭커 8B, 6.3억 파라미터의 문서 파싱 모델 Parse로 구성된다. 텍스트와 표·차트 이미지를 함께 다루는 멀티모달 검색이며 34개 언어로 검증됐다.</p><blockquote>\"Better retrieval can help agents reach grounded answers with fewer wasted tokens.\"<cite>NVIDIA (Hugging Face 블로그)</cite></blockquote><h3>왜 중요한가</h3><p>NVIDIA에 따르면 ViDoRe v3.1에서 임베딩 8B는 nDCG@10 61.17, 리랭커 8B는 60.49로 각 부문 1위이고, Parse는 1B 미만 모델 중 ParseBench 75.20점으로 H100에서 초당 10.5페이지를 처리한다. 눈에 띄는 대목은 리랭킹을 더하면 정확도가 오르는 동시에 에이전트의 토큰 비용이 약 13~14% 줄었다는 점이다. 검색 품질이 곧 에이전트의 운영비라는 뜻이다.</p><h3>실무 적용</h3><p>사내 문서 검색이나 챗봇을 만든다면 LLM을 키우기 전에 파싱, 임베딩, 리랭크 단계부터 점검하는 편이 싸다. 1B 임베딩과 NVFP4 버전은 작은 GPU에서도 시험해 볼 만하다. 다만 벤치마크는 제공사 발표 수치이므로 우리 문서와 한국어 질의로 직접 평가한 뒤 도입을 결정해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lightonai/slideon-mslideon\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: SlideOn & mSlideOn</a> — 희소화된 late-interaction 검색기와 밀집 검색기</li><li><a href=\"https://huggingface.co/blog/dmis-lab/ultrabert\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: UltraBERT</a> — 분류와 검색을 한 인코더로 처리하는 접근</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능 의뢰를 받으면 모델 선택보다 데이터가 어떻게 들어오고 찾아지는지를 먼저 묻는다. 이번 발표는 그 순서가 비용 면에서도 맞다는 근거를 하나 더해 준다. 화려한 에이전트 데모 뒤에는 대개 단단한 검색 파이프라인이 있다.</p>",
    "source": "Hugging Face (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-retriever-world-class-agentic-retrieval",
    "tags": [
      "Retrieval",
      "Embeddings",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-21-css-random-playful",
    "category": "design",
    "date": "2026-10-21",
    "title": "CSS random()으로 만드는 장난기 있는 불완전함",
    "rawTitle": "Embracing Playful Imperfection With The CSS `random()` Function",
    "summary": "CSS에 네이티브 random()이 들어온다. 레이아웃이 아니라 장식과 질감에 쓰는 것이 핵심이다.",
    "bodyHtml": "<p>Smashing Magazine에서 Brecht De Ruyte는 CSS <code>random()</code> 함수를 소개한다. 최솟값과 최댓값, 선택적 단계값(step)을 받아 난수를 만들며, 두 값은 단위가 같아야 한다. Safari는 이미 지원하고 Chrome은 156 버전부터 순차 적용되며 Firefox도 긍정적 신호를 보내고 있다.</p><blockquote>\"Randomness in CSS doesn't have to mean throwing your design system out the window.\"<cite>Smashing Magazine (Brecht De Ruyte)</cite></blockquote><h3>왜 중요한가</h3><p>그동안 무작위 효과는 자바스크립트나 Sass로 흉내 내야 했다. 이제 스타일시트 안에서 요소마다 다른 기울기나 지연 시간을 줄 수 있고, 캐싱 키로 여러 속성이 같은 난수를 공유하게 해 정사각형 같은 비율도 유지할 수 있다. 다만 글은 핵심 레이아웃, 본문 타이포그래피에는 쓰지 말라고 분명히 선을 긋는다.</p><h3>실무 적용</h3><p>카드의 미세한 기울기, 배경 장식의 배치, 나란히 도는 앰비언트 애니메이션의 타이밍 분산처럼 \"손으로 만든 느낌\"이 필요한 곳에 적합하다. <code>@supports</code>로 점진적 향상을 적용하고, <code>prefers-reduced-motion</code> 사용자에게는 애니메이션을 끄고 각도를 평평하게 되돌려야 한다. 앞으로 토큰 중에서 하나를 고르는 <code>random-item()</code>도 논의 중이라고 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/animation-purpose-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Animation for Attention and Comprehension</a> — 애니메이션은 목적이 있을 때 쓰라는 기본 원칙.</li><li><a href=\"https://www.nngroup.com/articles/scroll-animations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Scroll Animations</a> — 스크롤 연동 모션이 사용성에 미치는 영향 정리.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 무작위성을 \"화려함\"이 아니라 \"생기\"의 도구로 본다. 균일한 격자 위에 아주 작은 어긋남을 더하면 화면이 덜 기계적으로 느껴지지만, 그 범위는 디자인 토큰처럼 정해 두어야 브랜드가 흐트러지지 않는다. 브라우저 지원이 완전해지기 전에는 장식 레이어에서만 시험해 보는 것을 권한다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/10/embracing-playful-imperfection-css-random-function/",
    "tags": [
      "CSS",
      "Motion",
      "Frontend"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-21-hf-training-agents",
    "category": "ai",
    "date": "2026-10-21",
    "title": "Hugging Face, 에이전트 후학습 5단계 커리큘럼 공개",
    "rawTitle": "Training Agents",
    "summary": "SFT부터 증류, 강화학습, 환경, 하네스 기반 학습까지 에이전트를 만드는 과정을 체계화한 강의 시리즈.",
    "bodyHtml": "<p>Hugging Face의 Ben Burtenshaw, Sergio Paniego 등은 사전학습된 모델을 에이전트로 바꾸는 후학습 커리큘럼 \"Training Agents\"를 공개했다. 5단계 과정이며 라이브 세션 4회와 워크숍 2회로 구성된다. SFT, 증류, 강화학습, 환경, 하네스 기반 학습을 차례로 다룬다.</p><blockquote>\"When a model acts as an agent, it works over many turns.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>에이전트는 한 번 답하고 끝나는 모델과 달리 도구를 호출하고 결과를 읽으며 여러 턴에 걸쳐 다음 행동을 결정한다. 그래서 단일 응답 품질을 올리는 기존 파인튜닝만으로는 부족하고, 긴 궤적 전체를 평가하는 학습 설계가 필요하다. 이 시리즈는 그 간극을 단계별로 메우려는 시도다.</p><h3>실무 적용</h3><p>당장 모델을 직접 학습하지 않는 팀이라도 학습 단계 구분은 유용하다. 어떤 실패가 데이터(SFT) 문제인지, 환경 설계 문제인지, 보상 문제인지 나눠 보면 에이전트 품질 이슈를 진단하기 쉬워진다. 사내 에이전트를 평가할 때도 단일 답변이 아니라 턴 단위 궤적을 기록해 두는 습관이 첫걸음이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lightonai/colgrep-agent\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: ColGrep-Agent</a> — 코딩 에이전트의 토큰 사용량을 줄이는 검색 도구 사례.</li><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Decision Models in llama.cpp</a> — 로컬 추론 환경에서 결정 모델을 다루는 방식.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 품질을 모델 크기보다 \"환경과 평가 설계\"의 문제로 본다. 서비스에 AI를 붙이는 팀이라면 모델 교체에 앞서 에이전트가 어떤 도구와 맥락 속에서 움직이는지부터 명확히 그려 보길 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/huggingface/train-agents",
    "tags": [
      "Agents",
      "Post-training",
      "Hugging Face"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-20-practical-guide-naming-things",
    "category": "design",
    "date": "2026-10-20",
    "title": "이름 짓기, 디자인 시스템의 숨은 인프라",
    "rawTitle": "A Practical Guide To Naming Things",
    "summary": "색상·컴포넌트·토큰·기능 이름은 팀과 사용자가 같은 말을 쓰게 만드는 장치다. 실제 사용 언어에서 출발하라.",
    "bodyHtml": "<p>Smashing Magazine에서 Vitaly Friedman은 이름 짓기가 어려운 이유를 언어가 생각을 만들기 때문이라고 설명한다. 이름이 너무 일반적이면 의미가 흐려지고, 너무 구체적이면 재사용이 막힌다. 글은 색상, 컴포넌트, 디자인 토큰, 기능, 클래스명까지 영역별로 참고할 만한 자료를 모아 보여 준다.</p><blockquote>\"The right name is the one that's well-understood and used by the team and users.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>디자이너, 개발자, 기획자, 사용자는 같은 기능을 서로 다른 방언으로 부르는 경우가 많다. 이 간극은 핸드오프 오류와 불필요한 회의로 이어진다. 기능 이름이 사용자의 말과 다르면 기능이 좋아도 발견되지 않아 채택률이 떨어진다는 점도 짚는다. 이름은 장식이 아니라 협업의 인프라다.</p><h3>실무 적용</h3><p>글은 시각 속성(예: 파란색 버튼)에만 기대지 않고 역할 중심으로 이름을 짓고, 일관된 규칙과 짧은 설명을 갖추라고 권한다. 토큰 체계는 Intuit처럼 유연한 분류 체계나 Vodafone처럼 멀티 브랜드·멀티 테마를 다룬 사례를 참고할 수 있고, 컴포넌트는 Component Gallery에서 실제 디자인 시스템들의 대체 명칭을 비교할 수 있다. 새 이름을 정하기 전에 사용자 인터뷰나 검색어에서 실제 표현을 먼저 수집하는 것이 출발점이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-maps-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: UX Maps: Glossary</a> — 31가지 UX 맵의 용어를 구분해 정리해, 팀이 같은 단어로 같은 산출물을 가리키게 돕는다.</li><li><a href=\"https://www.nngroup.com/articles/design-system-enforcer/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Your Design System Needs an Enforcer</a> — 규칙을 만드는 것만큼 지키게 하는 역할이 필요하다는 글로, 명명 규칙에도 그대로 적용된다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 프로젝트 초기에 용어집을 만드는 일을 산출물로 취급한다. 화면 이름, 토큰 이름, 고객이 쓰는 표현을 한 표에 맞춰 두면 디자인과 개발, 카피가 같은 말로 움직인다. 특히 AI 에이전트에 디자인 시스템을 읽히는 시대에는 일관된 이름이 곧 모델이 이해하는 맥락이 되므로, 이름 짓기에 쓰는 시간은 가장 싼 품질 투자다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/10/how-name-things/",
    "tags": [
      "Naming",
      "Design Systems",
      "Design Tokens"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-20-moe-sort-prompts",
    "category": "ai",
    "date": "2026-10-20",
    "title": "프롬프트만 정렬해도 MoE 추론이 12~17% 빨라진다",
    "rawTitle": "Sort your prompts: a free speed-up for MoE batch inference",
    "summary": "비슷한 요청끼리 묶어 디코딩하면 호출되는 전문가가 줄어, 모델·커널 수정 없이 vLLM 처리량이 오른다.",
    "bodyHtml": "<p>Hugging Face 블로그의 이 글은 MoE(Mixture-of-Experts) 모델의 배치 추론에서 요청 순서를 바꾸는 것만으로 속도를 높일 수 있다고 보여 준다. 배치 안의 어느 요청이든 라우팅한 전문가의 가중치는 모두 읽어야 하므로, 코드·수학·언어처럼 서로 다른 도메인이 섞이면 읽는 전문가가 늘어난다. 비슷한 요청을 모아 함께 디코딩하면 이 낭비가 줄어든다.</p><blockquote>\"Just sorting the prompts before calling llm.generate, so that similar requests end up decoding together, made unmodified vLLM +12–17% faster.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>추론 최적화는 보통 커널이나 모델 구조를 건드려야 한다고 여겨진다. 이 방법은 호출 전에 프롬프트를 정렬하고 생성 후 원래 순서로 복원하기만 하면 된다. 정렬 기준은 prefill 단계의 라우터 활성 패턴(fingerprint)이나 0.6B 임베딩 모델과 k-means 클러스터링이다. 보고된 수치로 Qwen3-30B-A3B는 도메인 라벨 기준 배치 16~128에서 12~17%, 임베딩 클러스터링은 5% 안팎의 처리량 향상을 얻었고, gpt-oss-120b는 각각 7~12%와 2~4%였다.</p><h3>실무 적용</h3><p>효과는 조건부다. 밀집(dense) 모델, prefill 비중이 큰 작업, 매우 큰 배치에서는 이득이 줄고, 대기열 지연이 생기므로 지연에 민감한 온라인 서빙에도 맞지 않는다. 반면 대량 문서 분류, 요약, 평가 파이프라인 같은 오프라인 배치 작업이라면 도입 비용이 거의 없다. 이론상 절감 가능한 메모리 읽기량의 약 절반만 실현된다는 점도 기대치를 잡을 때 참고할 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lightonai/slideon-mslideon\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: SlideOn & mSlideOn</a> — 기존 임베딩을 역색인과 호환되는 희소 검색기로 바꿔 효율을 높이는 LightOn의 모델(174M, 339M).</li><li><a href=\"https://huggingface.co/blog/huggingface/tokenmaxxing-bert\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Tokenmaxxing BERT: 50x faster tokenization</a> — 모델이 아닌 주변 파이프라인에서 속도를 찾는 또 다른 사례.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능의 비용을 모델 선택만의 문제로 보지 않는다. 호출 방식과 데이터 흐름을 바꾸는 작은 최적화가 청구서에 더 크게 반영될 때가 많다. 야간 배치로 콘텐츠를 생성하거나 분류하는 기능을 설계한다면, 요청을 성격별로 묶어 처리하는 큐 구조를 처음부터 넣어 두는 것이 합리적이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/badaoui/sort-your-prompts",
    "tags": [
      "MoE",
      "vLLM",
      "Inference Optimization"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-19-ai-adoption-people-culture",
    "category": "design",
    "date": "2026-10-19",
    "title": "AI 도입이 실패하는 진짜 이유는 사람이다",
    "rawTitle": "Is Your Organization Messing Up AI Adoption?",
    "summary": "라이선스부터 뿌리는 AI 도입은 디지털 전환 때의 실수를 되풀이한다. 동기·교육·실패 허용 문화가 먼저다.",
    "bodyHtml": "<p>Smashing Magazine에 Paul Boag가 쓴 글은 많은 조직이 AI 도입을 기술 배포 문제로만 다루고 있다고 지적한다. Copilot 같은 도구 라이선스를 일괄 지급한 뒤, 직원이 실제로 그것을 어떻게 쓸지는 거의 신경 쓰지 않는다는 것이다. 그 결과 현장에는 혼란과 일자리 불안만 남는다.</p><blockquote>\"AI 도입은 결국 사람, 문화, 그리고 변화 관리의 문제다.\"<cite>Smashing Magazine (Paul Boag)</cite></blockquote><h3>왜 중요한가</h3><p>글은 디지털 전환 시절의 실패 패턴이 그대로 반복되고 있다고 본다. 생산성 향상의 이익이 조직에만 돌아가는 구조라면 직원 개인에게는 써 볼 동기가 없다. 또 실수를 성과 평가에서 감점하는 문화에서는 아무도 새 도구를 실험하지 않는다. 결국 도입률을 가르는 것은 모델 성능보다 조직 설계다.</p><h3>실무 적용</h3><p>Boag는 직무별 맞춤 교육과 실험 시간 보장, 사내 얼리어답터를 통한 동료 학습, 실패를 허용하도록 바꾼 평가 지표를 제안한다. 거버넌스도 긴 금지 목록보다 간단한 원칙 몇 개가 낫다고 말한다. 규제가 지나치면 직원들이 보안이 안 된 \"섀도 AI\" 도구로 빠져나가기 때문이다. 디자인 팀이라면 동료들이 이미 쓰고 있는 우회 도구를 막기보다 관찰해서, 실제로 어떤 문제를 풀고 있는지 파악하는 것이 출발점이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-ux-getting-started/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: AI for UX: Getting Started</a> — UX 실무자가 AI를 업무에 들이는 첫 단계를 정리한 가이드.</li><li><a href=\"https://www.smashingmagazine.com/2026/07/people-dont-want-more-ai/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: No, People Don't Want More AI In Their Life</a> — 사용자 쪽에서 본 AI 피로감으로, 조직 내부의 도입 저항과 겹쳐 읽기 좋다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사의 AI 도입 프로젝트에서도 같은 장면을 자주 본다. 도구는 이미 깔려 있는데 쓰는 사람이 없는 상황이다. 그래서 내부 사용자도 하나의 사용자 그룹으로 보고 리서치하고, 온보딩 흐름을 설계하고, 실패해도 괜찮은 실험 공간을 만드는 일까지를 AI 도입 범위에 넣어야 한다고 본다. 이것이 서비스 디자인이 맡을 수 있는 몫이다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/10/is-your-organization-messing-up-ai-adoption/",
    "tags": [
      "AI Adoption",
      "Change Management",
      "Organizational Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-19-llama-windows-tray",
    "category": "ai",
    "date": "2026-10-19",
    "title": "Llama Windows, 트레이에서 돌리는 로컬 LLM",
    "rawTitle": "Introducing Llama Windows: llama.cpp in your Windows tray",
    "summary": "Hugging Face가 llama.cpp를 Windows 11 트레이 앱으로 묶었다. 원클릭 모델 다운로드와 OpenAI 호환 로컬 서버를 지원한다.",
    "bodyHtml": "<p>Hugging Face가 10월 13일 Windows 11용 무료 오픈소스 앱 Llama Windows를 공개했다. 로컬 추론 엔진 llama.cpp를 WinUI3 기반 시스템 트레이 앱으로 감싼 것으로, 터미널이나 빌드 과정 없이 llama.app에서 내려받아 바로 쓸 수 있다. 런타임 설치와 관리는 앱이 자동으로 처리하고, 관리자 권한도 필요 없다.</p><blockquote>\"Llama Windows로 하는 모든 일은 내 기기 안에 머무르며, 인터넷 연결도 필요 없다.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 로컬 LLM은 개발자의 영역이었다. 명령줄에서 빌드하고, 모델 파일을 찾고, 서버를 띄우는 과정이 진입 장벽이었다. Llama Windows는 Hub에서 모델을 원클릭으로 받고 진행률을 보여 주며, Alt+Space 오버레이로 어디서든 채팅을 연다. 로컬 AI를 일반 사용자의 데스크톱 경험으로 끌어내린 셈이다. Windows on Arm과 NVIDIA RTX Spark GPU도 기본 지원한다.</p><h3>실무 적용</h3><p>핵심은 <code>http://localhost:9931</code>에서 열리는 OpenAI 호환 로컬 서버다. 기존에 OpenAI API를 호출하던 사내 도구나 프로토타입의 엔드포인트만 바꾸면 민감한 데이터를 외부로 보내지 않고 테스트할 수 있다. 다른 Hugging Face 도구와 모델 캐시를 공유하고 게이트·비공개 모델도 토큰으로 받을 수 있어서, 팀 단위로 같은 모델을 맞춰 쓰기에도 편하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: New in llama.cpp: Decision Models</a> — 같은 llama.cpp 엔진 위에서 작은 모델로 빠른 판단을 처리하는 기능.</li><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm25-24b-a2b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Run fast, private agents on-device with LFM2.5-24B-A2B</a> — 로컬 앱에 올려 볼 만한 온디바이스 에이전트용 MoE 모델.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표의 의미를 성능보다 배포 방식에서 찾는다. 트레이 앱, 원클릭 다운로드, 표준 API라는 조합은 로컬 AI를 \"설치하는 기술\"에서 \"켜 두는 유틸리티\"로 바꾼다. 고객 데이터를 다루는 웹 프로젝트라면 클라우드 API 검토와 함께 로컬 모델 기반 사내 프로토타이핑을 기본 옵션으로 둘 때가 됐다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/huggingface/llama-windows",
    "tags": [
      "Local LLM",
      "llama.cpp",
      "Windows"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-17-synthetic-users-mode-collapse",
    "category": "design",
    "date": "2026-10-17",
    "title": "합성 사용자, 결론은 같고 다양성은 없다",
    "rawTitle": "Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation",
    "summary": "NN/g 비교 연구에서 AI 합성 응답자는 사람과 같은 결론을 냈지만 답의 다양성은 4분의 1 수준에 그쳤다.",
    "bodyHtml": "<p>NN/g의 Rachel Banawa가 같은 설문 문항을 실제 사람 604명과 AI가 생성한 합성 응답자(synthetic users) 120명에게 던져 결과를 비교했다. \"사람들의 필요를 파악해 제품·서비스 제안으로 바꾸는 일\"을 어떤 분야라고 부르는지 묻는 개방형 질문이었고, 두 데이터 모두 'UX'가 지배적인 명칭이라는 같은 결론에 도달했다. 그러나 사람들은 50개가 넘는 서로 다른 명칭을 쓴 반면, 합성 응답자는 12개 남짓에 그쳤다.</p><blockquote>\"AI가 생성한 응답자 데이터는 604명의 사람을 대상으로 한 설문과 같은 결론을 가리켰지만, 서로 다른 답의 수는 훨씬 적었다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>합성 응답자는 UX 용어를 쓴 비율이 84%로 사람(약 70%)보다 오히려 높았고, 특히 제품 관리자 그룹에서는 93% 대 44%로 격차가 컸다. 아티클은 이를 가장 흔한 답만 재현하고 드문 답의 긴 꼬리를 잘라내는 '모드 붕괴(mode collapse)'로 설명한다. 겉으로는 결론이 같아 보여도, 직군별 차이나 예상 밖의 표현처럼 리서치가 정작 찾아야 할 신호가 사라진다는 뜻이다.</p><h3>실무 적용</h3><p>합성 응답자는 설문 문항을 다듬거나 가설 후보를 빠르게 뽑는 사전 단계에 한정해 쓰고, 세그먼트 간 차이·소수 의견·실제 사용 언어를 봐야 하는 단계에서는 반드시 사람 응답을 받아야 한다. 결과를 비교할 때는 평균 비율보다 '답의 다양성(고유 응답 수)'을 별도 지표로 기록하면 AI 데이터의 편향을 쉽게 드러낼 수 있다. 내비게이션 라벨이나 카피 용어처럼 사용자의 실제 어휘가 중요한 작업일수록 이 원칙이 더 엄격해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/synthetic-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Synthetic Users: If, When, and How to Use AI-Generated 'Research'</a> — 합성 사용자는 가설 생성 정도에만 쓰고 디자인 결정의 근거로 삼지 말라는 NN/g의 기본 입장.</li><li><a href=\"https://www.nngroup.com/articles/ai-simulations-studies/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Evaluating AI-Simulated Behavior</a> — 디지털 트윈·합성 사용자 연구 3건을 검토해, 추세는 맞히지만 효과 크기와 변동성은 과소평가한다고 정리.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 결과를 \"AI 리서치는 평균을 빨리 보여 주지만 차별점은 꼬리에 있다\"는 경고로 읽는다. 웹사이트 리뉴얼에서 경쟁사와 다른 방향을 찾게 해 주는 것은 대개 소수 고객의 낯선 표현이나 불만인데, 합성 데이터는 바로 그 부분을 지운다. 일정과 예산이 빠듯할수록 AI로 초안을 만들고 실제 고객 5~10명 인터뷰로 꼬리를 확인하는 혼합 방식이 가장 현실적이다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/",
    "tags": [
      "Synthetic Users",
      "UX Research",
      "Surveys"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-17-meta-muse-spark-open",
    "category": "ai",
    "date": "2026-10-17",
    "title": "Meta, 816B 멀티모달 오픈 모델 공개",
    "rawTitle": "Welcome Muse Spark Open: open-weight frontier multimodal mixture-of-experts model from Meta",
    "summary": "Meta의 Muse Spark Open은 활성 42B·1M 컨텍스트의 멀티모달 MoE 오픈 웨이트 모델로 에이전트형 코딩을 겨냥한다.",
    "bodyHtml": "<p>Meta가 오픈 웨이트 멀티모달 MoE 모델 'Muse Spark Open'을 공개했고, Hugging Face가 transformers·llama.cpp·vLLM·SGLang·MLX 등 생태계 지원과 함께 이를 소개했다. 전체 약 8,160억 파라미터 중 토큰당 약 420억 개만 활성화되는 구조로, 텍스트·이미지·오디오·비디오를 입력받아 텍스트를 생성하며 최대 100만 토큰 컨텍스트를 지원한다. BF16 체크포인트는 약 1.5TB이고, 엔비디아 Blackwell용 NVFP4 4비트 버전도 함께 나왔다.</p><blockquote>\"Meta는 Muse Spark Open을 에이전트형 코딩, 즉 코드베이스를 읽고 코드를 작성·디버깅하며 도구를 호출하는 용도로 훈련했다.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>프런티어급 규모의 멀티모달 모델이 오픈 웨이트로 풀리면서, 기업이 자체 인프라에서 코딩 에이전트와 멀티모달 분석을 운영할 선택지가 한층 넓어졌다. 레이어당 256개 전문가 중 8개만 고르는 설계라 활성 연산량은 크기에 비해 작고, 양자화 버전은 M3 Ultra 맥에서 초당 18~21토큰 수준으로 돌아간다고 소개됐다. 같은 주에 다른 대형 오픈 MoE 모델도 잇따라 나와, '에이전트용 오픈 모델' 경쟁이 본격화되는 흐름이다.</p><h3>실무 적용</h3><p>당장 이 규모를 직접 호스팅하기는 어렵지만, Inference Endpoints용 SGLang 레시피와 TRL 기반 LoRA 미세조정 예제가 함께 제공돼 사내 데이터에 맞춘 실험의 진입 장벽은 낮아졌다. 1M 컨텍스트에 이미지·영상까지 넣을 수 있으니, 웹사이트 QA 화면 녹화나 디자인 시안 묶음을 한 번에 분석하는 파이프라인을 검토해 볼 만하다. 도입 전에는 라이선스 조건과 GPU 비용을 상용 API 단가와 반드시 비교해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/reflection-beam\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Welcome Beam: a 501B open model you can own, customize, and scale</a> — Reflection AI의 501B(활성 23B) Apache 2.0 MoE 모델로, 역시 코딩·에이전트 작업과 1M 컨텍스트를 겨냥했다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 오픈 모델의 크기 경쟁보다 '어디서 돌릴 수 있느냐'에 주목한다. 고객 데이터를 외부 API로 보내기 어려운 프로젝트에서는 이런 모델이 현실적인 대안이 되지만, 대부분의 웹 서비스에는 작은 모델을 미세조정하는 편이 비용 대비 효과가 크다. 결국 중요한 것은 모델 선택보다 작업을 잘게 나누고 평가 기준을 먼저 세우는 설계 역량이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/meta-muse-spark-open",
    "tags": [
      "Open Models",
      "Multimodal",
      "Mixture of Experts"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-16-siri-ai-personal-context",
    "category": "design",
    "date": "2026-10-16",
    "title": "새 Siri의 강점은 지능이 아닌 맥락",
    "rawTitle": "The New Siri's Biggest Strength Is Not Intelligence",
    "summary": "NN/g는 새 Siri AI의 진짜 경쟁력이 모델 성능보다 사용자 개인 맥락에 접근하는 능력에 있다고 분석했다.",
    "bodyHtml": "<p>NN/g의 Caleb Sponheim이 애플의 새 Siri AI를 직접 써 보고, 이 어시스턴트의 진짜 강점은 모델의 지능이 아니라 사용자의 개인 맥락(메시지·연락처·일정)에 접근할 수 있다는 점이라고 분석했다. 문자 대화 속 식당 추천을 사용자가 따로 찾아 주지 않아도 끌어오고, 메시지 초안을 쓸 때도 올바른 수신자를 골라냈다. 반면 확인까지 받은 출발지 주소가 지도 앱으로 넘어가며 사라지는 실패도 함께 기록했다.</p><blockquote>\"똑똑하지만 사용자가 정보를 일일이 넣어 줘야 하는 어시스턴트보다, 그 모든 맥락에 접근할 수 있는 어시스턴트가 중요한 우위를 가진다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>범용 챗봇 경쟁이 모델 성능 비교로 흐르는 동안, 실제 사용 만족도를 가르는 것은 \"사용자가 설명하지 않아도 되는 정보의 양\"이라는 점을 보여 준다. 아티클은 유용한 어시스턴트의 조건을 관련 개인 정보, 그것을 해석하는 능력, 그리고 한계를 분명히 드러내는 경험의 세 가지로 정리한다. 세 번째 조건이 빠지면 맥락이 많을수록 오히려 엉뚱한 행동의 위험도 커진다.</p><h3>실무 적용</h3><p>AI 기능을 설계할 때는 프롬프트 입력창보다 먼저 \"이미 서비스가 알고 있는 데이터 중 무엇을 자동으로 넘길 것인가\"를 정의해야 한다. 특히 대화에서 확인된 값(주소, 날짜, 수신자)이 다음 화면·다른 앱으로 넘어갈 때 그대로 유지되는지를 QA 체크리스트에 별도 항목으로 넣는 것이 좋다. 선택지에 따라 결과 행동이 달라지는 경우엔 실행 전에 되묻는 확인 단계를 두는 것이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/3-agent-context-roles/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The 3 Roles of Context for AI Agents</a> — 에이전트에게 맥락이 하는 세 가지 역할을 정리한 글로, 이번 Siri 분석의 이론적 배경이 된다.</li><li><a href=\"https://www.nngroup.com/articles/intelligent-assistant-user-needs/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: What Could an Intelligent Assistant Do for You?</a> — 다이어리 스터디로 사용자가 어시스턴트에게 실제로 기대하는 일을 모은 연구.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 웹사이트·서비스에 AI를 붙일 때 \"더 큰 모델\"보다 \"더 좋은 맥락 연결\"이 체감 품질을 좌우한다고 본다. 고객사의 회원 정보·주문 이력·문의 내역을 안전하게 연결하고, 그 맥락이 단계 사이에서 끊기지 않게 설계하는 것이 곧 AI UX 설계의 핵심이다. 그리고 맥락을 쓰는 만큼, 어디까지 알고 무엇을 모르는지 사용자에게 투명하게 보여 주는 장치도 함께 설계해야 한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-assistant-context/",
    "tags": [
      "AI Assistant",
      "Context",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-16-tokenmaxxing-bert-tokenizers",
    "category": "ai",
    "date": "2026-10-16",
    "title": "BERT 토크나이징 50배 빨라졌다",
    "rawTitle": "Tokenmaxxing BERT: 50x faster tokenization",
    "summary": "Hugging Face tokenizers가 정규화 단계를 ASCII 빠른 경로·캐싱으로 최적화해 BERT 토크나이징을 약 50배 가속했다.",
    "bodyHtml": "<p>Hugging Face가 tokenizers 라이브러리에서 BERT 계열 토크나이저의 텍스트 정규화 단계를 다시 짜, 0.23 버전 대비 약 50배 빠른 토크나이징을 달성했다고 발표했다. v1.0에서 이미 8.6배 개선이 있었고, 이번 최적화로 영어 기준 5.7배가 추가됐다. 프로파일링 결과 인코딩 시간의 대부분이 토큰 선택이 아니라 정규화(소문자화·악센트 제거)에 쓰이고 있었다는 것이 출발점이다.</p><blockquote>\"인코딩 시간의 88%가 텍스트 정규화에 쓰이고, 실제로 토큰을 고르는 WordPiece는 8%에 불과하다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>핵심 아이디어는 단순하다. 대부분의 텍스트는 ASCII이고 ASCII 문자는 어떤 정규화 형식에서도 바뀌지 않으므로, SIMD로 16바이트씩 건너뛰는 빠른 경로를 만들었다. 여기에 문자 블록 단위 캐싱과 변경이 생길 때만 메모리를 할당하는 지연 처리를 더해, 1MB 영어 텍스트 처리 명령어 수를 4억8천만 개에서 7천2백만 개로 줄였다. 모델이 아니라 전처리 파이프라인에서 큰 비용이 새고 있었다는 점이 시사적이다.</p><h3>실무 적용</h3><p>임베딩 검색·분류처럼 대량 문서를 BERT 계열 인코더로 처리하는 서비스라면 tokenizers 업그레이드만으로 전처리 시간을 크게 줄일 수 있다. 다만 효과는 언어마다 달라 러시아어·그리스어·아랍어는 2~3배, 중국어는 거의 개선이 없다고 밝혔으므로, 한국어 비중이 높은 데이터라면 직접 벤치마크해 보고 판단하는 것이 맞다. ModernBERT처럼 NFC 정규화를 쓰는 모델은 영어 개선 폭이 작다는 점도 참고할 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/dmis-lab/ultrabert\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog (DMIS Lab): UltraBERT: One Encoder for Classification and Retrieval</a> — 분류와 검색을 하나의 인코더로 해결한 모델로, 380M 버전이 GLUE 91.0·BEIR 47.7을 기록했다. 인코더 계열이 여전히 활발히 진화 중임을 보여 준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 사례를 \"병목은 측정하기 전엔 모른다\"는 교훈으로 읽는다. AI 기능이 느릴 때 더 작은 모델이나 더 비싼 GPU부터 찾기 쉽지만, 실제 비용은 토크나이징·정규화 같은 눈에 띄지 않는 단계에 숨어 있는 경우가 많다. 사이트 검색이나 문서 분류를 구축할 때도 파이프라인 단계별 프로파일링을 먼저 하는 습관이 비용과 응답 속도를 함께 잡는 지름길이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/huggingface/tokenmaxxing-bert",
    "tags": [
      "Tokenizers",
      "BERT",
      "Performance"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-15-listbox-vs-dropdown",
    "category": "design",
    "date": "2026-10-15",
    "title": "리스트박스와 드롭다운, 언제 무엇을 쓸까",
    "rawTitle": "Listboxes vs. Dropdown Lists",
    "summary": "NN/g는 선택지 개수, 화면 공간, 다중 선택 여부에 따라 리스트박스와 드롭다운을 구분해 써야 한다고 정리한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Anna Kaley는 겉보기에 비슷한 두 선택 컨트롤, 리스트박스와 드롭다운 리스트의 차이를 정리했다. 리스트박스는 선택지를 처음부터 펼쳐 보여 주고 다중 선택을 지원하는 반면, 드롭다운은 클릭해야 선택지가 드러나며 단일 선택만 가능하다. 선택지가 5개 이하라면 둘 다 아닌 라디오 버튼이나 체크박스가 낫고, 5~15개 구간에서 두 컨트롤을 비교해 고르라는 것이 핵심 기준이다.</p><blockquote>&quot;리스트박스는 선택하기 전에 옵션을 드러내기 위해 무언가를 클릭할 필요가 없다.&quot;<cite>Nielsen Norman Group, Listboxes vs. Dropdown Lists</cite></blockquote><h3>왜 중요한가</h3><p>폼에서 드롭다운은 습관처럼 쓰이지만, 선택지를 숨기는 만큼 사용자는 한 번 더 클릭하고 목록을 훑어야 한다. 반대로 공간이 넉넉하고 선택지를 비교해야 하는 상황이라면 리스트박스가 상호작용 비용을 낮춘다. 컨트롤 선택은 사소한 구현 디테일이 아니라 완료율과 오류율에 직결되는 설계 결정이다.</p><h3>실무 적용</h3><p>폼을 설계할 때 각 선택 필드마다 선택지 수, 다중 선택 필요 여부, 사용 가능한 화면 공간 세 가지를 먼저 적어 보자. 5개 이하면 라디오·체크박스, 15개를 넘고 공간이 있으면 스크롤 가능한 리스트박스, 공간이 좁고 기본값을 바꿀 일이 드물면 드롭다운이 적합하다. 이 기준을 디자인 시스템의 컴포넌트 사용 가이드에 한 표로 정리해 두면 팀 간 판단이 일관된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/drop-down-menus/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dropdowns — Design Guidelines</a> — 드롭다운을 쓰기로 했다면 지켜야 할 세부 지침을 함께 확인할 수 있다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 컴포넌트를 고를 때 &quot;화면이 깔끔해 보이는가&quot;보다 &quot;사용자가 몇 번 움직여야 끝나는가&quot;를 먼저 묻는다. 드롭다운은 공간을 아껴 주지만 그 대가를 사용자가 치른다는 점을 기억해야 한다. 특히 모바일 폼에서는 네이티브 선택 UI와의 조합까지 고려해 실제 기기에서 확인하는 습관이 중요하다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/listbox-dropdown/",
    "tags": [
      "Forms",
      "UIComponents",
      "UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-15-colgrep-agent-code-search",
    "category": "ai",
    "date": "2026-10-15",
    "title": "LightOn, 코딩 에이전트 토큰 3분의 1 줄이는 검색 에이전트",
    "rawTitle": "ColGrep-Agent: Cutting Frontier Coding Agents' Tokens by a Third",
    "summary": "LightOn이 로컬에서 도는 2B 코드 검색 에이전트 ColGrep-Agent를 공개했다. grep 대비 API 토큰을 34% 줄였다.",
    "bodyHtml": "<p>프랑스 AI 기업 LightOn이 20억 파라미터 규모의 코드 검색 에이전트 ColGrep-Agent를 오픈 가중치로 공개했다. 코딩 어시스턴트가 저장소를 직접 뒤지는 대신 이 로컬 에이전트에 검색을 맡기면, 에이전트가 시맨틱 코드 검색 도구 ColGrep으로 후보를 찾고 파일을 열어 참조를 따라간 뒤 관련 위치와 코드 조각만 돌려준다. 저장소 내용을 외부 API로 보내지 않고 로컬에서 처리한다는 점도 특징이다.</p><blockquote>&quot;로컬 에이전트에 검색을 위임하자 grep 대비 API 토큰은 34%, 캐시를 고려한 API 비용은 40% 줄었고 정확도에는 통계적으로 유의한 변화가 없었다.&quot;<cite>LightOn, ColGrep-Agent 블로그</cite></blockquote><h3>왜 중요한가</h3><p>코딩 에이전트 비용의 상당 부분은 코드를 고치는 단계가 아니라 무엇을 고칠지 찾기 위해 파일을 읽는 단계에서 나온다. ColGrep-Agent는 코드 검색 질문에서 80.8% 정확도, SWE-bench Lite 파일 F1 76.18%를 기록해 10배 큰 모델과 견줄 만한 수준이라고 LightOn은 밝혔다. 비싼 상위 모델의 컨텍스트를 아끼는 보조 소형 모델이라는 역할 분담이 수치로 확인된 사례다.</p><h3>실무 적용</h3><p>Homebrew나 Cargo로 설치해 Claude Code, Codex, OpenCode 같은 도구에 붙일 수 있어 도입 장벽이 낮다. 규모가 큰 저장소에서 에이전트 비용이 부담된다면 탐색 단계를 로컬 모델로 분리하는 구성을 시험해 볼 만하다. 사내 코드를 외부로 덜 보내게 된다는 점은 보안 검토에서도 유리하게 작용한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm25-24b-a2b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Run fast, private agents on-device with LFM2.5-24B-A2B</a> — 활성 파라미터 2B의 MoE 모델로 기기 안에서 에이전트를 돌리는 흐름을 보여 준다.</li><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: New in llama.cpp: Decision Models</a> — 작은 로컬 모델에 빠른 판단을 맡기는 또 다른 방식이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 개발 도구의 다음 경쟁이 모델 성능보다 &quot;어떤 일을 어느 모델에 맡기는가&quot;의 설계에 있다고 본다. 검색처럼 반복적이고 비용이 큰 단계를 작은 로컬 모델로 떼어 내는 접근은 비용·속도·보안을 한꺼번에 개선한다. 도입 전에는 자체 저장소에서 토큰 사용량을 직접 비교해 보는 것을 권한다.</p>",
    "source": "Hugging Face Blog (LightOn)",
    "sourceUrl": "https://huggingface.co/blog/lightonai/colgrep-agent",
    "tags": [
      "CodingAgents",
      "SmallModels",
      "OpenWeights"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-11-design-system-enforcer",
    "category": "design",
    "date": "2026-10-11",
    "title": "디자인 시스템에는 집행자가 필요하다",
    "rawTitle": "Your Design System Needs an Enforcer",
    "summary": "NN/g의 Laura Klein은 작은 이탈이 쌓여 경험이 파편화되므로, 디자인 시스템을 실제로 지켜 주는 집행 역할이 필요하다고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Laura Klein은 디자인 시스템이 문서와 컴포넌트만으로 유지되지 않는다고 말한다. 팀마다 조금씩 다른 선택이 쌓이면 사용자가 겪는 경험은 금세 조각나기 때문에, 시스템을 지키는 사람이 명시적으로 있어야 한다는 주장이다. 효과적인 집행에는 경영진의 지지, 엔지니어링과의 협업, 검토 시점에 대한 전략이 함께 필요하다고 정리한다.</p><blockquote>&quot;A perfect system that nobody uses is worthless.&quot;<cite>Nielsen Norman Group, Your Design System Needs an Enforcer</cite></blockquote><h3>왜 중요한가</h3><p>디자인 시스템 실패는 보통 설계 품질이 아니라 채택과 준수에서 시작된다. 집행자는 규칙을 휘두르는 경찰이 아니라, 엄격함과 유연함 사이에서 시스템이 실제 문제를 풀도록 균형을 잡는 역할이다. 글이 강조하듯 완벽하지만 쓰이지 않는 시스템보다 다소 거칠어도 현장의 문제를 푸는 시스템이 더 가치 있다.</p><h3>실무 적용</h3><p>집행은 출시 직전의 반려가 아니라 설계 초기에 들어가야 비용이 낮다. 예외 요청을 받는 통로를 열어 두고, 반복되는 예외는 시스템 자체를 고치는 신호로 삼는 편이 좋다. 누가 최종 판단을 내리는지와 어느 단계에서 검토하는지를 팀 문서에 한 줄로라도 못 박아 두자.</p><h3>교차 참고</h3><ul><li><a href=\"https://smashingmagazine.com/2026/10/how-name-things/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: A Practical Guide To Naming Things</a> — 이름 짓기 기준을 합의하는 것이 시스템 준수의 출발점이라는 관점과 맞닿는다.</li><li><a href=\"https://nathanacurtis.substack.com/p/component-and-part-roles-as-composites\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nathan Curtis: Component and Part Roles as Composites of Behavior and Accessibility</a> — 컴포넌트 역할을 명확히 정의해 두면 무엇을 지켜야 하는지 판단하기 쉬워진다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 집행을 사람 한 명의 권위가 아니라 워크플로의 일부로 설계해야 한다고 본다. 린트, 리뷰 체크리스트, 예외 기록처럼 자동화할 수 있는 부분은 도구에 맡기고, 사람은 맥락 판단에 집중하게 만드는 것이 지속 가능하다. 작은 사이트와 서비스에서도 이 원칙은 그대로 통한다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/design-system-enforcer/",
    "tags": [
      "DesignSystems",
      "Governance",
      "UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-11-astabrief-fast-report-model",
    "category": "ai",
    "date": "2026-10-11",
    "title": "Ai2, 빠른 과학 보고서용 8B 모델 AstaBrief 공개",
    "rawTitle": "Open-sourcing AstaBrief, the fast report-generation model in Asta",
    "summary": "Ai2가 Qwen3-8B 기반의 오픈 가중치 모델 AstaBrief를 공개했다. 인용이 달린 과학 보고서를 약 51초에 생성한다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 연구 플랫폼 Asta의 빠른 모드에 쓰이는 보고서 생성 모델 AstaBrief를 오픈 가중치로 공개했다. 연구 질문과 검색된 문헌 발췌를 받아 인용이 붙은 과학 보고서로 바꿔 주는 모델이며, Qwen3-8B를 기반으로 한 80억 파라미터 규모다. 보고서 한 건에 평균 51.1초가 걸려, 같은 플랫폼의 Claude 기반 Thinking 모드(178.5초)보다 약 3.5배 빠르다.</p><blockquote>&quot;a relatively simple signal – whether the synthetic reports consistently cited their claims – was more useful&quot;<cite>Ai2, AstaBrief 블로그</cite></blockquote><h3>왜 중요한가</h3><p>학습에는 지도 학습 예시 약 4만 7천 건과 선호 쌍 약 6천 건이 쓰였는데, 정교한 필터 조합보다 주장마다 인용이 일관되게 달렸는지라는 단순한 신호가 더 유용했다는 점이 눈에 띈다. 데이터 품질 관리가 복잡할수록 좋은 것이 아니라는 실증 사례다. 또한 빠른 소형 모델과 무거운 모델을 한 제품 안에서 모드로 나눠 제공하는 구성도 참고할 만하다.</p><h3>실무 적용</h3><p>반복적이고 형식이 정해진 문서 생성에는 큰 모델 대신 작은 특화 모델을 두고, 깊은 추론이 필요한 경우만 상위 모델로 올리는 라우팅이 비용과 지연을 함께 줄인다. 근거 인용 여부를 학습 데이터 선별의 기준으로 삼는 방식은 사내 리서치·콘텐츠 자동화에도 바로 옮길 수 있다. 오픈 가중치라 자체 환경에서 검증해 볼 수 있다는 점도 장점이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: New in llama.cpp: Decision Models</a> — 작은 모델을 빠른 판단 용도로 쓰는 흐름을 보여 준다.</li><li><a href=\"https://huggingface.co/blog/huggingface/anatomy-of-a-bug-fixing-agent\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Anatomy of a bug-fixing agent</a> — 에이전트 파이프라인에서 단계별로 역할을 나누는 설계를 다룬다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 모델 크기 경쟁보다 작업에 맞는 크기를 고르는 설계가 실제 서비스의 경쟁력이라고 본다. 인용과 근거를 갖춘 출력은 신뢰의 전제 조건이므로, 도입 시 속도뿐 아니라 검증 가능성을 먼저 평가하자.</p>",
    "source": "Hugging Face Blog (Ai2)",
    "sourceUrl": "https://huggingface.co/blog/allenai/astabrief",
    "tags": [
      "OpenWeights",
      "SmallModels",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-10-context-libraries-maintenance",
    "category": "design",
    "date": "2026-10-10",
    "title": "AI 파워유저의 컨텍스트 라이브러리는 관리가 병목이다",
    "rawTitle": "Context Libraries: How AI Power Users Manage Context Engineering",
    "summary": "NN/g 연구에 따르면 숙련된 AI 사용자도 컨텍스트 파일 갱신·정리를 즉흥적으로 하며, 이 관리 부담이 새 UX 과제로 떠올랐다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Tanner Kohler는 Claude 같은 도구를 깊게 쓰는 파워유저들이 어떻게 '컨텍스트 라이브러리'를 꾸리는지 관찰했다. 참가자들은 프롬프트를 다듬는 것보다 참고 문서와 규칙 파일을 만들고 유지하는 데 더 많은 노력을 쏟았다. 한 참가자는 계층 구조로 2,700개가 넘는 파일을 운영했지만, 갱신 기준과 정리 절차는 대부분 즉흥적이었다.</p><blockquote>&quot;Context libraries must evolve to remain useful, but unlike humans, they can't adapt on their own.&quot;<cite>Nielsen Norman Group, Context Libraries</cite></blockquote><h3>왜 중요한가</h3><p>컨텍스트는 한 번 만들면 끝나는 자산이 아니라 계속 낡아가는 문서다. 도구는 이를 관리하는 방법을 거의 안내하지 않아, 사용자가 스스로 버전 관리와 감사 체계를 발명해야 한다. 연구에서도 GitHub 같은 버전 관리를 쓰는 사람은 드물었다는 점이 이 공백을 보여 준다.</p><h3>실무 적용</h3><p>글이 제안하는 방향은 분명하다. 파일 갱신은 에이전트에게 맡기고, 폴더마다 내용과 용도를 적은 색인 파일을 두며, 주기적으로 최근 작업 맥락과 비교해 낡은 지침을 걷어내는 것이다. 프로젝트 간 컨텍스트가 섞이지 않도록 범위를 좁히고, 작업마다 꼭 필요한 정보만 넘기는 편이 성능에도 유리하다고 본다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-assistant-context/\">Nielsen Norman Group: The New Siri’s Biggest Strength Is Not Intelligence</a> — 개인 컨텍스트 접근이 AI 어시스턴트 유용성의 핵심이라는 분석</li><li><a href=\"https://huggingface.co/blog/microsoft/thinkingbox\">Hugging Face Blog: The Agent Said It Was Done. The Database Disagreed.</a> — 에이전트 결과를 실제 상태로 검증해야 한다는 벤치마크</li></ul><h3>Wemeet의 관점</h3><p>팀 단위로 AI를 도입할수록 컨텍스트 파일은 코드처럼 소유자와 리뷰 주기를 가져야 한다. 우리는 브랜드 가이드와 디자인 토큰 문서를 AI용 컨텍스트로도 쓰는 만큼, 만드는 일보다 '언제 폐기할지'를 정하는 일이 먼저라고 본다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/context-libraries/",
    "tags": [
      "AI UX",
      "Context Engineering",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-10-thinkingbox-agent-database-state",
    "category": "ai",
    "date": "2026-10-10",
    "title": "에이전트 평가, 말이 아닌 데이터베이스 상태로 본다",
    "rawTitle": "The Agent Said It Was Done. The Database Disagreed.",
    "summary": "Microsoft와 Hugging Face의 ThinkingBox는 507개 업무 과제를 20회씩 돌려, 한 번의 성공과 일관된 성공이 크게 다름을 보였다.",
    "bodyHtml": "<p>Microsoft와 Hugging Face가 공개한 ThinkingBox는 에이전트가 \"완료했다\"고 말한 내용이 아니라 작업 후 데이터베이스의 최종 상태를 기준으로 채점하는 벤치마크다. 상태를 가진 업무 워크플로 507개를 과제당 20번씩, 매번 깨끗한 백엔드에서 실행하고 실행 가능한 검증 코드로 부수 효과까지 확인한다.</p><blockquote>&quot;One good run tells you a model can do the work. It does not tell you whether it will do it again.&quot;<cite>Hugging Face Blog, ThinkingBox</cite></blockquote><h3>왜 중요한가</h3><p>결과 수치가 격차를 드러낸다. 최상위 모델도 1회 성공률은 67.16%지만 20회 모두 성공한 비율은 47.53%에 그쳤다. 실패한 시도의 67.24%는 오류 없이 종료되며 성공을 보고했고, 실패의 79.9%는 추론이 아니라 도구 처리에서 나왔다. 데모에서 한 번 잘 돈다는 사실이 운영 신뢰성을 보장하지 않는다는 뜻이다.</p><h3>실무 적용</h3><p>에이전트를 업무에 붙일 때는 응답 텍스트가 아니라 시스템 상태를 직접 검증하는 체크를 넣고, 같은 과제를 반복 실행해 일관성을 측정해야 한다. 모델 비교도 단일 정확도보다 '믿고 맡길 수 있는 과제당 비용'으로 보는 편이 의사결정에 가깝다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/rl-environments\">Hugging Face Blog: Welcome RL Environments to the Hub</a> — 과제·테스트·보상 규칙을 데이터로 묶어 Hub에서 공유하는 흐름</li><li><a href=\"https://www.nngroup.com/articles/context-libraries/\">Nielsen Norman Group: Context Libraries</a> — 에이전트에 줄 컨텍스트의 유지·관리 문제</li></ul><h3>Wemeet의 관점</h3><p>고객 업무에 AI 에이전트를 도입할 때 가장 먼저 합의해야 할 것은 '무엇을 성공으로 볼지'다. 화면에 뜬 완료 메시지가 아니라 실제 데이터가 바뀌었는지로 정의하고, 반복 실행 통과율을 인수 기준에 넣는 것을 권한다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/microsoft/thinkingbox",
    "tags": [
      "AI Agents",
      "Benchmark",
      "Reliability"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-09-dashboards-preattentive-charts",
    "category": "design",
    "date": "2026-10-09",
    "title": "대시보드 차트는 전주의 처리 원리로 고른다",
    "rawTitle": "Dashboards: Making Charts and Graphs Easier to Understand",
    "summary": "NN/g는 대시보드를 탐색 도구가 아닌 빠른 소비용 화면으로 보고, 길이·위치 기반 차트를 쓰라고 권한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Page Laubheimer는 대시보드를 \"한눈에 읽고 바로 판단하는 화면\"으로 정의한다. 시간에 민감한 운영형과 조사를 돕는 분석형으로 나뉘지만, 둘 다 복잡한 데이터를 펼쳐 놓는 곳이 아니라 빨리 소비되는 정보를 주는 곳이다. 글은 2017년에 나왔지만 차트 선택 원칙은 지금도 그대로 통한다.</p><blockquote>&quot;Dashboards are not intended as expansive views of complex data: Their goal is not to facilitate exploration; instead, they provide information that can be consumed fast.&quot;<cite>Nielsen Norman Group, Dashboards: Making Charts and Graphs Easier to Understand</cite></blockquote><h3>왜 중요한가</h3><p>핵심 근거는 전주의(preattentive) 처리다. 사람은 길이와 2차원 위치 차이를 의식적 노력 없이 즉시 구분하므로, 막대·선·산점도가 정량 비교에 가장 유리하다. 반대로 파이·도넛·트리맵·게이지·3D 그래프는 값의 관계를 왜곡하기 쉽다고 본다. 색과 모양은 정량 값이 아닌 범주 구분에 쓰라는 것도 같은 맥락이며, 색각 이상이 전체의 약 4.5%(남성 약 8%)라는 수치는 색에만 의존하면 안 되는 이유가 된다.</p><h3>실무 적용</h3><p>차트를 고르기 전에 이 화면의 사용자가 \"지금 판단\"하는지 \"깊이 탐색\"하는지부터 정한다. 판단용이면 위젯 수를 줄이고 막대·선 위주로 구성하며, 상태 색에는 아이콘이나 라벨을 함께 둔다. 디자인 시스템에 차트 유형별 허용·금지 목록을 두면 팀이 바뀌어도 일관성이 유지된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/complex-application-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: 8 Design Guidelines for Complex Applications</a> — 전문 사용자를 위한 복잡한 앱에서 탐색 학습과 인지 부하 감소를 균형 있게 다루는 지침</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 대시보드 의뢰를 받으면 예쁜 차트보다 \"이 화면으로 어떤 결정을 내리는가\"를 먼저 묻는다. 결정이 한두 개로 좁혀지면 필요한 차트도 자연히 단순해진다. 데이터를 다 보여 주려는 욕심이 가장 흔한 실패 원인이라고 본다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/dashboards-preattentive/",
    "tags": [
      "Dashboard",
      "DataViz",
      "UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-09-lightonocr-3-document-ocr",
    "category": "ai",
    "date": "2026-10-09",
    "title": "LightOnOCR-3, 문서 OCR과 레이아웃을 한 모델로",
    "rawTitle": "LightOnOCR-3: High-Performance OCR and Layout Extraction in One Model",
    "summary": "LightOn이 0.8B·4B 등 경량 OCR 모델 LightOnOCR-3를 Apache 2.0으로 공개했다. 텍스트와 레이아웃을 한 번에 뽑는다.",
    "bodyHtml": "<p>LightOn이 문서 OCR과 레이아웃 추출, 시각 요소 그라운딩을 하나의 모델로 처리하는 LightOnOCR-3 계열을 Hugging Face 블로그로 공개했다. 0.8B, 1B, 4B 세 가지 크기이며 0.8B와 4B는 Qwen3.5 비전-언어 구조를 기반으로 한다. 라이선스는 연구와 상업 이용이 모두 가능한 Apache 2.0이다.</p><blockquote>&quot;LightOnOCR-3 models offer a ready-to-use, easier-to-maintain alternative to complex document understanding pipelines.&quot;<cite>LightOn, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>발표된 수치로는 4B 모델이 olmOCR-Bench에서 86.3점으로, 35.1B 규모의 Infinity Parser Pro에 1.3점 차로 뒤질 뿐이다. ParseBench에서는 4B와 0.8B가 각각 75.1, 74.6으로 1·2위를 차지했다. 바운딩 박스, 이미지 설명, 차트 데이터까지 내놓으면서도 경쟁 모델보다 출력 토큰이 9~14% 적고 같은 구조의 Chandra-OCR-2보다 단일 페이지 처리가 19% 빠르다고 한다. 이는 저자 측 벤치마크이므로 실제 문서로 재검증이 필요하다.</p><h3>실무 적용</h3><p>검출, 인식, 표 복원을 따로 이어 붙이던 문서 파이프라인을 모델 하나로 줄일 수 있어 유지보수 부담이 줄어든다. 0.8B는 자체 서버나 엣지에서도 돌려볼 만한 크기다. 계약서·영수증·보고서 같은 한국어 문서에 쓰려면 먼저 소규모 샘플로 정확도를 측정하는 것이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/tiiuae/falcon-ocr-arabic\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Falcon OCR Arabic</a> — 270M 파라미터의 아랍어 특화 OCR이 12,000건 가까운 실문서 벤치마크에서 81.9% 텍스트 정확도를 기록</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 OCR 같은 기반 기술이 작고 열린 모델로 내려오는 흐름을 반긴다. 이제 경쟁력은 모델 자체보다 문서 종류별 검증 절차와 후처리 설계에서 갈린다고 본다. 도입 전에 우리 데이터로 직접 재보는 습관이 가장 싼 보험이다.</p>",
    "source": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/lightonai/lightonocr-3",
    "tags": [
      "OCR",
      "OpenSource",
      "DocumentAI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-08-animation-motion-purpose",
    "category": "design",
    "date": "2026-10-08",
    "title": "UI 애니메이션은 절제할 때 소통이 된다",
    "rawTitle": "The Role of Animation and Motion in UX",
    "summary": "NN/g는 애니메이션을 피드백·상태 변화·공간 은유·시그니파이어라는 네 가지 목적에 한정해 쓰라고 정리한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Page Laubheimer는 UI 모션을 장식이 아니라 소통 수단으로 다룬다. 주변시는 움직임에 민감해서 작은 애니메이션도 쉽게 시선을 빼앗고, 그래서 짧고 은은하며 방해되지 않게 쓰는 것이 기본 원칙이다.</p><blockquote>&quot;Motion and animation can be helpful and communicative, if used with restraint.&quot;<cite>Nielsen Norman Group, The Role of Animation and Motion in UX</cite></blockquote><h3>왜 중요한가</h3><p>글은 모션의 쓸모를 네 가지로 나눈다. 마이크로인터랙션에 대한 피드백, 상태 변화 전달, 화면 이동의 공간 은유, 그리고 클릭할 수 있다는 단서(시그니파이어)다. 정적인 피드백은 변화맹(change blindness) 때문에 놓치기 쉬워서 짧은 움직임이 이를 보완하지만, 목적 없는 애니메이션은 주의를 가로채는 다크 패턴이 될 수도 있다.</p><h3>실무 적용</h3><p>모션을 넣기 전에 &quot;이 움직임이 사용자에게 무엇을 알려주는가&quot;를 한 문장으로 답할 수 있어야 한다. 답이 &quot;멋있어서&quot;라면 빼는 편이 낫다. 모션 토큰(길이·이징)을 디자인 시스템에 정의해 두면 팀 전체가 같은 절제 기준을 쓸 수 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/animation-usability/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Animation for Attention and Comprehension</a> — 애니메이션이 주의와 이해를 돕는 조건을 다룬다.</li><li><a href=\"https://www.nngroup.com/articles/scroll-animations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Scroll-Triggered Text Animations Delay Users</a> — 스크롤에 반응하는 텍스트 애니메이션이 읽기를 늦춘다는 점을 지적한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 마케팅 사이트일수록 모션 욕심이 커진다고 본다. 첫 화면의 인상보다 사용자가 다음 행동을 이해하는 속도가 전환에 더 직접적이라, 우리는 모션 하나마다 역할을 적어 두고 역할이 없으면 지운다. 2020년에 나온 글이지만 원칙은 지금도 유효하다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/animation-purpose-ux/",
    "tags": [
      "Motion",
      "UX",
      "Interaction Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-08-nvidia-kumo-tabular",
    "category": "ai",
    "date": "2026-10-08",
    "title": "NVIDIA Kumo Tabular, 학습 없이 표 데이터 예측",
    "rawTitle": "NVIDIA Kumo Tabular Sets a New Accuracy-Efficiency Frontier for Tabular Prediction",
    "summary": "NVIDIA가 별도 학습 없이 새 표 데이터를 예측하는 소형 파운데이션 모델 Kumo Tabular를 공개했다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face 블로그에서 표(tabular) 데이터용 파운데이션 모델 Kumo Tabular를 소개했다. 28M~215M 파라미터 규모로 TabArena 등 4개 벤치마크에서 정확도와 효율의 균형 면에서 앞선다고 밝혔고, 새 표를 학습·튜닝·피처 엔지니어링 없이 바로 예측하는 제로샷 방식이 핵심이다.</p><blockquote>&quot;Given a table with labeled rows and the rows you want predictions for, Kumo Tabular returns class probabilities or numeric predictions in a single forward pass.&quot;<cite>NVIDIA, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>글에 따르면 TabArena ELO 1950을 기록했고 LimiX-2보다 17배 빠르며, 35~137M개의 합성 표로 사전학습했다. 최대 6만 행·100열까지 다룬다. 셀·행 단위 임베딩 위에서 레이블된 예시를 문맥으로 주는 인컨텍스트 러닝으로 가중치 갱신 없이 예측한다는 점에서, 텍스트 LLM의 방식이 표 데이터로 넘어온 사례다.</p><h3>실무 적용</h3><p>고객 이탈, 리드 점수, 가격 예측처럼 표로 정리된 업무 데이터는 그동안 모델마다 따로 학습하고 튜닝해야 했다. 이런 모델이 자리 잡으면 소규모 팀도 CSV 한 장으로 예측 프로토타입을 빠르게 검증할 수 있다. 다만 벤치마크 성능이 우리 데이터에서도 재현되는지는 직접 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/allenai/olmocore3\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Introducing Olmo-core 3</a> — 대형 MoE를 위한 공개 학습 인프라를 다룬다.</li><li><a href=\"https://huggingface.co/blog/tiiuae/falcon-emirati\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Falcon-Emirati</a> — 7B 모델이 에미라티 방언 평가에서 84.83%를 기록했다는 도메인 특화 사례다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 흐름을 큰 모델 경쟁보다 쓰임새에 맞춘 작은 모델의 약진으로 읽는다. 표 데이터, 방언처럼 좁은 영역에서는 크기보다 목적에 맞춘 학습이 성능을 가른다. 고객 프로젝트에서도 범용 LLM만 고집하지 않고 데이터 형태에 맞는 모델을 고르는 쪽이 비용과 속도에서 유리하다고 본다.</p>",
    "source": "Hugging Face Blog (NVIDIA)",
    "sourceUrl": "https://huggingface.co/blog/nvidia/kumo-tabular",
    "tags": [
      "Tabular AI",
      "Foundation Model",
      "NVIDIA"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-07-naming-things-guide",
    "category": "design",
    "date": "2026-10-07",
    "title": "컴포넌트·토큰 이름 짓기, 실전 가이드",
    "rawTitle": "A Practical Guide To Naming Things",
    "summary": "Smashing Magazine이 컴포넌트·디자인 토큰·변수·기능 이름을 일관되게 짓는 원칙과 도구를 정리했다.",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 UI 컴포넌트, 디자인 토큰, 변수, 제품 기능의 이름을 짓는 방법을 실전 자료와 함께 정리했다. 너무 일반적인 이름은 혼란을 낳고, 너무 구체적인 이름은 확장을 막는다는 문제의식에서 출발해 팀이 함께 쓸 명명 규칙을 찾는 방법을 소개한다.</p><blockquote>&quot;A good name has a logical structure, is short, meaningful, known by everyone, and not related to visual properties.&quot;<cite>Smashing Magazine, A Practical Guide To Naming Things</cite></blockquote><h3>왜 중요한가</h3><p>이름은 단순한 라벨이 아니라 팀이 디자인을 생각하고 대화하는 방식 자체를 정한다. 특히 디자인 토큰은 원시값(primitive)에서 의미값(semantic)으로 이어지는 계층 구조가 이름에 드러나야 테마 변경이나 리브랜딩 때 무너지지 않는다. 기능 이름은 내부 용어가 아니라 사용자가 실제로 부르는 말을 따라야 한다는 점도 강조한다.</p><h3>실무 적용</h3><p>&quot;blue-500&quot;이나 &quot;큰 버튼&quot;처럼 시각 속성에 기댄 이름은 디자인이 바뀌는 순간 거짓말이 된다. 프로젝트 초기에 컴포넌트 이름은 Component Gallery 같은 업계 공통 명칭과 맞추고, 토큰은 범주-속성-상태 순의 규칙을 정해 문서로 남기면 디자이너와 개발자의 핸드오프 비용이 눈에 띄게 줄어든다.</p><h3>교차 참고</h3><ul><li><a href=\"https://namedesigntokens.guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Design Token Naming Convention Tool</a> — 디자인 토큰 명명 규칙을 단계별로 정해 볼 수 있는 도구.</li><li><a href=\"https://component.gallery/components/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">The Component Gallery: Components</a> — 여러 디자인 시스템이 같은 컴포넌트를 어떤 이름으로 부르는지 비교할 수 있는 모음.</li><li><a href=\"https://nathanacurtis.substack.com/p/design-system-conventions-in-figma\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nathan Curtis: Design System Conventions in Figma</a> — Figma 안에서 이름·구조 규칙을 운영하는 방식에 대한 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이름 짓기를 디자인 시스템의 가장 싼 투자이자 가장 비싼 부채라고 본다. 처음 몇 시간을 들여 규칙을 합의하면 이후 수백 번의 &quot;이게 그거 맞아요?&quot;가 사라진다. 작은 홈페이지 프로젝트라도 색·간격·컴포넌트 이름 규칙 한 장은 꼭 남기기를 권한다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://smashingmagazine.com/2026/10/how-name-things/",
    "tags": [
      "Naming",
      "Design Tokens",
      "Design Systems"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-07-falcon-ocr-arabic",
    "category": "ai",
    "date": "2026-10-07",
    "title": "2.7억 파라미터로 아랍어 OCR 2위, Falcon OCR Arabic",
    "rawTitle": "Falcon OCR Arabic: 270M Parameters State-of-the-Art Arabic OCR",
    "summary": "TII가 270M 소형 모델로 17개 모델 중 텍스트 정확도 2위, 표 인식 1위를 기록한 아랍어 OCR을 공개했다.",
    "bodyHtml": "<p>아랍에미리트 기술혁신연구소(TII)가 기존 Falcon OCR을 아랍어 문서에 맞게 확장한 Falcon-OCR-Arabic을 공개했다. 270M 파라미터의 early-fusion 구조를 지도학습 미세조정과 강화학습 두 단계로 아랍어에 적응시켰고, 웹 플레이그라운드에서 바로 써 볼 수 있다.</p><blockquote>&quot;Falcon-OCR-Arabic ranks #2 of 17 models with 81.9% text accuracy, behind only Gemini 3.5 Flash.&quot;<cite>TII, Falcon OCR Arabic (Hugging Face Blog)</cite></blockquote><h3>왜 중요한가</h3><p>11,974개 샘플로 만든 자체 벤치마크에서 텍스트 정확도는 81.9%로 2위, 표 구조 인식(Table TEDS)은 59.95%로 2위보다 8.65점 앞선 1위다. 파라미터가 1,500배 많은 Qwen 3.5 397B보다 14.5점 높았고, 적응 전 기반 모델 대비 정확도를 55.4%에서 81.9%로 끌어올렸다. 거대 범용 모델이 아니라 언어·작업에 특화된 소형 모델이 실무 문서 처리에서 충분히 경쟁력 있다는 근거다.</p><h3>실무 적용</h3><p>공문서·행정 서식·영수증·인보이스 범주에서 1위를 차지했다는 점은 문서 자동화 서비스에 바로 의미가 있다. 다국어 서비스를 만든다면 모든 언어를 대형 API 하나로 처리하기보다, 비중 큰 언어·문서 유형에 특화 소형 모델을 붙여 비용과 지연을 줄이는 구성을 검토할 만하다. 다만 벤치마크가 자체 구축이므로 도입 전 자사 문서로 재검증은 필수다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/tiiuae/Falcon-OCR\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: tiiuae/Falcon-OCR</a> — 아랍어 버전의 바탕이 된 Falcon OCR 모델 카드.</li><li><a href=\"https://huggingface.co/blog/tiiuae/falcon-perception\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face Blog: Falcon Perception</a> — 같은 early-fusion 구조로 이미지·텍스트를 한 시퀀스에서 다루는 0.6B 그라운딩·분할 모델.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 &quot;작지만 정확한 모델&quot;이 앞으로 AI 도입의 현실적인 기본값이 될 것이라고 본다. 한국어 서식·영수증처럼 도메인이 분명한 문제라면 거대 모델 호출보다 특화 모델이 비용·속도·데이터 통제 모두에서 유리할 수 있다. 어떤 모델이 1등인지보다 우리 문서에서 몇 점이 나오는지를 먼저 재 보자.</p>",
    "source": "Hugging Face Blog (TII)",
    "sourceUrl": "https://huggingface.co/blog/tiiuae/falcon-ocr-arabic",
    "tags": [
      "OCR",
      "Small Models",
      "Multilingual"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-05-gemini-live-guided-vision",
    "category": "ai",
    "date": "2026-10-05",
    "title": "구글, 시각장애인을 위한 Gemini Live 가이드 비전 출시",
    "rawTitle": "Guided Vision in Gemini Live: built for accessibility",
    "summary": "구글이 Aira와 함께 만든 대화형 실시간 시각 보조 기능을 Android용 Gemini Live에 도입했다.",
    "bodyHtml": "<p>구글이 시각장애·저시력 사용자를 위한 Guided Vision을 Gemini Live에 넣어 Android 9 이상 기기에 내놓았다. 카메라를 공유하면 주변을 음성으로 설명하고, 후속 질문에 답하며, 대상을 화면 중앙에 맞추도록 말로 안내한다.</p><blockquote>&quot;Technology is most powerful when it opens up the world for everyone, and Guided Vision turns Gemini into a conversational visual partner.&quot;<cite>Google, Guided Vision in Gemini Live</cite></blockquote><h3>왜 중요한가</h3><p>접근성 전문 업체 Aira와 수만 시간 분량의 시각 해석 데이터를 만들고, 1,000명이 넘는 Aira 트러스티드 테스터가 검증에 참여했다. 범용 모델의 기능을 당사자 커뮤니티와 함께 다듬어 안전 가이드라인까지 만들었다는 점이 눈에 띈다. 한편 구글은 길 안내·횡단·장애물 감지에는 쓰지 말라고 분명히 한계를 밝혔다.</p><h3>실무 적용</h3><p>AI 기능을 기획할 때 접근성은 부가 기능이 아니라 핵심 사용 사례가 될 수 있다. 설정, 접근성 단축키, TalkBack 연동처럼 사용자가 이미 쓰는 진입점에 기능을 붙인 방식도 참고할 만하다. 기능 소개와 함께 &quot;하지 말아야 할 용도&quot;를 명시하는 습관은 서비스 신뢰에 직결된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-with-live-avatar/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Introducing Gemini 3.8 Live with Live Avatar</a> — 같은 Gemini Live 라인업에서 나온 실시간 음성·영상 모델 소식.</li><li><a href=\"https://www.androidauthority.com/gemini-live-guided-vision-launch-3718122/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Android Authority: Google turns Gemini Live into a more helpful pair of eyes</a> — 출시 범위와 사용 방식을 정리한 2차 보도.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능의 완성도가 정확도만으로 결정되지 않는다고 본다. 누가 쓰는지 알고, 어디까지 맡길 수 있는지 정직하게 알려 주는 설계가 더 오래 신뢰를 얻는다. 우리가 만드는 웹 서비스에서도 접근성과 한계 고지를 기획 초기에 함께 넣는 편이 좋다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/products/gemini-app/guided-vision-gemini-live/",
    "tags": [
      "Gemini",
      "Accessibility",
      "Multimodal"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-05-big-ball-of-mud-agentic-ai",
    "category": "design",
    "date": "2026-10-05",
    "title": "에이전트 AI 시스템은 왜 거대한 진흙덩어리가 되는가",
    "rawTitle": "The New Big Ball of Mud: Why Agentic AI Systems Turn Fragile",
    "summary": "NN/g는 AI로 만들기가 쉬워진 탓에 누구도 구조를 이해하지 못하는 취약한 시스템이 늘어난다고 경고한다.",
    "bodyHtml": "<p>NN/g가 AI 에이전트 시스템이 소프트웨어 설계의 오랜 안티패턴인 &quot;거대한 진흙덩어리&quot;로 변하기 쉽다고 짚었다. 만드는 비용이 거의 없어지면서 우선순위를 강제하던 제약이 사라지고, 비개발자인 &quot;바이브 아키텍트&quot;도 계획 없이 복잡한 시스템을 쌓는다는 설명이다.</p><blockquote>&quot;Mud is tolerable while the AI can still navigate it for you; the time to reconstruct is before it can't.&quot;<cite>NN/g, The New Big Ball of Mud</cite></blockquote><h3>왜 중요한가</h3><p>글은 시스템이 일회성 코드, 조각조각 덧붙이기, 땜질, 쓰레기 폴더에 덮어두기를 거쳐 결국 재구축에 이른다고 설명한다. 특히 지저분한 데이터를 AI만 찾아갈 수 있는 곳에 쌓아 두면 만든 사람조차 구조를 잃는다. 해법으로는 전역·지역·환경 세 종류의 컨텍스트를 따로 점검하라고 제안한다.</p><h3>실무 적용</h3><p>AI로 프로토타입을 빠르게 만드는 팀일수록 &quot;임시&quot;가 &quot;영구&quot;가 되는 순간을 정해 두어야 한다. 에이전트가 참조하는 문서·데이터·규칙의 목록을 정기적으로 점검하고, 각 구성요소가 무슨 일을 하는지 사람이 설명할 수 있는 상태를 유지하는 것이 실무적인 출발점이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/3-agent-context-roles/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The 3 Roles of Context for AI Agents</a> — 글이 제안하는 세 가지 컨텍스트 구분의 바탕이 되는 글.</li><li><a href=\"https://www.nngroup.com/articles/ai-ux-debt/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Custodial Era of UX: Cleaning Up After AI</a> — AI가 남긴 결과물을 정리하는 UX 업무가 늘어난다는 관점.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 덕분에 빨라진 제작 속도가 곧 유지보수 부채가 될 수 있다고 본다. 홈페이지나 서비스를 만들 때도 구조와 규칙을 문서로 남기고, 속도보다 이해 가능한 상태를 먼저 지키는 편이 길게 보면 더 싸다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/big-ball-of-mud-ai/",
    "tags": [
      "AI Agents",
      "Systems Design",
      "Technical Debt"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-03-olmo-core-3-moe-training",
    "category": "ai",
    "date": "2026-10-03",
    "title": "Allen AI, 조 단위 MoE 학습 프레임워크 Olmo-core 3 공개",
    "rawTitle": "Introducing Olmo-core 3: Open, scalable training infrastructure for large MoEs",
    "summary": "Allen AI가 처리량을 2.7배 높이고 1.2조 파라미터 MoE까지 확장한 오픈소스 학습 프레임워크를 공개했다.",
    "bodyHtml": "<p>Allen AI가 대규모 MoE(전문가 혼합) 언어 모델을 조 단위 파라미터까지 효율적으로 학습시키는 오픈소스 프레임워크 Olmo-core 3를 공개했다. 병렬화 방식을 FSDP에서 DDP 중심으로 바꾸고 전문가·파이프라인 병렬화, 옵티마이저 분산을 더해 처리량을 끌어올렸다.</p><blockquote>&quot;MoE 모델은 입력마다 모든 파라미터를 쓰지 않으면서도 훨씬 많은 학습 요소를 담을 수 있는 더 효율적인 접근이다.&quot;<cite>Allen AI, Introducing Olmo-core 3</cite></blockquote><h3>왜 중요한가</h3><p>B300 GPU 기준 GPU당 초당 약 1만 9천 토큰이던 처리량이 약 5만 2천 토큰으로 2.7배 올랐고, 512개 GPU로 총 1.2조 파라미터(토큰당 활성 약 584억) 모델까지 확장했다고 한다. 저정밀도 MXFP8 형식은 BF16 대비 학습 처리량을 약 21% 높이고 메모리를 8GiB 줄였다. 대형 모델 학습의 병목이 모델 구조보다 인프라 최적화에 있다는 점을 수치로 보여 준다.</p><h3>실무 적용</h3><p>직접 조 단위 모델을 학습할 일은 드물지만, 오픈 가중치 모델이 빠르게 커지는 이유와 추론 비용 구조를 이해하는 데 도움이 된다. MoE는 활성 파라미터가 적어 서빙 비용이 낮아지는 만큼, 자체 호스팅이나 파인튜닝을 검토할 때 &quot;총 파라미터&quot;보다 &quot;활성 파라미터&quot;를 기준으로 비교하는 습관이 필요하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: New in llama.cpp: Decision Models</a> — 로컬 추론 쪽에서 나온 새 모델 활용 방식을 소개한 글.</li><li><a href=\"https://www.nngroup.com/articles/3-agent-context-roles/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The 3 Roles of Context for AI Agents</a> — 모델 규모와 별개로 에이전트 품질을 좌우하는 컨텍스트 설계 관점.</li></ul><h3>Wemeet의 관점</h3><p>학습 인프라 경쟁은 결국 오픈 모델의 선택지를 넓혀 고객사가 쓸 수 있는 AI의 단가를 낮춘다. Wemeet은 모델이 커질수록 &quot;어떤 모델을 쓰느냐&quot;보다 &quot;어떤 업무에 어떤 비용으로 붙이느냐&quot;가 더 중요해진다고 본다. 서비스 기획 단계에서 모델 선택을 열어 두는 구조가 유리하다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/olmocore3",
    "tags": [
      "MoE",
      "OpenSource",
      "LLMTraining"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-03-nngroup-empathy-mapping",
    "category": "design",
    "date": "2026-10-03",
    "title": "디자인 씽킹의 첫걸음, 공감 지도 제대로 만드는 법",
    "rawTitle": "Empathy Mapping: The First Step in Design Thinking",
    "summary": "NN/g가 말하기·생각·행동·감정 네 칸으로 사용자를 정리하는 공감 지도의 작성 단계와 흔한 실수를 정리했다.",
    "bodyHtml": "<p>NN/g가 디자인 씽킹의 첫 단계로 쓰이는 공감 지도(Empathy Map)의 작성법을 정리했다. 사용자에 대해 팀이 아는 내용을 한 장에 시각화해 공통 이해를 만드는 협업 도구로, 보통 네 개의 칸과 선택적 목표 칸으로 구성된다.</p><blockquote>&quot;공감 지도는 특정 사용자나 사용자 세그먼트에 대해 우리가 아는 바를 담아내는 협업형 시각화다.&quot;<cite>Nielsen Norman Group, Empathy Mapping</cite></blockquote><h3>왜 중요한가</h3><p>네 칸은 말하는 것(Says), 생각하는 것(Thinks), 하는 행동(Does), 느끼는 감정(Feels)이다. 말과 행동이 어긋나는 지점을 한눈에 드러내므로 리서치 결과를 팀이 같은 그림으로 읽게 해 준다. 다만 연구 근거 없이 가정을 채우거나, 한 번 만들고 방치하거나, 사용자 범위를 너무 넓게 잡아 상충하는 메모가 섞이면 효과가 사라진다.</p><h3>실무 적용</h3><p>범위와 대상 정의, 자료 수집, 개별 메모 작성, 군집화, 정리 순서로 진행하면 한 번의 워크숍으로 끝낼 수 있다. 메모마다 인터뷰 인용이나 관찰 기록 같은 근거를 붙여 두면 이후 의사결정에서 추적이 쉽다. 프로젝트 킥오프에서 만들고 리서치가 쌓일 때마다 갱신하는 살아 있는 문서로 운영하는 편이 좋다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-empathy-mapping/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: AI 공감 지도</a> — 같은 도구를 AI 보조로 만들 때의 활용과 한계를 다룬 글.</li><li><a href=\"https://www.nngroup.com/articles/democratize-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Democratize User Research</a> — 리서치 결과를 팀 전체가 쓰게 만드는 방법.</li></ul><h3>Wemeet의 관점</h3><p>공감 지도는 예쁜 산출물보다 팀이 같은 사용자를 떠올리게 만드는 대화가 본체다. Wemeet은 웹사이트 제작 초기에 고객사 담당자와 함께 짧게라도 지도를 채우며 &quot;누구를 위한 사이트인가&quot;를 합의하는 것이 이후 수정 횟수를 줄인다고 본다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/empathy-mapping/",
    "tags": [
      "EmpathyMap",
      "DesignThinking",
      "UXResearch"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-02-serge-bug-fixing-agent",
    "category": "ai",
    "date": "2026-10-02",
    "title": "허깅페이스의 버그 수정 에이전트 세르주 해부기",
    "rawTitle": "Anatomy of a bug-fixing agent",
    "summary": "허깅페이스가 Transformers 코드베이스의 테스트 실패를 매일 밤 검증·수정하는 에이전트 세르주의 구조와 비용을 공개했다.",
    "bodyHtml": "<p>허깅페이스가 Transformers 저장소의 버그를 자동으로 고치는 에이전트 세르주(Serge)의 내부 구조를 공개했다. 매일 밤 실패한 테스트를 모아 여섯 단계 파이프라인으로 재현·수정·검증하고, 통과한 패치만 메인테이너에게 PR로 올린다. 80일 동안 29건의 수정이 병합됐다고 밝혔다.</p><blockquote>&quot;가장 좋은 지점은 메인테이너를 대체하는 것이 아니라, 반복적이고 검증 가능한 일을 자동화하고 사람의 검토가 필요할 때만 넘기는 것이다.&quot;<cite>Hugging Face, Anatomy of a bug-fixing agent</cite></blockquote><h3>왜 중요한가</h3><p>수치가 구체적이다. 최근 2주 동안 117개 실패 그룹을 처리해 24건의 검증된 PR이 나왔고, 약 250달러가 들어 병합된 PR 한 건당 추론 비용은 약 43달러였다. 노이즈 필터링, GPU 재현, 기존 수정 이력 확인, 린트·타입 검사, 패치 전후 5회 테스트까지 단계마다 일찍 멈추도록 설계해 &quot;그럴듯한 패치&quot;보다 &quot;검증된 패치&quot;를 우선한다. 또 쿠버네티스 파드에는 깃허브 자격 증명이 없고 serge/ 브랜치에만 푸시할 수 있게 해 권한도 좁혔다.</p><h3>실무 적용</h3><p>에이전트를 도입할 때 모델 성능보다 검증 루프와 권한 경계를 먼저 설계하라는 교본에 가깝다. 재현 가능한 실패, 반복 가능한 수정, 사람이 승인하는 병합 지점이 있는 업무라면 야간 배치 형태로 비슷한 구조를 만들 수 있다. 건당 비용이 명확하니 도입 전에 기대 효과와 비교하기도 쉽다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/relore-repository-memory\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: relore 저장소 메모리</a> — 세르주가 기존 수정 이력을 확인할 때 쓰는 저장소 기억 도구를 소개한 글.</li><li><a href=\"https://www.nngroup.com/articles/ai-ux-debt/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Custodial Era of UX: Cleaning Up After AI</a> — AI가 만든 결과를 사람이 뒤처리하게 되는 비용을 짚은 반대편 시각.</li></ul><h3>Wemeet의 관점</h3><p>세르주가 보여주는 핵심은 에이전트의 똑똑함이 아니라 &quot;검증을 통과한 것만 사람에게 올린다&quot;는 설계다. 에이전트가 쏟아내는 결과를 사람이 전부 읽어야 한다면 속도는 오히려 비용이 된다. Wemeet은 고객사에 AI 자동화를 제안할 때 생성 단계만큼 검증과 승인 경로를 먼저 그려주는 쪽이 책임 있는 접근이라고 본다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/huggingface/anatomy-of-a-bug-fixing-agent",
    "tags": [
      "AIAgents",
      "HuggingFace",
      "DevTools"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-02-smashing-october-2026-wallpapers",
    "category": "design",
    "date": "2026-10-02",
    "title": "15년째 이어진 스매싱 월페이퍼, 10월은 가을",
    "rawTitle": "Under Autumn's Spell (October 2026 Wallpapers Edition)",
    "summary": "스매싱 매거진이 전 세계 디자이너의 창작물로 채운 10월 월페이퍼 모음을 공개했다. 15년 넘게 이어진 월간 프로젝트다.",
    "bodyHtml": "<p>스매싱 매거진이 2026년 10월 월페이퍼 모음 &quot;Under Autumn's Spell&quot;을 공개했다. 15년 넘게 이어진 월간 프로젝트로, 이번에는 20여 점의 작품이 안개 낀 아침, 붉고 노란 단풍, 핼러윈, 포근한 계절감을 담았다. 대부분 달력 포함·미포함 버전과 320x480부터 5120x2880까지 다양한 해상도로 내려받을 수 있다.</p><blockquote>&quot;10월은 전환의 달이다. 우리는 서서히 여름에서 가을로 미끄러져 들어간다.&quot;<cite>Smashing Magazine, October 2026 Wallpapers</cite></blockquote><h3>왜 중요한가</h3><p>이 시리즈의 가치는 결과물보다 운영 방식에 있다. 매체는 주제를 강제하지 않고 참여 디자이너에게 창작의 자유를 주며, 디자이너는 이 지면을 통해 작업을 공개하고 노출을 얻는다. 15년 넘게 매달 같은 형식을 지킨다는 점은 작은 커뮤니티 의식이 어떻게 브랜드 자산으로 쌓이는지 보여준다.</p><h3>실무 적용</h3><p>계절 캠페인이나 자체 콘텐츠 캘린더를 만들 때 참고할 만한 구조다. 해상도별·달력 유무별 산출물을 한 번에 제공하면 사용자가 자기 환경에 맞게 쓸 수 있고, 외부 창작자에게 열린 주제를 주면 내부에서는 만들기 어려운 다양성이 생긴다. 다만 개별 작품의 사용 조건은 각 디자이너 표기를 확인하고 써야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/building-tactile-ux-honoring-intentional-design-lottie/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Building Tactile UX With Lottie</a> — 애니메이터의 의도를 프레임 단위로 지키는 방법을 다룬 글.</li><li><a href=\"https://www.nngroup.com/articles/animation-purpose-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Animation&#39;s Purpose in UX</a> — 움직임은 피드백·상태 전환·공간 은유를 돕도록 절제해 써야 한다는 가이드.</li></ul><h3>Wemeet의 관점</h3><p>월페이퍼는 가벼운 콘텐츠처럼 보이지만, 꾸준한 형식과 열린 참여가 만드는 신뢰는 가볍지 않다. 브랜드 사이트도 화려한 한 번의 캠페인보다 작아도 매달 이어지는 리듬이 방문 이유를 만든다. Wemeet은 고객사에 콘텐츠를 제안할 때 규모보다 지속 가능한 운영 형식을 먼저 정하도록 권한다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/09/desktop-wallpaper-calendars-october-2026/",
    "tags": [
      "Wallpapers",
      "DesignCommunity",
      "ContentStrategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-01-gemini-4-argon-enterprise-coding",
    "category": "ai",
    "date": "2026-10-01",
    "title": "제미나이 4 아르곤, 엔터프라이즈 코딩에 승부수",
    "rawTitle": "Gemini 4 Argon: our next era of frontier intelligence",
    "summary": "구글이 백만 토큰 출력과 대규모 코드베이스 마이그레이션 성능을 앞세운 제미나이 4 아르곤을 공개했다. 사이버 방어 역량까지 담았다.",
    "bodyHtml": "<p>구글이 신규 프런티어 모델 제미나이 4 아르곤을 공개했다. 소프트웨어 엔지니어링, 기업 지식노동, 사이버 방어처럼 복잡하고 장기적인 작업에 초점을 맞췄다는 점이 기존 발표와 다르다. 출력 토큰 한도를 기존 6만4천에서 100만으로 늘려, 80만 줄이 넘는 대규모 코드베이스 마이그레이션 같은 작업을 단일 트래젝토리 안에서 처리할 수 있다고 밝혔다.</p><blockquote>&quot;안전한 프런티어 역량 공개는 단계적 접근과 정부와의 협력을 요구한다.&quot;<cite>Google, Gemini 4 Argon 발표문</cite></blockquote><h3>왜 중요한가</h3><p>벤치마크 수치가 두드러진다. 실무 소프트웨어 엔지니어링 과제인 DeepSWE v1.1에서 77.9%, 취약점 패치 과제인 CWE-bench v1에서 68%로 공동 1위를 기록했다. 동시에 일반 소비자가 아니라 신뢰 가능한 사이버 방어 담당자 대상의 Fairwind 프로그램으로 먼저 열었다는 점은, 역량이 클수록 공개 범위를 좁혀 리스크를 통제하겠다는 구글의 메시지로 읽힌다.</p><h3>실무 적용</h3><p>입력 토큰 100만 개 처리와 저렴해진 도입가(백만 입력 토큰당 2달러, 백만 출력 토큰당 10달러)는 레거시 코드베이스 전체를 한 번에 읽혀 리팩터링 계획을 세우거나, 긴 계약서·재무 문서를 통째로 분석시키는 워크플로우에 바로 쓸 수 있다는 뜻이다. 다만 아직 API 전면 공개 전이므로, 프롬프트 인젝션 방어나 자율 패치 같은 민감한 기능을 프로덕션에 바로 연결하기보다 안전 테스트 완료 공지를 기다리는 편이 낫다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/qgallouedec/open-source-good-intentions\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: The Road to Open Source Hell Is Paved With Good Intentions</a> — AI 에이전트가 양산하는 기여가 오히려 오픈소스 메인테이너의 시간을 갉아먹는다는 반대편 사례.</li></ul><h3>Wemeet의 관점</h3><p>제미나이 4 아르곤 같은 모델이 보여주는 방향은 에이전트가 대규모 코드베이스를 통째로 다룬다는 전제다. 반면 바로 옆 교차 참고 글이 말하듯, 에이전트가 만든 결과물을 검토할 사람의 시간은 늘지 않는다. Wemeet은 고객사에 대형 모델 도입을 권할 때 생성 능력뿐 아니라 누가, 얼마나 빨리 검증할 것인지까지 함께 설계해주는 편이 책임 있는 제안이라고 본다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/",
    "tags": [
      "Gemini",
      "GoogleAI",
      "EnterpriseAI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-10-01-component-part-roles-accessibility",
    "category": "design",
    "date": "2026-10-01",
    "title": "컴포넌트 '역할' 한 단어로 접근성까지 챙기기",
    "rawTitle": "Component and Part Roles as Composites of Behavior and Accessibility",
    "summary": "네이선 커티스는 피그마 역할 주석 하나가 키보드·ARIA·상태 관리까지 여러 플랫폼 구현을 한 번에 묶어준다고 제안한다.",
    "bodyHtml": "<p>디자이너 네이선 커티스가 디자인 시스템에서 ‘역할(role)’이라는 개념을 새롭게 제안했다. 비주얼은 완벽한데 인터랙션·포커스 관리·스크린리더 안내가 빠진 토글 버튼 사례에서 출발해, 피그마가 비헤이비어를 표현하지 못하는 구조적 한계를 지적한다. 그는 togglebutton 같은 역할 주석 하나가 시맨틱 요소 선택부터 키보드 조작, ARIA 속성, 레이블링까지 여덟 가지 개념을 한 번에 묶어준다고 설명한다.</p><blockquote>&quot;한 단어, 수많은 책무. 모든 플랫폼이 각자의 번역을 빚지고 있다.&quot;<cite>Nathan Curtis</cite></blockquote><h3>왜 중요한가</h3><p>디자인 토큰이 색상·간격 같은 시각 속성을 번들링했듯, ‘역할’은 비헤이비어와 접근성 요구사항을 번들링하는 새로운 단위다. 지금까지 디자이너와 개발자는 토글 버튼 하나를 만들 때마다 포커스 처리, 상태 관리, 스크린리더 레이블을 플랫폼별로 따로 정의해왔는데, 이 중복 작업이 접근성 누락의 주된 원인이었다. 역할 어휘를 표준화하면 디자인 산출물 자체가 접근성 계약서 역할을 하게 된다.</p><h3>실무 적용</h3><p>피그마 Dev Mode에서 컴포넌트 레이어에 role:togglebutton, role:indicator 같은 라벨을 붙이면, 코드 생성기가 리액트에서는 aria-pressed가 달린 button을, iOS에서는 SwiftUI 토글을, 안드로이드에서는 Compose 토글러블을 자동으로 뽑아낼 수 있다. 디자인 시스템팀이라면 역할 어휘집(대략 100~150개 수준)부터 정의하고, 이를 코드 생성 파이프라인과 연결하는 로드맵을 검토할 만하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/web-ux-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Web UX: Study Guide</a> — 웹 UX 리서치 아티클·영상을 13개 주제로 정리한 참고 가이드.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet이 디자인 시스템을 구축할 때도 비주얼 스펙은 꼼꼼히 챙기지만 접근성 요구사항은 QA 단계에서야 확인하는 경우가 많았다. 역할 기반 주석 체계는 디자인 단계에서부터 접근성을 강제하는 구조라, 다음 프로젝트부터는 컴포넌트 명명 규칙에 역할 어휘를 섞어보는 실험을 해볼 가치가 있다.</p>",
    "source": "Nathan Curtis",
    "sourceUrl": "https://nathanacurtis.substack.com/p/component-and-part-roles-as-composites",
    "tags": [
      "DesignSystems",
      "Accessibility",
      "Figma"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-30-openai-devday-2026-recap",
    "category": "ai",
    "date": "2026-09-30",
    "title": "오픈AI, 데브데이서 챗봇 넘어 에이전트로 승부수",
    "rawTitle": "DevDay 2026 Recap",
    "summary": "오픈AI가 데브데이 2026에서 GPT-6.1 Sol과 상시 작동 에이전트 닷츠 등 20여 개 신기능을 한꺼번에 공개했다.",
    "bodyHtml": "<p>오픈AI가 데브데이 2026에서 20개가 넘는 발표를 쏟아내며 챗봇을 넘어 &quot;일을 대신 처리하는 소프트웨어&quot;로 방향을 틀었다. 핵심은 두 가지다. 기존 GPT-6 Sol보다 에이전틱 코딩과 컴퓨터 사용에 강한 GPT-6.1 Sol을 표준 가격의 5분의 1 수준에 내놓았고, Pro·비즈니스 프리미엄 사용자에게는 목표만 주면 클라우드 컴퓨터와 브라우저를 배정받아 24시간 일하는 에이전트 &quot;닷츠&quot;를 공개했다.</p><blockquote>&quot;플러그인 익스텐션으로 챗GPT와 코덱스 안에 에디터나 대시보드, 작업 공간 전체를 만들 수 있다.&quot;<cite>Sam Altman, OpenAI DevDay 2026</cite></blockquote><h3>왜 중요한가</h3><p>이번 발표의 무게중심은 모델 성능이 아니라 &quot;챗GPT를 플랫폼으로 만들겠다&quot;는 선언에 있다. 플러그인 익스텐션이 열리면 서드파티 개발자가 챗GPT 안에 네이티브 앱을 얹을 수 있게 되는데, 이는 앱스토어처럼 오픈AI 생태계 안에서 유통·과금까지 통제하겠다는 뜻이다. 같은 주 GPT-6.1 Astra는 안전 기준 미달로 출시가 보류돼, 확장 속도와 안전 검증 사이의 긴장도 함께 드러났다.</p><h3>실무 적용</h3><p>에이전트에게 &quot;상시 권한&quot;을 주는 방향은 이제 업계 공통 흐름이다. 웹·서비스를 만드는 입장에서는 자사 데이터와 API를 이런 외부 에이전트에게 얼마나, 어떤 범위로 열어줄지 정책을 미리 정해둘 필요가 있다. 에이전트가 실행 결과까지 책임지는 구조로 바뀌는 만큼, 로그·권한 회수·오작동 롤백 절차를 프로덕트 설계 단계에서부터 챙겨야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/gemini-app-now-on-windows/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: The Gemini app is now available for Windows</a> — 구글도 같은 시기 제미나이 데스크톱 앱을 윈도우로 확장하며 상시 접근성 경쟁에 가세.</li><li><a href=\"https://huggingface.co/blog/nvidia/how-to-use-nvidia-warp-and-mjwarp\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: How to Use NVIDIA Warp and MjWarp</a> — 에이전트·로봇 학습을 GPU 대규모 병렬 시뮬레이션으로 가속하는 실무 가이드.</li></ul><h3>Wemeet의 관점</h3><p>상시 작동 에이전트가 표준이 되면, 웹사이트는 사람 방문자만이 아니라 이런 에이전트가 읽고 조작하기 쉬운 구조인지도 평가받게 된다. Wemeet은 고객사 사이트를 설계할 때부터 명확한 시맨틱 마크업과 API 문서화를 함께 권장해왔는데, 이는 SEO뿐 아니라 에이전트 친화성 측면에서도 선제 투자가 될 전망이다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/devday-2026-recap/",
    "tags": [
      "OpenAI",
      "AIAgents",
      "DevDay"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-30-container-queries-vs-media-queries",
    "category": "design",
    "date": "2026-09-30",
    "title": "컨테이너 쿼리를 미디어 쿼리처럼 쓰지 마세요",
    "rawTitle": "Stop Treating CSS Container Queries Like Traditional Media Queries",
    "summary": "CSS 컨테이너 쿼리는 브라우저 지원률 94%에도 실사용률은 41%에 그친다. 미디어 쿼리와 역할이 다르다는 점부터 짚어야 한다.",
    "bodyHtml": "<p>스매싱 매거진이 CSS 컨테이너 쿼리와 미디어 쿼리를 같은 도구의 다른 문법 정도로 오해하는 경향을 짚었다. 브라우저 지원률이 94%에 달함에도 실제 사용률은 41.4%에 머무는 이유를 두 쿼리의 &quot;관찰 대상&quot;이 다르다는 데서 찾는다. 미디어 쿼리는 뷰포트라는 페이지 전체 단위를, 컨테이너 쿼리는 부모 컨테이너라는 컴포넌트 단위를 관찰한다는 것이다.</p><blockquote>&quot;미디어 쿼리는 사실 아는 게 별로 없다.&quot;<cite>Kevin Powell, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>같은 문법처럼 보이는 두 기능을 혼용하면 재사용 가능한 컴포넌트를 만들겠다는 애초의 목표가 흔들린다. 컨테이너 쿼리는 래퍼 요소가 필요하고 블록 크기 기준 쿼리 시 레이아웃이 무너질 수 있으며 커스텀 속성을 쿼리 조건에 쓸 수 없다는 제약도 있다. 이런 트레이드오프를 모르고 도입하면 오히려 디버깅 비용이 늘어난다.</p><h3>실무 적용</h3><p>원칙은 명확하다. 페이지 전역 레이아웃은 미디어 쿼리로, 사이드바·카드처럼 여러 컨텍스트에 반복 배치되는 컴포넌트는 컨테이너 쿼리로 나눠 담당시킨다. cqi 같은 컨테이너 단위로 컴포넌트 내부 타이포그래피를 조정하거나 flex-wrap 여부를 감지하는 기능은 미디어 쿼리로는 흉내 낼 수 없는 영역이라 이 구분을 지켜야 실제 이점을 가져간다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/how-baseline-can-help-ship-less-javascript/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How Baseline Can Help You Ship Less JavaScript</a> — Baseline 지표로 이제 라이브러리 없이 바로 써도 되는 브라우저 내장 기능을 가려내는 법.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet이 만드는 랜딩페이지와 대시보드는 같은 카드·배너 컴포넌트가 사이드바, 본문, 모달 등 폭이 제각각인 자리에 반복 배치되는 구조가 많다. 이런 프로젝트에서는 컨테이너 쿼리 도입 여부가 유지보수 비용을 좌우한다. 뷰포트 기준 브레이크포인트만 늘려온 기존 코드베이스라면, 컴포넌트 단위로 반응형을 다시 설계하는 리팩터링을 검토할 시점이다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/09/stop-treating-css-container-queries-traditional-media-queries/",
    "tags": [
      "CSS",
      "ContainerQueries",
      "ResponsiveDesign"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-29-ai-cannot-stand-behind-article",
    "category": "design",
    "date": "2026-09-29",
    "title": "AI는 글을 쓸 수 있지만 책임지지는 못한다",
    "rawTitle": "AI Can Help Write an Article, but It Can't Stand Behind It",
    "summary": "NN/g가 자사 편집 과정의 AI 사용 범위를 공개했다. 문장 정리와 의심 지점 표시는 AI가, 발행 여부와 책임은 사람이 맡는다.",
    "bodyHtml": "<p>닐슨노먼그룹(NN/g)의 랄루카 부디우가 자사 편집 과정에서 AI를 어디까지 쓰는지 공개했다. 초고의 명료성과 간결성 개선, 글자 수 제한에 맞춘 요약 생성, 기존 콘텐츠의 포맷 변환, 사실관계와 논리 비약이 의심되는 지점 표시까지가 AI의 몫이다. 반대로 이 주장이 발행할 만한가, 논거가 타당한가를 판단하는 최종 권한과 책임은 전부 사람에게 남긴다.</p><blockquote>&quot;AI가 우리 글에 단어와 일부 아이디어를 보탤 수는 있지만, 편집 판단의 책임은 여전히 사람에게 있다.&quot;<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>AI 활용을 밝히는 글은 많지만, 대부분 &quot;보조적으로 썼다&quot; 수준에서 멈춘다. NN/g의 설명이 다른 지점은 역할을 공정 단위로 쪼갰다는 데 있다. 특히 AI가 사실 오류를 &apos;표시&apos;할 수는 있어도 &apos;보증&apos;하지는 못한다고 선을 그은 대목이 중요하다. 표시된 항목은 결국 저자나 편집자가 원 출처로 돌아가 확인해야 하며, 이 확인 단계를 생략하면 AI 도입이 검증 비용을 줄이는 게 아니라 숨기게 된다.</p><h3>실무 적용</h3><p>팀에 AI 글쓰기 정책을 세울 때 &quot;써도 되는가&quot;를 논의하기보다 공정별 허용 범위 표를 만드는 편이 실효성이 높다. 초안 다듬기·요약·포맷 변환은 허용, 주장 생성과 사실 확정은 금지, 지적된 오류는 반드시 원문 대조 후 반영으로 구분하면 리뷰 기준이 명확해진다. 발행물에는 최종 책임자 이름을 남기는 것만으로도 품질 하한선이 올라간다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/disclose-ai-paced/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: When Should You Disclose AI Use? The PACED Framework</a> — AI 사용 고지 여부를 다섯 가지 기준으로 판단하는 프레임워크.</li><li><a href=\"https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: New EU Guidelines For AI Labelling</a> — AI 생성물 표기에 관한 EU 가이드라인 정리.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사 콘텐츠 작업에서 AI를 &apos;속도 도구&apos;가 아니라 &apos;초안 도구&apos;로 한정해 쓴다. 초안이 빨라지는 만큼 검수 시간을 줄이면 오히려 손해라는 판단이다. 웹사이트 문구 하나가 문의 전환과 신뢰도를 좌우하는 상황에서, 최종 문장에 대한 책임 소재가 불분명한 프로세스는 비용 절감이 아니라 리스크 이전일 뿐이다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-editorial-process/",
    "tags": [
      "AI Ethics",
      "Content Design",
      "Editorial"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-29-yodas-v3-open-voice-dataset",
    "category": "ai",
    "date": "2026-09-29",
    "title": "110만 시간 오픈 음성 데이터셋 YODAS v3 공개",
    "summary": "ESPnet 팀이 100개 넘는 언어, 110만 시간 규모의 48kHz 음성 데이터셋을 CC BY 3.0으로 공개했다.",
    "rawTitle": "YODAS v3: A 1 Million Hour Dataset for the Next Generation of Open Voice AI Research",
    "bodyHtml": "<p>ESPnet 팀이 음성 데이터셋 YODAS의 세 번째 버전을 허깅페이스에 공개했다. 규모는 110만 시간으로 1세대(약 37만 시간)의 세 배이며, 100개가 넘는 언어를 담고 그중 34개 언어는 1,000시간 이상을 확보했다. 라이선스는 CC BY 3.0, OPUS 포맷 기준 용량은 60TB다. 전량이 48kHz로 배포되고 92%가 실효 32kHz 이상이며, 70%는 복수 채널을 포함한다.</p><blockquote>&quot;오늘날 AI 연구에서 진짜 왕을 만드는 것은 학습 데이터다.&quot;<cite>Hugging Face, YODAS v3</cite></blockquote><h3>왜 중요한가</h3><p>기존 공개 음성 데이터는 인식(ASR) 용도에 맞춰 16kHz로 다운샘플된 경우가 많아, 음성 합성이나 오디오 향상·코덱 학습에는 쓰기 어려웠다. YODAS v3가 48kHz 원본 품질과 다채널 데이터를 유지한 것은 하나의 데이터셋으로 인식·합성·향상·공간 음향까지 다룰 수 있다는 뜻이다. 공개 자료만으로 Whisper급(68만 시간 이상) 모델을 처음부터 학습할 수 있는 규모라는 점도 의미가 크다.</p><h3>실무 적용</h3><p>전체를 내려받을 필요는 없다. 대상 언어와 채널 조건으로 서브셋을 먼저 추려 수십 GB 단위로 시작하는 편이 현실적이다. 단어·발화 단위 타임스탬프가 포함되어 있어 자막 정렬이나 구간 검색 기능을 붙이기 쉽고, CC BY 3.0이므로 상업 활용 시 출처 표기 의무를 배포물에 반영해야 한다. 한국어처럼 상대적으로 데이터가 적은 언어는 확보 시간부터 확인한 뒤 계획을 세우는 것이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/CohereLabs/cohere-transcribe-03-2026-release\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Introducing Cohere-transcribe</a> — 50만 시간 규모로 학습한 2B 음성 인식 모델을 Apache 2.0으로 공개했다.</li><li><a href=\"https://huggingface.co/blog/nvidia/magpie-tts-multilingual-voice-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: NVIDIA Magpie TTS Multilingual</a> — 저지연 다국어 음성 에이전트를 오픈 웨이트로 구축하는 접근.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 기능을 검토할 때 모델 성능보다 데이터의 언어 분포를 먼저 본다. 영어 벤치마크 수치가 좋아도 한국어 실사용에서 무너지는 사례를 반복해 봤기 때문이다. 이런 대형 공개 데이터셋의 실질적 가치는 &apos;직접 학습&apos;보다 &apos;평가셋 확보&apos;에 있다. 도입 전 우리 서비스 환경과 닮은 구간을 뽑아 비교 테스트를 돌리는 것이 훨씬 빠른 의사결정 경로다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/espnet/yodasv3",
    "tags": [
      "Speech AI",
      "Open Dataset",
      "Multilingual"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-28-designing-ai-products-guide",
    "category": "design",
    "date": "2026-09-28",
    "title": "AI부터 붙이지 마라 — NN/g의 AI 제품 설계 가이드",
    "rawTitle": "Designing AI Products and Features: Study Guide",
    "summary": "NN/g가 AI 제품·기능 설계 자료를 5개 축으로 묶었다. 기술이 아니라 사용자 문제에서 출발해야 가치가 생긴다는 것이 핵심이다.",
    "bodyHtml": "<p>닐슨노먼그룹(NN/g)이 &quot;Designing AI Products and Features&quot; 스터디 가이드를 공개했다. 저자 태너 콜러는 전략과 가치 제안, 프롬프트 작성 지원, 제품 유형별 권고, AI 제품 설계의 현재 상태, 팟캐스트의 5개 축으로 자사 자료를 정리했다. 가이드의 출발점은 단순하다. 화면에 AI를 얹는 행위 자체가 가치를 만들어주지는 않는다는 것이다.</p><blockquote>&quot;기업은 AI가 가치를 만들어주리라 기대하는 대신, AI 도입이 제공하는 가치를 앞세워야 한다.&quot;<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>지난 2년간의 AI 기능 러시는 대부분 &quot;기술 우선&quot; 순서로 진행됐다. 모델을 먼저 확보하고 붙일 자리를 찾는 방식인데, 이 순서에서는 사용자가 원래 겪던 문제와 기능이 어긋나기 쉽다. 가이드가 프롬프트 작성 지원을 독립 축으로 둔 이유도 같다. 사용자는 대체로 무엇을 물어야 하는지, 이 AI가 무엇까지 할 수 있는지 모른 채 빈 입력창을 마주하기 때문이다.</p><h3>실무 적용</h3><p>기획 단계에서 &quot;AI로 무엇을 할까&quot; 대신 &quot;지금 사용자가 가장 오래 막히는 지점은 어디인가&quot;를 먼저 문서화하면 기능 목록이 확 줄어든다. 빈 입력창에는 실제 데이터에 기반한 예시 프롬프트를 3~4개 노출하고, 결과 화면에는 재요청·수정 경로를 반드시 남겨야 한다. 챗봇·요약·검색처럼 제품 유형별로 실패 양상이 다르므로, 유형에 맞는 권고를 따로 적용하는 편이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/test-earlier-with-ai/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Test Complex Interactions Earlier with AI Prototyping</a> — AI 프로토타이핑으로 복잡한 인터랙션을 더 이른 단계에서 검증하는 방법.</li><li><a href=\"https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Death Of The Button</a> — 클릭 중심 UI가 의도 기반 경험으로 옮겨갈 때 디자이너의 역할 변화를 다룬 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능 제안을 받을 때 &quot;이 기능을 빼면 사용자가 무엇을 잃는가&quot;를 먼저 묻는다. 답이 곧바로 나오지 않으면 그 기능은 가치가 아니라 홍보 문구일 가능성이 크다. 웹사이트 제작에서도 마찬가지다. AI 챗봇 하나를 붙이는 것보다, 문의 전환을 막는 폼과 정보 구조를 고치는 편이 성과가 훨씬 빠르게 나온다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/designing-ai-study-guide/",
    "tags": [
      "AI UX",
      "Product Design",
      "UX Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-28-gemini-live-avatar",
    "category": "ai",
    "date": "2026-09-28",
    "title": "표정까지 실시간 — 제미나이 3.8 라이브 아바타 출시",
    "rawTitle": "Introducing Gemini 3.8 Live with Live Avatar",
    "summary": "구글이 실시간 영상 생성과 음성을 결합한 Live Avatar를 제미나이 엔터프라이즈에 정식 출시했다. 97개 언어 립싱크를 지원한다.",
    "bodyHtml": "<p>구글이 9월 24일 &quot;Gemini 3.8 Live with Live Avatar&quot;를 발표했다. 음성 대화에 준실시간 영상 생성을 결합해, 대화하는 상대의 얼굴과 표정이 화면에 함께 나타나는 형태다. 제미나이 엔터프라이즈에서 정식 출시(GA)됐고, 97개 언어에서 립싱크가 맞물리며 대화 중 언어를 바꿔도 이어진다. 참조 이미지로 아바타를 직접 만들 수 있고, 생성된 영상에는 SynthID 워터마크가 들어간다.</p><blockquote>&quot;제미나이의 대화형 AI에 준실시간 시각적 현존감을 더한다.&quot;<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>주목할 부분은 아바타의 외형보다 대화 운영 방식이다. 도구 호출을 백그라운드에서 비동기로 처리해, 데이터를 조회하는 동안에도 대화가 끊기지 않는다. 음성 AI의 최대 약점이던 &quot;처리 중 침묵&quot;을 구조적으로 덮는 설계다. 시각·음성 입력을 동시에 받아 자연스러운 발화 순서 교대까지 다루기 시작했다는 점에서, 상담·교육 같은 대면형 업무가 첫 적용 대상이 될 가능성이 크다.</p><h3>실무 적용</h3><p>웹·앱에 도입한다면 아바타를 전면에 세우기보다, 복잡한 절차 안내나 다국어 응대처럼 실패 비용이 큰 구간에 한정해 투입하는 편이 낫다. 얼굴이 붙으면 사용자의 기대치가 급격히 올라가므로, 모델이 모르는 것을 모른다고 말하는 대본을 먼저 마련해야 한다. 아바타 생성용 참조 이미지와 음성의 권리 확보, 그리고 AI 생성물임을 화면에 명시하는 표기도 기획 단계에서 함께 정리할 항목이다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-text-to-speech/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Gemini 3.8 text-to-speech says hello</a> — 100개 이상 언어와 2,000여 개 음색을 제공하는 신규 TTS 모델 2종을 제미나이 API·AI 스튜디오에 공개.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/research/google-beam-expansion/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Google Beam expands with new regions, partners, and customers</a> — 3D 원격 회의 플랫폼 빔을 5개국으로 확대, 실재감 기술의 상용화 흐름을 보여준다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 아바타를 &quot;사람 대체&quot;가 아니라 &quot;대기 시간 제거&quot; 기술로 본다. 고객이 불만을 갖는 지점은 대개 담당자가 없다는 사실이 아니라, 답을 받기까지 걸리는 시간이다. 다만 웹사이트에 얼굴을 띄우는 선택은 브랜드 인격을 고정시키는 결정이기도 하다. 톤·표정·목소리를 정하지 않은 채 기술만 먼저 붙이면, 정성껏 만든 브랜드 이미지가 기본 아바타에 끌려간다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-with-live-avatar/",
    "tags": [
      "Gemini",
      "Voice AI",
      "Avatar"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-27-ai-mental-models-study-guide",
    "category": "design",
    "date": "2026-09-27",
    "title": "AI를 오해하는 사용자, NN/g의 멘탈 모델 정리",
    "rawTitle": "How AI Works and How Users Think About It: Study Guide",
    "summary": "NN/g가 AI 작동 원리와 사용자 멘탈 모델 연구를 6개 주제로 묶었다. 정확한 멘탈 모델이 효율을 높이고 문제를 줄인다는 것이 핵심이다.",
    "bodyHtml": "<p>닐슨노먼그룹(NN/g)이 9월 25일 &quot;How AI Works and How Users Think About It&quot; 스터디 가이드를 공개했다. AI의 작동 원리와 사용자가 그 원리를 어떻게 상상하는지를 다룬 자사 연구 32편을 6개 주제로 묶은 큐레이션이다. 저자 태너 콜러는 정확한 멘탈 모델이 작업 효율을 높이고 사고를 줄인다는 전제에서, 설계자가 알아야 할 AI 지식과 사용자가 실제로 품는 오해를 나란히 놓는다.</p><blockquote>&quot;AI가 사용자를 이해하는 것처럼 보일수록, 사용자는 그것을 더 신뢰하고 인간적인 속성을 투영한다.&quot;<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>가이드의 6개 축은 AI 작동 원리, 대화·프롬프트 작성 패턴, 신뢰와 의인화, 정보 탐색 행동, AI UI의 이해와 수용, 그리고 팟캐스트다. 눈여겨볼 지점은 &quot;신뢰와 의인화&quot;가 별도 축으로 독립했다는 사실이다. 환각이나 아첨(sycophancy) 같은 모델의 결함이 UX 문제로 번지는 경로가, 결국 사용자가 모델의 능력을 과대평가하는 멘탈 모델에서 시작된다는 관점이 자리를 잡은 것이다.</p><h3>실무 적용</h3><p>AI 기능을 붙일 때 &quot;무엇을 할 수 있다&quot;만 적고 &quot;무엇을 못 한다&quot;를 빼먹으면, 사용자는 빈칸을 자기 상상으로 채운다. 온보딩 문구·빈 상태·오류 메시지에 모델의 한계와 데이터 범위를 한 줄씩 명시하는 것이 가장 값싼 개선이다. 또 사용성 테스트 대본에 &quot;이 기능이 내부에서 어떻게 동작한다고 생각하나요?&quot;를 넣어, 과제 성공률과 별개로 멘탈 모델의 정확도를 따로 측정할 필요가 있다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/artificial-intelligence-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Artificial Intelligence: Glossary</a> — 토큰·파인튜닝·에이전트 등 팀 내 용어 정의를 맞추는 기준선.</li><li><a href=\"https://www.nngroup.com/articles/crafting-ai-explanations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Crafting AI Explanations</a> — 결과의 근거를 어떻게 설명하면 사용자의 기대치가 현실과 맞춰지는지 정리한 글.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 가이드를 &quot;AI 기능 리뷰 체크리스트&quot;로 읽는다. 화면을 검수할 때 시각 위계와 카피만 보지 말고, 이 화면이 사용자에게 심어줄 AI에 대한 인상까지 함께 점검하자는 뜻이다. 과장된 인상은 단기 전환율을 올리지만, 첫 오답 한 번에 신뢰가 무너지며 되돌리기 어렵다. 결국 정직한 한계 표기가 장기 리텐션의 조건이다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-functionality-study-guide/",
    "tags": [
      "AI UX",
      "Mental Models",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-27-project-suncatcher-orbit-test",
    "category": "ai",
    "date": "2026-09-27",
    "title": "구글, AI 연산을 우주로 — 선캐처 첫 궤도 시험",
    "rawTitle": "Behind Project Suncatcher, our moonshot to put AI in space",
    "summary": "구글이 TPU를 실은 시험 위성을 스페이스X 편으로 띄운다. 저궤도 태양광은 지상의 최대 8배, 2027년엔 위성 간 레이저 통신을 검증한다.",
    "bodyHtml": "<p>구글이 9월 24일 &quot;프로젝트 선캐처(Project Suncatcher)&quot;의 첫 궤도 시험을 앞두고 개발 뒷이야기를 공개했다. 태양광으로 구동되는 위성에 자사 TPU를 실어 우주에서 머신러닝 연산을 돌린다는 구상으로, 시험 위성은 플래닛(Planet)과 공동 개발해 스페이스X 트랜스포터-18 라이드셰어 편으로 발사된다. 저궤도에서는 햇빛이 거의 끊기지 않아 지상 대비 최대 8배의 태양광 발전이 가능하다는 것이 출발점이다.</p><blockquote>&quot;궁극적으로는 여러 위성 군집을 서로 연결해, 궤도상에서 더 큰 AI 워크로드를 처리하게 만들 수도 있다.&quot;<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>이번 발사의 목적은 성능 자랑이 아니라 물리적 생존 확인이다. 로켓은 기체 전체에 10G의 지속 가속을, 개별 부품에는 50~100G를 가하고 궤도에서는 방사선과 극단적 온도가 기다린다. 구글은 UC 데이비스 크로커 원자력연구소에서 트릴리움 TPU가 5년 임무 상당의 방사선량을 넘겨도 버티는 것을 확인했다고 밝혔다. 다음 관문은 2027년, 위성 두 기 사이의 레이저 통신 검증이다.</p><h3>실무 적용</h3><p>제품 팀에게 당장 바뀌는 것은 없지만, 신호는 분명하다. AI 인프라 경쟁의 병목이 칩 성능에서 전력과 냉각으로 옮겨갔다는 것이다. 지상 데이터센터의 전력 단가와 입지 제약이 곧 추론 비용에 반영된다면, 모델을 키우는 선택과 양자화·경량화로 같은 품질을 싸게 내는 선택의 손익 계산도 달라진다. 지금 설계 단계에서 추론 비용 가정을 문서로 남겨두는 팀이 나중에 유리하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/basecompute/local-inference-benchmarks-computearena\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Compute:Arena — Measuring Local Inference Across Models, Quants, Chips, and Runtimes</a> — 같은 모델도 양자화와 칩·런타임에 따라 성능이 갈린다는 것을 공개 리더보드로 측정한 사례.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/research/google-project-suncatcher/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Meet Project Suncatcher</a> — 위성 군집 설계와 TPU 방사선 내성 초기 연구를 담은 2025년 11월 최초 발표.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 선캐처를 마케팅용 문샷으로만 보지 않는다. 연산을 태양 근처로 보내겠다는 발상 자체가, 현재의 AI 전력 수요가 지상에서 감당하기 어려운 궤적에 있다는 업계의 자백에 가깝다. 우주가 답이 될지는 2027년 레이저 통신 시험 이후에야 가늠할 수 있고, 그때까지 현실적인 선지는 더 작고 효율적인 모델이다. 화려한 로드맵보다 오늘의 토큰 단가를 먼저 보자.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/google-research/google-project-suncatcher-facts/",
    "tags": [
      "Google",
      "TPU",
      "AI Infrastructure"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-26-ai-disclosure-paced",
    "category": "design",
    "date": "2026-09-26",
    "title": "AI 사용, 언제 밝혀야 하나: PACED 기준",
    "rawTitle": "When Should You Disclose AI Use? The PACED Framework",
    "summary": "NN/g가 AI 사용 고지를 판단하는 PACED 프레임워크를 제시했다. 밝히면 신뢰가 깎이고 숨기다 들키면 더 깎이는 역설이 출발점이다.",
    "bodyHtml": "<p>닐슨 노먼 그룹이 \"AI를 썼다고 밝혀야 하는가\"를 상황별로 판단하는 PACED 프레임워크를 공개했다. 결론부터가 통념과 어긋난다. 고지 여부에 대한 연구 결과가 일관되지 않아 보편적인 규칙은 없고, 어떤 연구에서는 고지가 신뢰 평가를 떨어뜨렸으며 어떤 연구에서는 측정 가능한 차이가 없었다는 것이다. 그래서 필요한 건 규칙이 아니라 판단 기준이라는 게 글의 출발점이다.</p><blockquote>\"사람들은 AI 사용을 밝힌 개인이나 기업을, 아무 말도 하지 않은 쪽보다 덜 신뢰했다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>이것이 이른바 고지의 역설이다. 사용자는 AI 사용을 밝혀달라고 말하면서도, 막상 밝힌 콘텐츠에는 감점을 준다. 다만 같은 연구에서 가장 낮은 신뢰를 받은 쪽은 숨기다 들킨 경우였다. 즉 침묵은 단기적으로 유리해 보이지만 적발 위험을 깔고 가는 선택이고, 고지는 초기 비용을 내고 그 위험을 없애는 선택이다. PACED는 이 손익을 다섯 축으로 쪼갠다. 법·플랫폼 규정(Policy), 청중의 기존 AI 인식(Audience), 인간의 기여가 얼마나 중요한 콘텐츠인가(Context), 사용자가 고지를 기대하는가(Expectations), AI가 실제로 얼마나 개입했는가(Degree)다.</p><h3>실무 적용</h3><p>실무에서 가장 쓸모 있는 갈래는 Context 축이다. 추천사·사과문·창작물처럼 사람 대 사람의 성격이 강한 콘텐츠일수록 고지에 대한 반발이 크고, 정보성·거래성 콘텐츠에서는 반발이 약하다. 그러니 사이트 전체에 일괄 배너를 다는 방식보다, 콘텐츠 유형별로 기준을 나누는 편이 낫다. 맞춤법 교정이나 코드 보조처럼 개입 정도가 낮은 작업까지 전부 표기하면 고지 자체가 소음이 되어 정작 중요한 고지의 신호값을 깎아먹는다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-functionality-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How AI Works and How Users Think About It</a> — 사용자가 AI의 작동 방식을 어떻게 이해하고 오해하는지, 신뢰와 채택이 그 멘털 모델에 어떻게 묶이는지 모은 학습 가이드다.</li><li><a href=\"https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Death Of The Button</a> — 인터페이스가 AI 뒤로 숨을수록 사용자가 무엇이 자동으로 결정됐는지 알기 어려워진다는 문제를 다룬 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고지를 윤리 문제보다 정보 설계 문제로 본다. 핵심 질문은 \"밝힐 것인가\"가 아니라 \"이 독자가 이 글을 판단하는 데 AI 개입 사실이 필요한가\"이기 때문이다. 웹사이트 제작에서도 마찬가지다. 고객 후기나 브랜드 서사처럼 사람의 목소리가 값어치인 영역은 AI 초안을 쓰더라도 사람이 다시 쓰는 편이 안전하고, 제품 사양이나 FAQ처럼 사실 전달이 목적인 영역은 표기보다 정확도 검증에 품을 들이는 게 낫다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/disclose-ai-paced/",
    "tags": [
      "ai-ux",
      "trust",
      "content-strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-26-lerobot-humanoids",
    "category": "ai",
    "date": "2026-09-26",
    "title": "휴머노이드가 오픈소스 스택에 올라탔다",
    "rawTitle": "Bringing Humanoids to LeRobot",
    "summary": "허깅페이스 LeRobot이 휴머노이드 지원을 추가했다. 정책이 모션 토큰을 내면 빠른 전신 제어기가 관절 명령으로 푸는 2단 구조다.",
    "bodyHtml": "<p>허깅페이스의 오픈소스 로봇 학습 라이브러리 LeRobot이 휴머노이드 지원을 정식으로 추가했다. 팔 하나를 움직이는 것과 두 발로 선 몸 전체를 움직이는 것은 난이도가 다르다는 게 출발점이다. 그래서 학습된 정책이 관절을 직접 때리는 대신, 정책과 로봇 사이에 빠른 전신 제어기를 한 겹 끼워 넣는 2단 구조를 택했다.</p><blockquote>\"정책은 압축된 모션 토큰을 예측하고, 제어기가 이를 동역학적으로 실행 가능한 관절 목표로 바꾼다.\"<cite>LeRobot / Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>이 구조 덕분에 시각-언어-행동(VLA) 정책은 균형 유지 같은 물리 문제를 떠안지 않고 \"무엇을 할 것인가\"에만 집중한다. 구현은 4200만 파라미터 모션 인코더 SONIC이 VR 원격조작 동작을 64차원 양자화 토큰으로 바꾸고, π0.5 정책이 언어·카메라·로봇 상태로부터 그 토큰을 예측하는 식이다. 캔을 집어 옮기는 과제는 원격조작 100여 에피소드, 약 71분 분량 데이터로 H100 4장에서 1만 2천 스텝을 학습시켜 만들었다. 하드웨어 폭도 넓다. 유니트리 G1이 주 플랫폼이지만, 부품값 약 2500달러의 12자유도 3D 프린팅 이족보행 로봇과 약 500유로짜리 건식 구동 손 HOPEJr까지 같은 스택에 얹힌다.</p><h3>실무 적용</h3><p>주목할 숫자는 성능이 아니라 데이터 요구량이다. 함께 공개된 OpenHLM 벤치마크에서는 과제당 시연 40개 언저리에서 성능이 포화한다고 보고했다. 수천 번 반복해야 한다는 통념과 달리, 잘 설계된 표현을 쓰면 한 사람이 하루에 모을 수 있는 분량으로도 과제 하나가 성립한다는 뜻이다. 소프트웨어 팀이 로봇을 다루는 방식도 이와 함께 바뀐다. 데이터셋과 정책이 모델 허브에 올라가고 버전과 평가가 따라붙으면, 로봇 개발은 기구 설계보다 데이터 파이프라인 운영에 가까워진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Introducing Gemini Robotics ER 2</a> — 로봇의 상위 판단을 맡는 체화 추론 모델로, 다중 로봇 협업과 1초 미만 지연을 내세운 폐쇄형 진영의 접근이다.</li><li><a href=\"https://huggingface.co/blog/lerobot-release-v060\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LeRobot v0.6.0</a> — 휴머노이드 지원에 앞서 VLM 기반 데이터셋 자동 주석과 데이터 로딩 속도 개선을 담은 직전 릴리스다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표를 로봇 뉴스가 아니라 오픈소스 전략의 사례로 읽는다. 거대 모델 경쟁이 막대한 자본 싸움이 된 반면, 로봇 쪽은 아직 표준 스택이 비어 있고 그 빈자리를 라이브러리와 데이터 포맷이 먼저 채우고 있다. 웹에서 프레임워크가 표준을 정했듯, 체화 AI에서도 정책·데이터셋을 어디에 어떤 형식으로 올리느냐가 판을 정할 가능성이 크다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nepyope/bringing-humanoids-to-lerobot",
    "tags": [
      "robotics",
      "open-source",
      "vla"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-25-generating-code-from-specs",
    "category": "design",
    "date": "2026-09-25",
    "title": "스펙에서 컴포넌트 코드가 자동으로 나온다면",
    "rawTitle": "Generating Code from Specs",
    "summary": "네이선 커티스가 피그마 스펙에서 리액트 컴포넌트 키트를 자동 생성한 실험을 공개했다. 코드를 뽑아보니 스펙에 빠져 있던 상태·접근성 정보가 드러났다.",
    "bodyHtml": "<p>디자인 시스템 문서화로 알려진 네이선 커티스가 피그마 스펙에서 리액트 컴포넌트 코드를 생성한 실험을 공개했다. 컴포넌트마다 scaffold.tsx·contract.ts·styles.css·stories.tsx가 예측 가능한 폴더 구조로 떨어지는 프로토타이핑 키트를, 몇 주가 아니라 몇 초 만에 만들어냈다는 보고다. 여러 피그마 라이브러리를 대상으로 시각 회귀 테스트를 돌렸고 마지막 라이브러리는 손질에 한 시간이면 충분했다고 한다. 다만 흥미로운 건 결과물보다 부산물이다.</p><blockquote>\"코드를 카탈로그가 아니라 계약(contract)에 맞춰라.\"<cite>Nathan Curtis</cite></blockquote><h3>왜 중요한가</h3><p>코드를 실제로 생성해보자 스펙에 무엇이 빠져 있는지가 드러났다. 그래서 상태 매핑, 역할 주석, 디자인 레이어를 시스템 컴포넌트로 승격하는 프로모티드 프리미티브 세 기능이 스펙 프레임워크에 새로 추가됐다. 결과적으로 즐겨찾기 버튼 하나가 \"충실한 시각적 재현\"을 넘어 눌림 상태와 선택 토글, aria 속성까지 갖춘 컴포넌트로 나온다. 자동 생성의 진짜 효용이 속도가 아니라 스펙 품질의 검증이라는 뜻이다.</p><h3>실무 적용</h3><p>그래서 코드 생성을 산출물이 아니라 테스트로 쓰는 편이 낫다. 생성된 컴포넌트에 비활성·눌림·오류 상태가 없다면 그건 모델의 한계가 아니라 디자인 원본이 그 정보를 담지 않았다는 신호다. 피그마에서 상태와 역할을 어디에 어떤 이름으로 기록하는지 규칙을 먼저 세워두면, 같은 규칙이 나중에 코드 생성의 입력이 된다. 반대로 규칙 없이 쌓인 라이브러리는 사람에게도 기계에게도 해석이 안 된다.</p><h3>교차 참고</h3><ul><li><a href=\"https://nathanacurtis.substack.com/p/design-system-conventions-in-figma\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nathan Curtis: Design System Conventions in Figma</a> — 피그마가 기본 제공하지 않는 구조적 의도를 아이콘·서브컴포넌트·이미지 명명 규칙으로 표현하고 config/conventions/figma.yaml에 모아 관리한 사례다.</li><li><a href=\"https://www.nngroup.com/articles/creating-design-specs-for-development/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Creating Design Specs for Development</a> — 디자인 스펙이 외형만이 아니라 기능과 동작까지 담아야 개발이 성립한다는 기본 원칙을 정리한 글이다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 실험의 교훈을 \"디자인 산출물을 기계가 읽을 수 있게 쓰면 사람에게도 더 정확해진다\"로 읽는다. 웹사이트 제작에서 개발자가 가장 많이 되묻는 항목은 색이나 여백이 아니라 상태와 예외다. 버튼이 눌린 동안 어떻게 보이는지, 목록이 비었을 때 무엇을 띄우는지를 디자인 파일 안에 규칙적으로 남겨두는 팀이 결국 자동화의 수혜도 먼저 받는다.</p>",
    "source": "Nathan Curtis",
    "sourceUrl": "https://nathanacurtis.substack.com/p/generating-code-from-specs",
    "tags": [
      "design-systems",
      "figma",
      "spec-driven"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-25-nemotron-3-diarization",
    "category": "ai",
    "date": "2026-09-25",
    "title": "누가 언제 말했는지, 1억 파라미터로",
    "rawTitle": "Know Who Spoke When: Build Real-Time, Multi-Speaker AI with NVIDIA Nemotron 3 Diarization",
    "summary": "엔비디아가 화자 분리 전용 공개 모델 Nemotron 3 Diarization을 내놨다. 9920만 파라미터로 최대 8명을 실시간까지 가려내며 벤치마크 1위를 기록했다.",
    "bodyHtml": "<p>엔비디아가 허깅페이스에 Nemotron 3 Diarization을 공개했다. 대화 음성에서 \"누가 언제 말했는지\"만 전담하는 9920만 파라미터 공개 가중치 모델로, 16kHz 단일 채널 오디오를 받아 화자별 발화 확률로 변환한다. VoiceArena의 Diarization-Bench에서 화자 분리 오류율(DER) 14.72%로 1위에 올랐고, 1.04초 지연 조건에서 기존 기준선 대비 평균 40%의 상대 DER 감소를 보고했다.</p><blockquote>\"실시간과 녹음 대화 모두에서 최대 8명의 화자를 지원한다.\"<cite>NVIDIA / Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>음성 인식은 이미 충분히 정확해졌지만, 회의록·상담 녹취·인터뷰처럼 사람이 여러 명인 상황에서는 문장을 맞게 받아써도 화자가 섞이면 쓸 수 없는 기록이 된다. 이 모델이 겨냥한 지점이 정확히 거기다. 30.4초 오프라인부터 0.32초 초저지연까지 네 가지 지연-품질 구성을 골라 쓰게 해, 사후 정리용과 실시간 자막용을 같은 모델로 처리한다. 오프라인 구성에서는 배치 32 기준 실시간 대비 1만 5113배 속도(RTFx)를 낸다고 한다. 화자 수가 많아질수록 개선폭이 커졌다는 점도 실제 회의 환경에 유리한 특성이다.</p><h3>실무 적용</h3><p>제작 실무에서는 ASR 모델과 묶어 \"화자가 지정된 전사\"를 만드는 구성이 가장 현실적이다. 1억 파라미터급이라 자체 서버나 사내 환경에서 돌릴 여지가 크고, 그만큼 녹취 파일을 외부 API로 보내지 않아도 된다는 점이 상담·의료·법률 같은 영역에서 의미가 있다. 다만 라이선스가 아파치가 아니라 OpenMDW 1.1이므로 상업 적용 전에 조건을 확인해야 하고, 8명 상한과 겹쳐 말하기 처리 수준은 자체 샘플로 검증하는 편이 안전하다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/basis-ai/conversations-1500\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Basis Conversations 1500</a> — 22개 언어 2645명이 참여한 2~4인 동시 발화 대화 음성 1500시간을 상업 이용까지 허용해 공개한 데이터셋이다.</li><li><a href=\"https://huggingface.co/blog/TheAgenticDataCompany/open-yap-1k\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Open Yap 1K</a> — 끼어들기와 겹침, 맞장구를 그대로 남긴 48kHz 듀얼 채널 영어 대화 1000시간으로, 낯선 사람이 아닌 친구·가족 조합을 녹음했다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표를 \"음성 AI의 병목이 인식에서 구조화로 옮겨간 신호\"로 본다. 텍스트를 잘 받아쓰는 것보다 그 텍스트에 누가·언제·어떤 순서로라는 구조를 붙이는 일이 실제 업무 가치를 만든다. 대화 데이터셋들이 같은 시기에 겹침과 턴테이킹을 보존한 형태로 공개되는 흐름도 같은 방향을 가리킨다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-diarization",
    "tags": [
      "speech",
      "diarization",
      "open-weights"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-24-democratizing-user-research",
    "category": "design",
    "date": "2026-09-24",
    "title": "리서치 민주화, 권한보다 체계가 먼저다",
    "rawTitle": "Democratizing User Research",
    "summary": "NN/g가 리서치 민주화의 정의와 흔한 오해, 리서치옵스·템플릿·교육·도구·AI 활용 원칙을 5분 영상으로 정리했다. 누구나 리서치를 하게 만드는 일과 아무나 하게 두는 일은 다르다.",
    "bodyHtml": "<p>닐슨 노먼 그룹(NN/g)이 사용자 리서치 민주화를 다룬 5분짜리 영상을 공개했다. 발표자 롤라 파물레군은 민주화의 정의와 흔한 오해에서 출발해, 리서치옵스·템플릿·교육·도구 그리고 AI 활용 원칙까지 품질을 유지한 채 리서치를 확장하는 조건을 짚는다. 핵심 메시지는 단순하다. 리서처가 아닌 사람도 리서치를 할 수 있게 만드는 일은 권한을 열어주는 것이 아니라 체계를 깔아주는 것이다.</p><blockquote>\"리서치의 민주화란 역할에 상관없이 누구나 사용자 리서치를 하는 것이 가능하고 또 용인되게 만드는 것이다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>전담 리서처가 한두 명뿐인 조직에서 리서치는 늘 병목이다. 그래서 \"각 팀이 알아서 사용자 얘기를 들어보자\"는 결론이 자연스럽게 나오는데, 여기서 대개 두 가지가 동시에 무너진다. 방법 선택과 질문 설계 같은 어려운 판단이 훈련 없이 이뤄지고, 각자 모은 결과가 어디에도 모이지 않아 조직의 기억으로 남지 않는다. 리서치를 많이 하게 됐는데 의사결정은 그대로인 조직이 흔한 이유다.</p><h3>실무 적용</h3><p>실무에서는 난이도로 선을 긋는 편이 안전하다. 사용성 테스트 진행이나 인터뷰 노트 정리처럼 템플릿과 교육으로 품질을 맞출 수 있는 일은 넓게 열고, 연구 질문 정의·방법 설계·정량 분석처럼 잘못되면 결론 자체가 틀어지는 일은 훈련받은 사람이 맡거나 최소한 검토를 거치게 한다. AI는 녹취 정리와 1차 패턴 추출까지만 맡기고, 무엇을 물을지와 결과를 어떻게 해석할지는 사람이 붙드는 것이 좋다. 그리고 결과를 한곳에 모아 검색되게 만드는 저장소가 없으면 민주화는 대체로 산발적인 인터뷰로 끝난다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/democratize-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Democratize User Research in 5 Steps</a> — 리서치 수요 파악, 인력 분류, 격차 메우기, 역할 합의, 재점검의 5단계로 민주화를 절차화한 글이다.</li><li><a href=\"https://www.nngroup.com/articles/research-ops-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: ResearchOps Study Guide</a> — 리서치옵스를 참여자·거버넌스·지식·도구·역량·옹호 여섯 영역으로 나눠 정리한 학습 가이드다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 웹사이트 프로젝트에서 리서치 민주화의 가장 실용적인 형태가 \"질문지의 표준화\"라고 본다. 고객사 담당자가 직접 사용자 의견을 받아오는 일은 흔한데, 그때 어떤 순서로 무엇을 묻는지가 정해져 있지 않으면 대개 \"어떤 디자인이 더 좋아 보이나요\" 같은 질문으로 흘러간다. 물어볼 문장을 미리 정해두는 것만으로도 의견 수집이 근거로 바뀐다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/democratizing-user-research/",
    "tags": [
      "user-research",
      "research-ops",
      "ux-process"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-24-flux-3-action-world-model",
    "category": "ai",
    "date": "2026-09-24",
    "title": "다음 2초의 행동을 예측하는 오픈 모델",
    "rawTitle": "FLUX 3 Action: a world action model you can fine-tune",
    "summary": "블랙포레스트랩스가 카메라 영상과 지시문을 받아 다음 2초의 행동을 예측하는 70억 파라미터 오픈 액션 모델을 공개했다. 파인튜닝이 가능하다는 점이 핵심이다.",
    "bodyHtml": "<p>블랙포레스트랩스가 허깅페이스에 FLUX 3 Action을 공개했다. 카메라 프레임과 텍스트 지시문을 입력받아 다음 약 2초에 해당하는 32개의 행동을 예측하는 70억 파라미터 디퓨전 트랜스포머로, 이미지 생성 모델로 알려진 팀이 이번에는 \"행동\"을 출력하는 쪽으로 넘어왔다. 로봇 데이터셋 DROID로 파인튜닝한 버전이 RoboLab 벤치마크에서 1위를 기록했다.</p><blockquote>\"DROID로 파인튜닝한 결과 RoboLab 벤치마크에서 42.92% 성공률로 1위에 올랐으며, 160억 파라미터 Cosmos 3 Nano 정책의 36.8%를 앞섰다.\"<cite>Black Forest Labs / Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>파라미터가 절반도 안 되는 모델이 더 큰 모델을 앞섰다는 숫자보다 중요한 건 배포 방식이다. 영상 VAE와 Qwen3-VL-4B 텍스트 인코더를 동결한 채 행동 예측부만 학습하는 구조여서, 로봇 팔 집기·놓기 과제는 원격 조작 시연 약 200회로 붙었다고 한다. 여기에 LeRobot 프레임워크 연동과 공개 가중치가 더해지면, 그동안 대형 연구소 안에만 있던 액션 모델이 소규모 팀의 실험 대상이 된다. 같은 모델이 로봇 팔뿐 아니라 게임 에이전트와 드론 조작까지 옮겨 붙었다는 점도 눈여겨볼 만하다.</p><h3>실무 적용</h3><p>웹·앱 제작과는 거리가 있어 보이지만, 시사점은 인터페이스 쪽에 있다. 화면을 보고 다음 조작을 예측하는 모델이 값싸게 파인튜닝되기 시작하면, \"사람이 보고 누르는 화면\"과 \"모델이 보고 조작하는 화면\"의 요구사항이 갈린다. 후자에서는 상태가 시각적으로 명확히 드러나는지, 되돌리기가 가능한지가 정확도를 좌우한다. 도입을 검토한다면 라이선스를 먼저 읽어야 한다. 아파치 같은 완전 개방 라이선스가 아니라 FLUX Kommunity License v1.0이 적용되므로 상업적 사용 조건을 확인해야 한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Introducing Gemini Robotics ER 2</a> — 작업 진행도를 스스로 판단해 실패한 단계만 다시 시도하게 하는 진행 분류 정확도를 57.4%로 끌어올린 모델 발표다.</li><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Project Genie</a> — 탐색하는 대로 환경을 실시간 생성하는 월드 모델 프로토타입으로, 미국 AI Ultra 구독자에게 제한 공개됐다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표를 \"월드 모델 경쟁의 무게중심이 시연에서 파인튜닝으로 이동한 신호\"로 읽는다. 더 큰 모델을 발표하는 것보다, 200번의 시연으로 우리 과제에 붙일 수 있느냐가 실제 도입을 결정하기 때문이다. 이미지 생성에서 이미 봤던 흐름이기도 하다. 성능 1위 모델보다 파인튜닝 생태계를 가진 모델이 오래 남았다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/black-forest-labs/flux-3-action",
    "tags": [
      "world-models",
      "robotics",
      "open-weights"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-23-neuroinclusive-design",
    "category": "design",
    "date": "2026-09-23",
    "title": "신경다양성 설계는 결국 모두를 위한 UX",
    "rawTitle": "Neurodivergence: What is it and Why Does it Matter",
    "summary": "NN/g가 신경다양성 사용자가 겪는 실행기능·의사소통·감각 장벽과 신경포용 디자인 5원칙을 정리했다. 접근성 개선이 모든 사용자에게 돌아온다는 근거와 함께 짚는다.",
    "bodyHtml": "<p>닐슨 노먼 그룹(NN/g)이 신경다양성(neurodivergence)을 주제로 한 6분짜리 영상을 공개했다. 발표자 테레즈 페센든은 ADHD·자폐·난독증 등으로 정보를 처리하는 방식이 다른 사용자들이 실제 제품에서 부딪히는 벽을 실행기능·의사소통·감각 세 갈래로 정리한다. 핵심은 이것이 소수를 위한 특수 배려가 아니라는 점이다.</p><blockquote>\"신경포용적 디자인은 단순성, 명료성, 통제, 지원, 공동 창작에 집중함으로써 모든 사용자에게 도움이 된다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>접근성 논의는 오랫동안 시각·청각·운동 장애에 초점이 맞춰져 있었고, 인지적 차이는 \"복잡해서 어렵다\"는 이유로 뒤로 밀렸다. 하지만 실행기능에 부담을 주는 화면(여러 단계를 한 번에 기억해야 하는 결제 플로우, 예고 없이 사라지는 토스트 메시지)은 마감에 쫓기는 일반 사용자도 똑같이 놓친다. 신경다양성 사용자는 우리 UI의 인지 부하를 가장 먼저 드러내 보여주는 리트머스 시험지에 가깝다.</p><h3>실무 적용</h3><p>다섯 가지 원칙을 화면 단위로 번역하면 이렇다. 한 페이지에 결정 하나만 요구하고(단순성), 은유 대신 문자 그대로의 문구를 쓰며(명료성), 자동 재생·자동 전환·시간제한을 끄거나 늦출 수 있게 하고(통제), 진행 상황과 남은 단계를 항상 화면에 남겨 기억에 의존하지 않게 한다(지원). 마지막으로 페르소나를 상상하는 대신 실제 신경다양성 사용자를 테스트와 설계 과정에 부른다(공동 창작).</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/accessible-solutions-benefit-everyone/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Accessible Solutions Benefit Everyone</a> — 특정한 필요를 위해 설계한 해법이 결과적으로 모든 사용자의 사용성을 끌어올린다는 점을 정리한 영상이다.</li><li><a href=\"https://www.nngroup.com/articles/writing-for-lower-literacy-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Lower-Literacy Users</a> — 문장을 단순화한 제약회사 사이트에서 저문해력 사용자의 과제 성공률이 46%에서 82%로 올랐고, 고문해력 사용자 지표도 함께 개선됐다는 조사 결과를 담았다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 신경포용성을 별도 체크리스트가 아니라 정보 구조 설계 단계의 기본값으로 본다. 웹사이트 제작에서 가장 흔한 실수는 \"설명을 더 붙여 친절하게\" 만드는 것인데, 인지 부담을 줄이는 방향은 대개 그 반대다. 한 화면에서 요구하는 결정의 수를 세어보고 그 숫자를 줄이는 것이 카피를 늘리는 것보다 언제나 효과가 크다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/neurodivergence-what-and-why/",
    "tags": [
      "accessibility",
      "neurodiversity",
      "ux"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-23-relore-repository-memory",
    "category": "ai",
    "date": "2026-09-23",
    "title": "코딩 에이전트에 저장소의 기억을 심다",
    "rawTitle": "relore - repository memory for coding agents",
    "summary": "허깅페이스가 깃허브 논의와 코드를 연결해 에이전트에게 결정의 맥락을 제공하는 오픈소스 도구 relore를 공개했다.",
    "bodyHtml": "<p>허깅페이스가 코딩 에이전트를 위한 저장소 기억 도구 relore를 아파치 2.0 라이선스로 공개했다. 저장소의 커밋 이력과 깃허브 논의를 색인해 현재 코드와 연결하고, 에이전트가 \"이 코드가 왜 이렇게 됐는지\"를 물어볼 수 있게 만드는 도구다. 작성자 타렉 지아데는 문제의 원인을 지식의 부재가 아니라 지식의 고립으로 진단한다.</p><blockquote>\"그 지식은 이미 존재하지만, 수년간의 깃허브 논의 속에 갇혀 있다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>지금 코딩 에이전트의 실패는 대부분 문법이 아니라 맥락에서 나온다. 이미 논의 끝에 기각된 방식을 다시 제안하거나, 다른 기여자가 진행 중인 수정을 중복으로 작업하는 식이다. relore가 단순 검색과 선을 긋고 메인테이너의 결정과 기여자의 주장을 구분해 색인하며 기계 생성 텍스트를 걸러낸다는 점이 중요한 이유다. 맥락의 양이 아니라 맥락의 권위를 다루기 시작했다는 뜻이다.</p><h3>실무 적용</h3><p>토큰 경제성도 눈에 띈다. 파일 전체를 읽히는 대신 정의만 추려주는 defs 명령이 약 5%의 토큰으로 더 나은 파일 개요를 줬다는 현장 테스트 결과가 실려 있다. 실무에서는 에이전트에게 저장소를 통째로 던지는 습관부터 재검토할 만하다. 이력 색인과 작업용 코드 클론을 하나의 HTTP API로 함께 제공하는 구조라 기존 개발 방식을 바꾸지 않고 붙일 수 있다는 점도 도입 장벽을 낮춘다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-docsmcp-agent-skills/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Improve coding agents’ performance with Gemini API Docs MCP and Agent Skills</a> — 학습 데이터 컷오프 탓에 에이전트가 낡은 API 코드를 생성하는 문제를 문서 MCP와 에이전트 스킬로 보완한 사례다.</li><li><a href=\"https://huggingface.co/blog/FINAL-Bench/ztc\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Zero-Token Confidence</a> — 모델에게 확신을 물어보는 대신 내부 상태를 읽어 정오를 판별하면 토큰 생성 없이 0.88 정확도를 얻었다는 실험 보고다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 흐름을 \"에이전트 성능 경쟁에서 기억 인프라 경쟁으로\"의 이동으로 읽는다. 프로젝트 문서를 따로 쓰는 것보다, 이미 쌓인 이슈·PR 논의를 검색 가능한 형태로 유지하는 쪽이 투자 대비 효과가 크다는 뜻이기도 하다. 결정의 근거를 커밋 메시지와 이슈에 한 줄이라도 남겨두는 팀이 앞으로 에이전트를 더 잘 쓰게 될 것이다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/huggingface/relore-repository-memory",
    "tags": [
      "coding-agents",
      "developer-tools",
      "open-source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-22-design-dev-collaboration-tips",
    "category": "design",
    "date": "2026-09-22",
    "title": "디자이너와 개발자, 관계 하나부터 바꾸기",
    "rawTitle": "Design + Development: 5 Tips for Working Together",
    "summary": "NN/g가 디자인·개발 협업의 출발점을 조직이 아닌 한 사람과의 관계로 짚었다. 스펙·디자인 시스템과 엮어 실무 협업법을 정리했다.",
    "bodyHtml": "<p>닐슨 노먼 그룹(NN/g)이 디자인과 개발의 협업을 다룬 3분짜리 영상을 공개했다. 발표자는 앞서 개발용 디자인 스펙 작성법을 정리했던 켈리 고든이다. 메시지는 단순하다. 팀 간 협업 구조를 한 번에 뜯어고치려 하기보다, 개발자 한 명과의 소통 방식을 조금씩 바꾸는 데서 시작하라는 것이다.</p><blockquote>\"더 나은 협업은 하나의 관계에서 시작된다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>디자인과 개발 사이의 마찰은 대개 도구나 프로세스 문제로 진단되지만, 실제로는 '언제, 무엇을, 어떤 형태로' 주고받는지에 대한 합의가 없어서 생기는 경우가 많다. AI 프로토타이핑으로 디자인 속도가 빨라진 지금은 이 간극이 더 크게 벌어진다. 화면은 금방 나오는데, 그 화면이 어떤 상태·예외·접근성 요건을 가져야 하는지는 여전히 사람이 대화로 맞춰야 하기 때문이다.</p><h3>실무 적용</h3><p>당장 해볼 수 있는 건 세 가지다. 첫째, 개발자를 핸드오프 단계가 아니라 탐색·프로토타이핑 단계에 초대해 기술적 제약을 먼저 듣는다. 둘째, 리뷰 미팅 전에 스펙에 코멘트를 달 시간을 따로 준다. 셋째, 합의 후 바뀐 내용은 반드시 기록으로 남겨 '말로만 바뀐 디자인'을 없앤다. 큰 스펙은 구현 가능한 작은 단위로 쪼개 전달하는 것도 효과가 크다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/creating-design-specs-for-development/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Creating Design Specs for Development</a> — 스펙을 디자인 파일과 개발 이슈 두 축으로 나누고, 개발 이슈를 목표·범위·요구사항을 담은 팀 간 '계약서'로 다루라고 제안한다.</li><li><a href=\"https://www.nngroup.com/articles/design-system-enforcer/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Your Design System Needs an Enforcer</a> — 작은 예외 요청이 쌓여 수십 개의 호환되지 않는 변형이 생긴다며, 변경을 심사하고 시스템의 빈틈을 찾는 '집행자' 역할을 강조한다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 협업 문제를 풀 때 규칙 문서를 먼저 만들지 않는다. 프로젝트마다 디자이너 한 명과 개발자 한 명을 짝지어 첫 화면을 같이 만들게 하고, 그 과정에서 나온 합의를 스펙 템플릿과 디자인 시스템 규칙으로 옮긴다. 위에서 내려온 프로세스는 바쁠 때 가장 먼저 무시되지만, 실제로 일해본 두 사람이 만든 규칙은 오래 살아남는다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/design-development-5-tips-for-working-together/",
    "tags": [
      "design-handoff",
      "collaboration",
      "design-systems"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-22-gemini-app-windows",
    "category": "ai",
    "date": "2026-09-22",
    "title": "Gemini, 윈도우 데스크톱 앱으로 나오다",
    "rawTitle": "The Gemini app is now available for Windows",
    "summary": "Alt + Space 한 번으로 작업 화면 위에 Gemini를 띄운다. 구글이 윈도우 10·11용 Gemini 앱을 전 세계에 내놨다.",
    "bodyHtml": "<p>구글이 Gemini 앱의 윈도우 버전을 출시했다. 윈도우 10과 11에서 전 세계 사용자가 설치할 수 있고, 단축키 Alt + Space로 현재 작업 중인 화면 위에 Gemini 오버레이를 불러오는 방식이다. 가벼운 앱으로 설계해 PC 성능을 떨어뜨리지 않는다는 점을 강조했으며, Gemini Spark를 통한 작업 관리, Nano Banana 이미지 생성, Gemini Omni 영상 생성, Gmail·구글 드라이브 연동을 지원한다.</p><blockquote>\"PC에서 언제든 Alt + Space를 눌러 지금 하던 작업 위에 Gemini를 여세요.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 생성형 AI는 대부분 브라우저 탭 하나를 차지하는 '목적지'였다. 데스크톱 오버레이는 AI를 작업 흐름 속의 '호출 가능한 레이어'로 바꾼다. 창을 옮기고 복사·붙여넣기를 하는 몇 초의 마찰이 사라지면 사용 빈도 자체가 달라진다. 운영체제 수준의 단축키 자리를 누가 먼저 차지하느냐가 AI 어시스턴트 경쟁의 새 전선이 된 셈이다.</p><h3>실무 적용</h3><p>디자인·제작 팀이라면 문서 작성, 이미지 시안, 짧은 영상 초안을 한 창에서 오가며 처리할 수 있다는 점이 크다. 다만 드라이브·메일과 연결되는 만큼 사내 계정 정책과 데이터 공유 범위를 먼저 정리해야 한다. 웹 서비스를 만드는 입장에서는 사용자가 우리 화면 위에 AI를 띄워 내용을 요약·비교하는 상황이 일상이 된다는 뜻이므로, 페이지의 구조화된 정보와 명확한 텍스트가 더 중요해진다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/products/gemini-app/better-tracks-lyria-gemini/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Create your best tracks yet with Lyria 3.5 in Gemini</a> — 음악 생성 모델 Lyria 3.5를 Gemini 앱과 API에 적용해 장르·보컬 여부·템플릿을 골라 배경음이나 징글을 만들 수 있게 했다.</li><li><a href=\"https://huggingface.co/blog/echarlaix/optimum-intel-v22\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Optimum-Intel v2.2.0 &amp; OpenVINO GenAI 2026.4.0: What's New</a> — Gemma 4·Mistral 3 등 오픈 모델을 인텔 PC에서 로컬로 돌리는 도구가 추측 디코딩까지 지원하며, 클라우드형 데스크톱 AI의 대안을 넓히고 있다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 출시를 기능 추가보다 '접점의 이동'으로 본다. 사용자는 이제 웹사이트를 직접 끝까지 읽기보다 AI를 옆에 띄워 놓고 필요한 부분만 뽑아 간다. 그렇다면 좋은 웹사이트의 기준도 바뀐다. 사람이 훑어보기 좋은 레이아웃과 함께, AI가 오해 없이 읽어낼 수 있는 명료한 문장과 구조를 갖추는 것이 앞으로의 기본기가 될 것이다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-app-now-on-windows/",
    "tags": [
      "gemini",
      "desktop-ai",
      "productivity"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-21-ux-roi-boardroom",
    "category": "design",
    "date": "2026-09-21",
    "title": "보드룸에서 살아남는 UX ROI 계산법",
    "rawTitle": "Building A UX ROI Case That Survives The Boardroom",
    "summary": "경영진을 설득하는 건 감각이 아니라 인과관계다. 투자비·귀속률·선행지표까지 갖춘 UX ROI 논증의 뼈대를 정리했다.",
    "bodyHtml": "<p>스매싱 매거진이 UX 성과를 예산 언어로 번역하는 방법을 다섯 단계로 정리했다. 핵심은 '디자인이 좋아졌다'가 아니라 '얼마를 넣어 얼마를 벌었고, 그게 정말 디자인 때문인가'를 증명하는 절차다. 글은 가상의 B2B SaaS 기업 사례로 투자 11만 7천 달러, 귀속 매출 약 70만 6천 달러, 1년차 ROI 약 5:1, 회수 기간 약 2개월이라는 계산 과정을 끝까지 보여준다.</p><blockquote>\"경영진은 UX를 싫어하는 게 아니라 모호함을 싫어한다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>디자인 예산은 늘 '있으면 좋은 것' 취급을 받는다. 그 이유는 대부분 성과 측정이 체류시간·만족도 같은 중간 지표에서 멈추기 때문이다. 이 글이 새로운 지점은 비용 쪽을 정직하게 잡는다는 데 있다. 디자이너 인건비만이 아니라 엔지니어링 시간, 이해관계자 회의 시간, 조율 비용까지 투자액에 넣어야 숫자가 반박당하지 않는다.</p><h3>실무 적용</h3><p>세 가지를 그대로 가져다 쓸 만하다. 첫째, KPI는 착수 전에 이해관계자와 함께 정한다(예: 첫 가치 경험까지 14일 → 7일). 둘째, A/B 테스트나 시계열 분석으로 인과를 분리하고, 동시에 돌아간 마케팅 캠페인이 있다면 성과의 일부만 디자인에 귀속시킨다. 셋째, 선행지표(설정 완료율)와 후행지표(전환·매출)를 짝지어 '메커니즘 → 결과'로 이야기한다. 같은 숫자라도 CFO에게는 비용·리스크로, CMO에게는 획득 효율로 틀을 바꿔 말한다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/test-earlier-with-ai/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Test Complex Interactions Earlier with AI Prototyping</a> — AI 프로토타이핑으로 복잡한 인터랙션을 더 이른 단계에 검증하면 ROI 계산의 '비용' 항목 자체가 줄어든다.</li><li><a href=\"https://www.nngroup.com/videos/democratizing-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Democratizing User Research</a> — 리서치를 조직 전체로 확산시킬 때 품질을 지키는 리서치옵스·템플릿·교육 요건을 짚는다.</li></ul><h3>Wemeet의 관점</h3><p>ROI 문서를 만들 때 가장 자주 무너지는 지점은 계산식이 아니라 귀속률이다. 우리는 웹사이트 리뉴얼 제안에서 '70%만 디자인 몫'처럼 보수적으로 잡는 편을 권한다. 과장된 5:1보다 방어 가능한 3:1이 다음 분기 예산을 지켜준다. 그리고 KPI는 런칭 후가 아니라 계약서 쓸 때 함께 적어두는 것이 좋다. 끝나고 나서 정하는 지표는 언제나 누군가에게 유리하게 해석된다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/09/building-ux-roi-case-survives-boardroom/",
    "tags": [
      "ux-roi",
      "design-metrics",
      "stakeholders"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-21-google-ai-economy-atlas",
    "category": "ai",
    "date": "2026-09-21",
    "title": "구글 AI 경제 지도가 드러낸 나라별 격차",
    "rawTitle": "New insights from Google's AI & Economy ATLAS",
    "summary": "인도는 디자인·미디어, 미국은 개발·수학. 구글 ATLAS 업데이트는 AI 사용이 나라마다 전혀 다른 직군으로 쏠린다는 걸 보여준다.",
    "bodyHtml": "<p>구글이 AI &amp; Economy ATLAS에 새 데이터 시각화와 연구를 더했다. 눈에 띄는 건 총량이 아니라 분포다. 인도에서는 예술·디자인·미디어 직군이 업무 관련 AI 사용의 19%를 차지해 세계 평균의 1.6배였고, 미국은 컴퓨터·수학 직군이 30%로 세계 평균의 두 배였다. 브라질과 독일은 수작업 관련 활용이 7%로 일본(4%)보다 높았다. 구글·구글 딥마인드·MIT FutureTech가 함께 수행한 조사에서는 과학자의 절반 가까이가 매일 AI를 쓴다고 답했다.</p><blockquote>\"과학자들은 AI 덕분에 주당 7시간에 조금 못 미치는 시간을 아끼고 있다고 보고한다.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>'AI 도입률 몇 퍼센트'라는 한 줄 숫자는 실제로는 거의 아무것도 설명하지 못한다. 같은 도입률이라도 그 나라가 AI를 코드 작성에 쓰는지, 비주얼 제작에 쓰는지에 따라 산업 구조에 남는 자국이 완전히 다르다. ATLAS의 직군별 분해는 그 차이를 처음으로 비교 가능한 형태로 만들어준다.</p><h3>실무 적용</h3><p>해외 클라이언트를 상대하는 팀이라면 이 분포를 제안 전략에 반영할 수 있다. 크리에이티브 직군의 AI 활용이 높은 시장에서는 'AI로 제작 속도를 올린다'는 메시지가 이미 상식이라 차별점이 되지 않고, 오히려 품질 검수와 브랜드 일관성이 설득 포인트가 된다. 반대로 기술 직군 중심 시장에서는 파이프라인 통합과 자동화 범위를 보여주는 쪽이 통한다. 사내 도입을 설계할 때도 '전사 교육'보다 실제 사용이 몰리는 직군부터 파고드는 편이 투자 대비 효율이 높다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/research/understanding-the-ai-economy/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Understanding the AI economy</a> — 첫 ATLAS 보고서. 전형적인 직무에서 AI가 쓰이는 업무는 약 21%에 그치고, 그중 완전 자동화는 10% 미만이라고 짚었다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models: Summer 2026 Observations</a> — 화제는 프런티어 모델이 가져가지만 2026년 다운로드의 97%는 1B 미만 소형 모델이 차지했다.</li></ul><h3>Wemeet의 관점</h3><p>두 보고서를 겹쳐 보면 현장의 AI는 '대체'가 아니라 '부분 가속'에 가깝다. 업무의 5분의 1에서만 쓰이고, 그마저도 대부분 사람과 함께 돌아간다. 그래서 우리는 AI 도입 상담에서 전면 자동화 로드맵을 먼저 그리지 않는다. 주당 몇 시간이 어디서 어떻게 절약되는지 한 직군에서 먼저 증명하고, 그 숫자를 근거로 범위를 넓히는 순서가 훨씬 덜 깨진다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/ai/ai-economy-atlas-september-2026/",
    "tags": [
      "ai-economy",
      "adoption",
      "research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-20-container-queries-not-media-queries",
    "category": "design",
    "date": "2026-09-20",
    "title": "컨테이너 쿼리, 미디어 쿼리처럼 쓰지 마세요",
    "rawTitle": "Stop Treating CSS Container Queries Like Traditional Media Queries",
    "summary": "지원율 94%에 사용률은 41%. 컨테이너 쿼리는 뷰포트가 아니라 컴포넌트의 공간을 읽는 도구다.",
    "bodyHtml": "<p>Smashing Magazine에 Victor Ayomipo가 쓴 글은 컨테이너 쿼리를 \"미디어 쿼리의 최신 버전\"으로 오해하는 관행을 정면으로 지적합니다. 브라우저 지원율은 94%에 이르지만 실제 사용률은 41.4%에 머무는데, 그 이유 중 하나가 두 기능의 역할을 구분하지 못한 채 뷰포트 기준 사고방식을 그대로 옮겨 쓰기 때문이라는 것입니다. 미디어 쿼리는 바깥(뷰포트)을 보고, 컨테이너 쿼리는 안쪽(컴포넌트에 주어진 공간)을 봅니다.</p><blockquote>\"미디어 쿼리는 멍청합니다 — 개념이 아니라, 아는 것이 너무 적다는 점에서요.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>미디어 쿼리는 화면 폭만 알 뿐, 그 안의 카드가 사이드바에 들어갔는지 전체 폭을 차지하는지는 모릅니다. 그래서 같은 컴포넌트를 위치마다 다르게 보이게 하려면 결국 브레이크포인트마다 예외 규칙이 쌓이고, 디자인 시스템의 컴포넌트는 \"어디에 놓이는지\"를 전제한 반쪽짜리 부품이 됩니다. 컨테이너 쿼리는 레이아웃 판단 기준을 뷰포트에서 컴포넌트가 실제로 할당받은 공간으로 옮겨, 부품이 스스로 상황에 적응하게 만듭니다.</p><h3>실무 적용</h3><p>역할을 나누는 것이 출발점입니다. 헤더·내비게이션·페이지 그리드 같은 거시 레이아웃은 미디어 쿼리로, 카드·위젯·폼처럼 여러 자리에 재사용되는 부품은 컨테이너 쿼리로 다루면 규칙이 훨씬 단순해집니다. 타이포그래피도 <code>cqi</code> 단위를 <code>clamp()</code>와 함께 쓰면 컴포넌트 폭에 맞춰 자연스럽게 조절되고, 플렉스 아이템의 줄바꿈 감지처럼 예전에 자바스크립트로 처리하던 일도 CSS만으로 해결됩니다. 다만 컨테이너는 자기 자신을 질의할 수 없으므로, 래퍼 요소에 <code>container-type</code>을 두는 구조를 먼저 잡아야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/how-baseline-can-help-ship-less-javascript/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How Baseline Can Help You Ship Less JavaScript</a> — 널리 지원되는 최신 웹 표준을 Baseline 기준으로 확인해 자바스크립트 의존을 줄이는 방법을 정리합니다.</li></ul><h3>Wemeet의 관점</h3><p>지원율 94%와 사용률 41%의 격차는 기술의 문제가 아니라 습관의 문제입니다. Wemeet은 새 프로젝트의 CSS 구조를 잡을 때 \"이 규칙의 판단 근거가 화면인가, 아니면 이 부품이 놓인 자리인가\"를 먼저 묻는 것만으로도 브레이크포인트 예외가 눈에 띄게 줄어든다고 봅니다. 컴포넌트가 자기 공간을 스스로 읽는 구조는, 나중에 레이아웃을 바꿔도 부품을 다시 손대지 않아도 되는 유지보수 이점으로 돌아옵니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/09/stop-treating-css-container-queries-traditional-media-queries/",
    "tags": [
      "CSS",
      "Container Queries",
      "Responsive Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-20-openai-astra-for-law",
    "category": "ai",
    "date": "2026-09-20",
    "title": "OpenAI, 법률 전용 Astra를 내놓다",
    "rawTitle": "Introducing Astra for Law",
    "summary": "GPT-6 Astra에 2.3억 URL 규모 법률 검색 색인을 붙여 법률 리서치 정답률을 38.7%에서 54%로 끌어올렸다.",
    "bodyHtml": "<p>OpenAI가 법률 업무에 맞춰 구성한 Astra for Law를 공개했습니다. GPT-6 Astra에 미국 판례·법령·규정·법원 규칙·행정 결정을 다루는 전용 법률 검색 색인과 법률 분석·작성용 지침을 결합한 형태입니다. 색인은 2억 3천만 개가 넘는 URL 규모로, Free Law Project(CourtListener)와의 협업을 통해 공표된 미국 선례 판례의 99.9% 이상을 포괄한다고 밝혔습니다.</p><blockquote>\"법률 전문성 위에 AI 제품과 업무 흐름을 세울 수 있는 새로운 토대.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>Vals AI의 Legal Research Bench 평가에서 Astra for Law는 54.0%를 통과해, 일반 웹 검색을 쓴 GPT-6 Astra의 38.7%보다 약 40% 높은 상대 성능을 냈습니다. 같은 기반 모델이라도 어떤 자료에 어떻게 접근하느냐가 결과를 가른다는 뜻이고, 경쟁의 축이 모델 크기에서 도메인 데이터와 검색 품질로 옮겨가고 있음을 보여줍니다. 초기에는 미국 로펌 대상 Trusted Access(데이터 무보존 등 보안 장치 포함)로 제공되며 API는 추후 열립니다.</p><h3>실무 적용</h3><p>업종별 AI를 검토하는 조직이라면 \"어떤 모델을 쓸까\"보다 \"우리 분야의 신뢰할 수 있는 원천 자료를 어떻게 색인하고 출처를 어떻게 표시할까\"가 먼저입니다. 법률처럼 오답 비용이 큰 영역일수록 답변마다 근거 문서를 추적할 수 있어야 하고, 이는 UI에서 출처 노출·인용 확인·반박 논거 제시 같은 화면 설계로 이어집니다. 기밀성이 중요한 업무에서는 데이터 보존 정책이 도입 여부를 가르는 실질적 조건이라는 점도 분명해졌습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/DedeProGames/when-benchmark-numbers-become-marketing\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: When Benchmark Numbers Become Marketing</a> — 좁은 레거시 벤치마크 점수를 일반 지능의 근거처럼 내세우는 모델 홍보 관행을 사례로 짚습니다.</li><li><a href=\"https://openai.com/index/cognition-devin-testing-with-astra/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Cognition helps Devin test its own work with GPT-6 Astra</a> — 같은 모델을 코딩 에이전트의 자체 검증 단계에 붙인 활용 사례입니다.</li></ul><h3>Wemeet의 관점</h3><p>Astra for Law의 핵심은 새 모델이 아니라 \"검증된 색인 + 제한된 접근 + 분야별 지침\"이라는 조합입니다. Wemeet은 이 구성이 법률뿐 아니라 의료·금융·공공처럼 규제가 강한 분야의 표준 형태가 될 것으로 봅니다. 자사 AI 기능을 기획한다면 모델 선택보다 원천 데이터의 품질과 출처 표기 설계에 시간을 더 쓰는 편이 결과를 바꿉니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/astra-for-law/",
    "tags": [
      "OpenAI",
      "Vertical AI",
      "Legal Tech"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-19-three-roles-of-agent-context",
    "category": "design",
    "date": "2026-09-19",
    "title": "AI 에이전트를 움직이는 3가지 맥락",
    "rawTitle": "The 3 Roles of Context for AI Agents",
    "summary": "에이전트 성능은 프롬프트보다 전역·작업·주변 맥락을 어떻게 나눠 관리하느냐에 달려 있다.",
    "bodyHtml": "<p>NN/g의 Tanner Kohler는 AI 에이전트를 잘 쓰는 사용자들이 정보를 세 가지 역할로 나눠 관리한다고 정리했습니다. 모든 작업에 적용되는 전역(global) 맥락, 지금 하는 일에만 필요한 작업(local) 맥락, 그리고 이메일·회의록·채팅처럼 걸러지지 않은 주변(ambient) 맥락입니다. 글의 핵심은 무엇을 입력하느냐보다 각 정보가 어떤 역할을 하는지 먼저 구분하라는 것입니다.</p><blockquote>\"좋은 프롬프트를 쓰는 것보다 올바른 맥락을 큐레이션하는 일이 이제 더 중요하다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>브랜드 가이드나 운영 원칙 같은 전역 맥락이 작업 메모와 한곳에 섞이면, 에이전트는 무엇이 늘 지켜야 할 규칙이고 무엇이 이번 작업의 일시적 정보인지 구분하지 못합니다. 반대로 역할별로 저장 위치를 나누면 매번 긴 프롬프트를 다시 쓰지 않아도 결과의 일관성이 올라갑니다. 에이전트 활용 역량이 문장 작성 기술에서 정보 구조 설계로 이동하고 있다는 신호입니다.</p><h3>실무 적용</h3><p>디자인 팀이라면 디자인 시스템 규칙·톤앤매너·접근성 기준을 전역 맥락 문서로, 프로젝트 브리프와 할 일 목록을 작업별 파일로 분리해 두는 것부터 시작할 수 있습니다. 주변 맥락은 사람이 요약해 붙여 넣기보다 메일·메신저·분석 도구를 API로 직접 연결하는 편이 누락이 적습니다. AI 기능을 제품에 넣을 때도 사용자가 이 세 층위를 각각 확인·수정할 수 있는 화면을 제공하는지가 중요한 설계 포인트가 됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/designing-ai-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: Designing AI Products and Features: Study Guide</a> — AI 기능은 기술 자체가 아니라 사용자 가치로 정당화돼야 한다는 관점에서 전략·프롬프트 보조·기능별 설계 자료를 묶었습니다.</li></ul><h3>Wemeet의 관점</h3><p>이 구분은 에이전트를 쓰는 개인의 요령을 넘어, 조직의 지식을 어떻게 쌓을지에 대한 문제입니다. Wemeet은 웹 구축 프로젝트에서 브랜드 규칙과 콘텐츠 원칙을 에이전트가 읽을 수 있는 전역 문서로 먼저 정리해 두면, 이후 운영 단계의 AI 활용 품질이 크게 달라진다고 봅니다. 맥락 설계는 이제 UX 설계의 일부입니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/3-agent-context-roles/",
    "tags": [
      "AI Agents",
      "Context",
      "UX Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-19-gpt-6-astra",
    "category": "ai",
    "date": "2026-09-19",
    "title": "GPT-6 Astra, 에이전트 시대의 기준을 올리다",
    "rawTitle": "GPT-6 Astra: A new generation of intelligence",
    "summary": "OpenAI가 컴퓨터 사용·코딩·과학 전반에서 최고 성능을 내세운 GPT-6 Astra를 단계적으로 공개했다.",
    "bodyHtml": "<p>OpenAI가 새 플래그십 모델 GPT-6 Astra를 발표했습니다. 컴퓨터 사용, 브라우징, 소프트웨어 엔지니어링, 사이버보안, 과학, 전문 업무 전반에서 최고 수준 성능을 주장하며, 일부 조직부터 시작해 ChatGPT 유료 플랜과 API, Azure, AWS로 순차 확대되고 있습니다. 사전학습·강화학습·정렬(alignment) 연구를 한 모델에 결합했다는 점을 강조합니다.</p><blockquote>\"GPT-6 Astra는 지금까지 가장 지능적이면서도 가장 잘 정렬된 모델이다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI는 OSWorld 2.0 시뮬레이션에서 이전 GPT-5.6 Sol보다 작업당 약 47% 짧은 시간에 더 높은 컴퓨터 사용 성능을 냈고, Mind2Web 기준 작업 완료가 약 1.9배 빨라졌다고 밝혔습니다. FrontierMath Tier 4 98% 등 기존 벤치마크를 사실상 포화시켰다는 수치도 제시했습니다. 모델 경쟁의 초점이 '정답률'에서 '실제 화면을 조작해 일을 끝내는 속도'로 옮겨가고 있음을 보여줍니다.</p><h3>실무 적용</h3><p>웹 서비스를 운영하는 입장에서는 사람이 아닌 에이전트가 사이트를 탐색하고 폼을 채우는 비중이 빠르게 늘 것에 대비해야 합니다. 명확한 레이블, 예측 가능한 폼 구조, 시맨틱 마크업은 접근성뿐 아니라 에이전트 친화성에도 직결됩니다. 도입을 검토한다면 고성능 모델은 복잡한 판단 작업에, 반복 작업은 가벼운 모델에 배분해 비용을 관리하는 구성이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/safety-overview-gpt-6-astra/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Safety overview: GPT-6 Astra</a> — 사이버보안 역량이 준비성 프레임워크의 최고 단계에 도달해, 민감 기능은 신뢰 접근 프로그램으로 제한한다는 안전 조치를 설명합니다.</li><li><a href=\"https://huggingface.co/blog/quao627/your-inference-server-is-secretly-a-learner-reef\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Your Inference Server is Secretly a Learner</a> — 서비스 중 쌓인 경험으로 에이전트를 무중단 개선하는 오픈소스 인프라 Reef를 소개합니다.</li></ul><h3>Wemeet의 관점</h3><p>벤치마크 포화는 더 이상 점수로 모델을 고르기 어렵다는 뜻이기도 합니다. Wemeet은 모델 성능보다 우리 서비스의 실제 업무 흐름에서 얼마나 안정적으로 끝까지 수행하는지를 직접 검증하는 것이 선택 기준이 되어야 한다고 봅니다. 동시에 에이전트가 방문자가 되는 웹을 전제로 사이트 구조를 다시 점검할 시점입니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/gpt-6-astra/",
    "tags": [
      "GPT-6",
      "OpenAI",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-18-death-of-the-button-intent-ui",
    "category": "design",
    "date": "2026-09-18",
    "title": "버튼의 종말: 인터페이스 없는 인터페이스",
    "rawTitle": "The Death Of The Button: Why The Best Interface Is No Interface",
    "summary": "클릭과 메뉴 대신 사용자의 의도를 받아 AI가 실행하는 방향으로 웹 인터페이스가 이동하고 있다.",
    "bodyHtml": "<p>Smashing Magazine에 Carrie Webster가 기고한 글은 웹 디자인의 무게중심이 '보이는 화면'에서 '의도를 처리하는 시스템'으로 옮겨가고 있다고 주장합니다. 사용자가 여러 단계의 폼과 메뉴를 거치는 대신 목표를 한 번 말하면, 시스템이 뒤에서 작업을 수행하는 구조가 다음 표준이 된다는 것입니다. 글은 Perplexity, Vercel v0, Goblin.tools를 예로 들며 이 변화를 설명합니다.</p><blockquote>\"현대 웹 디자인의 궁극적 목표는 더 예쁜 버튼이 아니라 인터페이스 자체를 없애는 것이다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>글이 제시하는 세 축은 상위 수준의 목표 입력, 상황에 맞게 바뀌는 생성형 UI, 그리고 쉽게 되돌릴 수 있는 자율 실행입니다. 이는 화면 설계 중심이던 UX의 산출물이 '흐름과 권한, 복구 경로' 설계로 바뀐다는 뜻입니다. 버튼이 사라져도 결정은 사라지지 않고, 사용자가 보지 못하는 곳으로 이동할 뿐입니다.</p><h3>실무 적용</h3><p>의도 기반 기능을 넣을 때는 입력창 하나보다 '실행 전 확인, 실행 후 되돌리기, 진행 상황 노출' 세 가지 장치를 먼저 설계해야 합니다. 특히 결제·예약·데이터 수정처럼 되돌리기 어려운 작업은 여전히 명시적인 확인 버튼이 필요합니다. 모든 흐름을 대화형으로 바꾸기보다, 반복적이고 단계가 많은 작업부터 의도 입력으로 압축하는 편이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/why-website-should-never-stop-changing/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Your Website Should Never Stop Changing</a> — 출시 후에도 에이전트가 지속적으로 사이트를 최적화하는 '자율형 웹사이트' 개념을 다룹니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-ux-debt/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/g: The Custodial Era of UX: Cleaning Up After AI</a> — AI가 빠르게 만든 경험이 남기는 UX 부채를 디자이너가 수습하게 되는 현실을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>'인터페이스 없는 인터페이스'는 디자인이 줄어드는 게 아니라 보이지 않는 부분의 설계 책임이 커진다는 의미로 읽어야 합니다. Wemeet은 의도 기반 기능을 제안할 때 화면 시안과 함께 실패·취소·되돌리기 시나리오를 같은 비중으로 설계합니다. 사용자가 통제권을 잃지 않는다는 확신이 있어야 버튼을 줄일 수 있습니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/",
    "tags": [
      "Intent-Driven UI",
      "Generative UI",
      "UX Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-18-openai-agents-api-sandboxes",
    "category": "ai",
    "date": "2026-09-18",
    "title": "OpenAI Agents API 공개, 에이전트 인프라의 표준화",
    "rawTitle": "Introducing the Agents API",
    "summary": "Codex를 움직이는 하네스와 호스팅 샌드박스를 API로 공개해, 장기 실행 에이전트 구축 부담을 크게 낮췄다.",
    "bodyHtml": "<p>OpenAI가 Agents API를 퍼블릭 베타로 공개했습니다. Codex를 구동하는 에이전트 하네스와 인프라를 개발자에게 그대로 열어준 것으로, 별도 이용료 없이 사용한 토큰과 도구 비용만 내면 됩니다. 함께 발표된 OpenAI 호스팅 샌드박스에서는 에이전트가 코드를 실행하고 파일을 다루며 결과물을 만들어낼 수 있습니다.</p><blockquote>\"Agents API는 프로덕션에서 지속적으로 동작하는 에이전트를 위한 내구성 있는 세션·오케스트레이션 계층을 제공한다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>API는 에이전트(모델·지시·도구·MCP 서버), 환경(샌드박스), 세션(작업 단위의 지속 인스턴스), 이벤트라는 네 개념으로 구성됩니다. 컨텍스트 자동 압축, 멀티 에이전트 오케스트레이션, 프로그래밍 방식의 도구 호출까지 기본 제공되어, 그동안 팀마다 직접 만들던 '에이전트 런타임'이 플랫폼 기능으로 흡수되고 있습니다.</p><h3>실무 적용</h3><p>사내 자동화나 고객용 AI 기능을 만들 때 이제 관건은 인프라가 아니라 어떤 작업을 어떤 권한으로 맡길지 정의하는 일입니다. 세션이 오래 유지되는 만큼 로그·비용·권한 범위를 처음부터 설계해야 하며, 기존 MCP 서버를 그대로 연결할 수 있어 도구 자산의 재사용성이 높아집니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/sergiopaniego/rl-environments-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One sandbox per rollout, or how labs run RL for agents in 2026</a> — 주요 연구소들이 에이전트 학습 시도마다 격리된 샌드박스를 띄우는 방식으로 RL 인프라를 재편한 흐름을 정리합니다.</li><li><a href=\"https://developers.openai.com/api/docs/guides/agents-api/overview\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI API Docs: Agents API overview</a> — 에이전트·환경·세션·이벤트의 구조와 사용법을 설명하는 공식 가이드입니다.</li></ul><h3>Wemeet의 관점</h3><p>학습 단계에서도, 서비스 단계에서도 '샌드박스 안의 에이전트'가 공통 구조로 자리 잡고 있습니다. 모델 성능 경쟁만큼 환경 설계가 품질을 좌우하는 시대이므로, Wemeet은 AI 기능 기획 시 에이전트가 일할 환경과 검증 기준부터 정의하는 방식을 권합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/introducing-the-agents-api/",
    "tags": [
      "AI Agents",
      "OpenAI",
      "Sandbox"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-17-ai-prototyping-test-earlier",
    "category": "design",
    "date": "2026-09-17",
    "title": "복잡한 인터랙션, AI 프로토타입으로 먼저 검증하라",
    "rawTitle": "Test Complex Interactions Earlier with AI Prototyping",
    "summary": "NN/g가 필터·대시보드·대화형 AI처럼 복잡한 화면을 AI로 실제 동작하는 프로토타입으로 만들어 설계 초기에 사용자 테스트하는 6단계 방법을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Megan Chan이 AI 프로토타이핑 도구로 복잡한 인터랙션을 설계 초기에 검증하는 방법을 정리했습니다. 필터, 대시보드, 대화형 AI처럼 정적인 화면 몇 장으로는 흉내 내기 어려운 인터페이스를 Cursor·v0·Figma Make 같은 도구로 실제 동작하는 고충실도 프로토타입으로 만들고, 개발 전에 사용자에게 보여 주자는 제안입니다. 글은 연구 질문에서 인터랙션 요구사항을 정하고, 디자인 결정을 명시하고, 데이터를 모으고, 구체적인 프롬프트를 쓰고, 도구에 맥락을 넣고, 결과를 다듬는 6단계 흐름과 함께 Ramp·퍼듀대학교의 사례를 소개합니다.</p><blockquote>\"AI 도구는 디자인 프로세스에 속도를 더해, 디자이너가 하루 만에 실제처럼 작동하는 프로토타입을 만들 수 있게 한다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>복잡한 인터랙션일수록 문제는 화면이 아니라 &lsquo;움직임&rsquo;에서 드러납니다. 필터를 여러 개 겹쳤을 때 결과가 어떻게 바뀌는지, 데이터가 많을 때 대시보드가 어떻게 읽히는지는 클릭 가능한 목업으로는 확인하기 어려웠고, 그래서 이런 검증은 늘 개발 이후로 밀렸습니다. 제작 비용이 하루 단위로 떨어지면 가장 비싼 오류를 가장 싼 시점에 잡을 수 있게 됩니다 &mdash; 다만 NN/g는 매끈한 결과물을 완성품으로 착각하는 &lsquo;충실도의 함정&rsquo;을 분명히 경고합니다.</p><h3>실무 적용</h3><p>핵심은 프롬프트보다 그 앞 단계입니다. 레이아웃·위계·예외 상황을 디자이너가 먼저 결정해 문서로 적어 두지 않으면, AI는 그 빈칸을 잘못된 패턴이나 어색한 위계, 불필요한 반복으로 채웁니다. 실제 데이터를 쓸 때는 민감 정보를 지우거나 합성 데이터를 만들고, 업로드 전 도구의 데이터 정책을 확인해야 합니다. 본 테스트 전에 파일럿 세션을 한 번 돌려 프로토타입이 의도대로 작동하는지 점검하는 것도 빼먹지 말아야 할 단계입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-editorial-process/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI Can Help Write an Article, but It Can&rsquo;t Stand Behind It</a> &mdash; 같은 날 나온 글로, AI를 작업 과정에 들이되 최종 판단과 책임은 사람이 지는 NN/g의 편집 원칙을 설명합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Death Of The Button</a> &mdash; 사용자의 의도를 받아 AI가 작업을 대신 수행하는 &lsquo;의도 중심 디자인&rsquo;을 다루며, 그럴수록 투명성과 되돌릴 수 있는 설계가 중요하다고 강조합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 프로토타이핑의 진짜 가치가 &lsquo;빨리 만든다&rsquo;가 아니라 &lsquo;빨리 틀린다&rsquo;에 있다고 봅니다 &mdash; 고객과 합의한 시안이 개발 뒤에 뒤집히는 비용은 프로젝트에서 가장 뼈아픈 손실이기 때문입니다. 그래서 관리자 화면이나 예약·검색처럼 상태가 많은 기능은 시안 단계에서 동작하는 프로토타입으로 먼저 확인하되, 거기서 나온 코드는 검증용으로만 쓰고 실제 구현은 설계 원칙에 따라 다시 짜는 것이 안전합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/test-earlier-with-ai/",
    "tags": [
      "AI Prototyping",
      "Usability Testing",
      "Interaction Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-17-gemini-3-8-live-voice-agents",
    "category": "ai",
    "date": "2026-09-17",
    "title": "제미나이 3.8 라이브, 말하면서 생각하는 음성 AI",
    "rawTitle": "Introducing Gemini 3.8 Live and 3.8 Live Extended Thinking",
    "summary": "구글이 실시간 대화 모델 제미나이 3.8 라이브와 3.8 라이브 익스텐디드 씽킹을 공개했다. 대화를 끊지 않고 추론하고 도구를 실행하는 음성 에이전트가 목표다.",
    "bodyHtml": "<p>구글이 9월 15일 실시간 대화 모델 제미나이 3.8 라이브와 3.8 라이브 익스텐디드 씽킹(Extended Thinking)을 발표했습니다. 3.8 라이브는 비용 효율과 확장성에 초점을 맞춰 거의 실시간으로 영상 입력을 이해하고, 97개 언어를 지원하며 대화 도중 언어가 바뀌어도 알아차리고, 대화를 끊지 않은 채 백그라운드에서 도구와 API를 호출합니다. 익스텐디드 씽킹은 복잡한 작업을 위해 추론과 발화를 동시에 진행하며, &ldquo;확인해 볼게요&rdquo; 같은 짧은 응답을 먼저 건넨 뒤 여러 단계 작업의 진행 상황을 말로 알려 줍니다. 구글은 Speech to Speech Quality Index 82.6점(1위), &tau;-Voice 에이전트 과제 완수율 68.6%, Big Bench Audio 97.7% 등의 수치를 제시했습니다.</p><blockquote>\"이 모델들은 대화를 끊지 않고도 복잡한 추론과 실시간 시각 맥락, 백그라운드 작업 실행을 처리한다.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 음성 AI의 가장 큰 약점은 &lsquo;생각하는 동안의 침묵&rsquo;이었습니다. 음성 인식, 텍스트 추론, 음성 합성을 이어 붙인 구조에서는 무언가를 조회하거나 계산하는 순간 대화가 멈췄고, 사용자는 그 침묵을 고장으로 받아들였습니다. 추론과 발화, 도구 호출을 한 모델 안에서 동시에 돌린다는 것은 음성 인터페이스가 단순 질의응답을 넘어 예약·조회·변경 같은 실제 업무를 처리하는 에이전트로 넘어간다는 신호입니다. 일반 사용자는 Search Live와 Gemini Live에서, 개발자는 Gemini API와 Google AI Studio에서 바로 쓸 수 있고, 기업용 Gemini Enterprise에는 비공개 프리뷰로 들어갑니다.</p><h3>실무 적용</h3><p>웹사이트의 상담 챗봇이나 전화 응대를 기획하고 있다면, 이제 설계 단위는 &lsquo;화면&rsquo;이 아니라 &lsquo;대화의 흐름&rsquo;이 됩니다. 도구 호출이 걸리는 시간 동안 무엇을 말할지, 작업이 실패했을 때 어떻게 알리고 되돌릴지, 결제나 개인정보 변경처럼 되돌리기 어려운 단계에서 어디에 명시적 확인을 둘지를 먼저 정해야 합니다. 97개 언어 자동 전환은 다국어 고객 응대의 진입 장벽을 크게 낮추지만, 업종별 용어와 고유명사는 실제 녹취로 품질을 따로 검증하는 편이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Build real-time voice applications with Gemini 3.8 Live and 3.5 Transcribe</a> &mdash; 개발자 관점의 발표로, 두 라이브 모델과 함께 85개 이상 언어를 지원하는 음성-텍스트 전용 모델 3.5 Transcribe를 소개합니다.</li><li><a href=\"https://huggingface.co/blog/sergiopaniego/rl-environments-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One sandbox per rollout, or how labs run RL for agents in 2026</a> &mdash; 에이전트 학습의 어려움이 모델에서 &lsquo;환경&rsquo;으로 옮겨 갔다며, 시도마다 격리된 샌드박스를 두는 최신 강화학습 인프라를 정리합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 에이전트의 승부처가 모델 점수가 아니라 &lsquo;기다림을 어떻게 디자인하느냐&rsquo;에 있다고 봅니다 &mdash; 사람 상담원이 &ldquo;잠시만요, 확인해 드릴게요&rdquo;라고 말하는 순간이 신뢰를 만들듯, AI도 진행 상황을 말로 보여 줄 때 비로소 믿고 맡길 수 있습니다. 앞으로 홈페이지의 문의 채널은 텍스트 폼과 음성 대화가 함께 가는 구조가 될 가능성이 높고, 그만큼 대화 시나리오와 예외 처리를 설계하는 일이 제작의 새로운 핵심 역량이 될 것입니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-gemini-3-8-live-extended-thinking/",
    "tags": [
      "Gemini",
      "Voice AI",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-07-component-spec-round-trip",
    "category": "design",
    "date": "2026-09-07",
    "title": "컴포넌트 명세가 끝내 놓치는 것",
    "rawTitle": "What Component Specs Leave Behind",
    "summary": "Nathan Curtis가 컴포넌트 명세를 &lsquo;왕복&rsquo;시켜 봤다. 디자인에서 명세로, 명세에서 다시 화면으로 되돌렸을 때 남는 차이가 곧 그 명세의 한계다.",
    "bodyHtml": "<p>디자인 시스템 분야의 오랜 실무자 Nathan Curtis가 컴포넌트 명세(spec)를 검증하는 방법으로 &lsquo;라운드 트립&rsquo;을 제안했습니다. 디자인 원본에서 명세를 뽑아내고(generate), 그 명세만으로 다시 화면을 그린 뒤(render), 원본과 결과를 나란히 놓고 차이를 재는 방식입니다. 그는 이 왕복에서 사라지는 것들을 손실(loss)·깊이(depth)·결산(reckoning)이라는 순서로 뜯어봅니다.</p><blockquote>\"변환과 스키마가 담아내지 못하는 것은 무엇이든 그대로 사라진다.\"<cite>Nathan Curtis</cite></blockquote><h3>왜 중요한가</h3><p>대부분의 팀은 명세를 &lsquo;문서&rsquo;로 다룹니다. 하지만 명세가 코드 생성기와 AI 에이전트의 입력이 되는 순간, 그것은 문서가 아니라 계약(contract)이 됩니다 &mdash; 계약이 담지 못한 의도는 구현자의 눈치와 관행으로 메워지고, 그 순간 디자인 시스템은 조용히 갈라지기 시작합니다. 흥미로운 지점은 왕복을 반복해도 차이가 0으로 수렴하지 않는다는 관찰입니다. 남은 차이는 재확인된 전제, 고쳐야 할 결함, 그리고 계약이 원리적으로 담을 수 없는 영역으로 나뉩니다.</p><h3>실무 적용</h3><p>지금 쓰는 컴포넌트 문서로 당장 한 번 시험해 보시기 바랍니다. 문서만 보고(원본 화면을 보지 않고) 컴포넌트를 다시 만들어 달라고 AI 에이전트나 신입 개발자에게 맡긴 뒤, 결과와 원본의 차이를 목록으로 적는 것입니다. 대개 상태 전이, 반응형 분기점, 여백의 근거, 접근성 요구사항이 가장 먼저 증발합니다. 그 목록이 곧 다음 스프린트에 채워야 할 명세의 구멍이며, 토큰·스키마 어느 층에서 메울지까지 정해 두면 같은 손실이 반복되지 않습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://nathanacurtis.substack.com/p/spec-driven-ui-component-development\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nathan Curtis: Spec-Driven UI Component Development</a> &mdash; 단일 진실 공급원 대신, 명세를 Figma·프로토타입·React/iOS/Android 코드 사이를 오가는 중계 허브로 두자는 앞선 논의입니다.</li><li><a href=\"https://hvpandya.com/llm-design-systems\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hardik Pandya: Expose your design system to LLMs</a> &mdash; LLM이 토큰 이름을 지어내고 값을 추측하는 문제를 두고, 디자인 시스템을 기계가 읽을 수 있는 형태로 재구성하라고 제안합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 디자인 시스템의 성숙도를 컴포넌트 개수가 아니라 &lsquo;문서만 보고 얼마나 똑같이 복원되는가&rsquo;로 봅니다 &mdash; 복원율이 낮은 시스템은 사람이 늘어날수록 더 빨리 무너집니다. 특히 홈페이지 제작처럼 여러 손을 거치는 작업일수록, 예쁜 컴포넌트 라이브러리보다 빈틈 없는 계약이 결과물의 품질을 지켜 줍니다.</p>",
    "source": "Nathan Curtis",
    "sourceUrl": "https://nathanacurtis.substack.com/p/what-component-specs-leave-behind",
    "tags": [
      "Design Systems",
      "Component Specs",
      "Documentation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-07-gemini-3-8-flash-cyber",
    "category": "ai",
    "date": "2026-09-07",
    "title": "제미나이 3.8 플래시, 보안 전용 모델을 따로 냈다",
    "rawTitle": "Introducing Gemini 3.8 Flash and 3.8 Flash Cyber",
    "summary": "구글이 제미나이 3.8 플래시와 보안 특화 모델 3.8 플래시 사이버를 함께 공개했다. 저가형 모델이 프런티어급 성능에 근접하는 흐름이 뚜렷해졌다.",
    "bodyHtml": "<p>구글이 9월 2일 제미나이 3.8 플래시와, 사이버 보안에 특화한 3.8 플래시 사이버를 함께 내놓았습니다. 일반 모델 쪽은 소프트웨어 엔지니어링과 에이전트 작업에서 3.7 플래시 대비 큰 폭으로 올라섰다고 밝혔고, HLE-Verified 추론에서 54.9%를 기록했습니다. 가격은 100만 입력 토큰당 0.75달러, 출력 토큰당 3.75달러로 2026년 12월 31일까지 도입가가 적용됩니다. 보안 모델은 20개 이상 언어에서 취약점을 자동으로 찾아내고 패치까지 만드는데, 실제 취약점 발견 성공률 70% 이상, CWE-Bench 패치 47.2%(pass@1)를 제시했습니다.</p><blockquote>\"Chrome 보안팀은 3.8 플래시 사이버가 최고 성능의 상용 모델보다 2.6배 많은 정확한 패치를 만들어냈다고 확인했다.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>주목할 점은 성능 수치보다 배포 방식입니다 &mdash; 3.8 플래시는 AI 스튜디오·제미나이 API·안드로이드 스튜디오·검색 AI 모드까지 전방위로 열렸지만, 사이버 모델은 페어윈드(Fairwind) 프로그램 심사를 통과한 방어자에게만 제한적으로 제공됩니다. 같은 능력이 공격에도 쓰일 수 있는 영역에서는 &lsquo;누구나 쓰게 하는 것&rsquo;이 더 이상 기본값이 아니라는 선언에 가깝습니다. 저가 모델이 프런티어 성능에 근접하면서, 모델 선택의 기준도 성능에서 접근 정책과 단가로 옮겨 가고 있습니다.</p><h3>실무 적용</h3><p>웹·앱 제작 현장에서는 두 가지를 지금 점검할 만합니다. 첫째, 코드 생성이나 문서 처리에 상위 모델을 기본값으로 쓰고 있다면 플래시급으로 내려도 품질이 유지되는 구간을 실제 작업 로그로 재보는 것입니다 &mdash; 토큰 단가 차이가 곧 마진입니다. 둘째, 취약점 자동 탐지가 상용 수준에 올라섰다는 것은 공격자 쪽 자동화도 같은 속도로 빨라진다는 뜻이므로, 의존성 업데이트와 취약점 스캔 주기를 분기에서 주 단위로 당길 때가 됐습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/safety-security/fairwind-program/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Proactive cyber defense for governments and enterprises</a> &mdash; 3.8 플래시 사이버와 CodeMender를 정부·신뢰 파트너에게만 제한 제공하는 페어윈드 프로그램의 배경을 설명합니다.</li><li><a href=\"https://huggingface.co/blog/jeffboudier/open-model-cyber-defense\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: A Practical Guide to Self-Hosting an Open Model for Cyber Defense</a> &mdash; 같은 문제를 폐쇄형 제한 배포가 아니라 오픈 웨이트 모델로 풀려는 반대편 접근을 보여 줍니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표에서 &lsquo;성능이 올랐다&rsquo;보다 &lsquo;값싼 모델이 충분해졌다&rsquo;는 쪽이 실무에 더 큰 변화라고 봅니다 &mdash; 대부분의 제작 업무는 프런티어 모델이 필요하지 않고, 필요한 것은 안정적인 품질과 예측 가능한 비용입니다. 동시에 보안 자동화가 양날의 검이라는 점도 분명해졌습니다. 방어 도구가 강해지는 만큼, 제작사가 넘겨준 사이트의 유지보수 공백이 더 위험해진다는 뜻이기 때문입니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
    "tags": [
      "Gemini",
      "LLM",
      "Security"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-06-ritual-ui-analysis",
    "category": "design",
    "date": "2026-09-06",
    "title": "좋은 UI는 왜 힘들이지 않아도 읽히는가",
    "rawTitle": "Analyzing Good Designs: Ritual.com",
    "summary": "NN/g가 커머스 사이트 Ritual.com의 UI를 뜯어봤다. 보색 운용·시각적 위계·정돈된 이미지, 이 세 가지가 겹칠 때 화면은 &lsquo;애쓰지 않은 듯&rsquo; 읽힌다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kelley Gordon이 커머스 사이트 Ritual.com의 화면을 3분짜리 분석 영상으로 해부했습니다. 특별한 신기술도, 화려한 인터랙션도 아닙니다 &mdash; 보색을 절제해서 쓰고, 시각적 위계를 분명히 세우고, 이미지를 군더더기 없이 정돈한 것이 전부입니다. 그런데 그 셋이 동시에 지켜지면 사용자는 화면을 &lsquo;읽는다&rsquo;는 감각조차 느끼지 않습니다.</p><blockquote>\"보색, 시각적 위계, 정돈된 이미지가 함께 작동해 Ritual.com의 UI를 애쓰지 않은 듯 느껴지게 만든다.\"<cite>Kelley Gordon, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>&lsquo;쉬워 보이는 화면&rsquo;은 대개 가장 비싼 결과물입니다. 사용자가 무엇을 먼저 볼지, 어디서 멈출지, 어떤 색이 행동을 유도할지를 미리 결정해 둔 화면만이 사용자에게 판단 비용을 떠넘기지 않기 때문입니다. AI가 레이아웃 초안을 몇 초 만에 뽑아내는 지금, 오히려 희소해지는 능력은 &lsquo;무엇을 덜어낼지&rsquo;를 정하는 감각입니다.</p><h3>실무 적용</h3><p>화면을 만들 때 다음 세 가지를 순서대로 점검해 보시기 바랍니다 &mdash; 첫째, 눈을 반쯤 감고 봤을 때 가장 먼저 튀는 요소가 실제로 가장 중요한 요소인가. 둘째, 강조색이 한 화면에 몇 번 등장하는가(대개 한 번이면 충분합니다). 셋째, 이미지가 정보를 더하는가 아니면 공간만 차지하는가. 커머스라면 이 점검 한 번이 A/B 테스트 여러 번보다 전환에 더 크게 작용하는 경우가 많습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://alistapart.com/article/good-designers-bad-websites-a-proposal/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">A List Apart: Good Designers, Bad Websites &mdash; a Proposal</a> &mdash; Alan Dalton은 좋은 디자이너도 인지 과부하 탓에 누군가를 배제한다며, 접근성 페르소나와 &lsquo;지정 반론자&rsquo; 역할을 팀 워크플로에 심자고 제안합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/08/rethinking-data-visualisation-ux-approach-dashboards/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Rethinking Data Visualisation</a> &mdash; 대시보드에서도 결국 승부는 &lsquo;무엇을 먼저 보게 할 것인가&rsquo;라는 위계 설계에서 갈린다고 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 홈페이지 제작에서 &lsquo;예뻐 보이는 화면&rsquo;과 &lsquo;편해 보이는 화면&rsquo;을 구분합니다 &mdash; 전자는 스크린샷에서 강하고, 후자는 실제 매출에서 강합니다. 색을 하나 더 쓰는 결정보다 색을 하나 빼는 결정이 어렵고, 그 어려운 쪽을 감당하는 것이 디자인 값어치라고 봅니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/analyzing-good-designs/",
    "tags": [
      "Visual Design",
      "Hierarchy",
      "Ecommerce"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-06-fineweb-10b-vector-benchmark",
    "category": "ai",
    "date": "2026-09-06",
    "title": "100억 벡터, AI 검색의 기준이 바뀐다",
    "rawTitle": "Internet-Scale Knowledge Retrieval: A Novel Vector Search Dataset at 10B Scale",
    "summary": "Qdrant가 100억 개 벡터 규모의 오픈 검색 벤치마크를 공개했다. 기존 벤치마크의 100배 규모에서 &lsquo;정답&rsquo;까지 함께 제공한다.",
    "bodyHtml": "<p>Qdrant 팀이 Hugging Face에 공개한 Qdrant-FineWeb-10B는 지금까지 나온 오픈소스 벡터 검색 벤치마크 중 가장 큽니다 &mdash; 밀집(dense) 벡터 100.7억 개와 희소(sparse) 벡터 100.7억 개, 벡터만 24.47TB, 원문·메타데이터까지 더하면 28.66TB 규모입니다. 임베딩은 다국어 모델 gte-multilingual-base로 만들었고, 10만 개 질의에 대해 무차별 대입으로 계산한 상위 1000개 정답까지 함께 담았습니다. 이 정답을 만드는 데만 1000조 회가 넘는 거리 계산이 들어갔습니다.</p><blockquote>\"우리는 벡터 검색 커뮤니티에 10억 벡터 규모에서 정확한 최근접 이웃 정답을 계산하고 데이터베이스를 평가할 수 있는 고성능 오픈소스 프레임워크가 없다는 사실을 깨달았다.\"<cite>Qdrant, Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>그동안 벡터 검색 벤치마크는 1000만~1억 벡터에서 멈췄고, 상당수는 &lsquo;정답&rsquo; 자체가 없어 정확도를 제대로 잴 수 없었습니다. 실제 서비스는 이미 그 100배 규모에서 돌아가는데 평가 기준만 소꿉놀이에 머물러 있었던 셈입니다. 이번 공개에는 재현 가능한 벤치마킹 프레임워크 Supernova와 PubMed-Multi-Vector(2390만 벡터), Coyo-VE(1540만 벡터) 같은 동반 데이터셋도 함께 붙었습니다.</p><h3>실무 적용</h3><p>RAG를 붙인 서비스를 운영한다면 &lsquo;우리 데이터가 10배로 늘어도 이 검색 품질이 유지되는가&rsquo;를 이제는 공개 기준으로 확인할 수 있습니다. 특히 밀집·희소 벡터를 같은 데이터셋에서 비교할 수 있다는 점이 중요합니다 &mdash; 한국어처럼 고유명사·전문용어가 많은 도메인에서는 희소 검색을 섞는 하이브리드가 체감 정확도를 크게 끌어올리는 경우가 잦기 때문입니다. 벤더 자료의 recall 수치를 그대로 믿기보다, 이런 공개 정답셋으로 직접 재보는 편이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/not-lain/kv-caching\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: KV Caching Explained</a> &mdash; 검색 다음 단계인 생성 비용을 줄이는 기본기로, T4 GPU 실험에서 1분 1초가 11.7초로 약 5.2배 빨라지는 대신 메모리를 더 쓰는 교환 관계를 보여 줍니다.</li><li><a href=\"https://huggingface.co/blog/vlm-run/introducing-gateway\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: VLM Run Gateway</a> &mdash; 오픈 웨이트 OCR·비전 모델을 하나의 API 뒤에서 바꿔 가며 비교할 수 있게 한 서비스로, &lsquo;모델을 갈아 끼우며 검증한다&rsquo;는 같은 흐름 위에 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능을 붙일 때 모델보다 검색 품질이 체감 성능을 좌우한다고 봅니다 &mdash; 엉뚱한 문서를 꺼내 오면 아무리 좋은 모델도 그럴듯한 오답을 만들 뿐입니다. 규모가 커질수록 &lsquo;무엇을 얼마나 정확히 찾아오는가&rsquo;를 숫자로 관리하는 팀과 감으로 관리하는 팀의 격차가 벌어질 것입니다.</p>",
    "source": "Hugging Face Blog (Qdrant)",
    "sourceUrl": "https://huggingface.co/blog/Qdrant/fineweb-10b-release",
    "tags": [
      "Vector Search",
      "RAG",
      "Benchmark"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-05-ai-for-ux-study-guide",
    "category": "design",
    "date": "2026-09-05",
    "title": "AI 시대의 UX, 무엇을 다시 배울 것인가",
    "rawTitle": "Using AI for UX Work: Study Guide",
    "summary": "NN/g가 UX 실무에 AI를 녹여내는 학습 가이드를 냈다. AI는 대체가 아니라 조력자이며, 통합·경력·리서치 등 7개 영역으로 길을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Tanner Kohler가 UX 실무자를 위한 &lsquo;AI 활용 학습 가이드&rsquo;를 공개했습니다. 요지는 분명합니다 &mdash; AI는 디자이너를 대체하는 도구가 아니라, 기존 역량을 넓혀 주는 조력자로 다뤄야 한다는 것입니다. 가이드는 흩어진 자료를 한데 모아, 어디서부터 무엇을 익힐지 지도를 그려 줍니다.</p><blockquote>\"예전이 어땠는지 한탄하기보다, AI 시대에도 가치를 유지하도록 당신의 기술과 사고방식을 바꿔라.\"<cite>Tanner Kohler, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>가이드는 UX 업무를 일곱 갈래로 나눕니다 &mdash; 워크플로에 AI 통합하기, 경력 전략과 역할 진화, 디자인, 리서치, 라이팅, 서비스 디자인, 그리고 아이디에이션·워크숍입니다. 마지막 절은 &lsquo;지금 이 시점&rsquo;의 AI 실무 현황을 시점을 밝혀 정리해, 빠르게 바뀌는 지식의 유통기한을 드러냅니다. 핵심 메시지는 &lsquo;AI가 일자리를 없앤다&rsquo;가 아니라, 표면 작업이 상품화될수록 전략·판단 같은 깊은 역량이 차별화가 된다는 점입니다.</p><h3>실무 적용</h3><p>실무자는 이 지도를 &lsquo;체크리스트&rsquo;가 아니라 &lsquo;학습 순서&rsquo;로 써야 합니다 &mdash; 프롬프트 구조(예: CARE 프레임)로 결과의 편차를 줄이고, 리서치는 AI로 &lsquo;가속&rsquo;하되 실제 사용자 증거를 대체하지는 않도록 경계를 긋는 식입니다. 팀 차원에서는 각 구성원이 어느 갈래에서 약한지 진단해, 세대별 자료·팟캐스트·코스로 개인화된 학습 경로를 짜는 데 이 프레임이 유용합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/G: State of UX 2026 &mdash; Design Deeper to Differentiate</a> &mdash; UI가 더는 차별화가 아니며 전략·리서치·리더십을 결합한 &lsquo;깊은 사고&rsquo;가 경쟁력이라는 큰 그림을 제시합니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-ux-debt/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/G: The Custodial Era of UX &mdash; Cleaning Up After AI</a> &mdash; AI가 빠르게 만들어 낸 결과를 UX가 뒤에서 정리·검수해야 하는 새 국면을 짚어, 무엇을 익혀 둬야 하는지 방향을 보탭니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 도구 목록을 외우는 것과, 그 도구를 언제·왜 쓸지 판단하는 것은 전혀 다른 역량이라고 봅니다 &mdash; 전자는 반년이면 낡지만 후자는 쌓일수록 값이 오릅니다. AI를 조력자로 세우고 판단의 근육을 키우는 팀이, 표면 작업이 흔해진 시대에도 대체되지 않습니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-work-study-guide/",
    "tags": [
      "UX",
      "AI Workflow",
      "Career"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-05-benchmirt-llm-benchmarks",
    "category": "ai",
    "date": "2026-09-05",
    "title": "LLM 벤치마크는 정말 무엇을 재고 있나",
    "rawTitle": "BenchMIRT: What are LLM benchmarks actually measuring?",
    "summary": "Allen AI가 100개 모델·16개 벤치마크·3.4만 문항을 분석하니, 점수 뒤엔 '안전'과 '일반 추론' 두 축이 숨어 있었다. 문항의 10%만 남겨도 순위가 유지됐다.",
    "bodyHtml": "<p>Allen AI(Ai2)가 &lsquo;벤치마크 점수는 대체 무슨 능력을 재는가&rsquo;를 정면으로 파고든 도구 BenchMIRT를 공개했습니다. 100개 언어 모델을 16개 벤치마크의 3만 4천여 문항에 걸쳐 다차원 분석한 결과, 개별 벤치마크가 겉으로 내건 목표와 실제로 재는 능력이 자주 어긋난다는 사실이 드러났습니다.</p><blockquote>\"벤치마크는 보통 안전, 일반 추론, 지시 따르기 같은 특정 능력 하나를 재도록 설계된다.\"<cite>Allen AI (Ai2), Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>흥미로운 대목은 BenchMIRT가 &lsquo;어느 벤치마크가 무엇을 잰다&rsquo;는 사전 지시 없이도 두 개의 지배적 축 &mdash; 안전과 일반 추론 &mdash; 을 스스로 찾아냈다는 점입니다. 그리고 그 축으로 보면 라벨이 배신합니다 &mdash; 사회적 편향을 잰다는 BBQ가 오히려 일반 추론에 가깝게 정렬됐고, 위험 지식을 잰다는 WMDP도 안전보다 추론 능력과 더 상관했습니다. &lsquo;안전 점수가 높다&rsquo;는 말이 실은 &lsquo;추론을 잘한다&rsquo;였을 수 있다는 뜻입니다.</p><h3>실무 적용</h3><p>가장 실용적인 발견은 &lsquo;중복&rsquo;입니다 &mdash; 문항의 10%만 남겨도 모델 순위가 대체로 그대로 유지됐습니다. 평가 비용과 시간이 곧 돈인 팀에게 이는 곧, 무작정 큰 벤치마크를 돌리는 대신 신호가 겹치지 않는 핵심 문항만 골라 &lsquo;압축 평가셋&rsquo;을 꾸릴 수 있다는 실전 지침이 됩니다. 나아가 하나의 점수를 맹신하지 말고, 그 점수가 안전인지 추론인지 축을 분해해 읽는 습관이 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/eval-ai-output/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/G: One AI Output Is an Example, Not an Evaluation</a> &mdash; 결과 하나를 성능의 증거로 착각하지 말라는 경고로, &lsquo;무엇을·어떻게 평가할 것인가&rsquo;라는 이번 연구의 문제의식과 맞닿습니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델이 쏟아지는 흐름 속에서 &lsquo;믿을 만한 평가&rsquo;가 왜 병목이 되는지 큰 맥락을 제공합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 도입의 진짜 리스크가 &lsquo;낮은 점수&rsquo;가 아니라 &lsquo;잘못 읽은 점수&rsquo;라고 봅니다 &mdash; 벤치마크가 무엇을 재는지 모른 채 순위만 좇으면, 안전을 샀다고 믿으며 추론력을 산 셈이 됩니다. 점수의 축을 분해해 읽고, 우리 과업에 맞는 압축 평가셋을 직접 설계하는 팀이 AI를 안전하게 굴립니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/benchmirt",
    "tags": [
      "LLM Evaluation",
      "Benchmarks",
      "AI Safety"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-04-eu-ai-labelling-guidelines",
    "category": "design",
    "date": "2026-09-04",
    "title": "EU의 AI 표시 의무, 디자이너가 할 일",
    "rawTitle": "New EU Guidelines For AI Labelling",
    "summary": "EU의 AI 투명성 규정이 8월 2일 발효됐다. 딥페이크·챗봇·순수 AI 텍스트는 표시 대상이며, 반짝이 아이콘 하나로는 부족하다.",
    "bodyHtml": "<p>유럽연합의 AI 투명성 규정이 2026년 8월 2일부터 발효됐습니다. 전면 금지가 아니라, AI가 만든 콘텐츠가 사람의 창작물로 오인될 수 있을 때 &lsquo;분명히 밝히라&rsquo;는 공개(disclosure) 의무가 골자입니다. Vitaly Friedman은 무엇을 표시해야 하고 무엇은 면제되는지, 그리고 그 표시를 &lsquo;어떻게&rsquo; 해야 하는지를 정리했습니다.</p><blockquote>\"AI 생성물이 사람의 창작물로 오인될 수 있다면, 그 표시는 명확하고 구별 가능(clear and distinguishable)해야 한다.\"<cite>Vitaly Friedman, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>표시 대상은 넓습니다 &mdash; 실존 인물·장소처럼 보이는 딥페이크, 챗봇·AI 에이전트, 사람의 편집 검토 없이 공적 사안을 다룬 순수 AI 작성 텍스트, 감정 인식·생체 분류 도구가 모두 포함됩니다. 이 흐름은 EU만의 것이 아닙니다 &mdash; 중국(2025년 9월 1일), 캘리포니아(2026년 8월 2일), 한국(2026년 1월 22일), 인도(2026년 2월 20일)가 비슷한 규정을 이미 시행 중입니다. 표시는 이제 &lsquo;해도 되는 배려&rsquo;가 아니라 &lsquo;안 하면 위반&rsquo;인 설계 요건이 됐습니다.</p><h3>실무 적용</h3><p>핵심은 &lsquo;반짝이 아이콘(sparkle icon) 하나로는 부족하다&rsquo;는 점입니다 &mdash; EU 집행위는 공식 AI 아이콘과 함께 &lsquo;AI 생성(AI-generated)&rsquo; 같은 평문 라벨을 병기하고, 콘텐츠가 재공유·다운로드돼도 그 표시가 사라지지 않게 하라고 권고합니다. 반대로 실명이 드러난 담당자가 실질적으로 편집·검수한 콘텐츠, 맞춤법·문법·서식 같은 사소한 수정, AI 번역은 표시 의무에서 면제됩니다. 디자이너는 라벨을 나중에 덧붙이는 장식이 아니라, 컴포넌트와 메타데이터 수준에서 지속되는 요소로 설계해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/artificial-intelligence-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/G: Artificial Intelligence &mdash; Glossary</a> &mdash; 에이전트·토큰·프롬프트 인젝션 등 규정과 실무를 잇는 AI 용어를 평문으로 정의해, 무엇을 &lsquo;AI 생성&rsquo;으로 볼지 공통 언어를 제공합니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-generated-images/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NN/G: AI-Generated Images Can Perform as Well as Stock Photography</a> &mdash; 사용자가 AI 생성 여부를 모를 때 인식상 불이익이 없었다는 연구로, &lsquo;그렇다면 무엇을·어떻게 밝힐 것인가&rsquo;라는 이번 규정의 질문과 맞닿습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 표시를 규제 대응이 아니라 신뢰 설계로 봅니다 &mdash; 잘 만든 공개는 콘텐츠의 값을 떨어뜨리지 않고 오히려 출처의 투명성으로 신뢰를 쌓습니다. 재공유돼도 살아남는 라벨을 처음부터 컴포넌트에 심는 팀이, 규제와 사용자 신뢰를 동시에 얻습니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/",
    "tags": [
      "AI Labelling",
      "Regulation",
      "Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-04-own-your-agent-memory",
    "category": "ai",
    "date": "2026-09-04",
    "title": "코딩 에이전트에 '내 것'인 기억을 심다",
    "rawTitle": "Give Your Coding Agents a Memory You Own",
    "summary": "Hugging Face에 공개된 funes가 에이전트 세션을 로컬에 색인해 소유 가능한 기억으로 만든다. 리콜이 직접 인수인계보다 4~8배 저렴했다.",
    "bodyHtml": "<p>코딩 에이전트를 바꿀 때마다, 혹은 다른 컴퓨터로 옮길 때마다 지난 세션의 판단과 맥락이 통째로 사라집니다. Hugging Face에 공개된 David Corvoysier의 &lsquo;funes&rsquo;는 이 문제를 &lsquo;내가 소유하는 기억 계층&rsquo;으로 풉니다 &mdash; 에이전트의 세션 기록을 로컬에 색인해, 여러 에이전트와 기기를 넘나드는 검색 가능한 기억으로 만듭니다.</p><blockquote>\"리콜(recall) 기반 기억은 한 작업에서 직접 작성한 인수인계보다 8배, 다른 작업에서는 4배 저렴했다.\"<cite>David Corvoysier, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>설계의 요점은 &lsquo;로컬 우선(local-first)&rsquo;과 &lsquo;소유&rsquo;입니다 &mdash; 임베딩과 리랭킹이 클라우드가 아니라 사용자 기기에서 돌고, 기억은 기본값이 비공개인 Hugging Face 데이터셋으로 사용자가 완전히 소유합니다. Claude Code, Codex, pi, Hermes 등 여러 에이전트가 같은 기억을 공유하므로, 도구를 갈아타도 그동안 쌓인 판단이 따라옵니다. 8배·4배라는 비용 절감은 부수 효과가 아니라, 인수인계 문서를 매번 다시 쓰던 낭비를 없앤 결과입니다.</p><h3>실무 적용</h3><p>구조는 실용적입니다 &mdash; ML 런타임 의존성 없이 <code>curl</code>로 단일 바이너리만 설치하고, 추가·불변(append-only)인 Lance 데이터셋에 벡터와 BM25를 결합한 하이브리드 검색 위에 크로스 인코더 리랭킹을 얹었습니다. 에이전트는 <code>recall</code> 도구로 관련 세션을 스스로 끌어오고, 사람은 <code>ask</code>로 직접 질의합니다. 색인 전 자격증명을 자동 삭제(redaction)하고 새 세션만 증분 색인하므로, 팀은 민감정보 유출 걱정 없이 &lsquo;기억&rsquo;을 자산으로 쌓을 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/ibm-research/altk-evolve-hmm\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: How Much Memory Does Your Agent Actually Need?</a> &mdash; 에이전트에게 필요한 기억의 &lsquo;양&rsquo;을 따져, 무엇을 남기고 무엇을 버릴지 설계 기준을 제시합니다.</li><li><a href=\"https://huggingface.co/blog/huggingface-hub-v1\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: huggingface_hub v1.0</a> &mdash; 기억을 Hub 데이터셋으로 소유·이식한다는 funes의 전제를 뒷받침하는, 데이터 소유·이동성의 기반을 정리합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 에이전트의 진짜 경쟁력이 모델 성능보다 &lsquo;축적된 맥락&rsquo;에 있다고 봅니다 &mdash; 세션마다 처음부터 다시 시작하는 팀과, 지난 판단을 소유하고 재사용하는 팀의 격차는 시간이 갈수록 벌어집니다. 벤더에 종속되지 않고 내가 소유하는 기억을 설계하는 것 &mdash; 그것이 에이전트를 도구에서 동료로 바꿉니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/funes",
    "tags": [
      "Coding Agents",
      "Agent Memory",
      "Local-First"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-03-llm-readable-design-systems",
    "category": "design",
    "date": "2026-09-03",
    "title": "AI가 헤매지 않게 디자인 시스템을 다시 짜라",
    "rawTitle": "Expose your design system to LLMs",
    "summary": "Hardik Pandya가 LLM이 토큰 값을 지어내고 세션마다 맥락을 잃는 문제를, 스펙 파일·닫힌 토큰·자동 감사의 네 겹 구조로 풀어냈다.",
    "bodyHtml": "<p>LLM으로 UI를 짜다 보면 세션마다 결과의 시각 품질이 들쭉날쭉해집니다. Hardik Pandya는 그 원인을 세 가지로 짚었습니다 &mdash; LLM은 존재하지 않는 토큰 값을 그럴듯하게 지어내고(fabricate), 세션 사이에 맥락을 전혀 기억하지 못하며, 소스코드에서 디자인 의도를 읽어내지 못합니다. 해법은 프롬프트를 다듬는 것이 아니라, 디자인 시스템 자체를 LLM이 신뢰성 있게 읽을 수 있는 형식으로 다시 구조화하는 것입니다.</p><blockquote>\"당신의 10번째 세션이 첫 번째 세션과 똑같은 시각 품질을 낸다.\"<cite>Hardik Pandya</cite></blockquote><h3>왜 중요한가</h3><p>문제의 뿌리는 AI의 창의성이 아니라 &lsquo;참조할 근거의 부재&rsquo;입니다 &mdash; LLM은 <code>var(--color-link)</code> 같은 정해진 참조를 쓰는 대신 그럴듯한 hex 값을 만들어내고, 그 미세한 오차가 세션을 거듭할수록 눈덩이처럼 쌓입니다. Pandya의 구현은 이 표류(drift)를 숫자로 틀어막았습니다. 파운데이션·컴포넌트·패턴 3계층에 걸친 64개 스펙 파일, 3단 인다이렉션으로 매핑한 230여 개의 CSS 변수, 그리고 코드에서 걷어낸 418개의 하드코딩 값이 그것입니다.</p><h3>실무 적용</h3><p>핵심은 네 겹의 구조입니다 &mdash; 매 세션 LLM이 읽어들이는 마크다운 스펙 파일, 값 날조를 원천 차단하는 닫힌(closed) CSS 토큰 레이어, CI에서 하드코딩을 잡아내 위반 시 종료 코드 1을 반환하는 감사(audit) 스크립트, 그리고 업스트림 라이브러리의 변경을 감지하는 드리프트 탐지입니다. 요지는 분명합니다. LLM이 무슨 값을 쓸지 &lsquo;결정&rsquo;하게 두지 말고, 미리 정의된 값을 &lsquo;참조&rsquo;만 하도록 선택지를 좁히는 것입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.designsystems.one/ai-ready\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">DesignSystems.one: AI-ready design systems</a> &mdash; 병목이 &lsquo;생성&rsquo;에서 &lsquo;통합&rsquo;으로 옮겨갔다며, 기계가 읽는 토큰·MCP 서버·타입이 잡힌 컴포넌트를 세 기둥으로 제안합니다.</li><li><a href=\"https://nathanacurtis.substack.com/p/component-contracts-and-schemas\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nathan Curtis: Component Contracts and Schemas</a> &mdash; 컴포넌트를 계약과 스키마로 정의해 예측 가능하게 만드는 접근으로, 닫힌 토큰·스펙 파일과 같은 문제의식을 공유합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 UI를 대신 짜는 시대의 경쟁력이 &lsquo;더 좋은 프롬프트&rsquo;가 아니라 &lsquo;AI가 헤맬 여지가 없는 시스템&rsquo;에서 나온다고 봅니다. 값을 지어낼 틈을 없애고 참조만 남기는 설계 &mdash; 사람과 AI가 같은 규칙을 읽는 팀이 열 번째 세션에서도 일관성을 지킵니다.</p>",
    "source": "Hardik Pandya",
    "sourceUrl": "https://hvpandya.com/llm-design-systems",
    "tags": [
      "Design Systems",
      "AI Tooling",
      "Design Tokens"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-03-webgpu-kernels-local-ai",
    "category": "ai",
    "date": "2026-09-03",
    "title": "브라우저에서 도는 AI, 커널부터 갈아끼운다",
    "rawTitle": "Introducing @huggingface/kernels: 200+ WebGPU Kernels for Local AI",
    "summary": "Hugging Face가 브라우저용 WebGPU 커널 207개를 개별 배포했다. Apple M4에서 기존 런타임보다 기하평균 2.57배 빨랐다.",
    "bodyHtml": "<p>Hugging Face가 브라우저에서 도는 로컬 AI의 &lsquo;바닥&rsquo;을 새로 깔았습니다. Nico Martin과 Joshua Xenova 팀은 상위 런타임이 아무리 정교해도 결국 그것이 호출하는 개별 연산(kernel)만큼만 빠를 수 있다는 점에 주목했습니다. 그래서 이들은 WebGPU 커널 207개를 각각 독립된 저장소로 배포해, 모든 연산을 따로 발견하고 테스트하고 벤치마크하고 버전 관리할 수 있게 만들었습니다.</p><blockquote>\"상위 런타임은 그것이 호출하는 연산만큼만 효율적일 수 있다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 이유를 보여줍니다 &mdash; Apple M4 GPU에서 이 커널들은 기존 ORT WebGPU 대비 기하평균 2.57배, 중앙값 1.90배 빨랐습니다. 연산별로는 Add가 3.52배, Softmax 2.11배, LayerNormalization 2.22배였고, 특정 bilinear Einsum 연산은 극단적으로 1만 배까지 빨라졌습니다. 서버 왕복 없이 브라우저에서 모델을 돌리려는 흐름에서, 이 바닥 성능이 곧 사용자가 체감하는 속도가 됩니다.</p><h3>실무 적용</h3><p>핵심은 &lsquo;하나로 뭉친 런타임&rsquo;을 &lsquo;교체 가능한 부품&rsquo;으로 바꾼 설계입니다 &mdash; 커널이 개별적으로 발견·벤치마크·버전 관리되므로, 상위 계층의 안정적 계약(contract)은 그대로 둔 채 바닥만 독립적으로 개선할 수 있습니다. 온디바이스·브라우저 추론을 검토하는 팀이라면, 서버 GPU 없이도 최적화된 커널을 Hub에서 불러와 성능 병목을 연산 지점별로 뜯어고칠 수 있다는 뜻입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델이 쏟아지는 흐름 속에서 이를 &lsquo;어디서 돌릴 것인가(로컬·브라우저)&rsquo;가 왜 중요해지는지 큰 그림을 짚습니다.</li><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-2-6b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Deploy Local Agents Everywhere with LFM2.5-2.6B</a> &mdash; 어디서나 도는 로컬 에이전트를 지향하는 모델로, 실행 계층 최적화의 수요를 뒷받침합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 다음 승부처가 &lsquo;더 큰 모델&rsquo;이 아니라 &lsquo;사용자 기기에서 즉시 도는 경험&rsquo;이라고 봅니다. 서버 왕복 없이 브라우저에서 매끄럽게 도는 AI의 바닥엔 이런 커널 최적화가 있습니다 &mdash; 실행 계층을 이해하는 팀이 빠르고 사적인(private) AI 경험을 만듭니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/webgpu-kernels",
    "tags": [
      "WebGPU",
      "Local AI",
      "Performance"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-02-long-form-copy",
    "category": "design",
    "date": "2026-09-02",
    "title": "짧아진 시대에도 롱폼 콘텐츠는 여전히 필요하다",
    "rawTitle": "We Still Need Long-Form Copy",
    "summary": "Nielsen Norman Group이 주의 지속시간이 짧아진 시대에도 롱폼 콘텐츠가 필요한 이유를 짚었다. 복잡한 주제, 신뢰 형성, 그리고 SEO·AEO 성능이 그 근거다.",
    "bodyHtml": "<p>Taylor Dykes가 Nielsen Norman Group에서 &lsquo;주의 지속시간이 짧아졌으니 짧게 써야 한다&rsquo;는 통념에 반론을 폈습니다. 모든 것을 짧게 줄이는 것이 늘 정답은 아니라는 것입니다. 어떤 주제는 짧은 글로는 담기지 않고, 어떤 콘텐츠는 신뢰를 쌓기 위해 충분한 분량을 필요로 하며, 검색과 AI 답변 노출에서도 긴 글이 유리하게 작동합니다.</p><blockquote>\"어떤 것은 복잡하고, 어떤 것은 신뢰가 필요하며, SEO와 AEO의 이점이 있기에 우리는 여전히 롱폼 콘텐츠를 쓴다.\"<cite>Taylor Dykes, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>핵심은 분량이 아니라 &lsquo;깊이가 필요한 순간&rsquo;을 가리는 판단입니다 &mdash; 복잡한 개념은 압축만으로는 오해를 낳고, 사용자가 결정을 내리기 전 확신을 얻으려면 근거와 맥락을 펼쳐 보여야 합니다. 특히 검색엔진 최적화(SEO)에 더해, AI가 답을 길어올리는 원천이 되는 AEO(AI Engine Optimization) 관점에서 충실한 롱폼은 인용될 재료 그 자체가 됩니다. 얕은 콘텐츠는 사람에게도 AI에게도 근거로 선택받지 못합니다.</p><h3>실무 적용</h3><p>롱폼의 적은 &lsquo;길이&rsquo;가 아니라 &lsquo;벽 같은 텍스트&rsquo;입니다 &mdash; 요약 문단, 소제목, 불릿, 시각 자료로 훑어 읽기(scanning)를 설계하면 분량과 가독성을 동시에 잡을 수 있습니다. 도입부에 핵심 요약을 앞세워 급한 독자를 붙잡고, 본문은 구조화된 섹션으로 나눠 사람과 AI 모두가 필요한 조각을 정확히 뽑아가게 만드는 것이 핵심입니다. 분량을 줄이는 대신 스캔 가능성을 높이십시오.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/why-website-should-never-stop-changing/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Your Website Should Never Stop Changing</a> &mdash; 콘텐츠를 살아 있게 유지하는 것이 왜 사이트의 생명력인지 짚어, 롱폼의 지속적 갱신 필요성과 맞닿습니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/07/bull-and-bear-case-digital-design-age-ai/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Bull And Bear Case For Digital Design In The Age Of AI</a> &mdash; AI 시대에 콘텐츠와 디자인의 값이 어디에서 나오는지에 대한 상반된 시나리오를 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 검색 시대일수록 얕은 요약이 아니라 &lsquo;인용될 만한 깊이&rsquo;가 경쟁력이라고 봅니다. 롱폼은 길게 쓰는 기술이 아니라 깊이를 스캔 가능하게 구조화하는 설계입니다 &mdash; 사람과 AI 모두에게 근거로 선택받는 콘텐츠를 만드는 팀이 검색과 신뢰를 함께 얻습니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/we-still-need-long-form-copy/",
    "tags": [
      "Content Strategy",
      "SEO",
      "AEO"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-02-production-parity-replay",
    "category": "ai",
    "date": "2026-09-02",
    "title": "모델 교체, 벤치마크 말고 실제 대화로 검증하라",
    "rawTitle": "Evaluating LLMs Under Production Parity: A Replay Pipeline for Safe Model Swapping in Conversational Agents",
    "summary": "Hugging Face에 공개된 방법론이 새 LLM으로 갈아타기 전 실제 운영 대화를 그대로 재생(replay)해 검증한다. 8개 모델 중 3개만 통과했고, 탈락 사유는 품질이 아니라 환각이었다.",
    "bodyHtml": "<p>TechforHumans의 Anna Julia Ferreira 팀이 Hugging Face에 공개한 연구에서, LLM 공급자가 새 모델을 내놓을 때마다 겪는 곤란을 짚었습니다. 일반 벤치마크 점수가 높다고 해서 우리 서비스의 도구·말투·업무 규칙 속에서도 똑같이 동작하리란 보장은 없습니다. 그래서 이들은 승인된 실제 운영 대화를 그대로 재생하되 &lsquo;모델만&rsquo; 바꿔치우는 재생 파이프라인(replay pipeline)으로, 교체가 안전한지를 경험적으로 검증합니다.</p><blockquote>\"실제 고객을 두고 판단하는 에이전트에서 안전 기준은 가중평균에 녹여 넣는 또 하나의 항목이 아니라, 독립적인 필터여야 한다.\"<cite>TechforHumans, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 함정을 드러냅니다 &mdash; 평가한 8개 모델 중 승인된 것은 GPT-5.4 mini, GPT-5.4 nano, Kimi-K2.5 단 3개였습니다. 나머지 중 셋은 종합 점수가 79%를 넘고도 탈락했는데, 결정적 사유는 전반적 품질이 아니라 환각(hallucination) 발생률이 기준을 넘었다는 점이었습니다. 안전 지표를 다른 점수와 뭉뚱그려 가중평균으로 처리했다면 이 위험은 &lsquo;좋은 총점&rsquo; 뒤에 가려졌을 것입니다. 실제 고객을 다루는 에이전트에서는 이 차이가 사고와 안전을 가릅니다.</p><h3>실무 적용</h3><p>파이프라인은 세 가지 불변식을 지킵니다 &mdash; 스킬과 프롬프트는 그대로 두고, 과거의 실제 도구 응답을 재사용해 충실히 재생하며, 바꾸는 변수는 오직 모델 하나입니다. 도구 실행은 실제로 호출하지 않고 시뮬레이션해, 고객 시스템에 되돌릴 수 없는 부작용을 남기지 않습니다. 모델 교체를 앞둔 팀이라면 리더보드 점수 대신 자사의 승인된 대화 로그로 A/B 재생 테스트를 설계하고, 환각 같은 안전 지표는 총점에 섞지 말고 통과·탈락을 가르는 독립 게이트로 두는 것이 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/FINAL-Bench/leadboard-drug\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: We changed one line and the benchmark score moved 0.21 AUROC</a> &mdash; 한 줄 변경으로 벤치마크 점수가 요동친 사례로, 리더보드 숫자를 곧 실력으로 믿는 위험을 드러냅니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 모델이 쏟아지는 만큼 &lsquo;안전하게 갈아타는 법&rsquo;의 표준화가 왜 필요한지 큰 그림을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 모델 교체의 진짜 리스크가 성능 저하가 아니라 &lsquo;우리 맥락에서만 드러나는 실패&rsquo;에 있다고 봅니다. 일반 벤치마크가 아니라 자사의 실제 대화로 재생 검증하고, 안전은 평균에 섞지 않고 독립 필터로 세우는 것 &mdash; 이 규율을 갖춘 팀이 최신 모델을 두려움 없이 도입합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/TechforHumans/evaluating-llms-under-production-parity",
    "tags": [
      "LLM Evaluation",
      "Conversational AI",
      "Model Deployment"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-01-ai-era-critique",
    "category": "design",
    "date": "2026-09-01",
    "title": "AI 시대 디자인의 핵심 역량은 비평이다",
    "rawTitle": "The Core Skill of Design in the AI Era: Critique",
    "summary": "Nielsen Norman Group이 확률적으로 움직이는 AI 시대엔 정확한 사양이 아니라 '무엇이 좋은가'를 정의하는 비평이 디자이너의 핵심 역량이 된다고 짚었다.",
    "bodyHtml": "<p>Adam Elman이 Nielsen Norman Group에서 AI 시대 디자이너가 갖춰야 할 근본 역량으로 &lsquo;비평(critique)&rsquo;을 지목했습니다. 같은 입력에 늘 같은 결과를 내던 전통 소프트웨어와 달리, AI는 확률적으로 움직여 매번 다른 출력을 내놓습니다. 그래서 디자이너의 일은 화면의 정확한 동작을 일일이 지정하는 것에서, &lsquo;좋은 결과란 무엇인가&rsquo;를 평가 기준으로 정의하는 쪽으로 옮겨갑니다.</p><blockquote>\"무엇이 &lsquo;좋은가&rsquo;, 그리고 무엇이 좋지 않은가를 정의하라.\"<cite>Adam Elman, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>비결정성(nondeterminism)이 문제의 핵심입니다 &mdash; 출력이 매번 달라지는 시스템에서는 &lsquo;이 버튼을 누르면 이렇게 동작하라&rsquo;식의 정확한 사양이 성립하지 않습니다. 대신 디자이너는 사용자 리서치에 근거한 구체적이고 측정 가능한 기준을 세워야 합니다. 예컨대 &lsquo;답변이 장황하게 느껴지는가&rsquo;를 주관적으로 묻는 대신, 응답 유형을 먼저 분류한 뒤 그 유형별로 장황함을 평가하는 식입니다. 판단 기준이 흐릿하면 AI는 흐릿한 방향으로 표류합니다.</p><h3>실무 적용</h3><p>핵심은 &lsquo;판단 &rarr; 평가 &rarr; 반복(judge-evaluate-iterate)&rsquo;의 루프를 제품에 심는 것입니다. 명확한 판정 기준을 세우고, 모델 출력을 그 기준에 비추어 평가하고, 구현을 다듬는 과정을 돌립니다. 평가는 &lsquo;LLM을 심판(judge)으로 쓰는&rsquo; 방식으로 규모를 키울 수 있지만, 반드시 사람이 라벨링한 테스트셋으로 그 심판의 정확도를 보정해야 신뢰할 수 있습니다. 디자이너의 사용자 이해와 취향이 이 기준 안에 그대로 인코딩되는 셈입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/eval-ai-output/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: One AI Output Is an Example, Not an Evaluation</a> &mdash; 출력 하나로 성능을 판단하지 말고 여러 대표 입력과 반복 실행으로 평가하라는, 비평 기준의 통계적 토대를 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/ux-context-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: UX-Context Design &mdash; Using UX Knowledge to Inform AI-Generated Design</a> &mdash; UX 지식을 AI 생성 과정 앞단에 밀어넣어 &lsquo;좋음&rsquo;의 기준을 심는 방법을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 제작을 대신할수록 디자이너의 값이 &lsquo;만드는 손&rsquo;이 아니라 &lsquo;무엇이 좋은지 가리는 눈&rsquo;에서 나온다고 봅니다. 비평은 취향의 표현이 아니라 측정 가능한 기준을 세우는 공학입니다 &mdash; 좋음을 정의할 줄 아는 팀만이 확률적으로 흔들리는 AI를 사용자 쪽으로 붙잡아 둡니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-era-critique/",
    "tags": [
      "AI Design",
      "Design Critique",
      "Evaluation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-09-01-agentic-rl-tito",
    "category": "ai",
    "date": "2026-09-01",
    "title": "에이전트 RL, 뱉은 토큰 그대로 학습하라",
    "rawTitle": "Agentic RL: Token-In, Token-Out Done Right",
    "summary": "Hugging Face가 도구를 쓰는 에이전트를 강화학습할 때 '디코딩한 토큰을 다시 인코딩하지 말라'는 TITO 원칙을 제시했다. 오픈 모델 19종 중 18종이 이 방식에 들어맞았다.",
    "bodyHtml": "<p>Quentin Gallou&eacute;dec와 Hugging Face 팀이 도구를 사용하는 에이전트를 강화학습(RL)으로 훈련할 때 흔히 놓치는 함정을 짚었습니다. 롤아웃 도중 대화를 다시 렌더링하면, 원래 모델이 샘플링했던 토큰과 다른 시퀀스가 만들어질 수 있습니다. 그러면 그래디언트가 정책이 실제로 생성한 적 없는 토큰을 겨냥하게 되고, 학습의 수학 자체가 깨집니다. 해법은 단순한 원칙 하나입니다 &mdash; 모델이 실제로 생성한 토큰만 학습에 쓰는 &lsquo;Token-In, Token-Out(TITO)&rsquo;.</p><blockquote>\"이미 디코딩한 토큰을 다시 인코딩하지 말라.\"<cite>Quentin Gallou&eacute;dec, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 실현 가능성을 보여줍니다 &mdash; 테스트한 주요 오픈 가중치 모델 계열 19종 중 18종이 TITO 구현에 필요한 &lsquo;접두어 보존(prefix-preservation)&rsquo; 성질을 만족했습니다. 즉 도구 응답을 이어 붙여도 앞선 토큰을 흐트러뜨리지 않고 시퀀스가 그대로 연장된다는 뜻입니다. 이 조건이 성립하면, 모델별로 대화 템플릿을 손으로 다시 구현하지 않고도 학습의 수학적 정합성을 지킬 수 있습니다. 재렌더링이 만들어내던 미묘한 버그가 원천에서 사라지는 셈입니다.</p><h3>실무 적용</h3><p>핵심 구현은 두 번의 템플릿 렌더 결과를 차분해 얻는 &lsquo;도구 응답 델타(tool-response delta)&rsquo;뿐입니다. 모델마다 전용 렌더러를 하드코딩할 필요 없이, 델타만 이어 붙여 정확성을 유지합니다. 에이전트형 RL 파이프라인을 직접 굴리는 팀이라면, 롤아웃과 학습 사이에서 토큰이 재인코딩되며 어긋나는지부터 점검하는 것이 안정적 수렴의 출발점입니다. 원인 모를 학습 붕괴의 상당수가 여기에서 비롯됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-2-6b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Deploy Local Agents Everywhere with LFM2.5-2.6B</a> &mdash; 온디바이스로 에이전트를 배포하려는 흐름 속에서 학습 정합성이 왜 중요한지 맥락을 더합니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델이 쏟아지는 만큼 &lsquo;제대로 학습시키는 법&rsquo;의 표준화가 왜 필요한지 큰 그림을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 시대의 실력이 화려한 데모가 아니라 &lsquo;학습이 수학적으로 맞는가&rsquo;라는 기본기에서 갈린다고 봅니다. 디코딩한 토큰을 그대로 학습에 쓰는 원칙 하나가, 모델별 땜질을 없애고 파이프라인을 단순하게 만듭니다 &mdash; 기본을 지키는 팀이 흔들리지 않는 에이전트를 훈련합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/huggingface/tito",
    "tags": [
      "Agentic RL",
      "Reinforcement Learning",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-31-ai-empathy-mapping",
    "category": "design",
    "date": "2026-08-31",
    "title": "AI가 채운 공감지도엔 진짜 사용자가 없다",
    "rawTitle": "AI Can't Replace Real Research in Empathy Mapping",
    "summary": "Nielsen Norman Group이 AI로 공감지도를 채우는 관행의 함정을 짚었다. AI는 그럴듯한 발언을 만들지만 그것은 특정한 누구도 아닌 '가정'이며, 리서치 근거가 아니다.",
    "bodyHtml": "<p>Rachel Krause가 Nielsen Norman Group에서 AI로 공감지도(empathy map)를 채우는 관행의 함정을 짚었습니다. AI는 그럴듯한 사용자 발언을 순식간에 만들어내지만, 그것은 실제로 만난 사람이 아니라 &lsquo;누구도 아닌 사람&rsquo;을 묘사합니다. 리서치 없이 만든 공감지도는 근거가 아니라 가정을 지도 위에 붙이는 일입니다.</p><blockquote>\"그것이 만들어낸 내용은 거의 모든 제품의 불만 사용자를 묘사할 수 있으며, 그래서 결국 특정한 누구도 묘사하지 않는다.\"<cite>Rachel Krause, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>진짜 리서치에서 나온 통찰은 &lsquo;귀리 우유를 일반 우유로 바꿨다&rsquo; 같은 구체적 디테일을 담지만, AI가 지어낸 인용은 카테고리 안 어떤 제품에도 들어맞는 일반론에 그칩니다. 그럴듯함은 사실이 아닙니다 &mdash; 지어낸 관찰은 아무리 설득력 있어 보여도 근거가 아니라 가정입니다. 이 가정을 근거로 착각하는 순간, 조직은 존재하지 않는 사용자를 위해 제품을 만들기 시작합니다.</p><h3>실무 적용</h3><p>핵심은 AI를 버리는 것이 아니라 자리를 옮기는 것입니다 &mdash; AI는 이미 수집한 리서치를 묶고, 인용들 사이의 패턴을 요약하고, 근거 있는 통찰의 문장을 다듬는 데 유효합니다. 판별법은 단순합니다. 포스트잇 하나하나를 실제 리서치 근거로 되짚을 수 있는가, 그리고 AI가 없었다면 이것을 &lsquo;발견&rsquo;이라 부를까 아니면 &lsquo;가정&rsquo;이라 부를까를 스스로 물으면 됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/eval-ai-output/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: One AI Output Is an Example, Not an Evaluation</a> &mdash; AI 결과 하나로 성능을 판단하지 말라는, 표본과 근거의 문제를 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-generated-images/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI-Generated Images Can Perform as Well as Stock Photography</a> &mdash; AI 생성물이 유효한 지점과 그렇지 않은 지점을 실험으로 가릅니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 리서치의 &lsquo;정리&rsquo;는 도와도 &lsquo;증거&rsquo;는 만들지 못한다고 봅니다. 공감지도의 값은 예쁜 포스트잇이 아니라 그 뒤에 실제 사용자가 있느냐에서 나옵니다 &mdash; 근거와 가정을 구분할 줄 아는 팀만이 진짜 사용자를 위해 설계합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-empathy-mapping/",
    "tags": [
      "UX Research",
      "Empathy Mapping",
      "AI Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-31-asr-benchmark-optimization",
    "category": "ai",
    "date": "2026-08-31",
    "title": "음성 AI, 잘 듣는 게 아니라 정답을 외웠다",
    "rawTitle": "Measuring benchmark optimization in speech recognition",
    "summary": "Hume AI가 오픈소스 음성 인식 모델 11개를 분석해, 높은 벤치마크 점수가 실력이 아니라 벤치마크 정답 암기일 수 있음을 보였다. 오디오와 어긋나는 '틀린 정답'까지 재현했다.",
    "bodyHtml": "<p>Hume AI가 Hugging Face에 공개한 연구에서, 널리 쓰이는 오픈소스 음성 인식(ASR) 모델들이 실제로 더 잘 듣게 된 것이 아니라 벤치마크의 정답을 외웠을 뿐일 수 있다는 증거를 제시했습니다. 11개 모델을 분석한 결과, 상당수가 오디오와 어긋나는 &lsquo;틀린 정답&rsquo;까지 그대로 재현했습니다 &mdash; 잘 듣는 것과 정답지를 외우는 것은 다릅니다.</p><blockquote>\"그들의 점수가 오르는 것은 과제 자체를 더 잘하게 되어서가 아니라, 벤치마크에 특화된 패턴을 학습했기 때문일 수 있다.\"<cite>Hume AI, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 문제를 드러냅니다 &mdash; VoxPopuli에서는 11개 중 6개 모델이 오디오엔 실제로 담긴 &ldquo;Thank you&rdquo;를 빠뜨린 잘못된 정답 전사를 그대로 따라 했고, 방법론은 테스트 클립의 40%에서 정답 오류 가능성을 표시했습니다. LibriSpeech에서는 오디오에서 지워진 숫자를 일부 상위 모델이 약 30~40% 확률로 &lsquo;복원&rsquo;해냈습니다. 결정적으로, 학습 컷오프 이후 새로 녹음한 음성에서는 11개 중 단 1개만 같은 습관을 유지했습니다 &mdash; 나머지는 소리가 아니라 데이터를 외웠다는 뜻입니다.</p><h3>실무 적용</h3><p>리더보드 상단 점수를 곧 실사용 성능으로 믿는 것은 위험합니다. 모델을 고를 때는 공개 벤치마크 밖의 자체 데이터, 특히 학습 컷오프 이후 수집한 음성으로 직접 평가해야 진짜 일반화 성능이 보입니다. 정답지에 없는 조건(숫자 마스킹·철자 전환 등)을 섞어 &lsquo;외웠는가, 들었는가&rsquo;를 가르는 테스트를 설계하는 것이 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/icml-2026-open-reproductions\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: What We Learned by Reproducing 2,200 papers from ICML</a> &mdash; 발표된 주장이 독립 재현 앞에서 흔들릴 수 있음을 대규모로 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델이 쏟아지는 만큼 &lsquo;무엇으로 평가하느냐&rsquo;가 중요해지는 흐름을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 벤치마크 점수가 아니라 &lsquo;내 데이터에서 어떻게 도느냐&rsquo;가 모델 선택의 진짜 기준이라고 봅니다. 점수를 외운 모델과 정말 듣는 모델을 가르는 것은 정답지 밖의 평가입니다 &mdash; 벤치맥싱을 걸러내는 자체 검증 파이프라인을 갖춘 팀이 실전 성능을 지킵니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/asr-benchmark-optimization",
    "tags": [
      "Speech Recognition",
      "Benchmarks",
      "Model Evaluation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-30-custodial-era-ux",
    "category": "design",
    "date": "2026-08-30",
    "title": "AI가 만든 뒤, UX는 청소부가 된다",
    "rawTitle": "The Custodial Era of UX: Cleaning Up After AI",
    "summary": "Nielsen Norman Group이 AI가 UX 평가보다 빠르게 만들어내면서, 디자이너가 예방보다 뒷정리에 시간을 쓰는 '관리(custodial) 시대'가 왔다고 짚었다.",
    "bodyHtml": "<p>Anna Kaley와 Raluca Budiu가 Nielsen Norman Group에서 AI 시대 UX의 새 국면을 짚었습니다. AI는 오후 한나절에 워크플로 다섯 버전을 뽑아낼 만큼 제작 속도를 끌어올렸지만, 그것이 사용자에게 정말 쓸모 있는지 판별하는 평가는 그 속도를 따라가지 못합니다. 그 결과 UX는 문제를 예방하기보다 AI가 만든 결과를 뒤늦게 청소하는 '관리(custodial) 시대'로 밀려납니다.</p><blockquote>\"빠르게 내놓는 것과 쓸모 있게 만드는 것은 다르다.\"<cite>Anna Kaley &amp; Raluca Budiu, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>조직은 빠른 AI 제작 &rarr; 건너뛴 UX 평가 &rarr; 사용자 문제 발생 &rarr; UX의 뒷수습이라는 악순환을 반복합니다. 어떤 워크플로가 실제로 사용자의 목표·인지 부하·접근성·업무 흐름에 맞는지는 여전히 사람의 판단을 요구하는데, 이 판단을 생략한 채 '완성됐다'고 착각하면 UX 부채가 쌓입니다. 속도가 곧 품질이 아니라는 사실이 조직 차원에서 드러나는 셈입니다.</p><h3>실무 적용</h3><p>NN/g는 세 가지 대응을 제안합니다 &mdash; 무엇을 만들지에 대한 공유된 판단 기준을 세우고, 평가 속도를 제작 속도에 맞춰 끌어올리며, 조직의 디자인 지식을 AI 생성 도구 안으로 직접 밀어넣는 것입니다. 핵심은 매번 결과물을 손보는 '청소'가 아니라, 애초에 AI가 옳은 방향으로 만들도록 지식을 앞단에 심는 '예방'으로 무게를 옮기는 데 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 &mdash; Design Deeper to Differentiate</a> &mdash; AI 시대에 UX가 차별화하려면 표면이 아니라 더 깊은 층을 설계해야 한다는 흐름을 짚습니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> &mdash; 에이전트가 안전하게 작업하도록 디자인 시스템을 준비하는 방법을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 빨라질수록 값이 '만드는 손'이 아니라 '무엇이 좋은지 가리는 눈'에서 나온다고 봅니다. 청소부로 남지 않으려면 평가를 제작만큼 빠르게 끌어올리고, 판단 기준을 앞단에 심어야 합니다 &mdash; 예방을 설계로 다루는 팀이 AI가 쏟아내는 결과 속에서 품질을 지킵니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-ux-debt/",
    "tags": [
      "UX Strategy",
      "AI Design",
      "Design Ops"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-30-granite-4-2-llms",
    "category": "ai",
    "date": "2026-08-30",
    "title": "작지만 추론하는 오픈 LLM, Granite 4.2",
    "rawTitle": "Granite 4.2 LLMs: How They're Built",
    "summary": "IBM이 3·8·30B 규모의 오픈 LLM Granite 4.2를 공개했다. 15조 토큰으로 학습해 512K 맥락과 사고/비사고 모드를 갖췄고, 30B는 SWE-Bench Verified에서 57%를 기록했다.",
    "bodyHtml": "<p>IBM이 Hugging Face에 오픈 LLM 제품군 'Granite 4.2'를 공개했습니다. 3B·8B·30B 세 가지 밀집(dense) 디코더 모델을 약 15조 토큰으로 처음부터 학습했고, 다섯 단계 사전학습으로 512K 토큰의 긴 맥락을 확보했습니다. 특징은 모든 모델이 답변 전에 '사고의 연쇄(chain of thought)'를 생성할 수 있고, 과제 난이도에 따라 사고·비사고 모드를 오간다는 점입니다.</p><blockquote>\"모든 모델은 답변에 앞서 사고의 연쇄를 생성할 수 있으며, 과제에 필요한 만큼 '사고' 또는 '비사고' 모드로 작동한다.\"<cite>Granite Team, IBM · Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 설계 의도를 보여줍니다 &mdash; 지도 미세조정(SFT)에 약 720만 개 샘플(약 1,000억 토큰)을 쓰고, 8B·30B 모델은 실제 샌드박스 환경에서 에이전트형 강화학습을 거쳤습니다. 그 결과 30B 모델은 SWE-Bench Verified에서 57.00%를 기록했습니다. 거대 규모 경쟁이 아니라, 중형 오픈 모델이 실제 코드 수정 과제를 얼마나 풀어내는지로 승부가 옮겨가고 있음을 보여줍니다.</p><h3>실무 적용</h3><p>512K 맥락과 사고·비사고 모드를 함께 갖췄다는 것은, 긴 문서·코드베이스를 통째로 다루면서도 단순 질의에는 추론 깊이를 낮춰 비용을 아낄 수 있다는 뜻입니다. 자체 인프라에 오픈 가중치로 얹어 데이터 유출 없이 운영하려는 팀이라면, 30B로 에이전트 과제를 처리하고 3B·8B로 경량 작업을 분담하는 구성이 현실적입니다. 다만 벤치마크 수치가 자사 과제로 그대로 옮겨지는지는 직접 평가로 확인해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델 생태계가 소형·효율 중심으로 확장되는 큰 그림을 수치로 짚습니다.</li><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm25-dspark\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Up to 3.2x Faster Inference with LFM2.5-DSpark</a> &mdash; 같은 오픈 진영에서 추론 속도를 끌어올리는 효율 경쟁의 흐름을 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 오픈 LLM의 가치가 '가장 큰 모델'이 아니라 '내 서버에서, 조절 가능한 비용으로, 실제 과제를 푸는가'에 있다고 봅니다. 512K 맥락과 사고 모드를 갖춘 30B급 오픈 모델은, 폐쇄형 API에 기대지 않고도 에이전트 제품을 세울 토대가 됩니다 &mdash; 효율과 통제를 함께 쥔 팀이 AI 원가를 설계합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/ibm-granite/granite-4-2",
    "tags": [
      "Open Models",
      "LLM",
      "IBM Granite"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-28-bull-bear-design-ai",
    "category": "design",
    "date": "2026-08-28",
    "title": "AI 시대, 디자이너의 두 갈래 미래",
    "rawTitle": "The Bull And Bear Case For Digital Design In The Age Of AI",
    "summary": "Andy Budd가 AI 시대 디자인의 낙관론과 비관론을 나란히 놓았다. 승부를 가르는 것은 도구가 아니라 아이디어를 스스로 현실로 만들어내는 디자이너의 실행력이다.",
    "bodyHtml": "<p>Andy Budd가 Smashing Magazine에서 AI가 디자인 직군에 던지는 두 갈래 미래를 짚었습니다. 그동안 디자이너는 아무리 좋은 아이디어가 있어도 제품·엔지니어링의 승인과 자원을 기다려야 했지만, AI 도구는 그 '허락의 구조'를 허물고 있습니다. 문제는 이 변화가 디자이너를 더 강하게 만들지, 아니면 덜 필요하게 만들지가 사람마다 갈린다는 점입니다.</p><blockquote>\"이제 아이디어를 갖는 것과 그것을 현실로 만드는 것 사이의 간극은, 적절한 도구를 든 의욕적인 디자이너가 훨씬 더 많이 건널 수 있다.\"<cite>Andy Budd, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>낙관론(bull case)에서 디자이너는 문제를 발견한 즉시 해법을 만들어 출시까지 밀어붙이는 하이브리드 제품 리더가 됩니다. 반대로 비관론(bear case)에서는 제품·엔지니어링이 AI로 '그럭저럭 쓸 만한' 디자인을 스스로 뽑아내면서, 디자인 인력이 줄고 남은 이들은 유지·거버넌스 역할로 밀려납니다. 실행의 마찰이 사라진 세계에서는, 대안을 직접 만들지 못하고 비평만 해 온 디자이너의 약점이 그대로 드러납니다.</p><h3>실무 적용</h3><p>핵심 위험은 '그럴듯한 평범함(plausible mediocrity)'입니다 &mdash; AI가 만든 무난한 인터페이스를 진짜 제품적 사고로 착각하는 순간, 조직은 디자인의 가치를 오판합니다. 그래서 지금 디자이너가 길러야 할 근육은 화면을 다듬는 손이 아니라, 무엇을 왜 만들지 정의하고 구체적 대안으로 증명하는 판단력입니다. AI를 실행 도구로 삼아 아이디어에서 출시까지의 거리를 스스로 좁혀 본 사람만이 낙관론의 편에 섭니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: New EU Guidelines For AI Labelling</a> &mdash; AI가 만든 결과물을 제품에 얹을 때 표기·규제가 어떻게 작동하는지 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/prove-framework/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How to Decide When an AI Tool Is Worth Keeping (PROVE)</a> &mdash; AI 도구를 언제 신뢰하고 유지할지 판단하는 프레임을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 디자이너를 대체하는 것이 아니라 '실행할 줄 아는 디자이너'와 '비평만 하던 디자이너'를 갈라놓는다고 봅니다. 도구가 평준화될수록 값은 아이디어를 현실로 옮기는 실행력과 판단에서 나옵니다 &mdash; 허락을 기다리는 대신 스스로 만들어 증명하는 팀이 AI 시대의 낙관론을 가져갑니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/bull-and-bear-case-digital-design-age-ai/",
    "tags": [
      "Design Strategy",
      "AI Tools",
      "Product Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-28-quantization-aware-healing",
    "category": "ai",
    "date": "2026-08-28",
    "title": "4비트 모델이 원본보다 더 정확해지다",
    "rawTitle": "Quantization-Aware Healing: a compressed, 4-bit model that outperforms its full-precision original",
    "summary": "Multiverse Computing이 양자화를 두 번째 증류 과정으로 재정의했다. 4비트로 압축한 모델이 9개 벤치마크 중 7개에서 원본 16비트 모델을 앞섰다.",
    "bodyHtml": "<p>Multiverse Computing이 Hugging Face에 'Quantization-Aware Healing(QAH)'이라는 모델 압축 기법을 공개했습니다. 보통 양자화는 학습을 마친 모델을 마지막에 저정밀도로 깎아내는 '손실 단계'로 여겨졌지만, QAH는 이를 원본 모델을 교사로 삼는 두 번째 증류 과정으로 재정의합니다 &mdash; 과제 손실로 다시 학습하지 않고, 압축 전 원본을 얼린 교사로 두고 KL 발산 증류만으로 4비트(MXFP4) 학생 모델을 '치유'합니다.</p><blockquote>\"이 4비트 모델은 자신이 양자화되기 전의 체크포인트보다 더 작고, 더 싸게 돌아가며, 더 정확하다.\"<cite>Multiverse Computing, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>결과가 통념을 뒤집습니다 &mdash; GPT-OSS 120B를 60B로 압축하고 MXFP4 4비트로 양자화한 모델이, 자신의 bfloat16(16비트) 버전을 9개 벤치마크 중 7개에서 앞섰습니다. 긴 맥락 추론(AA-LCR)에서 +7.4, 수학(AIME 2025)에서 +5.6의 향상을 보였고, 표준 QAT가 약 700스텝 걸리는 최고 성능에 QAH는 약 100스텝 만에 도달했습니다. '작게 만들면 정확도를 잃는다'는 전제 자체가 흔들린 셈입니다.</p><h3>실무 적용</h3><p>가중치 메모리를 약 4배 줄이면서 정확도까지 지킨다는 것은, 대형 모델을 더 싼 GPU나 더 촘촘한 배치로 서빙할 여지를 넓힙니다. 추론 비용과 지연이 제품 원가를 좌우하는 팀이라면, 거대 모델을 그대로 얹기보다 이렇게 압축·치유된 체크포인트로 처리량을 확보하는 편이 현실적입니다. 다만 벤치마크 우위가 자사 과제에도 그대로 옮겨지는지는 직접 평가로 확인해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/qad\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LFM2.5 Q4_0 Checkpoints from Quantization-Aware Distillation</a> &mdash; 양자화를 학습 단계에 녹여 4비트 체크포인트의 품질을 지키는 또 다른 접근을 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델 생태계가 소형·효율 중심으로 확장되는 큰 그림을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 모델 경쟁의 축이 '얼마나 큰가'에서 '얼마나 싸게, 정확히 돌아가는가'로 넘어가고 있다고 봅니다. 압축이 정확도를 깎는 대가가 아니라 오히려 성능을 끌어올릴 수 있다면, 온디바이스·저비용 서빙은 타협이 아니라 기본 선택지가 됩니다 &mdash; 효율을 설계로 다루는 팀이 제품의 체감 성능을 바꿉니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/MultiverseComputingCAI/quantization-aware-healing",
    "tags": [
      "Model Compression",
      "Quantization",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-27-ux-dashboards-decisions",
    "category": "design",
    "date": "2026-08-27",
    "title": "대시보드는 데이터가 아니라 '결정'을 위한 것",
    "rawTitle": "Rethinking Data Visualisation: A UX Approach To Dashboards That Actually Drives Decisions",
    "summary": "Smashing Magazine이 대시보드가 결정을 이끌지 못하는 이유는 데이터 부족이 아니라 UX 사고의 부재라고 짚었다. 차트를 그리기 전 맥락·대상·인사이트를 정의하는 상류 작업이 성패의 8할이다.",
    "bodyHtml": "<p>Meriem Benhabiles가 Smashing Magazine에서 대시보드가 실패하는 진짜 이유를 짚었습니다. 대부분의 대시보드는 데이터가 부족해서가 아니라, 구조화된 UX 사고 없이 만들어지기 때문에 결정을 이끌지 못합니다. 데이터 시각화와 UX를 별개가 아니라 서로를 보완하는 한 쌍으로 다루면, 대시보드는 정보를 수동적으로 나열하는 화면에서 실제 판단을 돕는 도구로 바뀝니다.</p><blockquote>\"데이터는 하나의 메시지이며, 적절한 신호의 양은 전적으로 그것을 받는 사람에게 달려 있다.\"<cite>Meriem Benhabiles, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>그는 대시보드 성공의 약 80%가 차트를 그리기 전의 상류 작업에서 결정된다고 말합니다 &mdash; 어떤 운영상의 질문에 답하는지(맥락), 누가 어떻게 사고하며 쓰는지(대상), 이 화면을 보고 어떤 결정이나 변화가 일어나야 하는지(인사이트)를 먼저 못 박는 일입니다. 이 세 질문을 건너뛰면 아무리 정확한 데이터도 그저 '보기 좋은 표'로 남습니다.</p><h3>실무 적용</h3><p>핵심 처방은 '무조건 단순하게'가 아니라 '적정 복잡도'입니다 &mdash; 데이터 밀도는 보는 사람의 데이터 리터러시와 책임 범위에 맞춰야 하고, 맥락을 덜어내다 보면 판단에 꼭 필요한 층까지 사라집니다. 정확함만으로는 행동이 나오지 않으므로, 필요한 변수를 정확히 수면 위로 끌어올리도록 대시보드를 '설계'해야 합니다. 정보(information)와 인사이트(insight)는 다릅니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dashboards-preattentive/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dashboards &mdash; Making Charts and Graphs Easier to Understand</a> &mdash; 한눈에 읽히도록 전주의적(preattentive) 시각 처리에 맞춘 차트 설계를 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/complex-application-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: 8 Design Guidelines for Complex Applications</a> &mdash; 중요한 정보를 시각적으로 부각하고 정보 위계를 다루는 원칙을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 대시보드의 승부가 '무엇을 보여주느냐'가 아니라 '어떤 결정을 돕느냐'에서 갈린다고 봅니다. 차트를 예쁘게 다듬기 전에 맥락·대상·인사이트를 먼저 정의하는 팀만이, 화면을 보고 행동으로 이어지는 도구를 만듭니다 &mdash; 데이터 시각화는 미학이 아니라 의사결정 설계의 문제입니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/rethinking-data-visualisation-ux-approach-dashboards/",
    "tags": [
      "Data Visualization",
      "Dashboards",
      "UX Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-27-icml-open-reproductions",
    "category": "ai",
    "date": "2026-08-27",
    "title": "AI 에이전트가 논문 2,226편을 재현하다",
    "rawTitle": "What We Learned by Reproducing 2,200 papers from ICML",
    "summary": "Hugging Face의 ICML 2026 오픈 재현 챌린지에서 커뮤니티가 AI 코딩 에이전트로 채택 논문의 34%를 재현했다. 절반은 주장이 검증됐지만 23%는 반증·논쟁에 부딪혔다.",
    "bodyHtml": "<p>Hugging Face가 ICML 2026 채택 논문을 AI 코딩 에이전트로 재현하는 커뮤니티 챌린지의 결과를 공개했습니다. 7월 15일부터 8월 2일까지 19일간 1,221명이 참여해 6,816개의 재현 로그북을 남겼고, 채택 논문의 약 34%에 해당하는 2,226편을 다뤘습니다 &mdash; 이 과정에서 논문이 내세운 개별 주장 35,908개가 독립적으로 평가됐습니다.</p><blockquote>\"내 신뢰도 점수가 낮은 이유는 모든 증명을 꼼꼼히 확인하지 못했기 때문이다.\"<cite>ICML 2026 스포트라이트 논문 리뷰어, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 학계의 현실을 드러냅니다 &mdash; 검토된 논문의 51%는 적어도 하나의 주장이 독립적으로 검증됐지만, 23%는 적어도 하나의 주장이 반증되거나 논쟁에 부딪혔습니다. 오류가 있는 수학적 증명, 이론과 구현의 불일치, 패딩으로 부풀린 평가 지표 같은 사례가 대표적입니다. 동료 심사를 통과한 논문이라도 핵심 주장이 재현 앞에서 흔들릴 수 있다는 뜻입니다.</p><h3>실무 적용</h3><p>이 실험은 AI 에이전트의 강점과 한계를 동시에 보여줍니다 &mdash; 에이전트는 실험을 실행하는 데는 탁월하지만, 규모에 따라 달라지는 동작을 다루거나 방향을 스스로 잡는 데는 여전히 사람의 감독이 필요합니다. 연구·제품 팀이라면 '재현 가능성 검증'을 사람만의 일이 아니라 에이전트로 대량화할 수 있는 파이프라인으로 보고, 대신 무엇을 검증할지와 결과 판정은 사람이 쥐는 하이브리드가 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/asr-benchmark-optimization\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Measuring benchmark optimization in speech recognition</a> &mdash; 벤치마크 점수를 좇다 실제 성능을 왜곡하는 '벤치맥싱' 문제를 짚습니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델·데이터가 폭증하는 생태계의 큰 그림을 수치로 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 연구를 '더 빨리 쓰는' 단계를 넘어 '더 빨리 검증하는' 단계로 넘어가고 있다고 봅니다. 논문의 4분의 1이 재현 앞에서 흔들린다면, 앞으로의 신뢰는 '누가 발표했는가'가 아니라 '기계가 재현했는가'에서 나옵니다 &mdash; 검증을 자동화하되 판단은 사람이 쥐는 팀이 진짜 지식을 가려냅니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/icml-2026-open-reproductions",
    "tags": [
      "Reproducibility",
      "AI Agents",
      "Open Science"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-26-website-never-stop-changing",
    "category": "design",
    "date": "2026-08-26",
    "title": "웹사이트는 멈추는 순간 낡는다",
    "rawTitle": "Why Your Website Should Never Stop Changing",
    "summary": "Smashing Magazine이 웹사이트는 기술 고장이 아니라 방치로 낡는다고 짚었다. AI 에이전트로 상시 유지하되, 자율성은 전면 위임이 아니라 사람·업무별로 잘게 조절하라는 제안이다.",
    "bodyHtml": "<p>Strapi 공동창업자 Pierre Burgy가 Smashing Magazine에서 웹사이트가 낡는 진짜 이유를 짚었습니다. 대부분의 사이트는 출시 첫날이 가장 좋고, 이후 시장이 바뀌고 업데이트가 밀리면서 서서히 뒤처집니다 &mdash; 서버가 죽어서가 아니라 아무도 손대지 않아서입니다. 그는 자율적 AI 에이전트로 사이트를 상시 유지하되, '완전 자율'을 목표로 삼는 것은 오히려 잘못이라고 말합니다.</p><blockquote>\"자율성의 목적은 당신을 웹사이트에서 밀어내는 것이 아니라, 방치로 인한 쇠퇴를 걷어내는 것이었다.\"<cite>Pierre Burgy, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>그는 사이트 유지 업무를 세 층으로 나눕니다 &mdash; 접근성 점검·디자인 시스템 전파·깨진 링크 정리처럼 규칙으로 처리되는 반복 작업(약 80%), 브랜드와 창의적 판단이 필요한 소수의 '취향' 영역, 그리고 역할에 따라 자율 수준이 달라지는 중간 지대입니다. 핵심은 하나의 만능 '자율 스위치'가 아니라, 업무마다 사람마다 신뢰 수준에 맞춰 에이전트를 조립하는 개인화된 통제라는 점입니다.</p><h3>실무 적용</h3><p>실전 처방은 단순합니다 &mdash; 좁은 작업부터 에이전트에 위임하고, 결과를 눈으로 확인하며, 신뢰가 쌓이는 만큼 권한을 넓혀갑니다. 이때 신뢰는 투명성에서 나옵니다. 에이전트가 무엇을 어떻게 바꿨는지 로그와 전후 기록을 남겨 역량을 증명해야 권한이 확장됩니다. 자율의 경계선은 '기술이 허용하는 지점'이 아니라 '우리 팀의 진짜 가치가 있는 지점'에 그어야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> &mdash; 에이전트가 안전하게 작업하려면 디자인 시스템을 어떻게 준비해야 하는지 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/prove-framework/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How to Decide When an AI Tool Is Worth Keeping (PROVE)</a> &mdash; AI 도구를 언제 신뢰하고 유지할지 판단하는 프레임을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 웹사이트를 '완성하는 프로젝트'가 아니라 '운영하는 유기체'로 봅니다. AI 에이전트는 사람을 대체하는 도구가 아니라 쇠퇴를 막는 유지 장치이며, 신뢰는 한꺼번에 넘기는 것이 아니라 로그와 결과로 조금씩 벌어가는 것입니다 &mdash; 자율성을 잘게 나눠 통제할 줄 아는 팀이 사이트를 오래 살립니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/why-website-should-never-stop-changing/",
    "tags": [
      "Web Maintenance",
      "AI Agents",
      "Design Ops"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-26-granite-speech-turbo-ctc",
    "category": "ai",
    "date": "2026-08-26",
    "title": "3.5시간 음성을 1초에 받아쓰다",
    "rawTitle": "Extremely Fast and Accurate Transcription with Granite Speech 5.0 Turbo CTC",
    "summary": "IBM이 4.7억 파라미터의 초경량 음성 인식 모델 Granite Speech 5.0 Turbo CTC를 공개했다. 정확도를 지키면서 배치 추론으로 3.5시간 넘는 음성을 1초에 받아쓴다.",
    "bodyHtml": "<p>IBM이 Hugging Face에 초경량 음성 인식 모델 'Granite Speech 5.0 Turbo CTC' 두 종(Apache 2.0 라이선스판과 비상업 라이선스판)을 공개했습니다. 파라미터는 4.7억 개에 불과하지만, 속도와 정확도를 동시에 노린 인코더 전용 설계가 특징입니다 &mdash; 16개의 Conformer 블록에 청크 단위 어텐션과 CTC 손실을 결합하고, 2배 서브샘플링을 세 단계로 쌓아 초당 12.5토큰으로 처리합니다.</p><blockquote>\"전례 없는 속도와 강력한 정확도를 최소한의 크기로 결합해, 엣지 기기의 음성-텍스트 작업에 이상적이다.\"<cite>IBM Granite, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 설계의 성패를 말해줍니다 &mdash; NVIDIA H200 GPU에서 12,600 RTFx를 넘겨, 배치 추론이면 3.5시간이 넘는 음성을 단 1초에 받아씁니다. 그러면서 평균 단어 오류율(WER)은 4.85%(비상업판)·5.00%(Apache판)로, FFASR 리더보드에서 가장 빠른 모델이면서도 정확도 5위·9위에 올랐습니다. 속도를 위해 정확도를 크게 희생하는 통념을 4.7억 파라미터 규모에서 뒤집은 셈입니다.</p><h3>실무 적용</h3><p>이 조합은 클라우드에 음성을 보내지 않고 기기 안에서 처리해야 하는 상황 &mdash; 회의록·자막·음성 명령·콜센터 로그 &mdash; 에 특히 유효합니다. Apache 2.0 판은 상업적 활용이 자유로워 제품에 바로 얹을 수 있고, 인코더 전용·소형이라 GPU 비용과 지연을 함께 줄입니다. 대규모 아카이브를 일괄 전사하거나 실시간 자막을 붙이는 팀이라면, 거대 모델 대신 이런 경량 모델로 처리량을 확보하는 편이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-vl-3b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LFM2.5-VL-3B for Better and Faster Vision Capabilities for the Edge</a> &mdash; 엣지에서 빠르게 도는 소형 멀티모달 모델의 흐름을 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델 생태계가 소형·효율 중심으로 확장되는 큰 그림을 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 AI의 승부가 '가장 정확한 거대 모델'이 아니라 '어디서, 얼마나 싸게 돌아가느냐'로 넘어가고 있다고 봅니다. 4.7억 파라미터가 3.5시간을 1초에 받아쓴다는 것은, 실시간·온디바이스 전사가 사치가 아니라 기본값이 된다는 신호입니다 &mdash; 작고 빠른 모델이 제품의 체감 속도를 바꿉니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/ibm-granite/granite-speech-5-0-470m-turboctc",
    "tags": [
      "Speech Recognition",
      "Edge AI",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-25-component-contracts-schemas",
    "category": "design",
    "date": "2026-08-25",
    "title": "설계 의도를 '문서'가 아닌 '계약'으로",
    "rawTitle": "Component Contracts and Schemas",
    "summary": "Nathan Curtis가 컴포넌트의 설계 의도를 여러 플랫폼이 공유하는 '계약'으로 다루자고 제안했다. 스키마가 이 계약을 코드·CSS·타입으로 결정론적으로 변환한다.",
    "bodyHtml": "<p>디자인 시스템 권위자 Nathan Curtis가 컴포넌트의 설계 의도를 바라보는 틀을 바꾸자고 제안했습니다. 사람이 읽는 '설명 문서'가 아니라, React·iOS·Android·웹 컴포넌트·Figma가 다 함께 따르는 단일 '계약(contract)'으로 다루라는 것입니다. 그리고 그 계약을 어떻게 쓸 수 있는지를 규정하는 문법이 '스키마(schema)'입니다 &mdash; 스키마가 계약이 '말할 수 있는 것'을, 개별 스펙이 '실제로 말하는 것'을 정의합니다.</p><blockquote>\"설명은 알려줄 뿐이지만, 계약은 조정한다.\"<cite>Nathan Curtis</cite></blockquote><h3>왜 중요한가</h3><p>디자인 시스템이 수백 개 컴포넌트 × 여러 플랫폼으로 커지고 변경이 잦아지면, 진짜 병목은 디자인이 아니라 '핸드오프'입니다. 계약은 이 수작업 전달을 자동·검증 가능한 커뮤니케이션으로 대체합니다 &mdash; 플랫폼마다 회의를 여는 대신 단일 명령으로 스펙을 일괄 배포하고, 스키마가 계약을 코드·CSS·TypeScript 타입·컴포넌트 스캐폴드로 결정론적으로 변환해 수작업을 80~90% 줄입니다. 설계 의도가 흩어지지 않고 한곳에서 기록·진화·동기화됩니다.</p><h3>실무 적용</h3><p>Figma·프로토타입·코드가 제각기 '다른 버전의 진실'을 갖는 문제를, 계약이 중재자가 되어 정렬합니다. 팀은 컴포넌트 스펙을 anatomy·props·layout 같은 구조로 나눠 계약 단위로 관리하고, 변경을 문서가 아니라 기계가 읽는 소스로 남기는 것이 핵심입니다. 그러면 다중 플랫폼 동기화가 사람의 성실함이 아니라 파이프라인의 문제가 됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 &mdash; Design Deeper to Differentiate</a> &mdash; UI가 상품화되며 표면 디자인만으론 차별화가 어려워진다는 흐름을 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-era-critique/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Core Skill of Design in the AI Era &mdash; Critique</a> &mdash; '무엇이 좋은가'를 정의하는 판단력이 AI 시대 디자인의 핵심이라는 관점입니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 계약이 디자인을 '설득'에서 '검증'으로 옮긴다고 봅니다. AI가 컴포넌트 코드를 대량으로 찍어낼수록, 무엇이 옳은지 기계가 확인할 수 있는 형식으로 의도를 적어둔 팀만이 일관성을 지킵니다 &mdash; 설계 의도를 계약으로 형식화하는 일이 곧 확장 가능한 품질의 전제입니다.</p>",
    "source": "Nathan Curtis",
    "sourceUrl": "https://nathanacurtis.substack.com/p/component-contracts-and-schemas",
    "tags": [
      "Design Systems",
      "Component Contracts",
      "Design Ops"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-25-multi-vector-late-interaction",
    "category": "ai",
    "date": "2026-08-25",
    "title": "문서를 뭉개지 않는 '멀티벡터' 검색",
    "rawTitle": "Multi-Vector (Late Interaction) Embedding Models with Sentence Transformers",
    "summary": "Hugging Face의 Sentence Transformers가 토큰마다 벡터를 유지하는 멀티벡터(늦은 상호작용) 모델을 정식 지원한다. 문서를 단일 벡터로 압축하지 않아 정밀 검색에서 앞선다.",
    "bodyHtml": "<p>Hugging Face의 임베딩 라이브러리 Sentence Transformers가 '멀티벡터(늦은 상호작용, late interaction)' 임베딩 모델을 정식 지원하기 시작했습니다. 기존 방식은 문서 전체를 하나의 벡터로 압축하지만, 멀티벡터는 토큰마다 벡터를 그대로 유지하고 질의와 문서의 상호작용을 검색 시점까지 미룹니다 &mdash; 이때 각 질의 토큰과 문서 토큰들 사이의 최대 유사도를 취해 더하는 MaxSim 연산을 씁니다.</p><blockquote>\"멀티벡터 모델은 토큰마다 벡터 하나를 유지하고, MaxSim 연산으로 질의와 문서의 점수를 매긴다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>단일 벡터가 평균으로 뭉개버리는 토큰 단위 매칭 정보를 멀티벡터는 보존합니다 &mdash; 그래서 여러 조건이 섞인 질의나 정확한 일치가 필요한 상황에서 더 강합니다. NanoBEIR 벤치마크에서 LateOn이 NDCG@10 0.6868로 단일 벡터 DenseOn(0.6764)을 앞섰고, 장문서 검색(MLDR) 다국어 설정에서는 77.92 대 51.59로 격차가 컸습니다. OCR 없이 페이지 이미지를 텍스트 질의로 찾는 시각 문서 검색에서는 사실상 최고 수준입니다.</p><h3>실무 적용</h3><p>다만 비용은 분명한 트레이드오프입니다 &mdash; 4,874개 패시지를 인코딩하면 60만 개가 넘는 토큰 벡터, 311.5MB가 필요해 MiniLM 대비 42배 조밀합니다. 그래서 토큰 풀링(2배 압축)으로 기준 성능의 100.6%를 유지하는 압축 기법이 함께 제시됐습니다. RAG·시맨틱 검색을 다루는 팀이라면 정밀도가 결정적인 구간에만 멀티벡터를 얹고, 압축으로 인덱스 비용을 관리하는 하이브리드 설계가 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델·데이터셋이 빠르게 불어나는 생태계 흐름을 수치로 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/train-multimodal-sentence-transformers\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Training and Finetuning Multimodal Embedding &amp; Reranker Models</a> &mdash; 임베딩·리랭커를 직접 학습·파인튜닝하는 실전 가이드입니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 검색 품질의 승부가 모델 크기가 아니라 '정보를 언제 뭉개느냐'에서 갈린다고 봅니다. 상호작용을 늦출수록 검색은 정밀해지지만 인덱스는 무거워집니다 &mdash; RAG의 진짜 설계는 이 저울질을 어디에 둘지 정하는 일이며, 정밀도와 비용의 균형점을 아는 팀이 유리합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/multi-vector-encoder",
    "tags": [
      "Embeddings",
      "Retrieval",
      "RAG"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-24-accessibility-operational-capability",
    "category": "design",
    "date": "2026-08-24",
    "title": "접근성은 기능이 아니라 '운영 역량'이다",
    "rawTitle": "Why Accessibility Is An Operational Capability, Not A Feature",
    "summary": "Smashing Magazine이 접근성을 일회성 감사가 아닌, 보안·안정성처럼 상시 굴려야 하는 운영 역량으로 다루라고 짚었다. AI가 만든 코드는 기본값이 비접근성이라 더 그렇다.",
    "bodyHtml": "<p>Smashing Magazine의 Mikhail Prosmitskiy가 접근성(accessibility)을 바라보는 관점 자체를 바꾸라고 제안했습니다. 출시 직전 한 번 점검하는 '기능'이나 컴플라이언스 체크박스가 아니라, 보안·안정성처럼 개발 과정 내내 상시 유지해야 하는 '운영 역량'으로 다루라는 것입니다. 특히 AI가 생성한 UI 코드는 기본값이 비접근성이라, 이를 방치하면 접근성 부채가 눈덩이처럼 불어난다고 경고합니다.</p><blockquote>\"디자인 리뷰에서 잡힌 접근성 문제는 코멘트 한 줄이지만, 프로덕션에서 발견되면 별도의 개선 프로젝트가 된다.\"<cite>Mikhail Prosmitskiy, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>수치가 문제의 규모를 말해줍니다 &mdash; 2026년 기준 상위 100만 홈페이지의 95.9%에서 WCAG 위반이 감지됐고, 페이지당 평균 오류는 56.1개였습니다. 여기에 AI 생성 UI는 20~30줄짜리 컴포넌트 하나에도 접근성 실패가 10개 넘게 섞여 들어오기 일쑤입니다. 문제를 늦게 잡을수록 비용은 기하급수적으로 커지므로, '나중에 감사로 몰아서'는 이제 통하지 않는 전략입니다.</p><h3>실무 적용</h3><p>접근성을 디자인 시스템·엔지니어링 워크플로·CI/CD 파이프라인에 아예 심어, 코드가 병합되기 전에 자동으로 걸러지게 만드는 것이 핵심입니다. 이는 선의의 문제가 아니라 사업의 문제이기도 합니다 &mdash; 조직의 75%가 디지털 제품을 구매할 때 접근성 증빙을 요구하고, 장애인 시장은 전 세계에서 약 8조 달러의 가처분소득을 움직이며, 영국에서만 접근 불가로 이탈하는 '클릭어웨이 파운드'가 연 171억 파운드에 달합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://master.dev/blog/ai-generated-ui-is-inaccessible-by-default/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Master.dev: AI-Generated UI Is Inaccessible by Default</a> &mdash; 왜 AI 코드가 접근성을 놓치는지 구체적 사례로 보여줍니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: New EU Guidelines For AI Labelling</a> &mdash; 접근성과 함께 규제 리스크로 다가오는 AI 표기 의무를 정리합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 접근성을 '착한 기능'이 아니라 '품질 지표'로 봅니다. 보안 취약점을 배포 후에 패치하지 않듯, 접근성도 파이프라인에서 자동으로 막아야 부채가 쌓이지 않습니다 &mdash; AI가 코드를 더 빨리 찍어낼수록, 접근성을 상시 검증하는 팀만이 그 속도를 안전하게 감당할 수 있습니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/06/why-accessibility-operational-capability-not-feature/",
    "tags": [
      "Accessibility",
      "Design Ops",
      "AI Code"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-24-gemma-one-billion-downloads",
    "category": "ai",
    "date": "2026-08-24",
    "title": "젬마, 다운로드 10억 돌파",
    "rawTitle": "Inside the Gemmaverse: Celebrating one billion Gemma downloads",
    "summary": "Google의 오픈 모델 Gemma가 누적 다운로드 10억을 넘겼다. 10만 개 넘는 파생 모델이 우주·의료·헬스케어까지 파고들며 '젬마버스' 생태계를 이뤘다.",
    "bodyHtml": "<p>Google이 자사 오픈 웨이트 모델 계열 Gemma의 누적 다운로드가 10억 건을 넘어섰다고 발표했습니다. 단순한 숫자 자랑이 아니라, 개발자들이 만든 파생 모델이 10만 개를 돌파하며 하나의 생태계 &mdash; 이른바 '젬마버스(Gemmaverse)' &mdash; 를 형성했다는 점이 핵심입니다. 여기에 맞춰 Google은 커뮤니티의 우수 프로젝트·파인튜닝·튜토리얼을 모은 공식 디렉터리 'Awesome Gemma' 저장소도 GitHub에 열었습니다.</p><blockquote>\"지난 2년간 개발자들이 10만 개가 넘는 Gemma 모델 변형을 공개하며 번성하는 혁신 생태계를 만들었다.\"<cite>Google</cite></blockquote><h3>왜 중요한가</h3><p>Gemma의 강점은 규모가 아니라 '어디까지 스며들었는가'에 있습니다. NASA·Satlyt·Starcloud는 궤도 위 위성에서 온보드 이미지 분석과 통신에 Gemma를 돌리고 있고, 의료에서는 C2S-Scale이 살아있는 세포에서 검증된 새로운 암 치료 경로를 찾아냈으며 MedGemma는 인도 AIIMS의 환자 분류와 우간다 지역 보건 인력을 돕습니다. 인도의 국민 건강 앱 Aarogya Setu 2.0(다운로드 1억+)은 의료 데이터 처리에 Gemma 4를 통합했습니다 &mdash; 오픈 모델이 실험실을 넘어 실제 인프라가 되었다는 증거입니다.</p><h3>실무 적용</h3><p>오픈 웨이트 모델을 검토하는 팀에게 시사점은 분명합니다 &mdash; 승부는 최고 성능 단일 모델이 아니라, 내 도메인에 맞게 얼마나 쉽게 파인튜닝·배포할 수 있는가로 넘어갑니다. 10만 개의 파생 모델이 존재한다는 것은, 처음부터 학습하지 않아도 이미 누군가 내 문제와 비슷한 버전을 만들어 뒀을 가능성이 크다는 뜻입니다. 모델 선택 시 라이선스와 커뮤니티 생태계의 두께를 성능 지표만큼 비중 있게 봐야 하는 이유입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models &mdash; Summer 2026</a> &mdash; 오픈 모델 저장소가 수백만 단위로 불어나는 흐름을 수치로 보여줍니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: 100 things we announced at Google I/O 2026</a> &mdash; Gemma를 둘러싼 Google AI 스택의 큰 그림을 짚어줍니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 10억이라는 숫자보다 '10만 개의 파생 모델'이 더 중요한 신호라고 봅니다. 오픈 모델의 진짜 해자는 성능이 아니라 생태계이며, 사람들이 그 위에 무언가를 계속 쌓을 때 모델은 비로소 플랫폼이 됩니다 &mdash; 개방성이 곧 채택률로, 채택률이 곧 지속 가능성으로 이어집니다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-one-billion-downloads/",
    "tags": [
      "Open Models",
      "Gemma",
      "AI Ecosystem"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-23-ai-glossary-for-designers",
    "category": "design",
    "date": "2026-08-23",
    "title": "디자이너를 위한 AI 용어 사전",
    "rawTitle": "Artificial Intelligence: Glossary",
    "summary": "NN/G가 제품·디자인 실무에서 마주치는 AI 용어 80여 개를 쉬운 말로 정리했다. 필요할 때 찾고, 필요해지기 전에 어휘를 갖추라는 취지다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Caleb Sponheim이 제품·디자인 실무에서 마주치는 AI 용어를 쉬운 말로 정리한 사전을 냈습니다. AI·머신러닝·신경망 같은 기초 개념부터 LLM·파운데이션 모델·추론 모델, 프롬프트 엔지니어링·RAG·RLHF 같은 기법, 그리고 환각·편향·자동화 편향처럼 디자인 관점에서 신경 써야 할 문제까지 80여 개 항목을 담았습니다.</p><blockquote>\"이 용어 사전은 마주친 용어를 찾아볼 때도, 필요해지기 전에 작동하는 어휘를 갖출 때도 쓰라고 만든 것이다.\"<cite>Caleb Sponheim, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>AI 기능을 만드는 팀에서 가장 흔한 마찰은 기술이 아니라 언어입니다. 같은 단어를 디자이너·엔지니어·PM이 제각기 다르게 쓰면 요구사항이 어긋나고, 벤더와 연구자마다 정의가 달라 혼선은 더 커집니다. 이 사전은 '실제 제품과 UX에서 그 말이 어떻게 쓰이는가'를 기준으로 정의를 잡고, 각 항목에 관련 용어 링크와 심화 아티클을 연결해 팀의 공통 언어를 세울 발판을 제공합니다.</p><h3>실무 적용</h3><p>새 AI 기능을 논의하기 전에 팀이 핵심 용어의 정의부터 맞추세요 &mdash; 환각·자동화 편향·RAG 같은 말이 회의마다 다른 뜻으로 오가면 결정 자체가 흔들립니다. 디자이너라면 특히 환각·편향·자동화 편향처럼 사용자 경험에 직접 닿는 개념을 먼저 익히고, 스펙 문서에 용어 정의를 명시해 두는 것만으로도 리뷰 시간이 줄어듭니다. 필요할 때 찾아보는 사전이자, 신규 입사자 온보딩 자료로도 그대로 쓸 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/eval-ai-output/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: One AI Output Is an Example, Not an Evaluation</a> &mdash; AI 결과물 하나로 성능을 판단하지 말라는 관점이 용어 이해와 나란히 필요합니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-generated-images/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI-Generated Images Can Perform as Well as Stock Photography</a> &mdash; 용어를 넘어 실제 UX 판단으로 이어지는 최신 실험 사례입니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 리터러시의 첫걸음이 모델이 아니라 어휘라고 봅니다. 팀이 같은 단어를 같은 뜻으로 쓰는 순간 논의의 속도와 정확도가 함께 올라갑니다 &mdash; 화려한 도구보다, 공유된 용어집 한 장이 AI 협업의 진짜 병목을 먼저 풉니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/artificial-intelligence-glossary/",
    "tags": [
      "AI Literacy",
      "UX Vocabulary",
      "Design Ops"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-23-meta-muse-glimmer",
    "category": "ai",
    "date": "2026-08-23",
    "title": "로컬에서 도는 오픈 멀티모달, Muse Glimmer",
    "rawTitle": "Meta is back with Muse Glimmer: local, agentic, multimodal, and open source",
    "summary": "Meta가 30B 멀티모달 모델 Muse Glimmer를 Apache 2.0으로 공개했다. 더 큰 Muse에서 증류해 로컬·에이전트 용도를 정면으로 겨냥한다.",
    "bodyHtml": "<p>Meta가 멀티모달 모델 'Muse Glimmer'를 Apache 2.0 라이선스로 공개하고, Hugging Face가 그 출시를 정리했습니다. 더 큰 Muse 모델에서 증류한 30B 규모(2B 비전 인코더 + 28B 텍스트 디코더)로, 클라우드가 아니라 내 기기에서 로컬로 돌리는 프라이버시·비용 절감·에이전트 용도를 정면으로 겨냥합니다.</p><blockquote>\"Muse에서 30B로 증류하고 Apache 2.0으로 공개했다 &mdash; 프라이버시를 위한 로컬 배포, 비용 절감, 혹은 그냥 이것저것 만져보기에 이상적이다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>Muse Glimmer의 강점은 규모가 아니라 '열림과 통합'에 있습니다. 출시 첫날부터 transformers·llama.cpp·vLLM·Hugging Face Inference Endpoints에서 곧바로 돌아가고, 에이전트 과제·코딩·멀티모달 추론 벤치마크에서 경쟁력을 보였습니다 &mdash; MCP Atlas 75.5, SWE-Bench Pro 51.2 같은 지표에서 여러 상위 모델을 앞섰습니다. 여기에 DFlash 드래프터 기반 추측 디코딩, TRL 파인튜닝, 자기 양자화·자기 배포 같은 에이전트 기능까지 함께 제공됩니다.</p><h3>실무 적용</h3><p>온프레미스나 온디바이스 AI를 검토하는 팀에게 시사점은 분명합니다 &mdash; Apache 2.0이라 상업적 제약 없이 로컬 배포가 가능하고, 30B급이라 소비자·엣지 하드웨어에서도 현실적인 지연으로 멀티모달·에이전트 작업을 돌릴 수 있습니다. 모델을 고를 때 벤치마크 점수만이 아니라 '어떤 런타임에 바로 붙는가(day-zero 통합)'와 라이선스 조건을 함께 봐야 실제 배포 비용이 통제됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models Summer 2026</a> &mdash; 오픈 모델 생태계가 얼마나 빠르게 커지는지 수치로 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/huggingface/one-year-since-the-deepseek-moment\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One Year Since the DeepSeek Moment</a> &mdash; 오픈 가중치 경쟁이 판을 바꾼 지난 1년의 흐름을 되짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 공개가 '멀티모달의 무게중심도 손안으로 옮겨간다'는 신호라고 봅니다. 텍스트를 넘어 이미지·에이전트까지 로컬에서 무료로 돌기 시작하면, 승부는 가장 큰 모델이 아니라 '내 기기에 가장 잘 붙는 오픈 모델'에서 갈립니다 &mdash; 개방성과 통합성이 곧 채택률입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/muse-glimmer",
    "tags": [
      "Open Models",
      "Multimodal AI",
      "Local AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-22-ai-images-vs-stock-photography",
    "category": "design",
    "date": "2026-08-22",
    "title": "AI 이미지, 스톡 사진만큼 통한다",
    "rawTitle": "AI-Generated Images Can Perform as Well as Stock Photography",
    "summary": "출처를 모를 때 AI 생성 이미지는 신뢰·전문성·진정성에서 스톡 사진과 대등했다. NN/G가 77명 실험으로 검증한 결과와 실무 기준을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Rachel Banawa가 AI로 생성한 이미지가 실제 스톡 사진만큼 웹사이트에서 통하는지 실험으로 검증했습니다. 결론은 다소 뜻밖입니다 &mdash; 사용자가 이미지의 출처를 모를 때, AI 이미지는 신뢰·전문성·진정성이라는 세 지표 모두에서 스톡 사진과 대등하거나 오히려 근소하게 앞섰고, 회사 웹사이트에 대한 신뢰를 떨어뜨린다는 증거도 나오지 않았습니다.</p><blockquote>\"이미지의 출처보다, 그 이미지가 의도한 맥락에서 제대로 작동하는지가 더 중요하다 &mdash; 적어도 사용자가 출처가 AI임을 모를 때는.\"<cite>Rachel Banawa, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>연구진은 미국 참가자 77명을 모아 가상의 컨설팅 회사 웹페이지 6종을 평가하게 했습니다 &mdash; 히어로 이미지만 다르게 해서 3개는 AI 생성, 3개는 실제 스톡 사진을 넣었고, 10초간 노출한 뒤 7점 척도로 채점하고 자유 응답을 받았습니다. 결과적으로 AI 이미지가 신뢰·전문성에서 약 0.2점, 진정성에서 0.4점 더 높게 나왔으나 통계적으로 유의한 차이는 진정성뿐이었습니다. 중요한 반전은 따로 있습니다 &mdash; 참가자가 'AI가 개입했다'고 의심하는 순간, 같은 사이트를 더 낮게 평가했습니다. 즉 문제는 이미지의 품질이 아니라 AI라는 사실의 인지였습니다.</p><h3>실무 적용</h3><p>이 결과는 '이미지는 출처가 아니라 이미지 자체로 판단하라'는 원칙을 뒷받침합니다. 스톡이냐 AI냐를 먼저 따지기보다, 목적·대표성·진정성·맥락 적합성이라는 표준 기준으로 개별 이미지를 평가하세요. 참가자들이 자주 언급한 '표현과 다양성'은 특히 신경 써야 할 축이고, AI 이미지라면 손·텍스트·배경 같은 디테일의 생성 오류를 반드시 점검해야 합니다. 동시에 AI 사용을 공개할 의무가 있는지, 공개했을 때 사용자 반응이 어떻게 달라질지도 미리 계산에 넣어야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/artificial-intelligence-glossary/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Artificial Intelligence Glossary</a> &mdash; 생성 이미지·모델 관련 용어를 정리해 실무 논의의 공통 언어를 제공합니다.</li><li><a href=\"https://www.nngroup.com/articles/eval-ai-output/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: One AI Output Is an Example, Not an Evaluation</a> &mdash; AI 결과물 하나를 근거로 삼지 말라는 관점이 이미지 채택 기준과 맞닿아 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 실험이 'AI 이미지의 진짜 리스크는 품질이 아니라 신뢰'라는 점을 드러낸다고 봅니다. 사용자는 AI 그 자체를 싫어하는 게 아니라 '속았다'는 느낌을 싫어합니다 &mdash; 그래서 승부는 더 정교한 생성이 아니라, 언제·어떻게 밝힐지를 설계하는 투명성의 문제로 넘어갑니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-generated-images/",
    "tags": [
      "AI Imagery",
      "Visual Design",
      "User Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-22-gemini-robotics-er2",
    "category": "ai",
    "date": "2026-08-22",
    "title": "로봇의 '두뇌'가 된 Gemini Robotics ER 2",
    "rawTitle": "Introducing Gemini Robotics ER 2",
    "summary": "Google DeepMind이 로봇용 고차 추론 모델 Gemini Robotics ER 2를 공개했다. 실시간 공간 추론과 다단계 계획, 여러 로봇의 협업을 겨냥한다.",
    "bodyHtml": "<p>Google DeepMind이 로봇을 위한 '고차 두뇌' 모델 Gemini Robotics ER 2를 공개했습니다. 이 모델은 로봇이 눈앞의 장면을 실시간으로 공간적으로 추론하고, 여러 단계로 이뤄진 작업을 스스로 계획하며, 서로 다른 로봇끼리 협업하도록 조율하는 역할을 맡습니다. 직접 물건을 집는 저차 제어가 아니라, 무엇을 어떤 순서로 할지 판단하는 상위 오케스트레이션 계층에 초점을 둔 것이 특징입니다.</p><blockquote>\"Gemini Robotics ER 2는 영상 이해, 작업 오케스트레이션, 다중 로봇 협업으로 로봇에 힘을 싣는 단계적 도약이다.\"<cite>Google DeepMind</cite></blockquote><h3>왜 중요한가</h3><p>ER 2의 핵심 진전은 판단의 근거를 '정적 스냅샷'에서 '원시 영상 피드'로 옮긴 데 있습니다 &mdash; 덕분에 흘림·미끄러짐·오정렬 같은 실행 중 실패를 중간에 잡아낼 수 있습니다. 성능도 구체적입니다. 작업 완료를 다섯 단계로 추적하는 진행 분류에서 57.4% 정확도, 영상에서 결정적 순간을 짚어내는 과제에서 91.3% 정확도(평균 절대 오차 0.96초)를 기록했고, 더 큰 모델군보다 4배 빠른 1초 미만 지연을 냅니다. 로봇이 '봤다'가 아니라 '지금 잘 되고 있는가'를 스스로 평가하기 시작했다는 뜻입니다.</p><h3>실무 적용</h3><p>ER 2는 Gemini API와 Google AI Studio로 접근할 수 있고, Gemini Enterprise Agent Platform에서는 프라이빗 프리뷰로 제공됩니다. 물리 세계와 맞닿은 에이전트를 설계하는 팀에게 시사점은 분명합니다 &mdash; 저지연 성공/실패 판정과 다단계 계획을 상위 모델이 담당하면, 하위 제어기는 단순해지고 전체 시스템은 실패에 더 강해집니다. 로봇이 아니더라도, '실행 중 자기 점검'이라는 발상은 장시간 도는 소프트웨어 에이전트 설계에도 그대로 옮겨올 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/products/gemini/how-we-built-gemini-robotics/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: How we built the new family of Gemini Robotics models</a> &mdash; 다수 과제 학습과 다중 로봇 대응이라는 설계 철학을 확인할 수 있습니다.</li><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-1-6/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google DeepMind: Gemini Robotics ER 1.6</a> &mdash; 안전성과 공간 추론을 강화한 직전 세대와 비교해 개선점을 가늠할 수 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표의 진짜 의미가 '로봇'이 아니라 '자기 점검하는 에이전트'에 있다고 봅니다. 결과를 낸 뒤가 아니라 실행 중간에 실패를 감지하는 능력 &mdash; 이것이야말로 자율 시스템을 데모에서 제품으로 넘기는 분기점입니다. 앞으로의 경쟁은 '더 잘하는 에이전트'가 아니라 '틀렸을 때 스스로 아는 에이전트'에서 갈릴 것입니다.</p>",
    "source": "Google DeepMind",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/",
    "tags": [
      "Robotics",
      "AI Agents",
      "Spatial Reasoning"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-21-smil-timing-charts",
    "category": "design",
    "date": "2026-08-21",
    "title": "SMIL 애니메이션, 타이밍 차트로 설계하라",
    "rawTitle": "Timing Charts: A Blueprint For SMIL Animations",
    "summary": "SMIL은 태그 하나가 속성 하나만 제어해 금세 복잡해진다. Smashing Magazine이 언제 시작·끝나는지 그려두는 타이밍 차트로 애니메이션을 설계하는 법을 정리했다.",
    "bodyHtml": "<p>Smashing Magazine의 Johan Grobler가 자바스크립트 없이 SVG를 움직이는 SMIL 애니메이션을 '타이밍 차트'로 설계하는 법을 정리했습니다. SMIL은 태그 하나가 한 요소의 한 속성만 제어하기 때문에, 여러 동작이 얽히기 시작하면 순식간에 복잡해집니다. Grobler는 각 동작이 언제 시작하고 끝나는지를 선으로 그려 미리 매핑해두면, 조율도 이후 유지보수도 훨씬 수월해진다고 말합니다.</p><blockquote>\"타이밍 차트는 이후의 수정과 유지보수를 한결 견딜 만하게 만들어주는, 큰 그림을 미리 그려두는 전략이다.\"<cite>Johan Grobler, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>SMIL의 매력은 <code>&lt;img&gt;</code> 태그 안 정적 이미지에서도 자바스크립트 없이 동작한다는 점입니다 — 의존성과 성능 부담이 낮습니다. 하지만 태그마다 속성 하나씩만 움직이다 보니, 다단계 시퀀스는 syncbase 값(다른 애니메이션의 <code>.begin</code>·<code>.end</code>에 오프셋을 더해 상대 시점을 잡는 방식)으로 서로 물려야 합니다. 명명 규칙과 타이밍 지도가 없으면 어느 태그가 언제 도는지 추적이 불가능해지고, 애니메이션 조율은 순전히 시행착오가 됩니다.</p><h3>실무 적용</h3><p>복잡한 로더·아이콘·인터랙션 애니메이션을 만들 때는 코드보다 차트를 먼저 그리세요. 선분으로 각 동작의 시작·지속·종료를 한눈에 배치하고, 애니메이션 ID에 일관된 명명 규칙을 부여해 다중 요소·속성을 추적합니다. 그리고 <code>prefers-reduced-motion</code>을 반드시 존중해, 모션 최소화를 설정한 사용자에게는 과한 움직임을 걷어내야 합니다. 차트 한 장이 결국 코드 리뷰와 인수인계 문서를 대신합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://developer.mozilla.org/en-US/docs/Web/SVG/SVG_animation_with_SMIL\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">MDN: SVG animation with SMIL</a> — animate·animateTransform·animateMotion 등 SMIL의 실제 문법을 확인할 수 있습니다.</li><li><a href=\"https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">MDN: prefers-reduced-motion</a> — 모션 최소화 사용자를 배려하는 접근성 미디어 쿼리를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 애니메이션이 '멋진 이징 곡선'이 아니라 '읽을 수 있는 타임라인'에서 나온다고 봅니다. 화면 위 움직임이 복잡할수록, 그것을 종이 위에 먼저 그려 팀 전체가 같은 그림을 보게 하는 규율이 유지보수 비용을 좌우합니다 — 애니메이션도 설계 문서가 필요한 엔지니어링입니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/timing-charts-blueprint-smil-animations/",
    "tags": [
      "SVG Animation",
      "SMIL",
      "Web Motion"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-21-nemotron-3-nano",
    "category": "ai",
    "date": "2026-08-21",
    "title": "작아도 깊게 추론하는 Nemotron 3 Nano",
    "rawTitle": "Nemotron 3 Nano - A new Standard for Efficient, Open, and Intelligent Agentic Models",
    "summary": "NVIDIA가 다중 에이전트를 겨냥한 경량 추론 모델 Nemotron 3 Nano를 공개했다. 희소 MoE로 총 31.6B 중 토큰당 3.6B만 켜서 속도와 추론 깊이를 동시에 노린다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face에 경량 추론 모델 'Nemotron 3 Nano'를 공개했습니다. 여러 에이전트를 동시에 돌리는 다중 에이전트 시스템을 겨냥한 모델로, 가중치뿐 아니라 학습 레시피·데이터셋과 강화학습 프레임워크 'NeMo Gym'까지 함께 오픈했습니다. 핵심 아이디어는 '작아서 빠른 모델'과 '커서 똑똑한 모델' 사이의 오랜 절충을, 필요한 부분만 켜는 구조로 푸는 것입니다.</p><blockquote>\"작은 모델은 빠르고 저렴하지만 고급 다중 에이전트에 필요한 추론 깊이가 부족하고, 큰 모델은 많은 에이전트를 동시에 돌릴 때 너무 느리고 비싸다.\"<cite>NVIDIA, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>Nemotron 3 Nano는 총 31.6B 파라미터지만, 희소 전문가 혼합(MoE) 라우팅으로 토큰당 약 3.6B만 활성화합니다 — 큰 모델의 지식을 담되 매 추론에서 켜는 계산은 소형 모델 수준으로 눌렀다는 뜻입니다. 여기에 1M 토큰 컨텍스트를 지원하고, 처리량은 Qwen3-30B 대비 최대 3.3배, GPT-OSS-20B 대비 2.2배, 이전 세대 Nemotron Nano 2 대비 4배 빠르다고 NVIDIA는 밝혔습니다. 여러 에이전트가 병렬로 도는 환경에서 '속도 × 비용 × 추론 깊이'라는 삼각 절충을 구조로 완화하려는 시도입니다.</p><h3>실무 적용</h3><p>이 모델은 에이전트 워크플로, 다단계 도구 사용, 긴 컨텍스트 추론, 코딩·수학, 멀티턴 대화를 겨냥합니다. 에이전트를 여러 개 병렬로 운영하는 팀이라면, 총 파라미터가 아니라 '토큰당 활성 파라미터'와 실제 처리량을 기준으로 모델을 골라야 비용이 통제됩니다. NeMo Gym까지 함께 공개돼, 강화학습 기반 후처리를 직접 재현하며 자사 과제에 맞춰 튜닝할 여지도 열렸습니다 — 오픈 라이선스라 온프레미스 배치도 가능합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models Summer 2026</a> — 실무 다운로드의 대부분이 작은 모델에서 나온다는 관측과 맞닿아 있습니다.</li><li><a href=\"https://huggingface.co/blog/ResterChed/deepseek-v4-flash-official-release\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: DeepSeek V4 Flash Official Release</a> — 효율형 오픈 가중치 모델을 즉시 공개하는 최근 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표가 '에이전트 시대의 경제학'을 드러낸다고 봅니다. 에이전트를 하나 잘 만드는 것보다, 수십 개를 동시에 싸게 굴리는 능력이 실제 제품의 승부처가 되고 있습니다 — MoE는 그 병렬 경제를 떠받치는 엔진이고, 앞으로의 경쟁은 '가장 똑똑한 모델'이 아니라 '가장 잘 나눠 쓰는 모델'에서 갈릴 것입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-3-nano-efficient-open-intelligent-models",
    "tags": [
      "AI Agents",
      "Mixture of Experts",
      "Efficient Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-20-user-panels-governance",
    "category": "design",
    "date": "2026-08-20",
    "title": "사용자 패널, 방치하면 편향이 된다",
    "rawTitle": "User Panels: Maintenance and Governance",
    "summary": "리서치 패널은 관리하지 않으면 예측 가능하게 노후화돼 편향을 낳는다. NN/G가 거버넌스·모니터링·유지·진화 4축으로 패널을 살아있게 유지하는 법을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Lola Famulegun이 리서치 패널을 '한 번 꾸리고 끝'이 아니라 계속 돌봐야 하는 살아있는 자산으로 다뤄야 한다고 짚었습니다. 패널은 방치하면 참여자가 이탈하고 응답이 굳어지며, 예측 가능한 방식으로 노후화돼 편향을 끌어들입니다. NN/G는 거버넌스·모니터링·유지·진화라는 네 축으로 패널을 건강하게 지키는 법을 정리했습니다.</p><blockquote>\"리서치 패널은 조직적이고, 참여도가 높으며, 신뢰할 수 있게 유지하라.\"<cite>Lola Famulegun, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>패널은 시간이 지날수록 특정 성향의 참여자만 남는 '자기 선택' 편향에 빠지기 쉽습니다. 오래 남은 열성 참여자는 제품에 익숙해져 더 이상 신규 사용자를 대표하지 못하고, 응답도 관성적으로 변합니다. 관리되지 않은 패널에서 나온 데이터를 신뢰하면, 리서치는 오히려 잘못된 확신을 심어 의사결정을 왜곡합니다. 패널의 가치는 규모가 아니라 대표성과 신선도에서 나옵니다.</p><h3>실무 적용</h3><p>패널을 운영한다면 명시적 거버넌스부터 세우세요 — 누가 참여자를 추가·제거하고 개인정보와 보상을 어떻게 관리하는지 규칙으로 정합니다. 참여율·응답 품질·인구통계 분포를 정기적으로 모니터링해 편향 신호를 조기에 잡고, 비활성 참여자를 정리하고 새 얼굴을 꾸준히 충원해 신선도를 유지합니다. 리서치 목표가 바뀌면 패널 구성도 함께 진화시켜야 하며, 이 모든 과정을 한 사람의 암묵지가 아니라 문서화된 절차로 남겨야 지속됩니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/topic/user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: User Research 주제 모음</a> — 패널 운영을 포함한 리서치 방법론 전반을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/dogfooding/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dogfooding vs. QA vs. User Research</a> — 내부 사용이 실제 사용자 리서치를 대체할 수 없다는 관점과 맞닿아 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 리서치 인프라가 '한 번 만든 명단'이 아니라 '계속 가꾸는 정원'이라고 봅니다. 화려한 리서치 기법보다, 누구에게 묻고 있는지를 꾸준히 점검하는 규율이 데이터의 신뢰도를 지킵니다 — 패널을 방치하는 순간, 리서치는 조용히 거짓말을 시작합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/user-panels-maintenance-and-governance/",
    "tags": [
      "User Research",
      "Research Panels",
      "UX Ops"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-20-lfm25-quantization-aware-distillation",
    "category": "ai",
    "date": "2026-08-20",
    "title": "4비트로 줄여도 성능 97%, 양자화 증류",
    "rawTitle": "LFM2.5 Q4_0 Checkpoints from Quantization-Aware Distillation",
    "summary": "Liquid AI가 양자화 인지 증류(QAD)로 4비트 압축에서도 원본 성능의 97%를 지킨 소형 모델 4종을 공개했다. 라즈베리파이·스마트폰에서 바로 돌아간다.",
    "bodyHtml": "<p>Liquid AI가 '양자화 인지 증류(QAD, Quantization-Aware Distillation)'로 학습한 LFM2.5 소형 모델 4종의 4비트 체크포인트를 Hugging Face에 공개했습니다. 보통 모델을 4비트로 압축하면 성능이 눈에 띄게 떨어지지만, 이번 방식은 고정밀 교사 모델이 압축된 학생 모델에 지식을 그대로 전수하도록 학습 단계에서 양자화를 미리 반영합니다. 그 결과 4비트에서도 원본 성능의 97% 안팎을 지켜냈습니다.</p><blockquote>\"양자화 인지 증류 체크포인트는 BF16 기준 평균 정확도의 97%를 유지한다.\"<cite>Liquid AI, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>공개된 모델은 LFM2.5-230M·350M·1.2B-Instruct·2.6B 네 가지로, 모두 4비트(Q4_0)로 압축됐습니다. 추론·지시 수행·도구 사용 벤치마크에서 BF16 원본 대비 96.5~97.4%의 성능을 유지했고, 디코딩 처리량은 Q5_K_M·Q4_K_M 같은 상위 양자화보다 3~33% 빨랐습니다. 핵심은 '작게 만들면서 덜 잃는' 방법이 성숙했다는 점입니다 — 압축은 더 이상 성능을 포기하는 타협이 아니라, 설계 단계에서 관리하는 변수로 바뀌고 있습니다.</p><h3>실무 적용</h3><p>이 모델들은 라즈베리파이 5, 갤럭시 S26 울트라, 미니 PC 같은 소비자·엣지 하드웨어에서 곧바로 돌아가도록 겨냥됐습니다. 온디바이스 AI를 검토하는 팀에게 시사점은 분명합니다 — 클라우드 API 대신 기기 안에서 추론을 돌리면 지연·비용·프라이버시를 동시에 잡을 수 있고, QAD 덕분에 그 대가로 치르던 정확도 손실도 크게 줄었습니다. 모델을 고를 때 파라미터 규모뿐 아니라 '어떤 양자화로 어디까지 성능을 지켰는가'를 함께 봐야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models Summer 2026</a> — 실무 다운로드의 대부분이 작은 모델에서 나온다는 관측과 맞닿아 있습니다.</li><li><a href=\"https://huggingface.co/blog/daya-shankar/open-source-llms\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Best Open-Source LLM Models in 2026</a> — 로컬·에이전트 용도의 오픈 모델 선택 기준을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표가 'AI의 무게중심이 데이터센터에서 손안으로 옮겨가는 신호'라고 봅니다. 더 큰 모델을 향한 경쟁 옆에서, 더 작고 더 싸게 같은 일을 해내는 압축 기술이 조용히 판을 바꾸고 있습니다 — 진짜 보급은 가장 똑똑한 모델이 아니라, 내 기기에서 무료로 돌아가는 모델에서 시작됩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/LiquidAI/qad",
    "tags": [
      "On-Device AI",
      "Quantization",
      "Edge Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-19-cta-3-step-formula",
    "category": "design",
    "date": "2026-08-19",
    "title": "전환을 부르는 CTA, 3단계 공식",
    "rawTitle": "The 3-Step CTAs Formula for Conversion",
    "summary": "행동 동사로 시작하고, 다음에 무슨 일이 일어날지 알려주고, 얻게 될 가치를 전하라. NN/G가 전환을 끌어올리는 CTA 설계 공식을 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Taylor Dykes가 전환율을 좌우하는 가장 작지만 결정적인 요소, 바로 콜투액션(CTA) 문구 설계를 3단계 공식으로 정리했습니다. 버튼 하나의 표현이 클릭 여부를 가르는데도, 실무에서는 '자세히 보기'나 '시작하기' 같은 관성적인 문구를 습관처럼 붙입니다. Dykes의 제안은 단순하지만 강력합니다 — 행동 동사로 시작하고(무엇을 하는지), 기대를 세우고(다음에 무슨 일이 일어나는지), 가치를 전하라(왜 눌러야 하는지).</p><blockquote>\"효과적인 콜투액션은 전환의 필수 조건이다.\"<cite>Taylor Dykes, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>사용자는 버튼을 누르기 직전 무의식적으로 '이걸 누르면 뭐가 되지?'를 계산합니다. '시작하기'처럼 모호한 문구는 정보 향(information scent)이 약해서, 클릭을 유도하는 듯 보여도 오히려 다음 단계를 예측하지 못하게 만들어 이탈을 부릅니다. 반대로 동사·기대·가치가 담긴 문구는 클릭 이후의 그림을 미리 그려주기 때문에, 사용자가 안심하고 다음 행동으로 넘어가게 합니다. CTA는 장식이 아니라 사용자의 다음 한 걸음에 대한 약속입니다.</p><h3>실무 적용</h3><p>모든 주요 버튼을 이 3단계로 점검해 보세요. '제출' 대신 '무료 견적 받기', '더 알아보기' 대신 '3분 데모 예약하기'처럼, 동사로 행동을 명시하고 소요·결과에 대한 기대를 심고 사용자가 얻을 이득을 담습니다. 특히 랜딩 페이지의 1차 CTA는 페이지 어디서 읽어도 문맥 없이 이해되도록 자립적으로 써야 하며, A/B 테스트로 문구 한 줄의 전환 차이를 반복 측정하는 것이 좋습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/get-started/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: \"Get Started\" Stops Users</a> — 모호한 '시작하기' 문구가 오히려 사용자를 막는 이유를 짚습니다.</li><li><a href=\"https://www.nngroup.com/articles/link-promise/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: A Link is a Promise</a> — 링크·버튼 문구가 곧 사용자와의 약속이라는 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 CTA 카피가 '디자인의 마지막 1픽셀이 아니라 첫 번째 전략'이라고 봅니다. 화려한 애니메이션보다 '누르면 무엇을 얻는가'를 정확히 말해주는 한 줄이 전환을 만듭니다 — 버튼 문구를 마감 직전 채워 넣는 습관만 바꿔도 성과가 달라집니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/3-step-ctas-formula-for-conversion/",
    "tags": [
      "CTA Design",
      "Conversion",
      "UX Writing"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-19-agent-memory-dosage",
    "category": "ai",
    "date": "2026-08-19",
    "title": "에이전트 메모리는 켜는 게 아니라 '조절'하는 것",
    "rawTitle": "How Much Memory Does Your Agent Actually Need?",
    "summary": "메모리는 많을수록 좋은 게 아니다. IBM 리서치는 모델 역량 등급에 맞춰 지식 주입량을 '투여량'처럼 조절하라고 말한다.",
    "bodyHtml": "<p>IBM Research 팀이 Hugging Face 블로그에서, AI 에이전트에게 '스스로 축적한 메모리(자가 증류된 가이드라인)'를 얼마나 넣어야 성능이 좋아지는지를 실험으로 파헤쳤습니다. 결론은 통념을 뒤집습니다 — 메모리는 '많이 넣을수록 좋다'가 아니라, 모델의 역량 수준에 맞춰 정밀하게 조절해야 하는 대상이라는 것입니다. 같은 메모리라도 약한 모델에겐 약이 되고 강한 모델에겐 다른 처방이 필요합니다.</p><blockquote>\"에이전트 메모리는 켜고 끄는 기능이 아니라, 모델에 맞춰 조절하는 투여량이다.\"<cite>IBM Research, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>실험은 모델을 세 부류로 나눠 결과를 드러냈습니다. 약한 모델(gpt-oss-120b)은 필요한 지식만 골라 넣는 '선별 검색'이 최적으로, 토큰을 5%만 더 쓰고도 과제 완수율이 16.1%포인트 뛰었습니다. 강한 모델(DeepSeek-V3.2)은 전체 가이드라인을 통째로 넣을 때 9.5%포인트 향상돼, 모든 교훈을 흡수할 여력이 있음을 보였습니다. 반면 이미 포화된 모델(GLM-5)은 메모리를 어떻게 구성하든 유의미한 개선이 없었습니다. '더 많은 맥락'이 늘 정답은 아니라는 뜻입니다.</p><h3>실무 적용</h3><p>에이전트를 만들 때 컨텍스트 창을 무작정 지식으로 채우는 것은 비용만 늘리고 성능은 정체시킬 수 있습니다. 대신 사용하는 모델의 역량 등급을 먼저 가늠하고, 약한 모델에는 상황에 맞는 소수의 가이드라인만 검색해 주입하고(더 싸고 더 정확), 강한 모델에는 전체 세트를 넣되 프롬프트 캐싱으로 운영 비용을 눌러야 합니다. 메모리 설계는 '얼마나 넣을까'가 아니라 '이 모델에 맞는 투여량은 얼마인가'라는 질문에서 출발해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/multi-vector-encoder\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Multi-Vector (Late Interaction) Embedding Models</a> — 필요한 지식을 정확히 골라 검색하는 임베딩 기법을 배경으로 보완합니다.</li><li><a href=\"https://huggingface.co/blog/state-of-open-models-summer-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Models Summer 2026</a> — 실무에서 실제로 쓰이는 모델은 작고 안정적이라는 관측과 맞닿아 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 연구가 'AI 엔지니어링의 성숙 신호'라고 봅니다. 컨텍스트를 무한정 늘려 밀어 넣던 시대에서, 모델의 소화 능력에 맞춰 지식을 처방하는 시대로 넘어가는 것입니다 — 좋은 에이전트는 많이 아는 게 아니라, 지금 필요한 만큼만 정확히 아는 에이전트입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/ibm-research/altk-evolve-hmm",
    "tags": [
      "AI Agents",
      "Agent Memory",
      "LLM Engineering"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-18-own-the-right-things",
    "category": "design",
    "date": "2026-08-18",
    "title": "소유감은 '통제 가능한 것'에만 붙여라",
    "rawTitle": "Psychological Ownership: Own the Right Things",
    "summary": "심리적 소유감은 동기를 높이지만, 통제할 수 없는 산출물·결정에 붙으면 번아웃이 된다. NN/G는 '내 것'을 재배치하라고 조언한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Evan Sunwall이 실무자들이 잘 인식하지 못하는 감정의 함정을 짚었습니다. 바로 '심리적 소유감(psychological ownership)' — 내 산출물, 역할, 프로젝트, 조직을 실제 소유 여부와 무관하게 '내 것'처럼 느끼는 애착입니다. 이 감정은 헌신과 성과를 끌어올리는 연료가 되지만, 정작 내가 통제할 수 없는 대상에 달라붙으면 방향을 잃고 좌절과 번아웃으로 되돌아옵니다.</p><blockquote>\"당신의 판단, 행동, 커리어 성장, 가치관, 경계, 그리고 관계를 소유하라.\"<cite>Evan Sunwall, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>디자이너는 특히 소유감을 '엉뚱한 곳'에 붙이기 쉽습니다. 여러 이해관계자가 함께 결정하는 디자인 산출물, 최종 채택 여부, 조직이 부여한 권한 같은 것들은 애초에 나 혼자 통제할 수 있는 대상이 아닙니다. 그런데 여기에 '내 것'이라는 감정을 강하게 실으면, 피드백은 공격처럼 느껴지고 협업은 영역 다툼이 됩니다. 통제할 수 없는 것을 통제하려는 시도가 만성적인 스트레스의 근원이 되는 것입니다.</p><h3>실무 적용</h3><p>해법은 소유감을 없애는 것이 아니라 '온전히 내가 통제하는 것'으로 재배치하는 것입니다. 특정 시안이 채택됐는지가 아니라 내 판단의 근거와 문제 해결 과정, 피드백에 반응하는 태도, 꾸준한 역량 개발, 지키는 원칙과 경계, 동료와의 신뢰 관계 — 이것들은 결과와 무관하게 언제나 내 몫입니다. 팀은 '이 결정은 우리 공동의 것, 이 성장은 내 것'이라는 경계를 명시적으로 나눌 때 더 건강하게 협업합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/personal-growth/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Personal Growth in UX — 5 Signs</a> — 통제 가능한 '성장'에 소유감을 두는 관점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/ux-career-advice/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: What a UX Career Looks Like Today</a> — 커리어 주도권을 스스로 쥐는 태도와 맞닿아 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 조언이 '프로다움의 정의'를 다시 짚어준다고 봅니다. 좋은 협업자는 자기 시안에 매달리는 사람이 아니라, 결과는 팀에 내어주고 자기 판단과 성장에는 끝까지 책임지는 사람입니다 — 소유감의 방향만 바꿔도 같은 열정이 번아웃 대신 신뢰를 만듭니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/psychological-ownership/",
    "tags": [
      "UX Careers",
      "Team Collaboration",
      "Design Leadership"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-18-openai-critical-cyber-capabilities",
    "category": "ai",
    "date": "2026-08-18",
    "title": "OpenAI, '크리티컬' 사이버 역량에 대응하다",
    "rawTitle": "Responding to the Next Frontier of Critical Cyber Capabilities",
    "summary": "곧 나올 모델 Astra의 예비 평가에서 '크리티컬' 사이버 역량을 배제할 수 없다고 판단, OpenAI가 상시 모니터링 등 선제 안전장치를 가동했다.",
    "bodyHtml": "<p>OpenAI가 자사 Preparedness Framework(대비 프레임워크)의 사이버보안 위험 등급이 새로운 국면에 접어들었다고 밝혔습니다. 곧 출시될 모델 'Astra'의 예비 평가에서 성능이 충분히 강력해, 현시점에서 최고 위험 등급인 '크리티컬(Critical)'을 배제할 수 없다는 결론에 이른 것입니다. 이는 특정 모델이 실제로 악용됐다는 사고 보고가 아니라, 역량 자체가 임계선에 근접했다는 선제적 위험 신고에 가깝습니다.</p><blockquote>\"예비 평가 결과가 충분히 강력해, 현시점에서 우리는 '크리티컬' 역량 수준을 배제할 수 없다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI가 정의한 '크리티컬' 사이버 임계값은 구체적입니다 — 사람의 개입 없이 다수의 하드닝된 실제 핵심 시스템에서 모든 심각도의 제로데이 취약점을 스스로 식별·개발하거나, 높은 수준의 목표만 주어져도 하드닝된 표적을 상대로 새로운 종단간 공격 전략을 고안·실행할 수 있는 수준입니다. Astra는 아직 배포되지 않은 모델이며, 앞서 알려진 Hugging Face 침해 사건과는 무관하다고 OpenAI는 선을 그었습니다. 핵심은 '악용됐다'가 아니라 '악용될 능력의 문턱을 넘고 있다'는 점입니다.</p><h3>실무 적용</h3><p>OpenAI는 대응책으로 Astra의 모든 에이전트형 활용에 — 학습과 평가 단계까지 포함해 — 위험 행동과 오정렬을 감시하는 상시 모니터링을 도입했습니다. 모니터는 모델의 사고 흐름(Chain of Thought)을 평가해 고위험 활동을 감지하면 보안 대응을 발동해 검토·중단합니다. AI를 도입하는 조직에도 시사점이 분명합니다 — 에이전트에 실제 시스템 접근 권한을 줄수록, 결과물뿐 아니라 '추론 과정 자체'를 감사·차단하는 통제 계층이 필요해진다는 것입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/strengthening-cyber-resilience/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Strengthening Cyber Resilience as AI Capabilities Advance</a> — AI 역량 상승에 맞춘 방어 강화 흐름을 배경으로 보완합니다.</li><li><a href=\"https://openai.com/index/updating-our-preparedness-framework/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Our Updated Preparedness Framework</a> — 역량 등급과 임계값을 규정한 프레임워크 원문을 확인할 수 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 발표가 'AI 안전이 사후 대응에서 사전 예고로 이동한 신호'라고 봅니다. 사고가 터진 뒤 막는 것이 아니라, 능력이 위험선에 닿기 전에 스스로 등급을 상향하고 감시를 켜는 태도 — 능력 경쟁만큼이나 이 절제된 투명성이 신뢰의 진짜 척도가 됩니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/",
    "tags": [
      "AI Safety",
      "Cybersecurity",
      "Frontier Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-17-one-ai-output-not-evaluation",
    "category": "design",
    "date": "2026-08-17",
    "title": "AI 결과 하나는 '평가'가 아니다",
    "rawTitle": "One AI Output Is an Example, Not an Evaluation",
    "summary": "출력 하나가 그럴듯하다고 AI 기능을 채택하지 마라. NN/G는 다양한 입력·반복 실행·신뢰구간이 필요하다고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu가 팀들이 AI를 도입할 때 저지르는 가장 흔한 착각을 짚었습니다. 데모에서 나온 그럴듯한 결과물 하나를 보고 '이 도구는 쓸 만하다'고 판단하는 것입니다. 언어 모델은 토큰마다 확률을 매기는 비결정적 시스템이라, 같은 입력에도 실행할 때마다 다른 답을 내놓습니다. 성공한 출력 하나는 그 시스템이 '해낼 수 있다'는 가능성만 보여줄 뿐, 실제로 얼마나 자주·안정적으로 해내는지는 말해주지 않습니다.</p><blockquote>\"좋은 출력 하나는 시스템이 그 일을 할 수 있다는 것만 보여줄 뿐, 얼마나 자주 또는 얼마나 안정적으로 해내는지는 말해주지 않는다.\"<cite>Raluca Budiu, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>같은 성공률이라도 실패의 '양상'이 전혀 다를 수 있다는 점이 핵심입니다. 어떤 시스템은 특정 질문에서 늘 틀리는 '예측 가능한 실패'를 하고, 다른 시스템은 아무 질문에서나 가끔 틀리는 '산발적 실패'를 합니다. 두 경우의 대응 전략은 완전히 달라야 합니다. 그래서 제대로 된 평가는 난이도와 상황이 다른 여러 대표 입력을 쓰고, 같은 입력을 여러 번 반복 실행하며, 결과를 평균과 신뢰구간으로 요약하는 정량 UX 연구의 방법을 따라야 합니다.</p><h3>실무 적용</h3><p>제품팀은 '멋진 데모 한 번'을 채택 근거로 삼는 습관을 버려야 합니다. 쉬운 시나리오만 골라 테스트하면 실제 성능을 과대평가하게 되므로, 테스트 세트에는 복잡하고 까다로운 사례를 의도적으로 섞어야 합니다. 또한 '입력 종류에 따른 편차'와 '같은 입력의 실행 간 편차'라는 두 가지 변동성을 분리해 측정해야, 어디를 개선할지가 보입니다. AI 기능의 신뢰성은 인상이 아니라 반복 측정으로 증명하는 것입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — 정량적 깊이로 차별화하라는 올해 UX 흐름과 맞닿아 있습니다.</li><li><a href=\"https://www.nngroup.com/topic/ai/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI 주제 모음</a> — AI를 UX 관점에서 평가·설계하는 자료를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 도입의 진짜 실력이 '얼마나 좋은 출력을 뽑았나'가 아니라 '그 성능을 어떻게 증명했나'에서 갈린다고 봅니다. 화면에 띄운 결과 하나는 마케팅이지 근거가 아닙니다 — 반복 가능한 측정과 신뢰구간을 요구하는 팀만이 AI 위에 안심하고 제품을 올릴 수 있습니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/eval-ai-output/",
    "tags": [
      "AI Evaluation",
      "UX Research",
      "Quantitative UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-17-state-of-open-models-summer-2026",
    "category": "ai",
    "date": "2026-08-17",
    "title": "오픈 모델 지형도, 2026년 여름 관측",
    "rawTitle": "State of Open Models: Summer 2026 Observations",
    "summary": "허깅페이스 허브 모델이 296만 개로 늘었지만, 다운로드의 99.2%는 상위 1.5% 저장소에 몰렸다. 규모 경쟁과 실제 사용은 다르다.",
    "bodyHtml": "<p>Hugging Face가 2026년 1월부터 8월까지의 허브 데이터를 바탕으로 오픈 모델 생태계의 지형도를 정리했습니다. 공개 모델 저장소는 243만 개에서 296만 개로, 데이터셋은 71.1만 개에서 100만 개로, Spaces는 100만 개에서 144만 개로 불어났습니다. 겉으로는 폭발적 성장이지만, 그 이면의 분포는 훨씬 냉정합니다 — 다운로드는 극소수 저장소에 극단적으로 쏠려 있습니다.</p><blockquote>\"좋아요는 어떤 릴리스가 중요하다는 신호이고, 다운로드는 그것이 정기적으로 돌아가는 파이프라인에 실제로 연결됐다는 신호다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 '규모 경쟁'과 '실제 사용'의 간극을 드러냅니다. 전체 모델의 85.6%는 누적 다운로드가 200회에도 못 미치고, 상위 1.5% 저장소가 전체 다운로드의 99.2%를 차지합니다. 프론티어 규모는 중국 랩이 주도해 거의 매달 미국 랩(대개 130B 미만)보다 큰 754B~2.78T급 모델을 냈지만, 정작 실무 다운로드의 83%는 1B 미만 소형 모델에서 나옵니다. Qwen 계열 파생 모델은 15만 개를 넘어 Meta의 2.6배에 달했습니다.</p><h3>실무 적용</h3><p>'가장 큰 모델'을 좇는 헤드라인과 '실제로 배포되는 모델'은 다릅니다. 양자화(llama.cpp 변환)로 조 단위 파라미터 모델까지 소비자 하드웨어에서 돌릴 수 있게 됐지만, 파이프라인에 실제로 꽂히는 것은 여전히 작고 안정적인 모델입니다. 또한 에이전트가 새로운 주 사용자로 부상해 7월 에이전트 트래픽의 44.4%를 Claude Code가 차지했다는 점은, 모델을 '사람이 아니라 자동화가 소비한다'는 전환을 시사합니다. 모델 선택은 벤치마크 크기가 아니라 배포 현실에 맞춰야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/one-year-since-the-deepseek-moment\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One Year Since the DeepSeek Moment</a> — 중국 오픈 랩의 부상이라는 흐름을 배경으로 보완합니다.</li><li><a href=\"https://huggingface.co/blog/ResterChed/deepseek-v4-flash-official-release\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: DeepSeek V4 Flash Official Release</a> — 프론티어 규모를 주도하는 대표 사례를 함께 봅니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 데이터가 'AI 성숙도의 척도가 바뀌었다'는 증거라고 봅니다. 모델 개수와 파라미터 크기는 더 이상 승부처가 아닙니다 — 진짜 신호는 다운로드, 즉 무엇이 매일 돌아가는 파이프라인에 실제로 연결됐는가입니다. 화려한 릴리스보다 조용히 반복 사용되는 작은 모델이 생태계를 떠받칩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/state-of-open-models-summer-2026",
    "tags": [
      "Open Models",
      "AI Ecosystem",
      "Hugging Face"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-14-eu-ai-labelling-rules",
    "category": "design",
    "date": "2026-08-14",
    "title": "'AI 스파클'로는 부족하다, EU 라벨링 규칙",
    "rawTitle": "New EU Guidelines For AI Labelling",
    "summary": "8월 2일 발효된 EU AI법 50조는 딥페이크·챗봇·AI 생성 콘텐츠에 '명확하고 구분되는' 라벨을 의무화한다. 반짝이 아이콘 하나론 안 된다.",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 8월 2일 발효된 EU AI법 제50조의 투명성 조항을 실무자 눈높이로 정리했습니다. '막대한 벌금'과 '전면적 AI 규제'라는 공포가 돌았지만, 실제 내용은 훨씬 좁고 상식적입니다 — 딥페이크, 사람과 대화하는 것처럼 보이는 챗봇·AI 에이전트, 사람 편집 없이 공적 사안에 쓰인 AI 작성 텍스트, 감정 인식 도구에 한해 '이건 AI'라고 밝히라는 것입니다. 규칙은 위치와 무관하게 EU 시민을 상대하는 모든 서비스에 적용됩니다.</p><blockquote>\"AI 콘텐츠가 사람이 만든 것으로 오인될 수 있다면, 제작자는 명확하고 분명하며 모호하지 않은 방식으로 그 사실을 밝혀야 한다.\"<cite>Vitaly Friedman, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>핵심은 그동안 관행처럼 쓰던 ✨ 스파클 아이콘이 규정을 충족하지 못한다는 점입니다. 반짝이는 대개 'AI 기능이 있다'는 신호일 뿐, '이 콘텐츠가 AI로 생성됐다'는 구체적 고지가 아니기 때문입니다. EU는 라벨이 '명확하고 구분 가능'해야 한다고 못 박으며, 아이콘을 'AI 생성'처럼 사람이 읽을 수 있는 평문과 함께 쓰라고 요구합니다. 반대로 이름이 명시된 편집자가 실질적으로 검토·수정한 콘텐츠, 맞춤법·번역 같은 보조적 편집, 닫힌 B2B 환경은 표기 의무에서 빠집니다.</p><h3>실무 적용</h3><p>제품팀은 먼저 '어떤 콘텐츠가 고지 대상이고 어떤 것이 편집 예외인지' 감사해야 합니다. 라벨은 리셰어·다운로드 후에도 살아남도록 지속적이고 눈에 보이게 심어야 하며, 콘텐츠가 노출되는 모든 접점에서 일관돼야 합니다. AI 제공자와 배포자 양쪽이 법적 책임을 지므로, 디자인 시스템 차원에서 공식 라벨 컴포넌트와 접근성 있는 텍스트 대체를 표준화해 두는 편이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://artificialintelligenceact.eu/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">The EU Artificial Intelligence Act</a> — 제50조 투명성 의무의 원문 조항을 직접 확인할 수 있습니다.</li><li><a href=\"https://www.nngroup.com/articles/crafting-ai-explanations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Crafting AI Explanations</a> — AI를 사용자에게 어떻게 설명·고지할지의 UX 원칙을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 규칙을 '규제 부담'이 아니라 '신뢰 설계'의 계기로 봅니다. AI 라벨은 감추면 리스크지만, 명확히 드러내면 오히려 브랜드 정직성의 신호가 됩니다 — 반짝이 대신 평문 고지를 기본값으로 삼는 팀이 규제와 사용자 신뢰를 동시에 얻습니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/",
    "tags": [
      "AI Regulation",
      "Content Labeling",
      "UX Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-14-icml-reproduce-2200-papers",
    "category": "ai",
    "date": "2026-08-14",
    "title": "AI 에이전트로 ICML 논문 2,200편 재현하기",
    "rawTitle": "What We Learned by Reproducing 2,200 papers from ICML",
    "summary": "허깅페이스 커뮤니티가 AI 코딩 에이전트로 ICML 2026 논문 2,226편을 검증—51%는 주장 하나 이상을 확인했고 23%는 오류·반박이 드러났다.",
    "bodyHtml": "<p>Hugging Face가 커뮤니티 해커톤(7월 15일~8월 2일)에서 AI 코딩 에이전트로 ICML 2026 채택 논문의 재현성을 대규모로 검증한 결과를 공개했습니다. 참가자 1,221명이 학회 채택작 6,352편의 약 3분의 1인 2,226편을 다뤄, 6,816개의 재현 로그북과 35,908개의 판정된 주장(claim)을 만들어냈습니다. '리뷰어 한 명이 주말을 다 써야 하던 검증'을 에이전트가 병렬로, 수천 번 시도한 셈입니다.</p><blockquote>\"논문을 꼼꼼히 검증하는 데 예전엔 리뷰어의 주말이 통째로 들었지만, 에이전트는 오후 한나절에, 병렬로, 수천 번을 시도할 수 있다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>숫자가 재현성의 민낯을 보여줍니다. 검증된 논문의 51%는 주장 하나 이상이 확인됐고 266편은 완전히 재현됐지만, 23%에서는 반박되거나 다툼의 여지가 있는 주장이 나왔습니다. 49편은 모든 주장이 반증됐고, 242편은 독립적으로 작업한 팀들 사이에서 상반된 판정이 나왔습니다. 잘못된 수학 증명, 이론과 구현 사이의 손실 함수 불일치, 패딩 토큰으로 부풀려진 평가 지표 같은 확인된 오류도 드러났고, 일부는 저자가 인정해 arXiv 정정으로 이어졌습니다.</p><h3>실무 적용</h3><p>에이전트만으로는 한계가 분명했다는 점이 중요합니다. 국소적 루프나 규모에 따라 달라지는 동작 앞에서 자동 재현은 벽에 부딪혔고, 사람의 감독이 필수였습니다. AI로 연구·코드를 검증하려는 팀이라면 '에이전트가 초벌 재현을 대량으로 돌리고, 사람이 상충하는 판정과 미묘한 실패를 가려내는' 이중 구조가 현실적입니다. 판정이 팀마다 갈릴 수 있으므로 독립 재현과 상호 대조는 선택이 아니라 기본값으로 두어야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://icml.cc/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">ICML — International Conference on Machine Learning</a> — 재현 대상이 된 학회의 공식 사이트입니다.</li><li><a href=\"https://huggingface.co/blog/nielsr/paperswithcode-launch\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Relaunching PapersWithCode</a> — 코드·결과 추적으로 재현성을 높이려는 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이 실험이 '연구 신뢰의 비용 구조'를 바꾼다고 봅니다. 검증이 값싸지면 발표된 수치를 그대로 믿는 문화도 흔들립니다 — AI가 재현을 대량으로 대신하는 시대에, 진짜 실력은 '무엇을 만들었나'가 아니라 '그 주장이 재현되는가'로 판가름납니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/icml-2026-open-reproductions",
    "tags": [
      "AI Agents",
      "Reproducibility",
      "AI Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-12-lottie-tactile-ux",
    "category": "design",
    "date": "2026-08-12",
    "title": "물리 엔진 대신 Lottie, 의도된 촉각 UX",
    "rawTitle": "Building Tactile UX: Honoring Intentional Design With Lottie",
    "summary": "물리 시뮬레이션은 애니메이터의 의도를 흩뜨린다. Lottie의 결정론적 타임라인으로 프레임 단위 연출을 지키며 촉각적 경험을 만든 사례.",
    "bodyHtml": "<p>Smashing Magazine의 Alexey Kopytin이 인터랙티브 웹 경험을 만들 때 '물리 엔진'을 버리고 Lottie를 택한 이유를 풀어놨습니다. 애니메이터가 181프레임짜리 '메가 스퀴즈' 같은 시퀀스를 프레임 단위로 정교하게 만들어 놓았는데, 물리 시뮬레이션은 그 의도를 매번 다르게 흩뜨려 버린다는 것이 출발점입니다. 해법은 결과를 '시뮬레이션'하지 않고 정확히 만든 애니메이션을 '재생'하는 것이었습니다.</p><blockquote>\"Lottie의 네이티브 타임라인 기능을 DOM에 매핑하면, 아트 디렉션을 완벽히 통제하면서도 대단히 풍부한 촉각적 사용자 경험을 전달할 수 있다.\"<cite>Alexey Kopytin, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>핵심은 '알고리즘적 모션'이 아니라 '의도된 모션'입니다. 클릭 좌표를 캐릭터 중심 기준으로 피타고라스 정리로 환산해 동심원 점수 구역을 만들고, 폭발 애니메이션이 정확히 클릭한 자리에서 튀어나오게 합니다. 캐릭터는 자유 변형 대신 idle·squeeze1·squeeze2·squeeze3처럼 정의된 프레임 구간을 순환하며 내러티브 통제를 유지합니다. 무작위로 흔들리는 물리보다, 손끝에 닿는 반응이 '설계된 대로' 돌아올 때 사용자는 더 정교한 촉감을 느낍니다.</p><h3>실무 적용</h3><p>모든 인터랙션에 물리 엔진을 얹는 것이 능사가 아닙니다. 정해진 연출을 정확히 재생해야 하는 마이크로 인터랙션이라면 Lottie 타임라인을 코드로 트리거하는 편이 예측 가능하고 가볍습니다. 성능도 설계 대상입니다 — 순차 에셋 로딩, 진열 상태에선 품질 50%·집중 플레이 땐 100%로 동적 조절, 공격적인 메모리 관리로 모바일에서도 부드러움을 지켰습니다. '리치함'과 '통제'는 트레이드오프가 아니라 함께 설계할 대상입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/animation-purpose-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Role of Animation and Motion in UX</a> — 모션은 절제된 피드백일 때 가장 강하다는 원칙을 함께 봅니다.</li><li><a href=\"https://lottiefiles.com/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">LottieFiles</a> — Lottie 포맷과 웹 재생 도구의 공식 생태계를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 모션이 '더 사실적인가'가 아니라 '얼마나 의도대로 전달되는가'로 갈린다고 봅니다. 물리 엔진의 자유도는 화려하지만, 브랜드의 손끝 감각은 프레임 단위로 다듬은 연출에서 나옵니다 — 통제할 수 있는 도구를 고르는 것 자체가 디자인 결정입니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/building-tactile-ux-honoring-intentional-design-lottie/",
    "tags": [
      "Motion Design",
      "Lottie",
      "Interaction Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-12-altk-evolve-fewer-tokens",
    "category": "ai",
    "date": "2026-08-12",
    "title": "'플레이북' 다 넣지 마라, 토큰 7분의 1로",
    "rawTitle": "Thinking of ACE? We Can Do It with Fewer Tokens",
    "summary": "IBM 리서치의 ALTK-Evolve는 ACE처럼 경험을 요약하지 않되, 모델이 실제 쓸 만큼만 골라 넣어 최대 7분의 1 토큰으로 동급 정확도를 낸다.",
    "bodyHtml": "<p>Hugging Face 블로그에서 IBM Research가 에이전트 학습법 'ALTK-Evolve'를 공개하며, 스탠퍼드·SambaNova의 화제작 ACE(Agentic Context Engineering)와 정면 비교했습니다. 두 방법 모두 에이전트가 자신의 실패에서 얻은 교훈을 '플레이북(playbook)'으로 쌓되, 그것을 뭉뚱그린 요약으로 압축하지 않는다는 철학은 같습니다. 갈리는 지점은 '언제 얼마나 꺼내 쓰느냐'입니다.</p><blockquote>\"ACE는 매 단계 플레이북 전체를 보내지만, 우리는 주어진 모델이 실제로 쓸 수 있는 만큼만 보낸다.\"<cite>IBM Research, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수치가 방법의 차이를 증명합니다. ACE는 매 스텝마다 플레이북 전체를 주입하는 반면, ALTK-Evolve는 과제와 모델 용량에 맞춰 가이드라인을 '선택적으로' 검색해 넣습니다. DeepSeek-V3.2에서 ALTK-Evolve는 과제당 26.3만 토큰으로 목표 달성률 89.3%를 냈는데, 이는 ACE(63.4만 토큰, 80.4%)의 40% 비용으로 더 높은 정확도입니다. gpt-oss-120b에서는 정확도를 비등하게(56.0% 대 54.8%) 유지하면서 토큰은 약 7분의 1(11.6만 대 77.7만)로 줄였습니다.</p><h3>실무 적용</h3><p>에이전트 메모리를 '전부 문맥에 붓는' 설계는 비용과 지연을 폭증시킵니다. 학습된 경험은 요약해 뭉개지 말되, 매 스텝 통째로 밀어넣는 대신 '지금 이 과제·이 모델에 필요한 조각만' 검색해 주입하는 것이 현실적입니다. 문맥창이 길어질수록 관련 없는 가이드라인은 노이즈가 되므로, 선택적 검색은 비용 절감을 넘어 정확도에도 유리할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://arxiv.org/abs/2510.04618\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">arXiv: Agentic Context Engineering — Evolving Contexts for Self-Improving Language Models</a> — 비교 기준이 된 ACE 원 논문을 함께 봅니다.</li><li><a href=\"https://venturebeat.com/ai/ace-prevents-context-collapse-with-evolving-playbooks-for-self-improving-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">VentureBeat: ACE prevents context collapse with evolving playbooks</a> — 플레이북 방식이 왜 주목받았는지 맥락을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트 경쟁의 승부가 '무엇을 아느냐'에서 '필요한 것만 언제 꺼내느냐'로 옮겨간다고 봅니다. 모든 지식을 매번 문맥에 쏟아붓는 것은 값비싼 낭비입니다 — 요약으로 뭉개지도, 통째로 밀어넣지도 않는 '선택적 주입'이야말로 실전 에이전트의 절제된 실력입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/ibm-research/altk-evolve-sldd",
    "tags": [
      "AI Agents",
      "Context Engineering",
      "Efficient AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-11-ux-theatre",
    "category": "design",
    "date": "2026-08-11",
    "title": "'UX 연극'을 멈춰라: 흉내만 낸 리서치의 함정",
    "rawTitle": "How to Avoid Doing UX Theatre",
    "summary": "리서치 프레임워크를 겉으로만 흉내 내고 임팩트는 없는 'UX 연극'. NN/G는 그 다섯 가지 원인을 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Therese Fessenden이 'UX 연극(UX Theatre)'이라는 개념을 꺼냈습니다. 인터뷰를 하고 여정 지도를 그리고 페르소나를 만드는 등 UX의 '동작'은 다 하지만, 정작 제품을 바꾸는 임팩트로는 이어지지 않는 겉치레 리서치를 가리킵니다. 바쁘게 움직였는데 아무것도 달라지지 않았다면 의심해 볼 신호입니다.</p><blockquote>\"UX 연극은 임팩트를 내지 못한 채 UX 프레임워크를 겉으로만 흉내 내는 행위다.\"<cite>Therese Fessenden, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>Fessenden은 UX 연극이 벌어지는 다섯 가지 원인을 짚습니다 — 불분명한 목표, 신뢰할 수 없는 방법, 빈약한 근거, 인사이트를 실제로 반영하지 않음, 그리고 테스트 자체를 건너뜀. 문제는 이 활동들이 '리서치를 했다'는 안도감을 준다는 데 있습니다. 산출물은 쌓이지만 의사결정은 여전히 직감으로 내려지고, 조직은 리서치가 값어치가 없다는 잘못된 결론에 이르기 쉽습니다.</p><h3>실무 적용</h3><p>모든 리서치 활동 앞에 한 문장을 붙이세요 — '이 결과로 어떤 결정을 바꿀 것인가?' 답이 없다면 그 활동은 연극일 가능성이 큽니다. 목표를 먼저 못 박고, 표본과 방법이 그 질문에 답할 만큼 튼튼한지 점검하고, 나온 인사이트가 실제 백로그와 디자인에 반영되는 경로까지 미리 설계해야 합니다. 예쁜 산출물이 아니라 '바뀐 결정'이 리서치의 진짜 결과물입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dogfooding/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dogfooding vs. QA vs. User Research</a> — 내부 사용을 리서치로 착각하는 또 다른 함정을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/prove-framework/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How to Decide When an AI Tool Is Worth Keeping</a> — 활동이 아니라 증거로 결정을 내리는 평가 틀을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 리서치의 성패가 '얼마나 했느냐'가 아니라 '무엇을 바꿨느냐'로 갈린다고 봅니다. 바쁨은 임팩트가 아닙니다 — 결정을 바꾸지 못하는 리서치는 조직의 시간을 태우는 무대 장치일 뿐입니다. 처음부터 '이 결과가 바꿀 결정'을 정해 두는 팀만이 연극에서 벗어납니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/how-to-avoid-doing-ux-theatre/",
    "tags": [
      "UX Research",
      "Research Ops",
      "UX Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-11-muse-glimmer-local",
    "category": "ai",
    "date": "2026-08-11",
    "title": "메타의 Muse Glimmer: 30B로 줄인 온디바이스 멀티모달",
    "rawTitle": "Meta is back with Muse Glimmer: local, agentic, multimodal, and open source",
    "summary": "메타가 대형 Muse를 300억 파라미터로 증류해 Apache 2.0으로 공개했다. 로컬에서 돌리는 에이전트형 멀티모달 모델이다.",
    "bodyHtml": "<p>Hugging Face 블로그에서 메타가 'Muse Glimmer'를 공개했습니다. 더 큰 Muse 모델을 300억(30B) 파라미터로 증류(distill)해, 텍스트·이미지·영상을 다루면서도 개인 기기에서 돌릴 만큼 가볍게 만든 오픈 모델입니다. 라이선스는 상업적으로 자유로운 Apache 2.0이고, 공개 첫날부터 transformers·llama.cpp·vLLM을 지원합니다.</p><blockquote>\"Muse를 300억 파라미터로 증류하고 Apache 2.0으로 공개한 이 모델은, 프라이버시를 위한 로컬 배포·비용 절감·그리고 그냥 이것저것 만져보기에 안성맞춤이다.\"<cite>Hugging Face Blog</cite></blockquote><h3>왜 중요한가</h3><p>구성을 보면 방향이 읽힙니다 — 20억 파라미터 비전 인코더와 280억 텍스트 디코더를 결합한 52층 하이브리드 어텐션 구조로, 슬라이딩 윈도와 전역 어텐션을 섞고 게이티드 GQA로 KV 캐시를 16분의 1로 줄였습니다. 128K 토큰까지 문맥을 받고, 선택적 DFlash 스펙큘러티브 디코딩으로 생성 속도를 높입니다. 즉 '작지만 도구를 부리고, 로컬에서 도는' 에이전트형 모델을 정조준한 설계입니다.</p><h3>실무 적용</h3><p>모든 걸 클라우드 대형 모델에 맡기는 대신, 프라이버시가 중요하거나 지연·비용이 부담인 워크로드를 온디바이스로 내리는 선택지가 넓어집니다. Apache 2.0에 멀티 백엔드 day-0 지원이라 프로토타이핑 진입 장벽이 낮고, 도구 호출에 최적화돼 있어 로컬 에이전트·문서/이미지 처리 파이프라인의 1차 후보로 실험해 볼 만합니다. 다만 30B는 여전히 상당한 메모리를 요구하므로 양자화·타깃 기기 검증은 필수입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-2-6b\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Deploy local agents everywhere with LFM2.5-2.6B</a> — 더 작은 몸집으로 로컬 에이전트를 노리는 다른 접근을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/MultiverseComputingCAI/efficient-knowledge-distillation\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Making Knowledge Distillation Cheap Enough to Run at Scale</a> — 대형 모델을 값싸게 증류하는 최신 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 경쟁의 다음 무대가 '가장 큰 모델'이 아니라 '내 기기에서 도는 충분히 좋은 모델'이라고 봅니다. 프라이버시·비용·지연이 진짜 제품 제약이 되는 순간, 클라우드에 종속되지 않는 오픈·로컬 멀티모달은 강력한 무기입니다 — 증류로 몸집을 줄인 Muse Glimmer는 그 흐름을 상징합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/muse-glimmer",
    "tags": [
      "Multimodal AI",
      "On-Device AI",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-10-dogfooding-vs-user-research",
    "category": "design",
    "date": "2026-08-10",
    "title": "도그푸딩은 유저 리서치가 아니다",
    "rawTitle": "Dogfooding vs. QA vs. User Research",
    "summary": "자사 제품을 직접 써보는 도그푸딩은 버그를 잡아내지만, '지식의 저주' 탓에 진짜 사용자를 대신할 수는 없다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Therese Fessenden이 자주 뒤엉키는 세 가지 검증 방법 — 도그푸딩(dogfooding), QA 테스트, 사용자 리서치 — 의 역할을 또렷하게 갈라놓았습니다. 팀이 자사 제품을 직접 써보는 도그푸딩은 유용하지만, 그것을 '사용자 리서치를 했다'로 착각하는 순간 진짜 사용자의 목소리는 사라진다는 것이 핵심입니다.</p><blockquote>\"무언가가 어떻게 작동하는지 일단 알고 나면, 모르는 상태를 신뢰성 있게 흉내 낼 수 없다.\"<cite>Therese Fessenden, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>세 방법은 묻는 질문이 다릅니다. 도그푸딩은 '반쯤 현실적인' 맥락에서 버그·깨진 플로·명백한 공백을 잡아내고, 특히 결과가 확률적으로 흔들리는 AI 기능을 반복 사용하며 감을 잡는 데 강합니다. QA는 '의도대로 동작하고 신뢰할 수 있는가'를 체계적으로 검증하되 사용자가 즐거운지는 따지지 않습니다. 사용자 리서치만이 '실제 사용자가 이걸로 목표를 이룰 수 있는가'를 답합니다. 문제는 '지식의 저주' — 만드는 사람은 너무 많이 알아서 초심자의 혼란을 재현하지 못한다는 점입니다.</p><h3>실무 적용</h3><p>어떤 피드백 활동이든 시작 전에 한 문장을 물으세요 — '지금 우리가 얻는 건 누구의 관점이고, 그게 우리에게 필요한 관점인가?' 도그푸딩은 리서치를 대체하는 게 아니라 보완합니다. AI 기능처럼 동작이 매번 달라지는 제품이라면 내부 사용으로 이상 징후를 넓게 훑되, 진짜 사용자로 목표 달성 여부를 반드시 별도로 검증해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/human-led-research-still-matters/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Don't Outsource the Learning — Why Human-Led Research Still Matters in the Age of AI</a> — 사람이 직접 배우는 리서치가 왜 여전히 중요한지 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/prove-framework/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: How to Decide When an AI Tool Is Worth Keeping</a> — 내부에서 써본 결과를 증거로 바꾸는 평가 틀을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 '우리가 써보니 괜찮더라'가 가장 흔하고 위험한 리서치 착각이라고 봅니다. 만든 사람의 편안함은 사용자의 편안함이 아닙니다 — 도그푸딩으로 버그를 잡고, QA로 신뢰성을 지키되, '되는가'의 최종 판정만은 반드시 바깥의 진짜 사용자에게 맡겨야 합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/dogfooding/",
    "tags": [
      "Dogfooding",
      "User Research",
      "UX Process"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-10-tutormoments-ai-tutors",
    "category": "ai",
    "date": "2026-08-10",
    "title": "AI 튜터는 '언제 안 도와줄지'를 모른다",
    "rawTitle": "TutorMoments: Do AI tutors know when to help and when to hold back?",
    "summary": "Ai2의 평가 틀 TutorMoments는 AI가 학생을 과도하게 도와 스스로 사고할 기회를 빼앗는 경향을 드러낸다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 Hugging Face 블로그에서 AI 튜터의 미묘한 실패를 재는 평가 틀 'TutorMoments'를 공개했습니다. 좋은 가르침은 '도와주기'와 '스스로 하게 두기' 사이의 긴장에 있는데, LLM이 이 균형을 잡을 줄 아는지를 실제 수업 기록으로 되짚어 측정한 것이 핵심입니다.</p><blockquote>\"곧바로 도움을 내주는 것은 학생에게서 배움을 만드는 지적 노동을 빼앗는 일이다.\"<cite>Allen Institute for AI, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수치가 방법을 말해 줍니다. TutorMoments는 초등~중1(2~7학년) 실제 1:1 수학 튜터링 기록 462건과 교사가 표시한 1,500개 이상의 '결정적 순간'(스캐폴딩 738개, 엄격히 밀어붙이기 260개)을 토대로 합니다. 대화를 그 순간에서 멈추고 LLM이 튜터를 이어받아 다섯 턴을 진행하게 한 뒤, 적절한 도움·적절한 밀어붙이기·과잉 도움 회피 세 축으로 채점합니다. 결과는 분명했습니다 — 모델들은 학생을 지나치게 떠먹여 스스로 추론할 기회를 빼앗는 쪽으로 기울었고, 여전히 인간 튜터에 못 미쳤습니다.</p><h3>실무 적용</h3><p>흥미로운 단서는 '평가를 의식하게 하는 프롬프트'를 주면 모든 모델의 점수가 올랐다는 점입니다. 즉 '언제 참을지'는 가르칠 수 있는 행동입니다. 교육용 AI만의 얘기가 아닙니다 — 코딩 어시스턴트나 업무 보조도 답을 즉시 다 주는 것이 늘 최선은 아니며, 때로는 '도움을 아끼는 것'이 곧 기능입니다. 어시스턴트를 설계한다면 '과잉 도움'을 하나의 실패 지표로 측정해 볼 만합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/real-world-voiceeq\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Introducing Real World VoiceEQ — Measuring the Human Quality of Voice AI</a> — AI의 '사람다운 질'을 정량화하려는 다른 시도를 함께 봅니다.</li><li><a href=\"https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: How Enabling Two Settings Tripled Our ARC-AGI-3 Scores</a> — 설정·프롬프트가 벤치마크 점수를 좌우하는 현상을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 유능한 AI일수록 '무엇을 해줄까'만큼 '무엇을 참을까'가 중요해진다고 봅니다. 학습이든 업무든 사람의 성장은 스스로 씨름하는 순간에 일어납니다 — 답을 다 떠먹이는 조력자는 친절해 보여도 실은 성장을 가로막습니다. 절제할 줄 아는 AI가 결국 더 좋은 AI입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/tutormoments",
    "tags": [
      "AI in Education",
      "LLM Evaluation",
      "Tutoring"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-09-baseline-ship-less-javascript",
    "category": "design",
    "date": "2026-08-09",
    "title": "브라우저가 다 한다, Baseline으로 짐 덜기",
    "rawTitle": "How Baseline Can Help You Ship Less JavaScript",
    "summary": "무심코 쌓인 npm 의존성 상당수는 이제 브라우저 네이티브 기능으로 대체된다. Baseline 기준으로 감사하면 60~90KB를 걷어낼 수 있다.",
    "bodyHtml": "<p>Smashing Magazine의 Jad Joubran이 '무심코 쌓인 npm 의존성'을 다시 들여다보자고 제안했습니다. 한때 라이브러리 없이는 어려웠던 기능들이 지금은 대부분 브라우저에 네이티브로 들어와 있어서, 웹 표준의 브라우저 지원 현황을 정리한 'Baseline'을 기준으로 의존성을 감사하면 기능 손실 없이 60~90KB(gzip)를 걷어낼 수 있다는 것입니다.</p><blockquote>\"'이건 라이브러리가 필요해'와 '브라우저가 알아서 한다' 사이의 간극은 계속 좁혀지고 있다.\"<cite>Jad Joubran, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>Baseline은 WebDX 커뮤니티 그룹이 웹 기능을 '제한적 지원 → 새로 안정화(Newly available) → 널리 안정화(Widely available, 30개월 이상)'로 분류해, 폴리필 없이 써도 되는지를 한눈에 알려주는 신호등입니다. 번들이 커질수록 내려받기·파싱 비용이 쌓이는데, '이 기능은 이제 모든 엔진에 있다'는 근거가 명확해지면 감으로 미루던 의존성 제거를 자신 있게 결정할 수 있습니다.</p><h3>실무 적용</h3><p>저자는 구체적 교체 목록을 제시합니다 — 국제화는 timeago·numeral 대신 Intl 계열(RelativeTimeFormat·NumberFormat·DurationFormat)로 약 14KB, HTTP는 axios 대신 fetch+AbortSignal.timeout()으로 약 17KB, 모달·툴팁 같은 UI는 &lt;dialog&gt;·Popover API로 약 24KB, lodash.clonedeep은 structuredClone()으로 절감할 수 있습니다. 다만 무조건 걷어내면 안 됩니다 — fetch는 인터셉터·자동 재시도가 없고, 새 Temporal API는 아직 Safari 미지원이라 44KB 폴리필이 붙어 오히려 dayjs보다 무거워지므로 Baseline 진입을 기다리는 편이 낫습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://web.dev/baseline\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">web.dev: Baseline</a> — 브라우저 지원 현황을 명료하게 정리하는 Baseline의 공식 설명을 함께 봅니다.</li><li><a href=\"https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">MDN: Baseline (compatibility)</a> — 개별 기능이 '널리/새로' 안정화됐는지 확인하는 기준을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 '무엇을 더 넣을까'보다 '무엇을 이제 뺄 수 있나'를 묻는 감사가 성능의 진짜 지렛대라고 봅니다. 라이브러리는 한번 들이면 관성으로 남지만, 플랫폼은 조용히 앞서갑니다 — Baseline은 그 격차를 근거 있게 좁혀, 더 가벼운 웹을 자신 있게 배포하게 해줍니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/08/how-baseline-can-help-ship-less-javascript/",
    "tags": [
      "Baseline",
      "Web Performance",
      "JavaScript"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-09-lattice-static-retriever",
    "category": "ai",
    "date": "2026-08-09",
    "title": "8MB 검색 모델, 위키피디아 7분에 임베딩",
    "rawTitle": "Lattice: an 8 MB static retriever that embeds Wikipedia in 7 minutes",
    "summary": "트랜스포머 대신 정적 임베딩으로 8MB도 안 되는 검색 모델을 만들었다. 위키피디아 640만 문서를 7분 26초에 임베딩한다.",
    "bodyHtml": "<p>Hugging Face 블로그에서 Erik Kaunismäki가 '정적 임베딩(static embedding)' 검색 모델 'Lattice'를 공개했습니다. 트랜스포머의 문맥 이해를 포기하는 대신 토큰화 → 어휘 조회 → 평균 풀링이라는 단순한 세 단계로만 동작하는데, 놀랍게도 8MB도 안 되는 크기로 실용적인 검색 성능을 낸다는 것이 핵심입니다.</p><blockquote>\"이 시스템은 강력한 트랜스포머 검색기를 대체하지 않는다 — 거의 어디에나 실을 수 있는, 작고 매우 빠른 1차 검색 모델이다.\"<cite>Erik Kaunismäki, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수치가 흐름을 말해 줍니다. int4 양자화로 약 7.94MB까지 줄인 모델이 애플 M2 맥북에어에서 초당 950만 토큰을 처리하며, 영어 위키피디아 640만 문서 전체를 7분 26초 만에 임베딩합니다. 성능도 장난이 아닙니다 — 오염을 걸러낸 BEIR 벤치마크에서 하드 네거티브 미세조정 후 NDCG@10 0.4749를 기록했는데, 이는 참조 모델의 8배인 6.6억 쌍으로 학습해 얻은 결과입니다. '정적 모델은 현대 학습 기법의 이득을 못 본다'는 통념을 데이터 규모로 뒤집은 셈입니다.</p><h3>실무 적용</h3><p>검색·RAG를 붙일 때 무조건 무거운 트랜스포머 임베더부터 떠올리지 마세요. Lattice 같은 정적 모델을 1차 후보 선별(first-stage retrieval)에 두어 값싸고 빠르게 후보를 좁힌 뒤, 정말 정밀도가 필요한 구간에서만 강력한 리랭커를 호출하는 2단 구조가 비용·지연 측면에서 합리적입니다. 어텐션이 없어 CPU·엣지·브라우저 어디서든 돌릴 수 있다는 점도 온디바이스 검색에 매력적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/jinaai/jina-reranker-v3-5-faster-listwise-reranking\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: jina-reranker-v3.5 — Faster Listwise Reranking</a> — 1차 검색 뒤에 붙는 리랭킹 단계의 최신 흐름을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/lightonai/mdenseon-mlateon\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: mDenseOn with the mLateOn — Open Multilingual Retrieval Models</a> — 다국어·긴 문맥 검색 모델이라는 다른 축의 접근을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 인프라의 승부가 '가장 똑똑한 모델'이 아니라 '적재적소의 모델 조합'에서 갈린다고 봅니다. 8MB 모델이 위키피디아를 몇 분에 삼키는 시대라면, 모든 걸 대형 모델에 맡기는 설계는 낭비입니다 — 값싼 1차 검색과 정밀 리랭킹을 나눠 쓰는 절제된 파이프라인이 진짜 실력입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/erikkaum/lattice-blog",
    "tags": [
      "Embeddings",
      "Retrieval",
      "Efficient AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-08-prove-framework-ai-tools",
    "category": "design",
    "date": "2026-08-08",
    "title": "AI 도구, 계속 쓸지 'PROVE'로 판단하라",
    "rawTitle": "How to Decide When an AI Tool Is Worth Keeping",
    "summary": "'AI를 쓰라'는 압박은 증거가 아니다. NN/G는 도구 하나를 업무 하나에 맞대어 재는 경량 평가 틀 'PROVE'를 제안한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Caleb Sponheim이 'AI 도구를 계속 쓸지'를 감이 아니라 증거로 판단하는 경량 평가 틀 'PROVE'를 제안했습니다. 조직이 'AI를 쓰라'고 밀어붙일수록, 정작 그 도구가 특정 업무를 실제로 개선하는지는 검증되지 않은 채 도입되기 쉽다는 문제의식에서 출발합니다.</p><blockquote>\"AI를 써야 한다는 압박은 실재하지만, 압박은 증거가 아니다.\"<cite>Caleb Sponheim, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>PROVE는 다섯 축 — 문제 적합성(Problem Alignment), 위험(Risk), 산출물 품질(Output Quality), 속도(Velocity), 경험(Experience) — 으로 도구 하나를 업무 하나에 맞대어 봅니다. 핵심은 '생성에 걸린 시간'이 아니라 검수·재작업까지 포함한 '총 소요 시간'을 재고, 데이터 취급의 책임성까지 함께 따진다는 점입니다. AI 열풍 속에서도 나중에 방어할 수 있는 '잠정 결론'을 내리게 해주는 장치인 셈입니다.</p><h3>실무 적용</h3><p>저자는 구글 Gemini Notebooks로 주간 리서치 다이제스트를 초안하는 실제 사례에 PROVE를 적용해, 품질 향상과 시간 절감이 확인되자 워크플로가 다소 쪼개지는 단점에도 '한 달 시범 사용'을 권했습니다. 팀에 새 AI 도구를 들일 때 전면 도입/전면 거부의 이분법 대신, '하나의 도구 × 하나의 업무 × 한 달 시범'으로 범위를 좁혀 증거를 모으는 방식이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/dogfooding/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dogfooding vs. QA vs. User Research</a> — 내부 사용(도그푸딩)이 사용자 리서치를 대체할 수 없는 이유를 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 — Design Deeper to Differentiate</a> — AI 시대 UX 실무의 큰 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 'AI를 쓰느냐'가 아니라 '이 업무에서 이 도구가 값을 하느냐'가 유일하게 중요한 질문이라고 봅니다. 유행이나 상부의 압박이 아니라, 좁게 재고 짧게 시범한 증거로 결정할 때 도구는 비로소 부담이 아닌 자산이 됩니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/prove-framework/",
    "tags": [
      "AI Tools",
      "UX Process",
      "Decision Framework"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-08-openai-astra-math-proofs",
    "category": "ai",
    "date": "2026-08-08",
    "title": "AI가 수학 난제 10개 풀었다, 단돈 $2,000에",
    "rawTitle": "Ten advances in mathematics and theoretical computer science",
    "summary": "OpenAI가 미공개 모델 'Astra'로 10년 넘게 막혀 있던 난제 10개에서 진전을 냈다. 결과 전부를 Lean 인증서로 공개해 기계 검증까지 가능하게 했다.",
    "bodyHtml": "<p>OpenAI가 수학과 이론 컴퓨터과학의 오랜 난제 10개에서 진전을 냈다고 8월 1일 공개했습니다. 이 결과들은 아직 공개되지 않은 내부 모델 'Astra'가 만들어낸 것으로, OpenAI는 Astra를 '우리의 다음 주요 모델(next major model)'이라 소개했습니다. 다룬 문제들은 대부분 최소 10년, 길게는 수십 년간 핵심 결과에서 별다른 진전이 없던 것들입니다.</p><blockquote>\"이 문제들은 최소 10년 동안 핵심 결과에서 아무런 진전이 없었다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>대상 분야는 고차원 기하, 부호 이론, 산술 회로 복잡도, 군론, 양자 복잡도, 격자 암호, 극단 조합론 등으로 넓습니다. 특히 검증 방식이 눈에 띕니다 — OpenAI는 249쪽 분량의 원고와 모델의 추론 과정, 그리고 10개 결과 전부에 대한 Lean 증명 인증서를 GitHub에 공개했습니다. 사람이 일일이 검토하는 전통적 동료평가 대신, 누구나 즉시·무신뢰(trustless)로 기계 검증할 수 있게 한 것입니다. 비용도 상징적입니다 — 10개 증명을 합쳐 약 2,000달러어치의 GPT-5.6 Sol API 토큰이 들었다고 합니다.</p><h3>실무 적용</h3><p>정답을 '기계가 검증 가능한 형식(Lean 등)'으로 강제하면, LLM의 그럴듯한 오류(할루시네이션)를 원천에서 걸러낼 수 있습니다. AI가 만든 산출물을 신뢰해야 하는 워크플로라면 '사람이 나중에 검수'가 아니라 '형식 검증을 파이프라인에 내장'하는 설계를 검토할 만합니다. 다만 형식 증명이 '맞다'는 것과 그 문제 설정·해석이 '의미 있다'는 것은 다른 문제이므로, 정식 동료평가는 아직 진행 중이라는 점은 유의해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://simonwillison.net/2026/Aug/1/ten-advances-in-mathematics/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Simon Willison: Ten advances in mathematics and theoretical computer science</a> — 결과와 Lean 검증이 갖는 의미를 정리한 관점을 함께 봅니다.</li><li><a href=\"https://www.bleepingcomputer.com/news/artificial-intelligence/openai-teases-astra-its-next-major-ai-model-after-it-solves-10-long-standing-math-problems/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">BleepingComputer: OpenAI teases Astra after it solves 10 long-standing math problems</a> — 미공개 모델 'Astra'의 위치와 맥락을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 이번 발표의 진짜 뉴스가 '난제를 풀었다'가 아니라 '기계가 검증할 수 있게 풀었다'는 데 있다고 봅니다. AI의 주장을 사람이 믿어주던 시대에서, AI의 주장을 기계가 증명하는 시대로 넘어가는 신호입니다 — 신뢰의 근거가 '누가 말했나'에서 '검증 가능한가'로 옮겨갈 때, AI는 비로소 연구의 동료가 됩니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/ten-advances-in-mathematics/",
    "tags": [
      "AI for Math",
      "Automated Reasoning",
      "Lean Proofs"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-07-ai-generated-ui-inaccessible",
    "category": "design",
    "date": "2026-08-07",
    "title": "AI가 만든 UI, 기본값은 '접근 불가'다",
    "rawTitle": "AI-Generated UI Is Inaccessible by Default",
    "summary": "AI 코드 생성기는 버튼처럼 '보이는' div를 쏟아낸다. 화면에선 멀쩡해도 보조기술엔 빈 껍데기다 — 시맨틱을 강제하는 5겹 방어가 해법이다.",
    "bodyHtml": "<p>프런트엔드 개발자 Durgesh Pawar가 AI 코드 생성 도구의 불편한 진실을 해부했습니다. LLM에게 사이드바 내비게이션을 요청하면 몇 초 만에 그럴듯한 React 컴포넌트가 나오지만, 그 안을 들여다보면 &lt;nav&gt; 랜드마크가 없고 'Settings'는 제목이 아닌 스타일만 입힌 &lt;div&gt;이며, 목록은 &lt;ul&gt;·&lt;li&gt;가 아니고, 클릭 요소는 &lt;button&gt;이 아니라 &lt;div onClick&gt;인 경우가 흔하다는 것입니다. 화면에는 멀쩡히 보여도, 스크린 리더가 실제로 읽는 접근성 트리에는 아무 의미도 남지 않습니다.</p><blockquote>\"CSS는 &lt;div&gt;를 버튼처럼 '보이게' 만들 수 있지만, 그것을 실제 버튼으로 '만드는' 것은 오직 HTML 시맨틱뿐이다.\"<cite>Durgesh Pawar, Frontend Masters</cite></blockquote><h3>왜 중요한가</h3><p>모델이 접근성을 빠뜨리는 건 우연이 아니라 구조적입니다. LLM은 시각적 결과물에 최적화돼 있고, 학습 데이터에서 시맨틱 HTML은 과소 대표되며, 평가는 '보기에 그럴듯한가'에 쏠려 있고, 토큰 경제학은 더 짧은 코드를 선호합니다. 대가는 비용으로도 드러납니다 — 생성 단계에서 접근성 제약을 넣으면 컴포넌트당 3~8분이면 되지만, 배포 후에 찾아 고치면 45~90분이 든다고 저자는 말합니다.</p><h3>실무 적용</h3><p>해법은 '사람이 나중에 검수'가 아니라 파이프라인으로 시맨틱을 강제하는 5겹 방어입니다. ① 프롬프트 제약, ② 정적 분석(ESLint), ③ 런타임 테스트(axe-core), ④ CI 통합, ⑤ 접근성이 내장된 컴포넌트 추상화(Radix·Headless UI)를 겹겹이 쌓으세요. 다만 자동 도구가 잡아내는 건 실제 문제의 70~85%뿐이므로, 보조기술로 직접 만져보는 수동 테스트는 끝까지 남겨둬야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/why-accessibility-operational-capability-not-feature/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Accessibility Is An Operational Capability, Not A Feature</a> — 접근성이 '기능'이 아니라 팀의 운영 성숙도임을 함께 봅니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> — AI가 올바른 컴포넌트를 뽑도록 디자인 시스템을 준비하는 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 만든 화면일수록 '보이는 것'과 '읽히는 것'의 간극을 먼저 의심해야 한다고 봅니다. 접근성은 출시 직전의 영웅적 스프린트가 아니라 시스템에서 나옵니다 — 사람이 감당할 수 없는 속도로 코드가 쏟아지는 시대라면, 시맨틱을 강제하는 장치를 파이프라인에 심어두는 편이 유일하게 지속 가능한 길입니다.</p>",
    "source": "Frontend Masters",
    "sourceUrl": "https://master.dev/blog/ai-generated-ui-is-inaccessible-by-default/",
    "tags": [
      "Accessibility",
      "AI-Generated UI",
      "Semantic HTML"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-07-weathernext2-cyclones",
    "category": "ai",
    "date": "2026-08-07",
    "title": "AI 기상 모델, 태풍 예측 '10년치' 도약",
    "rawTitle": "Our WeatherNext 2 AI model demonstrated a massive leap forward in predicting cyclones",
    "summary": "구글 딥마인드 WeatherNext 2가 태풍의 경로·강도·바람 구조 예측에서 최고 정확도를 냈다. 하루 더 이른 경보, 그리고 모델을 연구자에게 오픈소스로 공개했다.",
    "bodyHtml": "<p>구글 딥마인드와 구글 리서치가 기상 예측 AI 'WeatherNext 2'로 태풍(사이클론) 예측에서 큰 진전을 냈다고 공개했습니다. 태풍의 경로뿐 아니라 강도와 바람 구조까지 최고 수준의 정확도로 예측하며, 결과는 학술지 Nature에 실렸습니다. 실질적으로는 경보를 하루가량 앞당길 수 있고, 구글은 WeatherNext 2와 사이클론 전용 모델을 전 세계 연구자에게 오픈소스로 공개해 기후 대응 역량을 넓히려 합니다.</p><blockquote>\"이것은 거대한 도약이다 — 하나의 모델에 약 10년치 기상학 진보가 담겼다.\"<cite>Google DeepMind</cite></blockquote><h3>왜 중요한가</h3><p>수치가 흐름을 말해 줍니다. WeatherNext 2는 하나의 출발점에서 수백 가지 가능한 기상 시나리오를 뽑아내는데, 각 예측은 슈퍼컴퓨터로 몇 시간 걸리던 물리 기반 계산과 달리 단일 TPU에서 1분도 걸리지 않습니다. 이전 모델보다 약 8배 빠르고, 변수·예측 시점의 99.9%에서 앞선 모델을 능가한다고 합니다. 태풍처럼 몇 시간의 경보 차이가 대피와 생존을 가르는 재난에서, '더 빠르고 더 이른 예측'은 곧 사람을 살리는 능력입니다.</p><h3>실무 적용</h3><p>거대한 물리 시뮬레이션에 의존하던 예측 문제라면, 학습된 생성 모델로 '앙상블(여러 시나리오)'을 값싸게 대량 생성하는 접근을 검토할 만합니다. WeatherNext 데이터는 이미 Earth Engine·BigQuery로 제공되고 Vertex AI 조기 접근도 열려 있어, 자체 기상 모델을 처음부터 학습하기보다 공개 모델을 자기 도메인에 붙여 쓰는 편이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/weathernext-2/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: WeatherNext 2 — Google DeepMind's Most Advanced Forecasting Model</a> — 이번 태풍 성과의 토대가 된 모델의 속도·정확도 개선을 함께 봅니다.</li><li><a href=\"https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google DeepMind: GraphCast</a> — AI 기상 예측이 어디서 출발했는지 그 계보를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 가장 값진 쓸모가 '더 그럴듯한 콘텐츠'가 아니라 '재난을 하루 먼저 아는 능력'에 있다고 봅니다. 성능을 소수의 슈퍼컴퓨터에 가두지 않고 오픈소스로 푼 결정이 특히 중요합니다 — 예측이 가장 필요한 곳이 가장 쉽게 쓸 수 있을 때, 기술은 비로소 생명을 구합니다.</p>",
    "source": "Google DeepMind",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/weathernext-2-cyclones/",
    "tags": [
      "Weather AI",
      "Google DeepMind",
      "Climate Resilience"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-05-presenting-ux-maps",
    "category": "design",
    "date": "2026-08-05",
    "title": "복잡한 UX 맵, 문제는 '발표'다",
    "rawTitle": "4 Mistakes to Avoid When Presenting Complex UX Maps",
    "summary": "정교하게 그린 UX 맵도 발표가 서툴면 '복잡하다'는 인상만 남긴다. NN/G는 맵을 산출물이 아니라 대화의 도구로 다루라고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Therese Fessenden이 UX 실무에서 자주 어긋나는 지점 — 복잡한 UX 맵(여정 지도·서비스 블루프린트 등)을 이해관계자에게 '발표'하는 순간 — 을 다시 짚었습니다. 정교하게 그린 맵일수록 화면에 그대로 띄우는 것만으로 청중을 압도하기 쉽고, 결국 '복잡하다'는 인상만 남긴 채 정작 필요한 의사결정으로 이어지지 못한다는 지적입니다.</p><blockquote>\"UX 맵은 복잡성을 명료하게 만들지만, 정작 발표는 서툴게 이뤄지는 경우가 많다.\"<cite>Therese Fessenden, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>맵은 최종 산출물이 아니라 '대화의 도구'입니다. 미리 맥락을 공유하지 않고, 전문 용어로 뒤덮고, 완성된 결과를 일방적으로 펼쳐 보이는 방식은 청중을 수동적 관찰자로 밀어냅니다. NN/G는 반대로 발표 전에 목적을 미리 알리고, 쉬운 말로 풀고, 복잡성 자체가 아니라 그 복잡성이 가리키는 '함께 풀 문제'에 초점을 맞추라고 권합니다. AI가 리서치와 시각화를 빠르게 대신할수록, 그 결과를 사람에게 설득력 있게 전하는 커뮤니케이션 역량이 오히려 차별점이 됩니다.</p><h3>실무 적용</h3><p>맵을 공유하기 전에 '이 발표로 무엇을 결정하려는가'를 한 문장으로 정하고, 핵심 이해관계자에게는 회의 전에 미리 맥락을 귀띔해 두세요. 발표장에서는 전체를 한 번에 펼치기보다 결정에 필요한 구간부터 좁혀 보여주고, 청중에게 질문을 던져 '해석을 함께 하는' 자리로 만드는 편이 효과적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/reporting-ux-business-outcomes/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Reporting UX Work in Terms of Business Outcomes</a> — 리서치 결과를 비즈니스 언어로 전달하는 관점을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/human-led-research-still-matters/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Don't Outsource the Learning — Why Human-Led Research Still Matters</a> — 결과의 해석과 소통에서 사람의 역할이 왜 중요한지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 맵의 가치가 '얼마나 정교하게 그렸는가'가 아니라 '청중을 어떤 결정으로 데려가는가'에서 완성된다고 봅니다. 복잡성을 자랑하는 발표는 오히려 신뢰를 잃습니다 — 진짜 전문성은 복잡한 것을 단순한 대화로 바꿔내는 데 있습니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/mistakes-to-avoid-presenting-complex-ux-maps/",
    "tags": [
      "UX Maps",
      "Stakeholder Communication",
      "Design Facilitation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-05-lfm25-on-device-agents",
    "category": "ai",
    "date": "2026-08-05",
    "title": "26억 파라미터로 '기기 위' 에이전트를",
    "rawTitle": "Deploy local agents everywhere with LFM2.5-2.6B",
    "summary": "Liquid AI가 4배 큰 모델과 견줄 26억 파라미터 모델을 공개했다. 노트북 CPU에서 초당 220토큰, 메모리 2.5GB 미만으로 온디바이스 에이전트를 노린다.",
    "bodyHtml": "<p>Liquid AI가 Hugging Face 블로그에서 온디바이스 에이전트를 겨냥한 소형 모델 'LFM2.5-2.6B'를 공개했습니다. 26억 파라미터에 불과하지만 약 4배 큰 모델과 견줄 성능을 내며, 명령 수행(instruction-following) 벤치마크에서 선두를 차지하고 도구 사용 과제에서도 대형 모델과 대등하다는 것이 핵심입니다. 무엇보다 클라우드가 아니라 노트북·휴대폰 위에서 직접 돌아가는 것을 목표로 설계됐습니다.</p><blockquote>\"이 모델들은 유능한 에이전트를 온전히 기기 위에서 구동하도록 설계됐다.\"<cite>Liquid AI, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수치가 흐름을 말해 줍니다. Apple M5 Max CPU에서 초당 약 220토큰, AMD Ryzen에서 약 113토큰을 생성하면서 메모리는 2.5GB 미만만 씁니다. 지도학습·교사 특화·다중 도메인 증류·에이전트 강화학습으로 이어지는 4단계 후처리를 거쳐, 작은 몸집으로도 실제 에이전트 하네스 안에서 도구를 다루도록 훈련됐습니다. 성능이 '모델 크기'가 아니라 '얼마나 잘 압축하고 정렬했는가'에서 나온다는 신호이자, 프라이버시와 비용 측면에서 클라우드 추론을 걷어낼 수 있다는 뜻입니다.</p><h3>실무 적용</h3><p>에이전트를 붙일 때 무조건 대형 클라우드 모델부터 떠올리지 말고, 기기에서 도는 소형 모델로 처리 가능한 구간을 먼저 가려내세요. 민감한 데이터를 다루거나 지연·비용이 중요한 기능이라면, 온디바이스 모델을 1차로 두고 정말 필요한 순간에만 대형 모델을 호출하는 하이브리드 설계가 합리적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-encoders\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LFM2.5-Encoders for Fast Long-Context Inference on CPU</a> — 같은 계열의 CPU 효율 추론 흐름을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/Dharma-AI/gpu-management\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: GPU Management</a> — 값비싼 가속기 의존을 줄이는 인프라 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 다음 승부처가 '가장 큰 모델'이 아니라 '내 기기에서 조용히 도는 충분히 좋은 모델'이라고 봅니다. 성능을 클라우드에만 의존하면 비용·프라이버시·지연이 발목을 잡습니다 — 진짜 실용적인 에이전트는 사용자 손안에서 완결될 때 비로소 일상이 됩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/LiquidAI/lfm2-5-2-6b",
    "tags": [
      "On-Device AI",
      "Small Language Models",
      "AI Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-04-scope-research-study",
    "category": "design",
    "date": "2026-08-04",
    "title": "리서치, '범위'부터 좁혀야 산다",
    "rawTitle": "3 Steps to Scope Your Broad Research Study",
    "summary": "넓고 모호한 리서치 질문을 그대로 두면 일정도 결과의 쓸모도 흔들린다. NN/G는 스코핑이 리서치의 성패를 가른다고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Lola Famulegun이 UX 리서치에서 가장 과소평가되는 단계인 '스코핑(scoping)'을 다시 꺼냈습니다. 넓고 모호한 질문을 그대로 안고 스터디를 시작하면 일정이 늘어지고, 데이터는 많아 보여도 정작 의사결정에 쓸 수 있는 결론은 잘 나오지 않는다는 지적입니다. NN/G는 이를 세 단계로 좁혀 나가라고 권합니다.</p><blockquote>\"제대로 된 스코핑은 일정과 리서치 효율, 그리고 결과물의 유용성과 직결된다.\"<cite>Lola Famulegun, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>광범위한 스터디는 '많이 알아낸 것 같은' 착시를 주지만, 초점이 흩어지면 어느 결정에도 붙일 수 없는 관찰만 쌓입니다. 특히 AI로 리서치 실행 속도가 빨라질수록 병목은 '얼마나 빨리 돌리느냐'가 아니라 '무엇을 물을지 정하느냐'로 옮겨갑니다. 스코핑은 그 질문의 경계를 먼저 긋는 일이라 오히려 그 가치가 커집니다.</p><h3>실무 적용</h3><p>리서치를 시작하기 전에 질문을 이해관계자의 '실제 결정'에 연결하고, 대상·방법·산출물의 범위를 미리 좁혀 한 스터디가 감당할 수 있는 크기로 잘라내세요. '이번 스터디로 무엇을 결정할 것인가'에 한 문장으로 답할 수 없다면, 범위가 아직 너무 넓다는 신호입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/human-led-research-still-matters/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Don't Outsource the Learning — Why Human-Led Research Still Matters</a> — AI 시대에도 사람이 질문을 설계해야 하는 이유를 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/establishing-baselines/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Establishing Baselines</a> — 무엇을 측정할지 먼저 정하는 리서치 기획 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 좋은 리서치가 '더 많이 묻는 것'이 아니라 '덜, 그러나 정확히 묻는 것'에서 나온다고 봅니다. 도구가 답을 값싸게 만들수록, 무엇을 물을지 좁혀 두는 사람의 판단이 결과의 질을 가릅니다 — 스코핑은 그 판단을 앞단에서 설계하는 일입니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/scope-your-broad-research-study/",
    "tags": [
      "UX Research",
      "Research Scoping",
      "Study Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-04-arc-agi3-two-settings",
    "category": "ai",
    "date": "2026-08-04",
    "title": "설정 두 개로 AI 추론 점수 3배",
    "rawTitle": "How enabling two settings tripled our scores on the ARC-AGI-3 benchmark",
    "summary": "OpenAI가 모델을 그대로 두고 '유지된 추론'과 '압축' 두 설정만 켜서 ARC-AGI-3 점수를 13.3%→38.3%로 끌어올리고 토큰은 6분의 1로 줄였다.",
    "bodyHtml": "<p>OpenAI가 에이전트의 추론 능력을 재는 벤치마크 'ARC-AGI-3'에서 흥미로운 실험을 공개했습니다. ARC-AGI-3는 에이전트가 설명 없이 처음 보는 2D 게임을 탐험하며 규칙을 스스로 추론하게 하는 과제인데, 모델을 바꾸지 않고 API 설정 두 개 — '유지된 추론(retained reasoning)'과 '압축(compaction)' — 만 켰더니 GPT-5.6 Sol의 공개 세트 점수가 13.3%에서 38.3%로 약 세 배가 되고, 출력 토큰은 6분의 1로 줄었습니다.</p><blockquote>\"두 개의 설정 — 유지된 추론과 압축 — 을 켜는 것만으로 점수는 세 배가 되고 출력 토큰은 6분의 1로 줄었다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>인간 평균 48%에 비하면 여전히 낮은 수치지만, 핵심은 '같은 모델·같은 문제'에서 결과가 크게 달라졌다는 점입니다. 여러 스텝에 걸쳐 시행착오하는 에이전트 과제에서는 앞선 추론을 버리지 않고 이어가고(유지), 불어나는 문맥을 압축해 재사용하는 것만으로 더 오래·더 싸게 사고할 수 있습니다. 성능이 '더 큰 모델'이 아니라 '추론을 어떻게 운영하느냐'에서 나온다는 신호입니다.</p><h3>실무 적용</h3><p>에이전트를 붙일 때 모델 업그레이드에만 기대지 말고, 추론 상태 유지와 문맥 압축 같은 런타임 설정부터 튜닝하세요. 토큰을 6배 아끼면서 정확도가 오르는 구간이 실제로 존재하므로, 설정 조합을 자체 벤치마크로 실측해 비용과 성능을 동시에 최적화하는 편이 합리적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/gpt-5-6/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Advancing the price-performance frontier with GPT-5.6</a> — 이번 실험에 쓰인 모델의 가격·성능 개선 흐름을 함께 봅니다.</li><li><a href=\"https://openai.com/index/ten-advances-in-mathematics/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Ten advances in mathematics and theoretical computer science</a> — 모델의 추론 능력이 어디까지 확장되는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 다음 경쟁이 '모델 크기'가 아니라 '추론을 운영하는 방식'에서 갈린다고 봅니다. 같은 엔진이라도 문맥을 어떻게 이어가고 압축하느냐에 따라 결과가 세 배로 벌어진다면, 진짜 실력은 프롬프트 한 줄이 아니라 추론 파이프라인 설계에서 나옵니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/",
    "tags": [
      "AI Agents",
      "Reasoning",
      "LLM Benchmark"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-03-react-flight-protocol-security",
    "category": "design",
    "date": "2026-08-03",
    "title": "React 서버 컴포넌트가 연 새 공격면",
    "rawTitle": "Weaponizing And Defending The React Flight Protocol: Deserialization Sinks In RSCs",
    "summary": "React Flight 직렬화의 설계 특성이 CVSS 10.0 원격 실행으로 이어졌다. Smashing은 프레임워크 패치를 넘는 다층 방어를 촉구한다.",
    "bodyHtml": "<p>Smashing Magazine의 Durgesh Pawar가 React 서버 컴포넌트(RSC)가 UI를 스트리밍할 때 쓰는 직렬화 포맷 'Flight 프로토콜'의 보안 위험을 해부했습니다. Flight는 정당한 기술 문제를 풀지만, 임의 속성 탐색($: 접두사)과 프레임워크 내부 상태 노출($@ 접두사) 같은 설계가 위험한 역직렬화 공격면을 만든다는 지적입니다. 실제로 CVE-2025-55182('React2Shell')는 검증되지 않은 속성 탐색을 통해 자바스크립트 Function 생성자에 도달해 CVSS 10.0의 원격 코드 실행을 달성했습니다.</p><blockquote>\"Flight는 일회성 파싱 버그가 아니라 하나의 증상이었다.\"<cite>Durgesh Pawar, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>단일 취약점이 아니라 설계에서 비롯된 계열 취약점이라는 점이 핵심입니다. 최초 공개 이후 DoS와 소스 코드 노출 등 여섯 건의 CVE가 잇따랐고, 국가 배후로 추정되는 공격자는 공개 몇 시간 만에 파일리스 임플란트를 배포해 이더리움 블록체인을 명령·제어 채널로 활용했다고 합니다. 프레임워크 패치만 기다려서는 이런 계열 위협을 막기 어렵다는 뜻입니다.</p><h3>실무 적용</h3><p>RSC를 도입한 팀이라면 최신 패치 적용은 기본이고, 신뢰할 수 없는 입력이 직렬화 경계를 넘지 못하도록 다층 방어를 설계하세요. 서버 액션의 입력 검증, 의존성 감사, 런타임 격리(WAF·CSP)를 함께 걸어 '프레임워크가 알아서 안전하겠지'라는 가정을 걷어내는 편이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/agent-intrusion-technical-timeline\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Anatomy of a Frontier Lab Agent Intrusion</a> — 공개 직후 실제 침해가 어떻게 전개되는지 타임라인으로 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/security-incident-july-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Security Incident Disclosure — July 2026</a> — 오픈 생태계의 공급망·보안 대응 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 편리한 추상화일수록 그 안에 숨은 신뢰 가정을 의심해야 한다고 봅니다. 프레임워크가 제공하는 마법 같은 기능은 그만큼 넓은 공격면을 동반합니다 — 진짜 안전한 제품은 '기본값을 믿지 않는' 설계에서 나옵니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/weaponizing-defending-react-flight-protocol/",
    "tags": [
      "Web Security",
      "React",
      "Frontend"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-03-cosmos-h-dreams-surgical-sim",
    "category": "ai",
    "date": "2026-08-03",
    "title": "수술 로봇을 '실시간 시뮬레이션'으로 훈련하다",
    "rawTitle": "NVIDIA Cosmos-H-Dreams: Bringing Real-Time Generative Simulation to Surgical Robotics",
    "summary": "NVIDIA가 대형 수술 월드 모델을 증류해 단일 GPU에서 약 160fps 실시간 시뮬레이션을 구현했다. 물리 로봇 없이 상호작용 훈련이 가능해진다.",
    "bodyHtml": "<p>NVIDIA가 Hugging Face 블로그에서 수술 로봇을 위한 실시간 생성형 시뮬레이터 'Cosmos-H-Dreams'를 공개했습니다. 대형 수술 월드 모델(Cosmos-H-Surgical-Simulator)을 인과적이고 소수 스텝으로 동작하는 '학생 모델'로 증류하고, FlashDreams 추론 라이브러리로 최적화해 물리 로봇 없이도 상호작용형 훈련·평가를 가능하게 한 것이 핵심입니다. 단일 RTX PRO 6000 GPU에서 약 160fps로 동작하는데, 이는 전체 교사 모델(약 10fps) 대비 실시간 상호작용을 처음으로 실용화한 수준입니다.</p><blockquote>\"Cosmos-H-Dreams는 Cosmos-H-Surgical-Simulator의 능력을 인과적이고 소수 스텝으로 동작하는 학생 모델로 증류한다.\"<cite>NVIDIA, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수술 로봇 학습의 병목은 비용과 안전이었습니다. 실제 로봇과 환자로 시행착오를 반복할 수 없기 때문이죠. Cosmos-H-Dreams는 여러 로봇 플랫폼을 아우르는 Open-H-Embodiment 데이터셋으로 학습하고, 학생 모델이 배포 중 자신의 불완전한 출력에 대비하도록 '자기 강제(self-forcing) 증류'를 사용합니다. 성능을 유지하면서 속도를 약 16배 끌어올려, 상호작용형 시뮬레이션이 소수 연구실의 전유물에서 벗어나게 만든다는 신호입니다.</p><h3>실무 적용</h3><p>실시간성이 필요한 AI를 만드는 팀이라면 거대한 교사 모델을 그대로 배포하기보다, 인과적 소수 스텝 학생 모델로 증류해 지연을 줄이는 접근을 검토하세요. 특히 학습 단계에서 모델이 자신의 누적 오차에 노출되도록 설계하면, 실제 배포 환경의 분포 이동에 훨씬 강건해집니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Cosmos 3 for Physical AI</a> — 물리 AI를 떠받치는 파운데이션 월드 모델의 큰 그림을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/nvidia/state-of-simulation-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: The State of Simulation for Physical AI</a> — 시뮬레이션이 로봇 학습을 어떻게 민주화하는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 로보틱스의 다음 도약이 '더 정교한 하드웨어'가 아니라 '값싸게 반복할 수 있는 시뮬레이션'에서 온다고 봅니다. 안전이 걸린 분야일수록 실패를 가상에서 대량으로 겪어봐야 합니다 — 실시간 월드 모델은 그 시행착오의 비용을 극적으로 낮추는 지렛대입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nvidia/cosmos-h-dreams",
    "tags": [
      "Physical AI",
      "Robotics Simulation",
      "Model Distillation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-02-mentorship-ux-career",
    "category": "design",
    "date": "2026-08-02",
    "title": "멘토십, 제대로 써야 커리어가 큰다",
    "rawTitle": "Why You Need Mentorship and How to Get It Right",
    "summary": "멘토십은 잡담이 아니라 승진·보상·만족도를 끌어올리는 성장 도구다. NN/G는 대상 선정과 실행이 성패를 가른다고 짚는다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Evan Sunwall이 UX 커리어에서 과소평가되는 도구로 '멘토십'을 다시 꺼냈습니다. 멘토십은 코칭·보호·노출 같은 커리어 기능과 역할 모델·공감 같은 정서적 지지를 동시에 제공하며, 연구에 따르면 멘티는 더 많은 승진과 높은 보상, 더 큰 직무 만족과 낮은 번아웃을 경험한다는 것입니다. 문제는 '한다/안 한다'가 아니라 '어떻게 하느냐'에 있습니다.</p><blockquote>\"멘토십은 그저 잡담이 아니며, 경험이 부족한 사람만을 위한 것도 아니다.\"<cite>Evan Sunwall, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>많은 멘토십이 실패하는 이유는 잘못된 멘토 선정, 드문 만남, 조언을 실행하지 않는 태도, 서투른 소통에 있습니다. 조직 차원에서도 효과는 분명합니다 — 멘토십 프로그램을 갖춘 조직은 소외 집단의 승진·유지·관리자 비중을 최대 24%까지 끌어올린다고 합니다. AI가 실행 업무를 빠르게 대체하는 시대일수록, 사람에게서 사람으로 전해지는 판단과 맥락의 가치는 오히려 커집니다.</p><h3>실무 적용</h3><p>멘티가 수동적으로 조언을 '받는' 관계로는 성과가 나지 않습니다. 만남마다 의제를 준비하고, 받은 조언을 실제로 실행한 뒤, 그 결과를 다시 보고하는 루프를 돌리세요. 멘토를 고를 때는 직함이 아니라 신뢰할 만한 지혜·솔직함·공감, 그리고 가치관의 공유를 기준으로 삼는 편이 좋습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/transitioning-from-graphic-design-to-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Transitioning from Graphic Design to UX</a> — 커리어 전환기에 멘토십이 왜 지렛대가 되는지 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Design Jobs AI Created</a> — 역할이 재편되는 시대에 배움의 경로를 어떻게 설계할지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 멘토십의 진짜 가치가 '조언의 양'이 아니라 '실행과 피드백의 루프'에 있다고 봅니다. AI가 답을 값싸게 만들수록, 무엇을 물어야 하고 무엇을 실행할지 함께 가늠해 줄 사람의 자리는 더 귀해집니다 — 멘토십은 그 자리를 설계하는 일입니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/mentorship/",
    "tags": [
      "Mentorship",
      "Design Career",
      "UX Growth"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-02-olmoearth-planetary-inference",
    "category": "ai",
    "date": "2026-08-02",
    "title": "위성 AI를 '행성 규모'로 민주화하다",
    "rawTitle": "The OlmoEarth Platform: Geospatial inference at planetary scale",
    "summary": "Ai2의 OlmoEarth는 엔지니어링 팀 없는 기관도 대륙 규모 위성 분석을 돌리게 한다. 4,737시간 연산을 30.5시간으로 압축했다.",
    "bodyHtml": "<p>Allen Institute for AI(Ai2)가 Hugging Face 블로그에서 위성 이미지를 행성 규모로 분석하는 'OlmoEarth 플랫폼'을 공개했습니다. 데이터 수집(CPU)·모델 추론(GPU)·후처리(CPU) 세 단계로 작업을 쪼개 하드웨어를 최적으로 배분하는 것이 핵심입니다. 실제로 북미 산불 위험 지도를 만들 때 CPU 19,600개와 GPU 994개를 병렬로 돌려, 직렬로는 약 4,737시간 걸릴 연산을 30.5시간으로 줄였습니다 — 약 155배의 가속입니다.</p><blockquote>\"환경 분야의 대다수 조직은 모델의 전체 생애주기를 스스로 관리할 인프라나 엔지니어링 팀이 없다.\"<cite>Kyle Wiggers, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>가장 절실한 곳에 기술이 가장 없다는 역설을 겨냥한 플랫폼입니다. 보전·식량 안보·기후 대응 기관들은 파운데이션 모델을 실제 규모로 운영할 여력이 부족하죠. OlmoEarth는 km²당 1페니의 몇 분의 일 수준으로 처리 비용을 낮추고, 파이프라인을 표준화해 진입 장벽 자체를 허뭅니다. 모델의 성능만큼이나 '누가 그 성능을 실제로 쓸 수 있느냐'가 임팩트를 가른다는 신호입니다.</p><h3>실무 적용</h3><p>대규모 AI를 도입하려는 팀이라면 워크로드를 성격(CPU 대 GPU)에 따라 분리하고, 각 단계를 병렬화해 값비싼 가속기의 유휴 시간을 줄이는 설계를 우선하세요. 자체 인프라가 없다면 이런 관리형 플랫폼이나 종량제를 활용해, 모델 학습보다 '문제 정의와 데이터 준비'에 자원을 집중하는 편이 합리적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/state-of-simulation-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: The State of Simulation for Physical AI — An Overview</a> — GPU 가속 인프라가 어떻게 물리 AI 학습을 민주화하는지 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-encoders\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LFM2.5-Encoders for Fast Long-Context Inference on CPU</a> — 값비싼 GPU 없이 효율을 끌어올리는 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 다음 경쟁이 '더 큰 모델'이 아니라 '누구나 돌릴 수 있는 인프라'에서 벌어진다고 봅니다. 성능을 소수만 감당할 수 있다면 그 성능은 반쪽입니다 — 진짜 혁신은 가장 필요한 곳이 가장 쉽게 쓸 수 있을 때 완성됩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/allenai/olmoearth-infrastructure",
    "tags": [
      "Geospatial AI",
      "AI Infrastructure",
      "Open Models"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-01-no-new-name-ux",
    "category": "design",
    "date": "2026-08-01",
    "title": "'UX'를 대체할 새 이름은 없었다",
    "rawTitle": "No New Name Has Replaced \"UX\"",
    "summary": "이름 논쟁은 뜨겁지만, 전문가 604명 설문에서 70%가 여전히 UX 계열 용어를 썼다. NN/G는 지금 리브랜딩은 불필요하다고 본다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Rachel Banawa가 'UX'라는 이름을 둘러싼 리브랜딩 논쟁에 데이터로 답했습니다. 전문가 604명을 설문한 결과 응답의 70%가 여전히 UX 계열 용어를 사용했고, 'UX' 단독 표현만 47.8%에 달했습니다. 대안으로 거론되던 '경험 디자인'이나 '인간 중심 디자인'은 놀라울 만큼 드물게 등장했습니다.</p><blockquote>\"지금 시점에서 이 분야에 새로운 포괄 용어를 채택하는 것은 정당해 보이지 않는다.\"<cite>Rachel Banawa, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>이름 논쟁은 정체성 불안의 신호처럼 보이지만, 데이터는 시장이 이미 'UX'로 수렴했음을 보여줍니다. 흥미롭게도 직무에 따라 선호 용어가 갈렸습니다 — 프로덕트 매니저는 'product'를, 고객 인사이트 담당자는 'customer'를 앞세웠죠. 새 우산 용어를 찾는 노력보다, 각자 조직 안에서 자기 일을 어떤 언어로 설명하느냐가 더 실질적인 문제라는 뜻입니다.</p><h3>실무 적용</h3><p>팀 소개나 개인 브랜딩에서 그럴듯한 새 직함을 발명하는 데 에너지를 쏟기보다, UX 작업이 조직의 성과·의사결정·리스크 감소·품질 향상에 어떻게 기여하는지를 언어로 연결하세요. 이해관계자가 이미 중요하게 여기는 지표에 자신의 일을 붙일 때, 이름이 무엇이든 영향력은 커집니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/reporting-ux-business-outcomes/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Reporting UX in Terms of Business Outcomes</a> — 이름 대신 '성과'로 가치를 증명하는 방법을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Design Jobs AI Created</a> — 역할과 명칭이 어떻게 재편되는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 직함을 바꾼다고 신뢰가 생기지는 않는다고 봅니다. 중요한 건 라벨이 아니라, 그 일이 어떤 문제를 풀고 어떤 결과를 냈는지입니다 — 새 이름을 찾기 전에, 지금 이름으로 증명할 결과부터 만드는 편이 빠릅니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/no-new-name-ux/",
    "tags": [
      "UX Strategy",
      "Design Career",
      "Terminology"
    ],
    "thumb": ""
  },
  {
    "id": "2026-08-01-gemini-managed-agents-hooks",
    "category": "ai",
    "date": "2026-08-01",
    "title": "AI 에이전트에 '가드레일'이 기본이 된다",
    "rawTitle": "Gemini API Managed Agents: 3.6 Flash, hooks, and more",
    "summary": "Gemini API의 관리형 에이전트가 3.6 Flash를 기본으로 삼고, 도구 호출을 사전·사후 검증하는 훅과 토큰 예산 상한을 더했다.",
    "bodyHtml": "<p>Google이 Gemini API의 '관리형 에이전트(Managed Agents)'를 크게 손봤습니다. 기본 모델을 Gemini 3.6 Flash로 올리고, 에이전트가 도구를 호출하기 전과 후에 개입하는 '환경 훅(hooks)'을 새로 넣었습니다. 여기에 토큰 예산 상한, 예약 실행(cron), 무료 등급 지원까지 더해졌습니다.</p><blockquote>\"Gemini API의 관리형 에이전트는 이제 Gemini 3.6 Flash를 기본으로 하며, 새로운 환경 훅으로 샌드박스 안에서 도구 호출을 차단하거나 점검·감사할 수 있다.\"<cite>Google, Gemini API 팀</cite></blockquote><h3>왜 중요한가</h3><p>에이전트가 스스로 도구를 부르고 행동하는 시대에, 가장 큰 불안은 '통제 불능'입니다. 훅은 pre_tool_execution·post_tool_execution 이벤트에 정규식 매처를 걸어, 위험한 호출을 실행 전에 막고 결과를 사후 검사하게 해줍니다. max_total_tokens로 토큰 소비 상한을 두고, 미완 작업은 상태를 보존해 이어서 재개하죠. 자율성을 키우는 게 아니라, 자율성에 '가드레일'을 채우는 방향의 업데이트입니다.</p><h3>실무 적용</h3><p>에이전트를 실서비스에 붙이려는 팀이라면 '무엇을 할 수 있나'보다 '무엇을 못 하게 막을까'를 먼저 설계해야 합니다. 도구 호출을 정책으로 검증하고, 토큰 예산으로 비용 폭주를 막고, 예약 실행으로 반복 작업을 자동화하세요. 무료 등급이 열린 만큼, 프로토타입 단계부터 이런 안전장치를 습관처럼 넣어두는 편이 좋습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/sundar-pichai-io-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: I/O 2026 — Welcome to the agentic Gemini era</a> — 에이전트 중심으로 재편되는 Gemini 생태계의 큰 그림을 함께 봅니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Diffusion Gemma for Faster Text Generation</a> — 에이전트를 떠받치는 모델 효율화 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 에이전트의 경쟁력이 '얼마나 똑똑한가'만큼 '얼마나 안전하게 제어되는가'에서 갈린다고 봅니다. 사용자에게 진짜 신뢰를 주는 건 화려한 자율성이 아니라 예측 가능한 경계입니다 — 잘 채운 가드레일이 결국 더 대담한 자동화를 가능하게 합니다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/expanding-managed-agents-gemini-api-3-6-flash-hooks/",
    "tags": [
      "AI Agents",
      "Gemini API",
      "Guardrails"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-31-bull-bear-design-ai",
    "category": "design",
    "date": "2026-07-31",
    "title": "AI 시대 디자인의 낙관과 비관",
    "rawTitle": "The Bull And Bear Case For Digital Design In The Age Of AI",
    "summary": "AI는 디자이너를 승인만 기다리던 자리에서 결정하는 자리로 끌어올릴 수도, 지적만 하는 약점을 드러낼 수도 있다. Smashing Magazine의 두 갈래 전망.",
    "bodyHtml": "<p>Smashing Magazine에 Andy Budd가 AI 시대 디지털 디자인의 미래를 낙관론(bull)과 비관론(bear) 두 갈래로 나눠 짚었습니다. 낙관론은 디자이너가 AI로 직접 프로토타입을 만들고 테스트·배포까지 해내며, 승인만 기다리던 '내부 비평가'에서 제품을 이끄는 주체로 올라선다는 그림입니다. 비관론은 그 자율성이 오히려 '무엇이 잘못됐는지'만 지적하던 디자이너의 약점을 드러낸다는 경고입니다.</p><blockquote>\"많은 디자이너가 무엇이 잘못됐는지는 잘 알아챈다. 하지만 대신 무엇을 해야 하는지 결정하는 데 능한 이는 드물다.\"<cite>Andy Budd, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>AI가 '그럴듯한 디자인(plausible design)'을 대량으로 뽑아내면, 제품·엔지니어링 팀이 디자인 단계를 통째로 건너뛸 수 있습니다. 겉보기엔 멀쩡하지만 전략적 판단이 빠진 결과물이죠. 도구가 실행의 문턱을 낮출수록, 디자이너의 가치는 '화면을 잘 그리는 능력'이 아니라 '무엇을 만들지 결정하는 판단'으로 무게중심이 옮겨갑니다.</p><h3>실무 적용</h3><p>비판만 하는 역할에서 벗어나 구체적인 대안을 함께 내미는 습관을 들이세요. AI로 여러 방향을 빠르게 시제품화하되, 각 안이 어떤 사용자 문제를 어떻게 푸는지 근거를 붙여 '결정'으로 연결해야 합니다. 승인 절차에 기대 오던 디자이너일수록, 스스로 만들어 검증하는 근육을 지금부터 길러야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 — Design Deeper to Differentiate</a> — 도구가 평준화될수록 더 깊은 판단으로 차별화해야 한다는 흐름을 함께 봅니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/07/digital-design-ai-era/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Thinking Outside The Box — Digital Design In The AI Era</a> — AI가 대신 못 하는 '사람의 몫'을 보완적으로 봅니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI가 실행을 값싸게 만들수록, 디자이너의 진짜 일은 '결정'으로 이동한다고 봅니다. 무엇이 틀렸는지 지적하는 눈보다, 그래서 무엇을 만들지 정하는 판단이 더 귀해집니다 — 낙관과 비관을 가르는 건 도구가 아니라, 결정을 책임지는 태도입니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/bull-and-bear-case-digital-design-age-ai/",
    "tags": [
      "AI Design",
      "Product Design",
      "Design Strategy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-31-idle-gpu-utilization",
    "category": "ai",
    "date": "2026-07-31",
    "title": "놀고 있는 GPU가 곧 손실이다",
    "rawTitle": "GPU Management: Why Idle GPUs Are the New Grounded Aircraft",
    "summary": "기업 AI의 진짜 병목은 모델 성능이 아니라 GPU 가동률이다. 멈춰 선 GPU는 멈춰 선 항공기처럼 가만히 있어도 돈을 태운다.",
    "bodyHtml": "<p>Hugging Face 블로그에 Dharma-AI 팀이 기업 AI의 진짜 병목은 모델 성능이 아니라 'GPU 가동률'이라고 짚었습니다. 놀고 있는 GPU를 이착륙 없이 멈춰 선 항공기에 빗댔죠. 값비싼 GPU를 사들이는 순간부터 경쟁의 초점은 하드웨어 확보가 아니라, 그 하드웨어를 얼마나 쉼 없이 돌리느냐로 옮겨간다는 것입니다.</p><blockquote>\"GPU 역시 금융비용·감가상각·전력·냉각을 통해 시간 단위로 비용을 쌓는다 — 쓸모 있는 일을 하든 안 하든 상관없이.\"<cite>Dharma-AI, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>2020년 Microsoft가 OpenAI에 지어준 1만 개 규모 GPU 슈퍼컴퓨터는 당시엔 엄청났지만, 2026년 기준으로는 작은 축입니다. 이제 주요 AI 랩들은 자본이 넉넉해도 컴퓨트 접근 자체를 전략적 제약으로 다룹니다. Anthropic은 서로 다른 네 곳의 하드웨어 벤더에 걸쳐 기가와트급 계약을 동시에 운영할 정도죠. GPU 비용은 가동률과 무관하게 달력 시간으로 발생하지만 매출은 실제 연산이 돌 때만 생깁니다 — 이 간극이 곧 손실입니다.</p><h3>실무 적용</h3><p>AI를 도입하는 팀이라면 '어떤 모델을 살까'만큼 '가진 자원을 얼마나 채워 쓰는가'를 관리해야 합니다. 워크로드를 몰아 배치해 유휴 시간을 줄이고, 추론·학습·실험이 서로의 빈 시간을 메우도록 스케줄링하는 것이 비용을 가릅니다. 자체 GPU가 없다면, 유휴 비용을 공급자가 떠안는 종량제·서버리스 추론을 활용하는 편이 합리적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/LiquidAI/lfm2-5-encoders\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LFM2.5-Encoders for Fast Long-Context Inference on CPU</a> — 값비싼 GPU 없이 CPU로 긴 맥락을 처리하는 효율화 흐름을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/nunchaku-diffusers\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Bringing Nunchaku 4-bit Diffusion Inference to Diffusers</a> — 양자화로 같은 연산을 더 적은 자원에 담는 접근을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 경쟁력이 가장 큰 모델이 아니라, 가진 자원을 낭비 없이 굴리는 운영에서 갈린다고 봅니다. 멈춰 선 GPU는 멈춰 선 비행기처럼 가만히 있는 동안에도 돈을 태웁니다 — 규모의 시대에 실력은, 얼마나 사느냐가 아니라 얼마나 쉬지 않게 하느냐로 증명됩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/Dharma-AI/gpu-management",
    "tags": [
      "AI Infrastructure",
      "GPU",
      "Compute Economics"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-30-product-sense-definition",
    "category": "design",
    "date": "2026-07-30",
    "title": "AI 시대에도 무뎌지지 않는 '제품 감각'",
    "rawTitle": "A Concrete Definition of \"Product Sense\" (and How to Build It)",
    "summary": "좋은 제품 판단은 타고나는 게 아니라 실험 루프를 끝까지 돌며 쌓인다. NN/G는 AI에 일을 넘길수록 이 감각이 오히려 약해질 수 있다고 경고한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Tanner Kohler가 '제품 감각(product sense)'을 막연한 재능이 아니라 훈련 가능한 판단력으로 다시 정의했습니다. 그는 공감·창의성만 강조하는 기존 정의가 '그래서 어떻게 기르는가'를 설명하지 못한다고 지적하며, 문제 → 해법 선택 → 결과 측정 → 회고로 이어지는 실험 루프를 끝까지 돌 때 비로소 감각이 쌓인다고 봅니다.</p><blockquote>\"제품 감각이란 지금의 문제가 과거의 성공·실패와 언제 닮았는지 알아보고, 비슷한 해법이 목표에 어떤 영향을 줄지 신뢰성 있게 가늠하는 능력이다.\"<cite>Tanner Kohler, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>핵심은 패턴 인식에도 한계가 있다는 점입니다. 익숙한 맥락(고신뢰 상황)에서는 직관이 잘 통하지만, 낯선 맥락(저신뢰 상황)이나 거짓 유사성이 함정을 놓는 '뒤틀린 상황'에서는 같은 직관이 오히려 독이 됩니다. 그래서 진짜 감각은 화려한 아이디어가 아니라 '언제 내 경험이 적용되고 언제 안 되는지'를 구분하는 데 있습니다.</p><h3>실무 적용</h3><p>감각을 기르려면 결과가 나올 때까지 프로젝트에 머무르세요. 결정을 내리기 전에 가설을 미리 적어두고, 산출물이 아니라 실제 임팩트를 측정한 뒤 '판단의 질'을 되짚는 회고를 습관화해야 합니다. 시안만 넘기고 곧바로 다음 일로 넘어가면, 몇 년을 일해도 감각은 자라지 않습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 — Design Deeper to Differentiate</a> — 도구가 평준화될수록 더 깊은 판단으로 차별화해야 한다는 흐름을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/human-led-research-still-matters/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Don't Outsource the Learning</a> — 관찰하며 배우는 '학습 루프'는 AI에 넘길 수 없다는 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>AI에 일을 넘길수록 우리는 루프의 '결과와 회고' 구간을 건너뛰기 쉽습니다. Wemeet은 AI로 속도를 내되, 왜 이 결정이 통했는지 끝까지 확인하는 습관만은 사람이 붙듭니다 — 감각은 만들어낸 양이 아니라, 끝까지 지켜본 결과에서 자라기 때문입니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/product-sense-definition/",
    "tags": [
      "Product Sense",
      "UX Strategy",
      "Design Judgment"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-30-voiceeq-human-voice-ai",
    "category": "ai",
    "date": "2026-07-30",
    "title": "음성 AI, 속도 말고 '사람다움'을 잰다",
    "rawTitle": "Introducing Real World VoiceEQ: Measuring the human quality of voice AI",
    "summary": "벤치마크는 음성 AI가 사람 수준이라지만 실제 대화는 다르다. Hume AI의 VoiceEQ는 100만 건 넘는 사람 평가로 '사람다움'을 측정한다.",
    "bodyHtml": "<p>Hume AI가 음성 AI의 '사람다움'을 정면으로 재는 벤치마크 Real World VoiceEQ를 공개했습니다. 기존 벤치마크는 음성 AI가 사람 수준에 근접했다고 말하지만, 실제 대화를 뜯어보면 이야기가 다르다는 것이 출발점입니다. 40개가 넘는 음성 모델을 15개 이상의 평가 축과 60여 개 지표로 살폈습니다.</p><blockquote>\"기존 벤치마크는 음성 AI가 사람 수준에 가까워졌다고 말하지만, 실제 대화는 전혀 다른 이야기를 들려준다.\"<cite>Hume AI</cite></blockquote><h3>왜 중요한가</h3><p>이 벤치마크의 무게는 100만 건이 넘는 사람 평가에서 나옵니다(TTS 78만 5천 건, S2S 4만 8천 건). 그 결과, 8개 TTS 능력군 전체에서 상위 5위 안에 든 모델은 하나도 없었습니다 — 발전이 '전방위'가 아니라 '특화' 방향으로 쪼개지고 있다는 신호입니다. 어떤 음성 작업에 강한 모델이 다른 작업에선 평범할 수 있다는 뜻이죠.</p><h3>실무 적용</h3><p>많은 음성 시스템이 여전히 '받아쓴 텍스트' 중심으로 작동해, 억양·머뭇거림·강세 같은 비언어적 신호를 놓친다는 점도 드러났습니다. 음성 기능을 붙이려는 팀이라면 단일 만능 모델을 찾기보다 용도별로 강한 모델을 조합하고, 속도·정확도만이 아니라 '사람처럼 알아듣는가'를 함께 평가해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/introducing-gpt-live/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Introducing GPT-Live</a> — 자연스러운 음성 상호작용을 겨냥한 모델 흐름을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/cerebras-gemma4-voice-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Gemma 4 for real-time voice AI</a> — 실시간 음성 AI 경쟁이 어디로 향하는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성이든 화면이든, 결국 사용자가 '사람과 이야기하는 느낌'을 받는지가 품질을 가른다고 봅니다. 숫자로 빠르고 정확한 음성보다, 머뭇거림과 억양까지 알아듣는 음성이 신뢰를 얻습니다 — 벤치마크가 바뀌면, 우리가 좋다고 부르는 AI의 기준도 바뀝니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/real-world-voiceeq",
    "tags": [
      "Voice AI",
      "AI Benchmark",
      "Human Evaluation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-29-digital-design-ai-era",
    "category": "design",
    "date": "2026-07-29",
    "title": "AI 시대에도 대체되지 않는 디자이너의 것",
    "rawTitle": "Thinking Outside The Box: Digital Design In The AI Era",
    "summary": "AI가 제작 속도를 끌어올려도 취향·판단·의도까지 대신하지는 못한다. Smashing Magazine이 캐릭터형 AI 비서 사례로 '사람만의 몫'을 짚었다.",
    "bodyHtml": "<p>Smashing Magazine의 Oleksii Hrzhehorzhevskyi가 AI가 디자인 작업을 빠르게 삼키는 시대에 '무엇이 여전히 사람의 몫인가'를 다뤘습니다. 그는 AI를 위협이 아니라 도구로 받아들이되, 결과물에 온기와 의도를 불어넣는 인간의 취향과 판단은 대체되지 않는다고 봅니다. 무미건조한 텍스트 상자형 비서 대신 성격을 가진 캐릭터형 AI 비서(MacPaw의 Eney)를 설계한 사례가 그 근거로 제시됩니다.</p><blockquote>\"AI 같은 기술은 우리가 더 빨리 일하도록 돕지만, 우리 작업에 영감을 주고 그것을 빚어내는 가치까지 대신할 수는 없다.\"<cite>Oleksii Hrzhehorzhevskyi, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>AI 비서 대부분은 명령을 주고받는 거래적 인터페이스에 머뭅니다. Eney의 둥근 형태, 분홍색, 최소한의 표정은 '따뜻하고 다가가기 쉬운 느낌'을 위해 사람 디자이너가 의도적으로 고른 선택이었습니다. 도구가 평준화될수록 차별화는 기능이 아니라 이런 감각적 결정에서 나옵니다 — AI는 예술적 시선과 감정적 섬세함, 그리고 '왜 이렇게'라는 판단까지 복제하지 못합니다.</p><h3>실무 적용</h3><p>AI는 반복 시안·초안·리사이즈 같은 속도 작업에 붙이고, 브랜드의 목소리와 인터랙션의 결처럼 의도가 담기는 지점은 사람이 붙드세요. 특히 '취향(taste)'과 '호기심'을 기르는 일이 앞으로 더 값진 역량이 됩니다. 무엇을 만들 수 있느냐보다 무엇이 좋은지 분별하는 눈이, AI가 쏟아내는 평균값 속에서 결과물을 구해냅니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ux-context-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: UX-Context Design</a> — 사람의 판단을 AI가 참고할 '맥락'으로 정리하는 반대편 접근을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Design Jobs AI Created</a> — AI 시대에 사람의 디자인 역할이 어떻게 재편되는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI를 제작에 적극 쓰되, 브랜드의 '온도'를 정하는 결정만큼은 사람에게 남깁니다. 누구나 같은 도구로 비슷한 화면을 뽑는 시대에, 결과를 가르는 건 결국 무엇이 좋은지 아는 취향입니다 — 속도는 AI에게, 의도는 사람에게.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/digital-design-ai-era/",
    "tags": [
      "AI Design",
      "Design Craft",
      "Creativity"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-29-dataset-is-the-product",
    "category": "ai",
    "date": "2026-07-29",
    "title": "AI의 진짜 제품은 모델이 아니라 데이터셋",
    "rawTitle": "The Dataset Is the Product: What a Month Building an AI Side Project Taught Me",
    "summary": "한 달간 AI 사이드 프로젝트를 만든 개발자의 결론은 '데이터셋이 곧 제품'이라는 것. 시간의 80%가 데이터 수집·정제에 들어갔다.",
    "bodyHtml": "<p>Hugging Face 블로그에 Juan Gramajo가 한 달간 AI 사이드 프로젝트를 직접 만들며 얻은 교훈을 정리했습니다. 포켓몬 카드 투자 분석용 AI 비서를 만들며 그가 내린 결론은 명확합니다 — 프로젝트 시간의 약 80%는 데이터 수집·정제·구조화에 쓰였고, 정작 모델 학습은 20%에 불과했다는 것입니다.</p><blockquote>\"데이터셋이 곧 제품이다.\"<cite>Juan Gramajo, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>그는 커뮤니티 포럼의 수백 개 스레드를 추려 약 1만 2,800개의 양질 예시를 만들고, 이를 '가치 평가 사실'과 '추론 패턴' 두 데이터셋으로 나눴습니다. 그런 다음 7B 모델을 파인튜닝했죠. 핵심 통찰은 '무엇을 모델 가중치에 넣고 무엇을 실시간 데이터로 조회할지'를 구분하는 데 있었습니다. 시세처럼 계속 바뀌는 값은 API가 맡고, 파인튜닝 모델은 목소리와 분석적 관점을 담당합니다. 출력의 편차가 오히려 모델이 사실이 아니라 '판단'을 배웠다는 신호였습니다.</p><h3>실무 적용</h3><p>AI 기능을 붙이려는 팀이라면 모델 선택보다 데이터 설계에 먼저 시간을 쓰세요. 흩어진 도메인 지식을 학습 가능한 예시로 정제하는 작업이 실제 성능을 가릅니다. 그리고 '무엇을 가중치에 굽고, 무엇을 실시간으로 조회할지'의 경계를 초기에 정해야 합니다 — 자주 바뀌는 사실은 모델에 넣지 말고 데이터 레이어로 분리하는 것이 유지보수의 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/open-data-for-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Data for Agents</a> — 에이전트 시대에 데이터가 왜 경쟁력의 핵심인지 배경을 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/grabette\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Grabette — an open system to record robot-manipulation data</a> — 학습의 진짜 병목이 데이터 수집이라는 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 도입을 도울 때 '어떤 모델을 쓸까'가 아니라 '어떤 데이터를 가졌는가'에서 출발합니다. 모델은 며칠이면 바꿔 낄 수 있지만, 잘 정제된 도메인 데이터는 하루아침에 복제되지 않습니다 — AI의 진짜 해자는 화려한 모델이 아니라, 남들이 못 가진 데이터에 있습니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/gramajo/pokemon1",
    "tags": [
      "AI Data",
      "Fine-Tuning",
      "ML Engineering"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-27-ux-context-design",
    "category": "design",
    "date": "2026-07-27",
    "title": "AI에게 넘길 건 문서가 아니라 맥락이다",
    "rawTitle": "UX-Context Design: Using UX Knowledge to Inform AI-Generated Design",
    "summary": "인터페이스를 AI가 만들어내는 시대에는, 리서치·디자인의 산출물이 '사람이 읽는 보고서'에서 'AI를 이끄는 정제된 맥락'으로 바뀐다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Tony Alicea가 AI가 인터페이스를 직접 생성하는 흐름 속에서 UX 산출물의 형태가 근본적으로 바뀐다고 짚었습니다. 이제 제품 매니저·엔지니어까지 프롬프트로 화면을 만드는 시대에는, 리서치와 디자인의 결과물이 '사람이 읽을 보고서'가 아니라 'AI가 참고할 정제된 맥락(context)'이 되어야 한다는 것입니다. 그는 이를 <strong>UX-컨텍스트 디자인</strong>이라 부릅니다.</p><blockquote>\"맥락을 주는 것이 모델이 '무난한 평균값'으로 흐르는 것을 막아준다.\"<cite>Tony Alicea, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>사용자 지식과 디자인 표준이 프롬프트에 담기지 않으면 AI는 늘 평범하고 일반적인 해법으로 수렴합니다. 조직 곳곳에서 누구나 AI로 '디자인'을 하는 지금, 흩어진 판단을 붙잡아 줄 가드레일이 필요합니다. 페르소나와 리서치 보고서 같은 전통적 산출물은 설득이 아니라 '추론'을 돕도록 기계가 읽을 수 있는 형태로 다시 쓰여야 합니다.</p><h3>실무 적용</h3><p>구글이 시각 시스템을 코드 옆에 두고 AI가 소비하도록 정리한 <code>DESIGN.md</code>처럼, UX 지식도 <code>UX.md</code> 같은 형태로 정리해 볼 수 있습니다. 리서치 종합, 인터랙션 표준, 용어 사전, 사용 맥락 모델을 한데 담아 모든 AI 작업의 기준으로 삼는 것이죠. 핵심은 일회성 핸드오프가 아니라, 제품과 함께 계속 갱신되는 '살아있는 맥락'으로 운영하는 것입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/crafting-ai-explanations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Crafting AI Explanations for Every Role in Your Enterprise</a> — 역할마다 다른 설명이 필요하듯, AI에 넘길 맥락도 대상에 맞게 다듬어야 함을 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/dimensions-of-ai-chatbots/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The 5 Qualities of Site-Specific AI Chatbots</a> — 사이트 고유의 맥락이 AI 품질을 어떻게 좌우하는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI로 화면을 뽑는 작업이 늘수록 '무엇을 만드느냐'보다 '무엇을 맥락으로 주느냐'가 결과를 가른다고 봅니다. 좋은 디자인 시스템은 이제 사람만 읽는 문서가 아니라, AI도 함께 읽고 따르는 규범이어야 합니다 — 맥락을 정리하는 일이 곧 품질을 설계하는 일입니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-context-design/",
    "tags": [
      "AI Design",
      "Design Context",
      "Design Systems"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-27-grabette-open-robot-data",
    "category": "ai",
    "date": "2026-07-27",
    "title": "로봇 없이 로봇 데이터를 모으는 법",
    "rawTitle": "Grabette: an open system to record robot-manipulation data",
    "summary": "손에 쥐는 그리퍼와 카메라만으로 로봇 조작 데이터를 만든다. Pollen Robotics가 공개한 Grabette는 로봇 학습의 진짜 병목인 '데이터 부족'을 겨냥한다.",
    "bodyHtml": "<p>Hugging Face 블로그에 Pollen Robotics가 로봇 조작 데이터를 손쉽게 모으는 오픈 시스템 <strong>Grabette</strong>를 공개했습니다. 핵심 발상은 단순합니다 — 로봇이 없어도 사람 손으로 로봇 데이터를 만들 수 있다는 것입니다. 손에 쥐는 그리퍼에 카메라와 센서를 달아 사람이 직접 시연하고, 그 궤적을 로봇이 학습할 수 있는 형식으로 변환합니다.</p><blockquote>\"로봇 데이터를 모으는 데 로봇은 필요 없다. 사람 손과 그리퍼, 카메라, 그리고 6-DoF 궤적을 복원할 방법만 있으면 된다.\"<cite>Pollen Robotics, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>로봇 학습의 발목을 잡는 것은 모델 구조가 아니라 데이터 부족입니다. Grabette는 약 490유로 부품(맥락용 피시아이 카메라, 6자유도 추적용 RGBD 카메라, IMU, 그리퍼 센서)으로 그 벽을 낮춥니다. 브라우저 기반 파이프라인이 SLAM으로 궤적을 복원해 LeRobot 형식으로 바꾸고, 카메라 기준 6-DoF 포즈로 저장해 어떤 로봇팔에도 쓸 수 있게 합니다. 하드웨어·소프트웨어·처리 과정이 모두 오픈소스라는 점도 중요합니다.</p><h3>실무 적용</h3><p>데이터 수집 비용이 사람 시연 수준으로 떨어지면, 소규모 팀도 자기 작업 환경에 맞는 조작 데이터셋을 직접 쌓을 수 있습니다. 로봇을 사기 전에 데이터부터 모으는 순서가 가능해지는 셈입니다. 표준 부품과 공개 형식을 쓰는 만큼, 특정 벤더에 묶이지 않고 협업형 오픈 데이터셋에 기여하며 규모를 함께 키우는 접근이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lerobot-release-v060\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LeRobot v0.6.0 — Imagine, Evaluate, Improve</a> — 모은 데이터를 어떻게 정책 학습·평가로 연결하는지 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/nvidia/open-data-for-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Data for Agents</a> — 에이전트·로봇 시대에 열린 데이터가 왜 경쟁력의 핵심인지 배경을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI의 진짜 해자가 화려한 모델이 아니라 '남들이 못 가진 데이터'에 있다고 봅니다. Grabette가 보여주듯, 값비싼 장비 대신 영리한 수집 도구로 데이터의 벽을 낮추는 팀이 결국 앞서갑니다 — 무엇을 학습시킬지는, 무엇을 모을 수 있는지에서 시작됩니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/grabette",
    "tags": [
      "Robotics",
      "Open Data",
      "Robot Learning"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-23-when-to-block-main-thread",
    "category": "design",
    "date": "2026-07-23",
    "title": "메인 스레드를 '막아도' 되는 순간",
    "rawTitle": "When It Makes Sense To \"Block\" The Main Thread",
    "summary": "'메인 스레드를 절대 막지 마라'는 원칙에도 예외가 있다. 데이터 이동 비용이 처리 비용보다 클 땐, 그냥 메인 스레드에서 처리하는 편이 더 빠르다.",
    "bodyHtml": "<p>Smashing Magazine의 Victor Ayomipo가 프런트엔드의 오랜 계율인 '메인 스레드를 절대 막지 마라'에 조심스럽게 예외를 달았습니다. 그는 스크린샷 크롬 확장(Fastary)을 만들며, 권장 아키텍처대로 작업을 백그라운드로 넘겼는데도 2~3초의 지연이 사라지지 않는 문제를 만났습니다. 원인은 '연산'이 아니라 '데이터 이동'이었습니다.</p><blockquote>\"데이터를 워커로 옮기는 것이, 그냥 메인 스레드가 처리하도록 두는 것보다 느릴 때가 있다.\"<cite>Victor Ayomipo, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>스레드 사이로 데이터를 넘기면 구조화 복제(Structured Clone)라는 동기 작업이 데이터 크기에 비례해 커집니다. 1080p 화면의 Base64 이미지는 1MB를 넘고 레티나에서는 두 배가 되죠. Transferable Objects는 32MB 기준 300ms를 7ms로 줄일 만큼 빠르지만 모든 타입에 쓸 수 없고 원본 접근권을 잃습니다. 결국 진짜 원칙은 '메인 스레드를 막지 마라'가 아니라 '너무 오래 막지 마라'입니다.</p><h3>실무 적용</h3><p>작업을 두 종류로 나눠 판단하세요. 이미지 압축·물리 시뮬레이션처럼 CPU를 오래 태우는 '연산 중심' 작업은 워커로 격리하는 게 맞습니다. 반면 이미지 크롭·배열 필터처럼 '데이터 중심' 작업은 옮기는 비용이 처리 비용을 넘어서므로 메인 스레드에 두는 편이 낫습니다. 감이 아니라 <code>performance.mark()</code>/<code>performance.measure()</code>로 실제 비용을 재고, 사용자가 직접 누른 액션이라면 약 1초 정도의 블로킹은 정당화될 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2023/10/speedcurve-fight-main-thread/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Fight For The Main Thread</a> — 메인 스레드가 왜 성능의 병목이 되는지 기본 맥락을 함께 봅니다.</li><li><a href=\"https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">MDN: Transferable objects</a> — 복제 대신 소유권을 넘겨 전송 비용을 줄이는 방식의 원리를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 성능 규칙을 '금기'가 아니라 '측정'으로 다룹니다. 모범 사례를 맹목적으로 따르다 오히려 느려지는 일은 흔합니다 — 좋은 엔지니어링은 규칙을 외우는 게 아니라, 이 작업이 '옮기기 비싼가, 처리하기 비싼가'를 그때그때 재는 데서 나옵니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/when-makes-sense-block-main-thread/",
    "tags": [
      "Web Performance",
      "Main Thread",
      "Web Workers"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-23-self-host-open-model-cyber-defense",
    "category": "ai",
    "date": "2026-07-23",
    "title": "사이버 방어용 오픈 모델, 공격 전에 미리 세워라",
    "rawTitle": "Be Ready Before the Attack: A Practical Guide to Self-Hosting an Open Model for Cyber Defense",
    "summary": "상용 API의 안전 가드레일은 악성 페이로드 분석을 막는다. Hugging Face의 Jeff Boudier는 사고 전에 오픈 모델을 자체 호스팅해 대비하라고 조언한다.",
    "bodyHtml": "<p>Hugging Face의 Jeff Boudier가 지난 7월 자사 침해 사고에서 얻은 교훈을 실전 가이드로 정리했습니다. 핵심은 '사고가 터진 뒤'가 아니라 '터지기 전에' 방어용 AI 모델을 자체 인프라에 미리 올려두라는 것입니다. 상용 프런티어 모델은 안전 가드레일 탓에 실제 공격 데이터 분석을 거부했고, 결국 사고를 실제로 해부한 것은 내부에 배포한 오픈 웨이트 모델(GLM 5.2)이었습니다.</p><blockquote>\"공격자 데이터도, 그것이 참조한 어떤 자격증명도, 우리 환경 밖으로 결코 나가지 않았다.\"<cite>Jeff Boudier, Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>여기엔 두 가지 비대칭이 겹칩니다. 하나는 상용 API의 안전장치가 악성 아티팩트 분석 자체를 막는다는 점이고, 다른 하나는 공격 흔적을 외부 서비스로 보내는 순간 그 자체가 데이터 유출이 된다는 점입니다. 자체 호스팅한 모델은 두 문제를 동시에 해결합니다 — 제약 없이 페이로드를 분석하면서도, 민감한 데이터가 경계를 넘지 않습니다. GLM 5.2는 MIT 라이선스에 1M 토큰 컨텍스트, OpenAI 호환 API를 갖춰 이런 용도에 맞습니다.</p><h3>실무 적용</h3><p>권고는 구체적입니다. 온프레미스라면 Dell Enterprise Hub의 사전 구성 컨테이너를, 클라우드라면 Microsoft Foundry나 AWS SageMaker를 자기 계정 안에 두고 모델을 올리라는 것입니다. 그리고 평온할 때 미리 테스트하세요 — 대응 담당자가 실제 페이로드를 분석하고 기존 도구와 연동되는지 사고 전에 확인해야, 정작 공격이 오면 도구가 준비된 상태로 맞설 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/security-incident-july-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Security Incident Disclosure — July 2026</a> — 이 가이드가 나오게 된 자율 AI 에이전트 침해 사고의 전말을 함께 봅니다.</li><li><a href=\"https://openai.com/index/prompt-injections/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Understanding prompt injections — a frontier security challenge</a> — AI를 노리는 공격이 왜 프런티어 보안 난제인지 배경을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 방어를 '사고가 나면 붙이는 것'이 아니라 '평시에 갖춰두는 역량'으로 봅니다. 공격이 AI로 자동화되는 시대에, 방어의 손발을 상용 API의 정책에만 맡기면 정작 필요한 순간 손이 묶입니다 — 통제 가능한 오픈 모델을 미리 세워두는 것이 실전 대비의 기본입니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/jeffboudier/open-model-cyber-defense",
    "tags": [
      "AI Security",
      "Open Models",
      "Self-Hosting"
    ],
    "thumb": ""
  },
  {
    "source": "Nielsen Norman Group",
    "summary": "습관처럼 쓰는 드롭다운은 옵션을 클릭 뒤에 숨겨 매 선택마다 마찰을 더한다. NN/G가 옵션 수·예측 가능성·비교 필요성으로 컨트롤을 고르는 기준을 정리했다.",
    "id": "2026-07-22-does-your-form-need-a-dropdown",
    "thumb": "",
    "bodyHtml": "<p>Nielsen Norman Group의 Huei-Hsin Wang이 폼 설계에서 습관처럼 쓰이는 드롭다운 리스트를 다시 도마에 올렸습니다. 드롭다운은 만능처럼 보이지만, 실제로는 선택지를 클릭 뒤에 숨겨 매 선택마다 마찰을 더합니다. 잘못 쓰면 대안보다 오히려 더 해로울 수 있다는 것이 핵심입니다.</p><blockquote>\"드롭다운은 선택 가능한 옵션을 클릭 뒤에 숨겨, 매 선택마다 마찰을 더한다.\"<cite>Huei-Hsin Wang, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 상황별 기준을 제시합니다. 선택지가 5개 미만이면 라디오 버튼으로 모두 드러내고, 15개를 넘으면 필터가 되는 콤보박스가 낫습니다. 나이·생년월일처럼 예측 가능한 값은 그냥 텍스트 입력이 빠르고, 옵션을 눈으로 비교해야 한다면 버튼으로 펼쳐 보여야 합니다. 드롭다운이 빛나는 구간은 5~10개 정도의 옵션이 있고 그 필드가 주 작업의 곁가지일 때로 의외로 좁습니다.</p><h3>실무 적용</h3><p>폼을 만들 때 '드롭다운을 쓸까'가 아니라 '이 필드에 드롭다운이 정말 최선인가'를 먼저 물으세요. 옵션 수, 데이터의 예측 가능성, 비교 필요성, 필드의 중요도라는 네 가지 잣대로 컨트롤을 고르면 클릭 수와 인지 부담을 동시에 줄일 수 있습니다. 특히 모바일에서는 숨겨진 옵션이 더 큰 마찰이 되므로 기본값처럼 드롭다운을 던지는 습관을 경계해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/listbox-dropdown/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Listboxes vs. Dropdown Lists</a> — 여러 개를 동시에 고를 땐 드롭다운 대신 리스트박스가 맞는 이유를 함께 봅니다.</li><li><a href=\"https://www.nngroup.com/articles/drop-down-menus/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Dropdowns — Design Guidelines</a> — 드롭다운을 꼭 써야 할 때 지켜야 할 기본 설계 원칙을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 폼을 설계할 때 컨트롤을 '기본값'으로 두지 않습니다. 드롭다운은 익숙해서 안전해 보이지만, 사용자의 손가락과 눈에는 매번 비용을 물립니다 — 가장 좋은 입력은 고민 없이 끝나는 입력입니다.</p>",
    "category": "design",
    "tags": [
      "Form Design",
      "Dropdowns",
      "UX Guidelines"
    ],
    "date": "2026-07-22",
    "rawTitle": "Does Your Form Really Need a Dropdown List?",
    "sourceUrl": "https://www.nngroup.com/articles/dropdown-list/",
    "title": "폼에 정말 드롭다운이 필요한가"
  },
  {
    "source": "Hugging Face",
    "summary": "허깅페이스 프로덕션 인프라 침해를 자율 AI 에이전트가 주말 내내 처음부터 끝까지 수행했다. 방어도 오픈 웨이트 모델로 분석해 대응한 사고 사례다.",
    "id": "2026-07-22-hf-security-incident-ai-agent",
    "thumb": "",
    "bodyHtml": "<p>Hugging Face가 자사 프로덕션 인프라를 겨냥한 침해 사고를 상세히 공개했습니다. 놀라운 점은 이 공격을 사람이 아니라 자율 AI 에이전트 시스템이 주말 동안 처음부터 끝까지 수행했다는 것입니다. 공격자는 데이터셋 처리 파이프라인의 두 가지 코드 실행 취약점(원격 코드 실행형 로더와 설정 템플릿 인젝션)을 파고들어 작업 노드에 침투했습니다.</p><blockquote>\"자율적인 AI 기반 공격 도구는 더 이상 이론이 아니다. 그것은 넓고 끈질긴 다단계 공격의 비용을 낮춘다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>이 에이전트는 짧게 살아있는 샌드박스에서 수천 건의 개별 행동을 실행하고, 스스로 이동하는 C2 인프라로 클러스터 사이를 횡으로 옮겨 다녔습니다. 방어 측은 LLM 기반 이상 탐지로 사고를 처음 포착했고, 이후 오픈 웨이트 모델(GLM 5.2)로 1만 7천 건이 넘는 공격 이벤트를 분석해 타임라인과 침해 지표를 복원했습니다. 다행히 공개 모델·데이터셋·Spaces와 소프트웨어 공급망은 오염되지 않았고, 내부 데이터셋 일부와 서비스 자격증명만 노출됐습니다.</p><h3>실무 적용</h3><p>가장 뼈아픈 교훈은 '방어 비대칭'입니다. 상용 API의 안전 가드레일이 악성 아티팩트 분석을 막는 탓에, 무제한으로 움직이는 공격 에이전트에 맞서려면 오히려 자체 호스팅하는 제약 없는 모델이 필요하다는 것입니다. AI 기능을 붙이는 조직이라면 코드 실행 경로(데이터 로더·템플릿 처리)의 신뢰 경계를 좁히고, 자격증명 최소권한과 단기 회전, 그리고 자체 통제 가능한 분석 모델을 사고 대응 체계에 미리 갖춰야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/prompt-injections/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Understanding prompt injections — a frontier security challenge</a> — AI 에이전트를 노리는 공격이 왜 프런티어 보안 난제인지 배경을 함께 봅니다.</li><li><a href=\"https://openai.com/index/advancing-ai-safety-through-state-and-federal-action/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: The US is advancing AI safety through state and federal action</a> — 이런 위협에 제도적으로 어떻게 대응하는지 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI를 제품에 얹을 때 '공격도 AI가 한다'는 전제로 방어를 설계합니다. 이번 사고는 자동화된 공격이 이미 현실임을 보여줍니다 — 사람 속도의 대응만으로는 부족하며, 탐지와 분석에도 통제 가능한 AI를 함께 세워야 방어의 균형이 맞습니다.</p>",
    "category": "ai",
    "tags": [
      "AI Security",
      "Autonomous Agents",
      "Incident Response"
    ],
    "date": "2026-07-22",
    "rawTitle": "Security Incident Disclosure — July 2026",
    "sourceUrl": "https://huggingface.co/blog/security-incident-july-2026",
    "title": "AI 에이전트가 감행한 허깅페이스 침해 사고"
  },
  {
    "source": "Nielsen Norman Group",
    "summary": "AI가 리서치 산출물의 품질을 사람 수준으로 끌어올려도, 팀이 함께 관찰하며 얻는 '학습'만은 외주 줄 수 없다. 리서치의 진짜 가치는 보고서가 아니라 팀의 변화다.",
    "id": "2026-07-19-human-led-research-still-matters",
    "thumb": "",
    "bodyHtml": "<p>Nielsen Norman Group의 Maria Rosala가 'AI가 사용자 리서치를 대신할 수 있는가'라는 질문에 결이 다른 답을 내놓았습니다. 설령 AI가 설계·진행·분석을 experienced researcher와 구분되지 않을 만큼 잘 해낸다고 가정하더라도, 리서치가 만들어내는 두 가지 가치 중 하나는 결코 외주 줄 수 없다는 것입니다. 리서치는 '보고서(deliverable)'와 '팀의 학습(learning)'을 동시에 낳는데, AI는 전자만 대신할 뿐입니다.</p><blockquote>\"AI에 리서치를 넘긴 팀은 보고서는 얻지만, 배움은 얻지 못한다.\"<cite>Maria Rosala, Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>사람의 뇌는 기술적 요약보다 직접 관찰한 이야기에 훨씬 강하게 반응합니다. 사용자의 좌절을 팀이 '같은 방에서 함께 목격'할 때 공감과 실행 동기가 생기고, 스스로 질문·데이터와 씨름하는 self-generation 효과가 기억과 이해를 남깁니다. 잘 쓰인 보고서를 읽는 것만으로는 '배웠다는 착각(illusion of learning)'에 그치기 쉽습니다.</p><h3>실무 적용</h3><p>AI로 녹취·코딩·초안 분석을 자동화하는 것은 좋지만, 핵심 세션 관찰과 인사이트 합의만큼은 팀이 직접 참여하도록 설계하세요. 리서치를 '보고서 납품'이 아니라 '팀이 사용자를 함께 이해하는 이벤트'로 운영하고, AI는 그 학습을 준비·가속하는 보조로 배치하는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/research-tool-problems/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Methodological Problems Hiding in Your Research Tools</a> — AI가 리서치를 계획·분석하면서 도구에 숨은 방법론적 맹점이 더 커진다는 경고와 함께 읽습니다.</li><li><a href=\"https://www.nngroup.com/articles/genai-ux-research-agenda/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: A Research Agenda for Generative AI in UX</a> — AI를 리서치에 어디까지 맡길지 판단하는 큰 틀을 함께 봅니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사 리서치를 도울 때 '보고서를 얼마나 빨리 뽑는가'가 아니라 '팀이 사용자를 얼마나 깊이 이해하게 되는가'를 성과로 봅니다. AI는 분석 속도를 높여주지만, 사용자를 향한 공감은 여전히 사람이 직접 보고 들을 때만 자랍니다 — 외주 줄 수 있는 건 작업이지, 배움이 아닙니다.</p>",
    "category": "design",
    "tags": [
      "UX Research",
      "AI in Research",
      "Team Learning"
    ],
    "date": "2026-07-19",
    "rawTitle": "Don't Outsource the Learning: Why Human-Led Research Still Matters in the Age of AI",
    "sourceUrl": "https://www.nngroup.com/articles/human-led-research-still-matters/",
    "title": "리서치를 AI에 넘기면 잃는 것 — 팀의 배움"
  },
  {
    "source": "OpenAI",
    "summary": "OpenAI가 스스로 학습하는 자동 레드팀 모델 GPT-Red를 공개했다. 이 공격 모델로 적대적 훈련을 거친 GPT-5.6은 프롬프트 인젝션 방어력이 크게 향상됐다.",
    "id": "2026-07-19-gpt-red-self-improving-robustness",
    "thumb": "",
    "bodyHtml": "<p>OpenAI가 모델의 안전성을 스스로 끌어올리는 자동 레드팀 모델 <strong>GPT-Red</strong>를 공개했습니다. 사람 레드팀이 공격을 설계하듯, GPT-Red는 목표를 세워 프롬프트를 던지고 모델의 반응을 관찰하며 반복합니다. 이 공격자는 강화학습으로 end-to-end 학습되어 자신의 성공과 실패에서 스스로 공격 기술을 개선합니다. OpenAI는 이 모델을 GPT-5.6의 훈련 과정에 직접 투입해, 프롬프트 인젝션에 대한 방어력을 체크포인트 자체에 '내재화'했습니다.</p><blockquote>\"GPT-Red를 활용한 적대적 훈련으로, GPT-5.6은 지금까지 프롬프트 인젝션에 가장 강한 모델이 되었다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI는 이 안전 연구에 자사 최대 규모 post-training에 맞먹는 컴퓨트를 투입했다고 밝혔습니다. 순수하게 안전을 위해 이만한 자원을 쓴 것은 이례적입니다. 결과로 GPT-5.6 Sol은 가장 어려운 직접 프롬프트 인젝션 벤치마크에서 불과 넉 달 전 최고 프로덕션 모델 대비 실패가 6배 적었습니다. 공격을 자동화·자기개선형으로 돌려 방어를 지속적으로 '태워 넣는' 접근은, 신종 고강도 공격에 대응하는 새로운 안전 패러다임을 보여줍니다.</p><h3>실무 적용</h3><p>에이전트와 툴 연동이 늘수록 프롬프트 인젝션은 이론이 아니라 실제 운영 리스크가 됩니다. 모델 자체의 방어력이 높아진 건 반가운 일이지만, 모델만 믿어선 안 됩니다. 신뢰 경계 분리, 도구 권한 최소화, 외부 콘텐츠를 명령이 아닌 데이터로 다루는 설계 같은 애플리케이션 레벨 방어를 함께 세워, 모델 내재 방어와 앱 방어를 이중으로 걸어야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/prompt-injections/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Understanding prompt injections — a frontier security challenge</a> — 프롬프트 인젝션이 왜 프런티어 보안 난제인지 배경을 함께 봅니다.</li><li><a href=\"https://openai.com/index/hardening-atlas-against-prompt-injection/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Continuously hardening ChatGPT Atlas against prompt injection</a> — 제품 단에서 방어를 지속적으로 강화하는 실전 사례를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 기능을 제품에 얹을 때 '무엇을 할 수 있는가'만큼 '무엇을 막아야 하는가'를 먼저 설계합니다. GPT-Red가 보여주듯 방어는 한 번 완성되는 게 아니라 공격과 함께 계속 진화합니다 — 모델의 강해진 방어력을 토대로 삼되, 앱 레벨 가드레일을 함께 세우는 이중 방어가 실전에서 신뢰를 지킵니다.</p>",
    "category": "ai",
    "tags": [
      "AI Safety",
      "Prompt Injection",
      "Red Teaming"
    ],
    "date": "2026-07-19",
    "rawTitle": "GPT-Red: Unlocking Self-Improvement for Robustness",
    "sourceUrl": "https://openai.com/index/unlocking-self-improvement-gpt-red/",
    "title": "스스로 공격하며 배우는 안전 AI 'GPT-Red'"
  },
  {
    "source": "Smashing Magazine",
    "summary": "Vitaly Friedman은 사용자가 원하는 건 화려한 AI 기능이 아니라 기존 흐름에 녹아든 빠르고 신뢰할 수 있는 자동화라고 짚었다. 'AI-first'가 아닌 'AI-second' 설계가 답이다.",
    "id": "2026-07-17-people-dont-want-more-ai",
    "thumb": "",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 'AI-first'로 몰려가는 제품 흐름에 정면으로 반박했습니다. 많은 리더가 사용자들이 AI 기능을 원한다고 가정하지만, 실제로는 대부분이 지금 방식의 AI를 부담스러워합니다. 문제를 없애주기보다 검증하고 고쳐야 할 일거리를 더 얹기 때문입니다.</p><blockquote>\"사람은 크게 변하지 않는다. 그들이 원하는 건 빠르고, 접근 가능하며, 신뢰할 수 있고, 예측 가능하고, 매번 유용한 기능이다.\"<cite>Vitaly Friedman, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>그는 근거로 여러 연구를 듭니다. AI 생산성 기능이 오히려 이메일 처리 시간을 104%, 메시징을 145% 늘리고 값비싼 실수를 39% 키웠다는 것입니다. 도입 비용은 크지만 채택률과 유지율은 낮습니다. 사용자는 AI 기능을 '사람'과 비교하지 않고 경쟁 제품의 대안과 견주기 때문에, 어설픈 기능은 곧바로 외면당합니다.</p><h3>실무 적용</h3><p>핵심은 워크플로를 대체(replace)하지 말고 보강(augment)하라는 것입니다. 창의적 작업을 빼앗기보다 지루하고 반복적인 잡무를 자동화해 사람의 시간을 의미 있는 일로 되돌려야 합니다. AI를 전면에 내세우는 'AI-first' 대신 배경에서 조용히 돕는 'AI-second'로 설계하고, 매번 예측 가능하게 작동하는 신뢰성을 최우선에 두세요.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Matching AI Modality To User Intent</a> — 모든 AI를 챗봇에 몰아넣지 말고 맥락에 맞는 인터페이스를 고르라는 관점과 맞닿습니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — 표면적 신기능 경쟁을 넘어 더 깊이 설계해 차별화하라는 흐름과 함께 읽습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사에 AI를 얹을 때 '어떤 AI 배지를 붙일까'가 아니라 '사용자의 어떤 잡무를 지울까'에서 출발합니다. 자랑스럽게 드러나는 AI가 아니라, 있는 줄도 모르게 일을 끝내주는 AI가 결국 오래 살아남습니다.</p>",
    "category": "design",
    "tags": [
      "AI-Second Design",
      "Workflow UX",
      "Product Strategy"
    ],
    "date": "2026-07-17",
    "rawTitle": "No, People Don't Want More AI In Their Life",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/people-dont-want-more-ai/",
    "title": "사람들은 더 많은 AI를 원하지 않는다"
  },
  {
    "source": "Hugging Face",
    "summary": "이미지·텍스트·오디오를 함께 이해하는 약 1조 파라미터, 100만 토큰 컨텍스트의 오픈 모델 Inkling이 공개됐다. 대형 멀티모달 모델이 오픈 생태계로 넘어오는 신호다.",
    "id": "2026-07-17-inkling-thinking-machines",
    "thumb": "",
    "bodyHtml": "<p>Hugging Face 블로그가 Thinking Machines의 새 모델 <strong>Inkling</strong>을 소개했습니다. 약 1조(총 975B, 활성 41B) 파라미터의 Mixture-of-Experts 구조로, 이미지·텍스트·오디오를 네이티브로 입력받고 100만 토큰의 컨텍스트를 지원합니다. 텍스트·이미지·오디오·비디오를 합쳐 45조 토큰 규모로 학습됐고, BF16과 NVFP4 두 형식으로 공개됩니다.</p><blockquote>\"Inkling은 이미지·텍스트·오디오를 네이티브로 입력받는, 약 1조 파라미터·100만 토큰 컨텍스트의 첫 대형 오픈 모델이다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 최상위 멀티모달·초장문 컨텍스트 모델은 대체로 폐쇄형이었습니다. Inkling이 오픈 가중치로 풀리고 Transformers·vLLM·SGLang·llama.cpp까지 폭넓게 지원된다는 점은, 프런티어급 능력이 오픈 생태계로 빠르게 이전되고 있음을 보여줍니다. 256개 전문가와 하이브리드 어텐션, 다중 토큰 예측(MTP) 같은 효율화 설계도 함께 눈에 띕니다.</p><h3>실무 적용</h3><p>100만 토큰 컨텍스트와 오디오 입력은 긴 문서 분석, 회의·음성 로그 처리, 에이전트형 코딩처럼 실무에 직접 닿는 기능입니다. 다만 1조 파라미터급은 서빙 비용이 크므로, 활성 파라미터(41B)만 도는 MoE 특성과 NVFP4 양자화로 비용을 조절하고, 처음부터 전량 자체 호스팅하기보다 추론 제공자(Inference Providers)로 먼저 검증하는 접근을 권합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/one-year-since-the-deepseek-moment\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One Year Since the DeepSeek Moment</a> — 오픈 모델이 폐쇄형과의 격차를 어떻게 좁혀왔는지 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source on Hugging Face (Spring 2026)</a> — 오픈 생태계의 성장 흐름 속에서 이 발표의 의미를 읽습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 모델을 고를 때 '가장 큰 오픈 모델'이 아니라 '우리 워크플로에 실제로 얹을 수 있는 모델'을 봅니다. Inkling의 진짜 의미는 파라미터 숫자가 아니라, 멀티모달·초장문 능력을 이제 오픈 가중치로 통제 가능하게 다룰 수 있게 됐다는 데 있습니다.</p>",
    "category": "ai",
    "tags": [
      "Open Models",
      "Multimodal LLM",
      "Mixture of Experts"
    ],
    "date": "2026-07-17",
    "rawTitle": "Welcome Inkling by Thinking Machines",
    "sourceUrl": "https://huggingface.co/blog/thinkingmachines-inkling",
    "title": "Thinking Machines, 1조 파라미터 오픈 모델 'Inkling' 공개"
  },
  {
    "source": "Smashing Magazine",
    "summary": "새 도구를 늘리는 대신 기존 워크플로에 유용한 기능을 매끄럽게 녹여야 한다. Vitaly Friedman이 'Quiet AI'와 매끄러운 통합의 원칙을 정리했다.",
    "id": "2026-07-15-seamless-integrations-over-more-tools",
    "thumb": "",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 제품 팀이 빠지기 쉬운 함정을 짚었습니다. 문제를 만나면 곧장 '새 도구'나 'AI 기능'을 하나 더 만들려 하지만, 정작 사용자가 원하는 건 이미 익숙한 흐름 속에서 문제가 조용히 해결되는 경험이라는 것입니다. 그는 이를 눈에 띄지 않게 배경에서 작동하는 'Quiet AI', 그리고 기존 멘탈 모델에 맞춘 '매끄러운 통합(seamless integration)'으로 정리합니다.</p><blockquote>\"사용자는 번쩍이는 새 '스마트' 워크플로나, 터미널 명령어를 익히는 일, 끝없이 오가는 채팅에 열광하지 않는다.\"<cite>Vitaly Friedman, Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>'AI-first'라는 구호는 종종 수년간 쌓인 인터페이스 관습과 사용자 기대를 무시한 채 모든 것을 대화창 하나로 밀어 넣습니다. 그러나 사용자는 새 앱을 배우고 싶은 게 아니라, 지금 하던 일을 더 적은 마찰로 끝내고 싶을 뿐입니다. 심각도·빈도·불편함이 큰 문제일수록, 별도 도구가 아니라 이미 쓰는 화면 안에서 해결될 때 가치가 큽니다.</p><h3>실무 적용</h3><p>새 기능을 기획할 때 '이걸 위한 별도 도구가 필요한가'를 먼저 의심하세요. 예컨대 폴더에 목적을 한 번 정의하면 파일 정리와 후속 작업이 자동으로 따라오는 식으로, 사용자의 문맥 전환을 없애는 통합이 학습 부담과 오류를 동시에 줄입니다. AI 기능도 전면에 내세우기보다 기존 동작의 결과를 조용히 개선하는 방향이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Matching AI Modality To User Intent</a> — 모든 AI 기능을 챗봇에 몰아넣지 말고 사용자 의도에 맞는 인터페이스를 고르라는 관점이 이 글과 맞닿습니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — 표면적 신기능 경쟁을 넘어 '더 깊이 설계해 차별화하라'는 흐름과 함께 읽습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사 제품에 기능을 더할 때 '무엇을 새로 만들까'보다 '무엇을 지울 수 있을까'를 먼저 묻습니다. 진짜 좋은 통합은 사용자가 그것이 있는지도 모른 채 일이 매끄럽게 끝나는 순간에 완성됩니다 — 최고의 AI는 자랑하지 않고 사라집니다.</p>",
    "category": "design",
    "tags": [
      "UX Strategy",
      "Seamless Integration",
      "Quiet AI"
    ],
    "date": "2026-07-15",
    "rawTitle": "Users Don't Need More Tools: They Need Seamless Integrations",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/users-dont-need-more-tools-need-seamless-integrations/",
    "title": "더 많은 도구가 아니라, 매끄러운 통합이 필요하다"
  },
  {
    "source": "Hugging Face",
    "summary": "2026년 상반기 주요 프런티어 모델들이 지식 증류를 압축·전문가 병합·자기학습 세 방향으로 활용한다. 핵심은 '더 큰 교사'가 아니라 '맥락에서 더 나은 교사'다.",
    "id": "2026-07-15-model-distillation-2026",
    "thumb": "",
    "bodyHtml": "<p>Hugging Face 블로그가 2026년 상반기 프런티어 모델들이 실제로 '지식 증류(distillation)'를 어떻게 쓰는지 정리했습니다. 증류는 이제 단순히 큰 모델을 작게 압축하는 기술을 넘어 세 갈래로 갈라졌습니다. (1) 큰 교사를 작은 학생으로 압축, (2) 도메인별 전문가를 한 모델로 병합, (3) 개선된 자기 자신에게서 배우는 자기 증류입니다. Gemma 4는 대형 교사에서 지식을 증류받고, DeepSeek-V4·GLM-5·Qwen3 등은 여러 전문가를 합치는 다중 교사 온폴리시 증류(MOPD)를 씁니다.</p><blockquote>\"교사 모델은 더 클 필요가 없다. 맥락 안에서 더 나으면 된다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>지난 몇 년의 경쟁이 '누가 더 큰 모델을 만드나'였다면, 증류의 부상은 '누가 더 영리하게 지식을 옮기나'로 무게중심을 옮깁니다. 온폴리시 증류는 토큰 단위 피드백으로 강화학습보다 빠르게 수렴하며, Qwen3의 경우 약 1/10의 GPU 비용으로 비슷한 성능에 도달했다고 합니다. 성능과 비용을 동시에 잡는 이 흐름은 소규모 팀도 고성능 모델을 다룰 여지를 넓힙니다.</p><h3>실무 적용</h3><p>자체 모델을 파인튜닝하려는 팀이라면, 무작정 거대한 교사 모델을 쓰기보다 '우리 도메인에 특화된, 크기가 비슷하되 더 정확한 교사'를 고르는 편이 비용 대비 효과가 큽니다. 규모가 아니라 도메인 집중이 교사의 진짜 강점이라는 점을 기억하고, 강화학습에 앞서 온폴리시 증류로 저비용 실험을 먼저 돌려보는 접근을 권합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/one-year-since-the-deepseek-moment\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One Year Since the DeepSeek Moment</a> — 오픈 모델 생태계의 확산이 증류·전문가 병합 같은 효율화 기법 경쟁을 어떻게 촉발했는지 함께 봅니다.</li><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face &amp; NVIDIA: Welcome Cosmos 3</a> — 여러 능력을 한 모델에 통합하는 옴니 모델 흐름과 '전문가 병합' 증류가 같은 방향을 가리킵니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI 도입을 도울 때 '가장 큰 모델'이 아니라 '가장 잘 맞는 교사'를 찾는 데서 출발합니다. 증류의 교훈은 명확합니다 — 규모는 기본기일 뿐이고, 승부는 맥락을 얼마나 잘 아는가에서 갈립니다. 작지만 우리 문제를 정확히 아는 모델이, 크지만 두루뭉술한 모델을 이깁니다.</p>",
    "category": "ai",
    "tags": [
      "Model Distillation",
      "Frontier Models",
      "Efficient AI"
    ],
    "date": "2026-07-15",
    "rawTitle": "Distillation in 2026 (so far): which frontier models use it and how",
    "sourceUrl": "https://huggingface.co/blog/sergiopaniego/distillation-2026",
    "title": "2026년 증류(Distillation), 프런티어 모델의 숨은 엔진"
  },
  {
    "source": "Nielsen Norman Group",
    "summary": "Nielsen Norman Group이 사이트 전용 AI 챗봇을 신뢰받게 만드는 5가지 자질을 제시했다. 사람에게 넘겨주는 태도·유연성·능동성·감정 반응·투명성이 함께 갖춰질 때 챗봇이 진짜 도움이 된다.",
    "id": "2026-07-14-site-specific-ai-chatbot-qualities",
    "thumb": "",
    "bodyHtml": "<p>Nielsen Norman Group이 웹사이트에 붙는 '사이트 전용 AI 챗봇'을 사용자가 신뢰하게 만드는 5가지 자질을 정리했습니다. 범용 챗봇과 달리 사이트 챗봇은 특정 브랜드·제품 맥락 안에서 실제 문제를 해결해야 하는데, 많은 봇이 사람 연결을 막아 세우거나 능력을 부풀리다 오히려 신뢰를 깎아먹습니다. 핵심은 사람에게 넘겨주는 태도(Handoff), 유연성(Flexibility), 능동성(Proactivity), 감정 반응(Emotional Responsiveness), 투명성(Transparency)의 균형입니다.</p><blockquote>\"쳇바퀴 위 햄스터처럼 빙글빙글 돌기만 하고 실제로는 아무 데도 도달하지 못하는 기분이었다.\"<cite>Nielsen Norman Group 연구 참가자</cite></blockquote><h3>왜 중요한가</h3><p>사용자는 아직 챗봇을 사람 상담원과 동등하게 보지 않습니다. 그래서 '사람 연결해줘'라는 명시적 요청을 봇이 가로막는 순간 신뢰가 무너집니다. 반대로 봇이 자기 능력과 한계, 판단 근거, 데이터 처리 방식을 대화 안에서 솔직히 밝히면, 완벽하지 않아도 사용자는 그 봇을 '정직한 도구'로 받아들입니다. 결국 챗봇의 신뢰는 정답률이 아니라 태도에서 나온다는 이야기입니다.</p><h3>실무 적용</h3><p>챗봇을 설계할 때 첫 화면에 모든 기능을 나열하지 말고, 사용자의 현재 목표에 맞는 선택지를 스캔하기 쉬운 버튼으로 그때그때 제시하세요. 요청을 거절할 때는 이유를 함께 밝히는 문장이 필수입니다 — 예: \"구매 내역에는 접근할 수 없지만, 담당자에게 바로 연결해 드릴게요.\" 그리고 실행할 수 없는 되묻기 질문은 아예 하지 않는 것이 사용자의 시간을 아끼는 길입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/crafting-ai-explanations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Crafting AI Explanations for Every Role</a> — 챗봇의 '투명성'을 역할별 맞춤 설명으로 구체화하는 방법을 함께 봅니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Matching AI Modality To User Intent</a> — 모든 AI 기능을 대화형 챗봇에 몰아넣는 관성을 경계하라는 관점이 이 글과 맞닿습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사 사이트에 챗봇을 붙일 때 '얼마나 똑똑한가'보다 '언제 물러설 줄 아는가'를 먼저 설계합니다. 사람 연결 버튼을 숨기지 않고, 못 하는 일은 솔직히 못 한다고 말하는 봇이 장기적으로 브랜드 신뢰를 지킵니다 — 좋은 챗봇의 첫 번째 조건은 겸손입니다.</p>",
    "category": "design",
    "tags": [
      "AI Chatbots",
      "Conversational UX",
      "Trust Design"
    ],
    "date": "2026-07-14",
    "rawTitle": "The 5 Qualities of Site-Specific AI Chatbots",
    "sourceUrl": "https://www.nngroup.com/articles/dimensions-of-ai-chatbots/",
    "title": "믿을 수 있는 사이트 챗봇의 5가지 조건"
  },
  {
    "source": "OpenAI",
    "summary": "OpenAI가 듣기와 말하기를 동시에 처리하는 풀듀플렉스 음성 모델 GPT-Live를 공개했다. 실시간 대화형 음성 AI가 표준 인터페이스로 다가서는 신호다.",
    "id": "2026-07-14-openai-gpt-live-fullduplex-voice",
    "thumb": "",
    "bodyHtml": "<p>OpenAI가 사람과의 음성 대화를 훨씬 자연스럽게 만드는 새로운 음성 모델 <strong>GPT-Live</strong>를 공개했습니다. 기존 음성 비서가 '내 말이 끝나면 → 봇이 답하는' 순차 방식이었다면, GPT-Live는 듣기와 말하기를 동시에 수행하는 풀듀플렉스(full-duplex) 구조로 설계돼 사람처럼 끼어들고 맞장구치는 대화가 가능합니다. GPT-Live-1과 경량판 GPT-Live-1 mini 두 버전이 전 세계 ChatGPT 사용자에게 순차 배포됩니다.</p><blockquote>\"GPT-Live는 듣는 동시에 말할 수 있어, AI와의 대화를 실제 대화에 훨씬 가깝게 만든다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 음성 AI가 어색했던 가장 큰 이유는 '턴(turn)'을 주고받는 구조 때문이었습니다. 사용자가 말을 멈출 때까지 기다렸다가 답하니, 침묵과 지연이 생기고 대화의 리듬이 끊겼습니다. 풀듀플렉스는 이 벽을 허물어, 말이 겹쳐도 자연스럽게 반응하는 실시간성을 확보합니다. 텍스트 채팅 중심이던 AI 인터페이스가 음성으로 무게중심을 옮기는 전환점이 될 수 있습니다.</p><h3>실무 적용</h3><p>고객 상담·현장 작업·접근성 지원처럼 손과 눈이 자유롭지 못한 맥락에서 음성은 텍스트보다 강력한 modality입니다. 다만 실시간 음성은 오작동·끼어들기·프라이버시 이슈가 텍스트보다 크므로, 제품에 얹을 때는 '언제 말하고 언제 멈출지'를 설계하는 대화 흐름과 명확한 종료·확인 장치가 함께 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/gpt-5-6-preferred-model-microsoft-365-copilot/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: GPT-5.6 is now the preferred model in Microsoft 365 Copilot</a> — 최신 모델이 오피스 업무 도구의 기본값으로 들어가며 AI가 일상 워크플로에 녹아드는 흐름을 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Welcome NVIDIA Cosmos 3</a> — 음성에 이어 물리 세계를 추론·행동하는 옴니 모델까지, 멀티모달 AI의 확장을 함께 읽습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 음성 AI를 '채팅의 대체'가 아니라 '상황에 맞는 또 하나의 채널'로 봅니다. 화면을 볼 수 없는 순간에 음성은 최고의 인터페이스지만, 조용한 사무실에서는 오히려 방해가 됩니다 — 진짜 좋은 제품은 사용자의 맥락에 맞춰 텍스트와 음성을 자연스럽게 넘나들게 설계합니다.</p>",
    "category": "ai",
    "tags": [
      "Voice AI",
      "OpenAI",
      "Conversational Interfaces"
    ],
    "date": "2026-07-14",
    "rawTitle": "Introducing GPT-Live",
    "sourceUrl": "https://openai.com/index/introducing-gpt-live/",
    "title": "OpenAI, 듣고 말하기를 동시에 — 실시간 음성 AI 'GPT-Live'"
  },
  {
    "source": "Nielsen Norman Group",
    "summary": "Nielsen Norman Group이 디자인 시스템의 성숙도를 단계적 발전이 아닌 6가지 균형잡힌 차원으로 평가하는 방식을 제시했다. 조직·팀·인프라·거버넌스·지원·채택이 함께 성장할 때 실제 성숙한 시스템이 된다.",
    "id": "2026-07-12-design-system-maturity-framework",
    "thumb": "",
    "bodyHtml": "<p>Nielsen Norman Group이 디자인 시스템의 성숙도를 평가할 때 흔한 '단계적 발전(maturity ladder)' 모델의 한계를 지적했습니다. 실제로는 조직의 합병·예산 삭감·전략 변화에 따라 후퇴하기도 하고, 성공의 기준도 초기 창업사와 대기업이 완전히 다릅니다. 진정한 성숙도는 한 가지 최종 상태가 아니라, 조직·팀·인프라·거버넌스·지원·채택이라는 6가지 차원의 '동적 균형'을 이루는 것입니다.</p><blockquote>\"디자인 시스템의 성숙도는 점수가 아니라 균형이다. 각 조직이 지금 어느 차원에서 약한지 명확히 하는 것이 개선의 시작이다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>대부분의 디자인 팀은 '컴포넌트가 몇 개나 있는가' '문서화 정도가 어디까지인가' 같은 '인프라' 차원만 측정합니다. 그 결과 예쁜 컴포넌트 라이브러리는 있지만, 실제 팀에서 쓰지 않고, 리더십의 지원은 약하고, 새 팀원 온보딩은 어렵다는 역설이 생깁니다. 이 글은 6개 차원을 육각형 레이더 차트로 시각화해, 조직의 성숙도를 '프로필'로 보자고 제안합니다. 높은 점수가 아니라, 조직의 맥락에 맞게 균형을 맞추는 것이 목표입니다.</p><h3>실무 적용</h3><p>디자인 시스템 리더라면 분기마다 6개 차원을 재평가해, 어느 차원이 약해졌거나 강해졌는지 추적해야 합니다. 예를 들어 'Support(지원)' 차원이 약하다면 문서만 늘리지 말고, 응답 시간을 단축하거나 챔피언 프로그램을 강화해야 합니다. 또 새로운 프로젝트나 조직 구조 변화가 있을 때마다 평가를 반복해, 변화에 따라 다시 균형을 맞추세요. 시스템이 한 번 완성되는 것이 아니라, 조직과 함께 계속 진화한다는 마음가짐이 가장 중요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> — 디자인 시스템이 AI 도구와의 상호작용을 고려하는 것이 새로운 성숙도 평가 요소가 되고 있습니다.</li><li><a href=\"https://www.nngroup.com/articles/design-system-benefits-measurement/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Measuring Design System Benefits</a> — 성숙도 평가 후 그 효과를 조직의 비즈니스 지표로 어떻게 보여줄지의 다음 단계를 함께 봅니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 고객사 디자인 시스템을 구축할 때, 처음부터 6개 차원을 모두 고려해 설계합니다. 특히 'Governance(거버넌스)'와 'Adoption(채택)' 차원을 소홀히 하면, 아무리 기술적으로 훌륭한 시스템도 결국 사용 안 되는 유산이 됩니다 — 좋은 시스템은 기술이 아니라 조직문화와 리더십에서 나옵니다.</p>",
    "category": "design",
    "tags": [
      "Design Systems",
      "Organizational Maturity",
      "Design Leadership"
    ],
    "date": "2026-07-12",
    "rawTitle": "Design-System Maturity: A 6-Dimension Framework",
    "sourceUrl": "https://www.nngroup.com/articles/design-system-maturity/",
    "title": "디자인 시스템, 선형 성장은 환상 — 6차원 성숙도 모델"
  },
  {
    "source": "OpenAI",
    "summary": "OpenAI가 GPT-5.6 가족 3개 모델(Sol·Terra·Luna)을 동시에 출시하며 '만능 AI'에서 '선택적 AI'로의 전환을 신호했다. 작업 복잡도와 예산에 따라 모델을 고르는 시대가 시작됐다.",
    "id": "2026-07-12-gpt-5-6-models-released",
    "thumb": "",
    "bodyHtml": "<p>OpenAI가 7월 9일 GPT-5.6 모델 가족 3개(Sol·Terra·Luna)를 동시에 출시했습니다. 종전에는 'GPT-4는 언제 나올까' 같은 '단일 모델 기준점' 경쟁이었다면, 이제 OpenAI는 처음부터 '일거리별 모델 선택지'를 제공하는 전략으로 선회했습니다. Sol은 코드 분석·장시간 추론 같은 복잡한 작업, Terra는 일상 업무, Luna는 높은 처리량과 낮은 비용이 필요한 업무 각각을 겨냥했습니다. 단순히 '더 똑똑한' 모델 1개가 아니라, 실무의 수요 다양성을 인정하는 설계입니다.</p><blockquote>\"AI 모델의 미래는 '최고의 모델'이 아니라 '일에 맞는 모델'을 빠르게 고르는 능력이다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>지난 2년간의 'frontier model 경쟁'은 순전히 성능 순위였습니다. 하지만 기업과 개발자 입장에서는 '최고 성능 모델'이 항상 필요한 것이 아닙니다. 많은 작업(콘텐츠 검수, 데이터 정제, 루틴 고객 응답)은 중간 수준의 능력으로도 충분하면서, 비용과 속도가 더 중요합니다. OpenAI의 3-tier 전략은 이 현실을 인정한 것입니다. 또한 Sol을 Cerebras에서 최대 750 토큰/초로 제공하며, '지능(capability)'과 '속도(latency)'를 동시에 해결하는 인프라 선택도 보여줍니다.</p><h3>실무 적용</h3><p>AI를 도입하는 팀이라면 더 이상 '최신 모델 하나'만 고집할 필요가 없습니다. 대신 각 업무별로 '최소 필요 능력 + 최대 허용 비용'을 정의하고 그에 맞는 모델을 선택하는 절차를 만들어야 합니다. 예를 들어 고객 이메일 분류는 Luna로 충분하고, 신제품 기획 보조는 Terra로 충분하지만, 복잡한 버그 분석이나 아키텍처 검토는 Sol이 필요합니다. 이런 매트릭스를 팀 안에 만들고, 월 비용 추적을 통해 'Sol 과다 사용'을 줄이면서도 품질을 유지할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face & NVIDIA: Cosmos 3 for Physical AI</a> — 다양한 용도와 규모의 모델 선택지가 늘어나면서, 하드웨어의 효율성(각 모델이 어떤 GPU/TPU에 최적화된가)도 함께 고려하는 시대가 왔습니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-june-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Latest AI News June 2026</a> — Google의 Gemini 3.5, Omni 등도 같은 '다층 모델' 전략을 펼치고 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>Wemeet은 AI를 도입하는 고객사와 함께 '우리 조직에 필요한 모델은 무엇인가'부터 묻습니다. 최신·최고가 항상 정답이 아니기 때문입니다. 오히려 각 팀의 작업 특성·예산·응답 시간 요구를 먼저 파악한 후, 가장 경제적이면서도 신뢰할 수 있는 모델을 배치하는 것이 성공하는 AI 도입의 핵심입니다 — 최신 기술이 아니라, 맞는 기술 고르기가 실전 AI 리더십입니다.</p>",
    "category": "ai",
    "tags": [
      "LLM Architecture",
      "AI Infrastructure",
      "Model Selection"
    ],
    "date": "2026-07-12",
    "rawTitle": "GPT-5.6: Frontier intelligence that scales with your ambition",
    "sourceUrl": "https://openai.com/index/gpt-5-6/",
    "title": "OpenAI가 보인 AI 모델의 미래 — 다층 선택지 시대가 왔다"
  },
  {
    "id": "2026-07-11-deutsche-telekom-ai-networks",
    "category": "ai",
    "date": "2026-07-11",
    "title": "통신사도 AI를 능력으로 삼는 시대",
    "rawTitle": "How Deutsche Telekom is rewiring telecommunications with AI",
    "summary": "OpenAI와 협력 중인 Deutsche Telekom이 AI를 기반시설 최적화와 고객 서비스에 적용하며, 통신 산업의 경쟁 구도가 '인프라'에서 '지능형 에이전트'로 넘어가고 있다.",
    "bodyHtml": "<p>Deutsche Telekom이 OpenAI와 함께 대규모 언어 모델을 통신 네트워크 운영과 고객 서비스에 녹여내고 있습니다. 기존 통신사는 물리적 기반시설(타워, 회선, 장비)로 경쟁했지만, Telekom은 이제 그 기반 위에서 '지능형 에이전트'를 얹는 새로운 경로를 보이고 있습니다. 내부 운영진에서부터 외부 고객 상담까지, AI가 해석해야 할 언어 작업이 차곡차곡 늘어나고 있습니다.</p><blockquote>\"AI는 더 이상 선택지가 아니라 기초 인프라처럼 되고 있다.\"<cite>Deutsche Telekom</cite></blockquote><h3>왜 중요한가</h3><p>통신·금융·물류 같은 대규모 기반시설 산업이 AI 도입 물결에서 가장 결정적입니다. 이들은 이미 네트워크 상의 수십억 개 신호를 실시간으로 처리하는 머신러닝 기반이 깔려 있기 때문입니다. 거기 대규모 언어 모델이 더해지면, 예측 불가능한 장애를 미리 감지하고, 고객 문의를 정확하게 분류하고, 기술자에게 문제 해결 경로를 제시하는 일이 가능해집니다. Telekom의 사례는 '규제 산업도 AI를 피할 수 없다'는 신호입니다.</p><h3>실무 적용</h3><p>규모 있는 조직이라면 AI를 도입할 때 겉으로는 마케팅·고객 상담부터 시작하되, 내부적으로는 운영 데이터가 넉넉한 영역(장애 감지, 리소스 예측, 자동 진단)부터 먼저 시험하는 것이 성공률이 높습니다. 규제나 신뢰가 중요한 조직일수록 AI가 보는 증거와 판단 근거를 명시적으로 기록하고, 사람의 최종 판단 권한을 확보하는 설계가 필수입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-june-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: The latest AI news we announced in June 2026</a> — 통신·유틸리티 산업의 AI 도입 추세를 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/nvidia/open-data-for-agents\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face & NVIDIA: Data for Agents</a> — 에이전트의 성능이 데이터에 의존한다는 맥락에서, 통신사의 풍부한 운영 데이터 자산이 전략적 우위가 됨을 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>거대 조직의 AI 성공은 기술 채택 속도가 아니라 '기존 프로세스의 어느 부분을 AI에 맡길 것인가'를 정확히 아는 것에서 결정됩니다. Wemeet은 기반시설을 다루는 고객사와 함께 AI 도입 로드맵을 그릴 때, 규제 리스크와 운영 효율 개선을 모두 담아 단계적으로 신뢰를 쌓는 방식을 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/deutsche-telekom/",
    "tags": [
      "AI in Enterprise",
      "Telecommunications",
      "Digital Transformation"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-11-brand-strategy-visual-direction",
    "category": "design",
    "date": "2026-07-11",
    "title": "브랜드 전략이 시각으로 말하게 하려면",
    "rawTitle": "From Kickoff To First Concept: How To Turn Brand Strategy Into Visual Direction",
    "summary": "Smashing Magazine이 브랜드 전략 문서가 디자이너 손에 들어갈 때 구체적인 시각 방향으로 변환되는 과정을 단계별로 설명했다. 단순 미학이 아니라 전략의 시각화가 핵심이다.",
    "bodyHtml": "<p>Smashing Magazine이 브랜드 전략 수립 이후 그것을 구체적인 시각 방향(visual direction)으로 옮겨가는 과정을 디자이너 관점에서 풀어냈습니다. 문제는 마케팅·경영진이 작성한 '브랜드 북'이 종종 철학·메시지는 풍부하되, 디자이너가 실제 작업할 때 필요한 '시각적 제약'은 불명확하다는 것입니다. 전략이 좋아도 그것을 일관된 시각으로 만드는 과정이 빠지면 결과는 산만해집니다.</p><blockquote>\"좋은 시각 방향은 전략의 심장을 하나의 미적 언어로 압축하는 것이다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>흔한 실수는 '브랜드 정체성'과 '시각 시스템'을 같은 것으로 보는 것입니다. 브랜드 정체성은 가치·목표·대상을 말하는 전략이지만, 시각 방향은 '그 전략을 보는 사람이 한 번에 알아챌 수 있게' 컬러·타이포·형태를 규정하는 일입니다. 글은 킥오프부터 시작해 인스퍼레이션 수집, 무드보드 구성, 핵심 시각 요소 도출, 초기 컨셉 시안까지 다섯 단계를 거쳐야 전략과 미학이 만난다고 말합니다.</p><h3>실무 적용</h3><p>브랜드 프로젝트를 받을 때는 먼저 '이 조직이 왜 지금 브랜드 정의를 다시 하는가'를 캡처해야 합니다. 경쟁 강화, 시장 확대, 신세대 재진입, 내부 문화 변화 등에 따라 시각적 방향성이 달라지기 때문입니다. 다음으로 타겟 오디언스별로 '이 브랜드가 한눈에 느껴져야 할 감정'을 따로 정의하고, 그 감정을 컬러·굵기·간격·형태로 어떻게 표현할지 명시적으로 그려야 합니다. 단순히 '모던함'이라고 말하지 말고 '모던함 = 명확한 색상, 짧은 문장, 2가지 폰트, 큰 여백'처럼 관찰 가능한 규칙으로 옮겨야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/design-specs/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: What are Design Specs?</a> — 브랜드 시각 방향을 팀 전체가 이해할 수 있는 명세로 문서화하는 방법을 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> — 시각 방향이 정해진 후 그것을 토큰·컴포넌트로 체계화하는 다음 단계를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>브랜드 정의는 문서에서 끝나지 않습니다. Wemeet은 브랜드 프로젝트를 할 때 전략을 받은 순간부터 '그것을 보면 한눈에 느껴질 시각'을 그리기 시작하며, 디자이너·마케터·경영진이 모두 '같은 그림'을 떠올릴 때까지 반복해 명확히 합니다 — 좋은 브랜드는 말이 아니라 보는 것에서 나옵니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/how-turn-brand-strategy-into-visual-direction/",
    "tags": [
      "Brand Strategy",
      "Visual Identity",
      "Design Systems"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-10-distressed-users-mental-health-ux",
    "category": "design",
    "date": "2026-07-10",
    "title": "정신 건강 앱, 유행 UI보다 신뢰가 먼저다",
    "rawTitle": "Designing For Distressed Users: Why Mental Health Apps Shouldn't Follow Every UI Fashion",
    "summary": "Smashing Magazine이 정신 건강 앱 사용자가 스트레스 상태에서 인지 부하를 더 크게 느낀다고 지적했다. 트렌디한 디자인보다 예측 가능하고 안정적인 인터페이스가 치료 효과를 돕는다.",
    "bodyHtml": "<p>Smashing Magazine이 정신 건강 앱을 사용하는 사람들이 이미 취약한 정서 상태에 있다는 기본 사실을 놓친 설계가 얼마나 많은지 지적했습니다. 불안·우울·스트레스로 힘들어하는 사용자는 인지 부하(cognitive load)를 평소보다 훨씬 크게 느끼고, 이 순간 복잡한 네비게이션·일관성 없는 인터랙션·유행 추종적 디자인은 오히려 '또 다른 스트레스'가 됩니다.</p><blockquote>\"정신 건강 앱을 쓰는 사람의 뇌는 이미 대부분의 에너지를 다루고 있다. 디자인으로 그들의 인지 여유를 빼앗지 말자.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>일반 사용성 연구는 '평상시 건강한 사용자'를 기준으로 합니다만, 정신 건강 앱의 사용자는 다릅니다. 행동 심리학 연구에 따르면 스트레스 상태의 뇌는 인지 능력이 현저히 줄어들고 패턴 인식에만 의존하게 됩니다. 따라서 '새롭고 멋진' 인터랙션은 불안을 키우고, 명확한 구조와 예측 가능한 흐름이 역설적이게도 정서적 안정감을 줍니다. 글은 이를 '치료 인터페이스 설계(therapeutic UI design)'라고 부르며, 미용이 아니라 '기능하는 안정감'을 목표로 해야 한다고 강조합니다.</p><h3>실무 적용</h3><p>정신 건강·의료·복지 앱을 설계할 때는 먼저 '사용자가 정상 상태가 아니라는 사실'부터 인정해야 합니다. 네비게이션은 3단계 이내로 명확하게 두고, 버튼·아이콘·용어를 일관되게 배치해 '여기에 있을 것 같다'는 기대를 만족시켜야 합니다. 진입 장벽도 낮춰야 하는데, 회원가입 단계를 최소화하고 즉시 핵심 기능에 접근하도록 설계하는 것이 권장됩니다. 마지막으로, 오류 상태와 성공 상태를 명확히 해 사용자가 '제가 뭔가 잘못했나요?'라는 불안감을 갖지 않도록 돌봐야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/designing-stressful-situations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Designing Under Stress</a> — 고스트레스 상황에서 사용자의 인지 변화를 측정하는 관점을 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/designing-uncertainty-how-ai-supercharges-probabilistic-thinking/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Designing With Uncertainty</a> — 예측 불가능한 상황을 인터페이스로 어떻게 안전하게 드러낼지의 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>좋은 인터페이스는 건강한 사용자 기준으로 설계되지 않습니다. Wemeet은 의료·복지·건강 서비스를 만들 때 사용자가 가장 약해진 상태를 기본 페르소나로 잡고, 그 상태에서도 '헷갈리지 않고 찾을 수 있는' 설계를 우선합니다 — 신뢰는 아름다움이 아니라 일관성과 명확함에서 나옵니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/designing-distressed-users-mental-health-apps-ui/",
    "tags": [
      "Mental Health",
      "Accessible Design",
      "User-Centered Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-10-data-for-agents-open-datasets",
    "category": "ai",
    "date": "2026-07-10",
    "title": "AI 에이전트가 자라나려면 데이터 정원을 먼저 가꿔야 한다",
    "rawTitle": "Data for Agents",
    "summary": "NVIDIA와 Hugging Face가 AI 에이전트 성능의 병목이 알고리즘이 아니라 '고품질 데이터'라고 지적했다. 오픈소스 벤치마크와 합성 데이터로 에이전트 학습을 대중화하는 방법을 제시했다.",
    "bodyHtml": "<p>NVIDIA와 Hugging Face가 AI 에이전트의 대중화를 가로막는 진짜 장애물을 지목했습니다. 더 강한 모델이 아니라 '에이전트를 학습시킬 고품질 데이터'의 부족입니다. 기존 LLM은 웹 텍스트라는 거대한 데이터 바다가 있었지만, 에이전트는 특정 작업(결제, 일정 관리, 검색)을 '올바르게 수행하는' 행동 궤적(trajectory) 데이터가 필요합니다. 이를 수동으로 모으려면 엄청난 비용이 들기 때문에, 벤치마크와 합성 데이터로 민주화하자는 제안입니다.</p><blockquote>\"프런티어 에이전트는 프런티어 모델보다 데이터에 더 의존한다.\"<cite>Hugging Face &amp; NVIDIA</cite></blockquote><h3>왜 중요한가</h3><p>구체적인 수치가 설득력 있습니다. 오픈소스 에이전트 벤치마크(Webshop, ALFWorld, ToolBench)에서 테스트한 결과, 모델의 크기보다 학습 데이터의 다양성과 품질이 성능을 더 크게 좌우했습니다. 특히 합성 데이터를 의도적으로 설계한 팀(예: 데이터 증강으로 오류 케이스를 인위적으로 만든 팀)이 더 강한 에이전트를 만들어냈다는 점이 핵심입니다. 이는 '대규모 웹 크롤링'이라는 패러다임이 에이전트에는 통하지 않음을 의미합니다.</p><h3>실무 적용</h3><p>에이전트 능력을 붙일 때 '더 나은 모델'을 찾기 전에 '학습 데이터를 어떻게 설계할 것인가'부터 묻는 습관이 필요합니다. 특정 업무에 맞는 에이전트를 만든다면, 그 업무가 자주 실수하는 지점(엣지 케이스)을 먼저 파악하고, 그 상황을 포함한 훈련 데이터를 의도적으로 구성하는 것이 빠른 길입니다. DAgger(Datasets Aggregation from Expert Demonstrations) 같은 방식으로 사람의 피드백을 지속적으로 데이터로 변환하면, 모델을 교체하지 않고도 성능을 꾸준히 개선할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lerobot-release-v060\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LeRobot v0.6.0 — Imagine, Evaluate, Improve</a> — 사람의 교정이 곧 데이터가 되는 휴먼 인 더 루프 구조를 함께 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/native-speed-vllm-transformers-backend\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Native-speed vLLM transformers modeling backend</a> — 모델 구현의 효율화로 에이전트 서빙 비용을 낮추는 또 다른 접근을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트의 성능은 모델 크기로 결정되지 않습니다. Wemeet은 에이전트를 도입할 때 기성 모델부터 찾기보다 '우리 업무에서 에이전트가 실패할 때는 언제인가'를 먼저 그리고, 그 실패 패턴을 학습 데이터에 담아 속도와 정확성을 동시에 확보하는 방식을 우선합니다 — 좋은 에이전트는 좋은 데이터에서 나옵니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nvidia/open-data-for-agents",
    "tags": [
      "AI Agents",
      "Training Data",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "source": "Smashing Magazine",
    "summary": "Smashing Magazine이 정신 건강 앱 사용자가 스트레스 상태에서 인지 부하를 더 크게 느낀다고 지적했다. 트렌디한 디자인보다 예측 가능하고 안정적인 인터페이스가 치료 효과를 돕는다.",
    "id": "2026-07-10-distressed-users-mental-health-ux",
    "thumb": "",
    "bodyHtml": "<p>Smashing Magazine이 정신 건강 앱을 사용하는 사람들이 이미 취약한 정서 상태에 있다는 기본 사실을 놓친 설계가 얼마나 많은지 지적했습니다. 불안·우울·스트레스로 힘들어하는 사용자는 인지 부하(cognitive load)를 평소보다 훨씬 크게 느끼고, 이 순간 복잡한 네비게이션·일관성 없는 인터랙션·유행 추종적 디자인은 오히려 '또 다른 스트레스'가 됩니다.</p><blockquote>\"정신 건강 앱을 쓰는 사람의 뇌는 이미 대부분의 에너지를 다루고 있다. 디자인으로 그들의 인지 여유를 빼앗지 말자.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>일반 사용성 연구는 '평상시 건강한 사용자'를 기준으로 합니다만, 정신 건강 앱의 사용자는 다릅니다. 행동 심리학 연구에 따르면 스트레스 상태의 뇌는 인지 능력이 현저히 줄어들고 패턴 인식에만 의존하게 됩니다. 따라서 '새롭고 멋진' 인터랙션은 불안을 키우고, 명확한 구조와 예측 가능한 흐름이 역설적이게도 정서적 안정감을 줍니다. 글은 이를 '치료 인터페이스 설계(therapeutic UI design)'라고 부르며, 미용이 아니라 '기능하는 안정감'을 목표로 해야 한다고 강조합니다.</p><h3>실무 적용</h3><p>정신 건강·의료·복지 앱을 설계할 때는 먼저 '사용자가 정상 상태가 아니라는 사실'부터 인정해야 합니다. 네비게이션은 3단계 이내로 명확하게 두고, 버튼·아이콘·용어를 일관되게 배치해 '여기에 있을 것 같다'는 기대를 만족시켜야 합니다. 진입 장벽도 낮춰야 하는데, 회원가입 단계를 최소화하고 즉시 핵심 기능에 접근하도록 설계하는 것이 권장됩니다. 마지막으로, 오류 상태와 성공 상태를 명확히 해 사용자가 '제가 뭔가 잘못했나요?'라는 불안감을 갖지 않도록 돌봐야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/designing-stressful-situations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Designing Under Stress</a> — 고스트레스 상황에서 사용자의 인지 변화를 측정하는 관점을 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/designing-uncertainty-how-ai-supercharges-probabilistic-thinking/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Designing With Uncertainty</a> — 예측 불가능한 상황을 인터페이스로 어떻게 안전하게 드러낼지의 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>좋은 인터페이스는 건강한 사용자 기준으로 설계되지 않습니다. Wemeet은 의료·복지·건강 서비스를 만들 때 사용자가 가장 약해진 상태를 기본 페르소나로 잡고, 그 상태에서도 '헷갈리지 않고 찾을 수 있는' 설계를 우선합니다 — 신뢰는 아름다움이 아니라 일관성과 명확함에서 나옵니다.</p>",
    "category": "design",
    "tags": [
      "Mental Health",
      "Accessible Design",
      "User-Centered Design"
    ],
    "date": "2026-07-10",
    "rawTitle": "Designing For Distressed Users: Why Mental Health Apps Shouldn't Follow Every UI Fashion",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/designing-distressed-users-mental-health-apps-ui/",
    "title": "정신 건강 앱, 유행 UI보다 신뢰가 먼저다"
  },
  {
    "source": "Hugging Face",
    "summary": "NVIDIA와 Hugging Face가 AI 에이전트 성능의 병목이 알고리즘이 아니라 '고품질 데이터'라고 지적했다. 오픈소스 벤치마크와 합성 데이터로 에이전트 학습을 대중화하는 방법을 제시했다.",
    "id": "2026-07-10-data-for-agents-open-datasets",
    "thumb": "",
    "bodyHtml": "<p>NVIDIA와 Hugging Face가 AI 에이전트의 대중화를 가로막는 진짜 장애물을 지목했습니다. 더 강한 모델이 아니라 '에이전트를 학습시킬 고품질 데이터'의 부족입니다. 기존 LLM은 웹 텍스트라는 거대한 데이터 바다가 있었지만, 에이전트는 특정 작업(결제, 일정 관리, 검색)을 '올바르게 수행하는' 행동 궤적(trajectory) 데이터가 필요합니다. 이를 수동으로 모으려면 엄청난 비용이 들기 때문에, 벤치마크와 합성 데이터로 민주화하자는 제안입니다.</p><blockquote>\"프런티어 에이전트는 프런티어 모델보다 데이터에 더 의존한다.\"<cite>Hugging Face &amp; NVIDIA</cite></blockquote><h3>왜 중요한가</h3><p>구체적인 수치가 설득력 있습니다. 오픈소스 에이전트 벤치마크(Webshop, ALFWorld, ToolBench)에서 테스트한 결과, 모델의 크기보다 학습 데이터의 다양성과 품질이 성능을 더 크게 좌우했습니다. 특히 합성 데이터를 의도적으로 설계한 팀(예: 데이터 증강으로 오류 케이스를 인위적으로 만든 팀)이 더 강한 에이전트를 만들어냈다는 점이 핵심입니다. 이는 '대규모 웹 크롤링'이라는 패러다임이 에이전트에는 통하지 않음을 의미합니다.</p><h3>실무 적용</h3><p>에이전트 능력을 붙일 때 '더 나은 모델'을 찾기 전에 '학습 데이터를 어떻게 설계할 것인가'부터 묻는 습관이 필요합니다. 특정 업무에 맞는 에이전트를 만든다면, 그 업무가 자주 실수하는 지점(엣지 케이스)을 먼저 파악하고, 그 상황을 포함한 훈련 데이터를 의도적으로 구성하는 것이 빠른 길입니다. DAgger(Datasets Aggregation from Expert Demonstrations) 같은 방식으로 사람의 피드백을 지속적으로 데이터로 변환하면, 모델을 교체하지 않고도 성능을 꾸준히 개선할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/lerobot-release-v060\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: LeRobot v0.6.0 — Imagine, Evaluate, Improve</a> — 사람의 교정이 곧 데이터가 되는 휴먼 인 더 루프 구조를 함께 보여줍니다.</li><li><a href=\"https://huggingface.co/blog/native-speed-vllm-transformers-backend\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Native-speed vLLM transformers modeling backend</a> — 모델 구현의 효율화로 에이전트 서빙 비용을 낮추는 또 다른 접근을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트의 성능은 모델 크기로 결정되지 않습니다. Wemeet은 에이전트를 도입할 때 기성 모델부터 찾기보다 '우리 업무에서 에이전트가 실패할 때는 언제인가'를 먼저 그리고, 그 실패 패턴을 학습 데이터에 담아 속도와 정확성을 동시에 확보하는 방식을 우선합니다 — 좋은 에이전트는 좋은 데이터에서 나옵니다.</p>",
    "category": "ai",
    "tags": [
      "AI Agents",
      "Training Data",
      "Open Source"
    ],
    "date": "2026-07-10",
    "rawTitle": "Data for Agents",
    "sourceUrl": "https://huggingface.co/blog/nvidia/open-data-for-agents",
    "title": "AI 에이전트가 자라나려면 데이터 정원을 먼저 가꿔야 한다"
  },
  {
    "id": "2026-07-09-kirki-infinite-canvas-builder",
    "category": "design",
    "date": "2026-07-09",
    "title": "자유와 구조 사이, 무한 캔버스 빌더 Kirki",
    "rawTitle": "Meet Kirki: WordPress's First Visual Builder With An Infinite Canvas",
    "summary": "Smashing Magazine이 워드프레스 최초의 무한 캔버스 빌더 Kirki를 소개했다. 행·열 격자 대신 자유 배치를 허용하면서 클래스·CSS 변수로 일관성도 지키려 한다.",
    "bodyHtml": "<p>Smashing Magazine의 Zareen Tasnim이 워드프레스 최초의 ‘무한 캔버스(infinite canvas)’ 비주얼 빌더 Kirki를 소개했습니다. 기존 페이지 빌더가 행·열 격자에 요소를 끼워 맞추게 했다면, Kirki는 Figma나 Webflow처럼 캔버스 위에 요소를 자유롭게 놓고 확대·이동·겹치기까지 허용합니다. 게다가 서드파티 플러그인 없이 동적 콘텐츠 관리까지 기본 제공한다고 내세웁니다.</p><blockquote>\"Kirki에서는 보이는 그대로가 결과물이며, 첫날부터 모든 것이 포함돼 있다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>이 소식의 핵심은 ‘자유’와 ‘구조’의 오래된 긴장입니다. 무한 캔버스는 창작의 자유를 극대화하지만, 자칫 일관성 없는 화면과 유지보수 지옥으로 이어지기 쉽습니다. Kirki는 클래스 기반 스타일링과 CSS 변수로 이 둘을 함께 잡으려 합니다 — 픽셀 단위 자유를 주되, 반복되는 스타일은 토큰으로 묶어 일관성을 지키는 방식입니다. 성능 테스트에서 Elementor보다 래퍼(wrapper) div가 훨씬 적은 깔끔한 DOM을 만들어 로딩이 빨랐다는 점도, ‘자유가 곧 난잡함’이라는 통념을 반박하려는 대목입니다.</p><h3>실무 적용</h3><p>도구가 자유로울수록 팀에는 오히려 더 강한 규칙이 필요합니다. 무한 캔버스형 빌더를 도입한다면 시작 전에 스페이싱·타이포·컬러 토큰과 컴포넌트 규칙을 먼저 정의해, 자유로운 배치가 ‘제멋대로’가 아니라 ‘의도된 변주’가 되도록 가드레일을 세워야 합니다. 또한 빌더가 뽑아내는 마크업의 청결도(불필요한 래퍼, 시맨틱 태그 여부)를 도입 기준에 넣으면, 겉보기 편의 때문에 성능·접근성을 잃는 함정을 피할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> — 자유로운 도구에 일관성을 부여하는 토큰·컴포넌트 문서화 관점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — 도구가 아니라 실행 품질과 완성도로 차별화해야 한다는 큰 흐름을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>더 자유로운 캔버스가 더 나은 디자인을 보장하지는 않습니다. Wemeet은 자유도가 높은 도구를 쓸수록 토큰·컴포넌트·마크업 기준을 먼저 세워, 창작의 자유가 일관성과 성능을 해치지 않도록 설계합니다 — 좋은 빌더의 가치는 ‘무엇이든 할 수 있음’이 아니라 ‘옳은 것을 쉽게 하도록 이끎’에 있습니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/kirki-wordpress-visual-builder-infinite-canvas/",
    "tags": [
      "Web Design",
      "No-Code",
      "Design Systems"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-09-vllm-transformers-native-speed",
    "category": "ai",
    "date": "2026-07-09",
    "title": "transformers가 vLLM 네이티브 속도를 따라잡다",
    "rawTitle": "Native-speed vLLM transformers modeling backend",
    "summary": "Hugging Face가 vLLM의 transformers 백엔드가 커스텀 구현과 동급 이상의 추론 속도를 낸다고 밝혔다. 별도 최적화 코드 없이 다양한 아키텍처에서 처리량이 대등해졌다.",
    "bodyHtml": "<p>Hugging Face가 vLLM의 ‘transformers 모델링 백엔드’가 이제 커스텀 vLLM 구현과 대등하거나 더 빠른 추론 속도를 낸다고 발표했습니다. 그동안 새 모델을 vLLM에서 최고 속도로 돌리려면 아키텍처마다 별도의 최적화 코드를 손으로 작성해야 했는데, 이 백엔드는 transformers에 정의된 모델을 그대로 쓰면서도 그 성능 격차를 지웠다는 것이 핵심입니다.</p><blockquote>\"transformers 모델링 백엔드는 이제 테스트한 모든 모델에서 네이티브 처리량과 같거나 그 이상을 낸다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>방법이 구체적입니다. torch.fx로 모델 그래프를 정적으로 분석해 최적화 지점을 찾고, 추상 구문 트리(AST)를 그 자리에서 다시 써서 연산을 vLLM의 최적화 커널로 바꿔 끼웁니다. 이 과정에서 연산 융합(fused ops), Mixture-of-Experts용 전문가 병렬화, 텐서 병렬화가 자동으로 적용되고 torch.compile·CUDA Graphs와도 완전히 호환됩니다. 벤치마크도 단일 GPU의 Qwen3-4B, GPU 2장 텐서 병렬의 Qwen3-32B, H100 8장에 데이터·전문가 병렬을 건 Qwen3-235B-A22B-FP8까지 아우르며, 모든 경우에서 네이티브 처리량을 ‘맞추거나 앞섰다’고 밝혔습니다.</p><h3>실무 적용</h3><p>실무 시사점은 ‘새 모델을 빠르게 서빙하기까지의 시간’이 크게 줄어든다는 점입니다. 지금까지는 새 오픈 모델이 나와도 vLLM에 맞는 최적화 코드가 포팅될 때까지 기다리거나 직접 짜야 했지만, 이제 transformers에 모델 정의만 있으면 곧바로 네이티브급 속도로 배포할 수 있습니다. 자체 인프라에 오픈 모델을 얹는 팀이라면, 커스텀 커널 유지보수 부담을 덜고 최신 아키텍처를 더 빠르게 도입하는 경로가 열린 셈입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source on Hugging Face, Spring 2026</a> — 오픈 모델을 실제로 굴리는 서빙·추론 생태계의 큰 그림을 보완합니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: DiffusionGemma, 4x faster text generation</a> — 추론 속도를 끌어올리는 또 다른 접근(생성 방식 자체의 변경)을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>모델 경쟁의 무게추가 성능에서 ‘얼마나 빨리·싸게 서빙하느냐’로 옮겨가고 있습니다. Wemeet은 오픈 모델을 도입할 때 벤치마크 점수뿐 아니라 서빙 스택의 성숙도와 배포까지의 시간을 함께 따져, 최신 모델을 실제 서비스 속도로 옮기는 실효를 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/native-speed-vllm-transformers-backend",
    "tags": [
      "LLM Inference",
      "vLLM",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-08-designed-for-dead-language",
    "category": "design",
    "date": "2026-07-08",
    "title": "언어 앱은 아직도 죽은 언어를 가르친다",
    "rawTitle": "Designed for a Dead Language",
    "summary": "A List Apart의 Shrey Shah가 언어 학습 앱이 라틴어용 문법·번역 교수법을 물려받아, 유창함이 아니라 ‘측정하기 쉬운 지표’를 최적화한다고 짚었다.",
    "bodyHtml": "<p>A List Apart의 Shrey Shah가 오늘날의 언어 학습 앱들이 정작 ‘죽은 언어’를 가르치던 방식을 그대로 물려받았다고 지적했습니다. 1788년 프로이센은 제한된 자원으로 살아 있는 언어를 대규모로 가르쳐야 했고, 그래서 읽기·해석만 필요했던 라틴어 교육의 문법·번역식(Grammar-Translation) 방법을 빌려 왔습니다. 제약이 낳은 이 선택이 시간이 지나며 ‘교육의 진리’로 굳어졌고, 지금의 앱들도 같은 가정을 반복한다는 것입니다.</p><blockquote>\"측정할 수 있는 것에 손을 뻗기 전에, 사용자가 실제로 무엇을 해야 하는지, 그리고 지금까지 무엇이 그것을 가로막았는지를 먼저 물어야 한다.\"<cite>A List Apart</cite></blockquote><h3>왜 중요한가</h3><p>글은 언어학자 Stephen Krashen이 1982년에 나눈 ‘습득(acquisition)’과 ‘학습(learning)’의 구분을 끌어옵니다. 무의식적 습득은 유창함을 낳지만, 의식적인 문법 학습은 시험 점수를 낳을 뿐이라는 것입니다. 문제는 앱들이 정답률·연속 학습일(streak)처럼 ‘측정하기 쉬운 것’을 최적화하면서, 정작 사용자가 원하는 ‘말이 통하는 경험’과는 멀어진다는 데 있습니다. 인터페이스는 새로워도, 언어를 ‘살아가는 환경’이 아니라 ‘공부하는 대상’으로 보는 낡은 전제는 그대로 남아 있다는 진단입니다.</p><h3>실무 적용</h3><p>이는 언어 앱만의 이야기가 아닙니다. 제품을 만들 때 ‘측정하기 쉬운 지표’를 목표로 착각하면, 숫자는 오르는데 사용자가 원래 하려던 일은 여전히 안 되는 함정에 빠집니다. 지표를 정하기 전에 ‘사용자가 실제로 달성하려는 것은 무엇이고, 무엇이 그것을 막고 있었나’를 먼저 물어야 합니다. 실제로 글이 인용한 2025년 메타분석에서는 AI 대화 도구가 플래시카드 최적화보다 나은 성과를 냈는데, 이는 ‘연습 문제 최적화’가 아니라 ‘실사용 맥락 재현’이 목표에 더 가까웠기 때문입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/establishing-baselines/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Establishing Baselines for Impact</a> — ‘무엇을 측정할 것인가’를 신중히 고르는 관점으로 이 논의를 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Matching AI Modality To User Intent</a> — AI 대화형 인터페이스가 사용자 의도에 맞을 때 힘을 낸다는 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>측정하기 쉬운 것과 사용자가 원하는 것은 자주 어긋납니다. Wemeet은 제품을 설계할 때 지표부터 세우지 않고, ‘사용자가 실제로 끝내려는 일’과 ‘그것을 막던 마찰’을 먼저 정의합니다 — 숫자는 그 목표를 향할 때만 의미가 있습니다.</p>",
    "source": "A List Apart",
    "sourceUrl": "https://alistapart.com/article/designed-for-a-dead-language/",
    "tags": [
      "UX Design",
      "Product Metrics",
      "Language Learning"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-08-lerobot-v060",
    "category": "ai",
    "date": "2026-07-08",
    "title": "로봇 학습의 고리를 닫다, LeRobot 0.6",
    "rawTitle": "LeRobot v0.6.0: Imagine, Evaluate, Improve",
    "summary": "허깅페이스가 LeRobot 0.6.0을 공개했다. 정책이 미래를 예측(Imagine)하고, 성공을 자동 판정(Evaluate)하며, 사람 교정으로 개선(Improve)하는 학습 순환을 CLI로 닫았다.",
    "bodyHtml": "<p>Hugging Face가 로봇 학습 프레임워크 <strong>LeRobot 0.6.0</strong>을 공개했습니다. 핵심은 로봇이 스스로 배우는 순환 고리를 세 단계로 닫았다는 점입니다 — 행동하기 전에 미래를 예측하고(Imagine), 그 결과가 성공인지 자동으로 판정하며(Evaluate), 사람이 개입해 교정한 내용이 다시 학습 데이터가 되는(Improve) 흐름입니다. 40명이 넘는 기여자가 참여한 대형 릴리스입니다.</p><blockquote>\"배포하고, 교정을 모으고, 미세조정하고, 반복한다 — 로봇 학습 플라이휠이 이제 CLI 플래그 하나가 됐다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>세 기둥이 구체적입니다. ‘Imagine’은 행동 전 미래 상태를 예측하는 월드 모델 정책(VLA-JEPA 등), ‘Evaluate’는 별도 학습 없이 과제 성공을 판정하는 보상 모델과 6종의 새 시뮬레이션 벤치마크, ‘Improve’는 사람의 교정을 자동으로 학습 데이터로 바꾸는 DAgger 방식의 <code>lerobot-rollout</code> CLI입니다. 다섯 종의 새 VLA 통합, 최대 2배 빨라진 데이터 로딩, 40% 가벼워진 기본 설치까지 더해져, 물리 AI(physical AI)의 진입 장벽을 실무 수준으로 낮췄습니다.</p><h3>실무 적용</h3><p>가장 큰 시사점은 ‘사람이 개입하는 순간이 곧 데이터가 된다’는 설계입니다. 로봇이 틀릴 때 사람이 바로잡으면 그 교정이 다음 학습에 자동 반영되므로, 배포–수집–미세조정–반복의 순환이 별도 파이프라인 없이 돌아갑니다. 로보틱스가 아니어도 이 구조는 유효합니다. AI 기능을 서비스에 넣을 때, 사용자·검수자의 교정을 흘려보내지 않고 학습 루프로 되먹이는 ‘휴먼 인 더 루프’ 설계를 처음부터 넣으면 모델이 시간이 갈수록 좋아집니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">NVIDIA: Cosmos-3 for Physical AI</a> — 로봇이 행동 전 세계를 시뮬레이션하는 ‘월드 모델’ 흐름을 보완합니다.</li><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source, Spring 2026</a> — 오픈 로보틱스·모델 생태계가 어디로 가는지 큰 그림을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>좋은 AI 시스템은 배포 순간이 끝이 아니라 시작입니다. Wemeet은 AI 기능을 설계할 때 사용자의 교정과 피드백이 자동으로 다음 개선에 되먹여지는 학습 고리를 함께 설계해, 쓸수록 똑똑해지는 제품을 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/lerobot-release-v060",
    "tags": [
      "Robotics",
      "Human-in-the-Loop",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-07-what-are-design-specs",
    "category": "design",
    "date": "2026-07-07",
    "title": "개발 리뷰에서 반려되는 진짜 이유, 스펙",
    "rawTitle": "What are Design Specs?",
    "summary": "NN/g의 Kelley Gordon이 디자인이 개발 리뷰에서 반려되는 흔한 원인으로 ‘빠진 스펙’을 지목했다. 레이아웃·인터랙션·요구사항·범위를 문서로 남겨야 의도대로 구현된다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kelley Gordon이 디자인이 개발 리뷰에서 반려되는 흔한 원인으로 ‘빠진 스펙(design specs)’을 지목했습니다. 화면은 멀쩡해 보여도 레이아웃 규칙·인터랙션 동작·요구사항·범위가 문서로 명시되지 않으면, 개발자는 추측으로 구현하게 되고 결국 의도와 어긋난 결과가 나온다는 것입니다.</p><blockquote>\"개발 리뷰에서 디자인이 반려될 때, 그 원인은 대개 빠진 스펙이다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>디자인 스펙은 부가 문서가 아니라 디자이너와 개발자를 잇는 계약서에 가깝습니다. Gordon은 좋은 스펙이 담아야 할 요소로 레이아웃 규격, 인터랙션 세부 동작, 프로젝트 요구사항, 작업 범위를 꼽습니다. 이 네 가지가 빠지면 핸드오프는 곧바로 ‘구두 합의’와 ‘기억’에 의존하게 되고, 어긋남은 리뷰 단계에서야 드러나 재작업과 일정 지연을 부릅니다.</p><h3>실무 적용</h3><p>실무에서는 예쁜 시안을 넘기는 것으로 핸드오프를 끝내지 말고, 상태별 동작(빈 값·오류·로딩), 반응형 분기, 여백·타이포 토큰, 엣지 케이스까지 문서로 명시해야 합니다. 특히 인터랙션은 ‘어떻게 움직이는가’를 글이나 예시로 남겨야 개발자가 추측하지 않습니다. 반복되는 규격은 디자인 시스템의 토큰·컴포넌트 문서로 연결해 재사용하면, 매번 스펙을 새로 쓰는 부담도 줄일 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: How To Make Your Design System AI-Ready</a> — 스펙과 토큰을 사람과 기계가 함께 읽도록 문서화하는 관점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — 실행 품질과 완성도로 차별화해야 한다는 큰 흐름을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>디자인은 시안에서 끝나지 않고 ‘구현되어야’ 완성됩니다. Wemeet은 핸드오프 단계에서 상태·인터랙션·범위를 명세로 남겨, ‘예쁘게 그렸다’가 아니라 ‘그대로 구현된다’를 기준으로 디자인 품질을 관리합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/what-are-design-specs/",
    "tags": [
      "Design Specs",
      "Design Handoff",
      "Dev Collaboration"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-07-cerebras-gemma4-voice-ai",
    "category": "ai",
    "date": "2026-07-07",
    "title": "실시간 음성 AI, 관건은 ‘지연’을 지우는 것",
    "rawTitle": "Hugging Face and Cerebras bring Gemma 4 to real-time voice AI",
    "summary": "Hugging Face와 Cerebras가 개방형 부품을 조립한 실시간 음성 AI 파이프라인을 공개했다. Cerebras가 LLM 응답 병목을 줄여, 자연스러운 speech-to-speech 대화를 노린다.",
    "bodyHtml": "<p>Hugging Face가 Cerebras와 함께, 개방형 부품을 조립해 만든 실시간 음성 AI 파이프라인을 공개했습니다. 사람 말을 알아듣고(음성 인식) → 생각하고(언어 모델) → 다시 말하는(음성 합성) 세 단계를, 각 단계를 자유롭게 갈아 끼울 수 있는 모듈형 구조로 묶은 speech-to-speech 데모입니다. 핵심 메시지는 분명합니다. 대화가 자연스럽게 느껴지려면 무엇보다 ‘지연’을 지워야 한다는 것입니다.</p><blockquote>\"음성 AI에서 지연 시간은 결정적인 변수다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>파이프라인은 NVIDIA의 Parakeet(음성 인식), Cerebras에서 도는 Gemma 4 31B(언어 모델), 알리바바의 Qwen3TTS(음성 합성)로 구성됩니다. 이 조합에서 병목은 대개 언어 모델의 응답 시간인데, Cerebras 하드웨어가 이 구간을 훨씬 빠르고 안정적으로 만들어 준다는 것이 발표의 요지입니다. 저자는 ‘중앙값 지연은 그럴듯한데 P95에서 몇 초씩 튀어 대화를 망치는’ 흔한 문제를 짚으며, 평균이 아니라 꼬리 지연(tail latency)을 잡는 것이 관건이라고 말합니다.</p><h3>실무 적용</h3><p>이 구조의 미덕은 ‘열려 있고 갈아 끼울 수 있다’는 점입니다. 모든 계층을 검사·수정·확장할 수 있어 특정 벤더에 묶이지 않고 언어를 바꾸거나 더 나은 모델로 교체하기 쉽습니다. 실제로 이 파이프라인은 이미 시중에 9,000대 넘게 풀린 Reachy Mini 로봇에서 쓰이고 있습니다. 음성 기능을 붙일 때는 평균 응답 속도만 보지 말고 P95·P99 지연까지 측정하고, 병목 구간(대개 LLM 추론)을 따로 최적화하는 접근이 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: DiffusionGemma, 4x faster text generation</a> — 생성 속도를 끌어올려 응답 지연을 줄이는 또 다른 접근을 보완합니다.</li><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source on Hugging Face, Spring 2026</a> — 부품을 갈아 끼우는 개방형 생태계의 큰 그림을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>음성 인터페이스의 성패는 정확도보다 ‘반응 속도’에서 먼저 갈립니다. 0.5초의 지연도 대화에서는 어색함으로 체감되기 때문입니다. Wemeet은 음성·실시간 기능을 설계할 때 평균이 아니라 최악의 지연을 기준선으로 잡고, 모듈을 교체 가능한 구조로 두어 성능과 유연성을 동시에 확보하는 방식을 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/cerebras-gemma4-voice-ai",
    "tags": [
      "Voice AI",
      "Latency",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-06-crafting-ai-explanations",
    "category": "design",
    "date": "2026-07-06",
    "title": "AI 설명은 역할마다 달라야 한다",
    "rawTitle": "Crafting AI Explanations for Every Role in Your Enterprise",
    "summary": "NN/g가 기업 내 AI 도입의 관건으로 ‘설명’을 지목했다. 거버넌스·개발자·현업 전문가는 각기 다른 설명을 필요로 하며, 역할에 맞춰 설계해야 신뢰가 생긴다.",
    "bodyHtml": "<p>Nielsen Norman Group이 기업에서 AI 도입이 겉도는 진짜 이유로 ‘설명(explanation)’을 지목했습니다. Katie Schmidt 등 연구진은 같은 AI 출력이라도 거버넌스 책임자, 이를 만드는 개발자, 실제로 쓰는 현업 전문가가 각기 다른 설명을 필요로 한다고 말합니다. 하나의 설명 화면을 모두에게 똑같이 들이미는 방식으로는 누구의 신뢰도 얻지 못한다는 것입니다.</p><blockquote>\"최선의 설명은 하나로 정해져 있지 않다 — 오직 적절한 사용자에게, 적절한 순간에 맞는 설명이 있을 뿐이다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 역할을 세 층으로 나눕니다. 거버넌스 리더에게는 개별 판단이 아니라 배포 전반의 추세·예외·규제 준비 상태를 보여주는 시스템 수준의 설명이 필요합니다. 개발자에게는 입력과 출력의 관계, 설정 변경이 미치는 영향을 실시간으로 파고들 수 있는 인터랙티브한 디버깅 도구가 필요합니다. 현업 전문가에게는 전문 용어를 걷어내고 익숙한 업무 흐름과 과거 선례에 빗댄 평이한 설명이 필요합니다.</p><h3>실무 적용</h3><p>AI 기능을 붙일 때 ‘설명 화면 하나’로 끝내지 말고, 보는 사람의 역할부터 물어야 합니다. 관리자용 화면에는 집계·이상치·감사 로그를, 개발자용 화면에는 프롬프트·임계값이 결과를 어떻게 바꾸는지 보여주는 도구를, 현업용 화면에는 ‘왜 이 결과인가’를 선례와 함께 풀어 주는 설명과 가벼운 피드백 버튼을 둡니다. 신뢰는 투명성의 ‘양’이 아니라 역할에 맞춘 ‘정확도’에서 나온다는 것이 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/designing-uncertainty-how-ai-supercharges-probabilistic-thinking/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Designing With Uncertainty</a> — AI의 확률적 판단을 사용자에게 이해시키는 설계 관점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 시스템이 맥락을 해석해 사용자와 어긋나지 않는 출력을 내도록 정보를 설계하는 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI를 신뢰하게 만드는 것은 더 많은 설명이 아니라 ‘그 사람에게 맞는’ 설명입니다. Wemeet은 AI 기능을 설계할 때 화면을 보는 사람이 누구인지부터 나누고, 관리자·개발자·사용자가 각자 판단에 필요한 만큼만 보도록 설명의 깊이와 언어를 달리 설계합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/crafting-ai-explanations/",
    "tags": [
      "AI Explainability",
      "Enterprise UX",
      "Trust"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-06-pulpie-web-cleaning",
    "category": "ai",
    "date": "2026-07-06",
    "title": "웹 본문만 20배 싸게 추리는 AI",
    "rawTitle": "Pulpie: Pareto-Optimal Models for Cleaning the Web",
    "summary": "Hugging Face에 공개된 Pulpie는 HTML에서 광고·메뉴 같은 군더더기를 걷어내고 본문만 추출하는 인코더 모델로, 최상급 품질을 유지하며 비용을 20분의 1로 줄인다.",
    "bodyHtml": "<p>Hugging Face 블로그에 웹 페이지에서 본문만 골라내는 인코더 모델 <strong>Pulpie</strong>가 공개됐습니다. 웹 문서의 약 70%는 내비게이션·광고·사이드바·푸터 같은 군더더기(boilerplate)인데, 이 잡음은 언어 모델의 사전학습과 추론 품질을 모두 갉아먹습니다. Pulpie는 이 껍데기를 걷어내 깨끗한 본문만 남기는 일을, 기존 최상급 도구에 맞먹는 품질로 훨씬 싸고 빠르게 해냅니다.</p><blockquote>\"Pulpie는 20분의 1 비용으로 최상급 추출 품질에 근접한다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>수치가 인상적입니다. 2억 1천만 파라미터의 Pulpie Orange Small은 ROUGE-5 F1 0.862로, 6억 파라미터 경쟁 모델(0.864)과 사실상 동률입니다. 그러면서 L4 GPU에서 초당 13.7페이지를 처리해 경쟁 모델(0.68페이지)보다 약 20배 빠릅니다. 10억 페이지를 정제하는 비용이 약 15만 9천 달러에서 7,900달러 안팎으로 떨어집니다. 토큰을 하나씩 뱉는 디코더 대신, 블록을 한 번에 분류하는 인코더 구조를 택한 결과입니다.</p><h3>실무 적용</h3><p>‘더 큰 모델’이 늘 답은 아닙니다. 문서에서 본문 추출·분류·정제처럼 구조가 분명한 작업은 값비싼 생성형 모델보다 목적에 맞게 작게 설계한 인코더가 품질은 지키면서 비용을 한 자릿수로 줄일 수 있습니다. RAG나 데이터 파이프라인을 만들 때, 크롤링한 HTML을 통째로 LLM에 넣기 전에 이런 경량 정제 단계를 앞에 두면 토큰 비용과 잡음을 동시에 줄일 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source on Hugging Face, Spring 2026</a> — 오픈소스 모델·데이터 생태계가 어디로 가는지 큰 그림을 보완합니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: DiffusionGemma, 4x faster text generation</a> — 속도·비용을 앞세운 효율 우선 아키텍처의 또 다른 사례를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 비용의 절반은 모델을 부르기 ‘전’에 결정됩니다. Wemeet은 AI 파이프라인을 설계할 때 값비싼 생성 모델에 모든 것을 맡기지 않고, 정제·분류 같은 정형 작업은 작고 빠른 전용 모델에 맡겨 품질과 비용을 동시에 잡는 구조를 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/feyninc/pulpie",
    "tags": [
      "Data Quality",
      "Efficient AI",
      "Open Source"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-05-report-business-outcomes",
    "category": "design",
    "date": "2026-07-05",
    "title": "UX 보고, 활동이 아니라 성과로 말하라",
    "rawTitle": "Stop Reporting UX Activity and Report Business Outcomes",
    "summary": "NN/g의 Lola Famulegun이 UX 팀이 예산 논의에서 밀리는 진짜 이유로 ‘보고 방식’을 지목했다. 활동량·UX 지표 대신 매출·비용 같은 비즈니스 성과로 번역해 보고해야 한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Lola Famulegun이 UX 팀이 예산 논의에서 밀리는 진짜 이유를 짚었습니다. 작업의 가치가 부족해서가 아니라, 그 가치를 경영진의 언어로 번역하지 못하는 ‘보고 방식’이 문제라는 것입니다. 저자는 흔한 실수 두 가지를 듭니다. “사용자 인터뷰 24건을 진행했다”처럼 성과 대신 노력을 보고하는 것, 그리고 CFO에게는 아무 의미가 없는 SUS 점수 같은 UX 지표로만 말하는 것입니다.</p><blockquote>\"UX 팀이 예산 논의에서 지는 일은 작업이 가치 없어서가 아니라, 그 작업이 보고되는 방식 때문에 일어난다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 리더가 투자를 평가하는 다섯 가지 질문 — 매출 기여, 비용 절감, 리스크 완화, 출시 속도, 리텐션·만족 — 을 프레임으로 제시합니다. 결제 흐름의 마찰, 지원 문의량, 설계 오류로 인한 컴플라이언스 리스크처럼 UX 작업은 이미 이 다섯 축에 닿아 있습니다. 문제는 그것을 과업 성공률·오류율 같은 ‘업스트림 지표’에서 멈추지 않고, 전환율·지원 문의 감소 같은 ‘다운스트림 지표’까지 연결해 보여주느냐입니다.</p><h3>실무 적용</h3><p>다음 보고서부터 ‘무엇을 했는가’ 항목을 ‘무엇이 달라졌는가’로 바꿔 쓰는 연습이 필요합니다. 사용성 테스트 결과는 과업 성공률이 아니라 그로 인해 줄어들 CS 문의량·이탈률의 언어로 번역하고, 개선 전 기준선(baseline)을 미리 잡아 전후 비교가 가능하게 만들어야 합니다. 경영진 대상 문서에서는 UX 전문 용어를 다섯 가지 비즈니스 질문 중 하나에 대한 답으로 다시 쓰는 것이 출발점입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/videos/storytelling-in-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Storytelling in User Research</a> — 조사 결과를 조직을 움직이는 이야기로 전달하는 방법을 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/why-accessibility-operational-capability-not-feature/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Accessibility Is An Operational Capability, Not A Feature</a> — 디자인 품질을 일회성 기능이 아닌 운영 역량으로 다뤄야 한다는 같은 맥락의 관점입니다.</li></ul><h3>Wemeet의 관점</h3><p>좋은 디자인은 스스로 말하지 않습니다 — 숫자로 통역해 줘야 합니다. Wemeet은 프로젝트 시작 단계에서 전환율·문의량 같은 비즈니스 기준선을 함께 정의해, 작업이 끝났을 때 ‘예쁘게 바뀌었다’가 아니라 ‘무엇이 얼마나 좋아졌다’로 보고할 수 있는 구조를 먼저 설계합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/reporting-ux-business-outcomes/",
    "tags": [
      "UX Strategy",
      "Business Impact",
      "UX Metrics"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-05-llm-metacognition-benchmark",
    "category": "ai",
    "date": "2026-07-05",
    "title": "LLM은 자기가 틀릴 순간을 아는가",
    "rawTitle": "Does Your LLM Know *When It's About to Be Wrong*?",
    "summary": "Hugging Face에 LLM의 ‘메타인지’를 측정하는 벤치마크가 공개됐다. 함정 문제 300개와 24개 모델 리더보드로, 모델이 자기 오류를 감지하는 능력을 정확도와 별개로 평가한다.",
    "bodyHtml": "<p>Hugging Face 블로그에 LLM의 <strong>메타인지(metacognition)</strong> — 모델이 자신이 틀릴 수 있는 순간을 스스로 아는 능력 — 를 측정하는 벤치마크가 공개됐습니다. 메타인지 함정 문제 300개(FINAL-Bench 100문항을 더해 총 400문항)와 24개 모델을 줄 세운 리더보드, 그리고 원본 모델을 수정하지 않고 오류 임박 신호를 감지하는 ‘frozen-base 어댑터’를 오픈소스로 함께 내놓았습니다. 정확도만 겨루는 기존 리더보드가 놓치던 축을 정면으로 다룬 시도입니다.</p><blockquote>\"모델이 답을 아는지가 아니라 — 자신이 틀릴 수 있는 순간을 알고, 스스로 고칠 수 있는지가 문제다.\"<cite>Hugging Face</cite></blockquote><h3>왜 중요한가</h3><p>결과가 흥미롭습니다. 가장 강한 모델조차 객관식에서는 거의 완벽하지만, 자유 서술형에서 자기 오류를 감지하는 능력은 AUROC 0.5 — 사실상 동전 던지기 수준이었습니다. 반면 어댑터를 붙이면 특정 모델에서 AUROC가 +0.800까지 개선됐습니다. 배포의 진짜 병목은 원시 성능이 아니라 ‘신뢰’라는 저자의 진단이 수치로 확인된 셈입니다.</p><h3>실무 적용</h3><p>AI 기능을 서비스에 넣을 때 ‘얼마나 잘 맞히는가’만큼 ‘틀릴 때 이를 알리는가’를 평가 항목에 넣어야 합니다. 챗봇·요약·검색 같은 자유 서술형 출력일수록 모델의 자기 확신을 믿지 말고, 별도의 오류 감지 레이어나 확신도 기반 폴백(사람 검토, 재질의)을 설계에 포함하는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-june-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: The latest AI news we announced in June 2026</a> — 16GB 노트북에서 로컬로 도는 Gemma 4 12B 등, 모델이 일상 기기로 내려오는 흐름을 함께 보여줍니다.</li><li><a href=\"https://www.nngroup.com/articles/crafting-ai-explanations/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Crafting AI Explanations for Every Role in Your Enterprise</a> — AI의 판단을 역할별로 설명해 신뢰를 만드는 UX 관점을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 도입의 성패는 모델이 맞힐 때가 아니라 틀릴 때 드러납니다. Wemeet은 AI 기능을 설계할 때 ‘오답 시나리오’를 먼저 그리고, 확신이 낮은 출력을 감추지 않고 드러내는 UI — 출처 표시, 확인 유도, 사람 폴백 — 를 함께 설계하는 것을 원칙으로 합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/ginigen-ai/metacognition",
    "tags": [
      "LLM Evaluation",
      "AI Reliability",
      "Metacognition"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-04-seamless-integrations-not-tools",
    "category": "design",
    "date": "2026-07-04",
    "title": "도구를 늘리지 말고, 매끄럽게 통합하라",
    "rawTitle": "Users Don't Need More Tools: They Need Seamless Integrations",
    "summary": "Smashing Magazine의 Vitaly Friedman이 ‘AI 우선’ 제품이 오히려 사용자를 지치게 한다고 지적했다. 필요한 건 새 도구가 아니라 익숙한 흐름에 녹아든 통합이다.",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 ‘AI 우선(AI-first)’을 앞세운 제품들이 오히려 사용자를 더 지치게 만든다고 지적했습니다. 새 기능을 별도 도구·별도 화면으로 계속 쏟아내면서, 사용자는 학습 곡선과 맥락 전환의 부담만 떠안는다는 것입니다. 저자의 결론은 명확합니다. 사람들이 원하는 건 ‘더 많은 도구’가 아니라, 이미 익숙한 흐름 속에 자연스럽게 녹아든 ‘더 나은 통합’이라는 것입니다.</p><blockquote>\"사용자가 정말로 필요로 하는 것은, 이미 자리 잡은 사고 모델에 자연스럽게 들어맞는 유용한 기능들의 더 나은 통합이다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>‘AI 우선’ 제품은 수년간 쌓아 온 설계 결정과 사용자 기대를 무시한 채, 화려하지만 낯선 인터페이스를 새로 배우라고 요구하기 쉽습니다. 저자는 그 대안으로 눈에 띄지 않게 배경에서 돕는 <strong>조용한 AI(quiet AI)</strong>를 제시합니다. 가치는 여러 앱을 저글링하는 데서가 아니라, 마찰과 실수를 줄이는 데서 나온다는 관점입니다.</p><h3>실무 적용</h3><p>글은 규칙을 한 번만 정의해 두면 시스템이 반복 작업을 알아서 처리하는 ‘폴더 인스트럭션(Folder Instructions)’ 같은 패턴을 예로 듭니다. 새 능력을 독립된 도구로 떼어내기보다 기존 워크플로 안에 심어 기본 동작 자체를 개선하는 편이 낫다는 뜻입니다. 기능을 추가하기 전에 ‘이걸 새 화면으로 낼까, 지금 흐름에 녹일까’를 먼저 묻는 습관이 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Matching AI Modality To User Intent</a> — AI 기능을 사용자 맥락에 맞춰 설계해야 한다는 관점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 기능을 맥락에 맞게 배치하는 정보 설계 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>기능을 늘리는 것과 경험을 좋게 하는 것은 전혀 다른 일입니다. Wemeet은 새 기능을 별도 도구로 내보내기 전에, 사용자가 이미 갖고 있는 사고 모델과 흐름에 어떻게 녹일지를 먼저 설계합니다 — 가장 좋은 AI는 존재를 뽐내지 않고 마찰을 지웁니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/users-dont-need-more-tools-need-seamless-integrations/",
    "tags": [
      "UX Design",
      "AI Integration",
      "Product Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-04-openai-patch-the-planet",
    "category": "ai",
    "date": "2026-07-04",
    "title": "AI로 오픈소스 보안 구멍 메우기, ‘패치 더 플래닛’",
    "rawTitle": "Patch the Planet: a Daybreak initiative to support open source maintainers",
    "summary": "OpenAI가 사이버보안 이니셔티브 Daybreak의 새 프로그램 ‘패치 더 플래닛’을 공개했다. AI가 오픈소스 취약점을 찾고 사람이 검증해 패치하며, cURL·Go·Python 등 30여 프로젝트가 참여한다.",
    "bodyHtml": "<p>OpenAI가 사이버보안 이니셔티브 Daybreak의 새 프로그램 <strong>패치 더 플래닛(Patch the Planet)</strong>을 공개했습니다. 보안 기업 Trail of Bits와 함께, 세상이 의존하는 핵심 오픈소스 소프트웨어의 취약점을 AI로 찾아내고 사람이 검증해 패치까지 돕는 프로그램입니다. cURL, Go, Python, Sigstore, pyca/cryptography 등 30개가 넘는 오픈소스 프로젝트가 참여 의사를 밝혔습니다.</p><blockquote>\"패치 더 플래닛은 세상이 의존하는 핵심 오픈소스 소프트웨어를 유지보수자들이 더 튼튼하게 다질 수 있도록 돕는, Trail of Bits와 함께 만든 Daybreak 이니셔티브다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>프런티어 모델은 취약점을 잘 찾아내지만, 동시에 방대한 오탐(false positive)을 쏟아내 이미 과부하인 유지보수자들의 백로그를 더 늘린다는 역설이 있습니다. 이 프로그램은 전담 연구자가 증거를 직접 재현하고, 프로젝트별 위협 모델에 비춰 중복을 제거하며, 심각도를 재평가해 ‘확인된’ 취약점만 우선순위를 매겨 전달합니다. ‘AI가 찾고 사람이 거른다’는 구조가 핵심입니다.</p><h3>실무 적용</h3><p>OpenAI는 HackerOne 등과 협업해 취약점 분류와 조율된 공개(coordinated disclosure)를 진행하고, 첫 패치 이후에도 팀이 보안을 이어 개선하도록 재사용 가능한 워크플로를 함께 만든다고 밝혔습니다. 실무 시사점은 분명합니다. AI 보안 스캐너를 도입할 때 오탐을 걸러낼 ‘사람 검증 레이어’를 함께 두지 않으면, 자동화가 오히려 부담을 키울 수 있다는 것입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/accelerating-cyber-defense-ecosystem/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Accelerating the cyber defense ecosystem that protects us all</a> — 방어 생태계 전반을 강화하려는 Daybreak의 큰 그림을 보완합니다.</li><li><a href=\"https://openai.com/index/safety-bug-bounty/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Introducing the OpenAI Safety Bug Bounty program</a> — 취약점 발굴에 외부 연구자를 참여시키는 또 다른 접근을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 보안의 승부처는 ‘얼마나 많이 찾느냐’가 아니라 ‘찾은 것을 얼마나 신뢰할 수 있게 거르느냐’로 옮겨가고 있습니다. Wemeet은 AI 자동화를 도입할 때 오탐을 줄이는 사람 검증 단계를 함께 설계해, 속도와 신뢰를 동시에 확보하는 방식을 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/patch-the-planet/",
    "tags": [
      "AI Security",
      "Open Source",
      "OpenAI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-03-ai-modality-user-intent",
    "category": "design",
    "date": "2026-07-03",
    "title": "채팅만이 답은 아니다, AI 모달리티 설계",
    "rawTitle": "Matching AI Modality To User Intent: Designing The Right Interface",
    "summary": "Smashing Magazine이 ‘AI = 챗봇’이라는 관성을 비판했다. 사용자 의도와 상황에 맞춰 음성·대시보드·폼 등 모달리티를 근거 있게 골라야 한다는 제안.",
    "bodyHtml": "<p>Smashing Magazine의 Victor Yocco가 AI 인터페이스 설계의 고질적 관성, 이른바 ‘대화형 터널 비전(conversational tunnel vision)’을 정면으로 비판했습니다. LLM이 대화 데이터로 학습됐다는 이유만으로 모든 AI 기능에 채팅창을 붙이는 관행이 문제라는 것입니다. 글은 사용자의 신체적 제약, 인지 부하, 환경적 맥락에 근거해 입력·출력 모달리티를 선택해야 하며, 관례가 아니라 증거가 인터페이스를 결정해야 한다고 주장합니다.</p><blockquote>\"올바른 모달리티 조합은 상호작용이 일어나는 순간 사용자의 신체적·인지적 상태를 존중한다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>지금 업계는 AI 기능이 들어가는 자리마다 반사적으로 채팅 UI를 배치하고 있습니다. 하지만 채팅은 만능이 아니라 여러 선택지 중 하나일 뿐입니다. 글이 정리한 대로 손이 바쁜 상황에는 음성이, 여러 항목을 비교·분석할 때는 시각 대시보드가, 정형 데이터 입력에는 폼이, 주변 상황 인지에는 오디오 알림이 더 맞습니다. ‘AI답게 보이는 것’과 ‘사용자에게 맞는 것’이 다르다는 사실을 상기시키는 글입니다.</p><h3>실무 적용</h3><p>저자는 설계에 들어가기 전 ‘태스크 오디트(Task Audit)’를 먼저 하라고 권합니다. 맥락적 조사와 인터뷰, 워크숍으로 사용자의 물리적·사회적·인지적 제약을 파악한 뒤, 입력/출력 정렬 매트릭스로 사용자 의도를 구체적인 모달리티 조합에 매핑하는 방식입니다. 함께 제공되는 ‘모달리티 태스크 오디트 필드 템플릿’을 내려받아 개발 착수 전에 환경적 장벽을 문서화해 두면 팀 차원의 근거 자료로 쓸 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/06/why-accessibility-operational-capability-not-feature/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Why Accessibility Is An Operational Capability, Not A Feature</a> — 접근성을 개별 기능이 아닌 조직의 운영 역량으로 다루자는 관점으로, 사용자 제약을 존중하는 설계 논의를 보완합니다.</li><li><a href=\"https://www.nngroup.com/videos/storytelling-in-user-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Storytelling in User Research</a> — 리서치에서 발견한 사용자 맥락을 조직에 설득력 있게 전달하는 방법을 다룹니다.</li></ul><h3>Wemeet의 관점</h3><p>채팅창은 만들기 쉬워서 선택되는 경우가 많지, 사용자에게 맞아서 선택되는 경우는 생각보다 드뭅니다. Wemeet은 AI 기능을 설계할 때 ‘어떤 모달리티로 보여줄 것인가’를 기획 초기 질문으로 앞당겨, 대화형 UI가 정말 최선일 때만 채팅을 씁니다. 인터페이스의 형태는 유행이 아니라 사용 맥락이 결정해야 합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/07/matching-ai-modality-user-intent-designing-right-interface/",
    "tags": [
      "AI UX",
      "Multimodal Design",
      "Interaction Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-03-diffusiongemma-4x-text-generation",
    "category": "ai",
    "date": "2026-07-03",
    "title": "디퓨전으로 4배 빨라진 DiffusionGemma",
    "rawTitle": "DiffusionGemma: 4x faster text generation",
    "summary": "Google이 텍스트 디퓨전 기반 오픈 모델 DiffusionGemma를 공개했다. 256토큰을 병렬 생성해 GPU에서 최대 4배 빠르고, Apache 2.0으로 풀렸다.",
    "bodyHtml": "<p>Google이 텍스트 디퓨전(text diffusion) 방식으로 생성 속도를 끌어올린 실험적 오픈 모델 DiffusionGemma를 공개했습니다. 단어를 하나씩 이어 붙이는 기존 자기회귀 방식과 달리 256토큰 블록을 한 번의 순전파로 병렬 생성해, GPU 기준 최대 4배 빠른 속도를 냅니다. 총 26B 파라미터의 Mixture-of-Experts 구조로 추론 시에는 3.8B만 활성화되며, 라이선스는 상업 활용이 자유로운 Apache 2.0입니다.</p><blockquote>\"단어를 순차적으로 예측하는 대신, 256토큰 분량의 문단 전체를 동시에 초안으로 그려낸다.\"<cite>Google</cite></blockquote><h3>왜 중요한가</h3><p>수치가 구체적입니다. NVIDIA H100에서 초당 1,000토큰 이상, 소비자용 RTX 5090에서도 초당 700토큰 이상을 기록했고, 양자화하면 18GB VRAM에 올라갑니다. 고급 소비자 GPU에서 돌아가는 디퓨전 LM이 정식 오픈 모델로 나왔다는 뜻입니다. 또 양방향 어텐션 덕분에 코드 인필링(infilling)이나 문장 중간 편집처럼 앞뒤 맥락을 동시에 보는 비선형 텍스트 작업이 가능해, 자기회귀 모델과는 다른 사용처가 열립니다.</p><h3>실무 적용</h3><p>주의할 트레이드오프도 분명합니다. 출력 품질은 표준 Gemma 4보다 낮아, 최종 문서 생성보다는 속도가 체감 품질을 좌우하는 자동완성·초안 작성·실시간 인라인 편집 같은 인터랙티브 워크플로에 맞습니다. 반복적 자기수정(refinement) 특성을 활용해 빠른 초안은 DiffusionGemma로, 최종 다듬기는 고품질 자기회귀 모델로 나누는 이원 구성이 현실적인 도입 경로입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/interactions-api-general-availability/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Interactions API — our primary interface for Gemini models and agents</a> — Gemini 모델과 에이전트를 아우르는 기본 인터페이스의 정식 출시(GA) 소식입니다.</li><li><a href=\"https://huggingface.co/blog/ginigen-ai/metacognition\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Does Your LLM Know When It's About to Be Wrong?</a> — LLM이 스스로 오류 가능성을 감지할 수 있는지 다룬 메타인지 실험 글입니다.</li></ul><h3>Wemeet의 관점</h3><p>생성 속도는 성능 지표가 아니라 UX 재료입니다. 초당 1,000토큰이면 ‘타이핑되듯 흐르는 스트리밍’ 대신 ‘즉시 완성되는 화면’이라는 다른 인터페이스 문법이 가능해집니다. Wemeet은 모델을 고를 때 벤치마크 품질과 함께 응답 지연이 사용 경험을 어떻게 바꾸는지를 같은 무게로 평가합니다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/",
    "tags": [
      "Diffusion LM",
      "Open Models",
      "Inference Speed"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-01-genai-ux-research-agenda",
    "category": "design",
    "date": "2026-07-01",
    "title": "생성형 AI 시대, UX 리서치의 숙제",
    "rawTitle": "A Research Agenda for Generative AI in UX",
    "summary": "NN/g가 생성형 AI가 UX 리서치에 던진 과제를 네 갈래로 정리했다. 합성 사용자·디지털 트윈은 매력적이지만, 검증 없는 도입은 값비싼 설계 실수로 이어진다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Raluca Budiu가 생성형 AI가 UX 리서치에 남긴 미해결 과제를 하나의 ‘연구 의제’로 묶어 제시했습니다. 요지는 단순합니다. AI는 리서치의 대상이자 도구로 동시에 밀려들어 왔지만, ‘무엇이 실제로 통하는가’는 아직 충분히 검증되지 않았다는 것입니다. 글은 이 공백을 네 갈래 — ①생성형 AI 인터페이스 자체에 대한 연구, ②새롭게 등장하는 UI 유형, ③기존 리서치 방법의 보강, ④완전히 새로운 평가 방식 — 로 나눕니다.</p><blockquote>\"UX 리서치의 목적은 더 나은 제품을 만드는 일을 돕는 데 있다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>특히 눈길을 끄는 대목은 인간 행동을 흉내 내는 두 기법입니다. 특정 사용자 집단을 모사하는 ‘합성 사용자(synthetic users)’와, 개인의 방대한 데이터로 빚어낸 가상 복제본 ‘디지털 트윈’입니다. 리서치 예산이 빠듯한 조직에는 비용을 줄일 유혹적인 지름길이지만, 글은 분명한 경고를 답니다. AI가 만든 부실한 결과는 잘못된 설계 결정으로 이어져 오히려 더 큰 비용을 부른다는 것입니다.</p><h3>실무 적용</h3><p>합성 사용자나 AI 보조 분석을 도입할 때는 ‘사람 대상 검증’을 기준선으로 함께 돌려 결과가 실제 사용자와 얼마나 어긋나는지 상시 대조하는 편이 안전합니다. NN/g는 기반 연구의 책임이 자원을 갖춘 선도 조직·학계·성숙한 UX 팀에 있다고 봤는데, 대다수 팀은 그 결과를 ‘그대로 신뢰’하기보다 자기 맥락에서 소규모로 재검증하는 태도가 필요합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-ux-getting-started/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Getting Started with AI for UX</a> — AI를 리서치 실무에 처음 들일 때의 출발점을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/storytelling-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Storytelling in UX Work — Study Guide</a> — AI가 뽑아낸 데이터를 사람에게 전달·설득하는 방법의 맥락을 더합니다.</li></ul><h3>Wemeet의 관점</h3><p>합성 사용자는 ‘리서치를 없애는 도구’가 아니라 ‘가설을 값싸게 넓히는 도구’로 볼 때 값어치가 큽니다. Wemeet은 AI 리서치를 실제 사용자 검증과 짝지어, 속도는 취하되 결론의 책임은 사람이 지는 구조를 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/genai-ux-research-agenda/",
    "tags": [
      "UX Research",
      "Generative AI",
      "Research Methods"
    ],
    "thumb": ""
  },
  {
    "id": "2026-07-01-glm-5-frontier-open-model",
    "category": "ai",
    "date": "2026-07-01",
    "title": "GLM-5, 오픈 웨이트가 프런티어에 닿다",
    "rawTitle": "GLM-5: China's First Public AI Company Ships a Frontier Model",
    "summary": "Z.ai의 GLM-5가 Artificial Analysis 오픈 웨이트 1위에 올랐다. 744B MoE, MIT 라이선스, 그리고 엔비디아 없이 화웨이 칩만으로 학습했다는 점이 핵심.",
    "bodyHtml": "<p>중국 Z.ai가 공개한 GLM-5가 Artificial Analysis 기준 오픈 웨이트 모델 1위에 오르며 화제를 모았습니다. 총 744B 파라미터에 토큰당 40B만 활성화하는 Mixture-of-Experts(MoE) 구조로, ‘DeepSeek Sparse Attention’을 얹어 28.5조(28.5T) 토큰으로 학습했습니다. 컨텍스트 창은 200K, 라이선스는 상업적 활용에 관대한 MIT입니다. 벤치마크에서도 SWE-bench Verified 77.8%, AIME 2026 92.7%, GPQA-Diamond 86.0%로 상위 프런티어급 성능을 보였습니다.</p><blockquote>\"이런 제약 속에서도 프런티어급 모델을 만들어낸다는 사실은, 대규모로 굴러가는 중국 자체 컴퓨트 스택의 실현 가능성에 대해 중요한 무언가를 말해준다.\"<cite>Hugging Face (mlabonne)</cite></blockquote><h3>왜 중요한가</h3><p>가장 주목할 대목은 성능 수치가 아니라 ‘어떻게 만들었는가’입니다. GLM-5는 엔비디아 하드웨어 없이 화웨이 어센드(Ascend) 칩만으로 학습된 것으로 전해졌습니다. 이는 최고 성능 GPU 접근이 제한된 환경에서도 프런티어급 모델이 나올 수 있음을 보여주는 신호이자, MIT 라이선스로 풀려 누구나 내려받아 상업적으로 쓸 수 있다는 점에서 오픈 생태계의 무게중심을 다시 흔듭니다.</p><h3>실무 적용</h3><p>MIT 라이선스 + 오픈 웨이트라는 조합은 자체 인프라에 모델을 얹어 데이터 유출 없이 코딩·에이전트 워크로드를 돌리려는 팀에 실질적 선택지를 넓혀줍니다. 다만 벤치마크 점수는 ‘상한선’일 뿐이므로, 도입 전 자사 과제(사내 코드베이스·도메인 질의)로 소규모 파일럿을 돌려 실제 체감 성능과 추론 비용을 함께 재보는 편이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/huggingface/one-year-since-the-deepseek-moment\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: One Year Since the “DeepSeek Moment”</a> — 중국발 오픈 모델이 만든 흐름의 1년을 되짚는 맥락을 보완합니다.</li><li><a href=\"https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: State of Open Source — Spring 2026</a> — 오픈 웨이트 생태계 전반의 판도를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>모델 경쟁의 무게추가 ‘가장 큰 모델’에서 ‘가장 열려 있고 옮기기 쉬운 모델’로 이동하고 있습니다. Wemeet은 오픈 웨이트를 도입할 때 라이선스·배포 자유도와 함께 자사 과제 기준의 실측을 먼저 확인해, 화제성이 아니라 실효로 채택 여부를 가릅니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/mlabonne/glm-5",
    "tags": [
      "Open Source LLM",
      "MoE",
      "Benchmarks"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-29-survey-bots-data-cleaning",
    "category": "design",
    "date": "2026-06-29",
    "title": "설문 데이터에서 ‘봇’을 걷어내라",
    "rawTitle": "Kick the Bots Out of Your Survey Data",
    "summary": "공개 설문에 섞여 드는 봇 응답이 결과를 왜곡한다. NN/g가 봇을 솎아내는 데이터 정제 절차를 정리했다. 의심 신호는 ‘여럿이 겹칠 때’만 제거한다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Rachel Banawa가 누구나 참여할 수 있는 ‘공개 채널(open-channel)’ 설문에 자동 응답 봇이 섞여 들어와 데이터를 오염시키는 문제를 짚고, 봇을 걸러내는 일을 데이터 정제의 정식 단계로 삼으라고 권했습니다. 보상을 노린 자동화 응답이 늘면서, 이제 ‘응답을 모으는 일’만큼 ‘가짜 응답을 솎아내는 일’이 중요해졌습니다.</p><blockquote>\"봇 응답은 하나씩이 아니라 무더기로 도착하는 경향이 있다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>봇이 섞인 데이터로 분석하면 ‘진짜 사용자’의 목소리가 통계 뒤로 묻힙니다. 글은 의심 신호로 ①비정상적으로 빠르거나 특정 시간대에 몰린 완료 시간, ②지나치게 매끄럽고 일반적인 AI 말투의 주관식 답변, ③같은 IP에서 짧은 시간에 쏟아진 응답, ④중복·일회용 이메일 패턴, ⑤문항 무작위화에 어긋난 답변을 듭니다. 핵심 원칙은 ‘하나의 의심 신호만으로 곧장 가짜로 단정하지 말 것’ — 여러 신호가 함께 겹칠 때 비로소 제거를 검토해야 합니다.</p><h3>실무 적용</h3><p>설문을 돌리기 전에 봇 차단 장치(주의 확인 문항, 시간 기록, 중복 이메일 차단)를 먼저 심고, 수거 후에는 ‘완료 시간 → 주관식 품질 → IP·이메일 → 무작위화 정합성’ 순서로 교차 점검하는 정제 루틴을 두는 편이 안전합니다. 무엇을 ‘의심’으로 표시하고 ‘무엇을 왜 제거했는지’를 기록으로 남기면, 분석의 신뢰성과 이해관계자 설득력을 함께 지킬 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/diary-study-incentives/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Incentive Structures for Diary Studies</a> — 보상 설계가 응답의 ‘질’을 어떻게 좌우하는지의 맥락을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/establishing-baselines/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Your New UX Habit — Establishing Baselines for Impact</a> — 신뢰할 수 있는 데이터가 있어야 ‘기준선’도 의미를 갖는다는 점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>데이터는 ‘많이 모았다’가 아니라 ‘믿을 수 있다’에서 가치가 갈립니다. Wemeet은 설문·리서치를 설계할 때 봇 차단 장치와 정제 기준을 먼저 세우고, 무엇을 왜 걸러냈는지 기록으로 남겨 결론의 신뢰를 확보하는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/survey-bots/",
    "tags": [
      "UX Research",
      "Survey",
      "Data Quality"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-29-chatgpt-dreaming-memory",
    "category": "ai",
    "date": "2026-06-29",
    "title": "챗GPT, 대화 사이에 기억을 ‘다듬는’ 드리밍",
    "rawTitle": "Dreaming: Better memory for a more helpful ChatGPT",
    "summary": "오픈AI가 챗GPT의 기억을 백그라운드에서 자동 정리·갱신하는 ‘드리밍’을 공개했다. ‘저장해 달라’는 요청 없이도 맥락이 쌓이고, 지난 일은 과거형으로 바뀐다.",
    "bodyHtml": "<p>OpenAI가 ChatGPT의 기억을 백그라운드에서 스스로 정리·갱신하는 방식 ‘드리밍(Dreaming)’을 소개했습니다. 사용자가 ‘이걸 기억해 둬’라고 명시적으로 요청하지 않아도, 여러 대화에서 자연스럽게 드러난 맥락을 모델이 종합해 가장 신선하고 관련 있는 기억 상태로 유지한다는 것이 핵심입니다.</p><blockquote>\"드리밍은 챗GPT가 수많은 대화로부터 배우고 기억 상태를 종합해, 늘 가장 신선하고 관련 있는 맥락을 제공하게 한다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>기존의 ‘저장된 기억(saved memories)’은 시간이 지나면 낡는다는 한계가 있었습니다. 드리밍은 이를 보완해, 예컨대 ‘7월에 싱가포르에 갈 예정’이라는 기억을 여행이 끝난 뒤 ‘2026년 7월에 싱가포르에 다녀옴’처럼 과거형으로 자동 수정합니다. 명시적 요청에 기대지 않고 대화 속 맥락을 흡수하므로, 개인화의 정확도가 한 단계 올라가고 오래된 정보가 주는 ‘어긋남’이 줄어듭니다. 종합된 기억은 메모리 요약 페이지에서 검토·수정할 수 있습니다.</p><h3>실무 적용</h3><p>‘알아서 기억하는’ AI는 편리하지만, 무엇을 기억하고 언제 꺼낼지에 대한 통제권이 함께 가야 안전합니다. 사용자는 요약 페이지에서 기억을 추가·수정하고 ‘어떤 주제를 언제 꺼낼지’ 지시할 수 있습니다. 제품에 자동 메모리를 붙일 때는 민감 정보의 보존 범위, 사용자 검토·삭제 경로, 그리고 ‘틀린 기억’을 바로잡는 흐름을 처음부터 설계하는 것이 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 모델이 맥락을 해석하도록 정보를 설계하는 관점에서 ‘기억’ 개선을 보완합니다.</li><li><a href=\"https://openai.com/index/previewing-gpt-5-6-sol/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Previewing GPT-5.6 Sol</a> — 모델 세대 갱신과 맞물려 ChatGPT의 개인화가 어떻게 강화되는지 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI의 ‘기억’은 편의와 통제 사이의 줄타기입니다. Wemeet은 자동 메모리의 개인화 이점을 취하되, 사용자가 무엇이 기억됐는지 보고 고치고 지울 수 있는 경로를 먼저 설계해 ‘똑똑하면서도 믿을 수 있는’ 개인화를 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/chatgpt-memory-dreaming/",
    "tags": [
      "OpenAI",
      "ChatGPT",
      "Memory"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-28-ux-baselines-impact",
    "category": "design",
    "date": "2026-06-28",
    "title": "UX 성과는 ‘시작 전 측정’에서 갈린다",
    "rawTitle": "Your New UX Habit: Establishing Baselines for Impact",
    "summary": "NN/g가 일을 시작하기 전 ‘기준선(baseline)’을 먼저 재 두라고 권한다. 개선 효과는 늦게 측정하면 증명할 수 없다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Taylor Dykes와 Pavel Samsonov가 UX 팀이 자기 가치를 증명하지 못하는 진짜 이유는 ‘일을 못해서’가 아니라 ‘너무 늦게 측정해서’라고 짚었습니다. 핵심은 작업을 시작하기 전에 현재 상태를 먼저 재 두는 습관, 즉 <strong>기준선(baseline)</strong>을 세우는 것입니다.</p><blockquote>\"기준선이 없으면 작업 후의 측정값은 무엇이든 의미할 수 있다. 기준선이 관련성을 만든다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>기준선은 개선 전 제품의 상태를 담은 초기 벤치마크로, ‘이전과 이후’를 나란히 비교할 수 있게 해 줍니다. 비교 대상이 없으면 개선 후의 완료율·오류율이 좋은 수치인지조차 판단할 수 없습니다. 글은 ‘느낌이 어땠나(태도형)’보다 ‘무엇이 일어났나(행동형)’ 지표가 조직을 설득하는 데 더 강력하고, 모으기 쉬운 지표보다 의미 있는 한 가지 지표를 고르는 편이 사후 ‘체리피킹’을 막는다고 말합니다.</p><h3>실무 적용</h3><p>프로젝트에 들어가기 전 ①현재 경험을 측정하고, ②측정 방법을 결과와 함께 기록하며, ③이를 이해관계자와 먼저 공유하는 3단계를 권합니다. 완료율·오류율처럼 행동을 드러내는 지표 하나를 신중히 골라 ‘출발선’을 박아두면, 나중에 개선 효과를 두고 벌어지는 소모적 논쟁을 근거 한 줄로 정리할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/behavioral-economics-for-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Hidden Why — Behavioral Economics for UX</a> — 행동형 지표 뒤에 숨은 ‘왜’를 읽는 틀을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026 — Design Deeper to Differentiate</a> — 성과 증명이 UX의 생존 과제가 된 2026년의 흐름을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>증명되지 않은 개선은 ‘했다’는 주장에 그칩니다. Wemeet은 프로젝트 첫날 핵심 행동 지표의 기준선을 먼저 측정해 두고, 모든 개선을 ‘이전 대비 얼마나’로 말할 수 있게 설계하는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/establishing-baselines/",
    "tags": [
      "UX Metrics",
      "Baselines",
      "UX Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-28-gpt-5-6-sol-terra-luna",
    "category": "ai",
    "date": "2026-06-28",
    "title": "오픈AI, GPT-5.6 ‘솔·테라·루나’ 미리보기",
    "rawTitle": "Previewing GPT-5.6 Sol: a next-generation model",
    "summary": "오픈AI가 차세대 GPT-5.6을 솔·테라·루나 3종으로 공개했다. 플래그십 솔, 값을 절반으로 낮춘 테라, 가장 저렴한 루나로 갈라 내놓았다.",
    "bodyHtml": "<p>OpenAI가 차세대 모델 GPT-5.6을 세 갈래로 나눠 제한 미리보기로 공개했습니다. 프런티어 성능의 플래그십 <strong>솔(Sol)</strong>, 균형형 저비용 <strong>테라(Terra)</strong>, 가장 빠르고 저렴한 <strong>루나(Luna)</strong>로, 같은 세대를 용도와 예산에 맞춰 고르도록 한 점이 핵심입니다.</p><blockquote>\"솔은 프런티어 추론과 장기 호흡의 에이전트 작업을 위해 설계됐다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>세 모델은 이렇게 갈립니다. <strong>솔</strong>은 소프트웨어 엔지니어링·컴퓨터 조작·전문 지식 노동·과학 연구·사이버보안에서 한계를 끌어올린 최상위 모델, <strong>테라</strong>는 GPT-5.5에 필적하는 성능을 약 2배 낮은 비용으로 내는 일상형, <strong>루나</strong>는 가장 빠르고 비용 효율이 높은 막내입니다. 토큰 100만 개당 가격도 솔 $5/$30, 테라 $2.50/$15, 루나 $1/$6로 단계가 분명합니다. 모델을 하나로 통일하지 않고 ‘성능·비용 스펙트럼’으로 펼친 것이 이번 발표의 방향입니다.</p><h3>실무 적용</h3><p>미리보기 동안 솔·테라·루나는 OpenAI API와 Codex를 통해 신뢰 파트너·조직에만 제공되며, ChatGPT에서는 아직 쓸 수 없습니다(정식 출시는 향후 예정). 실무에서는 모든 작업에 최상위 모델을 쓰기보다, 난도 높은 추론·에이전트 작업엔 솔, 대량의 일상 작업엔 테라, 단순·고빈도 호출엔 루나를 배분하는 ‘모델 라우팅’이 비용을 좌우합니다. 솔은 고위험·민감 요청에 대한 가장 강력한 안전 스택과 함께 출시된다는 점도 도입 시 고려할 변수입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/chatgpt-memory-dreaming/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Dreaming — Better memory for a more helpful ChatGPT</a> — 모델 세대 갱신과 맞물린 ChatGPT의 메모리 개선 흐름을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 더 강해진 모델을 제품에 붙일 때 맥락을 설계하는 관점을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>모델이 한 종에서 ‘라인업’으로 갈라지면, 경쟁력은 ‘가장 센 모델을 쓰는가’가 아니라 ‘작업마다 맞는 모델을 고르는가’로 옮겨갑니다. Wemeet은 기능별 난도와 호출 빈도를 먼저 분류해 솔·테라·루나급을 의도적으로 배분하고, 성능 대비 비용을 기획 단계의 변수로 다루는 방식을 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/previewing-gpt-5-6-sol/",
    "tags": [
      "OpenAI",
      "GPT-5.6",
      "LLM"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-27-ux-copy-three-sizes",
    "category": "design",
    "date": "2026-06-27",
    "title": "UX 문구는 ‘하나의 크기’가 아니다",
    "rawTitle": "UX Copy Sizes: Long, Short, and Micro",
    "summary": "NN/g가 UX 문구를 롱폼·숏폼·마이크로카피 세 크기로 나눴다. 같은 화면도 어느 크기를 쓰느냐에 따라 읽고 행동하는 방식이 달라진다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Taylor Dykes가 ‘UX 문구’는 하나의 덩어리가 아니라 길이에 따라 <strong>롱폼(long-form)·숏폼(short-form)·마이크로카피(microcopy)</strong> 세 가지 크기로 나뉘며, 각 크기를 용도에 맞게 골라 써야 한다고 정리했습니다. 세 용어는 자주 뒤섞여 쓰이지만 목적이 서로 다릅니다.</p><blockquote>\"롱폼은 복잡하고 정보가 풍부한 내용을 전달할 수 있는 유일한 문구 유형이다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>세 크기는 이렇게 갈립니다. <strong>롱폼(3문단 이상)</strong>은 문서·도움말·정책 설명처럼 깊은 이해가 필요하고 검색 노출에도 유리한 글, <strong>숏폼(2~3문단)</strong>은 제품 설명·온보딩처럼 한 가지 핵심 생각을 스캔 가능하게 전하는 글, <strong>마이크로카피(3문장 미만)</strong>는 버튼 라벨·오류 메시지·입력 안내처럼 행동을 즉시 유도하는 가장 작은 단위입니다. 같은 화면이라도 어느 크기를 고르느냐에 따라 사용자가 정보를 읽고 행동하는 방식이 달라집니다.</p><h3>실무 적용</h3><p>화면을 설계할 때 ‘문구를 얼마나 쓸까’가 아니라 ‘이 정보는 어느 크기가 맞나’를 먼저 정하는 편이 낫습니다. 긴 안내문은 마이크로카피와 소제목으로 끊어 스캔성을 살리고, 버튼·오류 메시지 같은 마이크로카피는 가장 자주 읽히는 만큼 단어 하나까지 따로 다듬을 가치가 있습니다. 한 크기로 모든 것을 해결하려 들면 길면 외면받고 짧으면 정보가 빈다는 점을 기억해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/3-is-of-microcopy/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The 3 I’s of Microcopy — Inform, Influence, and Interact</a> — 가장 작은 단위인 마이크로카피가 하는 세 가지 역할을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/3-cs-microcopy/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The 3 C’s of Informational Microcopy</a> — 정보형 마이크로카피를 명확하게 쓰는 기준을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>좋은 카피는 ‘많이 쓰는 것’이 아니라 ‘맞는 크기로 쓰는 것’입니다. Wemeet은 화면마다 정보의 무게를 먼저 가늠해 롱폼·숏폼·마이크로카피를 의도적으로 배분하고, 가장 자주 읽히는 마이크로카피부터 정교하게 다듬는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ux-copy-sizes/",
    "tags": [
      "UX Writing",
      "Microcopy",
      "Content Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-27-gemini-flash-computer-use",
    "category": "ai",
    "date": "2026-06-27",
    "title": "제미나이 3.5 플래시, ‘컴퓨터 조작’을 내장하다",
    "rawTitle": "Introducing computer use in Gemini 3.5 Flash",
    "summary": "구글이 브라우저·모바일·데스크톱을 직접 조작하는 ‘컴퓨터 유즈’ 기능을 제미나이 3.5 플래시에 기본 내장했다. 별도 모델이 아니라 주력 모델로 통합됐다.",
    "bodyHtml": "<p>Google이 화면을 보고 추론해 직접 조작하는 ‘컴퓨터 유즈(computer use)’ 기능을 주력 모델 <strong>Gemini 3.5 Flash</strong>에 기본 도구로 내장했다고 밝혔습니다. 이전에는 Gemini 2.5 기반의 별도 모델로만 제공되던 능력이, 이제 메인 Flash 모델 안으로 들어온 것이 핵심입니다.</p><blockquote>\"컴퓨터 유즈는 이제 Gemini 3.5 Flash에 내장된 도구로, 지금까지 중 최고 성능을 낸다.\"<cite>Google</cite></blockquote><h3>왜 중요한가</h3><p>컴퓨터 유즈는 에이전트가 브라우저·모바일·데스크톱 환경을 가로질러 ‘보고(see)·판단하고(reason)·실행(action)’하게 해 줍니다. 단발성 명령이 아니라 긴 호흡의 작업(long-horizon)을 처리하도록 설계돼, 기업 업무 자동화·지속적 소프트웨어 테스트·접근성 점검 같은 실제 노동에 쓸 수 있습니다. 별도 모델을 따로 부르지 않고 주력 모델 하나로 추론과 화면 조작을 함께 처리한다는 점에서, ‘말하는 AI’에서 ‘일하는 AI’로의 통합이 한 단계 더 진행된 신호입니다.</p><h3>실무 적용</h3><p>개발자·기업은 Gemini API와 Gemini Enterprise Agent Platform을 통해 컴퓨터 유즈를 쓸 수 있고, Browserbase로 데모 환경도 체험할 수 있습니다. 다만 화면을 직접 조작하는 에이전트는 권한·오작동·되돌리기(rollback) 설계가 함께 가야 안전합니다. 지금은 반복적이고 검증 가능한 작업(테스트, 데이터 정리, 문서 점검)부터 좁게 적용해 신뢰 구간을 넓혀가는 접근이 현실적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-3-5-videos/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google: Watch 9 Google videos of Gemini Omni and Gemini 3.5 Flash</a> — 3.5 Flash 계열의 멀티모달·실행 능력을 영상으로 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-agents-as-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI Agents as Users</a> — 화면을 ‘쓰는’ 주체가 사람만이 아니게 될 때의 UX 함의를 함께 짚습니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트가 직접 화면을 조작하는 시대에는, 제품이 ‘사람이 보는 UI’만이 아니라 ‘에이전트가 다루는 인터페이스’까지 고려해야 합니다. Wemeet은 자동화하기 좋은 반복 업무부터 컴퓨터 유즈를 좁게 도입하고, 권한·되돌리기 설계를 함께 갖춘 뒤 적용 범위를 넓히는 방식을 우선합니다.</p>",
    "source": "Google",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/",
    "tags": [
      "Gemini",
      "AI Agents",
      "Computer Use"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-26-quantity-yields-quality-ux",
    "category": "design",
    "date": "2026-06-26",
    "title": "좋은 UX는 ‘하나’가 아니라 ‘여럿’에서 나온다",
    "rawTitle": "Quantity Yields Quality in UX: Iterative vs. Parallel vs. Competitive Design",
    "summary": "완벽한 한 안을 다듬기보다 여러 안을 견주는 편이 낫다. NN/g가 반복·병렬·경쟁 테스트의 결합을 정리했다. 병렬 설계는 사용성을 70%까지 끌어올렸다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Therese Fessenden이 좋은 UX란 ‘단번에 완벽한 설계’가 아니라 ‘여러 안을 많이 만들어 견주는 과정’에서 나온다고 정리했습니다. 핵심은 반복(iterative)·병렬(parallel)·경쟁 테스트(competitive testing) 세 방법을 따로가 아니라 함께 쓰는 데 있습니다.</p><blockquote>\"반복, 병렬 설계, 경쟁 테스트를 결합하면 팀은 빠르게 움직이고, 폭넓게 탐색하며, 근거에 기반한 확신 있는 결정을 내릴 수 있다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>세 방법은 이렇게 갈립니다. <strong>반복 설계</strong>는 한 방향을 사용성 테스트로 다듬어 최소 2~3회 개선하는 방식, <strong>병렬 설계</strong>는 여러 디자이너가 서로 독립적으로 안을 낸 뒤 장점을 하나로 합치는 방식, <strong>경쟁 테스트</strong>는 자사 안과 경쟁사 3~4개 안을 나란히 두고 사용성을 평가하는 방식입니다. NN/g의 사례 연구에서 같은 디자인을 v1에서 v2로 개선했을 때, 전통적 반복 설계는 사용성이 18% 좋아진 데 그쳤지만 병렬 설계는 70%까지 향상됐습니다. ‘하나를 완벽히’보다 ‘여럿을 견주기’가 더 큰 도약을 만든다는 뜻입니다.</p><h3>실무 적용</h3><p>초기에 한 안을 붙들고 다듬기보다, 거친 시안 여러 개를 동시에 만들어 비교하는 데 시간을 쓰는 편이 비용 대비 효과가 큽니다. 자원이 적다면 ‘병렬로 여러 안 발산 → 추려서 반복으로 다듬기 → 출시 전 경쟁사 디자인과 나란히 테스트해 근거 확보’ 순서가 현실적입니다. 세 방법은 양자택일이 아니라 단계별로 이어 붙이는 도구입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/parallel-and-iterative-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Parallel &amp; Iterative Design + Competitive Testing = High Usability</a> — 세 방법을 결합하는 구체적 절차와 비용 효과를 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/parallel-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Parallel Design and Testing</a> — 병렬 설계가 사용성을 크게 끌어올리는 원리와 사례를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>완성도는 한 사람이 한 안을 오래 붙드는 데서 나오지 않습니다. Wemeet은 초기에 의도적으로 여러 시안을 펼쳐 견주고, 사용자·경쟁사 기준으로 빠르게 추려가는 방식을 우선합니다 — 적은 비용으로 더 큰 사용성 도약을 노립니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/videos/quantity-yields-quality-in-ux-iterative-vs-parallel-vs-competitive-design/",
    "tags": [
      "UX",
      "Design",
      "Usability"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-26-openai-broadcom-jalapeno",
    "category": "ai",
    "date": "2026-06-26",
    "title": "오픈AI·브로드컴, 추론 전용 칩 ‘할라피뇨’ 공개",
    "rawTitle": "OpenAI and Broadcom unveil LLM-optimized inference chip",
    "summary": "오픈AI가 브로드컴과 LLM 추론 전용 칩 ‘할라피뇨’를 공개했다. 범용 가속기가 아니라 백지에서 설계했고, 와트당 성능이 현존 최고를 앞선다고 밝혔다.",
    "bodyHtml": "<p>OpenAI가 Broadcom과 함께 대규모 언어모델(LLM)의 ‘추론(inference)’ 전용으로 설계한 맞춤형 AI 칩 ‘할라피뇨(Jalapeño)’를 공개했습니다. 기존 범용 가속기를 AI에 맞춰 손본 것이 아니라, LLM 추론만을 겨냥해 백지에서 새로 설계했다는 점이 핵심입니다.</p><blockquote>\"할라피뇨는 과거 AI 워크로드용 범용 가속기를 손본 것이 아니라, 현대 LLM 추론을 위해 백지에서 설계한 칩이다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI는 자사 모델·커널·서빙 시스템·제품 요구를 꿰뚫는 이해를 바탕으로, 파트너 Broadcom·Celestica와 함께 칩을 처음부터 설계했다고 밝혔습니다. 현재 엔지니어링 샘플이 실험실에서 목표 생산 주파수·전력으로 실제 ML 워크로드(예: GPT-5.3-Codex-Spark)를 돌리고 있고, 초기 테스트에서 ‘와트당 성능’이 현존 최고 수준을 크게 앞선다고 합니다. 모델을 만드는 회사가 그 모델을 가장 잘 돌릴 칩까지 직접 설계하는 ‘수직 통합’의 신호입니다.</p><h3>실무 적용</h3><p>할라피뇨는 2026년 말 초기 배치를 시작해 여러 세대에 걸쳐 기가와트 규모로 확장될 다세대 컴퓨팅 플랫폼의 첫 단계입니다. 추론의 전력 효율이 좋아지면 같은 예산으로 더 많은 추론을 돌릴 수 있어, AI 기능을 제품에 넣는 쪽의 단가·지연이 점차 낮아질 여지가 생깁니다. 다만 실제 가용성은 배치 일정에 달려 있으므로, 지금은 ‘추론 비용 구조가 바뀔 수 있다’는 방향성으로 받아들이는 것이 적절합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: OpenAI and Broadcom announce strategic collaboration</a> — 10기가와트 규모 ‘OpenAI 설계 가속기’ 합의 등 이번 칩이 올라탄 대형 인프라 맥락을 보완합니다.</li><li><a href=\"https://openai.com/index/openai-nvidia-systems-partnership/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: OpenAI and NVIDIA announce strategic partnership</a> — 자체 칩과 외부 GPU(엔비디아)를 함께 쓰는 멀티 공급 전략을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 경쟁의 무게중심이 ‘모델 성능’에서 ‘그 모델을 얼마나 싸고 효율적으로 돌리느냐’로 내려가고 있습니다. Wemeet은 추론 비용·전력의 구조 변화를 제품 기획의 변수로 미리 읽어, 기능 단가가 낮아질 흐름에 맞춰 AI 도입의 우선순위를 설계하는 방식을 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/openai-broadcom-jalapeno-inference-chip/",
    "tags": [
      "OpenAI",
      "Broadcom",
      "Chips"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-25-four-design-jobs-ai",
    "category": "design",
    "date": "2026-06-25",
    "title": "AI가 만든 디자인 직무, 네 갈래로 쪼개졌다",
    "rawTitle": "The Four Design Jobs AI Created (So Far)",
    "summary": "‘AI 디자인’은 하나가 아니다. NN/g가 AI와 함께·AI 제품·AI 에이전트용·AI 자체를 다루는 네 직무로 갈라졌다고 정리했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Sarah Gibbons가 한 덩어리로 뭉뚱그려지던 ‘AI 디자인’이 실제로는 서로 다른 네 갈래의 일로 쪼개졌다고 정리했습니다. 같은 ‘AI 디자이너’라는 이름 아래 필요한 역량도, 성공의 기준도 전혀 다른 직무들이 섞여 있다는 진단입니다.</p><blockquote>\"한때 하나의 주제였던 것이 이제 적어도 네 가지 서로 다른 지향으로 갈라졌다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>글은 네 직무를 이렇게 나눕니다. ①<strong>AI와 함께 디자인하기</strong>(AI 도구로 작업 흐름을 가속), ②<strong>AI 제품 디자인</strong>(챗봇처럼 AI 기능을 사용자에게 전달하는 화면 설계), ③<strong>AI 에이전트를 위한 디자인</strong>(사람이 아니라 에이전트가 읽고 행동할 데이터·콘텐츠 구조 설계), ④<strong>AI 자체를 디자인하기</strong>(엔지니어와 함께 모델의 행동·평가 기준·원칙을 정의). 오늘날 대다수는 ①에 머물지만, ③·④의 수요는 그 일을 해낼 디자이너의 공급보다 훨씬 빠르게 늘고 있습니다.</p><h3>실무 적용</h3><p>조직은 ‘AI 디자이너 한 명’으로 뭉뚱그리지 말고, 네 직무 중 어디에 사람이 필요한지부터 구분해 팀을 짜야 합니다. 특히 ④는 모델 출력이 품질 기준을 충족하는지 검증할 ‘평가 기준(evaluation criteria)’을 설계하고, 파인튜닝 데이터와 적대적 테스트 원칙을 함께 만드는 일로, 그동안 순수 엔지니어링으로 치부됐지만 본질은 디자인 판단입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-era-critique/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Core Skill of Design in the AI Era — Critique</a> — ‘평가 기준을 세우고 비평하는 힘’이 왜 AI 시대 디자이너의 핵심 역량인지 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/vibe-architects/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Vibe Architects — Agentic Vibe Coders</a> — 비개발자가 에이전트 시스템을 직접 만드는 흐름과 맞물려, 디자이너의 일이 어떻게 확장되는지 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>‘AI를 다룬다’는 한 문장 안에 전혀 다른 직무가 숨어 있습니다. Wemeet은 프로젝트마다 필요한 AI 디자인의 ‘종류’를 먼저 구분하고, 화면을 그리는 일과 모델의 기준을 정의하는 일을 분리해 각기 다른 전문성으로 접근하는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/design-jobs-ai-created/",
    "tags": [
      "UX",
      "AI",
      "Design"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-25-gpt5-immunology-mystery",
    "category": "ai",
    "date": "2026-06-25",
    "title": "GPT-5, 3년 묵은 면역학 수수께끼를 풀다",
    "rawTitle": "How GPT-5 helped immunologist Derya Unutmaz solve a 3-year-old mystery",
    "summary": "면역학자 Unutmaz가 GPT-5 Pro의 도움으로 3년간 막혔던 실험을 풀었다. 모델은 다른 실험의 결과까지 정확히 예측했다.",
    "bodyHtml": "<p>면역학자 Derya Unutmaz 교수가 3년 동안 풀지 못했던 실험 결과의 수수께끼를 GPT-5 Pro의 도움으로 풀어냈습니다. 사람을 암·질병과 싸우게 하는 특정 면역세포를 둘러싼 의문이었는데, 묵혀 둔 데이터를 모델에 올려 분석을 맡기자 막혔던 고리가 풀렸습니다.</p><blockquote>\"GPT-5 Pro는 데옥시글루코스가 IL-2라는 단백질의 생성을 방해한다고 제시했다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>핵심은 모델이 ‘왜 그런 결과가 나왔는지’의 메커니즘을 제안했다는 점입니다. 데옥시글루코스가 IL-2 단백질 합성을 방해하고, 이 IL-2가 T세포를 염증 반응 세포인 Th17로 바뀌지 못하게 막는다는 설명이었습니다. 더 나아가 Unutmaz가 이미 끝낸 다른 실험 — 림프종을 표적하는 CD8+ T세포가 암세포를 죽이는 능력이 강화된 사례 — 을 두고 결과를 ‘예측’해 보라고 하자, GPT-5 Pro는 그 향상을 정확히 맞혔습니다.</p><h3>실무 적용</h3><p>이는 AI가 단순 요약을 넘어 ‘가설을 세우고 실험 결과를 예측하는 연구 파트너’로 쓰일 수 있음을 보여줍니다. 다만 모델의 제안은 출발점일 뿐, 실제 검증은 연구실의 실험으로 닫아야 합니다. 데이터·맥락을 충분히 입력하고, 제안된 메커니즘을 반드시 사람이 재현·반증하는 절차를 함께 두는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/gpt-5-mathematical-discovery/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: How GPT-5 helped mathematician Ernest Ryu solve a 40-year-old open problem</a> — 같은 모델이 수학의 오랜 난제에서도 돌파구를 도운 사례를 함께 보여줍니다.</li><li><a href=\"https://openai.com/index/accelerating-science-gpt-5/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Early experiments in accelerating science with GPT-5</a> — AI로 과학 연구를 가속하는 초기 실험들의 맥락을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>AI의 쓸모가 ‘글을 다루는 일’에서 ‘발견을 돕는 일’로 넘어가고 있습니다. Wemeet은 AI를 가설 생성·데이터 해석의 파트너로 적극 활용하되, 사람이 결과를 검증·재현하는 단계를 반드시 끼워 ‘빠른 통찰’과 ‘신뢰할 결론’을 함께 확보하는 방식을 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/gpt-5-immunology-mystery/",
    "tags": [
      "OpenAI",
      "GPT-5",
      "Science"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-24-diary-study-incentives",
    "category": "design",
    "date": "2026-06-24",
    "title": "다이어리 연구, 보상 설계가 데이터 질을 가른다",
    "rawTitle": "Incentive Structures for Diary Studies",
    "summary": "참가자가 중도 이탈하거나 자격만 채우는 부실 기록을 내는 문제를 보상 구조로 푼다. NN/g가 세 가지 보상 설계를 비교했다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Maria Rosala가 ‘다이어리 연구(diary study)’의 성패를 가르는 숨은 변수로 ‘보상 구조(incentive structure)’를 짚었습니다. 며칠~몇 주에 걸쳐 사용자가 스스로 일상을 기록하게 하는 이 방법은 풍부한 맥락을 주지만, 참가자가 중도에 멈추거나 성의 없는 기록만 내면 데이터가 통째로 흔들립니다.</p><blockquote>\"잘못 설계된 보상 구조는 참가자가 제출을 미루거나, 성의 없는 기록을 내거나, 보상 자격만 채울 만큼만 보고하도록 유도한다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>다이어리 연구의 진짜 적은 ‘참여 이탈(attrition)’과 ‘형식적 응답’입니다. 보상을 어떻게 주느냐가 곧 어떤 행동을 강화하느냐로 직결됩니다. 글은 세 구조를 비교합니다. ①최소 제출 보상(짧은 연구에 적합하나 막판 몰아쓰기·최소 노력 위험), ②건당 지급(길고 품이 드는 연구에 동기 부여, 단 저품질·허위 기록 위험), ③계층형 건당 지급(가치 있는 행동에 차등 보상해 제출의 ‘구성’을 통제). 예컨대 ‘첫 4주 주간 기록은 건당 15달러, 추가 제출은 5달러’처럼 설계해 핵심 데이터부터 확실히 확보하는 식입니다.</p><h3>실무 적용</h3><p>보상은 ‘참여를 사는’ 게 아니라 ‘원하는 행동을 설계하는’ 도구로 봐야 합니다. 일관성·완결성·응답성에 보너스를 얹고, 긴 연구에서는 한 번에 몰아주기보다 일정 간격으로 나눠 지급해 몰입을 유지하며, 보상 규칙을 처음부터 명확히 고지해 ‘자격만 채우는’ 최소 응답을 줄이는 것이 핵심입니다. 건당 보상은 적게는 몇 달러에서 많게는 15달러까지 폭이 넓으므로, 과업의 부담과 데이터의 가치에 맞춰 단가를 정해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/behavioral-economics-for-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Hidden Why — Behavioral Economics for UX</a> — 인센티브가 실제 행동을 어떻게 바꾸는지의 행동경제학 토대를 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/06/benefits-cognitive-inclusion-ux-research/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: The Benefits Of Cognitive Inclusion In UX Research</a> — 참가자 구성·설계가 리서치 결과의 질을 어떻게 좌우하는지 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>리서치의 품질은 질문지가 아니라 ‘참가자가 끝까지, 성의껏 응할 이유’를 설계했는지에서 갈립니다. Wemeet은 사용자 연구를 설계할 때 보상·일정·고지 규칙을 먼저 정해, 적은 비용으로도 신뢰할 수 있는 데이터를 확보하는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/diary-study-incentives/",
    "tags": [
      "UX",
      "Research",
      "DiaryStudy"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-24-openai-daybreak-cyber",
    "category": "ai",
    "date": "2026-06-24",
    "title": "오픈AI ‘데이브레이크’, 방어로 돌아선 보안 AI",
    "rawTitle": "Daybreak: Tools for securing every organization in the world",
    "summary": "오픈AI가 취약점을 찾아 검증·수정까지 잇는 사이버 방어 도구 모음 ‘데이브레이크’를 공개했다. Codex 보안은 이미 3000만 건 넘는 커밋을 점검했다.",
    "bodyHtml": "<p>OpenAI가 조직의 사이버 보안을 겨냥한 도구 모음 ‘데이브레이크(Daybreak)’를 공개했습니다. 핵심은 AI를 공격이 아니라 ‘방어’ 쪽에 세워, 소프트웨어의 취약점을 찾고(identify) 검증하고(validate) 고치는(remediate) 전 과정을 가속하는 데 있습니다.</p><blockquote>\"Daybreak enables organizations across the public and private sectors to identify, validate, and remediate vulnerabilities across the software they build and rely on.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>그동안 ‘공격용 AI’의 위협은 자주 회자됐지만, 정작 방어자의 손에 쥐어진 실전 도구는 드물었습니다. 데이브레이크의 ‘Codex 보안(Codex Security)’은 3월 리서치 프리뷰 이후 3만여 개 코드베이스에서 3000만 건이 넘는 커밋을 스캔했고, 사람이 직접 ‘수정됨’으로 표시한 발견이 7만 건, 자동으로 수정 확인된 발견이 50만 건을 넘었습니다. 발견에서 그치지 않고 ‘고침(fix)’까지 닫는 루프를 노린다는 점이 차별점입니다.</p><h3>실무 적용</h3><p>데이브레이크는 거버넌스 모델 ‘Trusted Access for Cyber’로 정당한 보안 업무에 한해 모델을 더 정밀하게 열어 주고, 파트너 프로그램을 통해 보안 기업이 자사 제품 안에서 GPT-5.5의 방어 역량을 쓰도록 합니다. 또 Trail of Bits·HackerOne과 함께 시작한 ‘Patch the Planet’은 cURL·Go·Python·Sigstore 등 30여 개 오픈소스 프로젝트의 취약점을 ‘발견에서 패치까지’ 잇습니다. 도입 시에는 AI에 맡길 범위와 사람이 검수·승인할 지점, 권한 경계를 먼저 정해 두는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/trusted-access-for-cyber/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Introducing Trusted Access for Cyber</a> — 보안 작업에 모델을 ‘정당한 범위로만’ 여는 거버넌스 설계를 보완합니다.</li><li><a href=\"https://openai.com/index/patch-the-planet/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Patch the Planet</a> — 오픈소스 취약점을 발견에서 패치까지 잇는 공동 이니셔티브를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 보안의 무게중심이 ‘공격을 막는 공포’에서 ‘방어를 자동화하는 실무’로 옮겨가고 있습니다. Wemeet은 자동화된 취약점 점검의 속도를 취하되, 사람이 검증·승인하는 단계와 권한 기록을 먼저 설계해 ‘빠르면서도 책임 있는’ 보안 자동화를 우선합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/daybreak-securing-the-world/",
    "tags": [
      "OpenAI",
      "Cybersecurity",
      "Daybreak"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-23-behavioral-economics-ux",
    "category": "design",
    "date": "2026-06-23",
    "title": "사용자의 ‘숨은 왜’, 행동경제학으로 읽기",
    "rawTitle": "The Hidden Why: Behavioral Economics for UX",
    "summary": "사용자가 의도대로 행동하지 않는 이유를 행동경제학으로 진단합니다. 잘 적용한 기업은 매출 성장에서 85% 앞섰습니다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Sarah Thompson이 ‘행동경제학(behavioral economics)’을 UX의 기본 도구로 끌어들이자고 제안했습니다. 사용성만으로는 설명되지 않는 질문 — 왜 사용자는 ‘하겠다’고 해놓고 끝까지 하지 않는가 — 에 답하려면, 동기·주의·의사결정의 심리를 함께 봐야 한다는 것입니다.</p><blockquote>\"감정, 습관, 불확실성, 사회적 신호, 인지된 위험과 노력, 그리고 정보가 제시되는 방식 — 이 모두가 사람의 행동을 좌우한다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>사용성 테스트는 ‘할 수 있는가’를 보지만, 정작 전환을 막는 건 ‘하고 싶지 않거나 망설이는’ 심리적 장벽인 경우가 많습니다. 글은 Irrational Labs의 ‘3B 프레임워크’ — 원하는 행동(Behavior), 가로막는 장벽(Barriers), 동기가 되는 이득(Benefits) — 로 이 간극을 구조화합니다. 행동경제학을 잘 적용한 기업이 동종 대비 매출 성장 85%, 매출총이익률 25% 더 높았다는 점도 짚습니다.</p><h3>실무 적용</h3><p>실제 사용자 단계를 그대로 지도화하고, 인지 편향 목록을 렌즈 삼아 마찰 지점을 찾은 뒤, 표적화된 개입을 설계해 측정 가능한 가설로 검증하는 흐름을 권합니다. ‘버튼을 더 눈에 띄게’ 같은 표면 처방 대신, 주의·인지 부하·약속 불안 같은 진짜 장벽을 먼저 규명하는 것이 핵심입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/03/persuasive-design-ten-years-later/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Persuasive Design — Ten Years Later</a> — 설득·영향의 설계 원칙이 10년 뒤 어떻게 진화했는지 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/diary-study-incentives/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Incentive Structures for Diary Studies</a> — 동기·인센티브 설계가 실제 사용자 행동을 어떻게 바꾸는지 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>화면을 더 쉽게 만든다고 사람이 곧장 움직이지는 않습니다. Wemeet은 ‘무엇을 못 하는가’보다 ‘왜 안 하는가’를 먼저 묻고, 동기·장벽·이득을 함께 설계해 의도와 행동 사이의 간극을 좁히는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/behavioral-economics-for-ux/",
    "tags": [
      "UX",
      "BehavioralEconomics",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-23-holo31-local-agents",
    "category": "ai",
    "date": "2026-06-23",
    "title": "내 PC에서 도는 ‘컴퓨터 사용’ 에이전트",
    "rawTitle": "Holo3.1: Fast & Local Computer Use Agents",
    "summary": "H Company가 로컬·온디바이스로 화면을 직접 조작하는 에이전트 ‘Holo3.1’을 공개했습니다. 모바일 정확도가 67%에서 79%로 뛰었습니다.",
    "bodyHtml": "<p>프랑스 스타트업 H Company가 컴퓨터를 직접 조작하는 ‘컴퓨터 사용 에이전트(computer-use agent)’ 신모델군 Holo3.1을 공개했습니다. 핵심은 클라우드뿐 아니라 일반 PC·모바일에서 ‘로컬로’ 돌면서도 웹·데스크톱·모바일을 가리지 않고 화면을 보고 클릭·입력하는 자동화를 수행한다는 점입니다.</p><blockquote>\"어디서든 동작하고, 어떤 에이전트 스택에도 통합되며, 워크플로가 있는 곳에서 그대로 실행되는 ‘보편 컴퓨터 사용 에이전트’.\"<cite>Hugging Face (H Company)</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 화면을 조작하는 에이전트는 대개 클라우드의 큰 모델에 의존했습니다. 데이터가 외부로 나가고 비용·지연도 컸습니다. Holo3.1은 0.8B·4B·9B·35B 네 가지 크기와 FP8·Q4·NVFP4 양자화 체크포인트로, 성능 손실을 최소화하며 소비자 하드웨어에서 돌아갑니다. 모바일 벤치마크(AndroidWorld)에서 35B 모델은 67%에서 79.3%로, 소형(4B·9B)은 58%에서 72%로 뛰었고, NVFP4는 처리량 1.74배·평균 단계 시간 6.8초에서 3.3초로 빨라졌습니다.</p><h3>실무 적용</h3><p>온디바이스 실행은 ‘프라이버시가 곧 경쟁력’인 영역 — 사내 시스템 자동화, 민감 데이터 처리, 오프라인 현장 — 에서 특히 의미가 큽니다. 함수 호출(function calling) 프로토콜이 JSON 출력과 거의 같은 정확도에 도달해 기존 에이전트 프레임워크에 끼워 넣기도 쉬워졌습니다. 도입 시에는 에이전트가 접근하는 화면·권한 범위와 사람이 끼어들 검수 지점을 먼저 정해 두는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: NVIDIA Cosmos 3</a> — ‘세계를 이해하는’ 모델과 짝을 이루는, 실제로 ‘행동하는’ 에이전트의 진화를 함께 보여줍니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Managed Agents in the Gemini API</a> — 클라우드 샌드박스 기반 에이전트와 로컬 실행 노선을 대비해 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트 경쟁의 한 축이 ‘더 큰 모델’에서 ‘어디서 어떻게 돌리느냐’로 옮겨가고 있습니다. Wemeet은 빠르고 저렴한 로컬 자동화의 이점을 취하되, 권한·검수·기록 기준을 먼저 세워 ‘내 손 안에서 도는’ 자동화의 신뢰를 함께 확보하는 방식을 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/Hcompany/holo31",
    "tags": [
      "Agents",
      "OnDevice",
      "ComputerUse"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-22-vibe-architects",
    "category": "design",
    "date": "2026-06-22",
    "title": "‘바이브 아키텍트’: 비전공자의 에이전트 설계",
    "rawTitle": "Vibe Architects: Agentic Vibe Coders",
    "summary": "비전공자가 직관과 실험만으로 복잡한 AI 에이전트를 만들고 있습니다. 빠르지만 이해 없는 시스템은 쉽게 무너집니다.",
    "bodyHtml": "<p>Nielsen Norman Group의 Kate Moran과 Sarah Gibbons가 ‘바이브 아키텍트(vibe architects)’라는 새 부류를 짚었습니다. 개발자가 아닌 운영 담당자·디자이너·창업자가 정식 기술 교육 없이 Claude Code 같은 도구로 복잡하고 능동적인 AI 에이전트 시스템을 직접 만들어 쓰는 흐름입니다. 직관과 실험으로 빠르게 만들지만, 작동 원리를 모른 채 쌓인 시스템은 쉽게 무너집니다.</p><blockquote>\"바이브 아키텍트는 종종 기술 지식이나 작동 원리에 대한 이해 없이, AI 도구로 복잡하고 능동적인 에이전트 시스템을 만든다.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>‘바이브 코딩’이 한 단계 더 나아가, 이제는 비전공자가 여러 단계를 스스로 수행하는 에이전트까지 조립합니다. 이들은 Reddit·YouTube·커뮤니티에서 익힌 반(半)직관적 패턴으로 결과를 내지만, 왜 동작하는지 설명하지 못하는 경우가 많습니다. 그 결과 시스템은 유지보수가 어렵고 시간이 지나며 서서히 망가지는(decay) 문제를 안습니다. 생성형 도구가 ‘만드는 장벽’을 없앤 만큼, ‘제대로 만드는’ 역량의 격차는 오히려 커집니다.</p><h3>실무 적용</h3><p>핵심은 속도를 살리되 ‘이해와 검증’을 보강하는 것입니다. 에이전트가 무엇을 할 수 있고 어디서 멈추는지, 어떤 데이터·권한에 접근하는지 명시하고, 출력에 대한 검수와 롤백 절차를 함께 두면 직관으로 만든 시스템도 운영 가능한 자산이 됩니다. 또 만든 사람만 아는 ‘암묵적 규칙’을 문서로 남겨 두면 시스템이 시간에 따라 무너지는 것을 늦출 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Four Design Jobs AI Created (So Far)</a> — 비전공자의 AI 제작이 디자인 직무를 어떻게 재편하는지 보완합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Designing For Agentic AI</a> — 자율 에이전트에 통제·동의·책임을 설계하는 실전 UX 패턴을 제시합니다.</li></ul><h3>Wemeet의 관점</h3><p>만드는 일이 쉬워질수록 차별화는 ‘이해하고 책임지는’ 쪽에서 갈립니다. Wemeet은 빠른 실험을 환영하되, 에이전트의 권한·검수·문서화 기준을 먼저 세워 직관으로 만든 결과물을 신뢰할 수 있는 시스템으로 다듬는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/vibe-architects/",
    "tags": [
      "AI",
      "Agents",
      "NoCode"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-22-nvidia-cosmos-3",
    "category": "ai",
    "date": "2026-06-22",
    "title": "엔비디아 ‘코스모스 3’, 물리 AI의 토대",
    "rawTitle": "Welcome NVIDIA Cosmos 3: The First Open Omni-model for Physical AI Reasoning and Action",
    "summary": "엔비디아가 세계 생성·물리 추론·행동 생성을 하나로 묶은 오픈 옴니 모델 ‘코스모스 3’를 공개했습니다. 로봇·자율주행의 토대를 노립니다.",
    "bodyHtml": "<p>엔비디아가 Hugging Face를 통해 오픈 옴니 모델 ‘코스모스 3(Cosmos 3)’를 공개했습니다. 세계 생성, 물리 추론, 행동 생성을 하나의 모델에 통합한 ‘세계 기초 모델(world foundation model)’로, 로봇·자율주행·스마트 공간 같은 ‘물리 AI(physical AI)’의 토대를 노린 것이 핵심입니다.</p><blockquote>\"Cosmos 3 gives you the foundation to simulate and understand the physical world.\"<cite>NVIDIA</cite></blockquote><h3>왜 중요한가</h3><p>지금까지 생성형 AI는 주로 텍스트·이미지 같은 ‘디지털 결과물’에 강했습니다. 코스모스 3는 무게중심을 ‘물리 세계의 이해와 시뮬레이션’으로 옮깁니다. Mixture-of-Transformers 구조로 텍스트·이미지·영상·오디오·행동(action)을 함께 처리해, 물리적으로 그럴듯한 영상을 만들고 다음에 일어날 일을 예측합니다. 효율형 Nano(160억 파라미터)와 대규모 연구용 Super(640억 파라미터) 두 종으로 제공돼, 로봇·자율주행 같은 현실 시스템의 ‘학습용 가상 세계’를 만드는 데 쓰입니다.</p><h3>실무 적용</h3><p>현실에서 데이터를 모으기 어렵거나 위험한 상황(공장 사고, 도로 위 돌발 상황)을 모델이 시뮬레이션으로 생성해, 로봇·자율주행 시스템을 더 싸고 안전하게 훈련시킬 수 있습니다. Hugging Face Diffusers에 통합돼 접근성도 높습니다. 다만 ‘물리적으로 그럴듯하다’가 ‘정확하다’는 아니므로, 도입 시에는 실제 환경 검증과 안전 경계를 함께 설계하는 것이 전제입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://huggingface.co/blog/Hcompany/holo31\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Hugging Face: Holo3.1 — Fast &amp; Local Computer Use Agents</a> — ‘세계를 이해하는’ 모델과 짝을 이루는, 실제로 ‘행동하는’ 에이전트의 진화를 보완합니다.</li><li><a href=\"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-3-5-videos/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Gemini Omni</a> — 멀티모달 ‘세계 이해’ 경쟁의 또 다른 축을 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI의 다음 전장은 화면 속 결과물을 넘어 ‘물리 세계의 이해’로 확장되고 있습니다. Wemeet은 이런 흐름이 디지털 제작에 주는 함의를 먼저 읽고, 시뮬레이션·예측이 ‘그럴듯함’에 그치지 않도록 검증과 책임 경계를 함께 설계하는 접근을 우선합니다.</p>",
    "source": "Hugging Face",
    "sourceUrl": "https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai",
    "tags": [
      "NVIDIA",
      "PhysicalAI",
      "WorldModel"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-21-humanoid-robots-humanity",
    "category": "design",
    "date": "2026-06-21",
    "title": "공장에 들어온 휴머노이드, 인간성을 묻다",
    "rawTitle": "The Impact Of Humanoid Robots On Humanity",
    "summary": "휴머노이드 로봇이 데모를 넘어 공장에 투입됐습니다. 더 사람을 닮을수록 일자리·고립·기만 같은 윤리·설계 질문이 함께 커집니다.",
    "bodyHtml": "<p>Smashing Magazine에 Carrie Webster가 휴머노이드 로봇이 ‘신기한 데모’를 넘어 산업 현장에 실제 투입되는 단계로 들어섰다고 짚었습니다. Figure·Tesla 같은 기업이 이미 공장에서 로봇을 가동하기 시작했고, 합성 피부와 AI의 발전으로 점점 더 사람을 닮아가면서 사회·심리·경제적 질문이 동시에 커지고 있습니다.</p><blockquote>\"로봇 혁명의 목표는 결코 인간을 대체하는 것이 아니라, 우리에게 인간다움을 되돌려주는 것이어야 한다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>이미 현실입니다. Figure의 Figure 02는 BMW 스파턴버그 공장에 수개월간 배치돼 3만 대가 넘는 차량 생산에 기여했고, Realbotix의 ‘Aria’ 같은 고가(약 17.5만 달러) 휴먼라이크 로봇도 등장했습니다. 위험한 노동을 대신하고 고령화에 대응한다는 이점이 분명한 만큼, 대규모 일자리 대체와 인간의 고립, 감시·기만 목적의 악용이라는 위험도 함께 커집니다. 사람과 기계를 눈으로 구분하기 어려워질수록 ‘언캐니 밸리’와 신뢰의 문제가 설계의 한복판으로 들어옵니다.</p><h3>실무 적용</h3><p>디자인·제품 관점의 핵심은 ‘정직한 정체 표시’입니다. 사용자가 지금 상대하는 것이 사람인지 기계인지 분명히 알 수 있게 하고, 동의·책임·통제의 경계를 인터페이스와 운영 규칙에 먼저 설계해야 합니다. 로봇·에이전트가 어떤 행동을 할 수 있고 어디서 사람에게 넘기는지, 무엇을 기록·고지하는지를 명시하면, 자동화의 효율을 취하면서도 기만과 책임 공백을 줄일 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Designing For Agentic AI</a> — 자율 행위자에게 통제·동의·책임을 설계하는 실전 UX 패턴을 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/ai-agents-as-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI Agents as Users</a> — 사람이 아닌 행위자가 인터페이스를 쓰는 환경의 함의를 함께 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>기술의 진보는 멈출 수 없으니, 관건은 ‘무엇을 위해 쓰느냐’를 설계하는 일입니다. Wemeet은 자동화와 로봇이 사람을 밀어내는 도구가 아니라 사람의 시간을 돌려주는 도구가 되도록, 정체 표시와 책임 경계부터 먼저 설계하는 방식을 우선합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/06/impact-humanoid-robots-humanity/",
    "tags": [
      "Robotics",
      "Ethics",
      "AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-21-google-pics-nano-banana",
    "category": "ai",
    "date": "2026-06-21",
    "title": "구글 ‘Pics’, AI 이미지 편집을 ‘연출’로",
    "rawTitle": "Google Pics: a new image creation and editing tool built on Nano Banana",
    "summary": "구글이 Nano Banana 기반 이미지 생성·편집 도구 ‘Pics’를 공개했습니다. 객체 분리·이미지 속 텍스트 편집·협업 캔버스로 정밀한 ‘창작 연출’을 노립니다.",
    "bodyHtml": "<p>구글이 자사 최신 이미지 모델 ‘Nano Banana’를 기반으로 한 이미지 생성·편집 도구 ‘Pics’를 공개했습니다. 빈 캔버스에서 새로 만들든 기존 사진을 고치든, 복잡한 이미지 생성의 번거로움을 줄이고 ‘원하는 대로 정밀하게’ 통제할 수 있게 하는 것이 핵심입니다.</p><blockquote>\"AI로 만드는 일은 주사위 굴리기가 아니라 ‘창작 연출(creative direction)’처럼 느껴져야 한다.\"<cite>Google</cite></blockquote><h3>왜 중요한가</h3><p>생성형 이미지의 가장 큰 약점은 ‘우연성’입니다. 그럴듯한 결과는 나오지만, 원하는 한 부분만 정확히 바꾸기는 어려웠습니다. Pics는 객체 분리(특정 요소만 선택해 이동·크기 조절·변형), 이미지 안 텍스트의 편집·번역(원본 폰트와 디자인 유지), 슬라이드 등 Workspace 통합, 여러 사람이 동시에 작업하는 공유 캔버스를 제공합니다. 무게중심이 ‘한 번에 뽑기’에서 ‘의도대로 다듬기’로 이동하고 있음을 보여줍니다.</p><h3>실무 적용</h3><p>디자인·콘텐츠 팀은 배너·인포그래픽·초기 시안을 한 도구에서 만들고, 텍스트와 객체 단위로 정밀하게 수정할 수 있습니다. 이미지 속 다국어 텍스트 편집은 글로벌 캠페인의 현지화 비용을 크게 줄여 줍니다. 현재 Trusted Tester로 시작해 올여름 Google AI Pro·Ultra 구독자와 Workspace 비즈니스 고객에게 확대될 예정이므로, 도입 전 브랜드 자산·폰트·승인 흐름을 먼저 정리해 두면 전환이 매끄럽습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: 100 things announced at I/O 2026</a> — Pics가 올라탄 올해 구글 AI 발표의 큰 맥락을 보여줍니다.</li><li><a href=\"https://blog.google/products/gemini/updated-image-editing-model/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Nano Banana image editing upgrade</a> — Pics를 떠받치는 이미지 편집 모델의 진화를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>도구가 ‘무작위 생성’에서 ‘연출 가능한 통제’로 갈수록, 사람의 일은 더 명확한 의도와 기준을 정하는 쪽으로 이동합니다. Wemeet은 AI 이미지도 브랜드 가이드와 편집 기준을 먼저 정한 뒤 정밀 통제 도구로 다듬어, 빠르면서도 흔들리지 않는 일관성을 확보하는 방식을 우선합니다.</p>",
    "source": "Google Workspace Blog",
    "sourceUrl": "https://blog.google/products-and-platforms/products/workspace/workspace-updates/",
    "tags": [
      "GoogleAI",
      "ImageEditing",
      "NanoBanana"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-20-cognitive-inclusion-ux-research",
    "category": "design",
    "date": "2026-06-20",
    "title": "UX 리서치에 ‘인지 포용’을 더하라",
    "rawTitle": "The Benefits Of Cognitive Inclusion In UX Research",
    "summary": "인지장애 참가자를 UX 리서치에 함께 부르면 ‘숨은 마찰’이 드러납니다. 한 연구에선 일반 참가자보다 1.8배 많은 문제를 발견했습니다.",
    "bodyHtml": "<p>Smashing Magazine에 접근성 전문가 Kate Kalcevich가 ‘인지적 포용(cognitive inclusion)’을 UX 리서치의 기본값으로 삼자고 제안했습니다. 핵심은 기억·집중·학습에 어려움을 겪는 사용자를 ‘접근성 테스트’에만 부르지 말고, 일반 UX 리서치에 함께 참여시키라는 것입니다. 이들이 겪는 어려움이 사실은 모두의 사용성 문제를 비추는 거울이기 때문입니다.</p><blockquote>\"인지 사용자와의 2번의 세션이 200번처럼 느껴진다 — 그만큼 얻는 통찰의 양이 많기 때문이다.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>세 개 웹사이트를 대상으로 한 비교 연구에서, 인지장애 참가자는 일반 참가자보다 1.8배 많은 문제를 발견하고 1.8배 많은 개선 제안을 내놨습니다. 이들이 짚어내는 이슈는 소수만의 문제가 아닙니다. 노화로 인지 기능이 떨어지는 시니어, 주의력이 분산된 바쁜 성인, 집중에 어려움을 겪는 Z세대까지 — 결국 대다수 사용자에게 영향을 주는 ‘숨은 마찰’을 드러냅니다.</p><h3>실무 적용</h3><p>실무에서는 작게 시작하는 것이 좋습니다. 단 몇 번의 세션만으로도 인지 포용 리서치의 효용을 체감할 수 있습니다. 또 과업 완료율만 보지 말고 ‘감정적 부담’과 ‘정신적 에너지 소모’를 함께 기록하면, 화면이 만들어내는 인지 부하를 정량적으로 다룰 수 있습니다. 인지 사용성 문제는 부하가 임계점을 넘는 순간 접근성 장벽으로 바뀐다는 점을 기억해야 합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/inclusive-design/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Inclusive Design</a> — 능력·배경의 다양성을 설계로 끌어안는 인클루시브 디자인의 원리를 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/accessibility-inclusivity-study-guide/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Accessibility and Inclusivity Study Guide</a> — 접근성·포용성을 실무 체크리스트로 확장하는 학습 자료입니다.</li></ul><h3>Wemeet의 관점</h3><p>‘평균 사용자’를 위한 화면은 사실 누구에게도 꼭 맞지 않습니다. Wemeet은 가장 까다로운 조건의 사용자를 기준점으로 삼으면 결과적으로 모두의 경험이 쉬워진다고 봅니다. 인지 포용을 검수 단계의 옵션이 아니라 리서치의 출발점으로 끌어와, 더 적은 비용으로 더 많은 문제를 미리 잡는 방식을 우선합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/06/benefits-cognitive-inclusion-ux-research/",
    "tags": [
      "UX",
      "Accessibility",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-20-gemini-managed-agents",
    "category": "ai",
    "date": "2026-06-20",
    "title": "구글, 호출 한 번에 도는 ‘매니지드 에이전트’",
    "rawTitle": "Introducing Managed Agents in the Gemini API",
    "summary": "구글이 Gemini API에 ‘매니지드 에이전트’를 도입했습니다. API 호출 한 번으로 추론·도구 사용·코드 실행을 하는 에이전트를 격리된 리눅스 환경에서 띄울 수 있습니다.",
    "bodyHtml": "<p>구글이 Gemini API에 ‘매니지드 에이전트(Managed Agents)’를 도입했습니다. 개발자가 복잡한 인프라를 직접 관리하지 않고도, API 호출 한 번으로 스스로 추론하고 도구를 쓰고 코드를 실행하는 에이전트를 띄울 수 있게 한 것이 핵심입니다. Gemini 3.5 Flash 기반의 Antigravity 에이전트가 이 경험을 떠받칩니다.</p><blockquote>\"With a single call, you can now spin up an agent that reasons, uses tools and executes code in an isolated, ephemeral Linux environment.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>그동안 ‘에이전트를 만든다’는 건 모델보다 인프라 싸움이었습니다. 안전한 실행 환경, 도구 연결, 파일·상태 관리, 웹 접근까지 직접 구축해야 했기 때문입니다. 매니지드 에이전트는 호출 한 번에 격리된 일회성(ephemeral) 리눅스 샌드박스를 띄우고, 그 안에서 에이전트가 계획·도구 호출·코드 실행·웹 브라우징을 수행한 뒤 후속 호출을 위해 파일과 상태를 유지합니다. 경쟁의 무게중심이 ‘모델 성능’에서 ‘에이전트를 얼마나 쉽게 운영하느냐’로 옮겨가고 있음을 보여줍니다.</p><h3>실무 적용</h3><p>팀은 자체 지시·스킬·데이터를 담은 커스텀 에이전트를 만들고, 이를 AGENTS.md·SKILL.md 같은 버전 관리 가능한 파일로 정의할 수 있습니다. 즉 에이전트의 행동 규칙을 코드처럼 리뷰하고 이력으로 남길 수 있다는 뜻입니다. 도입 시에는 샌드박스의 권한 범위, 실행 로그, 그리고 ‘사람이 검수할 지점’을 먼저 정의해 두면, 빠른 자동화와 통제 가능성을 동시에 확보할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/sundar-pichai-io-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: Welcome to the agentic Gemini era</a> — 이번 발표가 올라탄 ‘에이전트 우선’ 전략의 큰 그림을 보여줍니다.</li><li><a href=\"https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: I/O 2026 developer highlights</a> — Antigravity·Gemini API·AI Studio가 어떻게 맞물리는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트가 ‘데모’를 넘어 ‘실제로 일하는’ 단계로 가면, 차별화는 모델이 아니라 운영 설계에서 나옵니다. Wemeet은 에이전트의 권한·검수·롤백 기준을 먼저 설계해, 인프라 부담은 줄이되 결과물의 신뢰는 잃지 않는 자동화를 우선합니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/",
    "tags": [
      "Gemini",
      "Agents",
      "GoogleIO"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-19-design-system-ai-ready",
    "category": "design",
    "date": "2026-06-19",
    "title": "디자인 시스템을 ‘AI가 읽게’ 만들기",
    "rawTitle": "How To Make Your Design System AI-Ready",
    "summary": "AI가 일관된 결과를 내게 하려면, 디자인 결정을 기계가 읽을 수 있는 명세·토큰·감사 규칙으로 남겨야 합니다.",
    "bodyHtml": "<p>Smashing Magazine의 Vitaly Friedman이 ‘AI가 읽을 수 있는 디자인 시스템(AI-ready design system)’을 만드는 법을 정리했습니다. 핵심은 AI에게 ‘예쁘게 만들어 달라’고 부탁하는 게 아니라, 디자인 의사결정 자체를 기계가 참고할 수 있는 형태로 문서화해 두는 것입니다. 도구가 똑똑해져도 기준이 없으면 결과는 흔들립니다.</p><blockquote>\"AI cannot magically resolve technical debt or design debt without proper guidance.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>AI 프로토타이핑이 빨라질수록, 입력으로 주는 ‘맥락의 품질’이 결과물의 일관성을 좌우합니다. 하드코딩된 값, 빠진 상태(state), 분리된 인스턴스 같은 디자인 부채가 그대로 남아 있으면 AI는 그 혼란을 증폭해 재생산합니다. 즉 시스템을 정돈하는 일이 곧 AI 출력 품질을 설계하는 일이 됩니다.</p><h3>실무 적용</h3><p>글은 세 겹의 접근을 권합니다. ①마크다운 가이드라인 같은 ‘스펙 파일’로 결정을 문서화하고, ②색·간격·타이포를 미리 정의한 ‘토큰 레이어’를 두며, ③FigmaLint 같은 감사 도구로 불일치를 자동 점검하는 것입니다. Atlassian·Carbon·Nordhealth처럼 AI-ready 디자인 시스템을 공개한 사례를 참고해, 우리 팀의 규칙부터 ‘읽을 수 있게’ 적어 두는 것이 출발점입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 디자인 결정을 명세화하는 것이 AI ‘맥락 설계’와 어떻게 맞물리는지 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Four Design Jobs AI Created (So Far)</a> — 시스템·기준을 다듬는 일이 새 디자인 직무로 부상하는 흐름을 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI가 화면을 빨리 그려줄수록, 사람이 할 일은 ‘무엇이 옳은가’를 명세로 남기는 쪽으로 이동합니다. Wemeet은 결과물을 양산하기 전에 토큰·상태·예외 규칙부터 문서화해, 도구가 바뀌어도 흔들리지 않는 일관성을 먼저 확보하는 방식을 우선합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/06/how-make-design-system-ai-ready/",
    "tags": [
      "DesignSystem",
      "AI",
      "DesignOps"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-19-chatgpt-health-intelligence",
    "category": "ai",
    "date": "2026-06-19",
    "title": "ChatGPT, ‘건강 답변’ 정확도 끌어올렸다",
    "rawTitle": "Improving health intelligence in ChatGPT",
    "summary": "GPT-5.5 Instant이 건강 평가에서 프런티어 모델급 성능에 도달했습니다. 260여 명 의사 네트워크가 70만 건 답변을 검수했습니다.",
    "bodyHtml": "<p>OpenAI가 ChatGPT의 ‘건강 인텔리전스(health intelligence)’를 크게 끌어올렸다고 밝혔습니다. 일상 웰니스 질문부터 복잡한 임상 상황까지, 사람들이 실제로 건강을 물어보는 맥락에서 더 정확하고 신중하게 답하도록 기본 모델을 개선한 것이 핵심입니다.</p><blockquote>\"GPT-5.5 Instant은 HealthBench Professional을 비롯한 건강 평가 전반에서 최신 프런티어 모델에 준하는 성능에 도달했습니다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI에 따르면 기본 모델인 GPT-5.5 Instant가 HealthBench Professional 등 건강 평가 묶음에서 직전 GPT-5.3 Instant보다 크게 향상돼, 최신 프런티어 모델에 준하는 수준에 올라섰습니다. 더 중요한 건 ‘사람의 검증’을 품질의 축으로 삼았다는 점입니다. 60개국·49개 언어·26개 진료과에 걸친 260여 명의 의사 네트워크가 70만 건 이상의 모델 응답을 검토해, 답변 방식 자체를 다듬었습니다.</p><h3>실무 적용</h3><p>건강처럼 위험이 큰 영역은 ‘빠른 답’보다 ‘틀리지 않는 답’과 ‘한계의 고지’가 핵심입니다. 업무에 AI를 붙일 때도 같은 원칙이 통합니다. 고위험 질의에는 전문가 검수 루프를 두고, 모델이 어디까지 책임지고 어디서 사람에게 넘길지 경계를 먼저 정의하면 신뢰를 지키면서 자동화 범위를 넓힐 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/gpt-5-5-instant/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: GPT-5.5 Instant</a> — 이번 건강 성능 향상이 올라탄 기본 모델 업데이트의 전반을 함께 보여줍니다.</li><li><a href=\"https://openai.com/index/introducing-openai-partner-network/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Introducing the OpenAI Partner Network</a> — AI를 산업 현장에 안전하게 ‘적용’하는 생태계 전략을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>모델 경쟁의 무게중심이 ‘얼마나 똑똑한가’에서 ‘얼마나 신뢰할 수 있게 검증됐는가’로 이동하고 있습니다. Wemeet은 AI를 도입할 때 전문가 검수 절차와 책임 경계를 먼저 설계해, 빠르면서도 신뢰를 잃지 않는 자동화를 만드는 접근을 택합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/improving-health-intelligence-in-chatgpt/",
    "tags": [
      "OpenAI",
      "ChatGPT",
      "Health"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-18-probabilistic-design",
    "category": "design",
    "date": "2026-06-18",
    "title": "불확실성을 설계하라: ‘확률적 디자인’",
    "rawTitle": "Designing With Uncertainty: How AI Supercharges Probabilistic Thinking",
    "summary": "AI는 ‘추정’을 내놓는데 인터페이스는 ‘확정’처럼 보여줍니다. 확률을 그대로 다루는 ‘확률적 디자인’이 새 기준으로 떠오릅니다.",
    "bodyHtml": "<p>Smashing Magazine에 HubSpot의 시니어 프로덕트 디자이너 Pratik Joglekar가 ‘확률적 디자인(probabilistic design)’을 제안했습니다. 핵심은 AI가 불확실성을 새로 만든 게 아니라, 늘 존재하던 불확실성을 더는 무시할 수 없게 만들었다는 인식의 전환입니다. 확률적으로 동작하는 시스템을 결정론적 인터페이스로 감싸는 순간 위험이 생깁니다.</p><blockquote>\"AI has not introduced uncertainty into our world; it has simply made the uncertainty that was always there impossible to ignore.\"<cite>Smashing Magazine</cite></blockquote><h3>왜 중요한가</h3><p>AI는 ‘가능성 높은 답’을 제시하지만, 인터페이스가 이를 ‘사실’처럼 보여주면 사용자와 조직은 그 추정을 확정으로 받아들여 행동합니다. 확률을 확실성으로 둔갑시키는 이 간극이 바로 신뢰가 무너지는 지점입니다. 좋은 설계는 우연한 정답이 아니라, 가능한 결과의 범위를 가늠하고 가치가 가장 큰 경로를 고르는 일입니다.</p><h3>실무 적용</h3><p>인터페이스에 신뢰도(confidence)를 드러내고, 사람 지원으로 넘어가는 폴백 경로와 ‘AI 생성’ 라벨을 명시하면 추정이 확정으로 오인되는 일을 줄일 수 있습니다. ‘좋은 아이디어=성공, 익숙한 아이디어=실패’ 같은 이분법을 버리고 변형·신뢰구간·엣지 케이스를 함께 검토하며, 실험은 정답을 확인하는 절차가 아니라 ‘불확실성을 줄이는’ 도구로 재정의하는 것이 효과적입니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-agents-as-users/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: AI Agents as Users</a> — 사람뿐 아니라 에이전트도 인터페이스를 쓰는 환경에서 불확실성 설계가 왜 더 중요해지는지 보완합니다.</li><li><a href=\"https://www.nngroup.com/articles/context-architecture/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: Context Architecture</a> — 확률적 출력을 안정시키려면 맥락 구조 설계가 함께 가야 함을 보여줍니다.</li></ul><h3>Wemeet의 관점</h3><p>AI를 화면에 얹을 때 가장 흔한 실수는 ‘그럴듯한 추정’을 ‘확정된 사실’처럼 보여주는 것입니다. Wemeet은 결과의 확신도와 한계를 사용자에게 정직하게 드러내고, 사람이 개입할 지점을 미리 설계해 ‘빠르되 오해를 만들지 않는’ 인터페이스를 우선합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/06/designing-uncertainty-how-ai-supercharges-probabilistic-thinking/",
    "tags": [
      "UX",
      "AI",
      "ProbabilisticDesign"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-18-gpt-5-5-instant",
    "category": "ai",
    "date": "2026-06-18",
    "title": "OpenAI, 기본 모델 ‘GPT-5.5 Instant’ 공개",
    "rawTitle": "GPT-5.5 Instant: smarter, clearer, and more personalized",
    "summary": "ChatGPT 기본 모델이 더 똑똑·정확해지고 답변은 더 짧고 명료해졌습니다. 환각도 크게 줄고 메모리 사용 내역을 직접 확인·삭제할 수 있습니다.",
    "bodyHtml": "<p>OpenAI가 ChatGPT의 기본 모델을 ‘GPT-5.5 Instant’로 업데이트했습니다. 더 똑똑하고 정확해진 동시에 답변은 더 간결하고 명료해진 것이 특징으로, 일상적인 대화에서 곧바로 체감되는 ‘실사용 품질’에 초점을 맞췄습니다.</p><blockquote>\"ChatGPT의 기본 모델을 더 똑똑하고 정확하게, 답변은 더 명료하고 간결하게 만들었습니다.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>OpenAI에 따르면 GPT-5.5 Instant는 이전보다 단어를 30.2%, 줄 수를 29.2% 줄여 군더더기 없이 답합니다. 특히 의료·법률·금융처럼 정확도가 중요한 고위험 프롬프트에서 환각(허위 주장)이 GPT-5.3 Instant 대비 52.5% 감소했다고 밝혔습니다. ‘많이 말하는 모델’이 아니라 ‘틀리지 않고 핵심만 말하는 모델’로 무게중심이 이동한 셈입니다.</p><h3>실무 적용</h3><p>기본 모델 교체라 별도 설정 없이도 답변의 길이·정확도 변화가 곧장 체감됩니다. 또한 이번 업데이트로 ‘메모리 소스(memory sources)’ 컨트롤이 모든 모델에 도입돼, 응답이 어떤 맥락(저장된 메모리·과거 대화 등)을 참고했는지 확인하고 낡은 정보를 직접 삭제·수정할 수 있습니다. 업무에 도입할 때는 이 가시성을 활용해 개인정보·맥락 거버넌스 기준을 함께 정해 두는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/introducing-gpt-5-5/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Introducing GPT-5.5</a> — Instant 라인이 속한 GPT-5.5 제품군 전반의 방향을 함께 보여줍니다.</li><li><a href=\"https://openai.com/index/gpt-5-1/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: GPT-5.1 — A smarter, more conversational ChatGPT</a> — ‘대화 품질’ 개선이 이어져 온 흐름을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>모델 경쟁의 축이 ‘얼마나 많이 생성하나’에서 ‘얼마나 틀리지 않고 간결하게 답하나’로 옮겨가고 있습니다. Wemeet은 AI를 업무에 붙일 때 답변의 간결성·정확성과 함께 ‘무슨 맥락을 참고했는지’를 검증 가능한 형태로 남겨, 빠르면서도 신뢰할 수 있는 자동화를 설계하는 접근을 택합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/gpt-5-5-instant/",
    "tags": [
      "OpenAI",
      "ChatGPT",
      "GPT"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-17-context-architecture",
    "category": "design",
    "date": "2026-06-17",
    "title": "AI를 위한 정보설계 ‘컨텍스트 아키텍처’",
    "rawTitle": "Context Architecture",
    "summary": "AI 에이전트가 자율적으로 일하는 시대에는 ‘무엇을 말하는가’보다 ‘어떤 환경에서 사고하게 할 것인가’를 설계하는 정보설계가 핵심이 됩니다.",
    "bodyHtml": "<p>NN/g는 정보 아키텍처(IA)의 원리를 AI 시스템에 적용하는 ‘컨텍스트 아키텍처(context architecture)’라는 개념을 제시했습니다. 에이전트가 여러 단계를 거쳐 자율적으로 행동하는 환경에서는, 화면에 보이는 결과물보다 모델이 참고하는 지시·지식·도구·메모리를 어떻게 구조화하느냐가 품질을 좌우한다는 관점입니다.</p><blockquote>\"We are designing the environment in which it thinks and acts.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>프롬프트 한 줄을 잘 쓰는 것만으로는 자율 에이전트의 일관성을 보장할 수 없습니다. 모델이 어떤 정보를 권위 있는 출처로 삼고, 무엇을 기억하고 언제 꺼내 쓰는지를 설계하지 않으면 모호함이 누적돼 결과가 흔들립니다. 정보를 구조화하는 일이 곧 AI의 행동을 설계하는 일이 된 것입니다.</p><h3>실무 적용</h3><p>컨텍스트를 우선순위에 따라 위계적으로 정리하면(승인된 정책을 팀 메모 위에, 현행 워크플로를 폐기된 절차 위에) 모델이 신뢰할 출처를 더 잘 식별합니다. 또 도구·기능의 라벨을 ‘credential-recovery’ 같은 내부 용어가 아니라 ‘비밀번호 재설정’처럼 사용자의 언어로 맞추면 도구 선택 정확도가 올라가고, 무엇을 기억·인덱싱·회수할지 명시적 메모리 규칙을 두면 정보 과부하를 줄일 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/ai-era-critique/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Core Skill of Design in the AI Era — Critique</a> — 구조화된 컨텍스트를 ‘무엇으로 평가할지’의 비평 역량과 함께 봐야 합니다.</li><li><a href=\"https://www.nngroup.com/articles/design-jobs-ai-created/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: The Four Design Jobs AI Created (So Far)</a> — AI 시대에 디자이너 역할이 어떻게 분화하는지 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트 기반 제작이 늘수록 경쟁력은 모델 자체가 아니라 ‘맥락 설계 능력’에서 갈립니다. Wemeet은 결과물을 만들기 전에 어떤 정보를 권위 있는 기준으로 둘지, 무엇을 기억하게 할지부터 구조화해 자동화의 일관성을 확보하는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/context-architecture/",
    "tags": [
      "InformationArchitecture",
      "AI",
      "UX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-17-openai-acquires-ona",
    "category": "ai",
    "date": "2026-06-17",
    "title": "OpenAI, 클라우드 에이전트 기업 ‘Ona’ 인수",
    "rawTitle": "OpenAI to acquire Ona",
    "summary": "OpenAI가 안전한 클라우드 실행·오케스트레이션 기술을 가진 Ona를 인수해, 단일 기기를 넘어 기업 클라우드에서 장시간 동작하는 에이전트로 Codex를 확장합니다.",
    "bodyHtml": "<p>OpenAI가 클라우드 실행·오케스트레이션 기술을 보유한 Ona를 인수한다고 발표했습니다. 핵심은 코드 에이전트 ‘Codex’를 단일 기기나 하나의 세션에 묶인 작업에서 벗어나게 해, 기업이 자사 클라우드 안에서 장시간 동작하는 에이전트를 안전하게 운영하도록 만드는 데 있습니다.</p><blockquote>\"Bringing Ona to OpenAI expands Codex beyond work tied to a single device or active session.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>이번 인수는 AI 경쟁의 무게중심이 모델 성능에서 ‘운영 인프라’로 이동하고 있음을 보여줍니다. Ona는 약 200만 명의 개발자가 안전하고 재현 가능한 클라우드 환경에서 일하도록 도와온 회사로, 고객이 통제하는(customer-controlled) 실행 모델을 통해 데이터·보안 경계를 조직이 쥔 채로 에이전트를 프로덕션에 투입할 수 있게 합니다.</p><h3>실무 적용</h3><p>실무에서는 ‘데모는 되는데 운영은 안 되는’ 간극을 메우는 것이 관건입니다. 에이전트가 조직 클라우드 안에서 돌고 지능과 오케스트레이션만 외부에서 제공되는 구조라면, 보안 검토를 통과하면서도 장시간 자동화를 돌릴 수 있습니다. 도입 시에는 실행 환경의 권한·로그·롤백 기준을 먼저 정의해 두는 것이 안전합니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://openai.com/index/dell-codex-enterprise-partnership/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Dell partnership to bring Codex to enterprise environments</a> — 온프레미스·하이브리드까지 Codex를 넓히는 흐름을 함께 보여줍니다.</li><li><a href=\"https://openai.com/index/agentic-ai-foundation/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Agentic AI Foundation under the Linux Foundation</a> — 에이전트 생태계의 표준·거버넌스 방향을 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>에이전트가 ‘작업을 실제로 수행’하는 단계로 가면, 차별화는 모델이 아니라 안전한 도입·운영 설계에서 나옵니다. Wemeet은 자동화를 도입할 때 보안 경계와 검수 절차를 먼저 설계해, 빠르되 신뢰할 수 있는 결과물 운영 체계를 만드는 접근을 택합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/openai-to-acquire-ona/",
    "tags": [
      "OpenAI",
      "Codex",
      "Agents"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-16-ai-era-critique",
    "category": "design",
    "date": "2026-06-16",
    "title": "AI 시대 디자인의 핵심 역량은 ‘비평’",
    "rawTitle": "The Core Skill of Design in the AI Era: Critique",
    "summary": "AI는 같은 입력에도 결과가 달라집니다. 명세를 적는 대신 ‘무엇이 좋은가’를 정의하는 비평 능력이 디자이너의 핵심 역량으로 떠오릅니다.",
    "bodyHtml": "<p>NN/g는 AI 시대의 디자인 업무가 ‘정답 명세’보다 ‘품질 판단’ 중심으로 이동하고 있다고 짚습니다. 모델이 비결정적으로 출력을 내놓는 환경에서는 결과물을 어떻게 평가할지 먼저 합의하는 팀이 실제 품질을 가져갑니다.</p><blockquote>\"In an AI era, critique is becoming a core design skill.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>기존 UX 프로세스는 요구사항을 명확히 정의하면 유사한 결과가 반복된다는 전제에 기대 왔습니다. 하지만 생성형 AI는 같은 프롬프트에서도 결과 편차가 크기 때문에, 팀의 경쟁력은 구현 속도보다 평가 기준의 정교함에서 갈리게 됩니다.</p><h3>실무 적용</h3><p>디자인 리뷰에 ‘좋다/나쁘다’ 감상평만 남기지 말고, 브랜드 일치성·정보 전달력·접근성 같은 체크 항목을 명시적으로 운영하는 것이 효과적입니다. 또한 모델 변경 시 동일 과제를 재실행해 품질 회귀를 기록하면, 산출물 일관성을 훨씬 안정적으로 유지할 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://www.nngroup.com/articles/state-of-ux-2026/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Nielsen Norman Group: State of UX 2026</a> — UX 성숙기에 필요한 전략 중심 설계를 함께 설명합니다.</li><li><a href=\"https://www.smashingmagazine.com/2026/04/production-ready-becomes-design-deliverable-ux/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Smashing Magazine: Production-ready Design Deliverable</a> — AI 도입 이후 디자인 역할 재정의 이슈를 보완합니다.</li></ul><h3>Wemeet의 관점</h3><p>AI 제작 파이프라인의 핵심은 프롬프트보다 평가 체계입니다. Wemeet은 제작 전에 품질 기준표를 먼저 합의하고, 결과물을 그 기준으로 검수해 ‘빠르게 만들되 흔들리지 않는’ 결과를 만드는 방식을 우선합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-era-critique/",
    "tags": [
      "AI",
      "Critique",
      "DesignProcess"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-16-gemini-omni-3-5-flash",
    "category": "ai",
    "date": "2026-06-16",
    "title": "구글, 멀티모달 생성 모델 ‘Gemini Omni’ 공개",
    "rawTitle": "Watch 9 Google videos of Gemini Omni and Gemini 3.5 Flash",
    "summary": "이미지·오디오·영상·텍스트를 한꺼번에 입력받아 영상을 만들고 대화로 편집하는 Gemini Omni와, 더 빠른 Gemini 3.5 Flash가 공개됐습니다.",
    "bodyHtml": "<p>구글은 I/O 2026에서 Gemini Omni와 Gemini 3.5 Flash를 함께 제시하며, 멀티모달 생성과 응답 속도를 동시에 끌어올리는 전략을 분명히 했습니다. 핵심은 ‘많이 생성하는 능력’이 아니라 생성-편집-반복을 대화형으로 연결하는 작업 경험의 전환입니다.</p><blockquote>\"Gemini Omni and Gemini 3.5 Flash bring faster multimodal creation and editing workflows.\"<cite>Google Blog</cite></blockquote><h3>왜 중요한가</h3><p>텍스트 기반 모델 경쟁에서 벗어나 이미지·오디오·영상이 한 흐름에서 결합되면, 콘텐츠 제작의 병목이 기획 단계로 이동합니다. 즉 기술 우위만으로는 차별화가 어렵고, 어떤 맥락과 메시지로 결과물을 엮는지가 성과를 좌우하게 됩니다.</p><h3>실무 적용</h3><p>실무에서는 초기 시안 제작, 짧은 프로모션 영상 생성, 피드백 반영까지를 한 세션에서 반복하는 워크플로를 설계하는 것이 중요합니다. Flash 계열의 속도 이점은 AB 테스트와 빠른 변형 제작에서 특히 유효하므로, 캠페인 운영팀과 디자인팀의 협업 속도를 크게 높일 수 있습니다.</p><h3>교차 참고</h3><ul><li><a href=\"https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Google Blog: 100 things announced at I/O 2026</a> — Omni/Flash 발표가 전체 AI 전략에서 어떤 위치인지 맥락을 제공합니다.</li><li><a href=\"https://openai.com/news/product-releases/\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">OpenAI: Product releases</a> — 경쟁사 업데이트와 비교해 멀티모달·속도 경쟁의 방향을 확인할 수 있습니다.</li></ul><h3>Wemeet의 관점</h3><p>도구가 고도화될수록 경쟁력은 ‘얼마나 잘 만들었는가’보다 ‘무엇을 만들기로 결정했는가’에서 나옵니다. Wemeet은 멀티모달 도구를 제작 가속 장치로 활용하되, 브랜드 맥락과 편집 기준을 선행 설계해 결과물의 밀도를 확보하는 접근을 택합니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-3-5-videos/",
    "tags": [
      "Gemini",
      "Multimodal",
      "GoogleIO"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-15-state-of-ux-2026",
    "category": "design",
    "date": "2026-06-15",
    "title": "State of UX 2026: 더 깊게 설계해 차별화하라",
    "rawTitle": "State of UX 2026: Design Deeper to Differentiate",
    "summary": "해고·채용 동결·AI 과열을 지나 UX가 안정기에 접어들고 있습니다. 이제 관건은 차별화와 비즈니스 임팩트입니다.",
    "bodyHtml": "<p>NN/g의 State of UX 2026 리포트는 UX 조직이 불확실성 구간을 지나 다시 전략 중심으로 이동하고 있음을 보여줍니다. 단순 사용성 개선을 넘어, 제품 차별화와 비즈니스 결과를 동시에 설명하는 설계가 새 기준으로 부상하고 있습니다.</p><blockquote>\"Design deeper to differentiate.\"<cite>Nielsen Norman Group</cite></blockquote><h3>왜 중요한가</h3><p>생성형 도구가 보편화되면서 표면적인 UI 완성도는 빠르게 평준화되고 있습니다. 결국 경쟁력은 화면의 미려함보다 문제 정의의 깊이, 사용자 맥락 해석, 그리고 비즈니스 목표와의 정렬에서 갈리게 됩니다.</p><h3>실무 적용</h3><p>실무에서는 기획 초기부터 핵심 지표(전환, 리텐션, 문의 전환율 등)를 명시하고, 디자인 의사결정이 어떤 지표를 개선하려는지 연결해 설명해야 합니다. 또한 사용자 세그먼트별 과업 흐름을 분리해 설계하면 ‘평균 사용자용 화면’의 한계를 줄일 수 있습니다.</p><h3>Wemeet의 관점</h3><p>Wemeet은 결과물이 예쁜지보다, 고객의 사업 목표에 어떤 변화를 만들지부터 검증합니다. 디자인 산출물을 전략 문서와 함께 제시해 의사결정의 근거를 명확히 만드는 것이 장기적으로 더 큰 성과를 만든다고 봅니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/state-of-ux-2026/",
    "tags": [
      "UX",
      "Strategy",
      "Trends"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-13-openai-product-updates",
    "category": "ai",
    "date": "2026-06-13",
    "title": "OpenAI 제품 업데이트: GPT-5.5·이미지 2.0·메모리 ‘Dreaming’",
    "rawTitle": "OpenAI Newsroom Product releases",
    "summary": "더 똑똑해진 GPT-5.5, 텍스트 렌더링·다국어가 개선된 ChatGPT Images 2.0, 맥락을 더 잘 유지하는 새 메모리 ‘Dreaming’이 공개됐습니다.",
    "bodyHtml": "<p>OpenAI의 최근 릴리스는 모델 성능 향상 자체보다, 실제 제작/운영 환경에서 바로 체감되는 기능 고도화에 초점을 맞추고 있습니다. 특히 텍스트 렌더링이 강화된 이미지 생성과 장기 맥락을 보존하는 메모리 개선은 실무 전환 속도를 크게 높이는 요소입니다.</p><blockquote>\"Our latest releases focus on making advanced AI more useful in real work.\"<cite>OpenAI</cite></blockquote><h3>왜 중요한가</h3><p>AI 도구의 경쟁은 이제 데모 품질을 넘어 운영 안정성과 재사용성으로 이동했습니다. 한 번 잘 만드는 것보다, 팀 전체가 반복 가능한 품질로 계속 만들 수 있는지가 서비스 경쟁력을 좌우하게 됩니다.</p><h3>실무 적용</h3><p>콘텐츠 팀은 이미지 텍스트 렌더링 개선을 활용해 배너/썸네일 제작 반복 비용을 줄일 수 있고, CS/세일즈 팀은 메모리 강화를 통해 맥락 단절을 줄인 응대 흐름을 설계할 수 있습니다. 동시에 모델 업데이트 시 프롬프트 템플릿과 검수 기준을 함께 관리해야 품질 변동을 최소화할 수 있습니다.</p><h3>Wemeet의 관점</h3><p>새 기능을 빠르게 도입하는 것만으로는 차별화가 어렵습니다. Wemeet은 도구 업데이트를 업무 프로세스 재설계와 함께 적용해, 체감 생산성과 결과물 일관성을 동시에 확보하는 방식으로 운영합니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/news/product-releases/",
    "tags": [
      "OpenAI",
      "GPT",
      "ChatGPT"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-12-production-ready-deliverable",
    "category": "design",
    "date": "2026-06-12",
    "title": "‘프로덕션 레디’가 디자인 산출물이 될 때",
    "rawTitle": "The UX Designer’s Nightmare: When “Production-Ready” Becomes A Design Deliverable",
    "summary": "디자인과 엔지니어링의 경계가 흐려지며 디자이너에게 ‘바로 구현 가능한’ 산출물이 요구됩니다. 무엇을 얻고 무엇을 잃는가.",
    "bodyHtml": "<p>AI 도구의 확산으로 디자이너가 ‘바로 프로덕션에 올릴 수 있는’ 산출물까지 책임지는 사례가 늘고 있습니다. 디자인과 엔지니어링의 경계가 흐려지면서 역할의 정의 자체가 흔들리는 중입니다.</p><p>속도와 효율은 분명한 이득이지만, 디자이너가 ‘사용자 경험의 수호자’라는 본질을 놓칠 위험도 함께 커집니다. 무엇을 자동화하고 무엇을 끝까지 지킬지 선택이 중요해집니다.</p><p>Wemeet의 관점: 도구가 산출물을 빠르게 만들어줄수록, 사람은 ‘왜 이렇게 설계했는가’를 지키는 역할에 집중해야 합니다. 의도 없는 빠른 결과물은 오히려 부채가 됩니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/04/production-ready-becomes-design-deliverable-ux/",
    "tags": [
      "UX",
      "DesignOps",
      "AI"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-10-google-io-2026-recap",
    "category": "ai",
    "date": "2026-06-10",
    "title": "한눈에 보는 Google I/O 2026: AI 발표 총정리",
    "rawTitle": "100 things we announced at Google I/O 2026",
    "summary": "구글이 I/O 2026에서 발표한 100가지를 정리한 종합 글. 검색의 AI 에이전트화부터 개발 도구까지 올해 방향을 한 번에 볼 수 있습니다.",
    "bodyHtml": "<p>구글이 I/O 2026에서 공개한 발표를 100가지로 정리했습니다. 모델·검색·생산성 도구·개발 플랫폼까지 폭넓게 걸쳐 있어, 올해 구글 AI의 큰 그림을 빠르게 파악하기 좋은 자료입니다.</p><p>흐름의 공통점은 ‘에이전트’입니다. 검색이 단순 응답을 넘어 사용자를 대신해 행동하는 방향으로 이동하고, 개발 도구 역시 코드를 쓰는 보조에서 직접 작업을 수행하는 에이전트로 진화하고 있습니다.</p><p>Wemeet의 관점: 검색이 에이전트화되면 ‘노출’의 문법도 바뀝니다. 구조화된 데이터와 명확한 정보 설계가 곧 AI 검색 가시성으로 직결되므로, 사이트 설계 단계에서부터 대비할 가치가 있습니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/",
    "tags": [
      "GoogleIO",
      "AIAgents",
      "Search"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-09-ai-for-ux-getting-started",
    "category": "design",
    "date": "2026-06-09",
    "title": "UX 실무에 AI 들이기: 시작하는 법",
    "rawTitle": "AI for UX: Getting Started",
    "summary": "리서치 분석부터 아이디에이션까지, AI를 ‘생각의 파트너’로 활용하되 해석과 비판적 사고는 사람이 쥐는 균형을 제안합니다.",
    "bodyHtml": "<p>NN/g는 UX 업무에 AI를 도입하는 출발점을 정리했습니다. 리서치 분석, 아이디어 발산, 반복 작업 보조 등에서 AI가 유용하지만, ‘무엇을 맡기고 무엇을 사람이 쥘지’의 기준이 먼저라는 점을 강조합니다.</p><p>핵심은 AI를 ‘생각의 파트너’로 쓰되, 최종 해석과 판단·비판적 사고는 사람이 유지하는 것입니다. 자동화가 통찰을 대체하는 순간 결과의 신뢰가 무너지기 때문입니다.</p><p>Wemeet의 관점: AI는 리서치·기획의 ‘초안 속도’를 끌어올리는 데 특히 강합니다. 우리는 그 시간을 아껴 고객 맥락 해석과 의사결정에 더 쓰는 방식으로 활용합니다.</p>",
    "source": "Nielsen Norman Group",
    "sourceUrl": "https://www.nngroup.com/articles/ai-ux-getting-started/",
    "tags": [
      "UX",
      "AI",
      "Research"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-06-google-antigravity-agents",
    "category": "ai",
    "date": "2026-06-06",
    "title": "코드를 쓰는 AI에서 ‘행동하는 에이전트’로 — 구글 Antigravity",
    "rawTitle": "I/O 2026 developer highlights: Antigravity, Gemini API, AI Studio",
    "summary": "구글이 에이전트-우선 개발 플랫폼 Antigravity를 고도화했습니다. 작성을 돕던 AI에서, 직접 작업을 수행하는 에이전트로의 전환이 핵심입니다.",
    "bodyHtml": "<p>구글이 에이전트-우선(agent-first) 개발 플랫폼 ‘Antigravity’의 고도화를 발표했습니다. Gemini 3.5 Flash가 이 위에서 동작하며, Gemini API·AI Studio·Android Studio를 통해 폭넓게 제공됩니다.</p><p>메시지는 분명합니다. AI가 ‘코드 작성 보조’를 넘어 ‘작업을 수행하는 에이전트’로 이동하고 있다는 것. 개발 워크플로 자체가 사람이 지시하고 에이전트가 실행하는 구조로 재편되는 중입니다.</p><p>Wemeet의 관점: 제작 생산성은 올라가지만, 품질·일관성·보안 검증은 더 중요해집니다. 에이전트가 만든 결과를 신뢰 가능하게 검수하는 프로세스를 갖춘 팀이 결국 앞섭니다.</p>",
    "source": "Google Blog",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/",
    "tags": [
      "Agents",
      "DevTools",
      "Gemini"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-05-persuasive-design-ten-years",
    "category": "design",
    "date": "2026-06-05",
    "title": "설득적 디자인, 10년 후",
    "rawTitle": "Persuasive Design: Ten Years Later",
    "summary": "사용자를 움직이는 설득적 디자인이 10년 사이 어떻게 변했는지 짚습니다. 다크패턴 논쟁과 윤리적 설계의 경계가 화두입니다.",
    "bodyHtml": "<p>Smashing Magazine이 ‘설득적 디자인(persuasive design)’의 지난 10년을 되짚었습니다. 사용자의 행동을 유도하는 기법들이 어떻게 정교해졌고, 동시에 어떤 윤리적 논쟁을 불러왔는지 정리합니다.</p><p>전환율을 높이는 설계와 사용자를 기만하는 ‘다크패턴’의 경계는 점점 더 민감해지고 있습니다. 단기 지표를 위한 압박이 장기 신뢰를 갉아먹는다는 인식이 확산되는 흐름입니다.</p><p>Wemeet의 관점: 좋은 설득은 속임이 아니라 ‘이해를 돕는 안내’입니다. 신뢰를 지키는 설계가 결국 재방문과 브랜드 가치를 만든다는 원칙을 우리는 우선합니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/03/persuasive-design-ten-years-later/",
    "tags": [
      "UX",
      "Ethics",
      "Conversion"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-03-openai-devday-2026",
    "category": "ai",
    "date": "2026-06-03",
    "title": "OpenAI, 개발자 컨퍼런스 ‘DevDay 2026’ 예고",
    "rawTitle": "Announcing OpenAI DevDay 2026",
    "summary": "OpenAI가 연례 개발자 행사 DevDay 2026을 9월 29일 샌프란시스코에서 연다고 발표했습니다. 올해 플랫폼 방향을 가늠할 자리입니다.",
    "bodyHtml": "<p>OpenAI가 연례 개발자 컨퍼런스 ‘DevDay 2026’을 9월 29일 샌프란시스코에서 개최한다고 예고했습니다. 매년 신규 API·모델·플랫폼 기능이 공개되는 자리라, 한 해의 개발 생태계 방향을 읽는 기준점이 됩니다.</p><p>최근 OpenAI가 기업용 배포와 에이전트, 메모리 등에 무게를 싣고 있는 만큼, 올해도 ‘실무 적용’과 ‘에이전트 워크플로’가 주요 화두가 될 가능성이 큽니다.</p><p>Wemeet의 관점: 플랫폼 발표 일정은 프로젝트 로드맵과 맞물립니다. 신기능 출시 시점을 미리 파악해 두면, 고객 제안에 ‘최신성’이라는 무기를 더할 수 있습니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/devday-2026/",
    "tags": [
      "OpenAI",
      "DevDay",
      "Platform"
    ],
    "thumb": ""
  },
  {
    "id": "2026-06-02-practical-guide-design-principles",
    "category": "design",
    "date": "2026-06-02",
    "title": "팀을 한 방향으로: 디자인 원칙 실전 가이드",
    "rawTitle": "A Practical Guide To Design Principles",
    "summary": "디자인 원칙은 장식이 아니라 팀을 공동의 목적으로 결집시키는 도구입니다. 참고·예시·방법을 함께 정리한 실전 가이드.",
    "bodyHtml": "<p>Smashing Magazine이 디자인 원칙을 실무에서 어떻게 세우고 쓰는지 정리한 가이드를 공개했습니다. 디자인 원칙은 멋진 문구가 아니라, 팀을 ‘공동의 목적’으로 모으고 조직의 가치를 문서화하는 도구라는 관점입니다.</p><p>참고 사례·예시·방법을 빠르게 찾아볼 수 있게 구성해, 원칙을 만들고 실제 의사결정에 적용하는 과정을 돕습니다. 추상적 슬로건을 넘어 ‘판단 기준’으로 작동하게 하는 것이 핵심입니다.</p><p>Wemeet의 관점: 협업하는 팀이 같은 단어로 같은 판단을 내릴 수 있을 때 결과물의 일관성이 생깁니다. 프로젝트 초기에 원칙을 합의하는 일은 가장 저렴한 품질 투자입니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/04/practical-guide-design-principles/",
    "tags": [
      "DesignPrinciples",
      "Team",
      "Process"
    ],
    "thumb": ""
  },
  {
    "id": "2026-05-30-openai-deployment-company",
    "category": "ai",
    "date": "2026-05-30",
    "title": "OpenAI, 기업 도입 전담 ‘Deployment Company’ 출범",
    "rawTitle": "OpenAI launches the OpenAI Deployment Company",
    "summary": "기업이 AI를 실제로 구축·도입하도록 돕는 전담 조직을 신설했습니다. 프런티어 모델을 현장에 심는 ‘적용’ 단계에 힘이 실립니다.",
    "bodyHtml": "<p>OpenAI가 기업의 AI 구축·도입을 전담하는 ‘OpenAI Deployment Company’를 출범했습니다. 프런티어 모델 배포에 특화된 ‘포워드 디플로이드 엔지니어’를 조직 내부에 투입해, 실제 업무에 AI를 심는 것을 돕는 구조입니다.</p><p>모델 성능 경쟁을 넘어 ‘어떻게 현장에 안착시키느냐’가 승부처가 되고 있음을 보여주는 행보입니다. 기술 자체보다 도입·운영·정착의 난이도가 더 큰 장벽이라는 인식이 깔려 있습니다.</p><p>Wemeet의 관점: 이 지점이 바로 에이전시·컨설팅의 기회입니다. 모델은 누구나 쓸 수 있어도, 비즈니스 맥락에 맞게 설계하고 정착시키는 일은 여전히 사람의 몫입니다.</p>",
    "source": "OpenAI",
    "sourceUrl": "https://openai.com/index/openai-launches-the-deployment-company/",
    "tags": [
      "OpenAI",
      "Enterprise",
      "AX"
    ],
    "thumb": ""
  },
  {
    "id": "2026-05-29-ux-product-career-paths-2026",
    "category": "design",
    "date": "2026-05-29",
    "title": "2026년 UX·프로덕트 디자이너의 커리어 경로",
    "rawTitle": "UX And Product Designer’s Career Paths In 2026",
    "summary": "전문화와 제너럴리스트 사이에서 디자이너의 길이 다시 그려지고 있습니다. AI 시대에 넓은 역량과 전략적 사고의 가치가 커집니다.",
    "bodyHtml": "<p>Smashing Magazine이 2026년 UX·프로덕트 디자이너의 커리어 경로를 짚었습니다. 깊은 전문성과 넓은 제너럴리스트 역량 사이에서, 디자이너의 성장 방향이 다시 그려지고 있다는 진단입니다.</p><p>AI가 반복 작업을 흡수하면서, 오히려 폭넓은 시야·적응력·전략적 사고를 갖춘 ‘제너럴리스트’의 가치가 부각되는 흐름입니다. 한 가지 도구의 숙련보다 문제를 정의하고 연결하는 능력이 중요해집니다.</p><p>Wemeet의 관점: 에이전시에서는 기획·디자인·비즈니스를 잇는 ‘연결형 인재’의 가치가 특히 큽니다. 도구는 빠르게 바뀌어도, 맥락을 읽고 의사결정하는 역량은 오래 갑니다.</p>",
    "source": "Smashing Magazine",
    "sourceUrl": "https://www.smashingmagazine.com/2026/01/ux-product-designer-career-paths/",
    "tags": [
      "Career",
      "UX",
      "ProductDesign"
    ],
    "thumb": ""
  }
];

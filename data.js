/* ==========================================================================
   PORTFOLIO_DATA — 3-Layer Progressive Disclosure Content
   - Layer 1 (메인 화면)     : 전문용어를 뺀 쉬운 한국어 요약 (누구나 10초 안에 이해)
   - Layer 2 (1차 설명 팝업) : 문제 배경 + 해결 방식 + 전후 비교 수치/차트 (코드 벽 없음)
   - Layer 3 (2차 코드 팝업) : 구현 사례별 원문 코드 발췌
   ========================================================================== */

const brownRepo = "https://github.com/lukeyoon071016-wq/Workspace-for-SySj";
const brownSource = `${brownRepo}/blob/f0bd831e0e5f844e01687ec01fde426a04e74310/product_v05`;

window.PORTFOLIO_DATA = {
  siteUrl: "https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/",

  hero: {
    lead: "세 프로젝트에서 사람은 문제를 정의하고 검증 기준을 세웁니다. AI 코딩 에이전트와 함께 구현하고, 결과를 독립적으로 검증합니다.",
    roles: [
      { label: "윤서준", text: "HAL Forge·NEUMANN 제작, BROWN 공동 제작. 프로젝트 창안·문제 정의·연구 가설·핵심 아키텍처 원칙·설계 판단·검증 기준 및 방향 전환 주도" },
      { label: "AI 코딩 에이전트", text: "명세 구체화, 구현과 리팩터링, 테스트와 오류 수정, 실험 및 문서화 협업" },
      { label: "서윤", text: "포트폴리오 기획 및 웹사이트 제작, BROWN 공동 제작" }
    ]
  },

  footer: {
    copy: "다음 목표는 NEUMANN을 저사양 기기에서, HAL Forge를 기업 현장에서 검증하고, BROWN으로 기존 작업 기록을 활용해 새 로봇의 시연 횟수를 줄일 수 있는지 확인하는 것입니다.",
    links: [
      { label: "윤서준 (Seojun Yoon) GitHub", value: "github.com/yoonsj0305 ↗", url: "https://github.com/yoonsj0305" },
      { label: "서윤 (Seo yoon) GitHub", value: "github.com/lukeyoon071016-wq ↗", url: "https://github.com/lukeyoon071016-wq" },
      { label: "NEUMANN 공개 저장소", value: "yoonsj0305/NEUMANN ↗", url: "https://github.com/yoonsj0305/NEUMANN" }
    ]
  },

  projects: [
    /* ======================================================================
       PROJECT 01 — NEUMANN
       ====================================================================== */
    {
      id: "project-1",
      num: "01",
      label: "01 / 구조적 지능 · AI 아키텍처 연구",
      name: "NEUMANN",
      figure: "ring",
      storyTitle: "연구의 출발점과 가설",
      diagram: [
        ["eye", "관측"], ["nodes", "구조 발견"], ["layers", "추상화"],
        ["branch", "절차 합성"], ["check", "독립 검증"], ["loop", "가설 갱신"]
      ],
      summary: "문제의 구조를 발견하고 재사용하는 AI 아키텍처 연구",
      question: "문제의 표현을 바꾸면 계산이 줄어들까?",
      metric: "55.1% → 78.0%",
      context: "ABS 합성 문제 2,000개 해결률",
      finding: "10월 ARC-AGI-2 평가에서 120문제를 하나도 풀지 못했습니다. 이후 새로운 표현과 풀이 절차를 발견하는 연구로 방향을 바꿨습니다.",
      tagline: "구조 발견·추상화·공리화·새로운 해결 방법의 발명·지식 재사용을 통해 최소한의 필수 계산으로 높은 수준의 문제 해결 능력을 구현하려는 AI 아키텍처 연구",
      meta: [
        { text: "공개 GitHub 저장소 ↗", url: "https://github.com/yoonsj0305/NEUMANN" },
        { text: "2026.09 – 2026.12" },
        { text: "main 브랜치 기준 공개 연구" }
      ],
      storyCards: [
        {
          badge: "Why · 창안 동기",
          badgeTone: "",
          body: "존 폰 노이만이 서로 다른 분야의 문제에서 공통된 논리를 찾아낸 방식에 주목했습니다. AI도 문제를 표현하는 방법을 바꾸면 더 적은 계산으로 어려운 문제를 풀 수 있을지 궁금했습니다."
        },
        {
          badge: "Hypothesis · 핵심 연구 가설",
          badgeTone: "purple",
          variant: "hypothesis",
          statusChip: "검증 중",
          statusKind: "target",
          body: "공통 구조를 발견하고 추상화·공리화하는 능력, 기존 지식을 재사용하고 새로운 개념과 절차를 발명하는 능력이 지능의 핵심이라는 가설을 검증합니다."
        },
        {
          badge: "Vision · 장기 목표",
          badgeTone: "blue",
          variant: "vision",
          statusChip: "목표 / 미달성",
          statusKind: "target",
          body: "필수 계산만으로 저사양 기기와 오프라인 환경에서 프런티어급 문제 해결 능력을 구현하는 것이 장기 목표입니다."
        },
        {
          badge: "What · 현재 연구",
          badgeTone: "green",
          statusChip: "진행 중",
          statusKind: "proven",
          body: "초기에는 선형계획법(LP) 문제를 축소한 뒤 원래 문제로 검산했습니다. 지금은 관측과 실험으로 환경 모형을 만들고, 새 풀이를 찾는 능력과 학습·탐색·검증 비용을 따로 평가합니다."
        }
      ],
      what: "여러 문제의 공통 규칙을 찾아 지식으로 저장하고, 새 문제에 맞춰 풀이 절차를 다시 조립하는 AI를 연구합니다.",
      turningPoints: {
        title: "주요 실패와 방향 전환 · 현재 핵심 과제",
        hint: "부정적 결과와 한계를 숨기지 않고 다음 연구 질문의 출발점으로 기록합니다",
        items: [
          {
            tone: "fail",
            tag: "2026.10 · 실패 및 전환",
            title: "ARC-AGI-2 평가 0 / 120",
            desc: "기존 문제를 효율적으로 푸는 최적화만으로는 범용 지능에 도달할 수 없음을 발견했습니다. 이후 연구 방향을 단순 계산 감축에서 표현·개념·절차 발견 연구로 전환했습니다."
          },
          {
            tone: "progress",
            tag: "2026.12 · 제한적 진전",
            title: "ABS · REPX2 · LEAN6 등 실험",
            desc: "제한된 합성·재조합 실험 조건에서 추상 구조와 실행 절차 재사용의 가능성을 확인했습니다. 구조적 지능의 결정적 증명이나 범용 자율 발명 입증은 아닙니다."
          },
          {
            tone: "open",
            tag: "열린 핵심 과제",
            title: "아직 풀지 못한 문제들",
            desc: "기존에 없던 개념·표현의 자율 발견, 다른 문제군으로의 전이, 지식 재사용 및 재귀적 자기개선, 학습·탐색·검증을 모두 포함한 전체 시스템 비용 절감이 핵심 과제입니다."
          }
        ]
      },
      stepsTitle: "구조 발견에서 검증까지",
      stepsHint: "각 연구 모듈을 연결하는 설계안입니다. 전체 과정의 통합 검증은 남아 있습니다.",
      steps: [
        { num: "STEP 1", title: "문제 / 환경 관측", desc: "주어진 문제와 환경의 상호작용 결과를 관측 데이터로 수집합니다.", gate: false },
        { num: "STEP 2", title: "구조 · 불변성 발견", desc: "표면 변환에 흔들리지 않는 공통 구조와 불변 규칙을 탐색합니다.", gate: false },
        { num: "STEP 3", title: "추상 표현 / 개념 형성", desc: "문제 해결에 필요한 더 단순한 표현·개념·공리를 형성하는 방향을 연구합니다.", gate: false },
        { num: "STEP 4", title: "지식 재사용 · 절차 합성", desc: "학습된 지식을 재사용하거나 새로운 실행 절차를 합성합니다.", gate: false },
        { num: "STEP 5", title: "실행 및 독립 검증", desc: "제안과 채택을 분리해 원래 문제·환경 조건에서 독립적으로 검증합니다.", gate: true, gateLabel: "검증 관문" },
        { num: "STEP 6", title: "근거 축적 · 새 가설 생성", desc: "성공·실패 근거를 축적하고 다음 가설·실험을 생성해 다시 관측으로 순환합니다.", gate: false }
      ],
      secondarySteps: {
        title: "초기 실증 · 선형계획법(LP)의 5단계 검산",
        steps: [
          { num: "STEP 1", title: "핵심 특징 추출", desc: "부호나 단위 변화에 흔들리지 않도록 불변 특징만 추출합니다.", gate: false },
          { num: "STEP 2", title: "축소 방법 조언", desc: "초소형 모델이 문제를 줄여 풀 후보 순서만 조언합니다.", gate: false },
          { num: "STEP 3", title: "원래 문제로 검산", desc: "줄여서 구한 답을 원래 문제 전체 수식에 직접 대입해 확인합니다.", gate: true, gateLabel: "검증 관문" },
          { num: "STEP 4", title: "틀리면 안전 복귀", desc: "검산에 통과하지 못하면 제안을 버리고 원래 직접 풀이로 돌아갑니다.", gate: true, gateLabel: "안전 복귀" },
          { num: "STEP 5", title: "모든 비용 합산 판정", desc: "준비·추론·검산·학습 시간을 전부 합쳐 기존보다 빠른지 판정합니다.", gate: false }
        ]
      },
      experimentSummary: {
        title: "12월 연구 실험 및 LP 초기 실증 요약",
        hint: "대조군·분모·측정 범위가 실험마다 다르며, 일반 지능 점수나 프런티어 모델 대비 성능이 아닙니다",
        headers: ["실험", "성과 (제한 조건 기록)", "정확한 표현 범위 및 한계"],
        rows: [
          { cells: ["ABS · 구조 추상화", "55.1% → 78.0%", "구조를 재사용한 뒤 합성 문제 2,000개의 해결률이 22.9%p 상승했습니다."] },
          { cells: ["REPX2 · 절차 재조합", "39 / 48", "학습한 지식을 조합해 새 풀이 절차를 만든 실험에서 81.25%를 풀었습니다."] },
          { cells: ["LEAN6 · 풀이 연산", "약 343배", "새 시드 96개를 모두 풀었습니다. CPU 비용 개선은 학습을 제외한 풀이 단계 기준입니다."] },
          { cells: ["구조적 증명", "약 64.4% 절감", "해당 증명 실험에서 탐색 범위를 줄여 절약한 CPU 비용입니다."] },
          { cells: ["환경 모형", "14 / 18", "관측과 실험으로 모형을 갱신해 모의 환경 18개 중 14개에서 정책을 검증했습니다."] },
          { cells: ["LP · 초기 실증", "총비용 0.253배", "48문제에서 학습·검산 포함 약 74.7% 절감. 규모를 키운 m256에서는 회복률 0.783으로 기준 0.80에 미달했습니다."] }
        ],
        note: "2026년 12월 개발자 기록 기준. 실험별 대조군과 비용의 범위가 달라 배율을 합산할 수 없습니다."
      },
      scope: "LP 총비용 0.253배(약 74.7% 절감)는 설계된 LP 테스트 48개와 해당 비용 정의에 한정되며, 12월 ABS·REPX2·LEAN6·구조적 증명·환경 모형 역시 제한된 실험 조건에서의 기록입니다. 새로운 개념·표현의 자율 발견과 외부 문제군 일반화, 전체 시스템 비용 절감은 계속 연구 중입니다.",
      points: [
        /* -------------------- P2 - POINT 3 -------------------- */
        {
          num: "1",
          badge: "구조 발견 · 재사용",
          badgeTone: "amber",
          cardTitle: "실패한 탐색 전략의 재시도 제한",
          cardDesc: "ARC-AGI-2 0/120 실패 뒤 동일 단순 변형 전략의 재시도를 게이트 코드로 차단하고, 공통 구조 추상화와 실행 절차 재조합 연구로 전환했습니다.",
          highlights: [
            "합성 문제 해결률 55.1% → 78.0% (+22.9%p)",
            "풀이 단계 CPU 비용 약 343배 개선 (LEAN6)"
          ],
          problem: "2026년 10월 ARC-AGI-2 평가(0/120) 실패 뒤, 정의된 1,800가지 단순 변형 규칙을 400개 문제에 대조(72만 회)한 결과 399개 문제에서 해당 규칙 집합 안에 정답이 없음을 확인했습니다. 정해진 규칙 안에서 계산만 줄여서는 새로운 개념과 표현이 필요한 문제를 풀 수 없었습니다.",
          solutions: [
            {
              title: "실패가 확인된 전략 클래스의 재시도를 게이트 정책으로 차단",
              body: "1,800가지 단순 변형 규칙 기반 접근을 반복 시도하며 남은 평가 문제(400개 중 11개)와 예산을 소모하지 않도록, 실행 전 정책으로 막는 검증 게이트 스크립트를 만들었습니다. (이 게이트는 재시도 방지 장치이지 자율 발명 능력을 입증한 것이 아닙니다.)"
            },
            {
              title: "공통 구조 추상화·절차 재조합·환경 모형 연구로 전환",
              body: "연구 방향을 바꿔 12월 제한 조건 실험에서 ① ABS 공통 구조 재사용(2,000개 합성 문제 55.1% → 78.0%), ② LEAN6 새 시드 96/96 해결 및 풀이 단계 CPU 약 343배 개선, ③ REPX2 학습 지식 재조합(39/48), ④ 구조적 증명 CPU 약 64.4% 절감, ⑤ 환경 모형 14/18 검증을 기록했습니다."
            }
          ],
          evidence: [
            {
              type: "meters",
              title: "구조 재사용 전후 해결률 비교 & 남은 평가셋 보호",
              items: [
                {
                  kind: "compare",
                  label: "공통 구조 추상화(ABS) 적용 전후 해결률 (2,000문항)",
                  big: "78.0%",
                  sub: "+22.9%p 상승",
                  bars: [
                    { name: "적용 전", pct: 55.1, val: "55.1%", tone: "muted" },
                    { name: "적용 후", pct: 78.0, val: "78.0%", tone: "green" }
                  ],
                  foot: "제한된 합성 문제군 실험 조건 기준"
                },
                {
                  kind: "segments",
                  label: "평가용 문제 소진 경고 (무분별한 재시도 잠금)",
                  big: "389 / 400",
                  sub: "잔여 11개 보호",
                  filled: 19,
                  tone: "amber",
                  warn: true,
                  foot: "막힌 가설 재시도 시 예산·평가셋 접근 자동 차단"
                }
              ]
            },
            {
              type: "table",
              title: "12월 구조 발견·절차 재조합 5가지 실험 결과 (제한 조건 기록)",
              headers: ["실험 주제", "무엇을 시험했나", "측정 결과", "적용 범위 안내"],
              rows: [
                { cells: ["공통 구조 재사용 (ABS)", "여러 문제의 공통 구조를 뽑아 새 문제에 재사용", "2,000문제 해결률 55.1% → 78.0%", "합성 문제군 기준 (외부 일반화 연구 중)"], highlight: true },
                { cells: ["풀이 연산 축소 (LEAN6)", "새로운 시드 문제에서 풀이 단계 계산량 감축", "96 / 96 해결 · 풀이 CPU 약 343배 개선", "전체가 아닌 '문제 풀이 단계' 연산 기준"] },
                { cells: ["절차 재조합 (REPX2)", "배운 지식을 다시 조립해 새 실행 절차 만들기", "39 / 48 문제 해결 (81.25%)", "지정된 지식 라이브러리 범위 내 검증"] },
                { cells: ["증명 범위 축소", "불필요한 증명 탐색 가지를 구조적으로 제거", "증명 CPU 비용 약 64.4% 절감", "제한된 증명 실험 범위 내 측정"] },
                { cells: ["환경 모형 학습", "관찰 → 가설 → 실험으로 환경 규칙 파악", "14 / 18 환경에서 정책 검증 통과", "통제된 모의 환경 내 검증 기록"] }
              ]
            }
          ],
          scopeNote: "차단 게이트 코드는 공개 저장소 main 기준(정책적 재시도 방지 장치, 자율 발명 입증 아님)이며, 12월 5가지 실험 수치는 모두 제한된 실험 조건에서의 기록입니다. 서로 다른 실험의 배율을 합산할 수 없습니다.",
          codes: [
            {
              tabLabel: "q3_cycle_break_gate.py",
              title: "이미 불능이 증명된 방식을 다시 시도하면 실행 전 차단하는 게이트 코드",
              path: "scripts/q3_cycle_break_gate.py (60~90줄)",
              startLine: 60,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/scripts/q3_cycle_break_gate.py#L60-L90",
              explain: "66~75줄에서 이미 막힌 전략(CLOSED_MECHANISM_CLASSES)이 들어오면 평가 문제 사용(can_consume_untouched_arc_eval)과 비용 지출(spend_authorized)을 모두 False로 잠그고 HARD_STOP을 선언합니다.",
              claims: [
                { id: "c1", label: "① 통과가 아닌 '시도 준비'만 허용", range: "61", lines: [61], tone: "blue" },
                { id: "c2", label: "② 막힌 방식 재시도 즉시 강제 차단", range: "66-75", lines: [66, 67, 68, 69, 70, 71, 72, 73, 74, 75], tone: "amber" },
                { id: "c3", label: "③ 새 생성기 필수 조건 5가지 검사", range: "81-85", lines: [81, 82, 83, 84, 85], tone: "green" }
              ],
              code: `def analyze(spec: dict[str,Any],repo: Path) -> dict[str,Any]:
    """The only affirmative outcome is READY_TO_ATTEMPT, never Q3 PASS."""
    errors=[]
    if spec.get("schema")!="neumann.q3.unseen-semantic-proposer-admission.v1":
        errors.append("INVALID_CORE_CONTRACT_SCHEMA")
    strategy=spec.get("strategy")
    if strategy in CLOSED_MECHANISM_CLASSES:
        return {
            "schema":"neumann.q3.cycle-break-verdict.v1",
            "decision":"HARD_STOP_REPEAT_CLASS",
            "strategy":strategy,
            "reason":CLOSED_MECHANISM_CLASSES[strategy],
            "Q3_learned_discovery":"NOT_PROVEN",
            "can_consume_untouched_arc_eval":False,
            "spend_authorized":False
        }
    if strategy!="OWN_WEIGHT_GENERATIVE_EXECUTABLE_AST":
        errors.append("NO_GENUINELY_LEARNED_PROGRAM_GENERATOR")
    generator=spec.get("generator",{})
    if not isinstance(generator,dict):
        generator={}
    for key in ("own_weights_trained","candidate_can_escape_frozen_H",
                "not_only_ranking_or_retrieval","typed_executable_AST",
                "frozen_before_original_test"):
        if generator.get(key) is not True:
            errors.append("GENERATOR_REQUIRED_"+key.upper())
    for role in ("learned_checkpoint","learned_training_code",
                 "strong_classical_solver","independent_original_verifier"):
        info=spec.get("artifacts",{}).get(role,{}) if isinstance(spec.get("artifacts"),dict) else {}
        if not valid_original_sha(info.get("file"),info.get("sha256"),repo):
            errors.append("MISSING_OR_UNVERIFIED_FROZEN_ARTIFACT_"+role.upper())`
            }
          ]
        },

        /* -------------------- P2 - POINT 1 -------------------- */
        {
          num: "2",
          badge: "독립 원문제 검산",
          badgeTone: "green",
          cardTitle: "원래 문제에 직접 대입해 풀이 검증",
          cardDesc: "초기 LP 실증에서 문제를 축소해 풀었더라도 그대로 믿지 않고, 원래 문제 전체 수식에 직접 대입해 통과할 때만 정답으로 인정했습니다.",
          highlights: [
            "외부 계산기 없이 원래 식 직접 검산",
            "검산 실패 시 즉시 원래 풀이로 복귀"
          ],
          problem: "AI가 큰 문제를 작게 압축해 순식간에 풀었다고 해도, 줄이는 과정에서 중요한 조건 하나가 빠졌다면 그 답은 원래 문제에서는 오답이 됩니다. AI의 예측 점수만 믿고 계산을 생략하면 속도는 빨라져도 정답률을 잃게 됩니다.",
          solutions: [
            {
              title: "AI 점수는 검사 순서만 정하는 조언(Advisory)으로 제한",
              body: "학습 모델이 매긴 점수는 '어떤 축소 후보부터 먼저 시험해 볼지' 우선순위를 정하는 데만 쓰고, 정답 채택 권한은 전혀 주지 않았습니다."
            },
            {
              title: "외부 솔버 없이 원래 문제 전체 수식에 직접 대입해 검산",
              body: "복원한 해답을 무거운 외부 풀이 프로그램에 다시 맡기지 않고, 원래 문제의 모든 행렬과 방정식에 직접 곱하고 대입해 오차가 허용 범위(1e-8) 안인지 즉시 검산합니다. 통과하지 못하면 그 즉시 원래 직접 풀이로 되돌아갑니다."
            }
          ],
          evidence: [
            {
              type: "table",
              title: "제안과 검산을 분리한 안전 구조",
              headers: ["단계", "누가 담당하나", "통과 기준 및 실패 시 처리"],
              rows: [
                { cells: ["후보 제안", "초소형 학습 모델 / 그래프 탐색", "검사할 순서만 추천 (정답 결정권 없음)"] },
                { cells: ["정답 검산", "독립 원문제 검산기", "원래 방정식·부등식·목적함수 차이를 직접 계산해 판정"], highlight: true },
                { cells: ["실패 처리", "자동 복귀 경로", "검산 미달 시 축소안을 즉시 버리고 원문제 직접 풀이 실행"] }
              ]
            }
          ],
          scopeNote: "NEUMANN 공개 저장소 main 브랜치의 선형 방정식 및 선형계획법(LP) 독립 검산 파이프라인 기준입니다.",
          codes: [
            {
              tabLabel: "lp_certificate_v081.py (직접 검산기)",
              title: "외부 솔버 없이 원래 문제 행렬·벡터에 직접 대입해 검산하는 코드",
              path: "neumann1/lp_certificate_v081.py (94~130줄)",
              startLine: 94,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/neumann1/lp_certificate_v081.py#L94-L130",
              explain: "축소해서 구한 답(primal, dual)을 원래 문제의 전체 행렬(matrix)과 우변(rhs), 비용(cost)에 직접 곱해 ① 등식 오차(103~105줄), ② 음수 위반 여부, ③ 쌍대 조건과 목적함수 차이(112~123줄)를 직접 계산합니다.",
              claims: [
                { id: "c1", label: "① 원래 행렬에 직접 곱셈", range: "96-98", lines: [96, 97, 98], tone: "blue" },
                { id: "c2", label: "② 등식 오차 직접 계산", range: "103-105", lines: [103, 104, 105], tone: "green" },
                { id: "c3", label: "③ 목적함수 차이(gap) 대조", range: "112-117", lines: [112, 113, 114, 115, 116, 117], tone: "amber" }
              ],
              code: `    abs_matrix = abs(matrix) if sparse.issparse(matrix) else np.abs(matrix)
    with np.errstate(over="ignore", invalid="ignore"):
        ax = np.asarray(matrix @ primal, dtype=np.float64).reshape(-1)
        aty = np.asarray(matrix.T @ dual, dtype=np.float64).reshape(-1)
        dual_slack = cost - aty

        equality_scale = np.asarray(
            abs_matrix @ np.abs(primal), dtype=np.float64
        ).reshape(-1) + np.abs(rhs)
        equality_allowance = atol + rtol * np.maximum(1.0, equality_scale)
        equality_residual = np.abs(ax - rhs)

        nonnegative_violation = np.maximum(-primal, 0.0)
        nonnegative_allowance = atol + rtol * np.maximum(1.0, np.abs(primal))

        dual_scale = np.asarray(
            abs_matrix.T @ np.abs(dual), dtype=np.float64
        ).reshape(-1) + np.abs(cost)
        dual_allowance = atol + rtol * np.maximum(1.0, dual_scale)
        dual_violation = np.maximum(-dual_slack, 0.0)

        primal_objective = float(cost @ primal)
        dual_objective = float(rhs @ dual)
        objective_gap_abs = float(abs(primal_objective - dual_objective))
        objective_scale = float(
            np.abs(cost) @ np.abs(primal) + np.abs(rhs) @ np.abs(dual)
        )
        objective_gap_allowance = float(
            atol + rtol * max(1.0, objective_scale)
        )

        complementarity_terms = np.abs(primal * dual_slack)
        complementarity_scale = np.abs(primal) * (np.abs(cost) + np.abs(aty))
        complementarity_allowance = atol + rtol * np.maximum(
            1.0, complementarity_scale
        )`
            },
            {
              tabLabel: "learned_compression.py (조언 루프)",
              title: "AI 점수는 순서만 정하고, 원문제 검증 실패 시 즉시 버리는 루프",
              path: "neumann1/learned_compression.py (639~673줄)",
              startLine: 639,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/neumann1/learned_compression.py#L639-L673",
              explain: "648줄에서 AI가 점수를 매긴 후보들을 예산 개수만큼만 순서대로 가져오고, 664~670줄에서 원문제 전체 유리수 방정식 검증(materialize_reduction)에 실패하면 그 자리에서 기각(rejected)합니다.",
              claims: [
                { id: "c1", label: "① 정해진 개수만 순서대로 검사", range: "648", lines: [648], tone: "blue" },
                { id: "c2", label: "② 원문제 검증 실패 시 즉시 기각", range: "663-672", lines: [663, 664, 665, 666, 667, 668, 669, 670, 671, 672], tone: "green" }
              ],
              code: `def check_scored_proposals(
    example: LearnedCompressionExample,
    scored_candidates: tuple[ScoredCandidate, ...],
    *,
    proposal_budget: int,
) -> CheckerResult:
    if proposal_budget < 0:
        raise ValueError("proposal budget must be >= 0")

    proposals = scored_candidates[:proposal_budget]
    accepted: list[AffineCandidate] = []
    rejected: list[AffineCandidate] = []

    for scored in proposals:
        candidate = scored.candidate

        if any(
            candidate.row_index == item.row_index
            or candidate.target == item.target
            for item in accepted
        ):
            rejected.append(candidate)
            continue

        tentative = tuple(accepted + [candidate])
        materialized = materialize_reduction(
            example,
            tentative,
        )
        if materialized is None:
            rejected.append(candidate)
            continue

        accepted.append(candidate)`
            }
          ]
        },

        /* -------------------- P2 - POINT 2 -------------------- */
        {
          num: "3",
          badge: "LP 초기 실증",
          badgeTone: "blue",
          cardTitle: "LP 풀이의 학습·검산 비용 비교",
          cardDesc: "기존보다 30배 느렸던 초기 모델은 폐기하고, 예측이 흔들리던 원인을 고쳐 433파라미터 모델로 설정된 48개 LP 문제의 총비용을 0.253배로 줄였습니다.",
          highlights: [
            "부호 변경 흔들림 0.172 → 1.78e-15 해결",
            "학습·검산 포함 총비용 0.253배 (48개 LP)"
          ],
          problem: "처음 만든 AI 압축 모델은 검산 시간까지 합치자 그냥 처음부터 푸는 것(3.3ms)보다 오히려 30배나 느렸습니다(100ms). 게다가 똑같은 문제에서 부호(+/-)나 숫자 단위만 바꿨는데도 AI 예측값이 크게 흔들리는(오차 0.172) 문제가 계속 발생했습니다.",
          solutions: [
            {
              title: "기준에 못 미치는 자체 AI 모델은 즉시 폐기하고 실패 기록 보존",
              body: "30배 느렸던 초기 신경망과 불필요해진 학습 점수기는 억지로 포장하지 않고 배포 경로에서 즉시 제외했습니다. 대신 실패 기록을 지우지 않고 남겨 정확한 원인을 찾는 재료로 썼습니다."
            },
            {
              title: "부호에 흔들리지 않는 특징으로 교체 후 433파라미터 모델로 돌파",
              body: "부호가 뒤집히면 값이 깨지던 평균 계산을 빼고 절댓값 비율 기반의 8개 특징으로 교체해 흔들림을 0.172에서 1.78e-15(사실상 0)로 잡았습니다. 그 위에 단 433개 파라미터짜리 초소형 모델을 얹어, 추론·검산·학습 시간까지 모두 더한 총비용을 기존 대비 25.3%(약 75% 절감)로 줄였습니다."
            }
          ],
          evidence: [
            {
              type: "meters",
              title: "총비용 및 정확도 전후 비교 (48개 신규 테스트 문제 기준)",
              items: [
                {
                  kind: "compare",
                  label: "학습·검산 시간까지 모두 합친 전체 풀이 비용",
                  big: "0.253배",
                  sub: "약 74.7% 비용 절감",
                  bars: [
                    { name: "그냥 풀기", pct: 100, val: "1.000배", tone: "muted" },
                    { name: "우리 방식", pct: 25.3, val: "0.253배", tone: "green" }
                  ],
                  foot: "48개 테스트 문제 전량 무실패 통과"
                },
                {
                  kind: "compare",
                  label: "절감 효율 회복률 (통과 기준선 0.80 이상)",
                  big: "0.806",
                  sub: "기준선 통과",
                  bars: [
                    { name: "수리 전(v98)", pct: 66.1, val: "0.661", tone: "red" },
                    { name: "수리 후(v102)", pct: 80.6, val: "0.806", tone: "green" },
                    { name: "2배 큰 문제", pct: 78.3, val: "0.783", tone: "amber" }
                  ],
                  foot: "더 큰 규모(m256) 한계도 숨기지 않고 함께 기록"
                }
              ]
            },
            {
              type: "timeline",
              title: "실패를 숨기지 않고 고쳐 나간 실험 타임라인",
              items: [
                { state: "fail", badge: "모델 삭제", title: "v0.0.40 · 일반 그래프 탐색이 100% 달성", desc: "굳이 AI를 쓸 필요가 없어 학습 점수기를 과감히 삭제" },
                { state: "fail", badge: "30배 느려 폐기", title: "v0.0.68 · 검산 시간을 합치자 3.3ms → 100ms로 역전", desc: "속도가 느려진 자체 AI 모델을 배포 경로에서 즉시 제외" },
                { state: "fail", badge: "기준 미달", title: "v0.0.98 · 문제 부호만 바꿔도 예측이 흔들림 (0.66 < 0.80)", desc: "실패 원인을 찾기 위해 입력 특징 전체 감사 시작" },
                { state: "fix", badge: "원인 수리", title: "v0.0.99 · 부호에 영향받지 않는 8개 특징으로 교체", desc: "표면 변환 흔들림을 0.172335 → 1.78e-15로 해결" },
                { state: "pass", badge: "통과 (75% 절감)", title: "v0.0.102 · 433파라미터 초소형 모델로 총비용 0.253배 달성", desc: "학습 시간까지 모두 포함해 신규 48개 문제 전량 통과", keyPass: true },
                { state: "limit", badge: "한계 명시", title: "v0.0.103 · 2배 큰 규모(m256)에서는 0.783으로 기준(0.80) 미달", desc: "과장하지 않고 '설계된 문제군 한정 통과'로 정직하게 범위 제한" }
              ]
            }
          ],
          scopeNote: "신규 48개 동치 변환 테스트 문제군(v0.0.102) 기준이며, 모든 LP가 아닌 해당 설계 문제군 한정 통과입니다.",
          codes: [
            {
              tabLabel: "quotient_v099.py (흔들림 해결)",
              title: "부호나 단위가 바뀌어도 흔들리지 않는 8개 특징 추출 코드",
              path: "experiments/lp_equivalence_quotient_v099.py (40~60줄)",
              startLine: 40,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/experiments/lp_equivalence_quotient_v099.py#L40-L60",
              explain: "부호가 바뀌면 같이 뒤집히던 기존 평균값을 빼고, 절댓값 크기 비율(47줄 bunit, 53~54줄 np.abs(D))로 정규화한 8개 열 특징만 사용해 문제 표현이 바뀌어도 똑같은 값이 들어가게 고쳤습니다.",
              claims: [
                { id: "c1", label: "① 우변 벡터 절댓값 정규화", range: "47", lines: [47], tone: "blue" },
                { id: "c2", label: "② 부호에 불변하는 절댓값 투영", range: "53-54", lines: [53, 54], tone: "green" }
              ],
              code: `def quotient_columns(raw):
    D,b,q=f.normalized(**raw)
    m,n=D.shape
    y,a=f.dual_fit(D,q,np.arange(n),"cg",5)
    z=f.cg(lambda x:D@(D.T@x),b,5)
    cs=max(1.0,float(np.sqrt(np.mean(q*q))))
    bs=max(1.0,float(np.linalg.norm(b)))
    bunit=np.abs(b)/bs
    cols=np.column_stack((
        q/cs,
        (q-D.T@y-a)/cs,
        (D.T@z)/bs,
        (D.T@b)/bs,
        np.abs(D).T@bunit,
        np.abs(D).sum(0)/math.sqrt(m),
        np.full(n,m/n),
        np.ones(n),
    ))
    if cols.shape!=(n,8) or not np.isfinite(cols).all():
        raise ValueError("nonfinite or malformed quotient point features")
    return D,cols`
            },
            {
              tabLabel: "holdout_v102.py (총비용 합산)",
              title: "추론 시간뿐 아니라 학습 시간까지 모두 더해 진짜 빨라졌는지 판정하는 코드",
              path: "experiments/lp_expand4_holdout_v102.py (202~232줄)",
              startLine: 202,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/experiments/lp_expand4_holdout_v102.py#L202-L232",
              explain: "축소해서 푼 시간(post_total)만 재서 속도를 부풀리지 않습니다. 215~217줄에서 모델 추론 시간과 학습 비용 분할분(investment_total)을 모두 더한 뒤, 225~231줄에서 기존 직접 풀이보다 총합이 작아야만(< 1.0) 통과시킵니다.",
              claims: [
                { id: "c1", label: "① 추론 + 학습 비용 모두 합산", range: "214-217", lines: [214, 215, 216, 217], tone: "amber" },
                { id: "c2", label: "② 총합이 기존보다 작을 때만 통과", range: "225-232", lines: [225, 226, 227, 228, 229, 230, 231, 232], tone: "green" }
              ],
              code: `def cell_metrics(records,sources,route):
    ids=[s["id"] for s in sources]
    med={(case,r):_medians(records,case,r) for case in ids for r in ROUTES}
    reference_ok=all(
        med[case,"DIRECT"]["all_accepted"] and med[case,"ORACLE"]["all_accepted"]
        for case in ids)
    capability=all(med[case,route]["all_accepted"] for case in ids)
    direct_total=sum(med[case,"DIRECT"]["total_ms"] for case in ids)
    oracle_post=sum(med[case,"ORACLE"]["post_ms"] for case in ids)
    oracle_savings=sum(
        med[case,"DIRECT"]["total_ms"]-med[case,"ORACLE"]["post_ms"]
        for case in ids)
    post_total=sum(med[case,route]["post_ms"] for case in ids)
    proposal_total=sum(med[case,route]["proposal_ms"] for case in ids)
    investment_total=sum(med[case,route]["investment_ms"] for case in ids)
    discovery=proposal_total+investment_total
    candidate_savings=sum(
        med[case,"DIRECT"]["total_ms"]-med[case,route]["post_ms"]
        for case in ids)
    utility=(
        candidate_savings/oracle_savings
        if oracle_savings>0 and candidate_savings>0 else None
    )
    burden=discovery/candidate_savings if candidate_savings>0 else None
    complete=(discovery+post_total)/direct_total if direct_total>0 else None
    passed=bool(
        reference_ok and capability
        and utility is not None and utility>=protocol()["utility_floor"]
        and burden is not None and burden<=protocol()["discovery_burden_max"]
        and complete is not None and complete<1.0
    )`
            }
          ]
        }
      ]
    },

    /* ======================================================================
       PROJECT 02 — HAL Forge
       ====================================================================== */
    {
      id: "project-2",
      num: "02",
      label: "02 / 기업 운영체제 · Company OS",
      name: "HAL Forge",
      figure: "assembly",
      storyTitle: "설계 배경과 운영 원칙",
      diagram: [
        ["eye", "현장 관측"], ["nodes", "상태 파악"], ["target", "병목 분석"],
        ["branch", "임무 배정"], ["play", "실행"], ["check", "독립 검증"], ["layers", "지식 축적"]
      ],
      summary: "기업의 판단과 실행, 검증을 연결하는 운영체제",
      question: "기업의 의사결정 방식을 소프트웨어로 옮길 수 있을까?",
      metric: "1,940 PASS · 13 SKIP",
      context: "2026.11.23 내부 통합 테스트",
      finding: "판단과 실행을 분리하고, 실행자와 다른 주체가 결과를 검증하도록 설계했습니다. 성과와 실패 기록은 다음 판단의 근거가 됩니다.",
      tagline: "혁신 기업이 축적한 경영·제조·엔지니어링·의사결정의 지혜를 실행 가능한 시스템으로 구현하는 기업 운영체제",
      meta: [
        { text: "비공개 저장소 (공개용 발췌 포함)" },
        { text: "2026.09 – 2026.12" }
      ],
      storyCards: [
        {
          badge: "Why · 창안 동기",
          badgeTone: "",
          body: "파나소닉, 소프트뱅크, 안두릴, SpaceX, Tesla, Palantir, NVIDIA를 연구하면서 각 기업이 문제를 정의하고 자원을 배분하며 실패에서 배우는 방식에 주목했습니다. 그 원리와 적용 조건을 추출해 다른 조직의 의사결정에도 활용하고 싶었습니다."
        },
        {
          badge: "Vision · 장기 목표",
          badgeTone: "blue",
          variant: "vision",
          statusChip: "목표 / 미입증",
          statusKind: "target",
          body: "기업의 데이터와 지식, 사람과 AI를 연결해 조직의 문제 해결 능력을 높이는 것이 목표입니다. 각 업무에 필요한 맥락과 도구, 권한을 맞춰 제공하도록 설계합니다."
        },
        {
          badge: "What · 현재 구현",
          badgeTone: "green",
          statusChip: "구현 완료",
          statusKind: "proven",
          body: "기업 상태를 연결하는 Ontology Core와 제1원칙 분석 모듈을 구현했습니다. 운영 커널은 판단(Function)과 실행(Action)을 분리하고, 임무·권한·예산과 독립 검증을 연결합니다."
        },
        {
          badge: "핵심 안전 원칙",
          badgeTone: "",
          body: "중요한 의사결정은 사람이 맡습니다. 실행자와 검증자를 분리하고 해시를 이용해 판단·실행·실패 이력의 변경 여부를 추적합니다."
        }
      ],
      what: "기업의 데이터를 연결해 공정이 막히는 지점을 찾고, 사람과 AI가 역할을 나눠 해결책을 실행하는 기업 운영체제(Company OS)입니다.",
      stepsTitle: "현장 관측부터 지식 축적까지",
      stepsHint: "현장의 문제를 임무로 바꾸고 실행 결과를 다음 판단에 반영하는 구조입니다.",
      steps: [
        { num: "STEP 1", title: "현실 관측", desc: "현장과 시스템에서 근거가 확인된 사건·상태 데이터를 수집합니다.", gate: false },
        { num: "STEP 2", title: "기업 상태 파악", desc: "Ontology Core로 조직·자원·업무·의사결정 간 관계를 하나로 연결합니다.", gate: false },
        { num: "STEP 3", title: "문제 정의 · 병목 분석", desc: "First-Principles Kernel로 불필요한 요구사항을 덜어내고 수식으로 병목을 계산합니다.", gate: false },
        { num: "STEP 4", title: "임무 생성 · 주체 배정", desc: "해결책을 임무로 구조화하고 위험도에 따라 적절한 주체(사람/에이전트)에 배정합니다.", gate: false },
        { num: "STEP 5", title: "권한 범위 내 실행", desc: "권한·예산·중복 여부를 검사한 작업만 실행하며, 제시된 경계에서 권한 차단 시 응답을 반환하지 않습니다.", gate: true, gateLabel: "안전 관문" },
        { num: "STEP 6", title: "독립 검증", desc: "실행자와 분리된 검증 절차를 통과한 결과만 근거와 함께 기록합니다.", gate: true, gateLabel: "검증 관문" },
        { num: "STEP 7", title: "조직 지식 축적", desc: "성과·실패·교훈을 해시 기반 이력 기록장에 남겨 다음 판단의 근거로 활용합니다 (지속 학습 효능은 향후 검증 목표).", gate: false }
      ],
      stepsCycleNote: "↺ 성과와 실패 기록을 바탕으로 다시 현장을 관측합니다.",
      experimentSummary: {
        title: "내부 테스트와 모의 현장 검증",
        rows: [
          { cells: ["통합 테스트", "1,940건 통과", "2026년 11월 23일 내부 기록 · 13건 건너뜀"] },
          { cells: ["모의 현장", "3개 시나리오", "실제 고객사 도입 효과는 미검증"] },
          { cells: ["보안 자체 감사", "결함 7건 수정", "내부에서 구성한 8개 시나리오 기준"] },
          { cells: ["정보 공개 조건", "31,104 / 31,104 일치", "코드 감량 전후의 유한 조합 비교"] }
        ]
      },
      scope: "2026-11-23 통합 기록 기준 1,940 PASS / 13 SKIP (테스트 수는 고객 성과가 아님). 3개 모의 현장 하네스, 보안 자체 감사, 정의된 유한 조건 31,104/31,104 일치 확인을 포함합니다. FabSearch는 별개 제품이자 향후 Forge 실전 적용 후보(고객 적용·상업 검증 미완료)로 구분하며, 실제 기업 장기 경제성·조직 지속 학습 효과·모델/도구 연동 범위는 별도 검증 과제입니다.",
      points: [
        /* -------------------- P1 - POINT 1 -------------------- */
        {
          num: "1",
          badge: "권한 경계",
          badgeTone: "green",
          cardTitle: "추론 도중에 권한이 바뀌면 응답 차단",
          cardDesc: "모델 응답이 돌아오기 직전·직후에 권한을 다시 검사해, 호출 경계 안에서 권한이 회수된 경우 응답을 반환·채택하지 않고 차단합니다.",
          highlights: [
            "추론 호출 전·후 이중 권한 재확인",
            "과거 성공 횟수로 자동 승인 0건"
          ],
          problem: "조직 시스템에 AI 모델을 연결할 때 권한 검증 없이 모델 출력을 곧바로 '확정된 사실'이나 '실행 명령'으로 채택하면 위험합니다. 또한 추론을 기다리는 몇 초 사이에 관리자가 해당 작업의 권한을 차단했는데도 뒤늦게 도착한 응답이 그대로 반영되는 경쟁 상태가 생길 수 있습니다.",
          solutions: [
            {
              title: "추론 호출 직전·직후 이중 권한 검사와 응답 반환 차단",
              body: "내부 로컬 경로 모델을 부르기 직전과 직후에 모두 권한을 다시 확인합니다. 그사이 권한이 회수되었다면 이미 생성된 응답이라도 호출 경계에서 반환하지 않고 예외로 차단합니다. 통과한 모델 출력 역시 권한 없는 자동 확정을 금지하고 초안(Draft) 단계로만 전달합니다(권한·위험 조건을 충족한 업무 실행까지 막는 설계는 아닙니다)."
            },
            {
              title: "과거 숙련도와 실행 허가의 격리",
              body: "기능이나 에이전트가 여러 번 성공해 숙련도 등급이 올라가더라도, 실행을 허가하는 코드에서는 이 숙련도 점수를 단 한 번(0건)도 참고하지 못하게 분리했습니다."
            }
          ],
          evidence: [
            {
              type: "table",
              title: "가상의 무방비 연결 방식과 HAL Forge 호출 경계의 차이",
              headers: ["비교 항목", "가상의 무방비 연결 방식", "HAL Forge 구현 경계"],
              rows: [
                { cells: ["모델 출력의 취급", "권한 검증 없이 곧바로 데이터 수정·실행에 반영", "권한 없는 자동 채택 금지, 미검증 출력은 Draft로 제한"] },
                { cells: ["추론 중 권한 차단", "이미 요청한 응답이 돌아오면 그대로 다음 단계 진행", "응답 직후 권한 재확인 후 해당 경계에서 반환·채택 차단"], highlight: true },
                { cells: ["과거 성공 이력", "신뢰 점수에 따라 자동 권한 확대를 가정", "실행 허가 코드에서 숙련도 참조 횟수 0건"] },
                { cells: ["검증된 통신 경로", "외부 클라우드 서버로 전송하는 구성 가정", "내부 루프백(127.0.0.1) 로컬 경로 기준 검증"] }
              ]
            }
          ],
          scopeNote: "비교표는 업계 전체가 아닌 가상의 무방비 연결 조건과의 대조이며, 모든 외부 장치의 물리적 즉시 중단을 입증한 것이 아닙니다. 외부 Ollama 프로세스 정체성 대조는 #69 과제에서 추가 검증 예정입니다.",
          codes: [
            {
              tabLabel: "bound_invocation.py",
              title: "AI 추론 전·후 권한 재확인 및 중지 시 응답 즉시 폐기 코드",
              path: "halforge_v4/src/halforge_v4/company_os/bound_invocation.py (614~648줄)",
              startLine: 614,
              repoUrl: null,
              explain: "627줄에서 AI를 부르기 직전 권한을 확인하고, 632줄(await invoke)에서 AI 응답을 받은 직후 639줄과 646줄에서 다시 권한을 검사합니다. 그사이 사람이 권한을 끊었다면 응답을 밖으로 내보내지 않고 즉시 차단합니다.",
              claims: [
                { id: "c1", label: "① AI 호출 직전 권한 검사", range: "627-629", lines: [627, 628, 629], tone: "blue" },
                { id: "c2", label: "② 로컬 AI 모델 실행", range: "631-636", lines: [631, 632, 633, 634, 635, 636], tone: "purple" },
                { id: "c3", label: "③ 도중 권한 차단 시 응답 폐기", range: "637-641", lines: [637, 638, 639, 640, 641], tone: "amber" },
                { id: "c4", label: "④ 최종 상태 확인 후 재검사", range: "646-648", lines: [646, 647, 648], tone: "green" }
              ],
              code: `        before_identity = await self._resolve_identity(
            task=task, registration=registration,
            request_sha256=request_sha256, phase="before",
        )
        # Resolution may await external metadata; authority can change meanwhile.
        current_task, current_registration, current_bundle = self._registration(
            task_id=task_id, registration_id=registration_id
        )
        if current_registration != registration:
            raise PermissionError("registration changed during identity resolution")
        if current_bundle.bundle_sha256 != bundle.bundle_sha256:
            raise PermissionError("governed context changed during identity resolution")
        # Identity resolution awaited external code: recheck before inference.
        self.runtime.assert_current_task_authority(
            task_id=task_id, executor_id=registration.actor_id
        )
        assert_deliberation_turn(self.runtime, current_task, max_tokens, reserve=True)
        response, reported_cost_usd, cost_status = (
            await self.invoker.invoke(
                registration=registration,
                request=request,
            )
        )
        # An in-flight authority cut must withhold the response, even when
        # inference already occurred; no stale draft is promoted as evidence.
        self.runtime.assert_current_task_authority(
            task_id=task_id, executor_id=registration.actor_id
        )
        after_identity = await self._resolve_identity(
            task=task, registration=registration,
            request_sha256=request_sha256, phase="after",
        )
        self.runtime.assert_current_task_authority(
            task_id=task_id, executor_id=registration.actor_id
        )`
            }
          ]
        },

        /* -------------------- P1 - POINT 2 -------------------- */
        {
          num: "2",
          badge: "보안 자체 수리",
          badgeTone: "green",
          cardTitle: "중복 실행과 예산 초과 방지",
          cardDesc: "허가증 확인과 예산 차감을 한 묶음으로 잠가 동시 요청 틈새를 막고, 직접 모의 공격 감사를 돌려 7가지 보안 구멍을 찾아 고쳤습니다.",
          highlights: [
            "자동 테스트 1,298 → 1,324개 통과",
            "다른 작업 승인 도용 100회 모두 차단"
          ],
          problem: "권한 확인과 예산 차감이 따로따로 실행되면, 동시에 여러 요청이 몰릴 때 같은 허가증이 두 번 통과하거나 정해진 예산 한도를 뚫고 지나갈 수 있습니다. 또한 1,298개 테스트가 모두 통과했다고 해서 진짜 보안 허점이 없는지 직접 공격해 보며 의심해야 했습니다.",
          solutions: [
            {
              title: "허가증·권한·예산을 한 번에 잠그는 단일 처리",
              body: "데이터베이스를 즉시 잠근 하나의 작업 묶음 안에서 ① 권한 변조 여부, ② 일회용 허가증 중복 사용 여부, ③ 예약 비용과 실제 사용 비용을 모두 더한 예산 초과 여부를 동시에 판정합니다. 사람의 승인서도 해당 작업 고유 지문에 묶어 다른 작업에 돌려쓰지 못하게 막았습니다."
            },
            {
              title: "테스트 통과 직후 직접 모의 해킹 감사 실시 (이슈 #79)",
              body: "1,298개 테스트가 통과한 직후 8가지 공격 시나리오를 직접 만들어 시험했고, 비상 정지 후 실행 허용·보류 상태 우회·동시 요청 경쟁 등 7가지 보안 허점을 스스로 찾아내 모두 고쳤습니다(1,324개 테스트 통과로 마감)."
            }
          ],
          evidence: [
            {
              type: "meters",
              title: "보안 재현 차단 결과",
              items: [
                {
                  kind: "segments",
                  label: "다른 작업에 승인서 돌려쓰기 공격 차단",
                  big: "100 / 100",
                  sub: "100회 전량 차단",
                  filled: 20,
                  tone: "green",
                  foot: "작업·도구·예산 고유 지문 불일치 시 즉시 거부"
                },
                {
                  kind: "segments",
                  label: "직접 찾은 보안 허점 자체 수리 완료",
                  big: "7 / 7건",
                  sub: "1,298 → 1,324 PASS",
                  filled: 20,
                  tone: "blue",
                  foot: "16개 동시 요청 경쟁 테스트까지 통과 확인"
                }
              ]
            },
            {
              type: "table",
              title: "보안 감사 및 테스트 검증 기록",
              headers: ["검증 단계", "통과 기록", "무엇을 확인했나"],
              rows: [
                { cells: ["초기 통합 기준선 (9/20)", "1,143개 통과", "시스템 기본 기능 통합 동작 확인"] },
                { cells: ["자체 침투 감사 수리 (9/22 · #79)", "1,298 → 1,324개 통과", "직접 짠 8개 공격 시나리오로 7개 보안 결함 적발 및 수리 완료"], highlight: true },
                { cells: ["실제 브라우저 점검 (PR #81)", "1,325개 통과", "윈도우 로컬 화면(/console) 접속 차단 오류 발견 및 수리"] },
                { cells: ["11/23 통합 개발 기록", "1,940개 통과", "전체 누적 회귀 테스트 통과 (13개 건너뜀)"] }
              ],
              tagsTitle: "직접 찾아내 고친 7가지 보안 허점",
              tags: [
                "① 작업 공간 권한 우회",
                "② 비상 정지 후 새 작업 허용",
                "③ 보류(HOLD) 상태 콜백 통과",
                "④ 결과 중복 등록 허용",
                "⑤ 로컬 콘솔 접속 주소 미검사",
                "⑥ 동시 중복 요청 키 경쟁",
                "⑦ 권한 지문 내 모델 설정 누락"
              ]
            }
          ],
          scopeNote: "자체 보안 감사 보고서(1,324 PASS), 로컬 콘솔 수리(1,325 PASS), 11/23 통합 테스트(1,940 passed) 기준입니다.",
          codes: [
            {
              tabLabel: "durable_admission.py",
              title: "단일 트랜잭션 안에서 권한·중복 허가증·예산 초과를 한 번에 막는 코드",
              path: "halforge_v4/src/halforge_v4/company_os/durable_admission.py (408~447줄)",
              startLine: 408,
              repoUrl: null,
              explain: "데이터베이스를 잠근 상태에서 ① 현재 권한과 예산 한도가 바뀌지 않았는지(410~418줄), ② 이미 쓴 허가증이나 중복 요청 키가 아닌지(420~433줄), ③ 예상 비용을 더했을 때 총예산을 넘지 않는지(438~442줄) 한 번에 검사해 틈새를 차단합니다.",
              claims: [
                { id: "c1", label: "① 권한·예산 정보 변조 확인", range: "410-418", lines: [410, 411, 412, 413, 414, 415, 416, 417, 418], tone: "blue" },
                { id: "c2", label: "② 일회용 허가증 중복 차단", range: "420-433", lines: [420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433], tone: "amber" },
                { id: "c3", label: "③ 누적 예산 한도 초과 거부", range: "438-442", lines: [438, 439, 440, 441, 442], tone: "green" }
              ],
              code: `            assert budget is not None

            if (
                str(budget["task_id"]) != str(task_id)
                or str(budget["authority_root_id"]) != str(authority_root_id)
                or int(budget["authority_epoch"]) != int(authority_epoch)
                or abs(float(budget["budget_ceiling_usd"]) - ceiling) > 1e-12
            ):
                raise DurableAdmissionConflict(
                    "durable run budget identity does not match current authority"
                )

            duplicate = conn.execute(
                """
                SELECT decision_id,state
                FROM company_os_runtime_admissions
                WHERE decision_id=? OR permit_nonce=?
                   OR (run_id=? AND idempotency_key=?)
                LIMIT 1
                """,
                (decision_id, permit_nonce, run_id, idempotency_key),
            ).fetchone()
            if duplicate is not None:
                raise DurableAdmissionConflict(
                    "permit nonce or idempotency key was already durably admitted"
                )

            reserved_before = float(budget["reserved_cost_usd"])
            actual_before = float(budget["actual_cost_usd"])
            unknown_before = float(budget["unknown_cost_exposure_usd"])
            projected = reserved_before + actual_before + unknown_before + estimate
            if projected > ceiling + 1e-12:
                raise DurableBudgetExceeded(
                    "durable cumulative run budget would be exceeded"
                )
            reserved_after = reserved_before + estimate
            remaining_after = max(
                0.0,
                ceiling - actual_before - unknown_before - reserved_after,
            )`
            }
          ]
        },

        /* -------------------- P1 - POINT 3 -------------------- */
        {
          num: "3",
          badge: "유한 전수 검증",
          badgeTone: "blue",
          cardTitle: "병목 계산과 코드 감량 전후 비교",
          cardDesc: "공정의 막힌 지점은 AI 짐작 대신 산술로 계산하고, 코드 감량 뒤에도 정의된 31,104개 유한 조건에서 결과가 일치함을 테스트로 확인했습니다.",
          highlights: [
            "유한 조건 31,104 / 31,104 일치 확인",
            "해시 기반 기록장 변경 여부 탐지"
          ],
          problem: "작업 공정에서 어디가 가장 느리고 어떤 불필요한 단계를 빼야 하는지까지 AI의 생성 결과에 맡기면 실행할 때마다 답이 달라집니다. 또한 중복 코드를 정리할 때 기존 판단 규칙이나 해시 기반 이력 기록이 미세하게 달라지지 않도록 검증할 필요가 있었습니다.",
          solutions: [
            {
              title: "AI 호출 0회로 작동하는 결정론적 병목 계산기",
              body: "언어 모델을 부르지 않고 순수 수식과 제약 조건만으로 공정의 병목 지점과 단계 제거 시나리오를 계산해 동일한 입력에서 동일한 근거가 나오도록 설계했습니다."
            },
            {
              title: "정의된 유한 조합 전수 대조 및 해시 기반 변경 탐지 테스트",
              body: "768개 정책 판단 조합과 31,104개 정보 공개 조건을 전수 테스트해 감량 전후 일치를 확인했습니다. 또한 한글·일본어·음수 영(-0.0)이 섞인 이력 기록의 SHA-256 해시 일관성과 변경 시 탐지 동작을 확인했습니다."
            }
          ],
          evidence: [
            {
              type: "stats",
              title: "결정론적 계산 및 코드 감량 전후 일치 테스트 수치",
              items: [
                { num: "0회", title: "병목 계산 시 AI 호출", desc: "1,771줄 순수 산술 코드로 공정 병목 및 제거 대안 계산" },
                { num: "768 / 768", title: "정책 판단 조합 일치", desc: "테스트된 위험도·행동 수준 조합에서 기존 판정 보존" },
                { num: "31,104 / 31,104", title: "정보 필터 조합 일치", desc: "정의된 유한 권한·상태 조건에서 감량 전후 일치 확인" },
                { num: "해시 탐지", title: "변경 여부 추적 기록장", desc: "저장 payload 변조('tampered') 시 해시 검증 실패 확인" }
              ]
            }
          ],
          scopeNote: "31,104/31,104는 특정 유한 조합(test_core_diet_equivalence_v0.py)의 감량 전후 일치이지 전체 시스템의 형식적 정확성 증명이 아닙니다. 또한 외부 신뢰 앵커가 없는 한 해시 기록장을 '위변조 불가능'이나 '영구 보관'으로 보증하지 않으며, 조직의 지속 학습 효능은 실증되지 않은 목표입니다.",
          codes: [
            {
              tabLabel: "test_core_diet_equivalence_v0.py",
              title: "31,104가지 조합 전수 일치 및 기록장 위변조 탐지 테스트 코드",
              path: "halforge_v4/tests/test_core_diet_equivalence_v0.py (95~125줄)",
              startLine: 95,
              repoUrl: null,
              explain: "103~106줄에서 31,104가지(9×9×8×8×6) 경우의 수를 모두 돌려 이전 결과와 똑같은지 확인하고, 115~125줄에서는 과거 기록 방식과 글자 바이트 하나까지 해시가 같은지 확인한 뒤 일부러 데이터를 건드려('tampered') 위변조를 잡아내는지 시험합니다.",
              claims: [
                { id: "c1", label: "① 31,104가지 조합 전수 일치 확인", range: "103-106", lines: [103, 104, 105, 106], tone: "blue" },
                { id: "c2", label: "② 기록장 해시 보존 및 변조 탐지", range: "115-125", lines: [115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125], tone: "green" }
              ],
              code: `        actual = GovernedContextService._candidate_claims(service, task, None, claim_ids=query)
        expected = [
            name for name in names
            if (name in query if query is not None else bool(explicit) or name in local)
            and (not explicit or name in explicit)
            and name in visible
            and claims[name].status not in {ClaimStatus.REJECTED, ClaimStatus.SUPERSEDED}
        ]
        assert [claim.claim_id for claim in actual] == expected
        cases += 1
    assert cases == 9 * 9 * 8 * 8 * len(ClaimStatus)
    assert cases == 31104


def test_ledger_refactor_preserves_legacy_hash_bytes_and_rejects_tampering():
    state = CompanyState()
    expected_previous = "GENESIS"
    payloads = [{}, {"z": "日本語 한국어", "a": [1, None, True]}, {"nested": {"b": 2, "a": -0.0}}]
    for sequence, payload in enumerate(payloads, 1):
        # Independent reference is the historical wire format, not the new helper.
        body = json.dumps(
            {"sequence": sequence, "event_type": "audit.test", "payload": payload, "prev_hash": expected_previous},
            ensure_ascii=False, sort_keys=True, default=str,
        )
        expected = hashlib.sha256(body.encode("utf-8")).hexdigest()
        row = state.append_ledger("audit.test", payload)
        assert row.event_hash == expected and row.prev_hash == expected_previous
        expected_previous = expected
    assert state.verify_ledger()
    state.ledger[1].payload["a"].append("tampered")
    assert not state.verify_ledger()`
            }
          ]
        }
      ]
    },

    /* PROJECT 03 — BROWN */
    {
      id: "project-3",
      num: "03",
      label: "03 / 물리 AI · 로봇 데이터 검증",
      name: "BROWN",
      icon: "./brown.svg",
      summary: "로봇의 작업 기록을 AI 학습용 데이터로 변환하고 검증하는 도구",
      question: "로봇이 어제 한 작업을 내일의 AI가 배울 수 있을까?",
      what: "로봇이 물건을 집을 때 남기는 기록은 기종마다 다릅니다. Brown Workbench는 센서가 읽은 값과 로봇에 내린 명령을 구분해 공통 형식으로 정리하고, 변환 과정에서 달라진 값이 없는지 확인합니다.",
      finding: "751행짜리 작업 기록에서 첫 번째 명령만 0.25라디안 바꿔도 이전 버전은 그대로 통과시켰습니다. v0.5.1은 원본을 다시 읽어 이 차이를 찾아냅니다.",
      metric: "11 / 11",
      context: "학습용 내보내기 오류 차단",
      chartNote: "기존 반례 5건과 추가 반례 6건 모두 차단",
      storyTitle: "연구의 출발점과 가설",
      storyCards: [
        { badge: "창안 동기", body: "작업을 새로 시연하기 전에, 이미 쌓인 산업 현장의 기록에서 무엇을 배울 수 있는지 알아보고자 했습니다." },
        { badge: "기록의 해석", body: "물체에 적힌 무게와 그리퍼가 실제로 느낀 힘은 다릅니다. 측정값과 사람이 붙인 설명을 구분해야 AI가 잘못된 신호를 배우지 않습니다." },
        { badge: "연구 가설", body: "작업 기록을 원본까지 추적할 수 있고 서로 비교 가능한 구간을 가려낸다면, 다른 로봇을 훈련할 때 필요한 새 시연을 줄일 수 있을지 검증합니다." },
        { badge: "공동 제작", body: "윤서준 · 서윤" }
      ],
      stepsTitle: "원본 기록에서 학습용 파일까지",
      stepsHint: "NAD 로봇의 작업 기록 한 건을 따라가며 각 단계를 선택해 보세요.",
      diagram: [["eye","원본 확인"],["layers","형식 통일"],["nodes","출처 연결"],["loop","재변환"],["check","대조"],["branch","내보내기"]],
      steps: [
        { title: "원본 확인", desc: "등록된 파일과 실제 기록이 같은지 확인하고 로봇 기종과 작업 종류를 읽습니다." },
        { title: "형식 통일", desc: "시각, 관측값, 명령을 나눕니다. 각 값에 단위와 좌표계, 측정값의 유효 여부를 함께 기록합니다." },
        { title: "출처 연결", desc: "변환된 값이 원본 파일의 몇 번째 줄에서 왔는지 남기고 학습용과 평가용 구분을 유지합니다." },
        { title: "재변환", desc: "등록된 원본 CSV를 다시 읽어 같은 규칙으로 비교 기준을 만듭니다." },
        { title: "대조", desc: "행 수와 순서, 단위, 관측값과 명령을 비교합니다. 일부 행만 남긴 기록도 여기서 걸러냅니다." },
        { title: "내보내기", desc: "검증을 통과한 기록만 지도학습용 ZIP에 넣습니다. 검증 이후 파일이 바뀌면 이전 승인을 인정하지 않습니다." }
      ],
      experimentSummary: {
        title: "정상 기록은 보존하고, 바뀐 기록은 걸러냈을까?",
        note: "v0.5.1에서 실제 OMX 로봇의 집기·옮기기 기록을 복사한 뒤, 복사본에만 오류를 넣어 시험했습니다.",
        rows: [
          { cells: ["정상 기록", "751행", "독립적으로 읽은 원본의 관측값·명령과 전수 대조하고 전체 행을 내보냈습니다."] },
          { cells: ["기존 오류", "5 / 5 차단", "명령 변경, 출처 행 번호 변경, 단위 오타·누락, 잘린 기록을 이전 버전은 모두 허용했습니다."] },
          { cells: ["추가 오류", "6 / 6 차단", "시간 이동, 유효 표시 변경, 필드 재배열, 주석을 실측값으로 변경하는 등 여섯 가지를 더 시험했습니다."] }
        ]
      },
      scope: "이 시험은 변환된 기록이 원본과 일치하는지 확인합니다. 서로 다른 로봇이 같은 물체를 같은 힘으로 잡았는지, 기존 기록으로 새 로봇의 시연 횟수를 줄일 수 있는지는 아직 입증하지 못했습니다.",
      meta: [{ url: brownRepo }, { text: "v0.5.1 검증 보고서 ↗", url: `${brownSource}/INTEGRITY_RESULTS.md` }],
      points: [
        {
          cardTitle: "바뀐 명령 한 개를 찾는 방법",
          highlights: ["원본을 다시 변환해 값과 단위를 대조합니다."],
          problem: "첫 명령의 각도를 바꿔도 파일 형식과 행 수는 멀쩡합니다. 형식 검사만으로는 이 오류를 찾을 수 없습니다.",
          solutions: [{ title: "원본에서 비교 기준 만들기", body: "원본에서 다시 만든 배열과 제출된 배열을 비교합니다. 단위와 필드 구성이 같아도 값 하나가 다르면 내보내기를 중단합니다." }],
          evidence: [],
          scopeNote: "등록된 NAD 원본을 재변환하는 경로의 검사입니다.",
          codes: [{
            title: "재변환 결과 대조", path: "product_v05/qualification.py", startLine: 82,
            repoUrl: `${brownSource}/qualification.py#L82-L87`,
            explain: "항목 구성, 배열 크기, 자료형, 실제 값을 차례대로 비교합니다.",
            code: ` if m["channels"]!=expected_channels:raise ValueError("replay channel semantics/unit/fields mismatch")
 if set(a)!=set(expected):raise ValueError("replay array keys mismatch")
 for k,v in expected.items():
  w=np.asarray(a[k])
  if w.shape!=v.shape or w.dtype!=v.dtype or not np.array_equal(w,v,equal_nan=True):
   raise ValueError("replay mismatch: "+k)`
          }]
        },
        {
          cardTitle: "검증이 끝난 파일이 바뀌었다면",
          highlights: ["이전 승인 기록이 지금도 유효한지 확인합니다."],
          problem: "파일을 한 번 승인한 뒤 덮어쓰면, 같은 이름 아래에 검증하지 않은 내용이 남을 수 있습니다.",
          solutions: [{ title: "승인 당시의 조건과 대조", body: "파일 내용과 원본 목록, 변환 코드의 지문을 승인 시점과 비교합니다. 하나라도 달라지면 다시 검증해야 합니다." }],
          evidence: [],
          scopeNote: "승인 시점 이후의 변경을 확인합니다. 센서 자체의 정확도는 별도로 검증해야 합니다.",
          codes: [{
            title: "승인 기록 유효성 확인", path: "product_v05/qualification.py", startLine: 55,
            repoUrl: `${brownSource}/qualification.py#L55-L59`,
            explain: "검증 버전과 세 가지 지문이 일치하고 원본 재변환을 통과한 기록만 인정합니다.",
            code: `def proof_current(proof,artifact):
 if not isinstance(proof,dict):return False
 return (proof.get("version")==VERSION and proof.get("artifact_sha256")==artifact and
         proof.get("registry_sha256")==registry()[1] and proof.get("converter_sha256")==converter()[1] and
         proof.get("qualification")=="verified_replay")`
          }]
        }
      ]
    }
  ]
};

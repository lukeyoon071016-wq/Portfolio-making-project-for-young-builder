/* ==========================================================================
   PORTFOLIO_DATA — Single source of truth for Surface + Modal Evidence
   Adding Project 3 later only requires appending a new entry to `projects`.
   All copy, metrics, code snippets, and scope notes are sourced verbatim
   from PORTFOLIO.md and SITE_MATERIALS.md.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  siteUrl: "https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/",

  intro: {
    profiles: [
      {
        name: "윤서준",
        en: "Seojun Yoon",
        handle: "yoonsj0305",
        url: "https://github.com/yoonsj0305"
      },
      {
        name: "서윤",
        en: "Seo yoon",
        handle: "lukeyoon071016-wq",
        url: "https://github.com/lukeyoon071016-wq"
      }
    ],
    headline: "프런티어 모델의 크기에 기대지 않고, 문제의 구조를 추상화하고 독립 검증으로 통제하는 시스템을 설계합니다.",
    lead: "AI 모델 하나에 모든 판단과 연산을 맡기면 조직에서는 권한 경계가 무너지고, 문제 풀이에서는 불필요한 계산이 끝없이 늘어납니다. 이 질문을 두 방향으로 밀어붙여, 조직의 의사결정·권한 통제 커널인 HAL Forge와 필요 계산량 자체를 줄이는 구조 발견·검증 연구 NEUMANN을 만들었습니다.",
    collab: {
      human: "해결할 문제 정의, 아키텍처 경계, 사전등록 검증 기준과 모델 폐기 결정은 직접 세우고 책임집니다.",
      ai: "코드 구현과 리팩토링, 반복 회귀 테스트는 AI 코딩 에이전트와 협업해 속도를 높였으며, 본질에서 벗어난 제안과 기준 미달 모델은 직접 덜어냈습니다."
    }
  },

  footer: {
    copy: "AI가 스스로 판단하고 계산하는 범위가 넓어질수록, 무엇을 계산하지 않을지 정하는 추상화와 결과를 독립적으로 검증하는 통제 구조가 더 중요해진다고 생각합니다. 이 두 축을 실제 현장과 저사양 로컬 환경에서도 작동하는 시스템으로 계속 밀어붙이고자 합니다.",
    links: [
      { label: "윤서준 (Seojun Yoon) GitHub", value: "github.com/yoonsj0305 ↗", url: "https://github.com/yoonsj0305" },
      { label: "서윤 (Seo yoon) GitHub", value: "github.com/lukeyoon071016-wq ↗", url: "https://github.com/lukeyoon071016-wq" },
      { label: "Project 02 · NEUMANN (Public)", value: "yoonsj0305/NEUMANN ↗", url: "https://github.com/yoonsj0305/NEUMANN" },
      { label: "Project 01 · HAL Forge", value: "Private · 코드 발췌 공개", url: null }
    ]
  },

  projects: [
    /* ======================================================================
       PROJECT 01 — HAL Forge
       ====================================================================== */
    {
      id: "project-1",
      chapter: "01 / PROJECT",
      subLabel: "Organization & Execution Control Kernel",
      title: "HAL Forge",
      subtitle: "기업들의 문제 해결·의사결정 원리를 소프트웨어로 옮기고 AI의 초안 생성과 실행 권한을 분리한 Company OS 커널",
      badges: [
        { label: "Private Repository", tone: "private" },
        { label: "2026.09 – 2026.12", tone: "neutral" },
        { label: "1,051 Commits", tone: "neutral" },
        { label: "Python · FastAPI · SQLite / Postgres", tone: "muted" }
      ],
      why: "SpaceX, Tesla, Palantir, 파나소닉 같은 기업들이 문제를 정의하고, 병목을 찾고, 실패에서 학습하는 원리를 문서가 아니라 실제 작동하는 소프트웨어 구조로 구현할 수 있을까에서 출발했습니다. 동시에 AI 에이전트가 조직에서 일할 때 모델의 문장 출력이나 과거 성공 이력이 곧바로 실행 권한이나 확정 사실이 되지 않도록 막는 통제 경계가 필요했습니다.",
      what: "현장의 관찰과 문제를 입력받아 스코프된 온톨로지 맥락과 제1원칙 병목 시나리오를 구성하고, 단일 권한·예산 게이트웨이를 통과한 작업만 실행한 뒤 독립 검증을 거쳐 SHA-256 해시 원장과 로컬 웹 콘솔(/console)에 남기는 폐쇄 루프 운영 커널을 구축했습니다.",
      flow: {
        title: "폐쇄 루프 실행·통제 파이프라인 (company_os)",
        steps: [
          { num: "01", title: "관찰 & 문제 등록", module: "shadow_company.py · problem_admission.py", desc: "현장 관찰과 원장 대조를 통과한 문제만 임무 후보로 수용", key: false },
          { num: "02", title: "스코프 맥락 & 제1원칙 계산", module: "logic_runtime.py · first_principles.py", desc: "권한 범위로 절단된 온톨로지 투영 + LLM 없는 산술 병목 컴파일", key: false },
          { num: "03", title: "단일 권한·예산 게이트", module: "runtime.py · durable_admission.py", desc: "허가증·권한 epoch·누적 예산을 SQLite 단일 트랜잭션으로 원자 봉쇄", key: true },
          { num: "04", title: "Draft-Only 로컬 추론", module: "bound_invocation.py · action_runtime.py", desc: "추론 전·후 이중 권한 검사(회수 시 응답 폐기) + 전이 해시 대조", key: true },
          { num: "05", title: "독립 검증 & 해시 원장", module: "state.py · capability.py", desc: "SHA-256 원장 기록 후 독립 검증 결과로만 지식·역량 갱신", key: false }
        ],
        branches: [
          { tag: "DENY / Conflict", text: "단계 03 → 중복 허가증·교차 승인 재사용·누적 예산 초과 시 실행 진입 전 즉시 차단" },
          { tag: "PermissionError", text: "단계 04 → 추론 진행 중 권한 cut 발생 시 응답 즉시 폐기, 전이 불일치 시 중단" }
        ]
      },
      scope: "로컬 기동·CI 통합 검증(RC1 보안 수리 기준 1,325 PASS, 11/23 통합 개발 기록 1,940 passed)과 3개 도메인 하네스(REAL-004 FabSearch 등)까지 검증했습니다. 실제 기업 장기 적용 효과와 실운영 로컬 모델 attestation(#69), 실사용자 Ask 트레이스 누적 검증(#51)은 열린 게이트로 남겨 두었습니다.",
      points: [
        /* -------------------- POP-P1-1 -------------------- */
        {
          id: "pop-p1-1",
          tag: "Core Idea 01 · 권한 경계",
          statusLabel: "Verified",
          statusTone: "green",
          cardTitle: "AI 초안(Draft)과 실행 권한(Action)의 완전 분리",
          cardSummary: "모델이 추론하는 도중이라도 사람이 권한을 끊으면 응답 자체를 폐기하고, 과거 성숙도가 실행 허가를 대신하지 못하게 막았습니다.",
          factBadges: ["추론 전·후 이중 권한 검사", "성숙도→권한 참조 0건"],
          actionLabel: "코드와 구조 보기",
          modules: ["company_os/bound_invocation.py", "company_os/capability.py"],
          problem: "AI 에이전트에게 업무를 맡길 때 가장 위험한 지점은 모델이 그럴듯하게 생성한 출력을 시스템이 곧바로 확정 사실이나 실행 명령으로 받아들이는 것입니다. 또한 모델이 추론을 돌리는 수 초 사이에 운영자가 비상 중지(권한 cut)를 걸더라도, 이미 끝난 응답이 뒤늦게 반영되면 통제가 깨집니다.",
          decisions: [
            { title: "추론 전·후 이중 권한 검사와 응답 즉시 폐기", body: "로컬 모델(127.0.0.1:11434 loopback 전용) 호출 직전 요청 해시와 컨텍스트 번들 해시를 고정하고, await 직전·직후 모두 assert_current_task_authority를 강제했습니다. 추론 도중 권한이 회수되면 응답을 반환하지 않고 PermissionError로 폐기하며, 살아남은 응답도 Company Fact가 아닌 Draft로만 남깁니다." },
            { title: "역량 성숙도와 실행 권한의 분리", body: "성숙도(UNPROVEN → FOAK → REPEATABLE → MATURE)는 독립 검증된 결과로만 올라가지만, 런타임 실행 허가 코드(runtime.py, action_runtime.py, productization.py)에서는 이 변수를 단 한 번(0건)도 참조하지 않도록 격리했습니다." }
          ],
          dataBlocks: [
            {
              type: "table",
              title: "코드 경계 비교",
              subtitle: "[MAT-P1-DATA-1]",
              headers: ["통제 항목", "일반 에이전트 래퍼의 취약 지점", "HAL Forge 커널의 코드 강제 경계"],
              rows: [
                { cells: ["모델 출력의 지위", "LLM 응답을 곧바로 상태 변경이나 확정 데이터로 반영", "temperature=0.0, \"draft only\" 제약; Company Fact 자동 승격 금지"] },
                { cells: ["추론 중 비상 권한 회수", "이미 호출된 LLM 응답이 끝난 뒤 그대로 후속 로직 실행", "await invoke() 직전·직후 권한 검사 강제 → 회수 시 응답 폐기"] },
                { cells: ["과거 성공 이력(maturity)", "숙련/신뢰 점수가 높으면 자동 승인 범위 확대", "CapabilityGraph 성숙도를 실행 허가 조건에서 참조하는 코드 0건"] },
                { cells: ["외부 네트워크 경로", "외부 클라우드 SDK 및 환경변수 프록시 경유", "httpx.AsyncClient(trust_env=False)로 loopback(127.0.0.1:11434)만 허용"] }
              ]
            }
          ],
          codes: [
            {
              id: "mat-p1-code-1",
              title: "추론 await 전·후 권한 재검사와 인플라이트 응답 즉시 폐기",
              path: "halforge_v4/src/halforge_v4/company_os/bound_invocation.py:614-648",
              startLine: 614,
              repoUrl: null,
              claims: [
                { id: "c1", label: "추론 직전 권한 재검사", range: "627-629", lines: [627, 628, 629], tone: "blue" },
                { id: "c2", label: "로컬 모델 추론 await", range: "631-636", lines: [631, 632, 633, 634, 635, 636], tone: "violet" },
                { id: "c3", label: "인플라이트 권한 cut → 응답 폐기", range: "637-641", lines: [637, 638, 639, 640, 641], tone: "amber" },
                { id: "c4", label: "최종 정체성 확인 후 재검사", range: "646-648", lines: [646, 647, 648], tone: "green" }
              ],
              callout: "로컬 모델 추론(await self.invoker.invoke)에 들어가기 직전(627-629)뿐 아니라 추론이 끝난 직후(639-641)와 런타임 정체성 재확인 직후(646-648)까지 세 차례 권한을 재검사합니다. 추론 도중 사람이 권한을 끊으면 이미 생성된 응답이라도 외부로 반환하지 않고 즉시 예외로 폐기합니다.",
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
          ],
          scopeNote: "로컬 loopback 바인딩 모델 호출 경로 기준입니다. 실제 외부 Ollama 프로세스에서의 런타임 정체성 대조는 실증 게이트 #69에서 추가 검증 예정입니다."
        },

        /* -------------------- POP-P1-2 -------------------- */
        {
          id: "pop-p1-2",
          tag: "Core Idea 02 · 원자적 봉쇄 & 자체 감사",
          statusLabel: "1,324 PASS",
          statusTone: "green",
          cardTitle: "단일 트랜잭션 허가·예산 봉쇄와 7개 보안 결함 자체 수리",
          cardSummary: "일회용 허가증과 누적 예산을 SQLite 단일 트랜잭션으로 잠그고, 1,298개 테스트 통과 직후 직접 침투 감사를 돌려 보안 구멍 7군을 찾아 고쳤습니다.",
          factBadges: ["1,298 → 1,324 PASS 수리", "교차 승인 100회 재현 차단"],
          actionLabel: "코드와 감사 내역 보기",
          modules: ["company_os/durable_admission.py", "company_os/approval_adapter.py", "Issue #79"],
          problem: "권한 확인과 예산 차감이 여러 단계로 쪼개져 있으면 동시 요청 시 같은 허가증(permit_nonce)이나 Idempotency-Key가 중복 통과하거나 누적 예산을 넘길 수 있습니다. 또한 1,298개 자동 테스트가 모두 통과한 직후에도, 그 숫자가 곧 보안 경계가 닫혔다는 증거인지 의심해 봐야 했습니다.",
          decisions: [
            { title: "SQLite 단일 트랜잭션 원자 봉쇄", body: "DurableAdmissionStore가 WAL + BEGIN IMMEDIATE 단일 트랜잭션 안에서 권한 epoch 일치, decision_id / permit_nonce / (run_id, idempotency_key) 중복 여부, 그리고 예약·실사용·미확정 노출·예상 비용 합산의 상한 초과 여부를 한 번에 판정해 거부합니다. 사람 승인 역시 task_authority_fingerprint에 결속해 교차 태스크 재사용 100회를 전량 차단했습니다." },
            { title: "통과 기준선 위에서의 자체 침투 감사(#79)", body: "1,298 PASS 동결 직후 8가지 공격·경계 시나리오를 직접 재현해 워크스페이스 우회, human shutdown 후 실행 허용, HOLD 상태 콜백 통과, 동시 멱등 키 경쟁 등 7개 보안 결함군을 찾아냈고, 커널 내부 경계를 직접 고쳐 1,324 PASS 및 Postgres/Redis 16 동시 claim 테스트로 닫았습니다." }
          ],
          dataBlocks: [
            {
              type: "table",
              title: "자체 보안 감사 & 검증 마일스톤",
              subtitle: "[MAT-P1-DATA-2]",
              headers: ["시점 / 마일스톤", "통과 테스트 기록", "핵심 검증 내용"],
              rows: [
                { cells: ["2026-09-20 · RC1 기준선", "1,143 PASS / 0 FAIL", "Company OS v1 RC1 초기 통합 기준선 동결"] },
                { cells: ["2026-09-22 · #79 자체 감사", "1,298 → 1,324 PASS", "침투 재현 8건 중 7개 보안 결함군 적발·수리 + Postgres/Redis 16 동시 claim 검증"], highlight: true },
                { cells: ["PR #81 · 실운영 브라우저 점검", "1,325 PASS", "Windows 로컬 브라우저 /console 403 차단 발견 → loopback GET 허용 수리"] },
                { cells: ["교차 승인 방어 & 11/23 통합", "100-replay 차단 · 1,940 passed", "task_authority_fingerprint 교차 재사용 100회 차단 + 11/23 기록(13 skipped)"] }
              ],
              defects: {
                title: "Issue #79에서 직접 찾아 닫은 7개 보안 결함군",
                tags: [
                  "① 워크스페이스 멤버십 우회",
                  "② human shutdown 후 신규 실행 허용",
                  "③ ALLOW 뒤 HOLD 상태 콜백 통과",
                  "④ 중복 trusted outcome 수용",
                  "⑤ 로컬 콘솔 loopback 미검사",
                  "⑥ 동시 HTTP Idempotency-Key 경쟁",
                  "⑦ authority digest 내 모델 제어 누락"
                ]
              }
            },
            {
              type: "meters",
              title: "단일 트랜잭션 예산 상한식 (개념 구성) & 재현 차단 지표",
              subtitle: "durable_admission.py · Issue #79",
              items: [
                {
                  kind: "segments",
                  title: "교차 태스크 승인 재사용 차단률 (100회 테스트)",
                  value: "100 / 100",
                  filled: 20,
                  total: 20,
                  tone: "green",
                  footLeft: "task_authority_fingerprint 결속",
                  footRight: "전량 차단 확인"
                },
                {
                  kind: "segments",
                  title: "#79 침투 재현 시나리오 결함 수리 완료",
                  value: "7 / 7 결함군",
                  filled: 20,
                  total: 20,
                  tone: "blue",
                  footLeft: "1,298 PASS 동결 직후 8건 재현 감사",
                  footRight: "1,324 PASS 마감"
                }
              ]
            }
          ],
          codes: [
            {
              id: "mat-p1-code-2",
              title: "SQLite 단일 트랜잭션 내 권한 일치 · 중복 허가증 · 누적 예산 원자 차단",
              path: "halforge_v4/src/halforge_v4/company_os/durable_admission.py:408-447",
              startLine: 408,
              repoUrl: null,
              claims: [
                { id: "c1", label: "권한 root·epoch·예산 상한 변조 검사", range: "410-418", lines: [410, 411, 412, 413, 414, 415, 416, 417, 418], tone: "blue" },
                { id: "c2", label: "허가증·멱등 키 중복 재사용 차단", range: "420-433", lines: [420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433], tone: "amber" },
                { id: "c3", label: "누적 비용 상한 초과 원자 거부", range: "438-442", lines: [438, 439, 440, 441, 442], tone: "green" }
              ],
              callout: "BEGIN IMMEDIATE로 잠근 단일 트랜잭션 안에서 ① 현재 권한 root·epoch·예산 상한 변조 여부(410-418), ② decision_id·permit_nonce·(run_id, idempotency_key) 재사용 여부(420-433), ③ 예약·실사용·미확정 노출·예상 비용 합산치(projected)의 상한 초과 여부(438-442)를 동시에 검사해 경쟁 조건을 차단합니다.",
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
          ],
          scopeNote: "SECURITY_BOUNDARY_REMEDIATION_V0.md(1,324 PASS) 및 PR #81 로컬 콘솔 수리(1,325 PASS), 11/23 통합 개발 기록(1,940 passed, 13 skipped) 기준입니다."
        },

        /* -------------------- POP-P1-3 -------------------- */
        {
          id: "pop-p1-3",
          tag: "Core Idea 03 · 제1원칙 산술 & 동등성 감량",
          statusLabel: "31,104 Exact",
          statusTone: "blue",
          cardTitle: "LLM 없는 제1원칙 병목 계산과 31,104조합 동등성 리팩토링",
          cardSummary: "공정 병목·단계 제거 대안은 LLM 추측 대신 결정론적 산술로 계산하고, 343개 모듈 감량 전후 31,104개 조합과 원장 해시가 바이트 단위로 같음을 증명했습니다.",
          factBadges: ["768 정책 × 31,104 조합 일치", "SHA-256 원장 바이트 보존"],
          actionLabel: "검증 코드와 수치 보기",
          modules: ["company_os/first_principles.py", "tests/test_core_diet_equivalence_v0.py"],
          problem: "공정에서 어디가 병목이고 어떤 불필요한 단계를 덜어내야 하는지까지 LLM의 자유 생성에 맡기면 실행 때마다 답이 흔들리고 근거를 감사할 수 없습니다. 반대로 기능이 늘어나 커널이 343개 모듈로 커졌을 때, 기존 정책 판정이나 해시 원장이 미묘하게 깨지지 않게 감량하는 방법도 필요했습니다.",
          decisions: [
            { title: "결정론적 제1원칙 컴파일러(first_principles.py)", body: "LLM 호출 없이 순수 산술과 제약 조건만으로 직렬 공정의 병목과 단계 제거 시나리오를 계산하고, 6차원 Pareto 비교와 SHA-256 봉인 리뷰를 생성하도록 설계했습니다." },
            { title: "전수 조합 동등성 증명 후 감량(core-diet)", body: "중복된 정책·컨텍스트 분기와 해시 경로를 걷어내면서 768개 정책 입력 조합 전수, 31,104개 claim 가시성·상태 조합 전수, 다국어·음수 영(-0.0)을 포함한 기존 원장 SHA-256 바이트 동일성을 고정 테스트로 증명했습니다. REAL-005 도중 발견한 set 직렬화 순서 불일치 해시 버그도 정렬 정규화로 함께 잡았습니다." }
          ],
          dataBlocks: [
            {
              type: "stats",
              title: "결정론적 계산 & 동등성 검증 수치",
              subtitle: "[MAT-P1-DATA-3]",
              items: [
                { val: "0 calls", label: "LLM 호출 (first_principles.py)", desc: "1,771줄 결정론적 산술 컴파일러 · 6차원 Pareto 비교" },
                { val: "768", label: "정책 결정 조합 일치", desc: "ActionLevel × RiskLevel × 5개 조건 전수 호출 순서 보존" },
                { val: "31,104", label: "Claim 필터 조합 일치", desc: "명시 쿼리·로컬·가시성·상태(9×9×8×8×6) 전수 동등성" },
                { val: "Byte-Exact", label: "SHA-256 원장 & 계약 해시", desc: "다국어·-0.0 바이트 보존 + set 비결정성 정렬 정규화" }
              ]
            }
          ],
          codes: [
            {
              id: "mat-p1-code-3",
              title: "31,104개 컨텍스트 조합 전수 일치 및 SHA-256 원장 바이트 보존 회귀 테스트",
              path: "halforge_v4/tests/test_core_diet_equivalence_v0.py:95-125",
              startLine: 95,
              repoUrl: null,
              claims: [
                { id: "c1", label: "31,104조합 전수 일치 단언", range: "103-106", lines: [103, 104, 105, 106], tone: "blue" },
                { id: "c2", label: "레거시 직렬화 SHA-256 바이트 보존 & 변조 검출", range: "115-125", lines: [115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125], tone: "green" }
              ],
              callout: "core-diet 커널 감량 리팩토링이 기존 동작을 바꾸지 않았음을 전수 조합으로 고정한 테스트입니다. 31,104개(9×9×8×8×6) 조합 일치를 단언(103-106)하고, 새 헬퍼가 아닌 과거 직렬화 포맷 기준 SHA-256 해시 동일성 및 1건 변조(tampered) 즉시 검출을 검증합니다(115-125).",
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
          ],
          scopeNote: "test_core_diet_equivalence_v0.py 고정 회귀 테스트 및 REAL-004~006 합성·통합 실증 하네스 기준입니다."
        }
      ]
    },

    /* ======================================================================
       PROJECT 02 — NEUMANN
       ====================================================================== */
    {
      id: "project-2",
      chapter: "02 / PROJECT",
      subLabel: "Structure Discovery & Independent Verification Research",
      title: "NEUMANN",
      subtitle: "파라미터 확장 대신 구조 발견·추상화와 원문제 독립 검증으로 필요 계산량 자체를 줄이는 문제 해결 연구 프레임워크",
      badges: [
        { label: "Public GitHub ↗", tone: "public", url: "https://github.com/yoonsj0305/NEUMANN" },
        { label: "2026.09 – 2026.12", tone: "neutral" },
        { label: "156 Modules · 103 Runners", tone: "neutral" },
        { label: "Python · NumPy / SciPy", tone: "muted" }
      ],
      why: "존 폰 노이만의 강점이 빠른 계산이 아니라 문제를 구조화·추상화해 애초에 필요한 계산량 자체를 줄인 데 있었다는 생각에서 출발했습니다. 대규모 파라미터와 컴퓨팅 자원에만 기대지 않고, 구조 발견·절차 합성과 지식 재사용만으로 최소한의 필수 계산으로 문제를 풀 수 있는지 실험으로 확인하고자 했습니다.",
      what: "선형 시스템·조합(MIS)·표준형 LP·합성 과제를 입력받아 구조 축소나 실행 절차 조합을 조언(advisory)으로만 제안하고, 외부 솔버 없이 원문제 독립 검증기를 통과한 해답만 채택(실패 시 원문제 직접 풀이로 자동 복귀)하며 탐색·검증·학습 상각 비용을 모두 합산해 판정하는 연구 프레임워크를 만들었습니다.",
      flow: {
        title: "구조 축소 조언 · 원문제 독립 검증 · 전체 비용 계량 파이프라인",
        steps: [
          { num: "01", title: "원문제 & 불변 특징 투영", module: "lp_equivalence_quotient_v099.py", desc: "부호 치환·열 스케일 변환에 흔들리지 않는 8차원 quotient_columns 추출", key: false },
          { num: "02", title: "구조 축소 제안 (Advisory)", module: "SupportMLP · block_discovery.py", desc: "433파라미터 모델·결정적 발견기가 후보 순위만 조언(실행 권한 없음)", key: false },
          { num: "03", title: "축소 풀이 & 원문제 독립 인증", module: "lp_certificate_v081.py · structural_compression.py", desc: "복원된 해를 외부 솔버 없이 원문제 전체 계수·유리수 방정식으로 검증", key: true },
          { num: "04", title: "실패 시 자동 Direct 복귀", module: "learned_compression.py · lp_q34_support_v097.py", desc: "인증 실패 시 제안을 즉시 버리고 원문제 직접 풀이로 안전 복귀", key: true },
          { num: "05", title: "전체 비용 합산 & 판정", module: "lp_expand4_holdout_v102.py", desc: "특징+추론+축소 풀이+인증+복귀+상각 학습비까지 모두 합산해 비율 판정", key: false }
        ],
        branches: [
          { tag: "EXPAND4 → Direct", text: "단계 03 (2m 인증 실패) → 4m 확장 재시도 → 여전히 실패 시 원문제 Direct 풀이(실패 비용 전부 과금)" }
        ]
      },
      scope: "v0.0.102 총비용 단축(0.253×)은 구성된 LP 패밀리 48-view holdout 기준이며, 12월 구조 추상화·합성 성과들(ABS, LEAN6, REPX2 등) 역시 제한된 실험 조건에서의 기록입니다. 독립 문제군 일반화와 자율 발명은 계속 연구 중입니다.",
      points: [
        /* -------------------- POP-P2-1 -------------------- */
        {
          id: "pop-p2-1",
          tag: "Core Idea 01 · 검증 주권 분리",
          statusLabel: "Solver-Free",
          statusTone: "green",
          cardTitle: "학습 제안은 조언 전용, 채택은 원문제 독립 검증만 허용",
          cardSummary: "축소된 문제에서 얻은 해답을 그대로 믿지 않고, 외부 솔버 없이 원문제 전체 계수·방정식에 대입해 통과한 제안만 채택합니다.",
          factBadges: ["Solver-Free 원문제 인증", "실패 시 자동 Direct 복귀"],
          actionLabel: "검증 코드 보기",
          modules: ["neumann1/lp_certificate_v081.py", "neumann1/learned_compression.py"],
          problem: "학습 모델이 문제를 작게 압축해 빠르게 풀었다고 해도, 축소 과정에서 본질적인 제약이 빠졌다면 그 해답은 원래 문제에서는 틀린 답이 됩니다. 학습 모델의 점수나 축소된 문제 내부의 성공 여부를 그대로 믿으면 계산 생략이 곧 정확도 손실로 이어집니다.",
          decisions: [
            { title: "Advisory-Only 제안 루프", body: "학습 모델이 내놓는 축소 후보 점수는 오직 검사 순서를 정하는 조언(proposal_budget 내 우선순위)으로만 취급합니다(check_scored_proposals)." },
            { title: "외부 솔버 없는 원문제 직접 인증과 자동 복귀", body: "선형 시스템은 유리수(Fraction) 원 전체 방정식에 대입해 검증하고, 표준형 LP는 scipy.optimize.linprog를 부르지 않고 원문제 (A, b, c) 행렬·벡터만으로 primal 등식 잔차, 비음수 조건, dual 실행가능성, primal-dual 목적함수 gap을 스케일 인식 허용오차(1e-8)로 직접 계산합니다. 실패 시 즉시 Direct 풀이로 복귀합니다." }
          ],
          dataBlocks: [],
          codes: [
            {
              id: "mat-p2-code-1a",
              tabLabel: "lp_certificate_v081.py",
              title: "외부 LP 솔버 없이 원문제 (A, b, c) 계수만으로 직접 계산하는 독립 인증기",
              path: "neumann1/lp_certificate_v081.py:94-130",
              startLine: 94,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/neumann1/lp_certificate_v081.py#L94-L130",
              claims: [
                { id: "c1", label: "원문제 행렬 곱 (ax, aty, slack)", range: "96-98", lines: [96, 97, 98], tone: "blue" },
                { id: "c2", label: "primal 등식 잔차·허용오차", range: "103-105", lines: [103, 104, 105], tone: "green" },
                { id: "c3", label: "dual 실행가능성 & 목적함수 gap", range: "112-117", lines: [112, 113, 114, 115, 116, 117], tone: "amber" },
                { id: "c4", label: "gap 허용오차 스케일링", range: "121-123", lines: [121, 122, 123], tone: "violet" }
              ],
              callout: "축소된 LP에서 구해 복원한 해(primal, dual)를 검증할 때 외부 솔버(linprog)를 다시 부르지 않습니다. 원문제 행렬 matrix와 벡터 rhs, cost에 직접 곱해 등식 잔차, 비음수 위반, 쌍대 실행가능성, 목적함수 차이를 스케일 인식 허용오차로 판정합니다.",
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
              id: "mat-p2-code-1b",
              tabLabel: "learned_compression.py",
              title: "학습 모델의 점수를 조언(우선순위)으로만 제한하는 제안 검사 루프",
              path: "neumann1/learned_compression.py:639-673",
              startLine: 639,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/neumann1/learned_compression.py#L639-L673",
              claims: [
                { id: "c1", label: "proposal_budget 내 검사 순서만 조언", range: "648", lines: [648], tone: "blue" },
                { id: "c2", label: "원문제 유리수 검증 실패 시 즉시 reject", range: "663-672", lines: [663, 664, 665, 666, 667, 668, 669, 670, 671, 672], tone: "green" }
              ],
              callout: "학습 모델이 매긴 scored_candidates는 proposal_budget 안에서 검사 순서만 결정합니다(648). 각 후보는 materialize_reduction 내부의 원문제 전체 방정식 유리수 검증을 통과하지 못하면(None) 그 자리에서 rejected로 버려집니다(664-670).",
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
          ],
          scopeNote: "neumann1 main 브랜치 선형 압축 및 표준형 LP 독립 인증 파이프라인 기준입니다."
        },

        /* -------------------- POP-P2-2 -------------------- */
        {
          id: "pop-p2-2",
          tag: "Core Idea 02 · 자체 모델 폐기 & 총비용 단축",
          statusLabel: "Family PASS · 0.253×",
          statusTone: "amber",
          cardTitle: "표면 드리프트 수리(0.172 → 1.78e-15)와 총비용 75% 절감",
          cardSummary: "느린 자체 ML 모델은 즉시 폐기하고, 부호·스케일 불변 특징으로 드리프트를 잡아 433파라미터 모델로 학습 상각비 포함 총비용을 Direct 대비 0.253×로 줄였습니다.",
          factBadges: ["드리프트 1.78e-15", "433 params · 총비용 0.253×"],
          actionLabel: "전후 수치와 코드 보기",
          modules: ["experiments/lp_equivalence_quotient_v099.py", "experiments/lp_expand4_holdout_v102.py"],
          problem: "초기 실험에서는 직접 학습시킨 ML 모델이 오히려 방해가 됐습니다. v0.0.40에서는 결정적 그래프 알고리즘이 100% 정확도를 내자 학습 점수기가 불필요해졌고, v0.0.68에서는 원문제 검증 시간을 합산하자 학습시킨 MLP 압축 경로(95.5~103.7ms)가 그냥 푸는 것(3.23~3.39ms)보다 약 30배 느렸습니다. 이어진 LP 실험(v0.0.88~98)에서도 행 부호나 열 스케일만 바꿨는데 예측이 흔들리는 표면 드리프트(0.172335) 때문에 연달아 기준에 미달했습니다.",
          decisions: [
            { title: "기준 미달 자체 모델의 즉시 폐기와 실패 보존", body: "v0.0.40 학습 점수기는 삭제(DELETE)하고, v0.0.68의 느린 모델과 첫 T4 GPU 실행 0/12 FAIL(thinking=True로 256토큰 소진)도 덮어쓰지 않고 원형 보존해 원인 분석의 출발점으로 삼았습니다." },
            { title: "불변 Quotient 특징 교체와 전체 비용 합산 검증", body: "v0.0.99 감사에서 부호에 민감한 D.mean(0) 채널을 찾아내 행 부호 치환·양의 열 스케일에 불변인 8차원 quotient_columns로 교체했고, 드리프트를 0.172335 → 1.78e-15로 낮췄습니다. 단 433파라미터 SupportMLP(8→16→16→1)와 2m→4m 확장을 결합해 학습 상각비 포함 총비용을 Direct 대비 최대 0.2529×(신규 48뷰 무실패)로 줄였습니다." }
          ],
          dataBlocks: [
            {
              type: "timeline",
              title: "버전별 실패 보존 → 수리 → 총비용 돌파 궤적",
              subtitle: "[MAT-P2-DATA-2] · Rollback & Recovery View",
              items: [
                { ver: "v0.0.40", state: "fail", badge: "DELETE", title: "선형 시스템 2×2 블록 발견 (256문항)", metric: "결정적 그래프 발견 F1·안전 유지율 100% (unsafe 0)", action: "학습 점수기 삭제, 결정적 채택" },
                { ver: "v0.0.68", state: "fail", badge: "FAIL (~30×)", title: "16은닉 MLP 학습 압축기 총 추론 시간", metric: "검증 합산 95.46–103.72 ms vs Direct 3.23–3.39 ms", action: "배포 경로에서 자체 ML 즉시 제외" },
                { ver: "v0.0.98", state: "fail", badge: "FAIL (<0.80)", title: "표준형 LP 표면 등가 변환 (m128)", metric: "utility recovery 0.7563 / 0.6614 (통과 하한 0.80 미달)", action: "실패 보존 → 드리프트 감사 착수" },
                { ver: "v0.0.99", state: "fix", badge: "DRIFT FIX", title: "부호 민감 D.mean(0) → quotient_columns 교체", metric: "표면 등가 변환 드리프트 0.172335 → 1.78e-15", action: "부호 치환·양의 열 스케일 불변성 확보" },
                { ver: "v0.0.102", state: "pass", badge: "PASS (Family)", title: "433파라미터 SupportMLP + 2m→4m 신규 48-view holdout", metric: "min utility 0.8056 · max burden 0.0345 · max 총비용/Direct 0.2529× (48/48 무실패)", action: "구성된 LP 패밀리 한정 통과 고정", highlight: true },
                { ver: "v0.0.103", state: "limit", badge: "LIMIT (m256)", title: "더 큰 스케일(m256) 확장 한계 점검", metric: "m256 surface utility 0.7826 < 0.80 · Direct 32건 실패", action: "확대 해석 금지 — 범위 엄격 한정" }
              ],
              annotation: "v0.0.68: \"모델 추론만 재지 않고 원문제 검증 시간까지 합산하자 Direct보다 30배 느려 즉시 폐기\" · v0.0.99→v0.0.102: \"드리프트를 1.78e-15로 잡은 뒤 단 433파라미터로 학습 상각비 포함 Direct 대비 최대 25.3% 비용 달성 (구성된 LP 패밀리 48-view 기준)\""
            },
            {
              type: "meters",
              title: "v0.0.102 핵심 지표 대비 (구성된 LP 패밀리 48-view holdout)",
              subtitle: "lp_expand4_holdout_v102.py",
              items: [
                {
                  kind: "compare",
                  title: "총비용 대비 (탐색+검증+학습상각 포함)",
                  value: "0.2529×",
                  rows: [
                    { label: "Direct 기준", pct: 100, text: "1.0000×", tone: "muted" },
                    { label: "v0.0.102 최대", pct: 25.29, text: "0.2529×", tone: "green" }
                  ],
                  footLeft: "48 / 48 holdout 무실패",
                  footRight: "Direct 대비 약 75% 절감"
                },
                {
                  kind: "compare",
                  title: "표준형 LP Utility 하한(0.80) 충족 여부",
                  value: "0.8056",
                  rows: [
                    { label: "v0.0.98 (이전)", pct: 66.14, text: "0.6614", tone: "red" },
                    { label: "v0.0.102 (48뷰)", pct: 80.56, text: "0.8056", tone: "green" },
                    { label: "v0.0.103 (m256)", pct: 78.26, text: "0.7826", tone: "amber" }
                  ],
                  footLeft: "max discovery burden 0.0345",
                  footRight: "통과 하한 0.80"
                }
              ]
            }
          ],
          codes: [
            {
              id: "mat-p2-code-2a",
              tabLabel: "quotient_v099.py",
              title: "표면 드리프트를 0.172 → 1.78e-15로 낮춘 8차원 불변 특징 (quotient_columns)",
              path: "experiments/lp_equivalence_quotient_v099.py:40-60",
              startLine: 40,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/experiments/lp_equivalence_quotient_v099.py#L40-L60",
              claims: [
                { id: "c1", label: "절댓값 정규화 벡터 bunit", range: "47", lines: [47], tone: "blue" },
                { id: "c2", label: "부호·스케일 불변 절댓값 투영 채널", range: "53-54", lines: [53, 54], tone: "green" }
              ],
              callout: "행 부호가 뒤집히면 값이 바뀌던 기존 평균 채널을 제거하고, 절댓값 투영(np.abs(D).T @ bunit, np.abs(D).sum(0) / math.sqrt(m))과 정규화 스케일(cs, bs)로 구성한 8개 열 특징만 남겨 동치 변환에서도 동일한 입력이 들어가게 만들었습니다.",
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
              id: "mat-p2-code-2b",
              tabLabel: "holdout_v102.py",
              title: "탐색·추론·검증·학습 상각 비용을 빠짐없이 합산하는 complete 비용 판정식",
              path: "experiments/lp_expand4_holdout_v102.py:202-232",
              startLine: 202,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/experiments/lp_expand4_holdout_v102.py#L202-L232",
              claims: [
                { id: "c1", label: "추론 + 학습 상각비 합산 (discovery)", range: "214-217", lines: [214, 215, 216, 217], tone: "amber" },
                { id: "c2", label: "총비용/Direct < 1.0 최종 통과 판정", range: "225-232", lines: [225, 226, 227, 228, 229, 230, 231, 232], tone: "green" }
              ],
              callout: "축소 문제를 푼 시간(post_total)만 재서 속도를 부풀리지 않습니다. 특징 추출·모델 추론(proposal_total)에 학습·셋업 상각분(investment_total)을 더한 discovery 비용까지 분자에 넣어 (discovery + post_total) / direct_total < 1.0을 만족해야만 통과시킵니다.",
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
          ],
          scopeNote: "v0.0.102 신규 24 base seed(48 equivalence views) holdout 리플레이 고정 테스트 기준이며, 전역 LP가 아닌 구성된 LP 패밀리 한정 통과로 범위를 엄격히 제한합니다(v0.0.103 m256 미달 결과 함께 보존)."
        },

        /* -------------------- POP-P2-3 -------------------- */
        {
          id: "pop-p2-3",
          tag: "Core Idea 03 · 실패 전환 & 구조 추상화",
          statusLabel: "Limited Experiments",
          statusTone: "amber",
          cardTitle: "ARC 한계 규명에서 구조 추상화·실행 절차 합성으로 도약",
          cardSummary: "72만 쌍 전수 검사로 단순 변형 탐색의 한계를 증명해 코드 게이트로 닫고, 공통 구조 추상화(ABS)와 절차 재조합(REPX2·LEAN6) 연구로 전환했습니다.",
          factBadges: ["ABS 55.1% → 78.0%", "LEAN6 96/96 · 풀이 CPU ~343×"],
          actionLabel: "실험 데이터와 게이트 보기",
          modules: ["scripts/q3_cycle_break_gate.py", "Stage 1–3", "12월 실험 기록"],
          problem: "10월 ARC-AGI-2 평가에서 120개 문제를 해결하지 못했고, 이어서 1,800개 mask/merge 변형 × 400개 학습 과제(720,000쌍)를 전수 검사한 결과 399/400 과제에 해당 변형 언어 안의 해답 자체가 없다는 사실이 드러났습니다. 정해진 절차 안에서 계산만 줄이는 방식으로는 새로운 문제를 풀 수 없었습니다.",
          decisions: [
            { title: "막힌 가설군을 코드로 영구 차단(q3_cycle_break_gate.py)", body: "이미 불능이 증명된 단일 시드 변형 탐색을 다시 돌리지 못하도록 HARD_STOP_REPEAT_CLASS와 평가셋 소진 경고(389/400 사용, 11개 잔여)를 사전 검증 스크립트에 박아 반복 실험 루프를 끊었습니다." },
            { title: "구조 추상화·지식 재조합·절차 합성으로 연구 전환", body: "문제를 푸는 개념·표현·실행 절차 자체를 합성하고 재사용하는 방향으로 전환해 12월 실험에서 ABS(2,000개 합성 문제 55.1% → 78.0%), LEAN6(96/96 해결 · 풀이 단계 CPU 약 343× 개선), REPX2(39/48 해결), 증명 범위 축소(-64.4% CPU), 환경 모형(14/18 정책 검증)까지 확장했습니다." }
          ],
          dataBlocks: [
            {
              type: "pivot-and-table",
              title: "10~11월 한계 확인 → 12월 구조 추상화·절차 합성 실험 비교",
              subtitle: "[MAT-P2-DATA-3]",
              pivotFrom: "10월 ARC-AGI-2 미해결 · 11월 720,000쌍 전수 검사 (399/400 불능)",
              pivotTo: "구조 추상화 · 지식 재조합 · 실행 절차 합성 연구 (12월 제한 조건 실험)",
              headers: ["연구 트랙 (12월)", "검증한 핵심 메커니즘", "실험 결과 수치", "해석 경계 (필수 병기)"],
              rows: [
                { cells: ["ABS (구조적 추상화)", "문제 간 공통 구조를 추상화하여 재사용", "2,000개 합성 문제 55.1% → 78.0% (+22.9%p)", "제한된 합성 문제군 조건; 외부 일반화는 후속 과제"], highlight: true },
                { cells: ["LEAN6", "새로운 시드에서의 풀이 단계 연산 축소", "신규 시드 96 / 96 · 풀이 단계 CPU ~343×", "전체 시스템이 아닌 문제 풀이 단계(solve-step) 기준"] },
                { cells: ["REPX2 (절차 재조합)", "학습된 지식을 재조합해 새 실행 절차 합성", "39 / 48 문제 해결 (81.25%)", "지정된 지식 라이브러리·문제군 내 재조합 검증"] },
                { cells: ["구조적 증명 연구", "불필요한 증명 탐색 범위를 구조적으로 축소", "증명 CPU 비용 약 64.4% 절감", "제한된 증명 실험 범위 내 측정값"] },
                { cells: ["환경 모형 연구", "관측 → 가설 → 실험 → 모형 갱신 루프", "14 / 18 환경에서 정책 검증 통과", "통제된 실험 환경 내 정책 검증 기록"] }
              ],
              annotation: "모든 12월 수치는 제한된 실험 조건에서 측정된 연구 기록이며, 전체 AI 시스템의 범용 효율이나 자율 발명이 완결되었다는 주장이 아닙니다."
            },
            {
              type: "meters",
              title: "ABS 전후 해결률 비교 & 평가셋 예산 경고",
              subtitle: "q3_cycle_break_gate.py · 12월 ABS",
              items: [
                {
                  kind: "compare",
                  title: "ABS 구조적 추상화 해결률 (2,000 합성 과제)",
                  value: "+22.9%p",
                  rows: [
                    { label: "적용 전", pct: 55.1, text: "55.1%", tone: "muted" },
                    { label: "ABS 적용 후", pct: 78.0, text: "78.0%", tone: "green" }
                  ],
                  footLeft: "제한된 합성 문제군 기준",
                  footRight: "독립 외부 문제군 미검증"
                },
                {
                  kind: "segments",
                  title: "ARC 평가셋 사용량 경고 (소진 주의)",
                  value: "389 / 400",
                  filled: 19,
                  total: 20,
                  tone: "amber",
                  warning: true,
                  footLeft: "잔여 11개 — 미접근 보호",
                  footRight: "반복 class HARD_STOP 잠금"
                }
              ]
            }
          ],
          codes: [
            {
              id: "mat-p2-code-3",
              title: "불능이 증명된 가설군(399/400 비어 있음)의 재시도를 막는 실행 전 차단 게이트",
              path: "scripts/q3_cycle_break_gate.py:60-90",
              startLine: 60,
              repoUrl: "https://github.com/yoonsj0305/NEUMANN/blob/main/scripts/q3_cycle_break_gate.py#L60-L90",
              claims: [
                { id: "c1", label: "PASS 대신 READY_TO_ATTEMPT만 허용", range: "61", lines: [61], tone: "blue" },
                { id: "c2", label: "HARD_STOP_REPEAT_CLASS · 예산/평가셋 잠금", range: "66-75", lines: [66, 67, 68, 69, 70, 71, 72, 73, 74, 75], tone: "amber" },
                { id: "c3", label: "신규 생성기 필수 조건 5종 검증", range: "81-85", lines: [81, 82, 83, 84, 85], tone: "green" }
              ],
              callout: "720,000쌍 전수 검사로 단일 시드 mask/merge 변형 언어의 한계(399/400 불능)를 확인한 뒤, 같은 부류의 실험을 반복하는 착각을 막기 위해 작성한 정적 게이트입니다. 닫힌 전략이 들어오면 예산 지출과 평가셋 접근을 False로 잠그고(66-75), 모든 조건을 갖춰도 READY_TO_ATTEMPT만 허용합니다(61).",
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
          ],
          scopeNote: "q3_cycle_break_gate.py는 main 코드 기준이며, 12월 5종 연구 성과(ABS, LEAN6, REPX2, 증명 축소, 환경 모형)는 제한된 실험 조건에서의 개발자 실험 기록 기준으로 전체 시스템의 범용 일반화가 완결된 것은 아닙니다."
        }
      ]
    }
  ]
};

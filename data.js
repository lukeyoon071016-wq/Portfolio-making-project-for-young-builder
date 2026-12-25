/* ==========================================================================
   PORTFOLIO_DATA — 3-Layer Progressive Disclosure Content
   - Layer 1 (메인 화면)     : 전문용어를 뺀 쉬운 한국어 요약 (누구나 10초 안에 이해)
   - Layer 2 (1차 설명 팝업) : 문제 배경 + 해결 방식 + 전후 비교 수치/차트 (코드 벽 없음)
   - Layer 3 (2차 코드 팝업) : 초록색 '코드 펼치기' 클릭 시 열리는 실제 레포 원문 코드
   ========================================================================== */

window.PORTFOLIO_DATA = {
  siteUrl: "https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/",

  hero: {
    madeByBadge: "윤서준 · 서윤 제작 프로젝트",
    builders: [
      {
        name: "윤서준 (Seojun Yoon)",
        handle: "github.com/yoonsj0305",
        url: "https://github.com/yoonsj0305"
      },
      {
        name: "서윤 (Seo yoon)",
        handle: "github.com/lukeyoon071016-wq",
        url: "https://github.com/lukeyoon071016-wq"
      }
    ],
    title: "윤서준 · 서윤이 직접 설계하고 만든 두 개의 AI 시스템",
    lead: "거대 AI 모델 하나에 모든 판단과 계산을 통째로 맡기면, 조직에서는 통제가 무너지고 문제 풀이에서는 쓸데없는 계산이 끝없이 늘어납니다. 우리는 이 문제를 풀기 위해 AI의 실행 권한을 통제하는 HAL Forge와 꼭 필요한 계산만 골라 푸는 NEUMANN을 직접 만들었습니다.",
    jumps: [
      {
        target: "#project-1",
        num: "01",
        kicker: "PROJECT 01 · 조직 AI 통제 시스템",
        name: "HAL Forge",
        desc: "AI가 마음대로 일을 저지르지 못하게 '제안'과 '실행 권한'을 분리한 시스템"
      },
      {
        target: "#project-2",
        num: "02",
        kicker: "PROJECT 02 · 최소 계산 연구 프레임워크",
        name: "NEUMANN",
        desc: "무작정 큰 모델을 쓰는 대신 문제 구조를 찾아 계산량을 줄이고 스스로 검산하는 연구"
      }
    ]
  },

  footer: {
    copy: "AI가 스스로 판단하고 계산하는 범위가 넓어질수록, 무엇을 계산하지 않을지 고르는 구조화와 결과를 따로 검산하는 안전장치가 더 중요해집니다. 직접 만든 이 두 프로젝트를 실제 현장과 작은 컴퓨터 환경에서도 돌아가는 기술로 계속 발전시키고 있습니다.",
    links: [
      { label: "윤서준 (Seojun Yoon) GitHub", value: "github.com/yoonsj0305 ↗", url: "https://github.com/yoonsj0305" },
      { label: "서윤 (Seo yoon) GitHub", value: "github.com/lukeyoon071016-wq ↗", url: "https://github.com/lukeyoon071016-wq" },
      { label: "NEUMANN 공개 저장소", value: "yoonsj0305/NEUMANN ↗", url: "https://github.com/yoonsj0305/NEUMANN" },
      { label: "HAL Forge 저장소 안내", value: "비공개 (핵심 코드 팝업 공개)", url: null }
    ]
  },

  projects: [
    /* ======================================================================
       PROJECT 01 — HAL Forge
       ====================================================================== */
    {
      id: "project-1",
      num: "01",
      label: "PROJECT 01 · 조직 AI 통제 시스템",
      name: "HAL Forge",
      tagline: "AI가 마음대로 실행하지 못하도록 '초안 제안'과 '실제 실행 권한'을 완전히 분리한 운영 시스템",
      meta: [
        { text: "비공개 저장소 (코드 발췌 공개)" },
        { text: "2026.09 – 2026.12" },
        { text: "1,051회 커밋" }
      ],
      why: "SpaceX나 Tesla 같은 기업들이 문제를 찾고 막힌 지점을 해결하는 원리를 문서가 아니라 실제 작동하는 프로그램으로 구현하고 싶었습니다. 동시에 회사에서 AI를 쓸 때 AI가 그럴듯하게 내놓은 답변이 곧바로 실행 명령이 되지 않도록 막는 안전장치가 필요했습니다.",
      what: "현장의 문제를 입력하면 어디가 막혀 있는지 수식으로 계산하고, 정해진 권한과 예산 검사를 통과한 작업만 실행시키는 시스템입니다. 모든 실행 결과는 별도의 검증을 거친 뒤 누구도 몰래 고칠 수 없는 기록장에 순서대로 남습니다.",
      stepsTitle: "어떻게 작동하나요? (5단계 흐름)",
      steps: [
        { num: "STEP 1", title: "문제 등록", desc: "현장에서 발견한 문제 중 근거가 확인된 항목만 작업으로 접수합니다.", gate: false },
        { num: "STEP 2", title: "병목 지점 계산", desc: "AI의 짐작에 맡기지 않고 수식 계산으로 어디가 막혔는지 찾습니다.", gate: false },
        { num: "STEP 3", title: "권한·예산 잠금", desc: "실행 허가증과 남은 예산을 한 번에 확인하고 중복 실행을 막습니다.", gate: true },
        { num: "STEP 4", title: "초안 작성 & 감시", desc: "AI는 초안만 만들며, 도중에 권한을 끄면 답변을 즉시 폐기합니다.", gate: true },
        { num: "STEP 5", title: "별도 검증 & 기록", desc: "실행자와 분리된 검증을 통과한 결과만 기록장에 영구 보관합니다.", gate: false }
      ],
      scope: "내부 자동 테스트(최대 1,940개 통과)와 3가지 모의 현장 시나리오에서 작동을 검증했습니다. 실제 기업 장기 적용과 외부 로컬 모델 연동 검증은 다음 단계 과제로 열려 있습니다.",
      points: [
        /* -------------------- P1 - POINT 1 -------------------- */
        {
          num: "1",
          badge: "권한 분리",
          badgeTone: "green",
          cardTitle: "AI는 '초안'만 작성하고, 권한이 꺼지면 답변도 즉시 폐기",
          cardDesc: "AI가 답변을 만드는 몇 초 사이에 사람이 중지 버튼을 누르면, 이미 만들어진 답변이라도 밖으로 내보내지 않고 그 자리에서 버립니다.",
          highlights: [
            "AI 작동 전·후 두 번 권한 재확인",
            "과거 성공 횟수로 자동 승인 0건"
          ],
          problem: "AI에게 업무를 맡길 때 가장 위험한 순간은 AI가 그럴듯하게 만든 문장을 시스템이 곧바로 '확정된 사실'이나 '실행 명령'으로 받아들이는 것입니다. 또한 AI가 답변을 생성하는 도중에 관리자가 비상 중지를 걸었는데도 이미 끝난 답변이 뒤늦게 반영되면 사고가 납니다.",
          solutions: [
            {
              title: "AI 호출 직전·직후 이중 권한 검사와 답변 즉시 폐기",
              body: "내부 컴퓨터에서만 도는 로컬 모델을 부르기 직전과 직후에 모두 권한을 다시 확인합니다. 몇 초 사이에 권한이 회수되었다면 이미 생성된 AI 응답이라도 반환하지 않고 즉시 에러로 폐기하며, 통과한 응답도 '확정 사실'이 아닌 '초안(Draft)'으로만 저장합니다."
            },
            {
              title: "과거 숙련도와 실행 허가의 완전 격리",
              body: "AI나 기능이 여러 번 성공해 숙련도 등급이 올라가더라도, 실제 실행을 허가하는 코드에서는 이 숙련도 점수를 단 한 번(0건)도 참고하지 못하게 분리했습니다."
            }
          ],
          evidence: [
            {
              type: "table",
              title: "일반 AI 연결 방식과 HAL Forge의 차이",
              headers: ["비교 항목", "일반적인 AI 에이전트", "우리가 만든 HAL Forge"],
              rows: [
                { cells: ["AI 답변의 취급", "AI 답변을 곧바로 데이터 수정·실행에 반영", "무조건 '초안(Draft)'으로만 제한, 자동 확정 금지"] },
                { cells: ["작동 중 비상 중지", "이미 요청한 답변이 돌아오면 그대로 다음 단계 진행", "답변 직후 권한을 다시 확인해 꺼졌으면 답변 즉시 폐기"], highlight: true },
                { cells: ["과거 성공 이력", "신뢰 점수가 쌓이면 자동으로 권한 범위 확대", "실행 허가 코드에서 숙련도 참조 횟수 0건"] },
                { cells: ["통신 경로", "외부 클라우드 서버로 데이터 전송", "외부 전송 차단, 내 컴퓨터 내부 통로(127.0.0.1)만 허용"] }
              ]
            }
          ],
          scopeNote: "내부 로컬 통신 경로 기준 검증 완료. 외부 Ollama 프로세스와의 정체성 대조는 #69 과제에서 추가 검증 예정입니다.",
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
          cardTitle: "중복 실행·예산 초과 동시 잠금과 7개 보안 허점 자체 수리",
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
          badge: "전수 검증",
          badgeTone: "blue",
          cardTitle: "AI 추측 없는 병목 수식 계산과 31,104가지 조건 전수 검증",
          cardDesc: "공정의 막힌 지점은 AI 짐작 대신 정확한 산술로 계산하고, 코드를 줄인 뒤에도 31,104가지 조건에서 결과가 100% 똑같음을 증명했습니다.",
          highlights: [
            "31,104가지 조건 결과 100% 일치",
            "기록장 글자 1개 변조도 즉시 탐지"
          ],
          problem: "작업 공정에서 어디가 가장 느리고 어떤 불필요한 단계를 빼야 하는지까지 AI의 말솜씨에 맡기면 실행할 때마다 답이 달라집니다. 또한 기능이 늘어난 뒤 불필요한 중복 코드를 정리할 때, 기존 판단 규칙이나 기록장 데이터가 미세하게 깨지지 않도록 증명해야 했습니다.",
          solutions: [
            {
              title: "AI 호출 0번으로 작동하는 병목 계산기",
              body: "언어 모델을 전혀 부르지 않고 순수 수식과 제약 조건만으로 공정의 병목 지점과 단계 제거 시나리오를 계산해 언제 실행해도 똑같은 근거가 나오도록 만들었습니다."
            },
            {
              title: "31,104가지 경우의 수를 모두 대조한 뒤 코드 감량",
              body: "감에 의존해 코드를 줄이지 않고, 768가지 정책 판단 조합과 31,104가지 정보 공개 조건, 그리고 한글·일본어·음수 영(-0.0)이 섞인 기록장 암호 해시값이 바이트 단위로 똑같은지 전수 검사로 확인했습니다."
            }
          ],
          evidence: [
            {
              type: "stats",
              title: "수식 계산 및 코드 감량 전후 일치 검증 수치",
              items: [
                { num: "0회", title: "병목 계산 시 AI 호출", desc: "1,771줄 순수 산술 코드로 공정 병목 및 제거 대안 계산" },
                { num: "768가지", title: "정책 판단 조합 일치", desc: "위험도·행동 수준 등 모든 조건에서 기존 판정 100% 보존" },
                { num: "31,104가지", title: "정보 필터 조합 일치", desc: "권한·상태별 노출 여부가 감량 전후 단 1건 오차 없이 일치" },
                { num: "100% 동일", title: "기록장 바이트 보존", desc: "글자 하나만 몰래 바꿔도(tampered) 즉시 위변조 탐지" }
              ]
            }
          ],
          scopeNote: "동등성 고정 회귀 테스트(test_core_diet_equivalence_v0.py) 및 3개 도메인 모의 하네스 기준입니다.",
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

    /* ======================================================================
       PROJECT 02 — NEUMANN
       ====================================================================== */
    {
      id: "project-2",
      num: "02",
      label: "PROJECT 02 · 최소 계산 연구 프레임워크",
      name: "NEUMANN",
      tagline: "무작정 큰 AI를 쓰는 대신, 문제의 구조를 찾아 계산량을 줄이고 원래 문제로 직접 검산하는 연구",
      meta: [
        { text: "공개 GitHub 저장소 ↗", url: "https://github.com/yoonsj0305/NEUMANN" },
        { text: "2026.09 – 2026.12" },
        { text: "156개 모듈 · 103개 실험" }
      ],
      why: "수학자 폰 노이만의 강점은 빠른 암산이 아니라 복잡한 문제를 단순한 구조로 바꿔 필요한 계산량 자체를 줄인 데 있었습니다. 거대 모델과 비싼 장비에만 기대지 않고, 문제 구조를 찾아내 최소한의 계산만으로 답을 구할 수 있는지 실험으로 확인하고 싶었습니다.",
      what: "작은 AI 모델이나 탐색 알고리즘이 '문제를 이렇게 줄여서 풀자'고 제안하면, 그 해답을 원래 문제 전체 식에 직접 넣어 맞는지 스스로 검산하는 프레임워크입니다. 검산에 틀리면 즉시 원래 풀이법으로 돌아가고, 준비와 검산에 든 시간까지 모두 합쳐 진짜 빨라졌는지 판정합니다.",
      stepsTitle: "어떻게 작동하나요? (5단계 흐름)",
      steps: [
        { num: "STEP 1", title: "핵심 특징 추출", desc: "부호나 단위만 바뀐 것에 속지 않도록 변하지 않는 핵심 특징만 뽑습니다.", gate: false },
        { num: "STEP 2", title: "축소 방법 조언", desc: "초소형 모델이 문제를 작게 줄여 풀 후보 순서만 조언합니다.", gate: false },
        { num: "STEP 3", title: "원래 문제로 검산", desc: "줄여서 구한 답을 원래 문제 전체 식에 직접 넣어 맞는지 확인합니다.", gate: true },
        { num: "STEP 4", title: "틀리면 안전 복귀", desc: "검산에 통과하지 못하면 제안을 버리고 원래 방식대로 안전하게 풉니다.", gate: true },
        { num: "STEP 5", title: "모든 비용 합산 판정", desc: "준비·추론·검산·학습 시간을 전부 더해도 기존보다 빠른지 판정합니다.", gate: false }
      ],
      scope: "총비용 75% 절감(0.253배)은 설계된 선형계획법(LP) 테스트 문제군 48개 기준이며, 12월 구조 추상화·절차 합성 실험(해결률 55.1% → 78.0% 등) 역시 제한된 실험 조건에서의 기록입니다. 완전히 새로운 외부 문제군으로의 일반화는 계속 연구 중입니다.",
      points: [
        /* -------------------- P2 - POINT 1 -------------------- */
        {
          num: "1",
          badge: "원문제 직접 검산",
          badgeTone: "green",
          cardTitle: "AI의 제안은 '조언'일 뿐, 채택은 원래 문제 검산으로만 결정",
          cardDesc: "문제를 작게 줄여서 빨리 풀었더라도 그대로 믿지 않고, 원래 문제 전체 수식에 직접 대입해 맞을 때만 정답으로 인정합니다.",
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
          num: "2",
          badge: "총비용 75% 절감",
          badgeTone: "amber",
          cardTitle: "느린 자체 AI는 과감히 버리고, 초소형 모델로 총비용 75% 절감",
          cardDesc: "기존보다 30배 느렸던 초기 모델은 폐기하고, 예측이 흔들리던 원인을 고쳐 단 433개 파라미터 모델로 전체 풀이 비용을 4분의 1로 줄였습니다.",
          highlights: [
            "부호 변경 흔들림 0.172 → 0 수준 해결",
            "학습 시간까지 합쳐 총비용 0.253배"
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
                  sub: "약 75% 비용 절감",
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
        },

        /* -------------------- P2 - POINT 3 -------------------- */
        {
          num: "3",
          badge: "연구 전환 성과",
          badgeTone: "amber",
          cardTitle: "72만 번 검사로 막힌 길을 닫고, 구조 재사용·절차 합성으로 도약",
          cardDesc: "단순 변형 탐색이 통하지 않음을 72만 번 검사로 확인해 재시도를 막고, 문제의 공통 구조를 뽑아 재사용하는 연구로 해결률을 높였습니다.",
          highlights: [
            "합성 문제 해결률 55.1% → 78.0%",
            "새 문제 풀이 연산 약 343배 단축"
          ],
          problem: "10월 추론 벤치마크(ARC-AGI-2) 실패 뒤 1,800가지 단순 변형 규칙을 400개 문제에 모두 대조(72만 번 검사)해 보니, 400개 중 399개 문제에는 그 방식 안에 아예 정답이 없었습니다. 정해진 규칙 안에서 계산만 줄여서는 새로운 문제를 풀 수 없었습니다.",
          solutions: [
            {
              title: "안 되는 방식을 반복하지 못하게 코드로 영구 차단",
              body: "이미 실패가 증명된 단순 변형 방식을 조금만 바꿔 다시 시도하며 시간과 남은 평가 문제(400개 중 11개만 남음)를 낭비하지 않도록, 실행 전에 자동으로 막는 차단 스크립트를 만들었습니다."
            },
            {
              title: "공통 구조를 뽑아 재사용하고 풀이 절차를 조립하는 연구로 전환",
              body: "연구 방향을 완전히 바꿔 12월 제한 조건 실험에서 ① 문제들의 공통 구조를 뽑아 재사용(해결률 55.1% → 78.0%), ② 새로운 문제에서 풀이 단계 연산 약 343배 단축(96/96 해결), ③ 배운 지식을 다시 조립해 새 절차 구성(39/48 해결)까지 확인했습니다."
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
          scopeNote: "차단 게이트 코드는 공개 저장소 main 기준이며, 12월 5가지 실험 수치는 모두 제한된 실험 조건에서의 기록입니다.",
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
        }
      ]
    }
  ]
};

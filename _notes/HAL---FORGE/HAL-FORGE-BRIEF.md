# HAL Forge — Builder Story Brief

- **레포지토리**: `yoonsj0305/HAL---FORGE` (private)
- **개발 기간 / 커밋**: `2026-09-16 ~ 2026-12-09` (총 1,051커밋, `Seojun Yoon` 1,050 + `yoonsj0305` 1)
- **프로젝트 성격**: AI-인간 혼합 조직용 실행 권한 통제·증빙 커널 (`Company OS` + 로컬 Mission Control 웹 콘솔 + CLI)
- **가장 빛나는 강점 태그**: `AI / 핵심 엔지니어링` · `개발 궤적 (Git 맥락)` · `의도적 기술 선택`
- **검수 이력**: `recon` 1건 + `deep-dive` 4건 + `Audit↔Verify` 1라운드

---

## 1. 출발점 (Spark) & 한 문장 실체

- **한 문장 실체 (입력 → 처리 → 출력)**: 운영자 관찰(`ShadowObservation`)과 미션·태스크를 입력받아, 역량·정책·단일 사용 허가증(`permit_nonce`)·비용 상한·권한 cut을 거치는 단일 게이트웨이에서 로컬 AI 초안 생성과 상태 전이를 실행·검증한 뒤, SHA-256 해시 체인 원장과 SQLite 체크포인트 및 로컬 웹 콘솔(`/console`) 화면으로 남기는 Company OS다 (`halforge_v4/src/halforge_v4/company_os/shadow_company.py:19-29,93-176`, `halforge_v4/src/halforge_v4/company_os/runtime.py:1506-1601`, `halforge_v4/src/halforge_v4/company_os/state.py:134-165`, `halforge_v4/src/halforge_v4/routers/product_console.py:2774-3378`).
- **만든 계기 / 문제의식**: 레포 문서와 코드 주석에는 *"역량 성숙도와 모델 출력이 곧 실행 권한이나 사실이 되어서는 안 된다"*는 문제의식이 반복해서 박혀 있다 (`README.md:3-5`, `halforge_v4/src/halforge_v4/company_os/agent_executor.py:30-31`, `halforge_v4/src/halforge_v4/company_os/capability.py:80-88`). 에이전트에게 권한을 통째로 넘기는 대신, Palantir형 온톨로지·계보 개념을 참고하되 **"정책 발급 권한과 의미 선언의 분리, UNKNOWN 상태 보존, 독립 검증자 우선, 정확한 계약 해시"**를 중심에 두고 3개월간 1,051커밋에 걸쳐 구축했다 (`docs/PALANTIR_TO_HAL_FORGE_APPLICATION_MAP_V1.md:6-8,40-47`). **[직접 입력 필요: 처음 이 아이디어를 떠올리고 "AI가 일하는 회사의 운영체제"를 직접 짜야겠다고 결심한 구체적 계기 1~2문장]**

---

## 2. 돌파의 순간 (Build & Pivot)

### 장면 1. "1,298개 테스트 통과가 보안 경계 폐쇄 증거가 아니었다" — 이슈 #79 감사와 정밀 수리
- 2026-09-20 하루 268커밋으로 `Company OS v1 RC1` 기준선(CI 1,143 PASS / 0 FAIL)을 동결했지만 (`b0d1b5d`, `142db1e`, `evidence/COMPANY_OS_V1_RC1_FREEZE.md:50-59`), 직후 1,298 PASS 상태의 기준선(`64b3d18`)에서 추가 보안 감사 재현 8건을 돌려보니 **7개 결함군**(워크스페이스 멤버십 우회, human shutdown 후 신규 실행 허용, ALLOW 뒤 HOLD 상태에서의 콜백 통과, 로컬 콘솔 loopback 미검사, HTTP 동시 요청의 `Idempotency-Key` 재사용, authority digest 내 모델 제어 누락 등)이 드러났다 (`evidence/SECURITY_BOUNDARY_REMEDIATION_V0.md:10-24`).
- 새 보안 인프라나 외부 IAM을 덧붙이는 대신 기존 컴포넌트 안에서 7개 결함군을 수리하고 (`776b5f6`, `a942232`, `docs/PROJECT_STATE.md:12-14`), 전체 1,324 PASS 및 Postgres/Redis 16 동시 claim 테스트로 닫았다 (`evidence/SECURITY_BOUNDARY_REMEDIATION_V0.md:26-43`). 이어서 첫 실제 Windows 로컬 브라우저 실행 중 `/console`이 `403 Cross-site console requests are forbidden`으로 막힌 결함을 찾아 top-level loopback GET만 열도록 PR #81로 고쳤다 (`da0724c`, `docs/RC1_REAL_OPERATOR_EVIDENCE_PHASE.md:41`, `evidence/REAL_OPERATOR_CONSOLE_NAVIGATION_V0.md:20-46,70-76`).

### 장면 2. 기존 Forge를 깨지 않은 Strangler 전환과 `core-diet` 31,104조합 동등성 증명
- 기존 v4/v5 `DecisionKernel`(`halforge_v4/src/halforge_v4/engine.py:275-334`)과 설치 패키지 ABI(`5.0.0.post2`, `halforge_v4/pyproject.toml:7`)를 통째로 갈아엎지 않고, `hal_orchestrator.py` 지연 브리지와 6종 어댑터(`approval_adapter.py`, `memory_adapter.py`, `scheduler_adapter.py` 등)로 감싸는 Strangler 방식으로 `company_os`(`6.0.0a28`)를 올렸다 (`halforge_v4/src/halforge_v4/company_os/hal_orchestrator.py:70-82`, `halforge_v4/src/halforge_v4/company_os/__init__.py:1-7`, `halforge_v4/MIGRATION_NOTES.md:10-38`).
- 기능이 343개 파일로 커진 12월에는 중복 정책·컨텍스트 분기와 해시 경로를 덜어내는 `core-diet` 리팩토링을 수행하면서 (`e8de5df`, `b47fa2c`, `c6991cb`), **768개 정책 조합·31,104개 claim 선택 조합·legacy 원장 해시 바이트 동일성**을 고정 테스트로 증명했다 (`halforge_v4/tests/test_core_diet_equivalence_v0.py:22-120`). REAL-005 검증 중 `ActionTypeSpec`의 `set` 직렬화 순서 차이로 계약 해시가 달라지는 버그도 정렬 정규화와 `GovernedActionRuntime.contract_sha256()` 단일화로 잡아냈다 (`halforge_v4/PRODUCT_RC10_8_RELEASE_EVIDENCE.md:7-18`).

### 장면 3. 전역 배치 배리어 제거와 승인 교차 재사용·유행 기술 거부
- 12월 연속 흐름 전환(`f73abc5`, `1f2ab9d`)에서 전역 배치 대기를 없애고 의존성이 해소된 태스크만 즉시 해제하되, 실행 직전 전이 의존성 폐포의 계약·원장 해시를 재검증하고 예외 시 실행 중인 `asyncio` future를 전부 취소해 `HOLD`로 묶는 안전장치를 뒀다 (`halforge_v4/src/halforge_v4/company_os/full_loop_prototype.py:331-459,550-605`).
- 의도적 기술 선택도 분명하다. 벡터 DB나 임베딩을 미리 넣지 않고 실제 사용자 Ask 트레이스(#51)가 모이기 전까지 governed structural/lexical 검색만 쓰기로 고정했고 (`evidence/REPRESENTATIVE_RETRIEVAL_V0_CLOSURE.md:26-33`, `evidence/COMPANY_OS_V1_RC1_FREEZE.md:189-218`), 외부 LLM SDK 대신 `httpx.AsyncClient(trust_env=False)`로 로컬 Ollama(`127.0.0.1:11434`) loopback만 허용했다 (`halforge_v4/src/halforge_v4/company_os/bound_invocation.py:111-117,272-313`, `halforge_v4/src/halforge_v4/company_os/local_model_setup.py:23-24`).

---

## 3. 핵심 한 방 (The Core Move)

### ① 추론 도중에도 권한을 끊고 응답을 폐기하는 Draft-Only AI 호출 경계
- `AgentInteropBoundInvocationService.invoke`는 요청 직전 태스크·등록 실행자·아티팩트 SHA-256·Governed Context 번들 SHA·프롬프트 전체를 `request_sha256`으로 고정하고, `temperature=0.0`·`"draft only, unknown은 unknown으로"` 제약 하에 로컬 모델만 호출한다 (`halforge_v4/src/halforge_v4/company_os/bound_invocation.py:459-539,600-612`, `halforge_v4/src/halforge_v4/company_os/agent_executor.py:37-79`).
- 추론 `await` 전과 후 모두 `assert_current_task_authority`를 호출해, **추론이 진행되는 도중에 사람이 권한 cut을 걸면 모델 응답을 반환하지 않고 폐기(`PermissionError`)**하며, 모델 출력은 끝내 `Company Fact`로 승격되지 않는다 (`halforge_v4/src/halforge_v4/company_os/bound_invocation.py:614-648`, `halforge_v4/src/halforge_v4/company_os/agent_executor.py:30-31,88-97`).

### ② 단일 트랜잭션 Permit·예산 봉쇄 & 승인 교차 스코프 재사용 차단
- `execute_through_gateway`가 `RuntimeGateway.evaluate`(grant·executor·허용 도구·리소스 스코프·실패 계약·분류·누적 예산·비가역성 연쇄 판정) → `AuthorityRevocationService` epoch cut 검사 → `DurableAdmissionStore.reserve`를 한 경로에서 강제한다 (`halforge_v4/src/halforge_v4/company_os/runtime.py:941-1205,1506-1601`, `halforge_v4/src/halforge_v4/company_os/productization.py:244-345`).
- `DurableAdmissionStore`는 `HAL_ENVIRONMENT != "testing"`이면 기본 활성(`halforge_v4/src/halforge_v4/config.py:166-178`)이며, SQLite `WAL` + `BEGIN IMMEDIATE` 단일 트랜잭션에서 `decision_id`/`permit_nonce`/`(run_id, idempotency_key)` 중복과 누적 예산(`spent + reserved + unknown_exposure + estimated`) 초과를 원자적으로 막는다 (`halforge_v4/src/halforge_v4/company_os/durable_admission.py:75-100,331-526`). cut을 넘어 완료된 실행은 `COMPLETED` 대신 `FAILED_UNKNOWN_SIDE_EFFECT`로 강등된다 (`halforge_v4/src/halforge_v4/company_os/durable_admission.py:563-575`).
- 승인 재사용 공격(`2c0ffe6`)을 막기 위해 `task_authority_fingerprint`가 태스크·DRI/검증자·도구·예산·실패 계약·`action_contract_sha256`까지 해시해 승인 원장에 결속하며 (`halforge_v4/src/halforge_v4/company_os/approval_adapter.py:18-62,94-110`), 100개 교차 태스크 replay 테스트로 차단 여부를 검증한다 (`halforge_v4/tests/test_company_os_authority_scope_approval_replay_v0.py:35-56`, `halforge_v4/tests/test_authority_scope_live_boundary_v1.py:62-118`).

### ③ 역량 성숙도와 권한의 완전 분리 & 스코프된 Object 360·결정론적 First-Principles 컴파일러
- `CapabilityGraph.promote()`는 검증된 Outcome 근거·성공 횟수·실패율로만 `UNPROVEN→FOAK→REPEATABLE→MATURE`를 한 단계씩 올리고 원장 이벤트만 남기며 (`halforge_v4/src/halforge_v4/company_os/capability.py:159-259`), `runtime.py`·`action_runtime.py`·`productization.py` 전체에서 `maturity`를 실행 허용 조건으로 참조하는 코드는 0건이다 (`halforge_v4/src/halforge_v4/company_os/runtime.py:425-426`, `halforge_v4/tests/test_capability_outcome_loop_v0.py:72-105`).
- `ReadScopedCompanyGraphView`가 타입·분류 상한·데이터 경계 3조건으로 객체와 양 끝점 링크를 절단하고 (`halforge_v4/src/halforge_v4/company_os/logic_runtime.py:49-74`), `operational_lineage.py`는 실제 Task 소유자 일치 검사를 거쳐 2-hop Object 360 계보를 `declared_only`·`authority_granted: False`로 투영한다 (`halforge_v4/src/halforge_v4/company_os/operational_lineage.py:91-154,174-244`).
- `first_principles.py`(1,771줄)는 LLM 호출 없이 결정론적 산술만으로 직렬 공정의 병목·중복 단계 제거 시나리오를 SHA-256 봉인 리뷰로 컴파일하고 6차원 Pareto 비교 및 검증 Outcome 기반 보정을 수행한다 (`halforge_v4/src/halforge_v4/company_os/first_principles.py:663-725,783-866,1121-1172,1299-1388`).

---

## 4. 지금과 다음 (Now & Next)

- **현재 동작하는 모습**:
  - Windows/Linux 원클릭 스크립트(`START_HAL_FORGE.cmd` / `START_HAL_FORGE.sh` → `START_HAL_FORGE.py:45-78`)가 Python 3.11/3.12 가상환경을 구성하고 `halforge quickstart`(`HAL_LOCAL_ONLY=true`)로 `127.0.0.1:8000/console`을 브라우저에 연다 (`halforge_v4/src/halforge_v4/cli.py:135-176`).
  - Mission Control 웹 UI(`halforge_v4/src/halforge_v4/static/mission_control.js`, 4,498줄)는 Discover(Ask + First-run 위저드), Missions, Needs You, Workforce, Authority & Containment, Object Explorer/Lineage/Action Composer, Ontology Manager의 7개 화면을 제공한다 (`halforge_v4/src/halforge_v4/routers/product_console.py:2794-3364`).
  - CI(`.github/workflows/ci.yml:9-204`)는 Postgres 16 + Redis 7 환경에서 유닛·통합(skip 0 강제)·검색 검증·실행 가능 ZIP 번들 생성을 자동화하며, 저장된 증빙 기준 1,143 PASS(RC1 동결) → 1,324 PASS(#79 수리) → 1,325 PASS(PR #81)와 3개 도메인 실증 하네스(REAL-004 FabSearch, REAL-005 Robotics/YieldOS, REAL-006 Product Discovery) 기록을 보유한다 (`evidence/COMPANY_OS_V1_RC1_FREEZE.md:50-59`, `evidence/SECURITY_BOUNDARY_REMEDIATION_V0.md:28-31`, `evidence/REAL_OPERATOR_CONSOLE_NAVIGATION_V0.md:70-76`, `evidence/REAL_004_EVIDENCE_REPORT.md:1-41`, `halforge_v4/PRODUCT_RC10_8_RELEASE_EVIDENCE.md:20-35`).
- **다음 스텝**:
  - 코드와 CI(`CURRENT_PRODUCT_STATE.json`)에 스스로 열어 둔 두 개의 실증 게이트 — **#69(mock transport가 아닌 실제 로컬 Ollama 런타임에서의 invocation-bound identity attestation 증명)**와 **#51(실제 운영자 Ask 트레이스 누적 후 검색 품질 검증)** — 를 닫으면 합성/통합 증거 단계를 넘어 실제 운영자 워크로드 단계로 확장할 수 있다 (`README.md:9-15,46-48`, `.github/workflows/ci.yml:104-147`, `docs/RC1_REAL_OPERATOR_EVIDENCE_PHASE.md:42-43`).

---

## 5. 시각화 & 증거 소재

- **기존 에셋**: 없음 (레포 내 이미지·GIF·영상 0건; UI 정적 자산은 `halforge_v4/src/halforge_v4/static/mission_control.js`와 `mission_control.css`만 존재).
- **핵심 흐름도 (5단계 — 포트폴리오 UI 다이어그램용)**:
  1. **관찰·문제 게이트**: 운영자 관찰(`ShadowObservation`) + `diagnose_problem` 원장 대조 통과 (`shadow_company.py:19-29`, `problem_admission.py:71-178`)
  2. **스코프 투영·컴파일**: `ReadScopedCompanyGraphView` 3중 필터로 컨텍스트 구성 + `first_principles` 결정론적 후보/플랜 컴파일 (`logic_runtime.py:49-74`, `first_principles.py:704-866`)
  3. **단일 권한 초크포인트**: `RuntimeGateway.evaluate` → `AuthorityRevocationService` epoch 검사 → `DurableAdmissionStore` SQLite 원자 예약 (`runtime.py:941-1205,1506-1601`, `durable_admission.py:408-446`)
  4. **Draft-Only 로컬 모델 & 기대/실제 전이 대조**: `OpenAICompatibleLoopbackInvoker` 추론 전·후 권한 재검사(cut 시 응답 폐기) + `CanonicalTransitionBuilder` 의미 해시 비교 (`bound_invocation.py:614-648`, `action_runtime.py:335-421`)
  5. **불변 원장·체크포인트·독립 검증**: SHA-256 원장 append → 권위 투영 해시 포함 SQLite 체크포인트 저장 → 독립 검증 Outcome으로만 역량·판단 보정 (`state.py:134-165`, `persistence.py:360-424`, `capability.py:159-259`)
- **대표 코드 하이라이트 (2곳)**:
  1. `halforge_v4/src/halforge_v4/company_os/bound_invocation.py:614-648` (35줄) — 로컬 모델 추론 전·후로 실행 정체성과 권한을 재검사하고, 추론 도중 권한 cut이 걸리면 모델 응답 자체를 폐기하는 경계 코드.
  2. `halforge_v4/src/halforge_v4/company_os/durable_admission.py:408-446` (39줄) — SQLite `BEGIN IMMEDIATE` 단일 트랜잭션 안에서 `decision_id`/`permit_nonce`/`(run_id, idempotency_key)` 중복과 누적 예산(`reserved+actual+unknown+estimate`) 초과를 원자적으로 차단하는 코드.

---

## 6. 사용자 직접 입력 필요 (`[직접 입력 필요]`)

1. **만든 계기 (Spark)**: 기존에 만들었던 `HAL-YieldOS`, `HAL-Recovery-Compiler`, `HAL-Recovery-Runtime`에서 어떻게 *"AI-인간 혼합 조직용 Company OS (`HAL---FORGE`)"*로 생각이 확장됐나요? 처음 이 구조를 짜야겠다고 결심한 순간을 1~2문장으로 들려주세요.
2. **제일 기억나는 돌파 순간**: 85일간 1,051커밋 중(예: 하루 268커밋 쏟은 9/20 Company OS 전환, 1,298 PASS에서 7개 보안 결함을 잡아낸 #79 감사, 첫 Windows 브라우저 403 수정 등) 본인이 가장 짜릿했거나 고생했던 장면 1개는 무엇인가요?
3. **시각 자료 & 공개 범위**: 레포에 스크린샷/GIF가 0건이고 현재 Private 레포(`HAL---FORGE`, 공개판 `HAL-FORGE-OPEN` 별도 존재)입니다. 로컬 `/console` Mission Control 화면을 띄워 10초짜리 데모 GIF나 스크린샷 2~3장을 찍어 포트폴리오에 올릴 계획이신가요? 공개할 GitHub 링크는 `HAL-FORGE-OPEN`으로 연결할지, 비공개/데모 영상 중심으로 갈지도 알려주세요.
4. **AI 협업 방식**: 3개월간 343개 모듈·1,051커밋 규모를 혼자 구축할 때, 본인이 직접 설계·판단한 경계(예: 보안 게이트/테스트/아키텍처 결정)와 코딩 에이전트를 활용한 역할 분담을 심사위원에게 어떻게 한 문장으로 설명하고 싶나요?

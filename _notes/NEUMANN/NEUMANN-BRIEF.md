# NEUMANN — Builder Story Brief

- **레포지토리**: `yoonsj0305/NEUMANN` (public)
- **개발 기간 / 커밋**: `main` 기준 `2026-09-26 ~ 2026-11-29` (총 724커밋: `Seojun Yoon` 712 + `github-actions[bot]` 12; 별도 연구·설계 브랜치 918개 및 12월 미병합 탐색 PR `#880~#883`이 `2026-12-24`까지 이어짐)
- **프로젝트 성격**: 계산 생략·구조 압축·독립 검증 중심의 문제 해결 연구 프로토타입 (`neumann1` Python 패키지 156모듈 / 32,494줄, 103개 실험 러너, 174개 테스트 파일)
- **가장 빛나는 강점 태그**: `AI / 핵심 엔지니어링` · `개발 궤적 (Git 맥락)` · `의도적 기술 선택`
- **검수 이력**: `recon` 1건 + `deep-dive` 4건 + `Audit↔Verify` 1라운드

---

## 1. 출발점 (Spark) & 한 문장 실체

- **한 문장 실체 (입력 → 처리 → 출력)**: 선형 시스템·그래프 조합(MIS)·표준형 LP·도구 결합 과제를 입력받아, 구조 발견·압축 제안을 원문제에서 독립 검증하고 실패 시 원문제 직접 풀이로 fallback하며 발견·추론·검증·fallback·학습 상각 비용을 모두 합산해 사전등록 게이트로 판정하는 Python 연구 프레임워크다 (`README.md:3-9,133-165`, `neumann1/engine.py:18-61`, `neumann1/learned_compression.py:639-692`, `experiments/lp_expand4_holdout_v102.py:141-170,202-232`).
- **만든 계기 / 문제의식**: 레포 첫머리에 *"Frontier-level problem solving with minimum necessary computation"*과 *"Do not compute what can be eliminated"*를 기준선으로 못 박았다 (`README.md:3-9,57-71`). 작은 모델·라우터·도구 래퍼를 만드는 것 자체를 성과로 치지 않고, **학습된 구조 축소 제안은 조언(advisory)으로만 제한하고 오직 압축 인증서와 원문제 독립 검증만 실행 권한을 갖는다**는 원칙 아래 9월 말부터 12월까지 수백 건의 사전등록 실험과 음성 결과 보존을 밀어붙였다 (`README.md:159`, `docs/experiments/v0.0.40.md:175-190`, `CLAUDE.md:4-6,63-95`). **[직접 입력 필요: 프론티어 모델의 연산을 줄이겠다는 '구조 압축' 가설과 'NEUMANN'이라는 이름을 처음 떠올린 계기 1~2문장]**

---

## 2. 돌파의 순간 (Build & Pivot)

### 장면 1. 내 ML 모델을 내가 직접 기각한 세 번의 게이트 (`v0.0.40` · `v0.0.68` · `v0.0.70`)
- **`v0.0.40` (결정적 수학이 이겨서 ML 삭제)**: 256개 선형 시스템에서 `D4` 이분 그래프 기반 2×2 블록 발견(`neumann1/block_discovery.py:943-1126,1859-1987`)이 복구율·재현율·F1·안전 유지율 모두 100%(unsafe 0)를 기록하자, `KEEP_DETERMINISTIC_DISCOVERY`를 확정하고 학습 기반 블록 점수기를 `learned block scorer = DELETE`로 폐기했다 (`36c7651`, `docs/experiments/v0.0.40.md:422-459,607`).
- **`v0.0.68` (총 추론 비용 역전으로 학습 압축 중단)**: 학습 압축 제안기(`StandardScaler + MLPClassifier`, 16입력·16은닉)의 원문제 검증 포함 총 추론 시간이 95.459–103.718ms로 직접 exact 풀이(3.230–3.391ms)보다 약 30배 느리다는 측정이 나오자 즉시 `Gate decision: FAIL`로 닫고 배포 경로에서 제외했다 (`bee9845`, `docs/experiments/v0.0.68.md:68-77,85-89`, `neumann1/learned_compression.py:267-283`).
- **`v0.0.70` (57.5× 속도 향상을 얻고도 `CAPABILITY_UNREACHED` 판정)**: false-twin 몫 그래프 축소로 조합 MIS에서 HiGHS 대비 2.53×·13.83×·57.50× 단축을 얻었지만, 4번째 확장 셀(`k=32, m=8`)에서 직접 솔버가 5초 제한(`time_limit=5.`)에 걸려 검증 호출 9회를 채우지 못하자(`direct_verified=0`) 속도비를 `None`으로 막고 전체 판정을 `CAPABILITY_UNREACHED`로 기록했다 (`2fbdf3f`, `neumann1/twin_mis_v070.py:148-162`, `benchmark_v070.py:14-19,62-82`, `docs/experiments/v0.0.70.md:87-94`).

### 장면 2. 연속 실패 → 표면 드리프트 원인 규명(`0.172 → 1.78e-15`) → 433파라미터 MLP의 Fresh Holdout 돌파 (`v0.0.88~v0.0.104`)
- `v0.0.88`(첫 매칭 모델 게이트 실패, 8개 가중치 보존) → `v0.0.91`/`v0.0.92`/`v0.0.94`(비용·특징·후반 가지치기 음성 결과) → `v0.0.98`(`m128` 표면 변환 유틸리티 `0.7563`/`0.6614`로 0.80 하한 미달 FAIL)까지 실패를 모두 보존한 뒤 (`46c1198`, `2b0cf44`, `docs/experiments/v0.0.88.md:73-113`, `docs/experiments/v0.0.98.md:94-100`), `v0.0.99` 감사에서 부호 민감 채널 `D.mean(0)`의 표면 드리프트(`0.172335`)가 원인임을 특정했다 (`docs/experiments/v0.0.99.md:51-64`).
- 문제의 2개 채널을 행 부호 치환·양의 열 스케일에 불변인 quotient 특징(`|D_j|^T|b|/max(1,||b||_2)`, `||D_j||_1/sqrt(m)`)으로 교체해 드리프트를 **`1.78e-15`**로 떨어뜨렸고 (`experiments/lp_equivalence_quotient_v099.py:40-60`, `docs/experiments/v0.0.99.md:66-88`), 433파라미터 `SupportMLP`(`8→16→16→1`, `experiments/lp_quotient_refit_v100.py:82-93,139-141`) 재학습과 `2m→4m` EXPAND4 지원 확장(`experiments/lp_frozen_support_expansion_v101.py:177-227`)을 거쳐 `v0.0.102` 신규 24 base seed(48 view) holdout을 통과했다 (`7e7745f`, `1981508`).
- 통과 직후에도 확대 해석을 막았다. `v0.0.103` Q5 스케일링 실패(Direct 32건 실패, `m256` surface utility `0.7826 < 0.80`)와 `v0.0.104` assignment STOP을 그대로 보존하고, `v0.0.102`를 글로벌 Q3/Q4 완료가 아닌 **구성된 LP 패밀리 한정 PASS**로 못 박았다 (`c950118`, `40ccf7a`, `docs/experiments/v0.0.102.md:5-22,191-199`, `docs/experiments/v0.0.103.md:3-15,62-93`, `docs/experiments/v0.0.104.md:5-18`).

### 장면 3. 첫 실제 GPU 실행 `0/12 FAIL` 원형 보존과 ARC `399/400` 순환 단절 → 11월 Stage 1~3 재설계
- **Decision 2 실제 GPU 실패와 제어기 피벗 (2026-10-03)**: 동결 `google/gemma-4-E2B-it` BF16을 Tesla T4에서 DIRECT/TOOL/NEUMANN 3개 arm × 12과제(36관측)로 처음 돌린 결과 세 arm 모두 **0/12**가 나왔다. 원인은 `neumann1/general_multiplier_runtime.py:226-230`이 `per_call_tokens=256` 상한에서 `thinking=True`로 모델을 호출해 72회 전부 `thought` 채널에서 256토큰을 소진하고 `<|channel>final` 도달 0회·JSON 파싱 실패 72회·도구 호출 0회가 된 것이었다 (`neumann1/general_multiplier_contract.py:33`, `neumann1/general_multiplier_runtime.py:56-64`, `docs/research/decision2_first_actual_result_2026-10-03.json:11-19,50-58`). 이 0/12 FAIL을 `terminal_hash_mismatches: 0` 리플레이 증거와 함께 원형 보존하고(`4bfca44`), Decision 3를 `BLOCKED_DECISION2_NOT_PASS`(미개봉 행 0건)로 잠근 채(`neumann1/decision3_contract.py:216-217`), 자유 생성 대신 `thinking=False` 수리 후보(`general_runtime_compact_v1062.py:27,277-278`) 및 무생성 forced-label 제어기(`control_plane_v1.py`, `control_plane_p11.py`~`p112.py`)로 피벗했다.
- **ARC Q3 순환 단절과 Stage 1→3 전환 (2026-11-06~29)**: 1,800개 mask/merge 변형 × 400개 ARC 학습 과제 = 720,000쌍 전수 검사로 **399/400** 과제에 해당 언어 내 nontrivial TRAIN-exact 프로그램이 없음을 증명하고, 공개 eval ID **389/400**이 이미 소진돼 11개만 남았다는 원장 감사 결과를 코드 게이트(`scripts/q3_cycle_break_gate.py:17-29,66-75,107-110`)에 박아 `HARD_STOP_REPEAT_CLASS`와 `ARC_EVAL_RESERVED_GLOBAL_389_USED_11_LEFT`로 반복 실험을 차단했다 (`d93db89`, `docs/research/NEUMANN_Q3_ROOT_CAUSE_CYCLE_BREAK_2026_11_06.md:23-27`). 이후 11월 중순부터 `stage1/CANDIDATE_DESIGN.md`(길이 일반화) → `stage2/DESIGN.md` → `stage3/DESIGN.md`(교사 없는 구조 발견·모듈 재조합 합성 EXT-0/EXT-1)로 연구 축을 전면 재설계했다 (`0afc766`, `fd95afd`, `f8cca75`, `8c79874`).

---

## 3. 핵심 한 방 (The Core Move)

### ① 학습 제안은 Advisory 전용 · 원문제 독립 검증만 실행 권한 보유
- 선형 압축 경로의 `check_scored_proposals`(`neumann1/learned_compression.py:639-692`)는 MLP 점수 상위 후보를 하나씩 `materialize_reduction`(`:479-588`)에 넘겨 원 시스템 후보 재열거 일치(`validate_candidate_against_system`), 위상 재구성 순서, exact Gauss-Jordan 풀이, 복원 후 **`Fraction` 유리수 원 전체식 검증(`verify_exact_full_system`, `neumann1/structural_compression.py:552-579`)**을 모두 통과한 경우에만 채택하고, 실패 시 즉시 거부하거나 원 전체시스템 풀이로 fallback한다 (`neumann1/block_discovery.py:1395-1414`).
- LP 경로의 `verify_standard_form_certificate`(`neumann1/lp_certificate_v081.py:61-171`)는 `scipy.optimize.linprog` 없이 원문제 `(A, b, c)` 계수만으로 primal 등식·`x>=0`·dual 실행가능성·objective gap을 스케일 인식 허용오차(`atol=rtol=1e-8`)로 판정하며, 축소 LP 해답을 `x[indices]`로 복원한 뒤 **축소 문제가 아닌 원문제에서 다시 인증**한다 (`neumann1/lp_q34_support_v097.py:13-42`, `tests/test_lp_q34_support_v097.py:18-26`).

### ② 433파라미터 Quotient-Invariant SupportMLP + 전체 비용 계량(Complete Cost Accounting)
- `v0.0.102` LP 파이프라인은 8차원 quotient 특징 → 동결 433파라미터 `SupportMLP`(`8→16→16→1`) → top `2m` 축소 풀이 + 원문제 인증 → 실패 시에만 같은 순위의 `4m` 재시도(EXPAND4) → 최종 실패 시 과금되는 Direct fallback으로 동작한다 (`experiments/lp_equivalence_quotient_v099.py:40-60`, `experiments/lp_quotient_refit_v100.py:82-93`, `experiments/lp_frozen_support_expansion_v101.py:177-227`).
- 비용 산식이 특징 생성·모델 추론(`proposal_ms`), 축소 풀이·원문제 인증·fallback(`post_ms`), 그리고 특징 셋업+학습 시간의 상각분(`(feature_setup_ms + fit_ms) / 10000`)까지 모두 합산해 `(discovery + post_total) / direct_total`로 평가한다 (`experiments/lp_expand4_holdout_v102.py:141-170,202-232`). 신규 24 base seed(48 view) holdout에서 **min utility recovery `0.805591`, max discovery burden `0.034522`, max amortized complete/Direct `0.252877`, 48/48 fallback-free, 24/24 paired top-2m invariance**를 달성했고, 모델 추론·솔버를 모두 차단한 replay 전용 테스트가 이 수치를 고정한다 (`tests/test_lp_expand4_holdout_replay_v102.py:16-63`).

### ③ 거짓 승리를 원천 봉쇄하는 실행 가능한 과학적 가드레일과 AI 협업 규율
- *"토큰 수나 지연 시간은 FLOPs가 아니며 RAM/VRAM은 에너지가 아니다. 미측정 텔레메트리는 0이 아니라 UNKNOWN이다"*라는 원칙이 코드 계약에 그대로 구현되어 있다 (`docs/research/frozen_north_star.md:142-145`, `neumann1/decision3_contract.py:14-19,73-85`, `neumann1/frontier_gap_contract.py:117-131,166-168`).
- `scripts/q3_cycle_break_gate.py:60-152`는 외부 의존성 0개의 정적 사전 검증기로, 닫힌 가설군 재시도를 `HARD_STOP_REPEAT_CLASS`로 막고, 모든 관문을 통과해도 `READY_FOR_ONE_FIRST_ATTEMPT_NOT_A_PROOF`와 `Q3_learned_discovery: "NOT_PROVEN"`만 반환한다.
- `CLAUDE.md:4-6,63-95`에는 빌더 본인과 AI 코딩 에이전트의 엄격한 역할 분리가 문서화되어 있다: 연구 방향·실험 설계·통과/중단 기준·판정은 사람(서준 + 설계 채팅)이 정하고 Claude Code는 실행만 맡으며, 첫 실행 결과 덮어쓰기 금지, 보고에서 `PASS` 태그 남발 금지(숫자와 예/아니오/미정만), 기준선 임의 약화 금지, 같은 질문에 실험을 3회 초과 수정 시 즉시 중단 규율을 강제한다.

---

## 4. 지금과 다음 (Now & Next)

- **현재 동작하는 모습 (`main` 기준)**:
  - Python `>=3.10` 패키지 `neumann1`(`0.0.106`, `numpy`·`scipy`·`scikit-learn` 필수, `duckdb`·`highspy` 선택, `pyproject.toml:1-17`)와 174개 테스트 파일, CI(`.github/workflows/ci.yml:24-227`)의 `pytest -q` 및 버전별 벤치마크 스모크·계약 테스트가 구성되어 있다.
  - Windows 로컬 실행 경로(`AM1_LOCAL_RUN.cmd` → `scripts/am1_local_run.ps1` → CUDA/BF16/14GiB VRAM preflight → `experiments.general_multiplier_first` → `general_multiplier_evidence_replay` 및 `D3_READINESS_CHECK.cmd`)가 마련돼 있다 (`scripts/am1_local_run.ps1:6-59`, `experiments/general_multiplier_local_preflight.py:16,42-55`).
  - `README.md:922`에 *"Research prototype. Not production-ready."*로 경계를 명시하고, Q1~Q7 전역 질문은 모두 `OPEN`, Decision 3 및 Frontier Gap은 `UNARMED` 상태로 유지 중이다 (`README.md:11-31,102-122`).
- **다음 스텝 (진행 중인 별도 브랜치 — `main` 미병합)**:
  - `stage3/a` 브랜치 기록(`_branch_refs/stage3_a_DECISIONS.md:42-66`, `_branch_refs/stage3_a_RESULTS.md:944-1048`)에서는 교사 없는 L0 구조 발견 `TF-0` 5/5 판정, `EXT-0` 3/12 아니오(46,282 CPU초), `EXT-1` 구현 검사 (c) 600,000식 열거 상한 중단(미정)까지 진행되었다.
  - 12월에는 `main`에 미병합된 탐색 PR `#880~#883`(`design/proto-fold`, `design/exedec-search`, `design/discovery-chain`)에서 교사 없는 모듈 라이브러리 합성·폴드 분해·연쇄 발견 실험이 `2026-12-24`까지 이어지고 있으며, 모두 *"Exploratory design-chat work (not pre-registered)"*로 라벨링돼 있다 (`_git_open_prs_detail.txt:2-52`, `_branch_refs/pr883_CHAIN_README.md:1,20-51`). *(주의: PR #883 제목의 `median 200x`는 첨부 `CHAIN/README.md`에 분자·분모 수치가 없어 확정 사실로 인용하지 않음.)*

---

## 5. 시각화 & 증거 소재

- **기존 에셋**: 없음 (레포 전체 3,430개 트리 항목 중 이미지·GIF·영상 0건; README 텍스트 다이어그램 `README.md:133-159` 및 `docs/experiments/results/` JSON 아카이브만 존재).
- **핵심 흐름도 (5단계 — 포트폴리오 UI 다이어그램용)**:
  1. **원문제 입력 & 불변 특징 투영**: 표준형 LP/선형 시스템 입력 → 부호 치환·양의 스케일 불변 8차원 `quotient_columns` 생성 (`experiments/lp_equivalence_quotient_v099.py:40-60`)
  2. **Advisory 후보 제안**: 433파라미터 동결 `SupportMLP` 또는 결정적 구조 발견기(`D4` 2×2 블록 / false-twin)가 축소 후보 점수·순위만 제안 (`experiments/lp_quotient_refit_v100.py:82-93`, `neumann1/block_discovery.py:943-1126`)
  3. **축소 풀이 & 원문제 독립 인증**: 축소 문제(`2m`, 실패 시 `4m`) 풀이 후 해답을 원문제 공간으로 복원해 solver 없는 독립 검증기(`verify_standard_form_certificate` / `verify_exact_full_system`)로 재검사 (`neumann1/lp_certificate_v081.py:94-130`, `neumann1/structural_compression.py:552-579`)
  4. **실패 시 자동 Fallback**: 인증 실패·예외·신뢰도 미달 시 제안을 버리고 원문제 직접 풀이로 안전 하강 (`neumann1/learned_compression.py:639-673`, `neumann1/lp_q34_support_v097.py:85-133`)
  5. **전체 비용 계량 & 사전등록 게이트**: 발견+추론+축소 풀이+원문제 인증+fallback+상각 학습 비용을 합산해 `complete/Direct`·`utility`·`burden`으로 판정하고 모델 미실행 리플레이 테스트로 고정 (`experiments/lp_expand4_holdout_v102.py:202-232`, `tests/test_lp_expand4_holdout_replay_v102.py:16-63`)
- **대표 코드 하이라이트 (2곳)**:
  1. `neumann1/lp_certificate_v081.py:94-130` (37줄, `verify_standard_form_certificate`) — 외부 LP 솔버 호출 없이 원문제 `(A, b, c)` 계수만으로 primal/dual 잔차·부등식·objective gap을 스케일 인식 허용오차로 검증하는 독립 인증 코드. *(함께 보여줄 21줄 페어: `experiments/lp_equivalence_quotient_v099.py:40-60` `quotient_columns`)*
  2. `neumann1/learned_compression.py:639-673` (35줄, `check_scored_proposals`) — 학습 모델의 후보 제안을 advisory로만 취급해 예산 내에서 순차 검사하고, `materialize_reduction`의 원문제 전체식 검증을 통과한 제안만 채택·실패 시 즉시 거부하는 권한 경계 코드.

---

## 6. 사용자 직접 입력 필요 (`[직접 입력 필요]`)

1. **만든 계기 (Spark)**: `HAL---FORGE`를 구축하던 2026년 9월 말에 거의 동시에 `NEUMANN`("최소 연산으로 프론티어 난제 해결 — 제거할 수 있는 계산은 하지 않는다")을 시작했습니다. 두 프로젝트를 병행하게 된 계기와, `NEUMANN`에서 가장 먼저 증명하고 싶었던 핵심 가설은 무엇이었나요? (1~2문장)
2. **제일 기억나는 돌파(또는 실패) 순간**: `v0.0.40/68`에서 내 ML 모델을 스스로 삭제한 순간, `v0.0.99→102`에서 표면 드리프트(`0.172 → 1.78e-15`)를 잡아 433파라미터 모델로 fresh holdout을 통과한 순간, `Decision 2` T4 GPU `0/12 FAIL`을 그대로 커밋하고 피벗한 순간, `ARC 399/400` 순환 단절 중 심사위원에게 가장 들려주고 싶은 장면 1개는 무엇인가요?
3. **12월 탐색 작업(`design/discovery-chain` 등 PR #880~#883) 포함 여부**: 현재 `main`은 11월 29일(`stage3` EXT-1 설계)까지이고, 12월 24일까지 열린 탐색 PR `#881~#883`(fold 분해·ExeDec·discovery-chain)은 미병합·미사전등록 상태입니다. 포트폴리오 본문에서는 `main`의 검증된 연구 궤적(`v0.0.5~v0.0.106` + `stage1~3`)을 중심에 두고 12월 브랜치는 "현재 진행 중인 후속 실험" 한 줄로만 다룰까요, 아니면 특정 최신 브랜치(예: `design/discovery-chain`)의 수치를 추가로 검증해 반영하길 원하시나요?
4. **시각 자료 계획**: `NEUMANN` 레포에도 이미지/그래프가 0건입니다. 포트폴리오 웹사이트에는 (a) `v0.0.88~v0.0.104` 실패→드리프트 수리→`0.253×` complete cost 돌파 차트, (b) "Advisory Proposal → Original-Problem Certificate → Fallback" 아키텍처 다이어그램을 웹 컴포넌트(SVG/차트)로 그려 넣는 구성을 추천하는데, 직접 캡처하고 싶은 터미널/실험 실행 화면이 따로 있나요?

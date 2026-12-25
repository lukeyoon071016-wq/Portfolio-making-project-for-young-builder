# Portfolio Site Materials — UI 시각화 & 실제 코드·데이터 증거 패키지 (`SITE_MATERIALS.md`)

> - 모든 자료 ID(`[MAT-*]`)는 `SITE_PLAN.md` 및 `PORTFOLIO.md`의 겉면/팝업 슬롯과 1:1 매핑된다.
> - **자료 원칙**: 가상 시연 영상이나 존재하지 않는 스크린샷 목업은 일절 사용하지 않는다. 모든 시각 자료는 실제 레포지토리 내부의 **모듈 구조도, 원문 코드 발췌, 코드·실험 전후 정량 데이터**만으로 구현한다.

---

# Project 1 — `HAL Forge` 자료 패키지 (`P1`)

## 1. 겉면 5단계 실제 모듈 파이프라인 (`[MAT-P1-FLOW]`)
- **노출 위치**: 메인 겉면 `[SURF-P1]` ("무엇을 만들었나" 하단 가로형 파이프라인 스트립)
- **다이어그램 제목**: `HAL Forge` 폐쇄 루프 실행·통제 파이프라인 (`company_os`)

| 단계 | 노드 표시명 | 실제 담당 모듈 | 1줄 역할 | 강조 여부 |
| :-: | --- | --- | --- | :-: |
| 1 | 관찰 & 문제 등록 | `shadow_company.py` · `problem_admission.py` | 현장 관찰(`ShadowObservation`)과 원장 대조를 통과한 문제만 임무 후보로 수용 | 기본 |
| 2 | 스코프 맥락 & 제1원칙 계산 | `logic_runtime.py` · `first_principles.py` | 권한 범위로 절단된 온톨로지 뷰 투영 + LLM 없는 산술 병목·제거 대안 컴파일 | 기본 |
| 3 | 단일 권한·예산 게이트 | `runtime.py` · `durable_admission.py` | 허가증(`permit_nonce`)·권한 epoch·누적 예산을 SQLite 단일 트랜잭션으로 원자 봉쇄 | **강조** |
| 4 | Draft-Only 로컬 추론 | `bound_invocation.py` · `action_runtime.py` | 추론 전·후 권한 이중 검사(회수 시 응답 즉시 폐기) + 기대/실제 상태 전이 해시 대조 | **강조** |
| 5 | 독립 검증 & 해시 원장 | `state.py` · `capability.py` | SHA-256 해시 체인 원장 기록 후 실행자와 분리된 독립 검증 결과로만 지식·역량 갱신 | 기본 |

- **예외·차단 분기 경로**:
  - `단계 3 → 차단(DENY / Conflict)`: 중복 허가증·교차 태스크 승인 재사용·누적 예산 초과 시 실행 진입 전 즉시 차단
  - `단계 4 → 폐기(PermissionError / HOLD)`: 추론 진행 중 권한 cut 발생 시 모델 응답 폐기, 전이 불일치 시 실행 중단
- **Mermaid 참고 스펙**:
```mermaid
flowchart LR
  S1["1. 관찰·문제 게이트\n(shadow_company)"] --> S2["2. 스코프 맥락·제1원칙 계산\n(logic_runtime / first_principles)"]
  S2 --> S3["3. 단일 권한·예산 초크포인트\n(RuntimeGateway / DurableAdmission)"]
  S3 -->|"허가·예산 원자 예약"| S4["4. Draft-Only 로컬 추론\n(bound_invocation 전·후 권한 검사)"]
  S3 -.->|"중복 허가·예산 초과·교차 승인"| X1["즉시 차단 (Conflict / BudgetExceeded)"]
  S4 -->|"전이 해시 일치"| S5["5. 독립 검증 & SHA-256 원장\n(state / capability)"]
  S4 -.->|"추론 중 권한 cut"| X2["응답 즉시 폐기 (PermissionError)"]
```

---

## 2. 팝업 1-1 자료 — 초안(Draft)과 실행 권한(Action) 분리

### `[MAT-P1-CODE-1]` 대표 코드 하이라이트 (`[POP-P1-1]` 수록)
- **카드 제목**: 추론 `await` 전·후 권한 재검사와 인플라이트 응답 즉시 폐기
- **파일 경로 & 라인**: `halforge_v4/src/halforge_v4/company_os/bound_invocation.py:614-648` (35줄)
- **강조 라인 (Highlight Lines)**: `627-629`, `631-636`, `637-641`, `646-648`
- **코드 해설 (Callout)**:
  로컬 모델 추론(`await self.invoker.invoke`)에 들어가기 직전(`627-629`)뿐 아니라 추론이 끝난 직후(`639-641`)와 런타임 정체성 재확인 직후(`646-648`)까지 세 차례 권한을 재검사한다. 추론 도중 사람이 권한을 끊으면 이미 생성된 모델 응답이라도 외부로 반환하지 않고 즉시 예외로 폐기한다.
```python
        before_identity = await self._resolve_identity(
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
        )
```

### `[MAT-P1-DATA-1]` 코드 경계 비교 표 (`[POP-P1-1]` 수록)
- **시각화 형태**: 2열 구조 대비 카드 또는 컴팩트 비교 표

| 통제 항목 | 일반 에이전트 래퍼의 취약 지점 | `HAL Forge` 커널의 코드 강제 경계 |
| --- | --- | --- |
| 모델 출력의 지위 | LLM 응답을 곧바로 상태 변경이나 확정 데이터로 반영 | `temperature=0.0`, `"draft only"` 제약; 모델 출력의 `Company Fact` 자동 승격 금지 |
| 추론 중 비상 권한 회수 | 이미 호출된 LLM 응답이 끝난 뒤 그대로 후속 로직 실행 | `await invoke()` 직전·직후 `assert_current_task_authority` 강제 → 회수 시 응답 폐기 |
| 과거 성공 이력(`maturity`) | 숙련/신뢰 점수가 높으면 자동 승인 범위 확대 | `CapabilityGraph` 성숙도(`UNPROVEN~MATURE`)를 실행 허가 조건에서 참조하는 코드 **0건** |
| 외부 네트워크 경로 | 외부 클라우드 SDK 및 환경변수 프록시 경유 | `httpx.AsyncClient(trust_env=False)`로 로컬 loopback(`127.0.0.1:11434`)만 허용 |

---

## 3. 팝업 1-2 자료 — 단일 트랜잭션 봉쇄 & 자체 보안 감사(`#79`)

### `[MAT-P1-CODE-2]` 대표 코드 하이라이트 (`[POP-P1-2]` 수록)
- **카드 제목**: SQLite 단일 트랜잭션 내 권한 일치 · 중복 허가증 · 누적 예산 원자 차단
- **파일 경로 & 라인**: `halforge_v4/src/halforge_v4/company_os/durable_admission.py:408-447` (40줄)
- **강조 라인 (Highlight Lines)**: `410-418`, `420-433`, `438-442`
- **코드 해설 (Callout)**:
  `BEGIN IMMEDIATE`로 잠근 단일 트랜잭션 안에서 ① 현재 권한 root·epoch·예산 상한 변조 여부(`410-418`), ② `decision_id`·`permit_nonce`·`(run_id, idempotency_key)` 재사용 여부(`420-433`), ③ 예약·실사용·미확정 노출·예상 비용 합산치(`projected`)의 상한 초과 여부(`438-442`)를 동시에 검사해 경쟁 조건(race condition)을 차단한다.
```python
            assert budget is not None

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
            )
```

### `[MAT-P1-DATA-2]` 자체 보안 감사 수리 내역 & 검증 단계 데이터 (`[POP-P1-2]` 수록)
- **시각화 형태**: 상단 4단계 검증 스텝 바 + 하단 `#79` 7개 보안 결함 수리 요약 리스트
- **검증 이력 데이터**:

| 시점 / 마일스톤 | 통과 테스트 기록 | 핵심 검증 내용 |
| --- | --- | --- |
| `2026-09-20` RC1 기준선 동결 | `1,143 PASS / 0 FAIL` | `Company OS v1 RC1` 초기 통합 기준선 동결 |
| `2026-09-22` `#79` 자체 감사 직전→직후 | `1,298 PASS` → **`1,324 PASS`** | 직접 작성한 8건 침투 재현 중 **7개 보안 결함군 적발·수리** + Postgres/Redis 16 동시 claim 검증 |
| `PR #81` 실운영 브라우저 점검 | `1,325 PASS` | 첫 실제 Windows 로컬 브라우저 `/console` 403 차단 결함 발견 → top-level loopback GET 허용 수리 |
| 교차 승인 재사용 방어 & `11/23` 통합 기록 | `100-replay 전량 차단` · `1,940 passed` | `task_authority_fingerprint` 교차 태스크 승인 재사용 100회 차단 + 11/23 통합 개발 기록(13 skipped) |

- **필수 강조 주석 (`#79`에서 직접 찾아 닫은 7개 결함군 요약 태그)**:
  `① 워크스페이스 멤버십 우회` · `② human shutdown 후 신규 실행 허용` · `③ ALLOW 뒤 HOLD 상태 콜백 통과` · `④ 중복 trusted outcome 수용` · `⑤ 로컬 콘솔 loopback 미검사` · `⑥ 동시 HTTP Idempotency-Key 경쟁` · `⑦ authority digest 내 모델 제어 누락`

---

## 4. 팝업 1-3 자료 — 제1원칙 산술 계산 & `31,104`조합 동등성 감량

### `[MAT-P1-CODE-3]` 대표 코드 하이라이트 (`[POP-P1-3]` 수록)
- **카드 제목**: `31,104`개 컨텍스트 조합 전수 일치 및 SHA-256 원장 바이트 보존 회귀 테스트
- **파일 경로 & 라인**: `halforge_v4/tests/test_core_diet_equivalence_v0.py:95-125` (31줄)
- **강조 라인 (Highlight Lines)**: `103-106`, `115-125`
- **코드 해설 (Callout)**:
  `core-diet` 커널 감량 리팩토링이 기존 동작을 단 한 건도 바꾸지 않았음을 전수 조합으로 고정한 테스트다. `31,104`개(`9×9×8×8×6`) claim 선택·가시성·상태 조합 일치를 단언(`103-106`)하고, 새 헬퍼 함수가 아닌 과거 직렬화 포맷 기준 SHA-256 해시와 바이트 단위로 동일한지 및 1건의 변조(`tampered`)도 즉시 검출하는지 검증한다(`115-125`).
```python
        actual = GovernedContextService._candidate_claims(service, task, None, claim_ids=query)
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
    assert not state.verify_ledger()
```

### `[MAT-P1-DATA-3]` 결정론적 계산 & 동등성 검증 수치 요약 (`[POP-P1-3]` 수록)
- **시각화 형태**: 4개 핵심 검증 수치 카드 (Stat Grid)
  1. **`0` LLM Calls (`first_principles.py`)**: 1,771줄 결정론적 산술 컴파일러로 직렬 공정 병목·단계 제거 시나리오 계산 및 6차원 Pareto 비교 수행
  2. **`768` 정책 결정 조합 일치**: `ActionLevel × RiskLevel × 5개 불리언 조건` 전수에서 기존 호출 순서·판정 사유 100% 보존
  3. **`31,104` Claim 필터 조합 일치**: 명시 쿼리·로컬 컨텍스트·분류 가시성·상태(`REJECTED`/`SUPERSEDED` 제외) 전수 동등성 통과
  4. **`Byte-Identical` SHA-256 원장 & 계약 해시**: 다국어·`-0.0` 원장 직렬화 바이트 보존 + `REAL-005` 검증 중 적발한 `set` 순서 비결정성 해시 결함 정렬 정규화 완료

---
---

# Project 2 — `NEUMANN` 자료 패키지 (`P2`)

## 1. 겉면 5단계 실제 아키텍처 파이프라인 (`[MAT-P2-FLOW]`)
- **노출 위치**: 메인 겉면 `[SURF-P2]` ("무엇을 만들었나" 하단 가로형 파이프라인 스트립)
- **다이어그램 제목**: `NEUMANN` 구조 축소 조언 · 원문제 독립 검증 · 전체 비용 계량 파이프라인

| 단계 | 노드 표시명 | 실제 담당 모듈 | 1줄 역할 | 강조 여부 |
| :-: | --- | --- | --- | :-: |
| 1 | 원문제 & 불변 특징 투영 | `lp_equivalence_quotient_v099.py` | 행 부호 치환·양의 열 스케일 변환에 흔들리지 않는 8차원 `quotient_columns` 추출 | 기본 |
| 2 | 구조 축소·절차 제안 (Advisory) | `SupportMLP` · `block_discovery.py` | 433파라미터 모델 또는 결정적 그래프 발견기가 축소 후보 순위만 조언(실행 권한 없음) | 기본 |
| 3 | 축소 풀이 & 원문제 독립 인증 | `lp_certificate_v081.py` · `structural_compression.py` | 복원한 해답을 외부 솔버 없이 원문제 전체 계수·유리수 방정식에 직접 대입해 인증 | **강조** |
| 4 | 실패 시 자동 Direct 복귀 | `learned_compression.py` · `lp_q34_support_v097.py` | 원문제 인증 실패 시 축소 제안을 즉시 버리고 원문제 직접 풀이로 안전 복귀 | **강조** |
| 5 | 전체 비용 합산 & 사전등록 판정 | `lp_expand4_holdout_v102.py` | 특징+추론+축소 풀이+인증+복귀+**상각 학습비**까지 모두 합산해 Direct 대비 비율 판정 | 기본 |

- **분기 경로**:
  - `단계 3 (2m 인증 실패) → 4m 확장 재시도(EXPAND4) → 여전히 실패 시 단계 4(원문제 Direct 풀이, 실패 비용 전부 과금)`
- **Mermaid 참고 스펙**:
```mermaid
flowchart LR
  N1["1. 원문제 & 불변 특징\n(quotient_columns)"] --> N2["2. Advisory 후보 제안\n(433-param MLP / 결정적 발견)"]
  N2 --> N3["3. 축소 풀이 & 원문제 독립 인증\n(verify_standard_form_certificate)"]
  N3 -->|"원문제 인증 통과"| N5["5. 전체 비용 합산 판정\n((탐색+검증+학습상각) / Direct)"]
  N3 -.->|"인증 미달"| N4["4. 제안 폐기 & 원문제 Direct 복귀\n(실패 시도 비용 모두 합산)"]
  N4 --> N5
```

---

## 2. 팝업 2-1 자료 — 조언 전용(Advisory) & 외부 솔버 없는 원문제 독립 검증

### `[MAT-P2-CODE-1A]` 대표 코드 하이라이트 A (`[POP-P2-1]` 수록)
- **카드 제목**: 외부 LP 솔버 없이 원문제 `(A, b, c)` 계수만으로 직접 계산하는 독립 인증기
- **파일 경로 & 라인**: `neumann1/lp_certificate_v081.py:94-130` (37줄)
- **강조 라인 (Highlight Lines)**: `96-98`, `103-105`, `112-117`, `121-123`
- **코드 해설 (Callout)**:
  축소된 LP에서 구해 원문제 차원으로 복원한 해(`primal`, `dual`)를 검증할 때 외부 솔버(`linprog`)를 다시 부르지 않는다. 원문제 행렬 `matrix`와 벡터 `rhs`, `cost`에 직접 곱해 등식 잔차(`ax - rhs`), 비음수 위반, 쌍대 실행가능성(`cost - aty`), 원-쌍대 목적함수 차이(`primal_objective - dual_objective`)를 스케일 인식 허용오차로 직접 판정한다.
```python
    abs_matrix = abs(matrix) if sparse.issparse(matrix) else np.abs(matrix)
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
        )
```

### `[MAT-P2-CODE-1B]` 대표 코드 하이라이트 B (`[POP-P2-1]` 보조 탭 또는 하단 병기)
- **카드 제목**: 학습 모델의 점수를 조언(우선순위)으로만 제한하는 제안 검사 루프
- **파일 경로 & 라인**: `neumann1/learned_compression.py:639-673` (35줄)
- **강조 라인 (Highlight Lines)**: `648`, `663-672`
- **코드 해설 (Callout)**:
  학습 모델이 매긴 `scored_candidates`는 `proposal_budget` 안에서 검사 순서만 결정한다(`648`). 각 후보는 `materialize_reduction` 내부의 원문제 전체 방정식 유리수 검증을 통과하지 못하면(`None`) 그 자리에서 `rejected`로 버려진다(`664-670`).
```python
def check_scored_proposals(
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

        accepted.append(candidate)
```

---

## 3. 팝업 2-2 자료 — 자체 모델 폐기 → 드리프트 수리(`1.78e-15`) → 총비용 `0.253×` 단축

### `[MAT-P2-DATA-2]` 버전별 실패 보존 · 드리프트 수리 · 총비용 돌파 데이터 (`[POP-P2-2]` 수록)
- **시각화 목적 & 권장 형태**: 버전 진행(`v0.0.40 → v0.0.68 → v0.0.98 → v0.0.99 → v0.0.102 → v0.0.103`)에 따른 **판정 타임라인 + 전후 수치 대비 보드** (실패를 지우지 않고 원인을 고쳐 총비용 역전에 도달한 궤적 강조)

| 실험 버전 | 핵심 실험 내용 | 측정 수치 (코드·문서 기록값) | 게이트 판정 및 조치 |
| --- | --- | --- | --- |
| `v0.0.40` | 선형 시스템 2×2 블록 발견 (256문항) | 결정적 그래프 발견 F1·안전 유지율 **`100%` (unsafe 0)** | **학습 점수기 삭제 (`DELETE`)**, 결정적 알고리즘 채택 |
| `v0.0.68` | 16은닉 MLP 학습 압축기 총 추론 시간 측정 | 검증 합산 **`95.46–103.72 ms`** vs Direct **`3.23–3.39 ms`** (**약 30× 느림**) | **`FAIL` — 배포 경로에서 자체 ML 모델 즉시 제외** |
| `v0.0.98` | 표준형 LP 표면 등가 변환(`m128`) 테스트 | utility recovery **`0.7563 / 0.6614`** (통과 하한 `0.80` 미달) | **`FAIL` 보존** → 표면 드리프트 감사 착수 |
| `v0.0.99` | 부호 민감 채널(`D.mean(0)`) → 불변 `quotient_columns` 교체 | 표면 등가 변환 드리프트 **`0.172335` → `1.78e-15`** | 부호 치환·양의 열 스케일 불변성 확보 |
| **`v0.0.102`** | **433파라미터 `SupportMLP` + `2m→4m` 신규 48-view holdout** | min utility **`0.8056`** · max burden **`0.0345`** · **max 총비용/Direct `0.2529×`** (`48/48` 무실패) | **구성된 LP 패밀리 한정 `PASS`** (리플레이 테스트 고정) |
| `v0.0.103` | 더 큰 스케일(`m256`) 확장 한계 점검 | `m256` surface utility **`0.7826 < 0.80`**, Direct 32건 실패 | 확대 해석 금지 — `v0.0.102` 범위를 해당 패밀리로 엄격 한정 |

- **필수 강조 주석 (Annotations)**:
  - `v0.0.68`: *"모델 추론만 재지 않고 원문제 검증 시간까지 합산하자 Direct보다 30배 느려 즉시 폐기"*
  - `v0.0.99 → v0.0.102`: *"드리프트를 1.78e-15로 잡은 뒤, 단 433개 파라미터로 학습 상각비 포함 Direct 대비 최대 25.3% 비용 달성 (구성된 LP 패밀리 48-view 기준)"*

### `[MAT-P2-CODE-2A]` 대표 코드 하이라이트 A (`[POP-P2-2]` 수록)
- **카드 제목**: 표면 드리프트를 `0.172 → 1.78e-15`로 낮춘 8차원 불변 특징 (`quotient_columns`)
- **파일 경로 & 라인**: `experiments/lp_equivalence_quotient_v099.py:40-60` (21줄)
- **강조 라인 (Highlight Lines)**: `47`, `53-54`
- **코드 해설 (Callout)**:
  행의 부호가 뒤집히면 값이 바뀌던 기존 평균 채널을 제거하고, 절댓값 투영(`np.abs(D).T @ bunit`, `np.abs(D).sum(0) / math.sqrt(m)`)과 정규화 스케일(`cs`, `bs`)로 구성한 8개 열 특징만 남겨 동치 변환에서도 동일한 입력이 들어가게 만들었다.
```python
def quotient_columns(raw):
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
    return D,cols
```

### `[MAT-P2-CODE-2B]` 대표 코드 하이라이트 B (`[POP-P2-2]` 보조 탭 또는 하단 병기)
- **카드 제목**: 탐색·추론·검증·학습 상각 비용을 빠짐없이 합산하는 `complete` 비용 판정식
- **파일 경로 & 라인**: `experiments/lp_expand4_holdout_v102.py:202-232` (31줄)
- **강조 라인 (Highlight Lines)**: `214-217`, `225-232`
- **코드 해설 (Callout)**:
  축소된 문제를 푼 시간(`post_total`)만 재서 속도를 부풀리지 않는다. 특징 추출·모델 추론(`proposal_total`)에 학습·셋업 상각분(`investment_total`)을 더한 `discovery` 비용까지 분자에 넣어 `(discovery + post_total) / direct_total < 1.0`을 만족해야만 통과(`passed`)시킨다.
```python
def cell_metrics(records,sources,route):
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
    )
```

---

## 4. 팝업 2-3 자료 — ARC 한계 차단 게이트 & 12월 구조 추상화·절차 재조합 실험

### `[MAT-P2-CODE-3]` 대표 코드 하이라이트 (`[POP-P2-3]` 수록)
- **카드 제목**: 불능이 증명된 가설군(`399/400` 비어 있음)의 재시도를 막는 실행 전 차단 게이트
- **파일 경로 & 라인**: `scripts/q3_cycle_break_gate.py:60-90` (31줄)
- **강조 라인 (Highlight Lines)**: `61`, `66-75`, `81-85`
- **코드 해설 (Callout)**:
  720,000쌍 전수 검사로 단일 시드 mask/merge 변형 언어의 한계(`399/400` 불능)를 확인한 뒤, 같은 부류의 실험을 조금씩만 바꿔 반복하는 착각을 막기 위해 작성한 정적 게이트다. 닫힌 전략이 들어오면 예산 지출과 평가셋 접근을 `False`로 잠그고 `HARD_STOP_REPEAT_CLASS`를 반환하며(`66-75`), 모든 조건을 갖춰도 `PASS`가 아닌 `READY_TO_ATTEMPT`만 허용한다(`61`).
```python
def analyze(spec: dict[str,Any],repo: Path) -> dict[str,Any]:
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
            errors.append("MISSING_OR_UNVERIFIED_FROZEN_ARTIFACT_"+role.upper())
```

### `[MAT-P2-DATA-3]` 10~11월 한계 확인 → 12월 구조 추상화·절차 합성 연구 비교 데이터 (`[POP-P2-3]` 수록)
- **시각화 목적 & 권장 형태**: 상단 전환 배너(`10월 ARC-AGI-2 미해결 & 11월 720,000쌍 검사 → 구조 추상화·합성 연구로 전환`) + 하단 **12월 5개 실험 트랙 성과·범위 비교 보드** (차트 구현 시 `ABS 55.1% vs 78.0%` 전후 막대 및 각 트랙 핵심 지표 카드 병렬 배치)

| 연구 트랙 (12월 실험 기록) | 검증한 핵심 메커니즘 | 실험 결과 수치 | 해석 경계 (필수 병기 라벨) |
| --- | --- | --- | --- |
| **ABS** (구조적 추상화) | 문제 간 공통 구조를 추상화하여 재사용 | 2,000개 합성 문제 해결률 **`55.1% → 78.0%`** (**`+22.9%p`**) | 제한된 합성 문제군 조건; 독립 외부 문제군 일반화는 후속 과제 |
| **LEAN6** | 새로운 시드에서의 문제 풀이 단계 연산 축소 | 신규 시드 **`96 / 96`** 전량 해결 · 풀이 단계 CPU 비용 **약 `343×` 개선** | 전체 시스템이 아닌 **문제 풀이 단계(solve-step)** CPU 비용 기준 |
| **REPX2** (절차 재조합) | 학습된 지식을 재조합해 새로운 실행 절차 합성 | **`39 / 48`** 문제 해결 (`81.25%`) | 지정된 지식 라이브러리·문제군 내 재조합 검증 |
| **구조적 증명 연구** | 불필요한 증명 탐색 범위를 구조적으로 축소 | 증명 CPU 비용 **약 `64.4%` 절감** | 제한된 증명 실험 범위 내 측정값 |
| **환경 모형 연구** | 관측 → 가설 형성 → 실험 → 모형 갱신 루프 | **`14 / 18`** 환경에서 정책 검증 통과 | 통제된 실험 환경 내 정책 검증 기록 |

- **필수 강조 주석 (Annotations)**:
  - *"모든 12월 수치는 제한된 실험 조건에서 측정된 연구 기록이며, 전체 AI 시스템의 범용 효율이나 자율 발명이 완결되었다는 주장이 아님을 함께 표시할 것."*

---

# Global — 링크 & 공개 범위 메타데이터 (`[MAT-META-LINKS]`)

| 구분 | 표시 이름 | 공개 상태 | 연결 URL / 배지 문구 | 비고 |
| --- | --- | --- | --- | --- |
| 빌더 프로필 1 | 윤서준 (Seojun Yoon) | Public | `https://github.com/yoonsj0305` | 상단 헤더 `[SURF-INTRO]` & 하단 `[SURF-FOOTER]` |
| 빌더 프로필 2 | 서윤(Seo yoon) | Public | `https://github.com/lukeyoon071016-wq` | 상단 헤더 `[SURF-INTRO]` & 하단 `[SURF-FOOTER]` |
| Project 1 (`HAL Forge`) | `yoonsj0305/HAL---FORGE` | **Private** | 외부 링크 버튼 대신 `Private Repository · 아키텍처·검증 코드 발췌 공개` 배지 표기 | 전체 비공개 소스·인증 정보 비노출 원칙 |
| Project 2 (`NEUMANN`) | `yoonsj0305/NEUMANN` | **Public** | `https://github.com/yoonsj0305/NEUMANN` | 겉면 헤더 `[SURF-P2-HEAD]` 및 팝업 코드 경로에서 바로 연결 가능 |
| 이미지 / 영상 에셋 | 없음 (`0`건) | 해당 없음 | 가상 실행 영상·가짜 대시보드 스크린샷 사용 금지 | 본 문서의 다이어그램·정량 차트·실제 코드 카드만으로 UI 구성 |

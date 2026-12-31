# 지능을 연구하고, 의사결정을 설계합니다.

**[포트폴리오 웹사이트 바로가기 ↗](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/)**

[![NEUMANN, HAL Forge, BROWN — NEU, HAL, BRN이 새겨진 금속 행성과 중앙의 은빛 나선](./planet/share.jpg)](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/)

> 뛰어난 지능은 어떻게 불필요한 계산을 줄이고, 뛰어난 기업은 어떻게 복잡한 문제를 해결할까?
> 로봇의 작업 기록을 AI 학습에 쓰려면 무엇을 검증해야 할까? 세 프로젝트의 설계와 구현, 검증 과정을 소개합니다.

## 인터랙티브 3D 첫 화면 — 갈라진 금속 행성

갈라진 금속 행성의 틈 사이로 은빛 나선에 감긴 빛이 보이는 장면을 Three.js(WebGL2)와 커스텀 셰이더로 구현했습니다.

- **세 대륙, 세 프로젝트**: 대륙에 새겨진 NEU, HAL, BRN은 각각 NEUMANN, HAL Forge, BROWN을 뜻하며, 누르면 해당 프로젝트의 상세 화면이 열립니다.
- **자유 회전**: 드래그나 방향키로 행성을 모든 방향으로 돌릴 수 있고, 조작을 멈추고 0.75초가 지나면 정면으로 돌아옵니다.
- **표면 탐색**: 버튼을 누르면 행성 표면 가까이 다가가며 프로젝트별 핵심 정보가 목록에 펼쳐집니다.
- **반응형 및 폴백**: 작은 화면에서는 경량 3D 모델을 사용하며, `prefers-reduced-motion: reduce` 또는 WebGL 미지원 환경에서는 정지 이미지로 전환됩니다.

## 수록 프로젝트

1. **[NEUMANN](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-1)** — 구조 발견·추상화·공리화·발명·지식 재사용을 통해 최소 필수 계산을 추구하는 새로운 AI 아키텍처 연구 ([공개 저장소](https://github.com/yoonsj0305/NEUMANN))
2. **[HAL Forge](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-2)** — 혁신 기업의 경영·엔지니어링 지혜를 실행 가능한 소프트웨어로 구현하는 기업 운영체제(Company OS) *(비공개 저장소 · 핵심 코드 발췌 공개)*

3. **[BROWN](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-3)** — 서로 다른 로봇의 작업 기록을 학습용 데이터로 변환하고 원본과 대조하는 Brown Workbench ([공개 저장소](https://github.com/lukeyoon071016-wq/Workspace-for-SySj))

> 현재 입증된 성과와 아직 풀지 못한 과제(비전·가설)를 구분해 공개합니다.

## 제작자 및 역할

- **윤서준 (Seojun Yoon)**: https://github.com/yoonsj0305 — HAL Forge·NEUMANN 제작, BROWN 공동 제작. 프로젝트 창안, 문제 정의·연구 가설, 핵심 아키텍처 원칙, 설계 판단, 검증 기준 및 실패에 따른 방향 전환 주도
- **서윤 (Seo yoon)**: https://github.com/lukeyoon071016-wq — 포트폴리오 기획 및 웹사이트 제작, BROWN 공동 제작

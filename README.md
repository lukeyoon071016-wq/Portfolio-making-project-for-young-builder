# 지능을 연구하고, 의사결정을 설계합니다.

**[포트폴리오 웹사이트 바로가기 ↗](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/)**

[![NEUMANN & HAL Forge — 한 조각, 두 시점](./two-views/share.jpg)](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/)

> 뛰어난 지능은 어떻게 불필요한 계산을 줄이고, 뛰어난 기업은 어떻게 복잡한 문제를 해결할까?
> 로봇의 작업 기록을 AI 학습에 쓰려면 무엇을 검증해야 할까? 세 프로젝트의 설계와 구현, 검증 과정을 소개합니다.

## 인터랙티브 3D 첫 화면 — 한 조각, 두 시점

세 장의 투명한 광학 유리판 사이에 고정된 코발트 점 조각을 띄워, 시점에 따라 두 프로젝트의 구조가 드러나도록 WebGL2로 직접 구현했습니다.

- **0° 시점 (NEUMANN)**: 꼬인 고리 구조로 정렬되며 왼쪽 도면의 링 강조가 연속 회전합니다.
- **90° 시점 (HAL Forge)**: 큐브를 품은 세 층의 분해도로 정렬되며 오른쪽 도면의 세 판 윤곽을 따라 빛이 순환합니다.
- **반응형 및 폴백**: 모바일에서도 두 구조물이 깊이감 있게 앞뒤로 전환되며, `prefers-reduced-motion: reduce` 또는 WebGL 미지원 환경에서는 정지 포스터·기존 SVG 카드로 안전하게 전환됩니다.

## 수록 프로젝트

1. **[NEUMANN](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-1)** — 구조 발견·추상화·공리화·발명·지식 재사용을 통해 최소 필수 계산을 추구하는 새로운 AI 아키텍처 연구 ([공개 저장소](https://github.com/yoonsj0305/NEUMANN))
2. **[HAL Forge](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-2)** — 혁신 기업의 경영·엔지니어링 지혜를 실행 가능한 소프트웨어로 구현하는 기업 운영체제(Company OS) *(비공개 저장소 · 핵심 코드 발췌 공개)*

3. **[BROWN](https://lukeyoon071016-wq.github.io/Portfolio-making-project-for-young-builder/#project-3)** — 서로 다른 로봇의 작업 기록을 학습용 데이터로 변환하고 원본과 대조하는 Brown Workbench ([공개 저장소](https://github.com/lukeyoon071016-wq/Workspace-for-SySj))

> 현재 입증된 성과와 아직 풀지 못한 과제(비전·가설)를 구분해 공개합니다.

## 제작자 및 역할

- **윤서준 (Seojun Yoon)**: https://github.com/yoonsj0305 — HAL Forge·NEUMANN 제작, BROWN 공동 제작. 프로젝트 창안, 문제 정의·연구 가설, 핵심 아키텍처 원칙, 설계 판단, 검증 기준 및 실패에 따른 방향 전환 주도
- **서윤 (Seo yoon)**: https://github.com/lukeyoon071016-wq — 포트폴리오 기획 및 웹사이트 제작, BROWN 공동 제작

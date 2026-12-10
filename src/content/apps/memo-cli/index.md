---
# 샘플 앱 (draft: true → 개발 서버에서만 보임)
title: memo
tagline: 터미널에서 바로 쓰고 찾는 초경량 메모 CLI
icon: ./icon.svg
screenshots:
  - src: ./terminal.svg
    alt: 메모 추가, 목록, 검색 화면
platforms: [CLI, macOS, Linux, Windows]
status: live
stack: [Go, SQLite, Cobra]
links:
  github: https://github.com/agramar
  download: https://github.com/agramar
date: 2025-08-14
featured: false
draft: true
---

## 소개

작업 중에 떠오른 생각을 창 전환 없이 남기려고 만든 CLI입니다. 메모는 로컬 SQLite 파일 하나에 저장되고, 태그와 전문 검색을 지원합니다.

## 주요 기능

- `memo add`, `memo ls`, `memo search` 세 가지 명령으로 끝나는 단순한 사용법
- SQLite FTS5 기반 전문 검색 (한글 포함)
- 태그 필터, JSON 출력(`--json`)으로 다른 도구와 연결
- 단일 바이너리 배포, 의존성 없음

## 설치

```bash
# macOS / Linux
curl -fsSL https://example.com/install.sh | sh

# 또는 Go로 직접
go install github.com/agramar/memo@latest
```

## 만들면서 배운 것

한글 검색이 기본 토크나이저로는 잘 안 돼서 `trigram` 토크나이저로 바꿨습니다. 인덱스 크기는 늘었지만 수천 건 규모에서는 체감 차이가 없었습니다.

---
# 샘플 앱 (draft: true → 개발 서버에서만 보임)
title: 가계부 대시보드
tagline: 카드·계좌 내역 CSV를 올리면 소비 패턴을 한눈에 보여 주는 데스크톱 앱
icon: ./icon.svg
screenshots:
  - src: ./screen-1.svg
    alt: 월별 지출 요약 대시보드
  - src: ./screen-2.svg
    alt: 카테고리별 지출 분석
platforms: [Web, macOS, Windows]
status: wip
stack: [TypeScript, React, Tauri, DuckDB]
links:
  github: https://github.com/agramar
date: 2026-10-02
featured: false
draft: true
---

## 소개

은행·카드사마다 다른 CSV 형식을 자동으로 맞춰서 하나의 대시보드로 보여 주는 앱입니다. 데이터는 전부 내 컴퓨터 안에서만 처리합니다.

## 주요 기능

- 주요 카드사·은행 CSV 형식 자동 인식
- 규칙 기반 자동 분류 (가맹점 이름 → 카테고리)
- 월별·카테고리별 추이 차트
- 데이터는 로컬 DuckDB 파일에만 저장

## 진행 상황

| 항목 | 상태 |
|---|---|
| CSV 가져오기 | 완료 |
| 자동 분류 | 진행 중 |
| 예산 알림 | 예정 |

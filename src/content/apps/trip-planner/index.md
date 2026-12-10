---
# 샘플 앱 (draft: true → 개발 서버에서만 보임). 아이콘·스크린샷이 없을 때 어떻게 보이는지 확인용
title: 여행 일정 플래너
tagline: 여행지 리뷰 API를 활용한 일정 추천 웹앱
platforms: [Web]
status: archived
stack: [Java, Spring MVC, jQuery]
links:
  github: https://github.com/agramar
date: 2017-09-01
draft: true
---

## 소개

여행지 리뷰 데이터를 받아 평점과 거리 기준으로 하루 일정을 추천해 주던 웹앱입니다. 외부 API 정책이 바뀌면서 서비스를 종료했습니다.

## 돌아보며

처음으로 외부 API에 크게 의존한 서비스였습니다. 응답을 캐시하고 API가 실패할 때의 대체 동작을 미리 설계해 두는 게 얼마나 중요한지 배웠습니다.

---
# 샘플 글 (draft: true → 개발 서버에서만 보임). 글에서 쓸 수 있는 마크다운 요소 모음
title: 마크다운 스타일 가이드
description: 이 블로그에서 쓸 수 있는 마크다운 요소와 실제로 보이는 모습
date: 2026-11-01
tags: [Markdown, Guide]
draft: true
---

이 글은 블로그 글에서 쓸 수 있는 요소가 실제로 어떻게 보이는지 확인하는 용도입니다.

## 제목 2

### 제목 3

본문 문단입니다. **굵게**, *기울임*, ~~취소선~~, `인라인 코드`, [링크](https://astro.build)를 쓸 수 있습니다.

## 목록

- 순서 없는 목록
- 두 번째 항목
  - 들여쓴 항목

1. 순서 있는 목록
2. 두 번째

## 인용

> 좋은 코드는 그 자체로 가장 좋은 문서다.

## 코드 블록

```kotlin
data class User(val id: Long, val name: String)

fun main() {
    val users = listOf(User(1, "Kim"), User(2, "Lee"))
    println(users.map { it.name })
}
```

```sql
SELECT category, SUM(amount) AS total
FROM expenses
WHERE spent_at >= DATE '2026-01-01'
GROUP BY category
ORDER BY total DESC;
```

## 표

| 왼쪽 정렬 | 가운데 정렬 | 오른쪽 정렬 |
|:---|:---:|---:|
| A | B | 1,000 |
| C | D | 25,000 |

## 이미지

이미지는 글과 같은 폴더(`src/content/blog/`)에 두고 상대 경로로 넣습니다.

![샘플 이미지](./sample-image.svg)

---

구분선 아래 마지막 문단입니다.

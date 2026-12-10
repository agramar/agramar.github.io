---
# 샘플 글 (draft: true → 개발 서버에서만 보임)
title: Jekyll 블로그를 Astro 포트폴리오로 옮긴 이야기
description: 8년 된 블로그를 버리고 새로 만들면서 내린 결정들
date: 2026-12-10
tags: [Astro, Jekyll, GitHub Pages]
draft: true
---

2017년부터 쓰던 Jekyll 블로그를 정리하고, Astro로 포트폴리오 사이트를 새로 만들었습니다.

## 왜 바꿨나

- Ruby 개발 환경을 유지하는 게 부담이었습니다
- 블로그보다는 **이력과 만든 것**을 보여 주는 사이트가 필요했습니다
- 컴포넌트 단위로 화면을 짜고 싶었습니다

## 구조

콘텐츠는 두 종류로 나눴습니다.

```ts
// src/content.config.ts
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
```

앱은 폴더 하나에 `index.md`와 이미지를 같이 두는 방식이라, 이미지 경로를 신경 쓸 일이 없습니다.

## 배포

GitHub Actions에서 `withastro/action`으로 빌드하고 Pages에 올립니다.

```yaml
- uses: actions/checkout@v7
- uses: withastro/action@v6
```

## 남은 일

- [ ] 예전 글 중 쓸 만한 것 다시 다듬어 올리기
- [ ] RSS 피드
- [x] 다크모드

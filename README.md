# agramar.github.io

개인 포트폴리오 사이트입니다. [Astro](https://astro.build)로 만들고 GitHub Pages로 배포합니다.

## 개발

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 내용 수정

| 무엇을 | 어디서 |
|---|---|
| 이름, 소개, 기술 스택, 링크 | `src/data/profile.ts` → `profile` |
| 경력 | `src/data/profile.ts` → `experience` |
| 프로젝트 | `src/data/profile.ts` → `projects` |
| 앱 전시 | `src/content/apps/<앱이름>/index.md` + 아이콘·스크린샷 이미지 (`example-app` 폴더를 복사해서 시작) |
| 블로그 글 | `src/content/blog/*.md` (작성법: `src/content/blog/README.md.txt`) |
| 색상, 폰트 | `src/styles/global.css` 의 CSS 변수 |

## 배포

`master`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages에 배포합니다.
처음 한 번은 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿔야 합니다.

## License

[MIT](LICENSE)

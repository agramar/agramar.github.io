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
| 이름, 소개, 기술 스택, 이메일·이력서·링크 | `src/data/profile.ts` → `profile` |
| 경력 | `src/data/profile.ts` → `experience` (`draft: true` 면 배포 사이트에서 숨김) |
| 프로젝트 | `src/data/profile.ts` → `projects` (`draft: true` 면 배포 사이트에서 숨김) |
| 앱 전시 | `src/content/apps/<앱이름>/index.md` + 아이콘·스크린샷 이미지 (`example-app` 폴더를 복사해서 시작) |
| 브라우저에서 바로 실행되는 앱 | `public/<앱이름>/index.html` 에 넣고, 앱 `index.md` 의 `links.web` 을 `/<앱이름>/` 로 적기 (예: `tetris`). 개발 서버에서는 주소 끝에 `index.html` 을 붙여야 열립니다 |
| 블로그 글 | `src/content/blog/*.md` (작성법: `src/content/blog/README.md.txt`) |
| 색상, 폰트 | `src/styles/global.css` 의 CSS 변수 |
| 왼쪽 메뉴 | `src/layouts/Base.astro` (경력, 프로젝트, 앱, 글 분류는 내용이 있을 때만 자동으로 나타남) |
| 홈의 대표 앱 | 앱 `index.md` 에서 `featured: true` (맨 앞의 앱 하나가 크게 표시됨) |

어두운 화면이 기본이고, 방문자는 메뉴 위쪽의 해 모양 버튼으로 밝은 화면으로 바꿀 수 있습니다.

홈의 "연도별 기록" 차트는 프로젝트의 `year`, 앱과 글의 `date`, 경력의 `period` 를 읽어 자동으로 그려집니다. 서로 다른 두 해 이상의 기록이 있을 때만 나타납니다.

## 배포

`main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages에 배포합니다.
처음 한 번은 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿔야 합니다.

## License

[MIT](LICENSE)

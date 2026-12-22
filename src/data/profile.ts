// 사이트에 보이는 모든 개인 정보는 이 파일 하나에서 관리합니다.
// TODO 표시가 있는 항목은 예시 값이니 실제 내용으로 바꿔 주세요.
// 경력과 프로젝트에 draft: true 를 넣으면 개발 서버에서만 보이고 배포 사이트에서는 숨겨집니다.

const published = <T extends { draft?: boolean }>(items: T[]) =>
  items.filter((item) => import.meta.env.DEV || !item.draft);

export const profile = {
  name: 'AGRAMAR', // TODO: 실명 또는 표시할 이름
  role: 'Backend Engineer', // TODO
  location: 'Seoul, Korea', // TODO
  headline: '데이터와 서버 사이에서\n오래 가는 시스템을 만듭니다.', // TODO
  intro: [
    // TODO: 자기소개 문단
    'Java·Spring 기반 백엔드와 대용량 데이터 처리를 주로 다룹니다.',
    'Spark, Hadoop, Elasticsearch로 데이터 파이프라인을 만들었고, 설계 원칙과 읽기 쉬운 코드를 중요하게 생각합니다.',
  ],
  skills: [
    // TODO
    { group: 'Language', items: ['Java', 'Kotlin', 'Scala', 'SQL'] },
    { group: 'Backend', items: ['Spring Boot', 'Spring Batch', 'JPA', 'Redis'] },
    { group: 'Data', items: ['Spark', 'Hadoop', 'Elasticsearch'] },
    { group: 'Infra', items: ['Docker', 'Linux', 'GitHub Actions'] },
  ],
  links: {
    github: 'https://github.com/agramar',
    email: '', // TODO: 공개할 이메일 (비워 두면 숨김)
    linkedin: '', // TODO (비워 두면 숨김)
    resume: '', // TODO: 이력서 PDF 주소. 예) public/resume.pdf 에 넣고 '/resume.pdf' (비워 두면 숨김)
  },
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  draft?: boolean;
};

// TODO: 실제 경력으로 교체 (최신순)하고 draft 를 지우기
export const experience = published<Experience>([
  {
    company: '회사 이름',
    role: '백엔드 개발자',
    period: '2021 — 현재',
    summary: '담당한 서비스와 팀에서의 역할을 한두 문장으로 적어 주세요.',
    highlights: [
      '성과는 숫자로: 예) 배치 처리 시간 4시간 → 40분 단축',
      '주도한 설계나 도입한 기술',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL'],
    draft: true,
  },
  {
    company: '이전 회사',
    role: '데이터 엔지니어',
    period: '2017 — 2021',
    summary: '담당한 서비스와 팀에서의 역할.',
    highlights: ['Spark 기반 추천 파이프라인 구축'],
    stack: ['Spark', 'Hadoop', 'Scala'],
    draft: true,
  },
]);

export type Project = {
  title: string;
  description: string;
  stack: string[];
  year: string;
  links?: { label: string; href: string }[];
  draft?: boolean;
};

// TODO: 실제 프로젝트로 교체하고 draft 를 지우기
export const projects = published<Project>([
  {
    title: '프로젝트 이름',
    description: '무엇을 왜 만들었고, 어떤 문제를 어떻게 풀었는지 두세 줄로.',
    stack: ['Spring Boot', 'Redis'],
    year: '2025',
    links: [{ label: 'GitHub', href: 'https://github.com/agramar' }],
    draft: true,
  },
  {
    title: '두 번째 프로젝트',
    description: '프로젝트 설명.',
    stack: ['Spark', 'Elasticsearch'],
    year: '2023',
    draft: true,
  },
  {
    title: '세 번째 프로젝트',
    description: '프로젝트 설명.',
    stack: ['Kotlin'],
    year: '2022',
    draft: true,
  },
]);

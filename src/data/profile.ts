// 사이트에 보이는 모든 개인 정보는 이 파일 하나에서 관리합니다.
// TODO 표시가 있는 항목은 예시 값이니 실제 내용으로 바꿔 주세요.
// 경력과 프로젝트에 draft: true 를 넣으면 개발 서버에서만 보이고 배포 사이트에서는 숨겨집니다.

const published = <T extends { draft?: boolean }>(items: T[]) =>
  items.filter((item) => import.meta.env.DEV || !item.draft);

export const profile = {
  name: 'AGRAMAR', // TODO: 실명 또는 표시할 이름
  role: '풀스택 웹 개발자',
  location: 'Seoul, Korea', // TODO
  headline: '화면부터 데이터까지,\n오래 가는 서비스를 만듭니다.',
  intro: [
    '웹 화면과 서버, 데이터베이스를 함께 다루는 풀스택 웹 개발자입니다.',
    '여행 도메인과 데이터 서비스에서 경력을 쌓았고, 요즘은 AI를 활용해 서비스를 만드는 일에 관심이 많습니다.',
  ],
  skills: [
    { group: 'Language', items: ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'SQL'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Redux Saga'] },
    { group: 'Backend', items: ['Node.js', 'Spring Boot', 'Spring Batch', 'JPA'] },
    { group: 'Database', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Redis'] },
    { group: 'Data', items: ['Snowflake', 'Tableau', 'Kafka', 'Elasticsearch'] },
    { group: 'Infra', items: ['AWS', 'Docker', 'Linux', 'GitHub Actions'] },
    { group: 'Test', items: ['JUnit', 'Jest'] },
    { group: 'AI', items: ['AI 에이전트', 'AI 개발 환경(MCP, Skill)'] },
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

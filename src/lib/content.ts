import { getCollection } from 'astro:content';

/** 공개된 글을 최신순으로 반환합니다. draft 글은 개발 서버에서만 보입니다. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 공개된 앱을 featured 먼저, 그다음 최신순으로 반환합니다. draft 앱은 개발 서버에서만 보입니다. */
export async function getApps() {
  const apps = await getCollection('apps', ({ data }) => import.meta.env.DEV || !data.draft);
  return apps.sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

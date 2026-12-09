import { getCollection } from 'astro:content';

/** 공개된 글을 최신순으로 반환합니다. draft 글은 개발 서버에서만 보입니다. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

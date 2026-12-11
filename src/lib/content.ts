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

/** 카테고리 이름을 URL용 슬러그로 바꿉니다. 예) "Dev Log" → "dev-log" */
export function categorySlug(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, '-');
}

export type Category = { name: string; slug: string; count: number };

/** 글·앱 목록에서 카테고리를 모아 항목이 많은 순(같으면 이름순)으로 반환합니다. */
export function getCategories(entries: { data: { category: string } }[]): Category[] {
  const map = new Map<string, Category>();
  for (const { data } of entries) {
    const slug = categorySlug(data.category);
    const c = map.get(slug) ?? { name: data.category, slug, count: 0 };
    c.count++;
    map.set(slug, c);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

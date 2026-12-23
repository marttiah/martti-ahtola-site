import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const writing = await getCollection('writing');
  const projects = await getCollection('projects');

  const items = [
    ...writing.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.pubDate,
      description: entry.data.subtitle,
      link: `/writing/${entry.id}/`,
    })),
    ...projects.map((project) => ({
      title: `[Project] ${project.data.title}`,
      pubDate: project.data.updatedDate,
      description: project.data.summary,
      link: `/projects/${project.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.creatorName} — Writing and Projects`,
    description: SITE.description,
    site: context.site ?? `https://${SITE.domain}`,
    items,
  });
}

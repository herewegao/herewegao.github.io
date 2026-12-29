import { getAllTagged, entryHref, formatDate } from '../utils/content';
import { tagSlug } from '../utils/base-path.mjs';
import { withBase } from '../utils/url';

export async function GET() {
  const entries = await getAllTagged();
  return Response.json(entries.map(entry => ({
    title: entry.data.title ?? formatDate(entry.data.date),
    date: entry.data.date,
    url: entryHref(entry),
    tags: entry.data.tags.map(tag => [tag, withBase(`/tags/${tagSlug(tag)}/`)]),
    categories: [],
    content: entry.body?.replace(/```[\s\S]*?```/g, ' ').replace(/\s+/g, ' ').trim() ?? '',
  })));
}

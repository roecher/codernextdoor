import { PostMetadata } from './utils';

export function generateSitemap(posts: PostMetadata[], baseUrl: string): string {
  const urls = [
    { loc: baseUrl, priority: '1.0' },
    { loc: `${baseUrl}/about`, priority: '0.8' },
    { loc: `${baseUrl}/tags`, priority: '0.7' },
  ];

  for (const post of posts) {
    urls.push({
      loc: `${baseUrl}/posts/${post.slug}`,
      priority: '0.9',
    });
  }

  const urlsXml = urls
    .map(
      url => `
  <url>
    <loc>${url.loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urlsXml}
</urlset>`;
}

export function generateRSS(posts: PostMetadata[], baseUrl: string): string {
  const items = posts
    .slice(0, 20)
    .map(
      post => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${baseUrl}/posts/${post.slug}</link>
      <guid>${baseUrl}/posts/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.summary)}</description>
      <author>${escapeXml(post.author)}</author>
      ${post.tags.map(tag => `<category>${escapeXml(tag)}</category>`).join('\n      ')}
    </item>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CoderNextDoor.rocks</title>
    <link>${baseUrl}</link>
    <description>Thoughts on cloud, AI, and modern software engineering</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

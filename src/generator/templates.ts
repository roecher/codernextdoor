import { PostMetadata, PageMetadata, formatDate } from './utils';

export function generateLayout(content: string, title: string, description?: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - coder/next/door</title>
  <meta name="description" content="${description || 'think simpler. build smarter.'}">
  <link rel="stylesheet" href="/styles.css">
  <link rel="canonical" href="https://codernextdoor.rocks">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description || 'think simpler. build smarter.'}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://codernextdoor.rocks">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
</head>
<body>
  <nav class="navbar minimal">
    <div class="container">
      <a href="/" class="logo">coder<span class="logo-sep">/</span>next<span class="logo-sep">/</span>door</a>
      <ul class="nav-links">
        <li><a href="/">home</a></li>
        <li><a href="/about">about</a></li>
        <li><a href="/tags">tags</a></li>
      </ul>
    </div>
  </nav>
  
  <main>
    ${content}
  </main>
  
  <footer class="footer">
    <div class="container">
      <hr class="divider" />
      <p class="crafted">coder next door // crafted with clarity + code // 2025</p>
    </div>
  </footer>
</body>
</html>`;
}

export function generateHomePage(posts: PostMetadata[]): string {
  const latest = posts[0];
  const more = posts.slice(1, 5);

  const moreHtml = more
    .map(
      p => `
      <div class="more-item">
        <div class="more-kicker">${p.tags[0]} <span class="slash">//</span></div>
        <div>
          <a class="more-title" href="/posts/${p.slug}"><strong>${p.title.split(':')[0]}</strong></a>
          <div class="more-sub">${p.summary}</div>
        </div>
        <div class="arrow">→</div>
      </div>`
    )
    .join('');

  const content = `
    <section class="brand">
      <div class="container">
        <h1 class="brand-title">coder<span class="slash">/</span>next<span class="slash">/</span>door</h1>
        <p class="brand-sub">think simpler. build smarter.</p>
      </div>
    </section>

    <div class="container grid">
      <section class="latest">
        <h2 class="section-title">latest stories <span class="slash">//</span></h2>
        <div class="latest-card">
          <img class="latest-image" src="/images/hero.jpg" alt="latest story">
          <div class="latest-meta">
            ${latest ? `<span class="kicker">${latest.tags[0]} <span class='slash'>//</span></span>` : ''}
            <h3 class="latest-title"><a href="/posts/${latest?.slug || ''}">${latest?.title || ''}</a></h3>
            <p class="latest-desc">${latest?.summary || ''}</p>
          </div>
        </div>
        <h3 class="section-title small">more articles <span class="slash">//</span></h3>
        <div class="more-list">
          ${moreHtml}
        </div>
      </section>

      <aside class="author">
        <h2 class="section-title">about the author <span class="slash">//</span></h2>
        <div class="author-card">
          <img class="author-avatar" src="/images/author.jpg" alt="author">
          <div>
            <div class="author-name">coder<br/>next door</div>
            <div class="author-bio">architect · ai thinker · simplicity advocate.<br/>writing about tech, leadership.</div>
          </div>
        </div>
      </aside>
    </div>
  `;

  return generateLayout(content, 'Home', 'think simpler. build smarter.');
}

export function generatePostPage(post: PostMetadata, htmlContent: string): string {
  const content = `
    <article class="post-page">
      <div class="container container-narrow">
        <header class="post-header">
          <div class="post-meta">
            <time datetime="${post.date}">${formatDate(post.date)}</time>
            ${post['ai-assisted'] ? '<span class="badge">AI-Assisted</span>' : ''}
            ${post['human-reviewed'] ? '<span class="badge badge-success">Human-Reviewed</span>' : ''}
          </div>
          <h1>${post.title}</h1>
          <div class="post-tags">
            ${post.tags.map(tag => `<a href="/tags/${tag}" class="tag">${tag}</a>`).join('')}
          </div>
        </header>
        
        <div class="post-content">
          ${htmlContent}
        </div>
        
        <footer class="post-footer">
          <p class="author-info">Written by ${post.author}</p>
          <div class="share-links">
            <a href="/">← Back to Home</a>
          </div>
        </footer>
      </div>
    </article>
  `;

  return generateLayout(content, post.title, post.summary);
}

export function generatePageTemplate(page: PageMetadata, htmlContent: string): string {
  const content = `
    <div class="page">
      <div class="container container-narrow">
        ${htmlContent}
      </div>
    </div>
  `;

  return generateLayout(content, page.title);
}

export function generateTagsPage(tags: Map<string, number>, posts: PostMetadata[]): string {
  const tagsHtml = Array.from(tags.entries())
    .sort((a, b) => b[1] - a[1])
    .map(
      ([tag, count]) => `
    <div class="tag-item">
      <a href="/tags/${tag}" class="tag-link">${tag}</a>
      <span class="tag-count">${count} post${count !== 1 ? 's' : ''}</span>
    </div>
  `
    )
    .join('');

  const content = `
    <div class="container container-narrow">
      <h1>All Tags</h1>
      <div class="tags-grid">
        ${tagsHtml}
      </div>
    </div>
  `;

  return generateLayout(content, 'Tags');
}

export function generateTagPage(tag: string, posts: PostMetadata[]): string {
  const tagPosts = posts.filter(post => post.tags.includes(tag));

  const postsHtml = tagPosts
    .map(
      post => `
    <article class="post-card">
      <div class="post-meta">
        <time datetime="${post.date}">${formatDate(post.date)}</time>
      </div>
      <h2><a href="/posts/${post.slug}">${post.title}</a></h2>
      <p class="post-summary">${post.summary}</p>
    </article>
  `
    )
    .join('');

  const content = `
    <div class="container">
      <h1>Posts tagged with "${tag}"</h1>
      <p class="subtitle">${tagPosts.length} post${tagPosts.length !== 1 ? 's' : ''}</p>
      <section class="posts-section">
        ${postsHtml}
      </section>
    </div>
  `;

  return generateLayout(content, `Tag: ${tag}`);
}

import * as fs from 'fs';
import * as path from 'path';
import {
  ensureDir,
  getAllPosts,
  getAllPages,
  getAllTags,
  PostMetadata,
} from './utils';
import { renderMarkdown } from './markdown';
import {
  generateHomePage,
  generatePostPage,
  generatePageTemplate,
  generateTagsPage,
  generateTagPage,
} from './templates';
import { generateSitemap, generateRSS } from './seo';

const BASE_URL = 'https://codernextdoor.rocks';
const CONTENT_DIR = path.join(process.cwd(), 'content');
const POSTS_DIR = path.join(CONTENT_DIR, 'posts');
const PAGES_DIR = path.join(CONTENT_DIR, 'pages');
const DIST_DIR = path.join(process.cwd(), 'dist');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

async function build() {
  console.log('🚀 Starting build...\n');

  // Ensure dist directory exists
  ensureDir(DIST_DIR);
  ensureDir(path.join(DIST_DIR, 'posts'));
  ensureDir(path.join(DIST_DIR, 'tags'));

  // Get all posts and pages
  console.log('📄 Reading content...');
  const posts = getAllPosts(POSTS_DIR);
  const pages = getAllPages(PAGES_DIR);
  console.log(`   Found ${posts.length} posts and ${pages.length} pages\n`);

  // Generate home page
  console.log('🏠 Generating home page...');
  const homeHtml = generateHomePage(posts);
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), homeHtml);

  // Generate post pages
  console.log('📝 Generating post pages...');
  for (const post of posts) {
    const htmlContent = renderMarkdown(post.content);
    const postHtml = generatePostPage(post, htmlContent);
    fs.writeFileSync(path.join(DIST_DIR, 'posts', `${post.slug}.html`), postHtml);
  }
  console.log(`   Generated ${posts.length} post pages\n`);

  // Generate static pages
  console.log('📄 Generating pages...');
  for (const page of pages) {
    const htmlContent = renderMarkdown(page.content);
    const pageHtml = generatePageTemplate(page, htmlContent);
    fs.writeFileSync(path.join(DIST_DIR, `${page.slug}.html`), pageHtml);
  }
  console.log(`   Generated ${pages.length} pages\n`);

  // Generate tags pages
  console.log('🏷️  Generating tag pages...');
  const tags = getAllTags(posts);
  const tagsPageHtml = generateTagsPage(tags, posts);
  fs.writeFileSync(path.join(DIST_DIR, 'tags.html'), tagsPageHtml);

  for (const [tag] of tags) {
    const tagPageHtml = generateTagPage(tag, posts);
    fs.writeFileSync(path.join(DIST_DIR, 'tags', `${tag}.html`), tagPageHtml);
  }
  console.log(`   Generated ${tags.size} tag pages\n`);

  // Generate sitemap
  console.log('🗺️  Generating sitemap...');
  const sitemap = generateSitemap(posts, BASE_URL);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap);

  // Generate RSS feed
  console.log('📡 Generating RSS feed...');
  const rss = generateRSS(posts, BASE_URL);
  fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rss);

  // Copy public assets
  if (fs.existsSync(PUBLIC_DIR)) {
    console.log('\n📦 Copying public assets...');
    copyDir(PUBLIC_DIR, DIST_DIR);
  }

  console.log('\n✅ Build completed successfully!');
  console.log(`\n📊 Summary:`);
  console.log(`   - ${posts.length} posts`);
  console.log(`   - ${pages.length} pages`);
  console.log(`   - ${tags.size} tags`);
  console.log(`   - Output: ${DIST_DIR}`);
}

function copyDir(src: string, dest: string) {
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Run the build
build().catch(error => {
  console.error('❌ Build failed:', error);
  process.exit(1);
});

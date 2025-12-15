import * as fs from 'fs';
import * as path from 'path';

export interface PostMetadata {
  title: string;
  date: string;
  tags: string[];
  summary: string;
  'ai-assisted': boolean;
  'human-reviewed': boolean;
  author: string;
  slug: string;
  content: string;
}

export interface PageMetadata {
  title: string;
  layout: string;
  slug: string;
  content: string;
}

export function ensureDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

export function getAllPosts(postsDir: string): PostMetadata[] {
  const posts: PostMetadata[] = [];
  
  if (!fs.existsSync(postsDir)) {
    return posts;
  }

  const files = fs.readdirSync(postsDir);
  
  for (const file of files) {
    if (file.endsWith('.md')) {
      const filePath = path.join(postsDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const post = parseMarkdown(content);
      
      if (post) {
        post.slug = file.replace('.md', '');
        posts.push(post as PostMetadata);
      }
    }
  }
  
  // Sort by date, newest first
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  return posts;
}

export function getAllPages(pagesDir: string): PageMetadata[] {
  const pages: PageMetadata[] = [];
  
  if (!fs.existsSync(pagesDir)) {
    return pages;
  }

  const files = fs.readdirSync(pagesDir);
  
  for (const file of files) {
    if (file.endsWith('.md')) {
      const filePath = path.join(pagesDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const page = parseMarkdown(content);
      
      if (page) {
        page.slug = file.replace('.md', '');
        pages.push(page as PageMetadata);
      }
    }
  }
  
  return pages;
}

export function parseMarkdown(content: string): Partial<PostMetadata> | null {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);
  
  if (!match) {
    return null;
  }
  
  const [, frontmatter, markdownContent] = match;
  const metadata: any = {};
  
  // Parse frontmatter
  const lines = frontmatter.split('\n');
  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    
    const key = line.substring(0, colonIndex).trim();
    let value: any = line.substring(colonIndex + 1).trim();
    
    // Remove quotes
    if ((value.startsWith('"') && value.endsWith('"')) || 
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    
    // Parse arrays
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((v: string) => v.trim().replace(/['"]/g, ''));
    }
    
    // Parse booleans
    if (value === 'true') value = true;
    if (value === 'false') value = false;
    
    metadata[key] = value;
  }
  
  metadata.content = markdownContent.trim();
  
  return metadata;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function getAllTags(posts: PostMetadata[]): Map<string, number> {
  const tagCounts = new Map<string, number>();
  
  for (const post of posts) {
    for (const tag of post.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }
  
  return tagCounts;
}

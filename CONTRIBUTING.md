# Contributing to CoderNextDoor.rocks

Thank you for your interest in contributing! This guide will help you create new content for the blog.

## Creating a New Blog Post

### 1. Create a New Markdown File

Create a new file in `content/posts/` with a descriptive filename:

```bash
content/posts/your-post-title.md
```

**Naming conventions:**
- Use lowercase
- Separate words with hyphens
- Be descriptive but concise
- Example: `kubernetes-cost-optimization.md`

### 2. Add Frontmatter

Every post must start with YAML frontmatter:

```markdown
---
title: "Your Post Title"
date: 2025-12-08
tags: ["tag1", "tag2", "tag3"]
summary: "A compelling one-sentence summary for SEO and previews"
ai-assisted: false
human-reviewed: true
author: "Your Name"
---
```

**Field Descriptions:**

- `title`: The post title (will appear in `<h1>`)
- `date`: Publication date in YYYY-MM-DD format
- `tags`: Array of relevant tags (lowercase, use hyphens for multi-word tags)
- `summary`: 150-200 character description for SEO and post cards
- `ai-assisted`: Set to `true` if AI helped create the draft
- `human-reviewed`: Should always be `true` (all content is human-reviewed)
- `author`: Your name

### 3. Write Your Content

Write your content in Markdown below the frontmatter:

```markdown
---
title: "Building Scalable APIs"
date: 2025-12-08
tags: ["api", "architecture", "cloud"]
summary: "Learn proven patterns for building APIs that scale to millions of requests"
ai-assisted: false
human-reviewed: true
author: "Mario Roecher"
---

# Building Scalable APIs

Your introduction paragraph goes here...

## Section 1

Content...

### Subsection

More content...

## Conclusion

Wrap up...
```

### 4. Markdown Features

The blog supports standard Markdown plus:

**Headers:**
```markdown
# H1
## H2
### H3
```

**Emphasis:**
```markdown
*italic* or _italic_
**bold** or __bold__
***bold italic***
```

**Lists:**
```markdown
- Unordered
- List
- Items

1. Ordered
2. List
3. Items
```

**Links:**
```markdown
[Link text](https://example.com)
```

**Images:**
```markdown
![Alt text](/images/your-image.jpg)
```

**Code Blocks:**
````markdown
```typescript
const greeting = "Hello, world!";
console.log(greeting);
```
````

**Inline Code:**
```markdown
Use `code` for inline code references.
```

**Blockquotes:**
```markdown
> This is a quoted section.
> It can span multiple lines.
```

**Horizontal Rules:**
```markdown
---
```

### 5. Best Practices

**Title:**
- Clear and descriptive
- 40-60 characters ideal for SEO
- Avoid clickbait

**Summary:**
- 150-200 characters
- Include main keyword
- Compelling but honest

**Tags:**
- Use 3-5 tags per post
- Use existing tags when possible (check `/tags` page)
- Lowercase, hyphen-separated
- Examples: `cloud`, `typescript`, `ai`, `devops`, `leadership`

**Content Structure:**
- Start with a strong introduction
- Use clear section headers
- Include practical examples
- Add code snippets where relevant
- End with actionable takeaways

**Writing Style:**
- Professional but approachable
- Clear and concise
- Avoid jargon without explanation
- Use active voice
- Include personal experience when relevant

**Length:**
- Aim for 800-2000 words
- Quality over quantity
- Every paragraph should add value

### 6. Add Images (Optional)

1. Add images to `public/images/`
2. Reference in Markdown: `![Description](/images/your-image.jpg)`
3. Use optimized images (WebP or compressed JPG/PNG)
4. Maximum width: 1200px

### 7. Test Locally

Before committing, test your post locally:

```bash
# Build the site
npm run build

# Serve locally
npm run serve
```

Visit `http://localhost:3000` and check:
- Post appears on home page
- Post page renders correctly
- Tags work
- Images load
- Code blocks render properly

### 8. Submit Your Post

**Option A: Direct Commit (if you have access)**

```bash
git add content/posts/your-post.md
git commit -m "Add post: Your Post Title"
git push origin main
```

**Option B: Pull Request**

```bash
# Create a new branch
git checkout -b post/your-post-title

# Add your post
git add content/posts/your-post.md
git commit -m "Add post: Your Post Title"

# Push to GitHub
git push origin post/your-post-title

# Create Pull Request on GitHub
```

### 9. Review Process

1. GitHub Actions will build a preview
2. Review the preview URL (posted in PR)
3. Check for:
   - Spelling and grammar
   - Technical accuracy
   - Proper formatting
   - Working links
4. Address any feedback
5. Merge when approved

### 10. Post-Publication

After your post is live:
- Share on social media
- Monitor analytics
- Respond to feedback
- Update if needed

## Creating a New Page

Static pages (like About, AI Workflow) go in `content/pages/`:

```markdown
---
title: "Page Title"
layout: "page"
---

# Page Title

Your content here...
```

## AI-Assisted Content

If you use AI to help create content:

1. Set `ai-assisted: true` in frontmatter
2. Review and edit thoroughly
3. Add personal insights
4. Verify technical accuracy
5. Ensure authentic voice
6. See [AI-WORKFLOW.md](./AI-WORKFLOW.md) for details

## Code Style

If contributing to the generator code:

```bash
# Run linter
npm run lint

# Type check
npm run type-check

# Format code
# (Ensure proper indentation and style)
```

## Questions?

- Check existing posts for examples
- Review [AI-WORKFLOW.md](./AI-WORKFLOW.md)
- Open an issue on GitHub
- Email: hello@codernextdoor.rocks

## Content Guidelines

**Do:**
- ✅ Write original, valuable content
- ✅ Include practical examples
- ✅ Cite sources when appropriate
- ✅ Use clear, professional language
- ✅ Test code examples
- ✅ Proofread before submitting

**Don't:**
- ❌ Plagiarize or copy without attribution
- ❌ Include offensive content
- ❌ Share sensitive information
- ❌ Post unverified technical claims
- ❌ Use the blog for advertising
- ❌ Publish without testing

## License

By contributing, you agree that your content will be published under the blog's MIT license.

---

**Happy writing! Looking forward to your contribution.** 🎉

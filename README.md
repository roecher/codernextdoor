# CoderNextDoor.rocks

A modern, cloud-native static blog platform built with TypeScript and deployed on Azure Static Web Apps.

## Features

- 🚀 TypeScript-based static site generator
- 📝 Markdown-based content with frontmatter
- 🤖 AI-assisted content workflow
- 🎨 Modern, professional, elegant design
- ⚡ Lightning-fast performance
- 🔄 Automated GitHub Actions deployment
- 🔍 SEO optimized with sitemap and RSS

## AI-Assisted Content Workflow

This blog implements a hybrid AI-human editorial process:

1. **Topic Discovery (AI)** - AI scans tech trends and proposes relevant topics
2. **AI Drafting** - AI generates structured drafts with citations
3. **Human Editorial Review** - Author reviews for accuracy, ethics, and voice
4. **Markdown Conversion** - Approved content stored with metadata
5. **Publish** - Automated deployment via GitHub Actions

All content is human-reviewed and approved before publishing, ensuring quality and authenticity.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Deployment

Push to `main` branch to trigger automatic deployment to Azure Static Web Apps.

## Project Structure

```
.
├── content/
│   └── posts/           # Markdown blog posts
├── src/
│   ├── generator/       # Static site generator
│   └── templates/       # HTML templates
├── public/              # Static assets (images, fonts)
└── dist/                # Generated site output
```

## Content Format

Each blog post is a Markdown file with frontmatter:

```markdown
---
title: "Post Title"
date: 2025-12-08
tags: ["ai", "cloud", "engineering"]
summary: "Brief description"
ai-assisted: true
human-reviewed: true
---

Your content here...
```

## License

MIT

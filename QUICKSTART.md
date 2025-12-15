# Quick Start Guide

Get your blog up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Text editor (VS Code recommended)

## Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the site:**
   ```bash
   npm run build
   ```

4. **Preview locally:**
   ```bash
   npm run serve
   ```

5. **Open in browser:**
   - Visit: `http://localhost:3000`

That's it! Your blog is running locally.

## Project Structure

```
codernextdoor-blog/
├── content/
│   ├── posts/              # Blog posts (Markdown)
│   └── pages/              # Static pages (About, etc.)
├── src/
│   └── generator/          # Static site generator (TypeScript)
├── public/                 # Static assets (CSS, images)
├── dist/                   # Generated site (created by build)
├── .github/workflows/      # GitHub Actions for deployment
└── package.json            # Dependencies and scripts
```

## Common Tasks

### Create a New Post

1. Create file: `content/posts/my-new-post.md`
2. Add frontmatter and content (see [CONTRIBUTING.md](CONTRIBUTING.md))
3. Build: `npm run build`
4. Preview: `npm run serve`

### Update Styling

1. Edit: `public/styles.css`
2. Rebuild: `npm run build`
3. Preview: `npm run serve`

### Deploy to Azure

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide.

Quick version:
1. Push to GitHub
2. Create Azure Static Web App
3. Connect to GitHub repo
4. Automatic deployment on push!

## Available Scripts

```bash
npm run build         # Build the site (clean + generate)
npm run generate      # Generate static files only
npm run dev           # Build and serve locally
npm run serve         # Serve the built site
npm run clean         # Delete dist folder
npm run lint          # Run ESLint
npm run type-check    # Run TypeScript checks
```

## Configuration

### Change Site Settings

Edit `src/generator/templates.ts`:
- Site title
- Meta descriptions
- Social links

Edit `src/generator/seo.ts`:
- Base URL
- RSS feed settings

### Customize Design

Edit `public/styles.css`:
- Colors (CSS variables in `:root`)
- Typography
- Spacing
- Layout

### Add Pages

Create new pages in `content/pages/`:
```markdown
---
title: "My Page"
layout: "page"
---

Content here...
```

## Troubleshooting

**Build fails:**
```bash
npm run type-check  # Check for TypeScript errors
npm run lint        # Check for linting errors
```

**Port 3000 in use:**
```bash
npx serve dist -p 3001  # Use different port
```

**Changes not showing:**
```bash
npm run clean       # Clear old build
npm run build       # Rebuild
```

## Next Steps

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) for content guidelines
2. Check [AI-WORKFLOW.md](AI-WORKFLOW.md) for AI-assisted process
3. Review [DEPLOYMENT.md](DEPLOYMENT.md) for Azure deployment
4. Customize design and content
5. Deploy to production!

## Resources

- [Markdown Guide](https://www.markdownguide.org/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Azure Static Web Apps](https://docs.microsoft.com/azure/static-web-apps/)

## Need Help?

- Open an issue on GitHub
- Email: hello@codernextdoor.rocks
- Check existing documentation files

---

**Happy blogging!** 🚀

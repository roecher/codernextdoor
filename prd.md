1. Product Overview

CoderNextDoor.rocks evolves from a classic WordPress blog hosted on Strato into a modern, cloud-native static site, built with TypeScript, deployed automatically via GitHub Actions, and hosted on Azure Static Web Apps at minimal cost.

Beyond the technical migration, the platform introduces a hybrid AI–human editorial workflow:
AI performs topic scouting, research, and draft creation; the author performs human editing, refinement, and approval before publishing.
This ensures a high standard of quality, authenticity, and thought leadership while embracing modern AI-assisted writing processes.

⸻

2. Objectives

Primary Goals
	•	Migrate to a fast, static, secure Azure Static Web App.
	•	Deliver a premium, modern, cool, professional design.
	•	Build a TypeScript-based content platform with Markdown content.
	•	Provide fully automated GitHub Actions deployment.
	•	Introduce an AI-driven content creation workflow:
	•	AI proposes trending topics and outlines.
	•	AI drafts posts.
	•	Human edits, improves, and approves before publishing.

Secondary Goals
	•	Lighthouse score ≥ 95.
	•	Minimal operational cost.
	•	Editorial workflow aligned with efficient, modern digital leadership practices.
	•	AI support integrated without compromising authenticity or ethics.

⸻

3. Target Audience
	•	Architects, engineers, digital leaders.
	•	Readers interested in AI, cloud, automation, leadership, software engineering.
	•	Professional audience (partners, recruiters, speaking-event organizers).

⸻

4. Product Scope

4.1 MVP Scope
	•	Static blog platform with modern TypeScript.
	•	Markdown-based content.
	•	AI-assisted topic + draft creation documented as part of workflow.
	•	Human editorial approval required for every article.
	•	Deployment pipeline via GitHub Actions → Azure Static Web Apps.

4.2 Future Features
	•	AI-generated OG images.
	•	AI-generated summaries for each post.
	•	Multi-language expansion.
	•	Automated “trending tech insights” section.

⸻

5. Technical Requirements

5.1 Architecture
	•	100% static assets.
	•	Markdown content stored in GitHub.
	•	Git-based publishing workflow (PR → review → merge → deploy).

5.2 AI Content Workflow

The blog includes a structured, traceable writing workflow:

Step 1 – Topic Discovery (AI)
	•	An AI agent scans recent tech trends (AI, cloud, engineering, leadership).
	•	Produces a ranked list of potential blog post topics.
	•	Creates short rationales + estimated audience relevance.

Step 2 – AI Drafting
	•	AI generates:
	•	Title options
	•	Summary
	•	Proposed article structure
	•	Full draft with citations where applicable

Step 3 – Human Editorial Review (Mandatory)
	•	The author reviews every draft for:
	•	Accuracy
	•	Ethical considerations
	•	Voice & perspective alignment
	•	Real-world relevance and expertise

Step 4 – Markdown Conversion
	•	Approved text is stored as Markdown in /content/posts.
	•	Frontmatter includes:
	•	Title
	•	Date
	•	Tags
	•	Summary
	•	AI-assisted: true/false
	•	Human-reviewed: true

Step 5 – Publish
	•	A pull request triggers GitHub Actions:
	•	Build static site
	•	Deploy to Azure
	•	Generate preview links if needed

This ensures transparency, consistency, and responsible use of AI.

⸻

6. Design Guidelines

6.1 Visual Identity

Design keywords:
	•	Calm, elegant, futuristic.
	•	Large imagery, rich whitespace.
	•	Subtle animations, clean typesetting.
	•	Professional with a hint of coolness.

6.2 UX Principles
	•	Fast reading flow.
	•	Smooth transitions.
	•	Mobile-first responsive design.

⸻

7. Functional Requirements

7.1 Content Pages
	•	Home
	•	Post pages
	•	Categories/tags
	•	Search
	•	About
	•	AI-assisted content workflow description page (optional)

7.2 Metadata Requirements
	•	SEO-ready frontmatter.
	•	Canonical URLs.
	•	Auto-generated sitemap + RSS feed.

⸻

8. DevOps Requirements

8.1 GitHub Actions

Pipeline tasks:
	•	Install dependencies
	•	Build
	•	Lint + TypeScript checks
	•	Deploy to Azure Static Web Apps

8.2 Branching
	•	main → production
	•	dev → preview


9. Security Requirements
	•	Static hosting eliminates server vulnerabilities.
	•	HTTPS enforced.
	•	GitHub Secrets for Azure deployment keys.
	•	Content editing restricted to repository collaborators.


10. Performance Requirements
	•	Responsive images.
	•	Optimized CSS bundling.
	•	Lazy-loaded media.
	•	Pre-rendered HTML for all content.

11. Acceptance Criteria

The platform is accepted when:
	•	Site builds & deploys via GitHub Actions automatically.
	•	Content workflow integrates AI topic + draft creation with human approval.
	•	New design matches clean, modern, cool, professional visual identity.
	•	All pages are static, fast, and SEO optimized.
	•	Lighthouse score ≥ 95.


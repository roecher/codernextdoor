# Deployment Guide

This guide walks you through deploying CoderNextDoor.rocks to Azure Static Web Apps.

## Prerequisites

- Azure account ([Free tier available](https://azure.microsoft.com/free/))
- GitHub account
- Git repository for this project

## Step 1: Push to GitHub

1. Initialize Git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: CoderNextDoor.rocks blog"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/codernextdoor-blog.git
git branch -M main
git push -u origin main
```

## Step 2: Create Azure Static Web App

### Option A: Using Azure Portal

1. Go to [Azure Portal](https://portal.azure.com)
2. Click **"Create a resource"**
3. Search for **"Static Web App"**
4. Click **"Create"**
5. Fill in the details:
   - **Subscription**: Select your subscription
   - **Resource Group**: Create new or select existing
   - **Name**: `codernextdoor-blog` (or your preferred name)
   - **Plan type**: Free (for development)
   - **Region**: Choose closest to your audience
   - **Source**: GitHub
6. Click **"Sign in with GitHub"** and authorize Azure
7. Select your repository and branch (`main`)
8. Build Details:
   - **Build Presets**: Custom
   - **App location**: `/dist`
   - **Skip app build**: Yes (we build in GitHub Actions)
9. Click **"Review + create"**
10. Click **"Create"**

### Option B: Using Azure CLI

```bash
# Login to Azure
az login

# Create resource group
az group create --name codernextdoor-rg --location eastus

# Create static web app
az staticwebapp create \
  --name codernextdoor-blog \
  --resource-group codernextdoor-rg \
  --source https://github.com/YOUR_USERNAME/codernextdoor-blog \
  --location eastus \
  --branch main \
  --app-location "/dist" \
  --login-with-github
```

## Step 3: Configure GitHub Secrets

Azure automatically creates a GitHub Actions workflow and adds the deployment token as a secret.

Verify the secret exists:
1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. You should see `AZURE_STATIC_WEB_APPS_API_TOKEN`

## Step 4: Verify GitHub Actions Workflow

The workflow at `.github/workflows/azure-static-web-apps.yml` should automatically:

1. Trigger on push to `main` or pull requests
2. Install dependencies
3. Run type checking and linting
4. Build the site
5. Deploy to Azure

Check the Actions tab in GitHub to see the deployment status.

## Step 5: Configure Custom Domain (Optional)

### Add Custom Domain in Azure

1. In Azure Portal, go to your Static Web App
2. Click **"Custom domains"**
3. Click **"+ Add"**
4. Choose **"Custom domain on other DNS"**
5. Enter your domain: `codernextdoor.rocks`
6. Azure will provide a CNAME or TXT record

### Update DNS Settings

Add the following records to your DNS provider:

**For apex domain (codernextdoor.rocks):**
```
Type: ALIAS or ANAME
Name: @
Value: [your-static-app].azurestaticapps.net
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: [your-static-app].azurestaticapps.net
```

**For validation:**
```
Type: TXT
Name: _dnsauth
Value: [validation-token-from-azure]
```

### Verify Domain

1. Wait for DNS propagation (can take up to 48 hours, usually faster)
2. In Azure Portal, click **"Validate"** next to your custom domain
3. Once validated, Azure will automatically provision an SSL certificate

## Step 6: Test Deployment

Visit your site:
- Azure URL: `https://[your-static-app].azurestaticapps.net`
- Custom domain: `https://codernextdoor.rocks` (if configured)

Test the following:
- ✅ Home page loads
- ✅ Blog posts are accessible
- ✅ Tags pages work
- ✅ About page displays
- ✅ AI Workflow page displays
- ✅ RSS feed: `/rss.xml`
- ✅ Sitemap: `/sitemap.xml`
- ✅ HTTPS works (automatic with Azure)

## Continuous Deployment

Now your blog has continuous deployment:

1. **Write a new post**:
   - Create new Markdown file in `content/posts/`
   - Add frontmatter with metadata

2. **Commit and push**:
   ```bash
   git add content/posts/new-post.md
   git commit -m "Add new post: Title"
   git push
   ```

3. **Automatic deployment**:
   - GitHub Actions triggers
   - Build runs
   - Site deploys to Azure
   - New post is live!

## Branch-Based Deployments

The workflow supports preview deployments:

- **Pull Request**: Creates a preview URL
- **Merge to main**: Deploys to production
- **PR closed**: Removes preview deployment

## Monitoring & Analytics

### Azure Monitor

In Azure Portal:
1. Go to your Static Web App
2. Click **"Metrics"**
3. View:
   - Request count
   - Data transferred
   - Response times

### Add Google Analytics (Optional)

Edit `src/generator/templates.ts` and add to the `<head>` section:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## Cost Estimates

**Azure Static Web Apps Free Tier includes:**
- 100 GB bandwidth per month
- Automatic SSL
- Custom domains
- Preview environments
- Authentication

**Standard Tier** ($9/month) adds:
- 100 GB bandwidth + $0.20/GB overage
- SLA guarantee
- Advanced features

For a personal blog, the **Free tier is sufficient**.

## Troubleshooting

### Build Fails

Check GitHub Actions logs:
1. Go to **Actions** tab
2. Click the failed workflow
3. Check build logs

Common issues:
- Missing dependencies: `npm ci` fails
- TypeScript errors: Check `npm run type-check`
- Lint errors: Check `npm run lint`

### Site Not Updating

1. Verify GitHub Actions completed successfully
2. Clear browser cache
3. Check Azure deployment logs in portal
4. Verify correct branch is configured

### Custom Domain Issues

1. Verify DNS records are correct
2. Wait for DNS propagation (use [whatsmydns.net](https://whatsmydns.net))
3. Check validation status in Azure Portal
4. Ensure CNAME points to Azure Static Web Apps URL

## Next Steps

- Set up monitoring and alerts
- Add Google Search Console
- Submit sitemap to search engines
- Configure redirects if needed
- Set up backup strategy

## Support Resources

- [Azure Static Web Apps Documentation](https://docs.microsoft.com/azure/static-web-apps/)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [Project GitHub Issues](https://github.com/YOUR_USERNAME/codernextdoor-blog/issues)

---

**You're all set! Your blog is now live on Azure with continuous deployment.** 🚀

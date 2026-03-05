# 🚀 Deploying ContextShield AI to Vercel

This guide walks you through deploying the ContextShield AI platform to Vercel in minutes.

## Prerequisites

- GitHub account with your code repository
- Vercel account (create at [vercel.com](https://vercel.com))
- Node.js 18+ installed locally

## Deployment Steps

### Option 1: Deploy from GitHub (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ContextShield AI"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/contextshield-ai.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Continue with GitHub"
   - Authorize Vercel to access your repositories
   - Select `contextshield-ai` repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (pre-filled)
   - **Output Directory**: `.next` (pre-filled)
   - **Install Command**: `npm install` (pre-filled)

4. **Environment Variables** (optional)
   - Add any custom environment variables in the "Environment Variables" section
   - Example: `NEXT_PUBLIC_APP_NAME=ContextShield AI`
   - Reference `.env.example` for available variables

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Your app will be live at `https://contextshield-ai.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy from Project Directory**
   ```bash
   cd contextshield-ai
   vercel
   ```

3. **Follow the Prompts**
   - Link to existing Vercel project or create new
   - Confirm settings
   - Deploy!

### Option 3: Deploy from Git Provider

1. **Enable CI/CD**
   - Push changes to `main` branch
   - Vercel automatically rebuilds on push
   - View deployments at `vercel.com/dashboard`

## Post-Deployment

### Verify Your Deployment

1. **Check Build Logs**
   - Visit your Vercel project dashboard
   - Click on "Deployments" tab
   - Review build logs for any warnings

2. **Test the Application**
   - Visit your live URL
   - Test all pages: `/`, `/dashboard`, `/modules`, etc.
   - Test auth pages: `/auth/login`, `/auth/signup`
   - Verify responsive design on mobile

3. **Monitor Performance**
   - View analytics in Vercel dashboard
   - Check "Web Vitals" for performance metrics
   - Review function duration and memory usage

### Custom Domain Setup

1. **Add Domain**
   - Go to project settings → Domains
   - Enter your custom domain (e.g., `contextshield.com`)
   - Follow DNS configuration instructions

2. **Configure DNS**
   - For DNS provider:
     - Add CNAME record pointing to Vercel
     - Or update nameservers to Vercel's
   - Propagation typically takes 24 hours

3. **Enable Auto-Renewal**
   - Vercel auto-renews SSL certificates
   - No additional configuration needed

## Production Checklist

- [x] Code pushed to Git repository
- [x] Environment variables configured
- [x] Build succeeds without errors
- [x] All pages load and render correctly
- [x] Responsive design works on mobile/tablet/desktop
- [x] No console errors or warnings
- [x] Performance metrics acceptable
- [x] Security headers configured
- [ ] Set up error monitoring (Sentry, LogRocket, etc.)
- [ ] Configure analytics (if needed)
- [ ] Set up error notifications

## Configuration Files

### `.vercelignore`
Specifies files to exclude from deployment (already configured)

### `vercel.json`
Vercel deployment configuration including:
- Build and dev commands
- Output directory
- Environment variables prefix

### `next.config.ts`
Next.js optimization settings:
- SWC minification enabled
- Security headers configured
- Image optimization for production
- Browser source maps disabled

## Environment Variables

Create a `.env.local` file (never commit to Git):

```bash
# Copy from .env.example
cp .env.example .env.local

# Edit with your values
nano .env.local
```

Available variables:
- `NEXT_PUBLIC_APP_NAME` - Application name shown in UI
- `NEXT_PUBLIC_APP_VERSION` - Version number
- Add more as needed in `vercel.json`

## Troubleshooting

### Build Fails

1. **Check build logs** in Vercel dashboard
2. **Common issues:**
   - Missing dependencies: `npm install`
   - TypeScript errors: `npm run build` locally
   - Node version mismatch: Check `package.json` engines field

### Slow Build

- **Solution**: Reduce bundle size
  - Lazy load components: `next/dynamic`
  - Optimize images
  - Review dependency sizes

### Environment Variables Not Loading

- **Ensure prefixed with `NEXT_PUBLIC_`** for client-side access
- **Redeploy** after adding variables
- **Check capitalization** in `vercel.json`

### Function Timeout

- Increase function timeout in `vercel.json`:
  ```json
  "functions": {
    "api/**": {
      "maxDuration": 60
    }
  }
  ```

## Monitoring & Analytics

### Enable Web Analytics
1. Go to project "Settings" → "Web Analytics"
2. Enable "Vercel Web Analytics"
3. View real-time analytics in dashboard

### Enable Speed Insights
1. Go to project "Settings" → "Speed Insights"
2. Enable "Speed Insights"
3. Monitor Core Web Vitals automatically

### Connect Error Monitoring
- **Option 1**: Sentry
  - Create Sentry project
  - Add environment variables with Sentry DSN
  - Install Sentry SDK

- **Option 2**: LogRocket
  - Similar setup with LogRocket DSN

## Rollback Deployments

If something breaks:
1. Go to Vercel dashboard → Deployments
2. Find the previous working deployment
3. Click "Promote to Production"
4. Instant rollback!

## Next Steps

After successful deployment:

1. **Set up CI/CD notifications**
   - Slack integration
   - Email notifications
   - GitHub status checks

2. **Configure API routes** (if needed)
   - Create `app/api/` routes
   - Deploy serverless functions

3. **Add database** (for backend)
   - PostgreSQL (Vercel Postgres)
   - MongoDB
   - Prisma ORM

4. **Set up authentication** (when ready)
   - NextAuth.js
   - Auth0
   - Clerk

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Community**: https://vercel.com/community
- **GitHub Issues**: Check project repository

---

**Your ContextShield AI is now production-ready! 🎉**

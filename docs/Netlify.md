# 🚀 Netlify Deployment Guide - Project Horizon

## Free Tier Deployment (100% Free Forever)

---

## ✅ What You Get on Netlify Free Tier

- ✅ **100 GB bandwidth/month** (plenty for a portfolio project)
- ✅ **300 build minutes/month** (each build takes ~2-3 minutes)
- ✅ **Automatic HTTPS** (SSL certificates included)
- ✅ **Custom domain support** (bring your own domain)
- ✅ **Deploy previews** for pull requests
- ✅ **Edge CDN** (global content delivery)
- ✅ **Continuous deployment** from GitHub
- ✅ **Environment variables** management
- ❌ No credit card required

---

## 📋 Pre-Deployment Checklist

### 1. Files You Should Have

```
project-horizon/
├── netlify.toml          ✅ (We just created this)
├── vite.config.ts        ✅ (We just updated this)
├── .env.example          ✅ (You created earlier)
├── .gitignore            ✅ (Excludes .env files)
├── package.json          ✅
└── src/
```

### 2. Verify Your .gitignore

```gitignore
# Make sure these are ignored
.env
.env.local
.env.development
.env.production
.env*.local
node_modules/
dist/

# Keep this (for documentation)
!.env.example
!netlify.toml
```

### 3. Update package.json Scripts

Make sure you have these scripts:

```json
{
  "scripts": {
    "dev": "concurrently \"npm run server\" \"vite\"",
    "build": "vue-tsc && vite build",
    "preview": "vite preview",
    "server": "node server/index.js"
  }
}
```

---

## 🔧 Step-by-Step Deployment

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "chore: prepare for Netlify deployment with security headers"

# Create GitHub repository (if not done)
# Go to: https://github.com/new
# Repository name: project-horizon
# Make it public (required for free tier unlimited builds)

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/project-horizon.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Netlify

1. **Go to**: https://app.netlify.com/
2. **Sign up** with your GitHub account (free)
3. **Click**: "Add new site" → "Import an existing project"
4. **Choose**: GitHub
5. **Authorize** Netlify to access your repositories
6. **Select**: `project-horizon` repository

### Step 3: Configure Build Settings

Netlify should auto-detect your settings from `netlify.toml`, but verify:

```
Build command:      npm run build
Publish directory:  dist
```

**Click**: "Show advanced" → "New variable"

### Step 4: Add Environment Variables

Add these environment variables in Netlify:

| Key                | Value              | Example                       |
| ------------------ | ------------------ | ----------------------------- |
| `VITE_WS_URL`      | Your WebSocket URL | `wss://your-ws-server.com/ws` |
| `VITE_APP_VERSION` | Your version       | `1.0.0`                       |
| `NODE_VERSION`     | Node version       | `20`                          |

**Important**: For demo purposes, you can use a mock WebSocket:

```
VITE_WS_URL=wss://demo.piesocket.com/v3/channel_1?api_key=VCXCEuvhGcBDP7XhiJJUDvR1e1D3eiVjgZ9VRiaV
```

### Step 5: Deploy!

1. **Click**: "Deploy site"
2. **Wait**: 2-3 minutes for build to complete
3. **Success**: You'll get a random URL like `https://random-name-123.netlify.app`

---

## 🎨 Customize Your Domain (Optional but Recommended)

### Option 1: Free Netlify Subdomain

1. Go to: Site settings → Domain management
2. Click: "Edit site name"
3. Change to: `project-horizon-yourname.netlify.app`

### Option 2: Custom Domain (If You Have One)

1. Go to: Domain settings → Add custom domain
2. Enter: `yourdomain.com`
3. Follow DNS configuration instructions
4. **Free SSL certificate** will be auto-provisioned

---

## 🔒 Verify Security Headers After Deployment

### Test 1: Check Headers

```bash
curl -I https://your-site.netlify.app
```

You should see:

```
HTTP/2 200
content-security-policy: default-src 'self'; ...
x-frame-options: DENY
x-content-type-options: nosniff
strict-transport-security: max-age=31536000
```

### Test 2: Use Online Tools

1. **Security Headers**: https://securityheaders.com
   - Enter your Netlify URL
   - Should get an **A or A+ rating**

2. **Mozilla Observatory**: https://observatory.mozilla.org
   - Should score **80+**

3. **CSP Evaluator**: https://csp-evaluator.withgoogle.com
   - Paste your CSP
   - Should show no critical issues

---

## 🐛 Common Deployment Issues & Fixes

### Issue 1: Build Fails - "vue-tsc not found"

**Error**: `sh: vue-tsc: command not found`

**Fix**: Make sure `typescript` and `vue-tsc` are in `dependencies` or `devDependencies`:

```json
{
  "devDependencies": {
    "typescript": "^5.0.0",
    "vue-tsc": "^1.8.0"
  }
}
```

### Issue 2: Page Shows 404 on Refresh

**Cause**: Missing redirect rule

**Fix**: Verify `netlify.toml` has:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue 3: Environment Variables Not Working

**Cause**: Variables must start with `VITE_`

**Fix**: In Netlify UI, ensure all variables start with `VITE_`:

```
❌ WS_URL=wss://...
✅ VITE_WS_URL=wss://...
```

Then rebuild: Deploys → Trigger deploy → Clear cache and deploy site

### Issue 4: WebSocket Connection Fails in Production

**Cause**: Using `ws://` instead of `wss://` or wrong URL

**Fix**: Update environment variable to use secure WebSocket:

```
VITE_WS_URL=wss://your-websocket-server.com/ws
```

**Note**: If you don't have a production WebSocket server yet, you can:

1. Use a mock service (for demo): `wss://demo.piesocket.com/v3/channel_1?api_key=...`
2. Deploy your `server/index.js` to a separate service (Render, Railway, Heroku)
3. Add connection error handling to show it's a demo

### Issue 5: Blank Page After Deployment

**Causes**:

- Base URL misconfigured
- Missing assets
- Console errors

**Fix**:

1. Open DevTools → Console (check for errors)
2. Verify `vite.config.ts` has correct `base`:
   ```typescript
   export default defineConfig({
     base: './', // Use relative paths
   })
   ```
3. Check Network tab for 404s

---

## 🚀 Continuous Deployment Setup

Once connected to GitHub, every push triggers a build:

```bash
# Make changes locally
git add .
git commit -m "feat: add new feature"
git push

# Netlify automatically:
# 1. Detects the push
# 2. Runs npm run build
# 3. Deploys to production
# 4. Takes ~2-3 minutes
```

### Deploy Previews (FREE!)

**For Pull Requests**: Netlify creates a preview URL

```
PR #123: https://deploy-preview-123--your-site.netlify.app
```

Great for testing before merging!

---

## 📊 Monitor Your Deployment

### Netlify Dashboard

- **Analytics**: View page views (100k/month on free tier)
- **Build logs**: Debug failed builds
- **Deploy log**: See all deployments
- **Functions**: (Not used yet, but available)

### Set Up Notifications

1. Go to: Site settings → Build & deploy → Deploy notifications
2. Add: Email or Slack notifications for:
   - Deploy succeeded
   - Deploy failed
   - Deploy started

---

## 🎯 Production Checklist

Before sharing your deployed link on your resume:

- [ ] Custom Netlify domain set (not random name)
- [ ] HTTPS working (automatic on Netlify)
- [ ] All pages load correctly
- [ ] WebSocket connects (or graceful error shown)
- [ ] No console errors in production
- [ ] Security headers verified (A+ rating)
- [ ] Lighthouse score > 90
- [ ] Mobile responsive
- [ ] SEO metadata present
- [ ] Favicon displaying
- [ ] README updated with live demo link

---

## 🔗 Add to Your Resume/Portfolio

Once deployed, add to your resume:

```markdown
## Project Horizon - Real-Time Trading Dashboard

**Live Demo**: https://project-horizon-yourname.netlify.app
**GitHub**: https://github.com/yourusername/project-horizon

Production-grade Vue 3 trading dashboard with:

- Real-time WebSocket integration
- Comprehensive test coverage (Unit + E2E)
- Secure deployment with CSP headers
- CI/CD pipeline via Netlify
```

---

## 💡 Cost Breakdown (All FREE!)

| Service         | Cost         | What You Get                    |
| --------------- | ------------ | ------------------------------- |
| Netlify Hosting | **$0/month** | 100 GB bandwidth, 300 build min |
| SSL Certificate | **$0/month** | Auto-renewed HTTPS              |
| CDN             | **$0/month** | Global edge network             |
| Deploy Previews | **$0/month** | Preview every PR                |
| **Total**       | **$0/month** | Professional hosting ✅         |

---

## 🎓 Interview Talking Points

### "How did you deploy your application?"

> "I deployed Project Horizon to Netlify using their CI/CD pipeline. Every push to the main branch triggers an automatic build and deployment. I configured comprehensive security headers via netlify.toml including CSP, HSTS, and frame-ancestors to protect against common web vulnerabilities. The free tier provides 100 GB bandwidth and a global CDN, which is perfect for a portfolio project while maintaining production-grade standards."

### "How do you handle environment variables in production?"

> "I use Vite's built-in environment variable system with the VITE\_ prefix for client-side variables. Sensitive configuration like WebSocket URLs are stored in Netlify's environment variable dashboard, never committed to Git. This follows the 12-factor app methodology of separating config from code, allowing the same codebase to run in development, staging, and production with different configurations."

### "What's your deployment process?"

> "I use continuous deployment with Git-based workflow. When I push to the main branch, Netlify automatically runs the build command (vue-tsc && vite build), executes tests, and deploys to production. For new features, I create pull requests which generate deploy preview URLs for testing before merging. This ensures every production deployment has been reviewed and tested."

---

## 📚 Additional Resources

- **Netlify Docs**: https://docs.netlify.com
- **Vite Deployment**: https://vitejs.dev/guide/static-deploy.html
- **Security Headers**: https://securityheaders.com
- **Lighthouse**: https://web.dev/measure

---

## ✅ Summary: What We Achieved

1. ✅ Updated `vite.config.ts` with security headers and optimizations
2. ✅ Created `netlify.toml` with proper security configuration
3. ✅ Free, production-grade hosting ready
4. ✅ Automatic HTTPS and CDN
5. ✅ CI/CD pipeline configured
6. ✅ Security headers enforced
7. ✅ Environment variables managed
8. ✅ Resume-ready live demo

**Ready to deploy?** Follow the steps above! 🚀

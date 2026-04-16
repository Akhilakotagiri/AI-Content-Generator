# 🚀 Deployment & GitHub Guide

Complete step-by-step guide to deploy Pear Media and push to GitHub.

---

## 📦 Part 1: GitHub Setup

### Step 1: Create GitHub Account

1. Go to https://github.com
2. Click "Sign up"
3. Use email: `namepearmedia@gmail.com`
4. Follow verification steps
5. Choose free plan

### Step 2: Create Repository

1. After login, go to https://github.com/new
2. **Repository name**: `pearmedia`
3. **Description**: "AI-powered text enhancement & image generation tool"
4. Choose **Public** (for portfolio)
5. ✅ Add README (optional - we have one)
6. ✅ Add .gitignore (Python or Node)
7. Click **"Create repository"**

### Step 3: Install Git

**Windows:**
```bash
# Download from https://git-scm.com/download/win
# Run installer and follow prompts
# Use default settings
```

**Verify installation:**
```bash
git --version
```

### Step 4: Configure Git

```bash
# Set your username
git config --global user.name "Your Name"

# Set your email
git config --global user.email "namepearmedia@gmail.com"

# Verify
git config --list
```

---

## 📂 Part 2: Prepare Repository

### Step 1: Create .gitignore

**In pearmedia folder, create `.gitignore`:**

```
# API Keys and Secrets
config.js
.env
.env.local
secrets/
keys/

# Node modules
node_modules/
package-lock.json

# IDEs
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
*.log
logs/

# Dist
dist/
build/

# OS files
Thumbs.db
.Thumbs.db

# Firebase (if used)
.firebase/

# Test coverage
coverage/
.nyc_output/

# Temporary files
temp/
tmp/
```

### Step 2: Create LICENSE

Create file `LICENSE`:

```
MIT License

Copyright (c) 2024 Pear Media

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

### Step 3: Update config.js for Public Use

Before pushing, update `config.js`:

```javascript
// ⚠️ SECURITY: NEVER commit real API keys!
// This is for DEMO MODE only

const API_CONFIG = {
    OPENAI: {
        API_KEY: 'DEMO_MODE_ENABLED', // Will be set via environment variables
        MODEL: 'gpt-3.5-turbo',
        ENDPOINT: 'https://api.openai.com/v1/chat/completions'
    },
    // ... other APIs
};

// DEMO MODE ENABLED - Set to false when using real APIs
const DEMO_MODE = true;
```

Or create `config.example.js` with dummy keys and add real `config.js` to `.gitignore`.

---

## 🔄 Part 3: Push to GitHub

### Step 1: Initialize Git Repository

```bash
# Navigate to project folder
cd c:\Users\USER\Desktop\pearmedia

# Initialize git
git init

# Add all files
git add .

# Check status
git status
```

### Step 2: Create Initial Commit

```bash
# Create commit
git commit -m "Initial commit: Pear Media application with text and image workflows"

# Check log
git log
```

### Step 3: Add Remote Repository

```bash
# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/pearmedia.git

# Verify
git remote -v
```

### Step 4: Push to GitHub

```bash
# Push to main branch
git branch -M main
git push -u origin main

# Or if auth fails, use token:
git push -u origin main
```

**If prompted for password:**
- Use GitHub Personal Access Token (better than password)
- Go to: https://github.com/settings/tokens
- Create new token with `repo` scope
- Use token as password

---

## 🌐 Part 4: Deploy to Hosting

### Option A: Netlify ⭐ (Easiest)

**Step 1: Deploy from GitHub**

1. Go to https://netlify.com
2. Click "Sign up"
3. Choose "Continue with GitHub"
4. Authorize Netlify
5. Click "New site from Git"
6. Select GitHub and choose `pearmedia` repo
7. Use defaults
8. Click "Deploy site"

**Step 2: Configure Environment Variables**

1. Go to Site settings → Environment
2. Add variables:
   ```
   OPENAI_API_KEY = your-key-here
   STABILITY_API_KEY = your-key-here
   ```
3. Redeploy

**Step 3: Get Live URL**

Your site is now live at: `https://YOUR-SITE-NAME.netlify.app`

---

### Option B: Vercel

**Step 1: Deploy**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts and connect GitHub
```

**Step 2: Live URL**

Site available at: `https://pearmedia.vercel.app`

---

### Option C: GitHub Pages (Free)

**Step 1: Enable GitHub Pages**

1. Go to GitHub repo → Settings → Pages
2. Source: `Deploy from branch`
3. Branch: `main` / `/ (root)`
4. Click "Save"

**Step 2: Live URL**

Site available at: `https://YOUR_USERNAME.github.io/pearmedia`

---

## 📝 Part 5: Making Updates

### Update Local Files

```bash
# Edit files in your editor

# Check changes
git status

# Stage changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

### Site Automatically Updates

- Netlify: Auto-deploys on push (within 1-2 minutes)
- Vercel: Auto-deploys on push
- GitHub Pages: Auto-deploys on push (within 3-5 minutes)

---

## 🔐 Part 6: Add Real API Keys (Safe Method)

### For Netlify/Vercel:

1. **Don't store keys in config.js**
2. **Use environment variables**
3. **Access via front-end:**

```javascript
// In script.js (auto-injected by platform)
const API_KEY = process.env.OPENAI_API_KEY;
```

4. **For front-end only apps, use Netlify Functions:**

```javascript
// netlify/functions/api-proxy.js
exports.handler = async (event) => {
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${process.env.API_KEY}`
    }
  });
  return { statusCode: 200, body: response };
};
```

### For GitHub Pages:

GitHub Pages is static-only. For API keys:
- Use DEMO_MODE for public repo
- Or deploy to Netlify/Vercel instead

---

## ✅ Deployment Checklist

- [ ] GitHub account created
- [ ] Repository created
- [ ] Git installed locally
- [ ] .gitignore created
- [ ] README.md updated with correct links
- [ ] config.js set to DEMO_MODE (or secrets hidden)
- [ ] All files added to git
- [ ] First commit pushed
- [ ] Hosting platform selected
- [ ] Site deployed
- [ ] Live URL working
- [ ] Both workflows tested on live site
- [ ] Custom domain added (optional)

---

## 🆘 Troubleshooting

### Git Issues

**"fatal: not a git repository"**
```bash
git init
git remote add origin https://github.com/USERNAME/pearmedia.git
```

**"Permission denied (publickey)"**
```bash
# Use HTTPS instead of SSH
git remote set-url origin https://github.com/USERNAME/pearmedia.git
```

**"Authentication failed"**
- Use Personal Access Token instead of password
- https://github.com/settings/tokens

### Deployment Issues

**"Site not updating"**
- Netlify: Check deploy logs (Site settings → Builds)
- Vercel: Check logs in Vercel dashboard
- Clear browser cache (Ctrl+Shift+Delete)

**"App appears blank"**
- Check browser console (F12) for errors
- Check deployment logs for build errors
- Verify file paths are correct

**"API calls failing"**
- Verify API keys in environment variables
- Check CORS settings
- Use browser console to debug

---

## 📊 Useful Deployment Resources

| Platform | Setup Time | Free Tier | Auto-Deploy |
|----------|-----------|-----------|----------|
| Netlify | 2 min | Yes (300 min/mo) | Yes |
| Vercel | 2 min | Yes | Yes |
| GitHub Pages | 1 min | Yes (public only) | Yes |
| Firebase | 5 min | Yes (limited) | Manual |

---

## 🎯 Final Steps

1. **Update README** with your live URL
2. **Create demo video** showing workflows
3. **Share live link** with stakeholders
4. **Monitor usage** of APIs
5. **Gather feedback** and iterate

---

## 📌 Quick Reference

```bash
# Initial setup (one time)
cd c:\Users\USER\Desktop\pearmedia
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/pearmedia.git
git push -u origin main

# Regular updates
git add .
git commit -m "Your message"
git push origin main

# Check status
git status
git log

# View remote
git remote -v
```

---

**Next**: Create execution demo video (see instructions below)

## 🎬 Creating Demo Video

**Software Options:**
- OBS Studio (free, professional)
- Loom (free, simple, cloud)
- ScreenFlow (Mac only)
- Camtasia (paid)

**What to Show:**
1. **Text Workflow** (2 min)
   - Enter prompt
   - Show analysis
   - Show enhanced prompt
   - Generate images
   - Show results

2. **Image Workflow** (2 min)
   - Upload image
   - Show analysis
   - Select style
   - Generate variations
   - Show results

3. **Conclusion** (30 sec)
   - Recap features
   - Show live link
   - GitHub link

**Upload To:**
- YouTube (unlisted)
- Google Drive (shared)
- Loom (auto-hosted)

---

**Congratulations!** Your project is now live! 🎉

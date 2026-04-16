# 🚀 Quick Start Guide (5 Minutes)

The absolute fastest way to get Pear Media running locally.

---

## ⭐ What You'll Have After 5 Minutes

✅ Working application running locally  
✅ Both workflows functional  
✅ Using demo data (no API keys needed to see it work)  

---

## 📋 Prerequisites (Already Done)

- ✅ All files created in `C:\Users\USER\Desktop\pearmedia\`
- ✅ HTML, CSS, JavaScript files ready
- ✅ DEMO_MODE = true (no API keys needed)

---

## 🏃 5-Minute Startup

### Step 1: Open Project (30 seconds)

**Windows:**
```bash
# Open PowerShell
# Navigate to folder
cd C:\Users\USER\Desktop\pearmedia

# List files to confirm
dir
```

You should see:
```
index.html
styles.css
script.js
config.js
README.md
...
```

### Step 2: Start Local Server (1 minute)

**Option A: Using Python (Easiest)**

```bash
python -m http.server 8000
```

You'll see:
```
Serving HTTP on 0.0.0.0 port 8000
```

**Option B: Using Node.js**

```bash
npx http-server
```

### Step 3: Open in Browser (30 seconds)

1. Open browser (Chrome, Firefox, Edge, Safari)
2. Go to: **http://localhost:8000**
3. 🎉 App loads!

### Step 4: Test Text Workflow (2 minutes)

1. **Text Enhancement tab** should be selected
2. Enter text: `"A cat sitting on a window sill watching birds"`
3. Click **"Analyze & Enhance Text"** button
4. Wait 2 seconds...
5. See results:
   - Tone, Intent, Objects
   - Enhanced prompt (optimized for images)
6. Click **"Approve & Generate Images"**
7. Wait 2 seconds...
8. See 3 generated images! 🖼️

### Step 5: Test Image Workflow (2 minutes)

1. Click **"Image Generation"** tab
2. Enter URL: `https://picsum.photos/400/400?random=1`
3. Click **"Analyze Image"**
4. Wait 2 seconds...
5. See results:
   - Objects, Theme, Style, Colors
   - Image preview
6. Click **"Realistic"** style button
7. Click **"Generate Variations"**
8. Wait 2 seconds...
9. See 4 image variations! 🎨

---

## 🎉 Success!

Both workflows working! Both showing:
- Analysis results
- Generated images
- Beautiful UI

---

## ⚙️ Stop Server

When done testing:

```bash
# Press Ctrl+C in PowerShell to stop
Ctrl+C
```

---

## 📝 What's Happening?

**DEMO_MODE = true** means:

✅ No real API calls  
✅ No API keys needed  
✅ Shows realistic results  
✅ Perfect for testing  
✅ Perfect for demo video  

---

## 🔑 Next Steps

### To Use Real APIs:

1. **Get API Keys** (see [API_SETUP.md](API_SETUP.md))
   - OpenAI: https://platform.openai.com
   - Stability AI: https://platform.stability.ai
   
2. **Update config.js**
   ```javascript
   OPENAI: {
       API_KEY: 'sk-YOUR_REAL_KEY_HERE',
       // ...
   }
   ```

3. **Enable Production Mode**
   ```javascript
   const DEMO_MODE = false;
   ```

4. **Restart server and test**

### To Deploy Online:

1. See [DEPLOYMENT.md](DEPLOYMENT.md)
2. Takes 5 minutes on Netlify/Vercel

### To Create Demo Video:

1. See [DEMO.md](DEMO.md)
2. Record both workflows
3. Upload to YouTube/Loom

---

## 🆘 Troubleshooting

### App doesn't load

**Problem**: `http://localhost:8000` shows error

**Solution**:
```bash
# Make sure server is running in correct folder
cd C:\Users\USER\Desktop\pearmedia

# Restart server
python -m http.server 8000
```

### Buttons don't work

**Problem**: Clicking buttons does nothing

**Solution**:
1. Press F12 to open Console
2. Look for red error messages
3. Refresh page (Ctrl+R)
4. Try again

### Images don't show

**Problem**: No images appear

**Solution**:
- Images use demo URLs (should work)
- Check Console (F12) for errors
- Make sure DEMO_MODE = true
- Try refreshing page

### Port 8000 already in use

**Problem**: `Address already in use` error

**Solution**:
```bash
# Use different port
python -m http.server 8080

# Then go to http://localhost:8080
```

---

## 💡 Pro Tips

**Tip 1: Check Console**
- Press F12 to open Developer Tools
- Click Console tab
- Shows any errors or logs
- Super helpful for debugging

**Tip 2: Take Screenshots**
- Screenshot the workflows
- Use for GitHub repo
- Add to documentation

**Tip 3: Test on Mobile**
- Open on smartphone
- Visit: `http://YOUR_COMPUTER_IP:8000`
- Find YOUR_COMPUTER_IP with: `ipconfig` in PowerShell
- App should be responsive!

**Tip 4: Keep Organized**
- Don't move files around
- Keep folder structure clean
- Makes deployment easier

---

## 📊 Quick Reference

| Task | Command | Time |
|------|---------|------|
| Start | `python -m http.server 8000` | 5 sec |
| Open | Visit `localhost:8000` | 5 sec |
| Test | Run both workflows | 4 min |
| Stop | Press Ctrl+C | 5 sec |
| Deploy | Push to GitHub + Netlify | 5 min |

---

## ✅ Checklist

- [ ] Folder at `C:\Users\USER\Desktop\pearmedia\`
- [ ] All 8 files created (HTML, CSS, JS, etc.)
- [ ] Server started with `python -m http.server 8000`
- [ ] Browser opened to `localhost:8000`
- [ ] Text workflow tested
- [ ] Image workflow tested
- [ ] No console errors
- [ ] Ready to move to deployment!

---

## 🎯 You're Done!

The app is working. Now:

1. **Want to deploy?** → Read [DEPLOYMENT.md](DEPLOYMENT.md)
2. **Need real APIs?** → Read [API_SETUP.md](API_SETUP.md)
3. **Making demo video?** → Read [DEMO.md](DEMO.md)
4. **Full details?** → Read [README.md](README.md)

---

**Next Goal**: Get remote server running and push to GitHub! 🚀

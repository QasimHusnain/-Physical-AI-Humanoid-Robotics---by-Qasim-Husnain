# 🚀 Deployment Guide

## Deploy to Vercel (Frontend) - 5 Minutes

### Step 1: Prepare for Deployment
```bash
# Make sure your code is committed
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository: `hakathon-I/ai-startup-book`
5. Configure:
   - **Framework Preset**: Docusaurus
   - **Root Directory**: `./` (keep default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
6. Click "Deploy"

### Step 3: Get Your Live URL
- Vercel will give you a URL like: `https://your-project.vercel.app`
- Update this in your README.md

---

## Deploy Backend (Optional for Hackathon)

### Option 1: Keep Backend Local (RECOMMENDED for hackathon)
- In your demo, run backend locally
- Show judges it works on localhost
- This is faster and avoids deployment issues

### Option 2: Deploy to Railway (if you have time)
1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repo → Choose `api` folder
5. Add environment variables:
   - `GEMINI_API_KEY`
   - `QDRANT_URL`
   - `QDRANT_API_KEY`
6. Deploy

---

## Update Frontend to Use Deployed Backend

If you deployed backend, update `src/components/ChatBot/index.tsx`:

```typescript
const API_URL = 'https://your-backend.railway.app'; // Change this
```

---

## Quick Checklist

- [ ] Frontend deployed to Vercel
- [ ] Live URL added to README.md
- [ ] All environment variables set
- [ ] Test live site
- [ ] Chatbot works (even if backend is local for demo)
- [ ] Progress tracker saves data
- [ ] Mobile responsive check

---

## Common Issues

**Build fails on Vercel?**
- Make sure `package.json` has correct build script
- Check Node version (should be 18+)

**Chatbot not working?**
- Check CORS settings in FastAPI
- Verify API endpoint URL
- Make sure backend is running (locally or deployed)

**Progress not saving?**
- Check localStorage is enabled
- Clear browser cache and test

---

## For Demo Video

**Show:**
1. Live URL (Vercel deployment)
2. Sign up flow
3. Browse chapters
4. Ask chatbot a question
5. Check progress tracker
6. Show auto-completion notification (scroll through a chapter)

**Keep backend local** for the demo to avoid complications!

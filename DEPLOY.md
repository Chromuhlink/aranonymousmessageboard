# Quick Deploy Guide

## Current Setup (No Firebase Required!)

Your project is ready to deploy and test immediately. No Firebase setup needed for this test version.

## What's Included

- **index.html** - AR experience (uses HIRO marker - easy to test)
- **test.html** - Desktop 3D preview (no AR marker needed)
- Static demo messages included
- No database required

## Test Locally First

```bash
npm run dev-node
```

Then open:
- Desktop test: http://localhost:8000/test.html
- AR test: http://localhost:8000/ (on mobile with HIRO marker)

### Get HIRO Marker
Download and print: https://raw.githubusercontent.com/AR-js-org/AR.js/master/data/images/hiro.png

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Or deploy to production
vercel --prod
```

### Option 2: Vercel Dashboard

1. Go to https://vercel.com
2. Click "New Project"
3. Import your git repository
4. Click "Deploy" (default settings work!)

### Option 3: GitHub Integration

1. Push to GitHub:
   ```bash
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   ```

2. Connect to Vercel:
   - Go to https://vercel.com
   - Click "New Project"
   - Import from GitHub
   - Auto-deploys on every push!

## After Deployment

Your app will be live at: `https://your-project-name.vercel.app`

Test URLs:
- Main AR: `https://your-project-name.vercel.app/`
- Desktop test: `https://your-project-name.vercel.app/test.html`

## Add Firebase Later (Optional)

If you want real-time messages later:
1. See FIREBASE-SETUP.md
2. Use index-firebase.html and test-firebase.html
3. Those files have full Firebase integration

## Troubleshooting

**Camera not working?**
- Make sure you're using HTTPS (Vercel provides this automatically)
- Allow camera permissions when prompted

**Marker not detected?**
- Use good lighting
- Print marker clearly (at least 5x5cm)
- Keep phone 20-50cm from marker

**Desktop test controls:**
- WASD to move
- Mouse to look around

# Deployment Checklist 📋

Use this checklist to ensure your project is ready for deployment.

## Pre-Deployment

### Firebase Setup
- [ ] Created Firebase project
- [ ] Enabled Firestore Database
- [ ] Set database to test mode (development) or configured security rules (production)
- [ ] Copied Firebase configuration
- [ ] Updated `config.js` with Firebase credentials
- [ ] Tested Firebase connection locally

### 3D Model
- [ ] Created or downloaded 3D model
- [ ] Model is in `.glb` format
- [ ] Model file size is < 5MB
- [ ] Model is named `sculpture.glb`
- [ ] Model is placed in `models/` folder
- [ ] Tested model loads locally

### AR Marker
- [ ] Created custom AR marker
- [ ] Downloaded `.patt` file
- [ ] Saved as `assets/custom-marker.patt`
- [ ] Printed marker image (5-10cm size)
- [ ] Tested marker detection locally

### Code Configuration
- [ ] Reviewed all file paths are correct
- [ ] Checked for any hardcoded values that need updating
- [ ] Verified text layout preference is set
- [ ] Tested all features locally (desktop test page)
- [ ] Checked console for errors

## Local Testing

### Desktop Test (test.html)
- [ ] Opens without errors
- [ ] Can see 3D model or placeholder box
- [ ] Can add messages
- [ ] Messages appear in scene
- [ ] Can toggle message visibility
- [ ] Layout selector works
- [ ] Firebase connection successful
- [ ] No console errors

### Mobile Test (index.html)
- [ ] Camera permissions granted
- [ ] Marker detected successfully
- [ ] 3D model appears when marker found
- [ ] Messages display correctly
- [ ] Can add new messages
- [ ] Messages sync in real-time
- [ ] UI controls work on mobile
- [ ] Tested on both iOS and Android (if possible)

## Deployment Setup

### Vercel Account
- [ ] Created Vercel account
- [ ] Installed Vercel CLI (if using CLI method)
- [ ] Logged into Vercel CLI

### Git Repository (if using Git deployment)
- [ ] Initialized Git repository
- [ ] Added all files
- [ ] Committed changes
- [ ] Pushed to GitHub/GitLab/Bitbucket
- [ ] Repository is public or connected to Vercel

### Project Files
- [ ] All required files present:
  - [ ] index.html
  - [ ] test.html
  - [ ] styles.css
  - [ ] config.js (with credentials)
  - [ ] firebase-init.js
  - [ ] ar-scene.js
  - [ ] test-scene.js
  - [ ] ui-controls.js
  - [ ] vercel.json
  - [ ] package.json
  - [ ] README.md
  - [ ] models/sculpture.glb
  - [ ] assets/custom-marker.patt

## Deployment Process

### Deploy to Vercel
- [ ] Chosen deployment method (CLI, Git, or drag-and-drop)
- [ ] Executed deployment command/process
- [ ] Deployment completed successfully
- [ ] Received deployment URL
- [ ] Visited deployment URL
- [ ] No build errors

## Post-Deployment Testing

### Desktop Testing
- [ ] Visited test.html on deployed URL
- [ ] All features work as expected
- [ ] No console errors
- [ ] Firebase connection works

### Mobile Testing
- [ ] Visited index.html on mobile device
- [ ] Camera permissions work
- [ ] Marker detection works
- [ ] Model appears correctly
- [ ] Messages display and sync
- [ ] Can add new messages
- [ ] UI is responsive
- [ ] Tested in different lighting conditions

### Cross-Device Testing
- [ ] Tested on iOS Safari
- [ ] Tested on Android Chrome
- [ ] Tested on different phone models
- [ ] Tested with different users simultaneously
- [ ] Verified real-time sync works across devices

## Production Optimization

### Security
- [ ] Updated Firestore security rules for production
- [ ] Removed any console.log statements containing sensitive data
- [ ] Verified API keys are properly secured
- [ ] Set up environment variables (optional but recommended)

### Performance
- [ ] Checked page load time
- [ ] Verified model loads quickly
- [ ] Tested with multiple messages (8+)
- [ ] No performance issues on low-end devices

### SEO & Metadata (Optional)
- [ ] Added meta description
- [ ] Added Open Graph tags
- [ ] Added favicon
- [ ] Added app icons

## Documentation

### User Documentation
- [ ] Created user guide for end-users
- [ ] Documented how to use the AR experience
- [ ] Provided troubleshooting tips
- [ ] Shared marker image with users

### Technical Documentation
- [ ] README is complete and accurate
- [ ] Code is commented
- [ ] Setup instructions are clear
- [ ] Contact information provided

## Launch

### Announcement
- [ ] Prepared announcement message
- [ ] Shared deployment URL
- [ ] Distributed marker images
- [ ] Provided setup instructions

### Monitoring
- [ ] Monitoring Firebase usage
- [ ] Checking for errors in Vercel logs
- [ ] Collecting user feedback
- [ ] Ready to make updates if needed

## Post-Launch

### Maintenance
- [ ] Set up regular Firebase data cleanup (if needed)
- [ ] Monitor costs (Firebase and Vercel)
- [ ] Plan for updates and improvements
- [ ] Respond to user issues

---

## Quick Deploy Commands

```bash
# CLI Deployment
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs [deployment-url]
```

## Common Issues & Solutions

**Issue: Model not appearing**
- Solution: Check file path and size, ensure < 5MB

**Issue: Marker not detecting**
- Solution: Improve lighting, check marker print quality

**Issue: Firebase errors**
- Solution: Verify config.js credentials are correct

**Issue: Camera not working**
- Solution: Ensure HTTPS deployment, check permissions

---

## Deployment Success Criteria

Your deployment is successful when:

✅ You can access both index.html and test.html via deployed URL  
✅ The AR experience works on mobile devices  
✅ Messages sync in real-time across devices  
✅ No console errors appear  
✅ Performance is acceptable on target devices  
✅ Marker detection is reliable  

---

**Last Updated:** October 2025

Print this checklist and mark items as you complete them!

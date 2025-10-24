# Quick Reference Guide 🚀

## Essential Commands

### Local Development
```bash
# Start local server (Python)
python -m http.server 8000

# Start local server (Node.js)
npx http-server -p 8000 -c-1

# Access on mobile (same network)
http://[your-computer-ip]:8000
```

### Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (preview)
vercel

# Deploy (production)
vercel --prod

# View deployments
vercel ls
```

## File Quick Reference

### Main Files
| File | Purpose | When to Edit |
|------|---------|-------------|
| `index.html` | AR experience | Rarely (structure changes) |
| `test.html` | Desktop preview | Rarely (testing features) |
| `config.js` | Firebase setup | **First setup only** |
| `ar-scene.js` | AR logic | Customize layouts/behavior |
| `styles.css` | All styling | Change colors/appearance |
| `ui-controls.js` | Button actions | Add UI features |

### Configuration Files
| File | Purpose | When to Edit |
|------|---------|-------------|
| `vercel.json` | Vercel config | Rarely (advanced config) |
| `package.json` | Project info | Update metadata |
| `.gitignore` | Git exclusions | Add files to ignore |

## Code Snippets

### Change Text Layout
```javascript
// In ar-scene.js or test-scene.js
textLayout: 'circular', // Options: 'circular', 'spiral', 'rising', 'surface'
```

### Adjust Message Limit
```javascript
// In firebase-init.js - subscribeToMessages()
.limit(8)  // Change to 12, 20, etc.
```

### Change Colors
```css
/* In styles.css */
.floating-btn {
    background: linear-gradient(135deg, #your-color 0%, #your-color-2 100%);
}
```

### Add New Text Entity Property
```javascript
// In ar-scene.js - createTextEntity()
textEntity.setAttribute('color', '#FF0000');
textEntity.setAttribute('width', '2.0');
textEntity.setAttribute('font', 'roboto');
```

## URL Patterns

### Local URLs
```
Desktop Test: http://localhost:8000/test.html
AR Experience: http://localhost:8000/index.html
Mobile Access: http://[YOUR-IP]:8000/index.html
```

### Deployed URLs
```
Production: https://your-project.vercel.app
Test Page: https://your-project.vercel.app/test.html
AR Page: https://your-project.vercel.app/index.html
```

## Firebase Quick Reference

### Get Config
1. Go to Firebase Console
2. Project Settings → General
3. Scroll to "Your apps"
4. Copy config object

### Database Structure
```
messages (collection)
  ├─ [auto-id]
  │   ├─ text: string
  │   ├─ timestamp: Timestamp
  │   └─ createdAt: string
  └─ [auto-id]
      └─ ...
```

### Security Rules Template
```javascript
// Development
match /{document=**} {
  allow read, write: if true;
}

// Production
match /messages/{message} {
  allow read: if true;
  allow create: if request.resource.data.text.size() <= 100;
}
```

## Common Tasks

### Update Firebase Config
1. Open `config.js`
2. Replace values in `firebaseConfig` object
3. Save file
4. Redeploy if already deployed

### Change 3D Model
1. Get new `.glb` file (< 5MB)
2. Replace `models/sculpture.glb`
3. Clear browser cache
4. Reload page

### Update AR Marker
1. Generate new marker at [AR.js Marker Training](https://ar-js-org.github.io/AR.js/three.js/marker-training/)
2. Download `.patt` file
3. Replace `assets/custom-marker.patt`
4. Print new marker image
5. Redeploy

### Add New Feature
1. Plan feature requirements
2. Edit appropriate JS file:
   - UI: `ui-controls.js`
   - Scene: `ar-scene.js`
   - Database: `firebase-init.js`
3. Test locally
4. Deploy

## Troubleshooting Quick Fixes

### Model Not Loading
```bash
# Check file exists
ls -lh models/sculpture.glb

# Verify size (should be < 5MB)
du -h models/sculpture.glb
```

### Firebase Not Connecting
1. Check `config.js` values
2. Verify internet connection
3. Check Firebase Console for errors
4. Review browser console

### Marker Not Detecting
- ✅ Good lighting
- ✅ High-contrast marker
- ✅ Marker is flat and visible
- ✅ Distance: 20-50cm from camera

### Cache Issues
```javascript
// Hard reload
// Windows: Ctrl + Shift + R
// Mac: Cmd + Shift + R
// Mobile: Clear browser cache in settings
```

## Testing Checklist

### Before Deploying
- [ ] Test on `test.html` (desktop)
- [ ] Verify Firebase connection
- [ ] Check console for errors
- [ ] Test all UI buttons
- [ ] Verify messages appear

### After Deploying
- [ ] Test on real mobile device
- [ ] Print and test marker
- [ ] Add messages from multiple devices
- [ ] Verify real-time sync
- [ ] Check performance

## Browser DevTools

### Open Console
```
Chrome Desktop: F12 or Cmd+Option+I
Chrome Mobile: chrome://inspect
Safari Desktop: Option+Cmd+C
Safari Mobile: Connect to Mac → Develop menu
```

### Common Console Commands
```javascript
// Check AR scene status
console.log(ARScene);

// Check Firebase connection
console.log(db);

// View current messages
console.log(ARScene.currentMessages);

// Check marker visibility
console.log(document.getElementById('main-marker').object3D.visible);
```

## Performance Tips

### Quick Wins
- Limit messages to 8-12
- Optimize model to < 5MB
- Use compressed textures
- Remove unnecessary console.log statements

### Advanced
```javascript
// Enable A-Frame stats
<a-scene stats>

// Monitor Firebase usage
Firebase Console → Usage tab

// Check Vercel performance
Vercel Dashboard → Analytics
```

## Support Resources

### Documentation
- [A-Frame Docs](https://aframe.io/docs/)
- [AR.js Docs](https://ar-js-org.github.io/AR.js-Docs/)
- [Firebase Docs](https://firebase.google.com/docs/web)
- [Vercel Docs](https://vercel.com/docs)

### Tools
- [glTF Viewer](https://gltf-viewer.donmccurdy.com/)
- [Marker Generator](https://ar-js-org.github.io/AR.js/three.js/marker-training/)
- [Firebase Console](https://console.firebase.google.com/)

### Community
- [A-Frame Slack](https://aframe.io/slack-invite/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/aframe)
- [GitHub Issues](https://github.com/AR-js-org/AR.js/issues)

---

## Emergency Procedures

### If Site Goes Down
1. Check Vercel status
2. Review Vercel logs: `vercel logs`
3. Check Firebase quota limits
4. Rollback to previous deployment if needed

### If Firebase Quota Exceeded
1. Check Firebase Console → Usage
2. Upgrade plan or wait for reset
3. Optimize queries to reduce reads

### If Performance Issues
1. Check message count (keep < 12)
2. Verify model size (< 5MB)
3. Clear old messages from Firebase
4. Check for memory leaks in console

---

**Print this page and keep it nearby while developing!**

Last Updated: October 2025

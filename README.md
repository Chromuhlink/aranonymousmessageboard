# AR Text Billboard 🎨

An interactive augmented reality text billboard experience with dynamic messages in AR. Built with A-Frame, AR.js, and Firebase.

## 🌟 Features

- **Marker-Based AR**: Point your phone at a custom marker to see the 3D sculpture appear
- **Interactive Messages**: Add and view messages that float around the sculpture in real-time
- **Multiple Text Layouts**: Choose from circular, spiral, rising, or surface-attached text arrangements
- **Real-time Updates**: Messages sync across all users via Firebase
- **Mobile Optimized**: Works on both iOS Safari and Android Chrome
- **Desktop Preview**: Test the experience on desktop without AR

## 📁 Project Structure

```
ar_text_billboard/
├── index.html              # Main AR experience page
├── test.html               # Desktop preview/test page
├── styles.css              # All styling
├── config.js               # Firebase configuration
├── firebase-init.js        # Firebase initialization and operations
├── ar-scene.js            # AR scene management
├── test-scene.js          # Test scene management (desktop)
├── ui-controls.js         # UI interactions and controls
├── vercel.json            # Vercel deployment config
├── package.json           # Project metadata
├── assets/
│   └── custom-marker.patt # AR marker pattern file
└── models/
    └── sculpture.glb      # 3D model file
```

## 🚀 Quick Start

### 1. Clone or Download the Project

```bash
git clone <your-repo-url>
cd ar_text_billboard
```

### 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database:
   - Go to Firestore Database
   - Click "Create Database"
   - Start in **test mode** (for development)
4. Get your Firebase config:
   - Go to Project Settings → General
   - Scroll to "Your apps" → Web app
   - Copy the configuration
5. Update `config.js` with your Firebase credentials:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 3. Add Your 3D Model

1. Create or download a 3D model (`.glb` format)
2. Optimize it for web (keep under 5MB)
3. Place it in the `models/` folder as `sculpture.glb`

**Model Creation Tools:**
- [Blender](https://www.blender.org/) (Free, professional)
- [Tinkercad](https://www.tinkercad.com/) (Free, beginner-friendly)
- [Sketchfab](https://sketchfab.com/) (Download free models)

### 4. Create AR Marker

1. Go to [AR.js Marker Training](https://ar-js-org.github.io/AR.js/three.js/marker-training/)
2. Upload your custom logo/image
3. Download the `.patt` file
4. Save it as `assets/custom-marker.patt`
5. Download and print the marker image

### 5. Test Locally

**Option A: Using Python**
```bash
python -m http.server 8000
```

**Option B: Using Node.js**
```bash
npx http-server -p 8000 -c-1
```

Then open:
- **Desktop Test**: `http://localhost:8000/test.html`
- **AR Experience**: `http://localhost:8000/index.html` (on mobile)

## 📱 Deploying to Vercel

### Method 1: Via Vercel CLI (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd ar_text_billboard
vercel
```

4. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N**
   - Project name? (press enter for default)
   - Directory? `./` (press enter)

5. **Deploy to Production**
```bash
vercel --prod
```

Your site will be live at `https://your-project-name.vercel.app`

### Method 2: Via Vercel Dashboard

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your Git repository (GitHub, GitLab, or Bitbucket)
4. Configure:
   - **Framework Preset**: Other
   - **Build Command**: (leave empty)
   - **Output Directory**: `./`
5. Click "Deploy"

### Method 3: Deploy Without Git

1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to project: `cd ar_text_billboard`
3. Run: `vercel`
4. Your project will be deployed directly

## 🎮 Usage

### On Mobile (AR Experience)

1. Open the deployed URL on your mobile device
2. Print your custom AR marker
3. Point your phone camera at the marker
4. The 3D sculpture will appear with floating messages
5. Click the pencil icon (✏️) to add your own message

### On Desktop (Test Mode)

1. Open `test.html` in your browser
2. Use **WASD** keys to move
3. Use **mouse** to look around
4. Test all features without AR markers

## 🎨 Customization

### Change Text Layout

In `ar-scene.js` or `test-scene.js`, modify the `textLayout` property:

```javascript
textLayout: 'circular', // Options: 'circular', 'spiral', 'rising', 'surface'
```

Or use the dropdown in `test.html` to switch layouts dynamically.

### Adjust Text Positioning

Modify the layout functions in `ar-scene.js`:

```javascript
renderCircularLayout() {
    const radius = 1.5;  // Change distance from sculpture
    const angleStep = (2 * Math.PI) / Math.max(this.currentMessages.length, 1);
    // ...
}
```

### Style Customization

Edit `styles.css` to change:
- Colors and gradients
- Button styles
- Message form appearance
- Notification styles

### Change Model Scale/Position

In `index.html` or `test.html`, adjust the sculpture entity:

```html
<a-entity
    id="sculpture"
    gltf-model="url(models/sculpture.glb)"
    scale="2 2 2"          <!-- Adjust size -->
    position="0 0.5 0"     <!-- Adjust position -->
    rotation="0 45 0">     <!-- Adjust rotation -->
</a-entity>
```

## 🔧 Troubleshooting

### Model Not Loading

1. Check file size (should be < 5MB)
2. Ensure file is named `sculpture.glb`
3. Verify the file is in the `models/` folder
4. Check browser console for errors

### Firebase Not Connecting

1. Verify Firebase config in `config.js`
2. Check Firestore security rules
3. Make sure Firestore is enabled in Firebase Console
4. Check browser console for errors

### AR Marker Not Detecting

1. Ensure good lighting
2. Print marker clearly (avoid pixelation)
3. Keep marker flat and fully visible
4. Use a high-contrast marker image
5. Try different distances (20-50cm works best)

### Messages Not Showing

1. Check if messages are visible (toggle button)
2. Verify Firebase is connected
3. Check browser console for errors
4. Ensure `text-container` element exists

## 📊 Browser Support

| Browser | AR Mode | Desktop Test |
|---------|---------|--------------|
| Chrome (Android) | ✅ Full Support | ✅ |
| Safari (iOS) | ⚠️ Limited* | ✅ |
| Firefox (Mobile) | ⚠️ Limited | ✅ |
| Chrome (Desktop) | ❌ | ✅ |
| Safari (Desktop) | ❌ | ✅ |

*iOS Safari has limited WebXR support. Consider using 8th Wall for full iOS support.

## 🔐 Security

For production deployment:

1. **Secure Firebase:**
   ```javascript
   // Update Firestore Security Rules
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /messages/{message} {
         allow read: if true;
         allow write: if request.resource.data.text is string
                      && request.resource.data.text.size() <= 100;
       }
     }
   }
   ```

2. **Environment Variables:**
   - Don't commit `config.js` with real credentials
   - Use Vercel Environment Variables for sensitive data

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Message reactions/likes
- [ ] Multiple sculpture models
- [ ] Sound effects
- [ ] Animations
- [ ] Admin panel
- [ ] Message moderation
- [ ] Analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section
2. Review browser console for errors
3. Verify all files are properly uploaded
4. Ensure Firebase is correctly configured

## 🔗 Useful Links

- [A-Frame Documentation](https://aframe.io/docs/)
- [AR.js Documentation](https://ar-js-org.github.io/AR.js-Docs/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [WebXR Device API](https://immersive-web.github.io/webxr/)

---

Built with ❤️ using A-Frame, AR.js, and Firebase

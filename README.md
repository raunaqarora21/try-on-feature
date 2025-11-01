# 🕶️ Virtual Eyeglass Try-On - AR POC

A cross-platform augmented reality application for trying on virtual eyeglasses in real-time using your device camera.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [File Structure](#file-structure)
- [Running the App](#running-the-app)
- [Testing](#testing)
- [How It Works](#how-it-works)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)

---

## ✨ Features

- ✅ Real-time face detection using MediaPipe Face Mesh (468 landmarks)
- ✅ 5 distinct eyeglass styles (Wayfarer, Round, Aviator, Cat Eye, Sport)
- ✅ Smooth 3D rendering with Three.js
- ✅ Works on web browsers (desktop + mobile)
- ✅ Responsive design - adapts to any screen size
- ✅ Easy switching between glasses styles
- ✅ Realistic lighting and materials
- ✅ Head tracking - glasses follow face movement

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework |
| **Vite** | Fast build tool & dev server |
| **Three.js** | 3D graphics rendering |
| **MediaPipe Face Mesh** | Face detection & tracking |
| **WebGL** | Hardware-accelerated graphics |

---

## 📦 Prerequisites

### Required Software
1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **Modern Web Browser**
   - Chrome/Edge (recommended)
   - Safari (iOS/macOS)
   - Firefox (limited support)

### Required Hardware
- **MacBook** (for development)
- **Android Phone** with Chrome browser (for testing)
- **Webcam** (for desktop testing)
- **Good lighting** (AR works best with proper lighting)

### Network Requirements
- Both MacBook and Android must be on **same WiFi network**
- No VPN (can interfere with local connections)

---

## 📥 Installation Guide

### Step 1: Create Project Directory
```bash
# Open Terminal on MacBook
mkdir eyeglass-ar-trypon
cd eyeglass-ar-trypon
```

### Step 2: Initialize Project
```bash
# Initialize npm
npm init -y
```

### Step 3: Install Dependencies
```bash
# Core dependencies
npm install react react-dom three @mediapipe/face_mesh @mediapipe/camera_utils

# Development dependencies
npm install --save-dev vite @vitejs/plugin-react
```

### Step 4: Create File Structure
```bash
# Create directories
mkdir -p src/components src/utils public

# Create empty files (you'll paste code into these)
touch index.html vite.config.js
touch src/main.jsx src/App.jsx src/App.css
touch src/components/ARCamera.jsx
touch src/components/GlassesSelector.jsx
touch src/components/LoadingScreen.jsx
touch src/utils/GlassesModels.js
touch src/utils/faceTracking.js
```

### Step 5: Copy Code Files
Now copy the code from the artifacts I provided into each file:

1. **index.html** → Root directory
2. **vite.config.js** → Root directory
3. **src/main.jsx** → Entry point
4. **src/App.jsx** → Main component
5. **src/App.css** → Styles
6. **src/components/ARCamera.jsx** → AR camera logic
7. **src/components/GlassesSelector.jsx** → UI for selecting glasses
8. **src/components/LoadingScreen.jsx** → Loading screen
9. **src/utils/faceTracking.js** → MediaPipe face detection
10. **src/utils/GlassesModels.js** → 3D glasses models

### Step 6: Update package.json
Add these scripts to your `package.json`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "host": "vite --host"
}
```

---

## 📂 File Structure

```
eyeglass-ar-trypon/
├── package.json              # Project dependencies & scripts
├── package-lock.json         # Lock file (auto-generated)
├── vite.config.js           # Vite configuration
├── index.html               # HTML entry point
├── node_modules/            # Dependencies (auto-generated)
├── public/                  # Static assets (empty for now)
└── src/
    ├── main.jsx             # React entry point
    ├── App.jsx              # Main app component
    ├── App.css              # Global styles
    ├── components/
    │   ├── ARCamera.jsx         # Camera & AR rendering
    │   ├── GlassesSelector.jsx  # Glasses selection UI
    │   └── LoadingScreen.jsx    # Loading screen
    └── utils/
        ├── GlassesModels.js     # 3D glasses models
        └── faceTracking.js      # Face detection logic
```

---

## 🚀 Running the App

### Option 1: Desktop Testing (MacBook)
```bash
npm run dev
```
- Open browser: http://localhost:5173
- Allow camera permissions
- Your face should appear with virtual glasses

### Option 2: Mobile Testing (Android Phone)

#### Step A: Find MacBook IP Address
```bash
# On MacBook Terminal:
ifconfig | grep "inet " | grep -v 127.0.0.1
```
Example output: `inet 192.168.1.100`

#### Step B: Start Dev Server with Host Flag
```bash
npm run host
```
You'll see:
```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.100:5173/
```

#### Step C: Open on Android
1. Open **Chrome** on Android phone
2. Navigate to: `http://YOUR_MACBOOK_IP:5173`
   - Example: `http://192.168.1.100:5173`
3. Allow camera permissions when prompted
4. Position face in camera view
5. Try different glasses!

---

## 🧪 Testing

### Desktop Testing Checklist
- [ ] Camera feed appears
- [ ] Face detection works (landmarks visible in console)
- [ ] Glasses appear on face
- [ ] Glasses track head movement
- [ ] Can switch between 5 styles
- [ ] Smooth performance (30+ FPS)

### Mobile Testing Checklist
- [ ] Can access app from Android phone
- [ ] Camera permissions granted
- [ ] Face detection works on mobile
- [ ] Touch interface works for selecting glasses
- [ ] Performance acceptable (20+ FPS)
- [ ] No crashes or freezes

### Testing Tips
- **Good lighting is crucial** - test near window or under lights
- **Test different angles** - turn head left/right, up/down
- **Test different distances** - move closer/farther from camera
- **Test on multiple faces** - different people, ages, ethnicities
- **Check console logs** - Open DevTools (F12) to see debug info

---

## 🔍 How It Works

### 1. Camera Access
```javascript
// Request camera permissions
const stream = await navigator.mediaDevices.getUserMedia({
  video: { facingMode: 'user' }
});
```

### 2. Face Detection (MediaPipe)
```javascript
// Initialize MediaPipe Face Mesh
const faceMesh = new FaceMesh({
  maxNumFaces: 1,
  refineLandmarks: true
});

// Get 468 facial landmarks
faceMesh.onResults((results) => {
  const landmarks = results.multiFaceLandmarks[0];
  // landmarks[33] = left eye
  // landmarks[263] = right eye
  // landmarks[1] = nose tip
});
```

### 3. 3D Rendering (Three.js)
```javascript
// Create 3D scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(...);
const renderer = new THREE.WebGLRenderer(...);

// Load glasses model
const glasses = createGlasses(styleId);
scene.add(glasses);

// Render loop
function animate() {
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
```

### 4. Position Tracking
```javascript
// Update glasses position based on face landmarks
const updateGlassesPosition = (landmarks) => {
  // Calculate center between eyes
  const centerX = (leftEye.x + rightEye.x) / 2;
  const centerY = (leftEye.y + rightEye.y) / 2;
  
  // Update glasses position
  glasses.position.set(x, y, z);
  glasses.rotation.set(rx, ry, rz);
  
  // Scale based on face size
  const scale = calculateScale(eyeDistance);
  glasses.scale.set(scale, scale, scale);
};
```

### Architecture Flow
```
User Camera Feed
      ↓
MediaPipe Face Mesh (468 landmarks)
      ↓
Calculate Glasses Position/Rotation/Scale
      ↓
Three.js Updates 3D Glasses Model
      ↓
WebGL Renders to Canvas
      ↓
Display Over Video Feed
```

---

## 🎨 Customization

### Adding More Glasses Styles

Edit `src/utils/GlassesModels.js`:
```javascript
// Add new function
const createYourStyle = () => {
  const group = new THREE.Group();
  // ... create 3D geometry
  return group;
};

// Add to switch statement
export const createGlasses = (styleId) => {
  switch (styleId) {
    case 0: return createWayfarer();
    // ... existing cases
    case 5: return createYourStyle(); // NEW
    default: return createWayfarer();
  }
};
```

Update `src/components/GlassesSelector.jsx`:
```javascript
const glassesOptions = [
  // ... existing options
  { id: 5, name: 'Your Style', color: '#YOUR_COLOR' }
];
```

### Changing Colors/Materials
```javascript
// In GlassesModels.js
const frameMat = new THREE.MeshStandardMaterial({
  color: 0xFF0000,      // Red color
  metalness: 0.8,       // More metallic
  roughness: 0.2        // More glossy
});
```

### Adjusting Glasses Position
```javascript
// In ARCamera.jsx, updateGlassesPosition()
glassesRef.current.position.set(
  x,
  y + 0.05,  // Adjust vertical offset
  z - 0.02   // Adjust depth
);
```

---

## 🐛 Troubleshooting

### Camera Not Working

**Problem**: Black screen or "Camera permission denied"

**Solutions**:
1. Check browser permissions:
   - Chrome: Settings → Privacy → Camera
   - Allow for localhost/your IP
2. Try different browser (Chrome recommended)
3. Check if another app is using camera
4. Restart browser

---

### Face Not Detected

**Problem**: Glasses don't appear or don't track face

**Solutions**:
1. **Improve lighting** - AR needs good light
2. **Center face in frame** - keep face fully visible
3. **Wait 5-10 seconds** - first load takes time
4. **Check console** - Open DevTools (F12) for errors
5. **Refresh page** - Sometimes helps initialization

Console should show:
```
Face detected: true
Landmarks: 468
```

---

### Poor Performance

**Problem**: Laggy, low FPS, stuttering

**Solutions**:
1. **Close other apps** - free up memory
2. **Use newer device** - older phones struggle
3. **Reduce quality**:
   ```javascript
   // In ARCamera.jsx
   renderer.setPixelRatio(1); // Lower from 2
   ```
4. **Simplify glasses model** - fewer polygons

---

### Network Connection Issues (Android)

**Problem**: Can't access from Android phone

**Solutions**:
1. **Check same WiFi** - both devices on same network
2. **Use IP, not localhost** - always use MacBook IP
3. **Disable firewall temporarily**:
   ```bash
   # MacBook: System Preferences → Security → Firewall
   ```
4. **Check IP address again**:
   ```bash
   ifconfig | grep inet
   ```
5. **Try different port**:
   ```javascript
   // vite.config.js
   server: { port: 3000 }
   ```

---

### Build/Install Errors

**Problem**: npm install fails or build errors

**Solutions**:
1. **Clear npm cache**:
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```
2. **Check Node version**:
   ```bash
   node --version  # Should be v16+
   ```
3. **Update npm**:
   ```bash
   npm install -g npm@latest
   ```
4. **Check error message** - Google specific error

---

### MediaPipe CDN Issues

**Problem**: "Failed to load face mesh model"

**Solutions**:
1. **Check internet connection**
2. **Try different CDN**:
   ```javascript
   // In faceTracking.js
   locateFile: (file) => {
     return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/${file}`;
   }
   ```
3. **Download models locally** (advanced):
   - Download from: https://github.com/google/mediapipe
   - Place in `public/models/`
   - Update path in faceTracking.js

---

## 🚀 Future Enhancements

### Phase 2: UI Improvements
- [ ] Screenshot/save feature
- [ ] Share to social media
- [ ] Favorites/wishlist
- [ ] Side-by-side comparison
- [ ] Virtual mirror mode

### Phase 3: Backend Integration
- [ ] REST API for glasses catalog
- [ ] User authentication
- [ ] Save user preferences
- [ ] Analytics tracking
- [ ] Admin dashboard

### Phase 4: Advanced Features
- [ ] Try multiple glasses at once
- [ ] Virtual makeup
- [ ] Hair color try-on
- [ ] Face shape analysis
- [ ] Personalized recommendations

### Phase 5: Native App
- [ ] React Native conversion
- [ ] App Store deployment
- [ ] Offline mode
- [ ] Push notifications
- [ ] In-app purchases

### Phase 6: Production Ready
- [ ] Error boundaries
- [ ] Loading states
- [ ] Unit tests
- [ ] E2E tests
- [ ] Performance monitoring
- [ ] SEO optimization
- [ ] Accessibility (WCAG)

---

## 📚 Additional Resources

### Documentation
- [Three.js Docs](https://threejs.org/docs/)
- [MediaPipe Face Mesh](https://google.github.io/mediapipe/solutions/face_mesh.html)
- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)

### Tutorials
- [Three.js Journey](https://threejs-journey.com/)
- [MediaPipe Examples](https://github.com/google/mediapipe)
- [WebGL Fundamentals](https://webglfundamentals.org/)

### Tools
- [Blender](https://www.blender.org/) - 3D modeling (free)
- [Spline](https://spline.design/) - 3D design in browser
- [Sketchfab](https://sketchfab.com/) - 3D model library

---

## 💬 Support

### Getting Help
1. **Check console logs** - Most issues show errors in DevTools
2. **Read error messages** - They usually tell you what's wrong
3. **Google the error** - Someone likely had same issue
4. **Check GitHub issues** - For library-specific problems

### Common Questions

**Q: Why is face detection slow on first load?**
A: MediaPipe downloads models (~10MB) first time. Subsequent loads are faster.

**Q: Can I use custom 3D models (.glb files)?**
A: Yes! Use `GLTFLoader` from Three.js to load external models.

**Q: Does this work offline?**
A: Partially. MediaPipe needs internet first time. After that, caching helps.

**Q: Can I deploy this?**
A: Yes! Deploy to Vercel, Netlify, or any static host. Just run `npm run build`.

---

## ✅ Success Checklist

Before considering POC complete:
- [ ] All code files created correctly
- [ ] npm install successful (no errors)
- [ ] App runs on MacBook (`npm run dev`)
- [ ] App accessible from Android phone
- [ ] Camera permissions working
- [ ] Face detection working (see landmarks in console)
- [ ] All 5 glasses styles loading
- [ ] Glasses track face movement smoothly
- [ ] Can switch between styles
- [ ] Performance acceptable (20+ FPS)
- [ ] No console errors
- [ ] Tested with multiple people/lighting conditions

---

## 📝 Notes

- This is a **POC (Proof of Concept)** - focus is on functionality, not production polish
- **Free & open-source** - no paid licenses required
- **Cross-platform** - works on web + mobile browsers
- **Extensible** - easy to add more features later

---

## 🎉 Congratulations!

If you've followed all steps and everything works, you now have:
✅ A working AR glasses try-on application
✅ Experience with Three.js and MediaPipe
✅ Foundation for building more AR features
✅ POC ready to show clients/stakeholders

**Next Steps**: Show it to stakeholders, gather feedback, and plan Phase 2!

---

**Built with ❤️ using React + Three.js + MediaPipe**
# 🤖 AGENTS.md - AI-Assisted Development Guide

This document helps AI coding assistants (Claude, ChatGPT, Cursor, Copilot, etc.) understand and work with this project effectively.

---

## 📋 Project Overview

**Project Name**: Virtual Eyeglass Try-On AR POC  
**Type**: Progressive Web App (PWA)  
**Primary Goal**: Real-time AR glasses try-on using face tracking  
**Status**: POC/MVP - Focus on functionality over polish  
**Target Platforms**: Web browsers (desktop + mobile Android)

---

## 🎯 Project Context

### What This Project Does
- Captures user's face via webcam/front camera
- Detects 468 facial landmarks using MediaPipe Face Mesh
- Renders 3D glasses models using Three.js
- Tracks head movement in real-time
- Allows switching between 5 different glasses styles

### What This Project Is NOT
- Not a production app (it's a POC)
- Not a native mobile app (web-based)
- Not using external 3D model files (procedurally generated)
- Not using paid AR SDKs (free/open-source only)

---

## 🛠️ Tech Stack

```yaml
Frontend Framework: React 18
Build Tool: Vite 5
3D Graphics: Three.js r160
Face Tracking: MediaPipe Face Mesh 0.4
Camera Utils: MediaPipe Camera Utils 0.3
Rendering: WebGL
Language: JavaScript (ES6+)
Styling: Vanilla CSS (no framework)
```

### Why These Choices?
- **Vite**: Fast dev server, simple setup
- **React**: Component reusability, easy state management
- **Three.js**: Industry standard for WebGL
- **MediaPipe**: Free, accurate, no backend needed
- **No TypeScript**: Keeping POC simple
- **No CSS framework**: Minimal dependencies

---

## 📂 Project Structure

```
eyeglass-ar-trypon/
├── index.html                    # HTML entry point
├── vite.config.js               # Vite configuration
├── package.json                 # Dependencies & scripts
├── README.md                    # User-facing documentation
├── QUICK_START.md              # 10-minute setup guide
├── AGENTS.md                   # This file (for AI assistants)
│
└── src/
    ├── main.jsx                 # React entry point
    ├── App.jsx                  # Main app component (state management)
    ├── App.css                  # Global styles
    │
    ├── components/
    │   ├── ARCamera.jsx         # [CORE] Camera + AR rendering logic
    │   ├── GlassesSelector.jsx  # UI for selecting glasses
    │   └── LoadingScreen.jsx    # Loading/initialization screen
    │
    └── utils/
        ├── faceTracking.js      # [CORE] MediaPipe face detection setup
        └── GlassesModels.js     # [CORE] 3D glasses model definitions
```

---

## 🧠 Core Components Explained

### 1. ARCamera.jsx (Most Complex)
**Purpose**: Main AR logic - camera access, face tracking, 3D rendering

**Key Responsibilities**:
- Request camera permissions
- Initialize MediaPipe face tracking
- Setup Three.js scene/camera/renderer
- Create and position 3D glasses
- Update glasses position/rotation/scale based on face landmarks
- Handle cleanup on unmount

**Important Landmarks Used**:
```javascript
landmarks[33]   // Left eye outer corner
landmarks[263]  // Right eye outer corner
landmarks[1]    // Nose tip
landmarks[234]  // Left temple
landmarks[454]  // Right temple
```

**When to Modify**:
- Adjusting glasses position/fit
- Performance optimization
- Adding new tracking features
- Changing camera settings

---

### 2. GlassesModels.js (Most Creative)
**Purpose**: Define 3D geometry for each glasses style

**Structure**: Each style is a function that returns a `THREE.Group`

**5 Styles**:
1. `createWayfarer()` - Classic rectangular black frames
2. `createRoundVintage()` - Circular silver/chrome frames
3. `createAviator()` - Teardrop gold frames
4. `createCatEye()` - Winged brown frames
5. `createSportWrap()` - Wraparound orange/red frames

**Common Patterns**:
```javascript
// Frame material
const frameMat = new THREE.MeshStandardMaterial({
  color: 0x000000,
  metalness: 0.1,
  roughness: 0.4
});

// Lens material
const lensMat = new THREE.MeshPhongMaterial({
  color: 0x333333,
  transparent: true,
  opacity: 0.3
});
```

**When to Modify**:
- Adding new glasses styles
- Changing colors/materials
- Adjusting frame shapes
- Optimizing geometry complexity

---

### 3. faceTracking.js (Configuration)
**Purpose**: Initialize and configure MediaPipe Face Mesh

**Key Settings**:
- `maxNumFaces: 1` - Only track one face
- `refineLandmarks: true` - More accurate tracking
- `minDetectionConfidence: 0.5` - Balance accuracy/performance
- `minTrackingConfidence: 0.5` - Tracking threshold

**When to Modify**:
- Performance tuning
- Accuracy adjustments
- Multi-face support

---

## 🎨 Design Decisions

### Why Procedural 3D Models?
- ✅ No external file dependencies
- ✅ Faster loading (no network requests)
- ✅ Easy to customize via code
- ✅ Smaller bundle size
- ❌ Less realistic than artist-made models
- ❌ Limited detail compared to .glb files

### Why MediaPipe Over ARCore/ARKit?
- ✅ Cross-platform (works on web)
- ✅ Free and open-source
- ✅ No native app required
- ✅ 468 landmarks (very detailed)
- ❌ Requires good lighting
- ❌ CPU-intensive on older devices

### Why Vite Over Create React App?
- ✅ Much faster dev server
- ✅ Smaller bundle size
- ✅ Better HMR (Hot Module Replacement)
- ✅ Simpler configuration
- ✅ Modern tooling

---

## 🔧 Common Modification Patterns

### Adding a New Glasses Style

**Step 1**: Create function in `GlassesModels.js`
```javascript
const createMyStyle = () => {
  const group = new THREE.Group();
  
  // Add frame geometry
  const frameGeo = new THREE.BoxGeometry(0.2, 0.08, 0.02);
  const frameMat = createFrame(0xFF0000, 0.5); // Red, semi-metallic
  const frame = new THREE.Mesh(frameGeo, frameMat);
  group.add(frame);
  
  // Add lenses
  const lensLeft = createLens(0.09, 0.07, 0x333333);
  lensLeft.position.set(-0.1, 0, 0);
  group.add(lensLeft);
  
  const lensRight = lensLeft.clone();
  lensRight.position.set(0.1, 0, 0);
  group.add(lensRight);
  
  return group;
};
```

**Step 2**: Add to switch in `createGlasses()`
```javascript
export const createGlasses = (styleId) => {
  switch (styleId) {
    case 0: return createWayfarer();
    case 1: return createRoundVintage();
    case 2: return createAviator();
    case 3: return createCatEye();
    case 4: return createSportWrap();
    case 5: return createMyStyle(); // NEW
    default: return createWayfarer();
  }
};
```

**Step 3**: Add button in `GlassesSelector.jsx`
```javascript
const glassesOptions = [
  { id: 0, name: 'Classic Wayfarer', color: '#000000' },
  { id: 1, name: 'Round Vintage', color: '#C0C0C0' },
  { id: 2, name: 'Aviator Gold', color: '#FFD700' },
  { id: 3, name: 'Cat Eye', color: '#8B4513' },
  { id: 4, name: 'Sport Wrap', color: '#FF4500' },
  { id: 5, name: 'My Style', color: '#FF0000' } // NEW
];
```

---

### Adjusting Glasses Position

**Location**: `ARCamera.jsx` → `updateGlassesPosition()` function

```javascript
// Vertical offset (up/down)
glassesRef.current.position.set(x, y + 0.05, z); // Increase = higher

// Depth offset (forward/back)
glassesRef.current.position.set(x, y, z - 0.02); // Decrease = closer

// Scale (size)
const scale = eyeDistance * 6; // Increase multiplier = bigger
glassesRef.current.scale.set(scale, scale, scale);
```

---

### Changing Colors/Materials

**Location**: `GlassesModels.js`

```javascript
// Frame color
const frameMat = createFrame(0xFF0000, 0.8); // (color, metalness)

// Lens color/opacity
const lensMat = new THREE.MeshPhongMaterial({
  color: 0x1E90FF,      // Blue tint
  transparent: true,
  opacity: 0.5          // 0 = fully transparent, 1 = opaque
});
```

**Color Format**: Hexadecimal (0xRRGGBB)
- Black: `0x000000`
- White: `0xFFFFFF`
- Red: `0xFF0000`
- Gold: `0xFFD700`

---

### Performance Optimization

**Reduce Pixel Ratio** (Lower quality, higher FPS):
```javascript
// ARCamera.jsx
renderer.setPixelRatio(1); // Default is Math.min(window.devicePixelRatio, 2)
```

**Reduce Face Mesh Complexity**:
```javascript
// faceTracking.js
faceMesh.setOptions({
  refineLandmarks: false, // Less accurate but faster
  minDetectionConfidence: 0.7 // Higher = fewer false positives
});
```

**Simplify Geometry**:
```javascript
// Use fewer segments in TorusGeometry
new THREE.TorusGeometry(radius, tube, 8, 16); // Instead of (8, 32)
```

---

## 🐛 Common Issues & Solutions

### Issue: "Camera permission denied"
**Cause**: User denied camera access or browser blocks it
**Solution**: 
- Check browser settings
- Use HTTPS (required on non-localhost)
- Guide user to allow permissions

### Issue: "Face not detected"
**Cause**: Poor lighting, face out of frame, or initialization delay
**Solution**:
- Add better user instructions
- Increase wait time before showing error
- Check `minDetectionConfidence` setting

### Issue: "Glasses don't align properly"
**Cause**: Wrong landmark positions or scale calculation
**Solution**:
- Adjust offsets in `updateGlassesPosition()`
- Check landmark indices (may vary by MediaPipe version)
- Add calibration UI for manual adjustment

### Issue: "Poor performance on mobile"
**Cause**: High resolution rendering, complex geometry
**Solution**:
- Reduce `setPixelRatio()`
- Simplify 3D models
- Disable `refineLandmarks`
- Lower camera resolution

### Issue: "CORS errors loading MediaPipe"
**Cause**: CDN blocked or network issues
**Solution**:
- Try alternative CDN
- Download models locally
- Check internet connection

---

## 📊 Performance Targets

### Desktop (Good Hardware)
- **Target**: 60 FPS
- **Acceptable**: 45+ FPS
- **Poor**: <30 FPS

### Mobile (Modern Android 2020+)
- **Target**: 30-45 FPS
- **Acceptable**: 20-30 FPS
- **Poor**: <20 FPS

### Mobile (Older Android)
- **Target**: 20-30 FPS
- **Acceptable**: 15-20 FPS
- **Poor**: <15 FPS

**Monitoring**:
```javascript
// Add to ARCamera.jsx animate loop
const fps = 1000 / deltaTime;
if (fps < 20) console.warn('Low FPS:', fps);
```

---

## 🧪 Testing Checklist

### Functional Testing
- [ ] Camera initializes successfully
- [ ] Face detection works (landmarks appear)
- [ ] Glasses appear on face
- [ ] Glasses track head movement (6DOF)
- [ ] Can switch between all 5 styles
- [ ] Glasses scale with face size
- [ ] Works in different lighting conditions
- [ ] Works on different face types

### Cross-Browser Testing
- [ ] Chrome Desktop (primary)
- [ ] Chrome Android (primary)
- [ ] Safari Desktop
- [ ] Safari iOS
- [ ] Firefox (may have issues)
- [ ] Edge

### Performance Testing
- [ ] No memory leaks (check DevTools)
- [ ] Smooth rendering (30+ FPS)
- [ ] Quick initialization (<5 sec)
- [ ] Doesn't drain battery excessively

### Edge Cases
- [ ] Multiple faces in frame (should only track one)
- [ ] Face partially out of frame
- [ ] Very close/far from camera
- [ ] Head rotated 45+ degrees
- [ ] Low light conditions
- [ ] Direct sunlight/backlighting

---

## 🔐 Security Considerations

### Camera Access
- Always request permission explicitly
- Show clear explanation why camera is needed
- Respect user denial (don't keep requesting)
- No video recording/storage (privacy)

### Data Handling
- All processing happens client-side
- No face data sent to servers
- No analytics/tracking in POC
- MediaPipe models loaded from CDN (safe)

### Content Security
- No eval() or unsafe code execution
- No inline scripts in HTML
- Vite provides secure build by default

---

## 📝 Code Style Guidelines

### JavaScript
```javascript
// Use const/let, never var
const myVar = 'value';
let counter = 0;

// Arrow functions for callbacks
const handleClick = () => { /* ... */ };

// Async/await over .then()
const data = await fetchData();

// Destructuring
const { position, rotation } = glasses;

// Template literals
const message = `FPS: ${fps}`;
```

### React
```javascript
// Functional components only
const MyComponent = ({ prop1, prop2 }) => { /* ... */ };

// Hooks at top level
const [state, setState] = useState(initialValue);
useEffect(() => { /* ... */ }, [dependencies]);

// Early returns for loading states
if (isLoading) return <LoadingScreen />;
```

### Three.js
```javascript
// Dispose of resources
useEffect(() => {
  return () => {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}, []);

// Group related objects
const group = new THREE.Group();
group.add(leftLens, rightLens, frame);
```

---

## 🚀 Future Enhancement Ideas

### Phase 2: User Experience
- Screenshot/save feature
- Share to social media
- Compare 2 glasses side-by-side
- Virtual mirror mode (full screen)
- Zoom in/out gesture support

### Phase 3: Visual Improvements
- Load external .glb models
- Realistic lighting (IBL)
- Shadow casting
- Reflection mapping
- Better materials (PBR)

### Phase 4: Features
- Try multiple items (glasses + hat)
- Face shape analysis
- Personalized recommendations
- Virtual makeup
- Hair color try-on

### Phase 5: Technical
- Convert to TypeScript
- Add unit tests (Jest)
- Add E2E tests (Playwright)
- PWA features (offline support)
- Performance monitoring (Sentry)

### Phase 6: Business
- Backend API integration
- User accounts
- Favorites/wishlist
- Shopping cart integration
- Analytics tracking

---

## 💬 Working with AI Assistants

### Good Prompts for This Project

✅ **Specific and Contextual**:
```
"In ARCamera.jsx, the glasses are positioned too low on the nose. 
Adjust the y offset in updateGlassesPosition() to move them up slightly."
```

✅ **Reference Existing Code**:
```
"Following the pattern in createWayfarer(), create a new square frame 
style with thicker temples."
```

✅ **Explain Desired Outcome**:
```
"The glasses jitter when the head moves quickly. How can we smooth 
the tracking in updateGlassesPosition()?"
```

❌ **Too Vague**:
```
"Make the glasses better"
"Fix the AR"
"Improve performance"
```

❌ **Out of Scope**:
```
"Convert this to a native iOS app" (out of POC scope)
"Add a backend database" (Phase 3 feature)
```

---

### When to Ask for Help

✅ **Ask AI assistants about**:
- Debugging specific errors
- Optimizing existing code
- Adding new glasses styles
- Adjusting positions/scales
- Performance improvements
- Code refactoring

❌ **Don't ask about**:
- Completely rewriting architecture (POC is intentionally simple)
- Adding unrelated features (stick to POC scope)
- Production deployment (out of POC phase)

---

### Providing Context

When asking for help, include:
1. **File name**: Which file has the issue?
2. **Function name**: Which function needs changes?
3. **Current behavior**: What happens now?
4. **Desired behavior**: What should happen?
5. **Error messages**: Copy exact error from console
6. **Environment**: Desktop or mobile? Which browser?

**Example**:
```
File: ARCamera.jsx
Function: updateGlassesPosition()
Issue: Glasses are too small on Android phones
Expected: Glasses should be same size as on desktop
Error: None, just sizing issue
Environment: Chrome on Samsung Galaxy S21
```

---

## 🎓 Learning Resources

### Three.js
- [Three.js Fundamentals](https://threejs.org/manual/)
- [Three.js Examples](https://threejs.org/examples/)
- [Three.js Journey](https://threejs-journey.com/)

### MediaPipe
- [Face Mesh Guide](https://google.github.io/mediapipe/solutions/face_mesh.html)
- [Face Landmark Diagram](https://github.com/google/mediapipe/blob/master/docs/solutions/face_mesh.md)

### React + Vite
- [React Docs](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)

### WebGL Concepts
- [WebGL Fundamentals](https://webglfundamentals.org/)
- [Learn WebGL](https://learnopengl.com/)

---

## ✅ Quick Reference

### Start Development
```bash
npm run dev          # Desktop testing
npm run host         # Mobile testing (with network access)
```

### Build for Production
```bash
npm run build        # Creates dist/ folder
npm run preview      # Preview production build
```

### Key Landmarks (MediaPipe)
```javascript
landmarks[33]   // Left eye outer
landmarks[263]  // Right eye outer
landmarks[1]    // Nose tip
landmarks[234]  // Left temple
landmarks[454]  // Right temple
```

### Important Three.js Objects
```javascript
scene          // Contains all 3D objects
camera         // ViewPoint
renderer       // Draws to canvas
glassesRef     // Current glasses model
```

### State Management (App.jsx)
```javascript
selectedGlasses   // Current style (0-4)
isLoading         // Show loading screen
cameraReady       // Camera initialized
```

---

## 🤝 Contributing Guidelines

### Before Making Changes
1. Understand the POC scope (keep it simple)
2. Test on both desktop and mobile
3. Check console for errors
4. Verify performance hasn't degraded

### Code Quality
- Keep functions small (<50 lines)
- Add comments for complex logic
- Use descriptive variable names
- Clean up console.logs before commit

### Testing Changes
1. Test on MacBook (Chrome)
2. Test on Android phone (Chrome)
3. Test different faces/lighting
4. Check FPS in console

---

## 📞 Support

### Debug Mode
Add to `ARCamera.jsx` for more logging:
```javascript
console.log('Face landmarks:', landmarks.length);
console.log('Glasses position:', glassesRef.current.position);
console.log('FPS:', Math.round(1000 / deltaTime));
```

### Common Console Messages
```
✅ "Face detected: true" - Good, tracking working
✅ "Landmarks: 468" - Good, full face mesh detected
⚠️ "Low FPS: 15" - Performance issue
❌ "Camera permission denied" - User/browser blocked camera
❌ "Failed to load face mesh" - Network issue
```

---

## 🎯 Project Philosophy

1. **Simplicity First**: POC prioritizes working over perfect
2. **Free & Open**: No paid dependencies or licenses
3. **Cross-Platform**: One codebase, multiple devices
4. **User Privacy**: All processing client-side, no data collection
5. **Extensible**: Easy to add features in future phases

---

**This project is designed to be AI-assistant-friendly. When in doubt, refer to this document!**

---

## 📋 Metadata

```yaml
Version: 1.0.0
Last Updated: 2025-11-01
Author: POC Development Team
License: MIT (example - set your own)
AI-Friendly: Yes
Complexity: Medium
Lines of Code: ~1000
Dependencies: 6 production, 2 dev
```

---

**Happy coding with AI! 🤖✨**
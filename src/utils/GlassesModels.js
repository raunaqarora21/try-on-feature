import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

const GLB_MODELS = {
  0: '/models/wayfarer.glb',
  1: '/models/round.glb',
  2: '/models/aviator.glb',
  3: '/models/cateye.glb',
  4: '/models/sport.glb'
};

export const loadGlassesGLB = (styleId, onSuccess, onError) => {
  const loader = new GLTFLoader();
  const modelUrl = GLB_MODELS[styleId];
  
  if (!modelUrl) {
    console.warn('No GLB model for style:', styleId);
    onError(new Error('Model not found'));
    return;
  }
  
  console.log('Loading GLB model:', modelUrl);
  
  loader.load(
    modelUrl,
    (gltf) => {
      const model = gltf.scene;
      
      // Center the model
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      
      // Scale to appropriate size (adjust as needed)
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 0.2 / maxDim; // Adjust 0.2 based on your needs
      model.scale.set(scale, scale, scale);
      
      console.log('GLB model loaded successfully');
      onSuccess(model);
    },
    (progress) => {
      console.log('Loading progress:', (progress.loaded / progress.total * 100).toFixed(0) + '%');
    },
    (error) => {
      console.error('Error loading GLB:', error);
      onError(error);
    }
  );
};

// Helper function to create lens
// TEMPORARY: Improve existing models with better materials
const createLens = (width, height, color = 0x333333) => {
  const lensGeometry = new THREE.BoxGeometry(width, height, 0.01);
  const lensMaterial = new THREE.MeshPhysicalMaterial({
    color: color,
    transparent: true,
    opacity: 0.3,
    transmission: 0.95,        // Glass transmission
    roughness: 0.05,           // Very smooth
    metalness: 0,              // Glass not metal
    thickness: 0.5,
    ior: 1.5,                  // Glass refraction
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 0.8
  });
  return new THREE.Mesh(lensGeometry, lensMaterial);
};

const createFrame = (color = 0x000000, metalness = 0.1) => {
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: color,
    metalness: metalness,
    roughness: 0.2,            // Smoother
    envMapIntensity: 1.5       // More reflective
  });
  return frameMaterial;
};

// Style 0: Classic Wayfarer (Black rectangular)
const createWayfarer = () => {
  const group = new THREE.Group();
  const frameMat = createFrame(0x1A1A1A, 0.2);

  // Left lens frame
  const leftFrameGeo = new THREE.TorusGeometry(0.08, 0.01, 8, 20);
  const leftFrame = new THREE.Mesh(leftFrameGeo, frameMat);
  leftFrame.position.set(-0.1, 0, 0);
  group.add(leftFrame);

  // Right lens frame
  const rightFrame = leftFrame.clone();
  rightFrame.position.set(0.1, 0, 0);
  group.add(rightFrame);

  // Lenses
  const leftLens = createLens(0.14, 0.14, 0x222222);
  leftLens.position.set(-0.1, 0, 0);
  group.add(leftLens);

  const rightLens = leftLens.clone();
  rightLens.position.set(0.1, 0, 0);
  group.add(rightLens);

  // Bridge
  const bridgeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8);
  const bridge = new THREE.Mesh(bridgeGeo, frameMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0.02, 0);
  group.add(bridge);

  // Temples (arms)
  const templeGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.25, 8);
  const leftTemple = new THREE.Mesh(templeGeo, frameMat);
  leftTemple.rotation.z = Math.PI / 2;
  leftTemple.position.set(-0.25, 0, 0);
  group.add(leftTemple);

  const rightTemple = leftTemple.clone();
  rightTemple.position.set(0.25, 0, 0);
  group.add(rightTemple);

  return group;
};

// Style 1: Round Vintage (Silver/Chrome)
const createRoundVintage = () => {
  const group = new THREE.Group();
  const frameMat = createFrame(0xC0C0C0, 0.9);

  // Left lens frame (circular)
  const leftFrameGeo = new THREE.TorusGeometry(0.07, 0.008, 16, 32);
  const leftFrame = new THREE.Mesh(leftFrameGeo, frameMat);
  leftFrame.position.set(-0.09, 0, 0);
  group.add(leftFrame);

  // Right lens frame
  const rightFrame = leftFrame.clone();
  rightFrame.position.set(0.09, 0, 0);
  group.add(rightFrame);

  // Lenses (circular)
  const lensGeo = new THREE.CircleGeometry(0.065, 32);
  const lensMat = new THREE.MeshPhongMaterial({
    color: 0x666666,
    transparent: true,
    opacity: 0.6,
    reflectivity: 0.9
  });
  const leftLens = new THREE.Mesh(lensGeo, lensMat);
  leftLens.position.set(-0.09, 0, 0);
  group.add(leftLens);

  const rightLens = leftLens.clone();
  rightLens.position.set(0.09, 0, 0);
  group.add(rightLens);

  // Bridge
  const bridgeGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.1, 8);
  const bridge = new THREE.Mesh(bridgeGeo, frameMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0, 0);
  group.add(bridge);

  // Temples
  const templeGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.23, 8);
  const leftTemple = new THREE.Mesh(templeGeo, frameMat);
  leftTemple.rotation.z = Math.PI / 2;
  leftTemple.position.set(-0.23, 0, 0);
  group.add(leftTemple);

  const rightTemple = leftTemple.clone();
  rightTemple.position.set(0.23, 0, 0);
  group.add(rightTemple);

  return group;
};

// Style 2: Aviator Gold
const createAviator = () => {
  const group = new THREE.Group();
  const frameMat = createFrame(0xFFD700, 1.0);

  // Left lens (teardrop shape)
  const leftFrameGeo = new THREE.TorusGeometry(0.09, 0.006, 12, 24, Math.PI * 1.3);
  const leftFrame = new THREE.Mesh(leftFrameGeo, frameMat);
  leftFrame.position.set(-0.11, -0.01, 0);
  leftFrame.rotation.z = -Math.PI / 6;
  group.add(leftFrame);

  // Right lens frame
  const rightFrame = leftFrame.clone();
  rightFrame.position.set(0.11, -0.01, 0);
  rightFrame.rotation.z = Math.PI / 6;
  rightFrame.rotation.y = Math.PI;
  group.add(rightFrame);

  // Lenses
  const lensGeo = new THREE.CircleGeometry(0.085, 32);
  const lensMat = new THREE.MeshPhongMaterial({
    color: 0x654321,
    transparent: true,
    opacity: 0.6,
    reflectivity: 0.9
  });
  const leftLens = new THREE.Mesh(lensGeo, lensMat);
  leftLens.position.set(-0.11, -0.01, 0);
  group.add(leftLens);

  const rightLens = leftLens.clone();
  rightLens.position.set(0.11, -0.01, 0);
  group.add(rightLens);

  // Bridge (double bar)
  const bridgeGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.14, 8);
  const bridge1 = new THREE.Mesh(bridgeGeo, frameMat);
  bridge1.rotation.z = Math.PI / 2;
  bridge1.position.set(0, 0.05, 0);
  group.add(bridge1);

  const bridge2 = bridge1.clone();
  bridge2.position.set(0, 0.02, 0);
  group.add(bridge2);

  // Temples
  const templeGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.26, 8);
  const leftTemple = new THREE.Mesh(templeGeo, frameMat);
  leftTemple.rotation.z = Math.PI / 2;
  leftTemple.position.set(-0.26, 0.02, 0);
  group.add(leftTemple);

  const rightTemple = leftTemple.clone();
  rightTemple.position.set(0.26, 0.02, 0);
  group.add(rightTemple);

  return group;
};

// Style 3: Cat Eye (Brown)
const createCatEye = () => {
  const group = new THREE.Group();
  const frameMat = createFrame(0x5D3A1A, 0.3);

  // Left lens frame (cat eye shape)
  const leftFrameGeo = new THREE.TorusGeometry(0.08, 0.012, 8, 16, Math.PI * 1.5);
  const leftFrame = new THREE.Mesh(leftFrameGeo, frameMat);
  leftFrame.position.set(-0.1, 0, 0);
  leftFrame.rotation.z = -Math.PI / 4;
  group.add(leftFrame);

  // Right lens frame
  const rightFrame = leftFrame.clone();
  rightFrame.position.set(0.1, 0, 0);
  rightFrame.rotation.z = Math.PI / 4;
  rightFrame.rotation.y = Math.PI;
  group.add(rightFrame);

  // Upper wing accents
  const wingGeo = new THREE.BoxGeometry(0.04, 0.01, 0.01);
  const leftWing = new THREE.Mesh(wingGeo, frameMat);
  leftWing.position.set(-0.14, 0.06, 0);
  leftWing.rotation.z = Math.PI / 6;
  group.add(leftWing);

  const rightWing = leftWing.clone();
  rightWing.position.set(0.14, 0.06, 0);
  rightWing.rotation.z = -Math.PI / 6;
  group.add(rightWing);

  // Lenses
  const leftLens = createLens(0.13, 0.11, 0x555555);
  leftLens.position.set(-0.1, 0, 0);
  group.add(leftLens);

  const rightLens = leftLens.clone();
  rightLens.position.set(0.1, 0, 0);
  group.add(rightLens);

  // Bridge
  const bridgeGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.12, 8);
  const bridge = new THREE.Mesh(bridgeGeo, frameMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, -0.02, 0);
  group.add(bridge);

  // Temples
  const templeGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.24, 8);
  const leftTemple = new THREE.Mesh(templeGeo, frameMat);
  leftTemple.rotation.z = Math.PI / 2;
  leftTemple.position.set(-0.24, 0, 0);
  group.add(leftTemple);

  const rightTemple = leftTemple.clone();
  rightTemple.position.set(0.24, 0, 0);
  group.add(rightTemple);

  return group;
};

// Style 4: Sport Wrap (Orange/Red)
const createSportWrap = () => {
  const group = new THREE.Group();
  const frameMat = createFrame(0xFF4500, 0.4);

  // Curved lens frame (single piece wraparound)
  const curvePoints = [];
  for (let i = 0; i <= 20; i++) {
    const angle = (i / 20) * Math.PI - Math.PI / 2;
    curvePoints.push(new THREE.Vector3(
      Math.cos(angle) * 0.22,
      Math.sin(angle) * 0.08,
      Math.sin(angle) * 0.02
    ));
  }
  const curvePath = new THREE.CatmullRomCurve3(curvePoints);
  const tubeGeo = new THREE.TubeGeometry(curvePath, 40, 0.01, 8, false);
  const frame = new THREE.Mesh(tubeGeo, frameMat);
  group.add(frame);

  // Large wraparound lens
  const lensGeo = new THREE.PlaneGeometry(0.4, 0.14);
  const lensMat = new THREE.MeshPhongMaterial({
    color: 0xFF8C00,
    transparent: true,
    opacity: 0.5,
    reflectivity: 0.9
  });
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.position.set(0, 0, 0.01);
  group.add(lens);

  // Temples (sporty, angled)
  const templeGeo = new THREE.CylinderGeometry(0.007, 0.005, 0.22, 8);
  const leftTemple = new THREE.Mesh(templeGeo, frameMat);
  leftTemple.rotation.z = Math.PI / 2.2;
  leftTemple.position.set(-0.24, -0.02, 0);
  group.add(leftTemple);

  const rightTemple = new THREE.Mesh(templeGeo, frameMat);
  rightTemple.rotation.z = -Math.PI / 2.2;
  rightTemple.position.set(0.24, -0.02, 0);
  group.add(rightTemple);

  // Nose pads
  const padGeo = new THREE.SphereGeometry(0.008, 8, 8);
  const leftPad = new THREE.Mesh(padGeo, frameMat);
  leftPad.position.set(-0.03, -0.05, 0.02);
  group.add(leftPad);

  const rightPad = leftPad.clone();
  rightPad.position.set(0.03, -0.05, 0.02);
  group.add(rightPad);

  return group;
};

// Main function to create glasses based on style ID
export const createGlasses = (styleId) => {
  console.log('Creating glasses for style:', styleId);
  let glasses;
  switch (styleId) {
    case 0:
      glasses = createWayfarer();
      break;
    case 1:
      glasses = createRoundVintage();
      break;
    case 2:
      glasses = createAviator();
      break;
    case 3:
      glasses = createCatEye();
      break;
    case 4:
      glasses = createSportWrap();
      break;
    default:
      glasses = createWayfarer();
  }
  console.log('Glasses created:', glasses);
  return glasses;
};
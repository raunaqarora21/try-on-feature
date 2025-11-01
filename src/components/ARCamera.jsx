import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import Webcam from 'react-webcam';
import { createGlasses, loadGlassesGLB } from '../utils/GlassesModels';


const ARCamera = ({ selectedGlasses, isMirrored, onCameraReady, onError }) => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const glassesRef = useRef(null);
  const faceMeshRef = useRef(null);

  const updateGlassesPosition = useCallback((landmarks) => {
    if (!glassesRef.current || !cameraRef.current) return;

    // Key landmarks
    const leftEye = landmarks[33];   // Left eye outer corner
    const rightEye = landmarks[263]; // Right eye outer corner

    // Calculate center position (between eyes)
    const centerX = (leftEye.x + rightEye.x) / 2;
    const centerY = (leftEye.y + rightEye.y) / 2;
    const centerZ = (leftEye.z + rightEye.z) / 2;

    // Convert from normalized coordinates (0-1) to Three.js screen coordinates
    // MediaPipe gives normalized coordinates where x: 0-1, y: 0-1, z: -0.5 to 0.5 approx
    // We need to map this to Three.js viewport coordinates
    // The Three.js camera is at z=5 looking at origin, with FOV=63
    const x = (centerX - 0.5) * 2;
    const y = -(centerY - 0.5) * 2;
    const z = centerZ;

    glassesRef.current.position.set(x, y + 0.05, z);

    // Calculate rotation based on eye positions
    const eyeAngle = Math.atan2(rightEye.y - leftEye.y, rightEye.x - leftEye.x);
    glassesRef.current.rotation.z = eyeAngle;

    // Calculate Y rotation (head turn)
    const centerOffset = centerX - 0.5;
    const yRotation = centerOffset * Math.PI * 0.5;
    glassesRef.current.rotation.y = yRotation;

    // Scale based on face size (eye distance in normalized coordinates)
    const eyeDistance = Math.sqrt(
      Math.pow(rightEye.x - leftEye.x, 2) +
      Math.pow(rightEye.y - leftEye.y, 2)
    );
    // Scale factor: multiply by larger number for proper size
    const scale = eyeDistance * 30;
    glassesRef.current.scale.set(scale, scale, scale);
  }, []);

  const initialized = useRef(false);
  const faceMeshInstanceRef = useRef(null);

  // Initialize Three.js scene
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    let animationId;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      63,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(0, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const hemisphereLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
    scene.add(hemisphereLight);

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  // Initialize MediaPipe when webcam is ready
  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!webcamRef.current?.video || faceMeshInstanceRef.current) {
        return;
      }

      const video = webcamRef.current.video;
      const faceMesh = new self.FaceMesh({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/${file}`;
        }
      });

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      faceMesh.onResults((results) => {
        if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
          const landmarks = results.multiFaceLandmarks[0];
          updateGlassesPosition(landmarks);
        }
      });

      const mpCamera = new self.Camera(video, {
        onFrame: async () => {
          await faceMesh.send({ image: video });
        },
        width: 1280,
        height: 720
      });

      mpCamera.start();
      faceMeshInstanceRef.current = faceMesh;
      faceMeshRef.current = faceMesh;
      
      onCameraReady();
      clearInterval(intervalId); // Stop polling once initialized
    }, 500);

    return () => {
      clearInterval(intervalId);
      if (faceMeshInstanceRef.current) {
        faceMeshInstanceRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

// Handle glasses style change
useEffect(() => {
  if (!sceneRef.current) return;
  
  // Remove old glasses if they exist
  if (glassesRef.current) {
    sceneRef.current.remove(glassesRef.current);
    
    // Dispose of old geometry and materials to prevent memory leaks
    glassesRef.current.traverse((child) => {
      if (child.isMesh) {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(mat => mat.dispose());
          } else {
            child.material.dispose();
          }
        }
      }
    });
  }
  
  // Try to load GLB model first, fallback to procedural
  loadGlassesGLB(
    selectedGlasses,
    (model) => {
      // Success - use real GLB model
      console.log('Using GLB model for style:', selectedGlasses);
      sceneRef.current.add(model);
      glassesRef.current = model;
    },
    (error) => {
      // Fallback to procedural model
      console.warn('GLB load failed, using procedural model:', error);
      const newGlasses = createGlasses(selectedGlasses);
      sceneRef.current.add(newGlasses);
      glassesRef.current = newGlasses;
    }
  );
}, [selectedGlasses]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Webcam
        ref={webcamRef}
        audio={false}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: isMirrored ? 'scaleX(1)' : 'scaleX(-1)'
        }}
        videoConstraints={{ facingMode: 'user' }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          transform: isMirrored ? 'scaleX(1)' : 'scaleX(-1)'
        }}
      />
    </div>
  );
};

export default ARCamera;
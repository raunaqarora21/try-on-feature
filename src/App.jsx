import { useState } from 'react';
import ARCamera from './components/ARCamera';
import GlassesSelector from './components/GlassesSelector';
import LoadingScreen from './components/LoadingScreen';
import Controls from './components/Controls';
import './App.css';

function App() {
  const [selectedGlasses, setSelectedGlasses] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [cameraReady, setCameraReady] = useState(false);
  const [isMirrored, setIsMirrored] = useState(false);

  const handleCameraReady = () => {
    setCameraReady(true);
    setIsLoading(false);
  };

  return (
    <div className="app">
      {isLoading && <LoadingScreen />}
      
      <ARCamera 
        selectedGlasses={selectedGlasses}
        isMirrored={isMirrored}
        onCameraReady={handleCameraReady}
        onError={(error) => {
          console.error('Camera error:', error);
          setIsLoading(false);
        }}
      />
      
      {cameraReady && (
        <>
          <GlassesSelector
            selectedGlasses={selectedGlasses}
            onSelectGlasses={setSelectedGlasses}
          />
          <Controls
            isMirrored={isMirrored}
            onToggleMirror={() => setIsMirrored(!isMirrored)}
          />
        </>
      )}
      
      <div className="header">
        <h1>Virtual Glasses Try-On</h1>
        <p>Try different styles in real-time</p>
      </div>
    </div>
  );
}

export default App;
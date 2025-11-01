const LoadingScreen = () => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.spinner}>
          <div style={styles.spinnerInner}></div>
        </div>
        <h2 style={styles.title}>Initializing AR Camera</h2>
        <p style={styles.text}>Please allow camera access when prompted</p>
        <div style={styles.dots}>
          <span style={styles.dot}>●</span>
          <span style={styles.dot}>●</span>
          <span style={styles.dot}>●</span>
        </div>
      </div>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  content: {
    textAlign: 'center',
    color: 'white'
  },
  spinner: {
    width: 80,
    height: 80,
    margin: '0 auto 20px',
    border: '4px solid rgba(255, 255, 255, 0.3)',
    borderTop: '4px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  title: {
    fontSize: 24,
    fontWeight: 600,
    margin: '0 0 10px 0'
  },
  text: {
    fontSize: 16,
    opacity: 0.9,
    margin: '0 0 20px 0'
  },
  dots: {
    display: 'flex',
    gap: 8,
    justifyContent: 'center'
  },
  dot: {
    fontSize: 20,
    animation: 'bounce 1.4s infinite ease-in-out',
    animationDelay: '0s'
  }
};

export default LoadingScreen;
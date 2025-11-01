const GlassesSelector = ({ selectedGlasses, onSelectGlasses }) => {
  const glassesOptions = [
    { id: 0, name: 'Classic Wayfarer', color: '#000000' },
    { id: 1, name: 'Round Vintage', color: '#C0C0C0' },
    { id: 2, name: 'Aviator Gold', color: '#FFD700' },
    { id: 3, name: 'Cat Eye', color: '#8B4513' },
    { id: 4, name: 'Sport Wrap', color: '#FF4500' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.title}>Select Style</div>
      <div style={styles.grid}>
        {glassesOptions.map((glasses) => (
          <button
            key={glasses.id}
            onClick={() => onSelectGlasses(glasses.id)}
            style={{
              ...styles.button,
              ...(selectedGlasses === glasses.id ? styles.buttonActive : {})
            }}
          >
            <div
              style={{
                ...styles.colorPreview,
                backgroundColor: glasses.color
              }}
            />
            <div style={styles.name}>{glasses.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(10px)',
    borderRadius: 16,
    padding: '15px 20px',
    maxWidth: '90%',
    zIndex: 20
  },
  title: {
    color: 'white',
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 12,
    textAlign: 'center'
  },
  grid: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  button: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: '8px 12px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s',
    minWidth: 100
  },
  buttonActive: {
    background: 'rgba(59, 130, 246, 0.3)',
    border: '2px solid rgb(59, 130, 246)',
    transform: 'scale(1.05)'
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: 8,
    border: '2px solid rgba(255, 255, 255, 0.3)'
  },
  name: {
    color: 'white',
    fontSize: 11,
    fontWeight: 500,
    textAlign: 'center',
    lineHeight: 1.2
  }
};

export default GlassesSelector;
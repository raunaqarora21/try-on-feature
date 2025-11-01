const Controls = ({ isMirrored, onToggleMirror }) => {
  return (
    <div style={styles.container}>
      <button onClick={onToggleMirror} style={styles.button}>
        <span style={styles.icon}>ðŸª©</span>
        <span style={styles.label}>{isMirrored ? 'Mirror Off' : 'Mirror On'}</span>
      </button>
    </div>
  );
};

const styles = {
  container: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 20,
  },
  button: {
    background: 'rgba(0, 0, 0, 0.7)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    borderRadius: 12,
    padding: '10px 15px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    backdropFilter: 'blur(10px)',
    transition: 'all 0.2s',
  },
  icon: {
    fontSize: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
  },
};

export default Controls;
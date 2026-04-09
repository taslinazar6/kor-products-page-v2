export default function TechStack() {
  return (
    <div style={{
      width: '100%',
      background: '#FFFFFF',
      marginTop: '-160px',
    }}>
      <div style={{
        position: 'relative',
        width: '100%',
        paddingBottom: '60%',
        overflow: 'hidden',
      }}>
        <img
          src="/Tech Stack/KOR Tech Stack.png"
          alt="KOR Tech Stack"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(1.2)',
            width: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
        <h2 style={{
          position: 'absolute',
          top: '60px',
          left: 0,
          right: 0,
          fontFamily: "'Reckless', Georgia, serif",
          fontSize: '56px',
          fontWeight: 500,
          color: '#080808',
          textAlign: 'center',
          letterSpacing: '0.01em',
          margin: 0,
        }}>
          KOR Tech Stack
        </h2>
      </div>
    </div>
  )
}

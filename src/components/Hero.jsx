export default function Hero() {
    return (
      <section id="home" style={{ padding: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Hi, I’m Blaise! 👋</h1>
        <p style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>
          I build cool and interactive web projects.
        </p>
        <a 
          href="#projects"
          style={{
            display: 'inline-block',
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#0070f3',
            color: 'white',
            borderRadius: '5px'
          }}
        >
          View My Work
        </a>
      </section>
    );
  }
  
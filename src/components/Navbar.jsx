export default function Navbar() {
    return (
      <nav style={{ padding: '1rem', backgroundColor: '#333', color: 'white' }}>
        <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none' }}>
          <li><a href="#home" style={{ color: 'white' }}>Home</a></li>
          <li><a href="#projects" style={{ color: 'white' }}>Projects</a></li>
          <li><a href="#about" style={{ color: 'white' }}>About</a></li>
          <li><a href="#contact" style={{ color: 'white' }}>Contact</a></li>
        </ul>
      </nav>
    );
  }
  
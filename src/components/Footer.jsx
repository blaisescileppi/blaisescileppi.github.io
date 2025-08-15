export default function Footer() {
    return (
      <footer style={{
        padding: '1rem',
        textAlign: 'center',
        backgroundColor: '#333',
        color: 'white',
        marginTop: '2rem'
      }}>
        <p>© {new Date().getFullYear()} Blaise Scileppi. All rights reserved.</p>
      </footer>
    );
  }
  
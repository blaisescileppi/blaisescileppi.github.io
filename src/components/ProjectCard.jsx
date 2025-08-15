export default function ProjectCard({ title, description, tech, link }) {
    return (
      <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '1rem',
        margin: '1rem',
        maxWidth: '300px'
      }}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p><strong>Tech:</strong> {tech}</p>
        <a href={link} target="_blank" rel="noopener noreferrer">
          View Project
        </a>
      </div>
    );
  }
  
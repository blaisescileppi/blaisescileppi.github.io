// if  Projects.jsx is empty nothing is telling project cards how to be arranged
import React from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css'; // optional if you want to keep styling separate

function Projects() {
  return (
    <div className="projects-container">
      <ProjectCard title="Project 1" description="Cool project" />
      <ProjectCard title="Project 2" description="Another cool project" />
      <ProjectCard title="Project 3" description="Yet another cool project" />
    </div>
  );
}

export default Projects;

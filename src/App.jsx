import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <section>
        <h2>Projects</h2>
        <ProjectCard 
          title="Stock Comparison Tracker" 
          description="An app that tracks stock tickers and compares them to past prices." 
          tech="JavaScript, JSX, React, CSS" 
          link="https://github.com/blaisescileppi/Stock-Ticker-App"
        />
        <ProjectCard 
          title="Medical Survey Dashboard" 
          description="Summer 2025 CS Internship: A dashboard interface displaying key metrics from the survey system.
          The dashboard includes three widgets, each designed to provide a quick, high-level overview of specific data points." 
          tech="React, C++" 
          link="https://github.com/blaisescileppi/Survery-Summary-Dashboard"
        />
        <ProjectCard 
          title="DegreeBetter: Student Advising" 
          description="An app that does something amazing." 
          tech="Java, FXML, JSON, SCRUM, UML diagrams" 
          link="https://github.com/sdstone27/BatDuckHamsterDolphinTurtle-WithFrontEnd"
        />
        <ProjectCard
          title="Block Chain Personal Project" 
          description="An app that does something amazing." 
          tech="React, CSS" 
          link="https://github.com/username/project"
        />
      </section>
      <Footer />
    </div>
  );
}

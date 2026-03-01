import './App.css';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import projects from './data/projects';

function App() {
  return (
    <>
      <ThemeToggle />
      <Header projectCount={projects.length} />
      <div className="grid">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
      <Footer />
    </>
  );
}

export default App;

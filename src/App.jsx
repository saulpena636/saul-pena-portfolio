import './App.css'
import Navbar from './components/navbar/Navbar';
import Contact from './sections/contact/Contact';
import Experience from './sections/experience/Experience';
import Hero from './sections/Hero/hero';
import Projects from './sections/projects/Projects';
import Stack from './sections/stack/Stack';


function App() {

  return (
    <main className="fullpage">
      <Navbar />
      <Hero />
      <Stack />

      <Projects />

      <Experience />

      <Contact />
    </main>
  )
}

export default App

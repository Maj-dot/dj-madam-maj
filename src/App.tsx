import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Music from "./sections/Music";
import Experience from "./sections/Experience";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Music />
        <Experience />
      </main>
    </>
  );
}

export default App;
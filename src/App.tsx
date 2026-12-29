import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Music from "./sections/Music";
import Experience from "./sections/Experience";
import Booking from "./sections/Booking";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Music />
        <Experience />
        <Booking />
      </main>

      <Footer />
    </>
  );
}

export default App;
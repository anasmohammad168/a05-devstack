import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import Hero from "./components/shared/Hero";
import TechList from "./components/shared/TechList";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <main>
        <TechList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
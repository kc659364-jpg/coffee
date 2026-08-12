import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CoffeeMenu from "./components/CoffeeMenu";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#eee8dc]">
      <Navbar />

      <main>
        <Hero />

        <Features />

        <CoffeeMenu />

        <Reviews />
      </main>

      <Footer />
    </div>
  );
};

export default App;
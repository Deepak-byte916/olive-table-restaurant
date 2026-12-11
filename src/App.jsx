
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Contact from "./components/Contact";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";


import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Menu/>
      <Reservation/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;

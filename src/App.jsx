import { useState, useEffect } from "react";
import "./index.css";

import Navbar   from "./Components/Navbar";
import Hero     from "./Components/Hero";
import Features from "./Components/Features";
import About    from "./Components/About";
import Footer   from "./Components/Footer";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Navbar scrolled={scrolled} />
      <Hero />
      <Features />
      <About />
      <Footer />
    </>
  );
}

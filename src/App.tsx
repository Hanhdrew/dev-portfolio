import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Carousel } from "./components/Carousel";
import { AboutMe } from "./components/Aboutme";

import "./App.css";

export function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Carousel />
        <AboutMe />
      </main>
    </>
  );
}

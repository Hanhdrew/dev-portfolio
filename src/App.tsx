import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Carousel } from "./components/Carousel";

import "./App.css";

export function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Carousel />
      </main>
    </>
  );
}

import About from "./components/about";
import Appearances from "./components/appearances";
import Contact from "./components/contact";
import Hero from "./components/hero";
import OpenSource from "./components/open-source";

export default function Home() {
  return (
    <div className="min-h-svh">
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <OpenSource />
        <Appearances />
        <Contact />
      </main>
    </div>
  );
}

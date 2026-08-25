import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

import {
  Header,
  Hero,
  About,
  Skills,
  Projects,
  Contact,
  Footer,
} from "../components";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Main = () => {
  return (
    <div className="bg-[#f1eddd] relative">
      <Header />

      <main className="bg-[#f1eddd] mb-55">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Main;

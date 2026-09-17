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
import ContactTwo from "../components/ContactTwo";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Main = () => {
  return (
    <div className="bg-[#f1eddd] relative">
      <Header />

      <main className="bg-[#f1eddd] mb-100">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        {/* <ContactTwo /> */}
      </main>

      <Footer />
    </div>
  );
};

export default Main;

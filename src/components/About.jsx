import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ThreeDText } from ".";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 0px)", () => {
      gsap.set("#about", {
        width: "91%",
      });

      const tween = gsap.to("#about", {
        width: "100%",
        borderRadius: "0px",
        duration: 0.5,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play reverse play reverse",
          scrub: true,
        },
      });

      return () => tween.ScrollTrigger?.kill();
    });

    ScrollTrigger.refresh();

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen sm:h-screen w-[91%] px-6 sm:px-10 md:px-14 lg:px-25 flex items-center justify-center bg-[#212121] rounded-3xl mx-auto py-16 sm:py-0"
    >
      <div className="w-full sm:h-[80%] relative flex flex-col sm:block gap-8 sm:gap-0">
        <div className="max-w-full sm:max-w-70">
          <ThreeDText className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white text-center sm:text-left px-0 lg:px-0">
            about me.
          </ThreeDText>
        </div>

        <div className="w-full sm:absolute sm:left-[36%] sm:top-[10%] sm:max-w-md md:left-[40%] lg:top-[15%] lg:max-w-3xl py-0 sm:p-7 lg:py-10">
          <p
            className="px-0 sm:px-4 lg:px-6 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 lg:leading-10 text-white/50 text-center sm:text-left tracking-wider"
            style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
          >
            I’m a self-taught software developer passionate about building
            clean, efficient, and user-friendly web applications. My journey
            into software development began with curiosity and a drive to
            create, leading me to build hands-on projects and continuously
            strengthen my skills in HTML, CSS, JavaScript, React, Tailwind CSS,
            Next.js, Node.js, Express.js, and MongoDB.
            <span className="mt-3 block">
              I enjoy solving problems through code, learning new technologies,
              and continuously improving my craft to build reliable and
              impactful software.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

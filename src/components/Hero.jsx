import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

import { Background } from ".";

export default function Hero() {
  const nameRef = useRef();
  const paraRef = useRef();
  const sectionRef = useRef();

  useGSAP(
    () => {
      document.fonts.ready.then(() => {
        gsap.set(".split", { opacity: 1 });
        gsap.set(paraRef.current, { opacity: 0, y: 24 });

        const master = gsap.timeline();

        SplitText.create(".split", {
          type: "word,lines",
          linesClass: "line",
          autoSplit: true,
          mask: "lines",
          onSplit: (self) => {
            const linesTween = gsap.from(self.lines, {
              duration: 0.7,
              yPercent: 100,
              opacity: 0,
              stagger: 0.1,
              ease: "expo.out",
            });
            master.add(linesTween, 0);
            return linesTween;
          },
        });

        master.to(
          paraRef.current,
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          0.55,
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <Background>
      <section
        ref={sectionRef}
        className="relative h-screen w-full px-5 sm:px-8 md:px-12 lg:px-25 flex items-center justify-center overflow-hidden"
      >
        <div className="h-full w-full flex items-center justify-center flex-col gap-6 sm:gap-8 lg:gap-10 md:gap-12 text-center">
          <div
            ref={nameRef}
            className="split max-w-xs xs:max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-5xl"
            style={{ opacity: 0 }}
          >
            <p
              className="mb-1 text-2xl text-[#212121] sm:text-3xl text-left"
              style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
            >
              Hello, I&rsquo;m
            </p>

            <h1 className="leading-tight text-[#212121] text-4xl sm:text-6xl lg:text-9xl font-titan-one">
              Riktam Nandi
            </h1>
          </div>

          <p
            ref={paraRef}
            className="max-w-md text-base leading-relaxed text-[#212121]/70 sm:max-w-3xl sm:text-lg"
            style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
          >
            Passionate Software Developer building fast, scalable, and
            user-centric web applications using modern technologies, clean
            architecture, and maintainable code.
          </p>
        </div>
      </section>
    </Background>
  );
}

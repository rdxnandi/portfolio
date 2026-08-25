import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

import { Background } from "..";
import { useRef } from "react";

export default function Hero() {
  const nameRef = useRef();

  useGSAP(() => {
    document.fonts.ready.then(() => {
      gsap.set(".split", { opacity: 1 });

      let split;
      SplitText.create(".split", {
        type: "word,lines",
        linesClass: "line",
        autoSplit: true,
        mask: "lines",
        onSplit: (self) => {
          split = gsap.from(self.lines, {
            duration: 0.7,
            yPercent: 100,
            opacity: 0,
            stagger: 0.1,
            ease: "expo.out",
          });
          return split;
        },
      });
    });
  });

  return (
    <Background>
      <section className="h-screen w-full px-5 sm:px-8 md:px-12 lg:px-25 flex items-center justify-center relative">
        <div className="h-full w-full flex items-center justify-center flex-col gap-6 sm:gap-8 lg:gap-10 md:gap-12">
          <div className="max-w-xs xs:max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-5xl">
            <h1 className="split text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-wider text-center text-[#212121] font-extrabold leading-[1.1]">
              Hello, I’m
              <br />
              <span ref={nameRef} className="relative">
                Riktam Nandi
                <span className="absolute bg-[#f5c527] bottom-0 left-0 w-full h-2" />
              </span>
            </h1>
          </div>

          <div className="max-w-xs xs:max-w-sm sm:max-w-lg md:max-w-4xl">
            <p className="split text-base sm:text-lg md:text-xl font-semibold tracking-wider text-center text-[#212121]/75">
              Passionate Software Developer building fast, scalable, and
              user-centric web applications using modern technologies, clean
              architecture, and maintainable code.
            </p>
          </div>
        </div>
      </section>
    </Background>
  );
}

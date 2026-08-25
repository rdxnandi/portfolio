import { useGSAP } from "@gsap/react";
import Background from "./Background";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Practice = () => {
  const nameRef = useRef();
  const floatingRef = useRef([]);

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

      // Animated gradient underline on name
      const underline = nameRef.current?.querySelector(".name-underline");
      if (underline) {
        gsap.from(underline, {
          width: "0%",
          delay: 1,
          duration: 1.2,
          ease: "power2.out",
        });

        gsap.to(underline, {
          backgroundPosition: "200% center",
          duration: 2,
          delay: 2,
          repeat: -1,
          ease: "linear",
        });
      }

      // Floating elements animation
      floatingRef.current.forEach((el, index) => {
        gsap.to(el, {
          y: -20,
          opacity: 0.6,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Hover effect on name
      if (nameRef.current) {
        nameRef.current.addEventListener("mouseenter", () => {
          gsap.to(nameRef.current, {
            scale: 1.05,
            duration: 0.3,
            ease: "back.out",
          });
        });

        nameRef.current.addEventListener("mouseleave", () => {
          gsap.to(nameRef.current, {
            scale: 1,
            duration: 0.3,
            ease: "back.out",
          });
        });
      }
    });
  });

  return (
    <Background>
      <section className="h-screen w-full px-5 sm:px-8 md:px-12 lg:px-25 flex items-center justify-center relative overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            ref={(el) => (floatingRef.current[0] = el)}
            className="absolute top-20 left-10 w-32 h-32 rounded-full border-2 border-[#f5c527]/20 opacity-30"
          />
          <div
            ref={(el) => (floatingRef.current[1] = el)}
            className="absolute bottom-32 right-8 w-24 h-24 rounded-full border-2 border-[#f5c527]/15 opacity-20"
          />
          <div
            ref={(el) => (floatingRef.current[2] = el)}
            className="absolute top-1/3 right-16 w-16 h-16 bg-[#f5c527] rounded-full opacity-10"
          />
          <div
            ref={(el) => (floatingRef.current[3] = el)}
            className="absolute bottom-20 left-1/4 w-20 h-20 rounded-full border border-[#f5c527]/25 opacity-25"
          />
        </div>

        {/* Content */}
        <div className="relative h-full w-full flex flex-col items-center justify-center gap-6 sm:gap-8 lg:gap-10 z-10">
          {/* Code comment eyebrow */}
          <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-[#212121]/40 uppercase">
            // portfolio / hero
          </p>

          {/* Accent line top */}
          <div className="w-12 sm:w-16 h-1 bg-[#f5c527] rounded-full" />

          {/* Main heading with gradient underline */}
          <div className="max-w-xs xs:max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-5xl">
            <h1 className="split text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-wider text-center text-[#212121] font-extrabold leading-[1.1]">
              Hello, I'm
              <br />
              <span
                ref={nameRef}
                className="relative inline-block mt-2 cursor-pointer transition-transform duration-300"
              >
                Riktam Nandi
                {/* Animated gradient underline */}
                <span
                  className="name-underline absolute -bottom-3 sm:-bottom-4 left-0 h-1.5 sm:h-2 rounded-full bg-linear-to-r from-[#f5c527] via-[#f5c527] to-transparent"
                  style={{
                    backgroundSize: "200% 100%",
                  }}
                />
              </span>
            </h1>
          </div>

          {/* Single line description */}
          <div className="max-w-xs xs:max-w-sm sm:max-w-lg md:max-w-2xl">
            <p className="split text-base sm:text-lg md:text-xl font-medium tracking-wider text-center text-[#212121]/75">
              Passionate developer building fast, responsive, and user-centric
              websites with modern technologies and clean code.
            </p>
          </div>

          {/* Accent line bottom with split animation */}
          <div className="flex items-center gap-3 mt-2">
            <div className="w-8 sm:w-12 h-1 bg-[#f5c527] rounded-full" />
            <span className="text-xs sm:text-sm font-mono text-[#212121]/30">
              ◆
            </span>
            <div className="w-8 sm:w-12 h-1 bg-[#f5c527] rounded-full" />
          </div>

          {/* Status badge */}
          <div className="mt-6 sm:mt-8 flex items-center gap-2 px-4 py-2 border-2 border-[#f5c527]/40 rounded-full">
            <span className="w-2 h-2 bg-[#f5c527] rounded-full animate-pulse" />
            <p className="text-xs sm:text-sm font-mono tracking-widest text-[#212121]/60 uppercase">
              Available for work
            </p>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 flex flex-col items-center gap-2">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#212121]/40">
              Scroll
            </p>
            <div className="w-px h-6 bg-[#212121]/30 animate-pulse" />
          </div>
        </div>
      </section>
    </Background>
  );
};

export default Practice;

import { useEffect, useRef, useState } from "react";

import { Logo } from "..";
import { menuItems, socialItems } from "../../../constants";
import gsap from "gsap";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const overlayRef = useRef();
  const linkRef = useRef([]);
  const socialLinksRef = useRef([]);
  const tl = useRef();
  const prevScrollY = useRef(0);

  const toggleMenu = () => {
    setIsAnimating(true);
    setIsOpen(!isOpen);

    setTimeout(() => {
      setIsAnimating(false);
    }, 800);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > prevScrollY.current && currentY > 100) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      prevScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, {
        yPercent: -100,
      });
      gsap.set(linkRef.current, { y: 50, opacity: 0, scale: 0.5 });
      gsap.set(socialLinksRef.current, { y: 50, opacity: 0, scale: 0.5 });

      tl.current = gsap.timeline({
        paused: true,
        onComplete: () => setIsAnimating(false),
        onReverseComplete: () => setIsAnimating(false),
      });

      tl.current
        .to(overlayRef.current, {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.inOut",
        })
        .to(
          linkRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .to(socialLinksRef.current, {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isOpen]);

  return (
    <header
      className={`fixed w-full flex items-center justify-between h-17.5 sm:h-22.5 px-4 sm:px-6 lg:px-15 z-15 transition-transform duration-500 ${showHeader ? "translate-y-0" : "-translate-y-full"}`}
    >
      {/* Logo */}
      <Logo />

      {/* Menu Button */}
      <div
        onClick={toggleMenu}
        className={`cursor-pointer z-60 text-sm sm:text-base lg:text-lg text-[#212121] font-bold border-2 border-[#212121] rounded-full px-4 py-1.5 sm:px-5 sm:py-2 hover:bg-[#f5c527] transition-colors duration-300 ${isOpen ? "text-[#f3f3f3] border-[#f3f3f3]" : undefined}`}
      >
        {isOpen ? "Close" : "Menu"}
      </div>

      {/* Full screen overlay */}
      <div
        ref={overlayRef}
        className="fixed top-0 left-0 w-full h-screen bg-[#212121] z-50 overflow-y-auto pointer-events-auto"
      >
        {/* Navigation Content */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center lg:justify-start min-h-screen px-6 sm:px-8 py-24 lg:py-6 gap-12 lg:gap-0">
          {/* Navigation links */}
          <nav className="flex flex-col items-center lg:items-start space-y-3 sm:space-y-4 lg:space-y-6">
            {menuItems.map((item, index) => (
              <div key={index} ref={(el) => (linkRef.current[index] = el)}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center py-1.5 sm:py-2 lg:py-3 px-3 sm:px-4 lg:px-6 focus:outline-none"
                >
                  <span className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold relative z-10 font-spacial-gothic text-white tracking-wider text-center">
                    {item.label}
                  </span>
                </a>
              </div>
            ))}
          </nav>

          <div className="flex flex-row flex-wrap lg:flex-col gap-4 sm:gap-5 lg:gap-6 justify-center lg:absolute lg:bottom-25 lg:right-10">
            {socialItems.map((item, index) => (
              <a
                ref={(el) => (socialLinksRef.current[index] = el)}
                key={index}
                href={item.href}
                className="text-white font-spacial-gothic tracking-wider text-base sm:text-lg lg:text-2xl relative w-fit after:absolute after:w-0 after:h-0.5 after:bg-white after:bottom-0 after:right-0 after:transition-all after:duration-200 hover:after:w-full hover:after:left-0 focus:outline-none"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

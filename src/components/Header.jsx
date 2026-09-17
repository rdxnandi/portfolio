import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { Logo } from ".";
import { menuItems, socialItems } from "../../constants";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const headerRef = useRef(null);
  const overlayRef = useRef(null);
  const linkRefs = useRef([]);
  const contactRef = useRef(null);
  const tl = useRef(null);

  const prevScrollY = useRef(0);
  const lockedScrollY = useRef(0);
  const pendingScrollTarget = useRef(null);

  const scrollToSection = (target) => {
    const headerHeight = headerRef.current?.offsetHeight ?? 0;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.startsWith("#") ? href.slice(1) : null;
    const target = id ? document.getElementById(id) : null;
    pendingScrollTarget.current = target || null;
    toggleMenu();
  };

  const toggleMenu = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsOpen((v) => !v);
  };

  // Hide header on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (!isOpen) {
        setShowHeader(y < prevScrollY.current || y < 120);
      }
      prevScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Lock body scroll while overlay is open
  useEffect(() => {
    if (isOpen) {
      lockedScrollY.current = window.scrollY;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Build the GSAP timeline once
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, { clipPath: "inset(0 0 100% 0)" });
      gsap.set(linkRefs.current, { y: 60, opacity: 0 });
      gsap.set(contactRef.current, { y: 24, opacity: 0 });

      tl.current = gsap.timeline({
        paused: true,
        onComplete: () => setIsAnimating(false),
        onReverseComplete: () => {
          setIsAnimating(false);
          if (pendingScrollTarget.current) {
            scrollToSection(pendingScrollTarget.current);
            pendingScrollTarget.current = null;
          }
        },
      });

      tl.current
        .to(overlayRef.current, {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.7,
          ease: "power4.inOut",
        })
        .to(
          linkRefs.current,
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35",
        )
        .to(
          contactRef.current,
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.25",
        );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!tl.current) return;
    isOpen ? tl.current.play() : tl.current.reverse();
  }, [isOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 z-40 flex w-full items-center justify-between px-5 py-4 sm:px-8 sm:py-5 text-[#14201F] transition-[transform,background-color,border-color] duration-500 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled && !isOpen
            ? "bg-transparent border-b border-transparent"
            : "border-b border-transparent"
        } ${isOpen ? "text-[#EDEAE0]!" : ""}`}
      >
        <Logo isOpen={isOpen} />

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close index" : "Open index"}
          className={`relative z-50 flex items-center gap-2.5 rounded-full px-3.5 py-2 text-sm sm:text-base lg:text-lg font-bold transition-colors duration-300 hover:bg-[#f5c527] text-[#212121] border-2 border-[#212121] bg-white focus:outline-none cursor-pointer tracking-wider ${isOpen ? "border-[#f3f3f3] hover:text-[#212121]" : ""}`}
          style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </header>

      {/* Overlay panel */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-30 overflow-y-auto bg-[#212121]"
        aria-hidden={!isOpen}
      >
        <div className="flex min-h-full w-full max-w-6xl flex-col justify-between px-5 pb-10 pt-28 sm:px-4 sm:pt-32">
          <nav className="flex flex-col space-y-3 sm:space-y-4 lg:space-y-6">
            {menuItems.map((item, index) => (
              <a
                key={item.label}
                ref={(el) => (linkRefs.current[index] = el)}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center py-1.5 sm:py-2 lg:py-3 px-3 sm:px-4 lg:px-6 focus:outline-none"
              >
                <span className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold relative z-10 font-titan-one text-white tracking-wider text-center">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div
            ref={contactRef}
            className="flex flex-row flex-wrap lg:flex-col gap-4 sm:gap-5 lg:gap-6 justify-center lg:absolute lg:bottom-25 lg:right-10"
          >
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                className="text-white font-spacial-gothic tracking-wider text-base sm:text-lg lg:text-2xl relative w-fit after:absolute after:w-0 after:h-0.5 after:bg-white after:bottom-0 after:right-0 after:transition-all after:duration-200 hover:after:w-full hover:after:left-0 focus:outline-none"
                style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

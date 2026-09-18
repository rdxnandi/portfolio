const stack = [
  { label: "React", role: "Frontend" },
  { label: "Tailwind CSS", role: "Styling" },
  {
    label: "Appwrite",
    role: "Backend & Baas",
  },
  { label: "Redux", role: "State Management" },
  { label: "React Hook Form", role: "Form Management" },
  { label: "React Router DOM", role: "Routing" },
];

const Ecommerce = () => {
  return (
    <div className="min-h-screen w-full bg-[#f1eddd] text-[#212121] flex items-center justify-center px-6 sm:px-8 py-16 sm:py-20">
      <div className="w-full max-w-4xl">
        {/* Back link */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#212121]/60 hover:text-[#212121] transition-colors duration-200 mb-8 sm:mb-12 focus:outline-none focus-visible:right-2 focus-visible:ring-[#f5c527] rounded"
        >
          <span aria-hidden="true">←</span> All Projects
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
          <div className="order-2 lg:order-1">
            <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#212121]/50 mb-3 sm:mb-4">
              Project - 03
            </p>
            <h1 className="font-titan-one text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-wide mb-5 sm:mb-6">
              E-commerce
              <br />
              Site
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#212121]/75 max-w-md mb-8 sm:mb-10">
              A modern and responsive e-commerce platform with product browsing,
              search, filtering, cart management, authentication, and seamless
              user interactions. Build with React, Appwrite, Redux, and Tailwind
              CSS.
            </p>

            <div className="font-mono text-sm sm:text-base max-w-sm border-t-2 border-dashed border-[#212121]/30 pt-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#212121]/50 mb-4">
                Build Manifest
              </p>
              <ul className="flex flex-col gap-2.5">
                {stack.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    <span className="flex-1 border-b border-dotted border-[#212121]/25 -translate-y-0.75" />
                    <span className="text-[#212121]/50 text-xs sm:text-sm whitespace-nowrap">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between gap-4 mt-4 pt-4 border-t-2 border-dashed border-[#212121]/30 font-bold">
                <span>Status</span>
                <span className="flex-1 border-b border-dotted border-transparent" />
                <span>Live &amp; Responsive</span>
              </div>
            </div>

            <a
              href="https://stylekart-site.vercel.app/"
              target="_blank"
              className="group inline-flex border-2 border-[#212121] rounded-full px-6 sm:px-8 py-2.5 sm:py-3 items-center gap-3 mt-8 sm:mt-10 hover:bg-[#f5c527] transition-colors duration-300 focus:outline-none"
            >
              <span className="relative   font-bold text-sm sm:text-base tracking-wider group-hover:text-[#212121]">
                View Live Site
              </span>
              <span
                aria-hidden="true"
                className="text-lg transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-90 -rotate-2 hove:rotate-0 transition-transform duration-500 ease-out">
              <div
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 -top-8 sm:-top-10 w-px h-8 sm:h-10 bg-[#212121]/30"
              />

              <div className="relative bg-white border-2 border-[#212121] rounded-2xl p-3 sm:p-4 shadow-[6px_6px_0px_0px_rgba(33,33,33,1)]">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 -top-3 sm:-top-3.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#faf9f6] border-2 border-[#212121]"
                />
                <img
                  src="/images/e-commerce_site.png"
                  alt="E-commerce Site"
                  className="w-full rounded-lg border border-[#212121]/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 -left-2.5 sm:-left-3 -translate-y-1/2 w-5 h-5 rounded-full bg-[#faf9f6] border-2 border-[#212121]"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 -right-2.5 sm:-right-3 -translate-y-1/2 w-5 h-5 rounded-full bg-[#faf9f6] border-2 border-[#212121]"
                />
              </div>
              <p className="flex-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-center text-[#212121]/40 mt-4">
                Fig. 01 - Storefront
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ecommerce;

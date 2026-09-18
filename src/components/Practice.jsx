import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DoodleContactPage                                                  */
/*  Hand-drawn, sketchbook-style contact page. Sits ABOVE the footer   */
/*  in stacking order (z-10) with an opaque background so it covers    */
/*  the fixed footer while scrolling — and a bottom margin exactly the */
/*  footer's height, so scrolling into that margin reveals it.         */
/* ------------------------------------------------------------------ */
function DoodleContactPage({
  heading = "Say Hello!",
  subheading = "Got an idea, a question, or just want to doodle together? Drop a note below.",
  email = "hello@example.com",
  phone = "+1 (555) 010-0101",
  location = "Brooklyn, NY",
  onSubmit,
}) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
    setSent(true);
  };

  const wobbleBorder = "2.5px solid #2b2b2b";

  return (
    <div
      className="relative z-10 min-h-screen w-full px-4 py-12 md:py-20 mb-64 sm:mb-72 lg:mb-80"
      style={{
        fontFamily: "'Kalam', 'Comic Sans MS', cursive",
        background:
          "repeating-linear-gradient(#FFFDF7 0px, #FFFDF7 27px, #E9E4D3 28px), #FFFDF7",
        color: "#2b2b2b",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* header */}
        <div className="relative text-center mb-12">
          <span
            className="inline-block px-4 py-1 mb-4 text-xs uppercase tracking-widest bg-[#FDE9A0] -rotate-2"
            style={{
              border: wobbleBorder,
              borderRadius: "999px 20px 999px 20px",
            }}
          >
            contact
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 -rotate-1">
            {heading}
          </h1>
          <svg
            viewBox="0 0 300 14"
            className="w-56 h-3 mx-auto mb-4"
            preserveAspectRatio="none"
          >
            <path
              d="M2 9 C 50 2, 90 14, 150 7 S 250 2, 298 9"
              fill="none"
              stroke="#2b2b2b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="max-w-md mx-auto text-sm md:text-base text-[#4a4a4a]">
            {subheading}
          </p>

          {/* floating scribble */}
          <svg
            viewBox="0 0 60 40"
            className="absolute -top-4 right-4 w-12 h-10 opacity-70 hidden md:block"
          >
            <path
              d="M5 30 C 15 10, 25 35, 35 15 S 50 5, 55 20"
              fill="none"
              stroke="#2b2b2b"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* left: info card */}
          <div
            className="md:col-span-2 relative p-6 bg-[#FFF8E7] rotate-1 h-fit"
            style={{
              border: wobbleBorder,
              borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px",
              boxShadow: "6px 6px 0px 0px rgba(43,43,43,0.9)",
            }}
          >
            <div
              className="absolute -top-3 left-6 w-14 h-6 bg-[#C9F2D8]/90 -rotate-6"
              style={{ boxShadow: "1px 2px 2px rgba(0,0,0,0.15)" }}
            />
            <h2 className="text-xl font-bold mb-5">Find me here</h2>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <IconBadge Icon={Mail} bg="#FFD6D6" />
                <span>{email}</span>
              </li>
              <li className="flex items-center gap-3">
                <IconBadge Icon={Phone} bg="#C9F2D8" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <IconBadge Icon={MapPin} bg="#D6E4FF" />
                <span>{location}</span>
              </li>
            </ul>

            <div className="flex gap-3 mt-6"></div>

            {/* bottom scribble */}
            <svg
              viewBox="0 0 60 30"
              className="absolute -bottom-3 -right-2 w-14 h-7 opacity-80"
            >
              <path
                d="M4 20 C 10 5, 20 25, 28 10 S 45 3, 55 15"
                fill="none"
                stroke="#2b2b2b"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* right: form */}
          <div
            className="md:col-span-3 relative p-6 md:p-8 bg-[#FFFDF7] -rotate-1"
            style={{
              border: wobbleBorder,
              borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
              boxShadow: "6px 6px 0px 0px rgba(43,43,43,0.9)",
            }}
          >
            {sent ? (
              <div className="py-10 text-center">
                <p className="text-2xl font-bold mb-2 rotate-1">
                  Message sent! ✏️
                </p>
                <p className="text-sm text-[#4a4a4a]">
                  Thanks for scribbling my way — I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <DoodleField
                  label="Your name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jamie Doodle"
                />
                <DoodleField
                  label="Your email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jamie@example.com"
                />
                <DoodleField
                  label="Message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  textarea
                />

                <button
                  type="submit"
                  className="group flex items-center gap-2 px-5 py-2.5 font-bold bg-[#FFD6D6] hover:bg-[#ffc3c3] rotate-1 hover:rotate-0 transition-all"
                  style={{
                    border: wobbleBorder,
                    borderRadius: "999px 20px 999px 20px",
                    boxShadow: "3px 3px 0px 0px rgba(43,43,43,0.9)",
                  }}
                >
                  Send it off
                  <Send size={16} strokeWidth={2.5} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* curly bottom edge — bleeds down into the reveal margin so the
          page doesn't end in a hard straight line before the footer
          shows through. Tighter, more frequent curls than a plain wave. */}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="absolute left-0 -bottom-10 w-full h-20 pointer-events-none"
      >
        <path
          d="M0,35 C25,10 50,60 75,35 S125,10 150,35 S200,60 225,35 S275,10 300,35 S350,60 375,35 S425,10 450,35 S500,60 525,35 S575,10 600,35 S650,60 675,35 S725,10 750,35 S800,60 825,35 S875,10 900,35 S950,60 975,35 S1025,10 1050,35 S1100,60 1125,35 S1175,10 1200,35 L1200,80 L0,80 Z"
          fill="#FFFDF7"
        />
        <path
          d="M0,35 C25,10 50,60 75,35 S125,10 150,35 S200,60 225,35 S275,10 300,35 S350,60 375,35 S425,10 450,35 S500,60 525,35 S575,10 600,35 S650,60 675,35 S725,10 750,35 S800,60 825,35 S875,10 900,35 S950,60 975,35 S1025,10 1050,35 S1100,60 1125,35 S1175,10 1200,35"
          fill="none"
          stroke="#2b2b2b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* a couple of little spiral curls tucked into the wave for extra doodle flair */}
        <path
          d="M150,35 a 8 8 0 1 1 0.1 0"
          fill="none"
          stroke="#2b2b2b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M600,35 a 8 8 0 1 1 0.1 0"
          fill="none"
          stroke="#2b2b2b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M1050,35 a 8 8 0 1 1 0.1 0"
          fill="none"
          stroke="#2b2b2b"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function IconBadge({ Icon, bg, small = false, rotate = "-rotate-3" }) {
  const size = small ? "w-9 h-9" : "w-9 h-9";
  return (
    <div
      className={`flex items-center justify-center ${size} shrink-0 ${rotate}`}
      style={{
        background: bg,
        border: "2px solid #2b2b2b",
        borderRadius: "50% 45% 55% 50% / 55% 50% 45% 50%",
      }}
    >
      <Icon size={16} strokeWidth={2.5} className="text-[#2b2b2b]" />
    </div>
  );
}

function DoodleField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-bold">{label}</span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={textarea ? 4 : undefined}
        required
        className="w-full px-3 py-2 bg-[#FFFDF7] outline-none text-sm resize-none placeholder:text-[#a8a397] focus:bg-[#FFF8E7] transition-colors"
        style={{
          border: "2px dashed #2b2b2b",
          borderRadius: textarea ? "20px" : "999px 12px 999px 12px",
        }}
      />
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/*  Fixed to the viewport bottom, sent behind everything with -z-10.   */
/*  It never moves — the page content above simply has a matching      */
/*  amount of empty bottom margin, which is what reveals it.           */
/* ------------------------------------------------------------------ */
function Footer({
  menuItems,
  hello,
  middle = (
    <p className="whitespace-nowrap">©2026 Riktam. All rights reserved.</p>
  ),
}) {
  return (
    <footer className="w-full fixed bottom-0 left-0 -z-10 h-64 sm:h-72 lg:h-80 bg-[#212121] text-[#F1ECDF] border-t border-white/10">
      <div className="relative h-full flex items-end">
        <div className="p-5 sm:p-6 lg:p-7 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center sm:items-end gap-8 sm:gap-4">
            <div className="flex flex-col items-center sm:items-start gap-2">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="font-semibold text-sm sm:text-base hover:text-[#f5c527] transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* middle section — pass different content per page via
                the `middle` prop; defaults to the copyright line */}
            <div className="text-xs sm:text-sm text-center justify-self-center order-first sm:order-none">
              {middle}
            </div>

            <div aria-hidden="true" className="hidden sm:block" />
          </div>
        </div>

        {/* decorative image — absolute positions against the `relative`
            wrapper above, instead of jumping to the nearest positioned
            ancestor (often <body>) */}
        <img
          className="hidden sm:block absolute bottom-0 right-8 lg:right-16 w-32 lg:w-44 h-auto pointer-events-none select-none"
          src={hello}
          alt=""
        />
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/*  Wires the two together. Order in the DOM doesn't matter since both */
/*  are positioned elements, but keeping Contact first / Footer last   */
/*  mirrors visual (top-to-bottom) order.                              */
/* ------------------------------------------------------------------ */
export default function App() {
  const menuItems = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Work", href: "#" },
    { label: "Contact", href: "#" },
  ];

  // Swap this for your own imported asset, e.g. `import hello from "./hello.png"`
  const hello = "https://placehold.co/300x300/212121/f5c527?text=%E2%9C%8F";

  // On the contact page, the footer's middle section shows contact
  // details instead of the plain copyright line. Any other page that
  // renders <Footer /> without a `middle` prop still gets the default
  // copyright text.
  const contactPageMiddle = (
    <div className="space-y-0.5">
      <p className="font-semibold">Let's build something together</p>
      <a
        href="mailto:hello@example.com"
        className="hover:text-[#f5c527] transition-colors"
      >
        hello@example.com
      </a>
    </div>
  );

  return (
    <>
      <DoodleContactPage />
      <Footer menuItems={menuItems} hello={hello} middle={contactPageMiddle} />
    </>
  );
}

export { DoodleContactPage, Footer };

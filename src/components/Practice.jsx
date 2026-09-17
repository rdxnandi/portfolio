import { useState } from "react";
// import { Mail, Phone, MapPin, Send, Instagram, Twitter } from "lucide-react";

export default function DoodleContactPage({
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
      className="min-h-screen w-full px-4 py-12 md:py-20"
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
                {/* <IconBadge Icon={Mail} bg="#FFD6D6" /> */}
                <span>{email}</span>
              </li>
              <li className="flex items-center gap-3">
                {/* <IconBadge Icon={Phone} bg="#C9F2D8" /> */}
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3">
                {/* <IconBadge Icon={MapPin} bg="#D6E4FF" /> */}
                <span>{location}</span>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              {/* <IconBadge
                Icon={Instagram}
                bg="#FDE9A0"
                small
                rotate="-rotate-6"
              /> */}
              {/* <IconBadge Icon={Twitter} bg="#FDE9A0" small rotate="rotate-6" /> */}
            </div>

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
                  {/* <Send size={16} strokeWidth={2.5} /> */}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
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

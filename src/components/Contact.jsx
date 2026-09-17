import { useState } from "react";
import { ThreeDText } from ".";
import { socialItems } from "../../constants";
import { SendToBack } from "lucide";

export default function Contact({
  email = "hello@example.com",
  phone = "+1 (555) 010-0101",
  location = "Brooklyn, NY",
  onSubmit,
}) {
  const [form, setForm] = useState({
    email: "",
    message: "",
  });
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
    <section
      id="contact"
      className="min-h-screen w-full px-4 py-12 md:py-20"
      style={{
        fontFamily: "'Kalam', 'Comic Sans MS', cursive",
        color: "#2b2b2b",
      }}
    >
      <ThreeDText className="px-4 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-[#212121] text-center sm:px-8 sm:text-right lg:px-20 mb-10">
        Contact
      </ThreeDText>

      <div className="flex flex-col lg:flex-row justify-center gap-10 lg:gap-20">
        <div
          className="md:col-span-3 relative p-6 md:p-8 bg-white lg:w-[50%]"
          style={{
            border: wobbleBorder,
            borderRadius: "20px",
            boxShadow: "6px 6px 0px 0px rgba(43,43,43,0.9",
          }}
        >
          {sent ? (
            <div className="py-10 text-center">
              <p className="text-2xl font-bold mb-2 rotate-1">Message sent!</p>
              <p className="text-sm text-[#4a4a4a]">
                Thanks for scribbling my way — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <InputField
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jamie@example.com"
              />
              <InputField
                name="message"
                type="email"
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                textarea
              />

              <button
                type="submit"
                className="group flex items-center gap-2 px-5 py-2.5 font-bold transition-all cursor-pointer rounded-full hover:bg-[#f5c527]"
                style={{
                  border: wobbleBorder,
                }}
              >
                {/* <SendToBack /> */}
                Send it off
              </button>
            </form>
          )}
        </div>

        <div
          className="md:col-span-2 relative p-6 bg-white h-fit lg:w-[20%]"
          style={{
            border: wobbleBorder,
            borderRadius: "20px",
            boxShadow: "6px 6px 0px 0px rgba(43,43,43,0.9)",
          }}
        >
          <h2 className="text-xl font-bold mb-5">Find me here</h2>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span>{email}</span>
            </li>
            <li className="flex items-center gap-3">
              <span>{phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <span>{location}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function InputField({
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}) {
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className="block">
      <Tag
        name={name}
        type={textarea ? 4 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={textarea ? 4 : undefined}
        required
        className="w-full px-3 py-2 bg-white outline-none text-sm resize-none placeholder:text-[#a8a397] focus:bg-[#fff8e7] transition-colors"
        style={{
          borderBottom: textarea ? "" : "2px solid #2b2b2b",
        }}
      />
    </div>
  );
}

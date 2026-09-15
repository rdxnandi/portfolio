import { ThreeDText } from ".";
import { socialItems } from "../../constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col py-20 sm:py-10 lg:py-0"
    >
      <ThreeDText className="px-4 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-[#212121] text-center sm:px-8 sm:text-right lg:px-20">
        Contact
      </ThreeDText>

      <div className="flex w-full flex-1 flex-col justify-end px-4 pb-10 sm:px-8 sm:pb-14 lg:px-16 lg:pb-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8 sm:gap-10 lg:flex-row lg:items-end lg:gap-20">
          <div className="w-full rounded-3xl border-4 border-[#212121] bg-white sm:w-[85%] lg:w-[60%]">
            <form className="flex w-full flex-col gap-4 p-5 sm:w-[85%] sm:gap-6 sm:p-7 lg:w-[80%]">
              <input
                type="email"
                placeholder="enter email"
                className="border-b-2 border-[#212121] py-2.5 pl-3 text-[#212121] placeholder:text-base placeholder:font-semibold placeholder:tracking-wider placeholder:text-gray-500 focus:outline-none sm:py-3 sm:placeholder:text-lg"
              />
              <textarea
                placeholder="text message"
                className="resize-none py-3 pl-3 text-[#212121] placeholder:text-base placeholder:font-semibold placeholder:tracking-wider placeholder:text-gray-500 focus:outline-none sm:placeholder:text-lg"
                rows={4}
              />
              <button
                type="submit"
                className="mr-auto rounded-full border-4 border-[#f5c527] px-8 py-2.5 text-base font-bold tracking-wider text-[#f5c527] transition-colors duration-300 hover:bg-[#f5c527] hover:text-white focus:outline-none sm:px-10 sm:py-3 sm:text-lg"
              >
                Send
              </button>
            </form>
          </div>

          <div className="flex w-full flex-wrap justify-center gap-3 sm:w-[85%] sm:gap-4 lg:w-[20%] lg:flex-col">
            {socialItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="min-w-[45%] flex-1 rounded-xl bg-[#212121] py-4 text-center text-lg tracking-wider text-white sm:py-5 sm:text-xl lg:min-w-0 lg:py-7 lg:text-3xl"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

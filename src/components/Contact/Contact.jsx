import { ThreeDText } from "..";
import { socialItems } from "../../../constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col relative py-20 lg:p-0"
    >
      <ThreeDText className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-[#212121] text-center sm:text-right px-5 sm:px-8 lg:px-20 pt-6 sm:pt-10">
        Contact
      </ThreeDText>

      <div className="flex-1 w-full flex flex-col justify-end">
        <div className="w-full px-5 sm:px-8 pb-10 sm:pb-14 lg:pb-16">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-20 items-center lg:items-end justify-center">
            <div className="border-4 border-[#212121] rounded-3xl w-full sm:w-[85%] lg:w-[60%] bg-white">
              <form className="flex flex-col gap-4 sm:gap-6 p-5 sm:p-7 w-full sm:w-[85%] lg:w-[80%]">
                <input
                  type="email"
                  placeholder="enter email"
                  className="border-b-2 border-[#212121] pl-3 py-2.5 sm:py-3 text-[#212121] focus:outline-none placeholder:text-gray-500 placeholder:font-semibold placeholder:tracking-wider placeholder:text-base sm:placeholder:text-lg"
                />
                <textarea
                  placeholder="text message"
                  className="pl-3 pt-3 focus:outline-none resize-none text-[#212121] placeholder:text-gray-500 placeholder:font-semibold placeholder:tracking-wider placeholder:text-base sm:placeholder:text-lg"
                  rows={4}
                />
                <button
                  type="submit"
                  className="border-4 border-[#f5c527] text-[#f5c527] font-bold text-base sm:text-lg tracking-wider focus:outline-none px-8 sm:px-10 py-2.5 sm:py-3 rounded-full mr-auto hover:bg-[#f5c527] hover:text-white cursor-pointer transition-colors duration-300"
                >
                  Send
                </button>
              </form>
            </div>

            <div className="flex flex-rwo flex-wrap lg:flex-col gap-3 sm:gap-4 w-full sm:w-[85%] lg:w-[20%] justify-center">
              {socialItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="bg-[#212121] text-white text-center rounded-xl flex-1 min-w-[45%] lg:min-w-0 py-4 sm:py-5 lg:py-7 text-lg sm:text-xl lg:text-3xl tracking-wider"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

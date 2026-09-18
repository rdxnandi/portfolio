import { menuItems } from "../../constants";
import { Logo } from ".";

export default function Footer() {
  const text = "</>";

  return (
    <footer className="w-full fixed h-100 bg-[#212121] bottom-0 left-0 -z-10">
      <div className="h-full flex flex-col">
        <div className="p-5 sm:p-6 lg:p-7 w-full">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <h1 className="text-lg text-white">Quick links</h1>
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="font-semibold text-sm sm:text-base transition-colors duration-200 text-white/40"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-end pl-8 pb-5 h-full">
          <h1 className="text-white text-8xl tracking-wider font-titan-one">
            Riktam.
          </h1>
        </div>
      </div>
    </footer>
  );
}

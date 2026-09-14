import { menuItems } from "../../../constants";
import hello from "../../assets/hello.png";

export default function Footer() {
  const openScope = "{",
    closeScope = "}";

  return (
    <footer className="w-full fixed h-55 bottom-0 left-0 -z-1">
      <div className="h-full flex items-end">
        <div className="p-5 sm:p-6 lg:p-7 w-full">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-8 sm:gap-4">
            <svg
              className="absolute inset-0 w-full h-full font-titan-one"
              viewBox="0 0 1440 270"
              preserveAspectRatio="xMidYMax slice"
              aria-hidden="true"
            >
              <text
                x="200"
                y="300"
                fontWeight="700"
                fontSize="360"
                fill="#212121"
                opacity="0.07"
              >
                {openScope}
              </text>

              <text
                x="1000"
                y="300"
                fontWeight="700"
                fontSize="360"
                fill="#212121"
                opacity="0.07"
              >
                {closeScope}
              </text>
            </svg>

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

            <p className="text-xs sm:text-sm text-center sm:text-right whitespace-nowrap">
              ©2026 Riktam. All rights reserved.
            </p>

            <img
              className="size-45 absolute bottom-0 right-35"
              src={hello}
              alt=""
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

import { menuItems } from "../../../constants";

export default function Footer() {
  return (
    <footer className="w-full fixed h-55 bottom-0 left-0 -z-1">
      <div className="h-full flex items-end">
        <div className="p-5 sm:p-6 lg:p-7 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-8 sm:gap-4">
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
              ©2025 Riktam. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

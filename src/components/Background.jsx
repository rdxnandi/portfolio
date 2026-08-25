import { TwoDText } from ".";

export default function Background({ children }) {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <TwoDText
        text="</>"
        className="top-[8%] left-2 -rotate-15 sm:top-[10%] sm:left-4 md:top-1/4 md:left-10 lg:top-1/3 lg:left-20"
      />
      <TwoDText
        text="{}"
        className="hidden sm:block bottom-16 right-4 rotate-15 sm:bottom-20 sm:right-6 md:right-8 lg:right-10"
      />
      <TwoDText
        text="<>"
        className="top-[16%] right-4 -translate-y-1/2 -rotate-12 sm:top-[18%] sm:right-6 md:top-20 md:right-16 lg:top-20 lg:right-44"
      />
      <TwoDText
        text="[]"
        className="hidden sm:block bottom-16 left-1/2 -translate-x-1/2 rotate-6 sm:bottom-16 md:bottom-12 lg:bottom-10 lg:left-1/2"
      />

      <div className="z-10 w-full px-4">{children}</div>
    </div>
  );
}

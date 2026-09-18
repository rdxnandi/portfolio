import { Ellipsis } from "lucide-react";

export default function Card({ title, image, description, technologies }) {
  return (
    <div
      className="relative max-w-sm h-85 p-6 pt-8 bg-[#FFFDF7] text-[#2b2b2b] transition-transform duration-300"
      style={{
        fontFamily: "'Kalam', 'Comic Sans MS', cursive",
        border: "2.5px solid #2b2b2b",
        borderRadius: "20px",
        boxShadow: "6px 6px 0px 0px rgba(43,43,43,0.9)",
      }}
    >
      <div
        className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center justify-center w-15 h-15 bg-[#f5c527] -rotate-3"
        style={{
          border: "2.5px solid #2b2b2b",
          borderRadius: "100%",

          boxShadow: "3px 3px 0px 0px rgba(43,43,43,0.9)",
        }}
      >
        <img src={image} alt={title} className="size-5" />
      </div>

      <div className="flex items-center gap-3 mb-2">
        <h3 className="text-xl font-bold leading-snug">{title}</h3>
      </div>

      <p className="text-sm leading-relaxed">{description}</p>

      <div className="flex flex-wrap mt-7 gap-1.5 sm:gap-2 lg:gap-3">
        {technologies.slice(0, 5).map((technology, index) => (
          <p
            key={index}
            className="border border-[#212121] rounded-md text-[#212121] px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-1 sm:text-xs lg:px-3 lg:py-2 lg:text-sm"
          >
            {technology}
          </p>
        ))}
        {technologies.length > 5 && (
          <p className="border border-[#212121] rounded-md text-[#212121] px-2 py-0.5 text-[10px] sm:px-2 sm:py-1 sm:text-xs lg:px-4 lg:py-2 lg:text-sm flex items-center">
            <Ellipsis size={10} />
          </p>
        )}
      </div>
    </div>
  );
}

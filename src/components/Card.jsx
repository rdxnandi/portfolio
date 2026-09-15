export default function Card({
  title,
  image,
  description,
  technologies,
  className = "",
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute top-0 transform transition-all duration-500 ease-in-out w-50 h-90 sm:w-60 sm:h-100 md:w-70 md:h-110 lg:w-82.5 lg:h-125 flex items-center justify-center ${className}`}
    >
      <div className="relative h-full w-full">
        {/* Badge / icon */}
        <div className="absolute bg-[#212121] text-white rounded-full flex items-center justify-center z-10 w-14 h-14 -top-6 -left-6 border-4 sm:w-16 sm:h-16 sm:-top-7 sm:-left-7 sm:border-[6px] lg:w-25 lg:h-25 lg:-top-9 lg:-left-9 lg:border-8 border-transparent">
          <img
            src={image}
            alt={title}
            style={{ filter: "invert(1) brightness(2)" }}
            className="w-4.5 sm:w-5.5 lg:w-9"
          />
        </div>

        {/* Card body */}
        <div className="bg-[#212121] p-3 sm:p-4 lg:p-6 rounded-xl w-full h-full overflow-hidden relative flex flex-col items-center justify-center text-center">
          <h1 className="mb-5 sm:mb-6 lg:mb-8 font-bold tracking-widest text-base sm:text-lg lg:text-xl text-white">
            {title}
          </h1>
          <div className="flex flex-col gap-2 sm:gap-4 lg:gap-6 w-full min-h-0">
            <p className="tracking-wider text-white text-xs sm:text-sm lg:text-base overflow-y-auto flex-1 min-h-0 pr-1 scrollbar-thumb-[#f5c527]/60 scrollbar-track-transparent">
              {description}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 lg:gap-3">
              {technologies.map((technology, index) => (
                <p
                  key={index}
                  className="border border-white rounded-md text-white px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-1 sm:text-xs lg:px-3 lg:py-2 lg:text-sm"
                >
                  {technology}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

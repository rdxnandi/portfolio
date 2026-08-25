export default function TwoDText({ text = "", className = "" }) {
  return (
    <div
      className={`absolute font-extrabold tracking-wider font-titan-one text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl ${className}`}
    >
      <span
        className="absolute text-[#212121] -top-px -left-0.5 sm:-top-0.5 md:-left-1 lg:top-[-2.5px] lg:-left-1.25"
        aria-hidden="true"
      >
        {text}
      </span>
      <span className="text-[#f5c527]">{text}</span>
    </div>
  );
}

export default function Logo({ isOpen }) {
  const text = "</>";

  return (
    <div className="flex gap-2 items-center">
      <div
        className={`w-9 h-9 flex items-center justify-center rounded-md p-2 ${isOpen ? "bg-white" : "bg-[#212121]"}`}
      >
        <span
          className={`text-sm font-bold tracking-widest font-titan-one ${isOpen ? "text-[#212121]" : "text-white"}`}
        >
          {text}
        </span>
      </div>
      <h1
        className={`text-2xl tracking-wider font-titan-one ${isOpen ? "text-white" : "text-[#212121]"}`}
      >
        Riktam.
      </h1>
    </div>
  );
}

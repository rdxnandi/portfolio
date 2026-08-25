export default function Logo() {
  const text = "</>";

  return (
    <div className="flex gap-2 items-center">
      <div className="w-9 h-9 flex items-center justify-center rounded-md p-2 bg-[#212121]">
        <span className="text-sm font-bold text-white tracking-widest font-titan-one">
          {text}
        </span>
      </div>
      <h1 className="text-2xl tracking-wider font-titan-one text-[#212121]">
        Riktam.
      </h1>
    </div>
  );
}

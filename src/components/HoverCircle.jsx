import { useRef, useState } from "react";
import { useNavigate } from "react-router";

export default function HoverCircle({ children, className = "", to = "" }) {
  const [circle, setCircle] = useState({ visible: false, x: 0, y: 0 });

  const boxRef = useRef(null);

  const navigate = useNavigate();

  const handleMouseMove = (e) => {
    const rect = boxRef.current.getBoundingClientRect();
    setCircle((c) => ({
      visible: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }));
  };

  const handleMouseLeave = () => {
    setCircle((c) => ({ ...c, visible: false }));
  };

  const handleCircleClick = (e) => {
    e.stopPropagation();
    if (to) navigate(to);
  };

  return (
    <div
      ref={boxRef}
      className="relative group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {circle.visible && (
        <div
          className="absolute w-28 h-28 flex items-center justify-center border border-gray-300 rounded-full z-15 [transition:left_0.5s,top_0.5s] text-gray-300"
          style={{
            left: circle.x - 25,
            top: circle.y - 25,
          }}
          onClick={handleCircleClick}
        >
          View
        </div>
      )}

      <div className="absolute inset-0 bg-[#f5c527] scale-y-0 origin-bottom transition-transform duration-500 ease-in-out group-hover:scale-y-100 z-0" />

      <div
        className={`relative px-9 py-7 text-4xl z-10 group-hover:text-black transition-colors duration-300 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

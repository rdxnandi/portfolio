import { useState } from "react";

import { Card, ThreeDText } from "..";
import { skills } from "../../../constants";

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = skills.length;

  const getPosition = (index) => {
    const diff = (index - activeIndex + total) % total;

    switch (diff) {
      case 0:
        return "translate-x-0 scale-100 sm:scale-105 lg:scale-110 z-15";
      case 1:
        return "translate-x-[55%] scale-90 sm:translate-x-[65%] sm:scale-95 lg:translate-x-[75%] z-10";
      case 2:
        return "-translate-x-[55%] scale-90 sm:-translate-x-[65%] sm:scale-95 lg:-translate-x-[75%] z-10";
      default:
        return "opacity-0 pointer-event-none scale-90";
    }
  };

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <section id="skills" className="min-h-screen flex flex-col">
      <ThreeDText className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-[#212121] text-center sm:text-right px-5 sm:px-8 lg:px-20 pt-6 sm:pt-10">
        Skills
      </ThreeDText>

      <div className="flex-1 w-full h-95 sm:h-110 md:h-125 lg:h-150 flex flex-col items-center justify-center">
        <div className="w-full px-5 sm:px-8">
          <div className="relative w-full h-95 sm:h-110 md:h-125 lg:h-150 flex items-center justify-center">
            {skills.map((skill, index) => (
              <Card
                key={skill.id}
                title={skill.title}
                image={skill.image}
                description={skill.description}
                technologies={skill.technologies}
                className={`${getPosition(index)} cursor-pointer`}
                onClick={() => handleClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

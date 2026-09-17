import { Card, ThreeDText } from ".";
import { skills } from "../../constants";

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex flex-col py-10">
      <ThreeDText className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-[#212121] text-center sm:text-right px-5 sm:px-8 lg:px-20 pt-6 sm:pt-10 pb-10">
        Skills
      </ThreeDText>

      <div className="w-full flex flex-col items-center justify-center">
        <div className="w-full px-5 sm:px-8">
          <div className="w-full flex flex-wrap gap-10 items-center justify-center">
            {skills.map((skill) => (
              <Card
                key={skill.id}
                title={skill.title}
                image={skill.image}
                description={skill.description}
                technologies={skill.technologies}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

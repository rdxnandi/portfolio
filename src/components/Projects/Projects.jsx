import { ThreeDText, HoverCircle } from "..";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen lg:h-screen flex flex-col justify-between relative bg-[#212121] sm:py-0"
    >
      <ThreeDText className="font-bold text-white absolute text-4xl sm:text-6xl md:text-7xl lg:text-9xl px-5 sm:px-8 lg:px-20 pt-6 sm:pt-10">
        Projects
      </ThreeDText>

      <div className="w-full flex-1 flex flex-col justify-end">
        <HoverCircle
          className="border-t border-white text-white"
          to="/projects/task-manager"
        >
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Task Manager App
          </h1>
        </HoverCircle>
        <HoverCircle
          className="border-t border-white text-white"
          to="/projects/job_portal"
        >
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Job Portal
          </h1>
        </HoverCircle>
        <HoverCircle
          className="border-t border-white text-white"
          to="/projects/e-commerce"
        >
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            E-commerce Site
          </h1>
        </HoverCircle>
        <HoverCircle
          className="border-t border-white text-white"
          to="/projects/travel"
        >
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Travel Site
          </h1>
        </HoverCircle>
      </div>
    </section>
  );
}

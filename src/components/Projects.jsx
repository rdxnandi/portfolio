import { ThreeDText, HoverCircle } from ".";

export default function Projects() {
  const projects = [
    {
      to: "/projects/task-manager",
      title: "Task Manager App",
    },
    {
      to: "/projects/job_portal",
      title: "Job Portal",
    },
    {
      to: "/projects/e-commerce",
      title: "E-commerce Site",
    },
    {
      to: "/projects/travel",
      title: "Travel Site",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col relative bg-[#212121] overflow-hidden"
    >
      <ThreeDText className="font-bold text-white text-5xl sm:text-6xl md:text-7xl lg:text-9xl text-center lg:text-left px-5 sm:px-8 lg:px-20 pt-6 sm:pt-10">
        Projects
      </ThreeDText>

      <div
        className="w-full flex flex-1 justify-end flex-col mt-8 sm:mt-12 lg:mt-auto"
        style={{ fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}
      >
        {projects.map((project) => (
          <HoverCircle
            key={project.to}
            className="border-t border-white text-white relative"
            to={project.to}
            style={{ "--accent": project.accent }}
          >
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-0.75"
              style={{ background: "var(--accent)" }}
            />
            <div className="flex flex-col gap-1 px-4 sm:px-6 py-2 lg:py-0.5">
              <h1 className="text-xl xs:text-xl sm:text-3xl md:text-4xl lg:text-5xl sm:text-left">
                {project.title}
              </h1>
            </div>
          </HoverCircle>
        ))}
      </div>
    </section>
  );
}

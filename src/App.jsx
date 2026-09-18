import { Routes, Route } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Main from "./pages/Main";
import TaskManager from "./pages/All Projects/TaskManager";
import JobPortal from "./pages/All Projects/JobPortal";
import Ecommerce from "./pages/All Projects/Ecommerce";
import Travel from "./pages/All Projects/Travel";
// import Practice from "./components/Practice";
import AppTwo from "./components/Practice";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <>
      <div className="bg-[#f1eddd]">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/projects/task-manager" element={<TaskManager />} />
          <Route path="/projects/job_portal" element={<JobPortal />} />
          <Route path="/projects/e-commerce" element={<Ecommerce />} />
          <Route path="/projects/travel" element={<Travel />} />
        </Routes>
      </div>
      {/* <AppTwo /> */}
    </>
  );
};

export default App;

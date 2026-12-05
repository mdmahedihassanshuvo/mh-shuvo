import { createBrowserRouter, createHashRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../components/pages/Home";
import About from "../components/pages/About";
import Contact from "../components/pages/Contact";
import Projects from "../components/pages/Projects";
import ProjectDetail from "../components/pages/ProjectDetail";
import Blog from "../components/pages/Blog";
import NotFound from "../components/pages/NotFound";
const createRouter =
  import.meta.env.MODE === "ghpages" ? createHashRouter : createBrowserRouter;
export default createRouter([
  {
    element: <Main />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/projects", element: <Projects /> },
      { path: "/projects/:slug", element: <ProjectDetail /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <Blog /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Loader } from "../../components";

const Homepage = lazy(() => import("../pages/Homepage"));
const ProjectDetailsPage = lazy(() => import("../pages/ProjectDetailsPage"));

function AppRoutes() {
  return (
    <Suspense
      fallback={
        <section className="loader-wrapper">
          <Loader />
        </section>
      }
    >
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
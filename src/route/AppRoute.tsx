import { ComponentType, lazy, Suspense } from "react";
import { Box, CircularProgress } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import { PagePath, pages } from "../data/pages";

// A page added to data/pages.ts without a component here is a type error.
const pageComponents: Record<PagePath, ComponentType> = {
  "/": lazy(() => import("../views/home/Home")),
  "/about": lazy(() => import("../views/about/About")),
  "/projects": lazy(() => import("../views/projects/Projects")),
  "/contact": lazy(() => import("../views/contact/Contact")),
  "/cv": lazy(() => import("../views/cv/Cv")),
};
const NotFound = lazy(() => import("../views/notFound/NotFound"));

const routeFallback = (
  <Box sx={{ display: "flex", justifyContent: "center", py: 8, width: "100%" }}>
    <CircularProgress size={28} />
  </Box>
);

export default function AppRoute() {
  return (
    <Suspense fallback={routeFallback}>
      <Routes>
        {pages.map(({ path }) => {
          const Page = pageComponents[path];
          return <Route key={path} path={path} element={<Page />} />;
        })}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/texturina";
import "@fontsource-variable/instrument-sans";
import "@fontsource/geist-mono/400.css";
import "@fontsource/ubuntu/300.css";
import "@fontsource/ubuntu/400.css";
import "@fontsource/ubuntu/500.css";
import "@fontsource/ubuntu/700.css";
import theme from "./theme";
import App from "./App.jsx";
import "./index.css";
import "./components/redesign/redesign.css";
import { Home, Info, Projects, PhotoJournal } from "./sections";
import { PhotoSetRoute, ProjectSetRoute } from "./routes";

// The site is light only; ignore a dark preference saved by the previous design.
const lightOnly = { type: "localStorage", get: () => "light", set: () => {} };

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "info",
        element: <Info />,
      },
      {
        path: "projects",
        element: <Projects />,
      },
      {
        path: "photo",
        element: (
          <React.Suspense fallback={<div>Loading photos…</div>}>
            <PhotoJournal />
          </React.Suspense>
        ),
      },
      {
        path: "photo/:slug",
        element: (
          <React.Suspense fallback={<div>Loading photos…</div>}>
            <PhotoSetRoute />
          </React.Suspense>
        ),
      },
      {
        path: "projects/:slug",
        element: (
          <React.Suspense fallback={<div>Loading photos…</div>}>
            <ProjectSetRoute />
          </React.Suspense>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChakraProvider theme={theme} colorModeManager={lightOnly}>
      <MotionConfig reducedMotion="never">
        <RouterProvider router={router} />
      </MotionConfig>
    </ChakraProvider>
  </React.StrictMode>
);

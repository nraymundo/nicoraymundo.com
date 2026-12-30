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
import Work from "./components/redesign/Work.jsx";
import "./index.css";
import "./components/redesign/redesign.css";
import { Home, Info, Projects, PhotoJournal } from "./sections";
import { PhotoSetRoute, ProjectSetRoute } from "./routes";

// Dark by default (see theme.js). This storage key is separate from the previous
// design's, so only choices made with the new switch are picked up.
const themeStore = {
  type: "localStorage",
  get: (initial) => {
    try {
      return localStorage.getItem("theme") || initial;
    } catch {
      return initial;
    }
  },
  set: (value) => {
    try {
      localStorage.setItem("theme", value);
    } catch {
      // storage unavailable: the choice lasts until reload
    }
  },
};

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
        // the page behind each project and photo tile
        path: "work/:slug",
        element: <Work />,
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
    <ChakraProvider theme={theme} colorModeManager={themeStore}>
      <MotionConfig reducedMotion="never">
        <RouterProvider router={router} />
      </MotionConfig>
    </ChakraProvider>
  </React.StrictMode>,
);

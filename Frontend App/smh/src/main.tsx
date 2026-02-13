import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
// import 'bootstrap-icons/font/bootstrap-icons.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App.tsx";
import HomePage from "./pages/HomePage.tsx";
import AllMoviePage from "./pages/AllMoviePage.tsx";
import NotFound from "./pages/NotFound.tsx";
import MoviePage from "./pages/MoviePage.tsx";
import UploadPage from "./pages/UploadPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";

import "./index.css";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/movies",
        element: <AllMoviePage />,
      },
      {
        path: "/movie/:id",
        element: <MoviePage />,
      },
      {
        path: "/upload",
        element: <UploadPage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

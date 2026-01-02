import { StrictMode } from "react";
import './index.css'
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Trending from "./Components/Trending.jsx";
import Favorite from "./Components/Favorite.jsx";
import RootLayout from "../src/Roots/RootLayout.jsx";
import Home from "./Pages/Home.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "trending",
        Component: Trending,
      },

      {
        path: "favorite",
        Component: Favorite,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

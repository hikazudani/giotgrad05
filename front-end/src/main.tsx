import React, { StrictMode } from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import LoginPage from "./pages/LoginPage.tsx";

import "./index.css";
import SignUpPage from "./pages/SignUpPage.tsx";
import OverviewPage from "./pages/OverviewPage.tsx";
import SensoresPage from "./pages/SensoresPage.tsx"
import DispositivosPage from "./pages/DispositivosPage.tsx";
import ConfiguracoesPage from "./pages/ConfiguracoesPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/cadastrese",
    element: <SignUpPage />,
  },
  {
    path: "/overview",
    element: <OverviewPage />,
  },
  {
    path: "/sensores",
    element: <SensoresPage />,
  },
  {
    path: "/dispositivos",
    element: <DispositivosPage />,
  },
  {
    path: "/configuracoes",
    element: <ConfiguracoesPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

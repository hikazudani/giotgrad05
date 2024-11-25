import React, { StrictMode } from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import LoginPage from "./pages/LoginPage.tsx";

import "./index.css";
import SignUpPage from "./pages/SignUpPage.tsx";
import OverviewPage from "./pages/OverviewPage.tsx";
import SensoresPage from "./pages/SensoresPage.tsx";
import DispositivosPage from "./pages/DispositivosPage.tsx";
import ConfiguracoesPage from "./pages/ConfiguracoesPage.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";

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
    element: (
      <ProtectedRoute>
        <OverviewPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/sensores",
    element: (
      <ProtectedRoute>
        <SensoresPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dispositivos",
    element: (
      <ProtectedRoute>
        <DispositivosPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/configuracoes",
    element: (
      <ProtectedRoute>
        <ConfiguracoesPage />
      </ProtectedRoute>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

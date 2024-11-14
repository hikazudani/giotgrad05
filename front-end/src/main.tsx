import React, {StrictMode} from 'react'
import ReactDOM, { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import LoginPage from './pages/LoginPage.tsx';

import './index.css'
import SignUpPage from './pages/SignUpPage.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage/>,
  },
  {
    path: "/cadastrese",
    element: <SignUpPage/>,
  },
]);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)

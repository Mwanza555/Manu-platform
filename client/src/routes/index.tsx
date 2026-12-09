import { createBrowserRouter, Navigate } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import BusinessCardLayout from "../layouts/BusinessCardLayout";

import HomePage from "../pages/public/Home";
import AboutPage from "../pages/public/About";
import ContactPage from "../pages/public/Contact";

import LoginPage from "../pages/admin/Login";
import DashboardPage from "../pages/admin/Dashboard";

import CardPage from "../pages/Business-card/Card";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    hydrateFallbackElement: <PublicLayout loading />,
    children: [
      { path: "/", element: <HomePage /> },
      {
        path: "/portfolio",
        lazy: {
          Component: async () => (await import("../pages/public/Portfolio")).default,
        },
      },
      {
        path: "/portfolio/:slug",
        lazy: {
          Component: async () => (await import("../pages/public/Project")).default,
        },
      },
      { path: "/about", element: <AboutPage /> },
      {
        path: "/services",
        lazy: {
          Component: async () => (await import("../pages/public/Services")).default,
        },
      },
      { path: "/projects", element: <Navigate to="/portfolio" replace /> },
      { path: "/contact", element: <ContactPage /> },
    ],
  },

  {
    element: <BusinessCardLayout />,
    children: [
      {
        path: "/card",
        element: <CardPage />,
      },
    ],
  },

  {
    element: <AdminLayout />,
    children: [
      {
        path: "/admin/login",
        element: <LoginPage />,
      },
      {
        path: "/admin",
        element: <DashboardPage />,
      },
    ],
  },
]);

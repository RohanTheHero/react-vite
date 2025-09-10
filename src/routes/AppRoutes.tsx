import RootLayout from "@/layouts/RootLayout";
import Login from "@/pages/Auth/Login";
import ContactUs from "@/pages/ContactUs/ContactUs";
import Home from "@/pages/Home/Home";
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
const About = lazy(() => import("../pages/About/About"));
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />, //this is layout
      children: [
        { index: true, element: <Home /> },
        { path: "login", element: <Login /> },
        // Protected routes yaha group kar do
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "about",
              element: (
                <Suspense fallback={<div>Loading...</div>}>
                  <About />
                </Suspense>
              ),
            },
            { path: "contact", element: <ContactUs /> },
          ],
        },
      ],
    },
  ],
  {
    basename: import.meta.env.VITE_BASE_PATH || "/",
  }
);

export default router;

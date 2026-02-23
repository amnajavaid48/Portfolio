import AppLayout from "@/components/layout/AppLayout";
import AboutMe from "@/pages/AboutMe";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import Portfolio from "@/pages/Portfolio";
import Resume from "@/pages/Resume";
import Skills from "@/pages/Skills";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/", // Default path par hi main content dikhao
        element: (
          <>
            <Home />
            <AboutMe />
            <Skills />
            <Resume />
            <Portfolio />
            <Contact />
          </>
        ),
      },
    ],
  },
]);
export const AppRouter = () => {
  return <RouterProvider router={router} />;
};

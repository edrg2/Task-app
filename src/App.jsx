import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import CalendarPage from "./pages/CalendarPage";
import AccountPage from "./pages/AccountPage";

const router = createBrowserRouter([
  {
    // 需含 Layout 的 Pages
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "project", element: <ProjectPage /> },
      { path: "calendar", element: <CalendarPage /> },
      { path: "account", element: <AccountPage /> },
    ],
  },
  {
    /* 其餘不需用Layout放置此... */
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

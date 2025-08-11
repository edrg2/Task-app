import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import CalendarPage from "./pages/CalendarPage";
import AccountPage from "./pages/AccountPage";

// home-views
import TodayView from "./pages/home-views/TodayView";
import UpcomingView from "./pages/home-views/UpcomingView";
import ThisWeekView from "./pages/home-views/ThisWeekView";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        children: [
          { index: true, element: <Navigate to="today" replace /> },
          { path: "today", element: <TodayView /> },
          { path: "upcoming", element: <UpcomingView /> },
          { path: "this-week", element: <ThisWeekView /> },
        ],
      },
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

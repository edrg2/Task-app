import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/layout/Layout";
import TodayPage from "./pages/TodayPage";
import UpcomingPage from "./pages/UpcomingPage";
import ThisWeekPage from "./pages/ThisWeekPage";
import PersonalPage from "./pages/PersonalPage";
import TeamPage from "./pages/TeamPage";
import CalendarPage from "./pages/CalendarPage";
import AccountPage from "./pages/AccountPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/today" replace /> },
      { path: "today", element: <TodayPage /> },
      { path: "upcoming", element: <UpcomingPage /> },
      { path: "this-week", element: <ThisWeekPage /> },
      { path: "personal", element: <PersonalPage /> },
      { path: "team", element: <TeamPage /> },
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

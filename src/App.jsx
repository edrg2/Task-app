import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/layout/AppLayout";
import PageLayout from "./components/layout/PageLayout";

import TaskDetailBottomSheet from "./components/ui/TaskDetailBottomSheet";

import TaskViewPage from "./feature/home-view/TaskViewPage";
import ProjectListPage from "./feature/project/ProjectListPage";
import ProjectPage from "./feature/project/ProjectPage";
import CalendarPage from "./feature/calendar/CalendarPage";
import AccountPage from "./feature/account/AccountPage";

import { viewConfig, projectConfig } from "./utils/pagesConfig";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        // 預設為 今日Today 頁面
        { index: true, element: <Navigate to="/view/today" replace /> },

        // 主頁View Pages (Today, Upcoming, This Week, Done)
        {
          path: "view",
          element: <PageLayout />,
          handle: { config: viewConfig },
          children: [
            { index: true, element: <Navigate to="today" replace /> },
            {
              path: ":viewType",
              element: <TaskViewPage />,
            },
          ],
        },

        // 主題頁Project Pages (Personal, Team)
        {
          path: "project",
          element: <PageLayout />,
          handle: { config: projectConfig },
          children: [
            { index: true, element: <Navigate to="personal" replace /> },
            {
              path: ":projectType",
              element: <ProjectListPage />,
            },
            { path: ":projectType/:projectId", element: <ProjectPage /> },
          ],
        },
        { path: "calendar", element: <CalendarPage /> },
        { path: "account", element: <AccountPage /> },
      ],
    },
    {
      /* 其餘不需用Layout放置此... */
    },
  ],
  {
    basename: "/Task-app/", // <--- 在這裡設置 basename
  }
);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <TaskDetailBottomSheet />
    </>
  );
}

import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Chat } from "./pages/Chat";
import { Library } from "./pages/Library";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "chat",
        Component: Chat,
      },
      {
        path: "library",
        Component: Library,
      },
      {
        path: "settings",
        Component: Settings,
      },
    ],
  },
]);

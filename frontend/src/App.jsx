import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";

import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;

import { RouterProvider } from "react-router-dom";
import { Suspense } from "react";
import { router } from "./router";
import { Authprovider } from "../auth/auth.context";
import LoadingSpinner from "../shared/LoadingSpinner";

function App() {
  return (
    <Authprovider>
      <Suspense fallback={<LoadingSpinner />}>
        <RouterProvider router={router} />
      </Suspense>
    </Authprovider>
  );
}

export default App;

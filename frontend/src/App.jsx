import { Route, Routes } from "react-router-dom";
import { Show, RedirectToSignIn } from "@clerk/react";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import PricingPage from "./pages/PricingPage";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import Layout from "./components/Layout";

function ProtectedRoute({ children }) {
  return (
    <>
      <Show when="signed-in">{children}</Show>
      <Show when="signed-out">
        <RedirectToSignIn />
      </Show>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={"sign-in/*"} element={<SignInPage />} />
        <Route path={"sign-up/*"} element={<SignUpPage />} />
        <Route path={"pricing"} element={<PricingPage />} />
        <Route
          path={"dashboard"}
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;

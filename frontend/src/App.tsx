import { Navigate, Route, Routes } from "react-router-dom";
import { useAppState } from "./context/AppState";
import Categories from "./pages/Categories";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";

function DashboardGate() {
  const { profile, matched } = useAppState();
  if (!profile || !matched?.length) return <Navigate to="/scan" replace />;
  return <Dashboard />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/scan" element={<Onboarding />} />
      <Route path="/dashboard" element={<DashboardGate />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/AdminDashboard";
import AnalystDashboard from "./pages/AnalystDashboard";
import CitizenDashboard from "./pages/CitizenDashboard";
import ObserverPortal from "./pages/ObserverPortal"; //

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/analyst" element={<AnalystDashboard />} />
      <Route path="/citizen" element={<CitizenDashboard />} />
      <Route path="/observer" element={<ObserverPortal />} /> 
    </Routes>
  );
}

export default App;
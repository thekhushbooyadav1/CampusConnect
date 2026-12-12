import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import SavedOpportunities from "./pages/SavedOpportunities";
import ApplicationTracker from "./pages/ApplicationTracker";
import Admin from "./pages/Admin.jsx";

import NotFound from "./pages/NotFound";

import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/opportunities" element={<Opportunities />} />

          <Route path="/savedOpportunities" element={<SavedOpportunities />} />
          <Route path="/saved-opportunities" element={<SavedOpportunities />} />

          <Route path="/applicationtracker" element={<ApplicationTracker />} />
          <Route path="/application-tracker" element={<ApplicationTracker />} />
           <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
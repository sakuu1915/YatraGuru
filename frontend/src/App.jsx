import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SmartPlanner from "./pages/SmartPlanner";
import Results from "./pages/Results";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./pages/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./admin/AdminLayout";    
import AdminDashboard from "./admin/AdminDashboard";
import Users from "./admin/Users";
import DestinationInfo from "./pages/DestinationInfo"; 
import GuidePage from "./pages/GuidePage";
import Experiences from "./pages/Experiences";
import Journey from "./pages/Journey";
import ReviewSection from "./components/ReviewSection";





function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔥 ROUTES WITH NAVBAR */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<SmartPlanner />} />
          <Route path="/results" element={<Results />} />
          <Route path="/destination/:place" element={<DestinationInfo />} />
          <Route path="/guide/:slug" element={<GuidePage />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/reviews/:place" element={<ReviewSection />} />
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        </Route>
        

        
         {/* ADMIN LAYOUT (CONTAINS SIDEBAR + NAVBAR) */}
        <Route path="/admin" element={
          <ProtectedRoute  allowedRoles={["admin"]}>
            <AdminLayout/>
          </ProtectedRoute>
          }>

          {/* DEFAULT ADMIN PAGE */}
          <Route index element={<AdminDashboard />} />

          {/* USERS PAGE */}
          <Route path="users" element={<Users />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
export default App;
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      {/* 🔥 PAGE CONTENT */}
      <div className="pt-10">
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
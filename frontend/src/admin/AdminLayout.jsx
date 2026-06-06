import { useState } from "react";
import { FaBars, FaBell } from "react-icons/fa";

import Sidebar from "./Sidebar";

import Dashboard from "./AdminDashboard";
import Users from "./Users";
import AdminAddDestination from "./AdminAddDestination";
import AddFAQ from "./AddFAQ";
import Trips from "./Trips";
import Reviews from "./Reviews";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "users":
        return <Users />;
      case "trips":
        return <Trips />;
      case "reviews":
        return <Reviews />;
      case "add-destination":
        return <AdminAddDestination />;
      case "add-faq":
        return <AddFAQ />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar
        open={open}
        setOpen={setOpen}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* MAIN AREA */}
      <div
        className="
          flex-1
          flex flex-col
          md:ml-[300px]
          h-screen
          overflow-hidden
        "
      >
        {/* NAVBAR */}
        <div className="bg-white shadow px-6 py-3 flex items-center justify-between">
          <button
            className="md:hidden text-xl"
            onClick={() => setOpen(!open)}
          >
            <FaBars />
          </button>

          <h1 className="font-semibold capitalize">
            {activePage}
          </h1>

          <div className="flex items-center gap-4">
            <FaBell className="text-gray-600" />

            <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center">
              A
            </div>
          </div>
        </div>

        {/* PAGE CONTENT (ONLY THIS SCROLLS) */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
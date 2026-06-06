import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaChartLine,
  FaMapMarkedAlt,
  FaSignOutAlt,
  FaPlusCircle,
  FaStar,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar({
  open,
  setOpen,
  activePage,
  setActivePage,
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login");
  };

  const handleMenuClick = (page) => {
    setActivePage(page);

    if (window.innerWidth < 768) {
      setOpen(false);
    }
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-[300px]
          bg-gradient-to-b from-blue-900 to-blue-700
          text-white p-6
          overflow-y-auto
          transition-transform duration-300 shadow-2xl

          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-2xl font-bold">✈️ Admin Panel</h1>

          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* MENU */}
        <nav className="space-y-3">
          <MenuItem
            icon={<FaChartLine />}
            label="Dashboard"
            active={activePage === "dashboard"}
            onClick={() => handleMenuClick("dashboard")}
          />

          <MenuItem
            icon={<FaUsers />}
            label="Users"
            active={activePage === "users"}
            onClick={() => handleMenuClick("users")}
          />

          <MenuItem
            icon={<FaMapMarkedAlt />}
            label="Trips"
            active={activePage === "trips"}
            onClick={() => handleMenuClick("trips")}
          />

          <MenuItem
            icon={<FaStar />}
            label="Reviews"
            active={activePage === "reviews"}
            onClick={() => handleMenuClick("reviews")}
          />

          <MenuItem
            icon={<FaPlusCircle />}
            label="Add FAQs"
            active={activePage === "add-faq"}
            onClick={() => handleMenuClick("add-faq")}
          />

          <MenuItem
            icon={<FaPlusCircle />}
            label="Add Destination"
            active={activePage === "add-destination"}
            onClick={() => handleMenuClick("add-destination")}
          />

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 rounded-xl bg-red-500 hover:bg-red-600 transition-all mt-10 w-full"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </nav>
      </aside>
    </>
  );
}

/* MENU ITEM */
function MenuItem({ icon, label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 ${
        active
          ? "bg-white/20 scale-105"
          : "hover:bg-white/10 hover:scale-105"
      }`}
    >
      {icon}
      {label}
    </div>
  );
}
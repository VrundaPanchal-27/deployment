import { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  FolderKanban,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Users",
      icon: <Users size={20} />,
    },
    {
      name: "Projects",
      icon: <FolderKanban size={20} />,
    },
    {
      name: "Settings",
      icon: <Settings size={20} />,
    },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-white transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <h2 className="text-2xl font-bold">Admin</h2>

          <button
            onClick={() => setOpen(false)}
            className="md:hidden"
          >
            <X />
          </button>
        </div>

        <nav className="mt-6">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className="flex items-center gap-3 w-full px-6 py-4 hover:bg-slate-800 transition"
            >
              {item.icon}
              {item.name}
            </button>
          ))}

          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-6 py-4 hover:bg-red-600 transition mt-10"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </aside>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 md:hidden"
        />
      )}

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Navbar */}
        <header className="bg-white shadow flex items-center justify-between px-6 py-4">
          <button
            onClick={() => setOpen(true)}
            className="md:hidden"
          >
            <Menu size={28} />
          </button>

          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard
          </h1>

          <div className="font-semibold text-slate-700">
            Welcome Admin
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Users</h2>
              <p className="text-3xl font-bold mt-2">150</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Projects</h2>
              <p className="text-3xl font-bold mt-2">28</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Messages</h2>
              <p className="text-3xl font-bold mt-2">34</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Revenue</h2>
              <p className="text-3xl font-bold mt-2">$12K</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow mt-8 p-6">
            <h2 className="text-xl font-semibold mb-4">
              Dashboard Overview
            </h2>

            <div className="h-80 border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400">
              Your dashboard content goes here.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
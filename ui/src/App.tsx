import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { Chat } from "./pages/Chat";
import { TaskBoard } from "./pages/TaskBoard";
import { Members } from "./pages/Members";
import { Products } from "./pages/Products";
import { Alerts } from "./pages/Alerts";

const navItems = [
  { path: "/", label: "Dashboard" },
  { path: "/chat", label: "PM Chat" },
  { path: "/products", label: "Products" },
  { path: "/tasks", label: "Tasks" },
  { path: "/members", label: "Members" },
  { path: "/alerts", label: "Alerts" },
];

export function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <nav className="w-56 bg-white border-r border-gray-200 p-4 space-y-1">
        <h1 className="text-lg font-bold text-gray-900 mb-6 px-2">
          dept-pilot
        </h1>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-3 py-2 rounded-md text-sm ${
              location.pathname === item.path
                ? "bg-blue-50 text-blue-700 font-medium"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Main content */}
      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/products" element={<Products />} />
          <Route path="/tasks" element={<TaskBoard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/alerts" element={<Alerts />} />
        </Routes>
      </main>
    </div>
  );
}

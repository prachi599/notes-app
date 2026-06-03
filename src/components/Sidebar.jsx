import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-white border-r min-h-screen p-6 fixed left-0 top-0">
      <h1 className="text-xl font-bold mb-8">Notes App</h1>

      <nav className="space-y-3">
        <NavLink
          to="/notes"
          className={({ isActive }) =>
            `block p-3 rounded ${
              isActive ? "bg-blue-100 text-blue-600" : "text-gray-700"
            }`
          }
        >
          My Notes
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `block p-3 rounded ${
              isActive ? "bg-blue-100 text-blue-600" : "text-gray-700"
            }`
          }
        >
          Categories
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
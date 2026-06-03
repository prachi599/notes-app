import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-64">
        <Navbar />

        <div className="p-8 mt-20">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
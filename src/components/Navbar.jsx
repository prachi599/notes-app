import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="fixed top-0 right-0 left-64 z-50 bg-white border-b px-8 py-4 flex justify-between items-center">
      <div className="font-bold text-lg">
        <span className="bg-blue-600 text-white px-2 py-1 rounded mr-2">
          My
        </span>
        Notes
      </div>

      <input
        type="text"
        placeholder="Search notes..."
        className="border px-4 py-2 rounded w-96"
      />

      <div>
        <span className="mr-4 font-semibold">
          Hello, {userName ? userName : "User"}
        </span>

        <button onClick={handleLogout} className="text-red-500">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
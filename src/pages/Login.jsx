import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  // 👉 state for name
  const [name, setName] = useState("");

  const handleLogin = () => {
    // save login status
    localStorage.setItem("isLoggedIn", "true");

    // 🔥 save user name
    localStorage.setItem("userName", name || "User");

    navigate("/notes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white w-[450px] p-8 rounded shadow">
        <h1 className="text-2xl font-bold text-center">Note App</h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Sign in to your account
        </p>

        {/* 👉 Name input (NEW) */}
        <label>Name</label>
        <input
          type="text"
          className="w-full border p-3 rounded mt-1 mb-4"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          className="w-full border p-3 rounded mt-1 mb-4"
          placeholder="name@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          className="w-full border p-3 rounded mt-1 mb-6"
          placeholder="********"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-3 rounded font-semibold"
        >
          Sign In
        </button>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
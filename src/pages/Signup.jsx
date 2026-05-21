import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white w-[520px] p-8 rounded shadow">
        <h1 className="text-2xl font-bold text-center">Note App</h1>
        <p className="text-center text-gray-500 mt-2 mb-6">
          Create a new account
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>First Name</label>
            <input
              type="text"
              className="w-full border p-3 rounded mt-1 mb-4"
              placeholder="e.g. John"
            />
          </div>

          <div>
            <label>Last Name</label>
            <input
              type="text"
              className="w-full border p-3 rounded mt-1 mb-4"
              placeholder="e.g. Doe"
            />
          </div>
        </div>

        <label>Email</label>
        <input
          type="email"
          className="w-full border p-3 rounded mt-1 mb-4"
          placeholder="e.g. john.doe@example.com"
        />

        <label>Address</label>
        <input
          type="text"
          className="w-full border p-3 rounded mt-1 mb-4"
          placeholder="e.g New york:-10, USA"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Password</label>
            <input
              type="password"
              className="w-full border p-3 rounded mt-1 mb-6"
              placeholder="********"
            />
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              className="w-full border p-3 rounded mt-1 mb-6"
              placeholder="********"
            />
          </div>
        </div>

        <Link
          to="/notes"
          className="block bg-blue-600 text-white text-center py-3 rounded font-semibold"
        >
          Sign up
        </Link>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow px-8 py-5 flex justify-between">
      <h1 className="text-3xl font-bold text-blue-600">
        Mini CRM
      </h1>

      <div className="flex gap-5 items-center">
        <span>{user?.name}</span>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-xl"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

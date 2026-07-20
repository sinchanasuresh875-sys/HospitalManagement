import { useNavigate } from "react-router-dom";
import { logout } from "../../Services/authService";

function Navbar() {
   const navigate = useNavigate();
    const username = localStorage.getItem("username");
    const handleLogout = () => {

        logout();

        navigate("/");

    };

  return (
    <div className="bg-white shadow p-5 flex justify-between">
    
      <h2 className="text-xl font-semibold">
        Hospital Management System
      </h2>

      <button  onClick={handleLogout} className="bg-blue-600 text-white px-5 py-2 rounded">

        Logout

      </button>

    </div>
  );
}

export default Navbar;
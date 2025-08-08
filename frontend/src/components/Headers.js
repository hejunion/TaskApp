import { FaSignInAlt, FaSignOutAlt, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";

import { logoutUser, reset } from "../features/auth/authSlice"; // Adjust the import path as necessary

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigator = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(reset());
    navigator("/dashboard");
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/dashboard">New...</Link>
      </div>
      <div className="logo">
        <Link to="/alltasks">All</Link>
      </div>

      <ul>
        {user ? (
          <>
            <li>
              <Link to="/profile">
                <FaUser /> { user.name}
              </Link>
            </li>
            <li>
              <button className="btn" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </li>
          </>
        ) : (
          <>
            {" "}
            <li>
              <Link to="/register">
                <FaUser />
                Register
              </Link>
            </li>
            <li>
              <Link to="/login">
                <FaSignInAlt />
                Login
              </Link>
            </li>
          </>
        )}
      </ul>
    </header>
  );
};

export default Header;

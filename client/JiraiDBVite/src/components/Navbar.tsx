import { Link } from "react-router-dom";
import pudding from "../assets/pudding.png";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { authenticated, logoutUser } = useAuth();

  return (
    <>
      <div className="navbar">
        <h1>
          <Link to="/" className="siteName">
            <img src={pudding} className="siteImage" />
            JiraiDB
          </Link>
        </h1>

        <nav>
          <Link to="/Clothes">
            All Items
          </Link>
        </nav>

        <div className="userRoutes">
          {authenticated ? (
          <>
            <Link to="/Profile">Profile</Link>
            <br/>
            <Link to="/Upload">Restricted Page</Link>
            <button onClick={logoutUser}>Logout</button>
          </>
          ) : (
          <>
            <Link to="/Login">Login</Link>
            <Link to="/SignUp">Sign Up</Link>
          </>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;

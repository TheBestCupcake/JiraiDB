import { Link } from "react-router-dom";
import { logout } from "../utils/loginServices";
import pudding from "../assets/pudding.png";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { authenticated, logoutUser } = useAuth();

  return (
    <>
      <div id="navbar">
        <h1>
          <Link key={"/"} to={"/"} className="siteName">
            <img src={pudding} className="siteImage" />
            JiraiDB
          </Link>
        </h1>

        <nav>
          

          <Link key={"/Clothes"} to={"/Clothes"}>
            All Items
          </Link>
        </nav>
      </div>

      {/* If else rendering for user routes. */}
      <div className="userRoutes">
        {authenticated ?
        <>
        <Link key={"/Profile"} to={"/Profile"}>
          Profile
        </Link>
        <br />
        <Link key={"/Upload"} to={"/Upload"}>
          Restricted Page
        </Link>
        <br />
        <button onClick={logoutUser}>Logout</button>
        </> :
        <>
        <Link key={"/Login"} to={"/Login"}>
          Login
        </Link>
        <br />
        <Link key={"/SignUp"} to={"/SignUp"}>
          Sign Up
        </Link>
        <br />
        </>
        }

        
      </div>
    </>
  );
}

export default Navbar;

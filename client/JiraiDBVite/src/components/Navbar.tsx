import { Link } from "react-router-dom";
import { logout } from "../utils/loginServices";
import pudding from "../assets/pudding.png";
import { useEffect, useState } from "react";

import { isAuthenticated } from "../utils/authenticationServices";

function Navbar() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
      const fetchAuthStatus = async () => {
        isAuthenticated().then((status) => {
          if (status == 200) {
            setAuthenticated(true);
          } else if (status === 401) {
            setAuthenticated(false);
          } else {
            setAuthenticated(false);
          }
        });
      };
  
      fetchAuthStatus();
    }, []);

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
          <Link key={"/Upload"} to={"/Upload"}>
            Restricted Page
          </Link>
          <br />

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
        <button onClick={logout}>Logout</button>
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

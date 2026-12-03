import { useNavigate } from "react-router-dom";
import { signUp } from "../utils/loginServices";
import { useAuth } from "../context/AuthContext";

function SignUp() {
  const navigate = useNavigate();

  const { registerUser } = useAuth();

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Prevent the browser from reloading the page
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    const result = await registerUser(username, password);

    if (result) {
      console.log("redirecting");
      navigate("/Login");
    }
  }
  return (
    <>
      <h1>Sign Up</h1>
      <form method="post" onSubmit={handleFormSubmit}>
        <p>
          <label>Username:</label>
          <input type="text" name="username" id="username" />
        </p>
        <p>
          <label>Password:</label>
          <input type="password" name="password" id="password" />
        </p>
        <p>
          <input type="submit" value="Sign Up" />
        </p>
      </form>
    </>
  );
}

export default SignUp;

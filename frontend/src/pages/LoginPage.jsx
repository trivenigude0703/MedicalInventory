import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Login</h2>

      <input type="text" placeholder="Email" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />

      <button>Login</button>

      <p>
        Don’t have an account?
        <button onClick={() => navigate("/registration")}>
          Register
        </button>
      </p>
    </div>
  );
}

export default LoginPage;
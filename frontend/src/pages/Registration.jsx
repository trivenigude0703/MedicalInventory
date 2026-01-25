import { useNavigate } from "react-router-dom";

function Registration() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Register</h2>

      <input type="text" placeholder="Email" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />

      <button>Register</button>

      <p>
        Already have an account?
        <button onClick={() => navigate("/login")}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Registration;

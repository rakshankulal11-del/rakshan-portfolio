import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

function Login({ onLoginSuccess }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/auth/google",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            credential: credentialResponse.credential,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      onLoginSuccess(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Sign In To Continue</h1>

        <p>
          Sign in with Google to access my portfolio.
        </p>

      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={() => setError("Google Sign-In failed")}
        text="continue_with"
        theme="outline"
        size="large"
        shape="rectangular"
      />

        {loading && <p>Signing you in...</p>}

        {error && <p className="login-error">{error}</p>}

        <small>
        
        </small>
      </div>
    </div>
  );
}

export default Login;
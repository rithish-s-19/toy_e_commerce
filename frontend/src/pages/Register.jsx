import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { registerApi } from "../lib/api";

function Register({ onLogin }) {
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { name: "", email: "", password: "" }
  });

  const onSubmit = async (values) => {
    setIsLoading(true);
    setAuthError("");
    try {
      const user = await registerApi(values);
      if (onLogin) onLogin(user);
      navigate("/dashboard");
    } catch (error) {
      setAuthError(
        error.response?.data?.message ||
        error.friendlyMessage ||
        error.message ||
        "Unable to register."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-icon">🧸</div>
          <h2>Toy<span>Joy</span> Registration</h2>
          <p>Create an account to manage ToyJoy.</p>
        </div>

        {authError && <div className="login-alert-error" role="alert">⚠️ {authError}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="login-form" noValidate>
          <div className="login-field">
            <label htmlFor="register-name">Name</label>
            <input id="register-name" {...register("name", { required: "Name is required." })} />
            {errors.name && <span className="login-error-text">{errors.name.message}</span>}
          </div>
          <div className="login-field">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              {...register("email", { required: "Email is required." })}
            />
            {errors.email && <span className="login-error-text">{errors.email.message}</span>}
          </div>
          <div className="login-field">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              {...register("password", {
                required: "Password is required.",
                minLength: { value: 6, message: "Password must be at least 6 characters." }
              })}
            />
            {errors.password && <span className="login-error-text">{errors.password.message}</span>}
          </div>
          <button type="submit" className="login-submit-btn" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="login-footer-links">
          <Link to="/login">Already have an account? Sign in</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;

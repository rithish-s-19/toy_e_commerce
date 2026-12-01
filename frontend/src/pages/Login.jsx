import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import loginSchema from "../lib/authSchema";
import { loginApi } from "../lib/api";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (values) => {
    setIsLoading(true);
    setAuthError("");

    try {
      const res = await loginApi(values);
      if (res?.user) {
        if (onLogin) onLogin(res.user);
        navigate("/dashboard");
        return;
      }
    } catch (err) {
      // If server responded with 400/401 invalid credentials, display that message
      if (err.response?.data?.message) {
        setAuthError(err.response.data.message);
        setIsLoading(false);
        return;
      }
      // If server is not running, log and fallback to client auth
      console.warn("Backend login failed or offline, falling back to local auth:", err.message);
    }

    if (values.password.length < 6) {
      setAuthError("Invalid credentials. Password must be at least 6 characters.");
      setIsLoading(false);
      return;
    }

    const userData = {
      email: values.email,
      name: values.email.split("@")[0] || "Admin",
      role: "Store Manager"
    };

    if (onLogin) {
      onLogin(userData);
    }
    setIsLoading(false);
    navigate("/dashboard");
  };

  const handleFillDemo = () => {
    setValue("email", "admin@toyjoy.com", { shouldValidate: true });
    setValue("password", "toyjoy2026", { shouldValidate: true });
    setAuthError("");
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-icon">🧸</div>
          <h2>Toy<span>Joy</span> Portal</h2>
          <p>Welcome back! Please sign in to manage your toy store.</p>
        </div>

        {authError && (
          <div className="login-alert-error" role="alert">
            ⚠️ {authError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="login-form" noValidate>
          <div className="login-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="admin@toyjoy.com"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
            />
            {errors.email && (
              <span className="login-error-text" id="login-email-error">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="login-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            {errors.password && (
              <span className="login-error-text" id="login-password-error">
                {errors.password.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="login-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In to Dashboard →"}
          </button>
        </form>

        <div className="login-demo-box">
          <p>Quick testing credentials:</p>
          <button
            type="button"
            className="login-demo-btn"
            onClick={handleFillDemo}
          >
            📋 Fill Demo Admin Credentials
          </button>
        </div>

        <div className="login-footer-links">
          <Link to="/dashboard">Continue as Guest &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

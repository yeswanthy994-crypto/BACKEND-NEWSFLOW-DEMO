import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function SignInPage({ onNavigate }) {
  const { login, loading, error, clearError } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [shake, setShake] = useState(false);

  // Clear server error when user starts typing
  useEffect(() => { clearError(); }, [form.email, form.password]); // eslint-disable-line

  const validate = () => {
    const errs = {};
    if (!form.email.trim())                    errs.email    = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email    = "Enter a valid email address.";
    if (!form.password)                         errs.password = "Password is required.";
    else if (form.password.length < 6)          errs.password = "Password must be at least 6 characters.";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      triggerShake();
      return;
    }
    setFieldErrors({});
    const result = await login(form);
    if (result.success) onNavigate("home");
    else triggerShake();
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <div className="auth-page">
      {/* Left panel — branding */}
      <div className="auth-left">
        <div className="auth-brand">
          <span className="auth-brand-icon">📰</span>
          <span className="auth-brand-name">NewsFlow</span>
        </div>
        <div className="auth-left-content">
          <h2 className="auth-left-headline">
            The world's stories,<br />curated for you.
          </h2>
          <p className="auth-left-sub">
            Sign in to access personalised news, save articles, and discover stories with AI-powered search.
          </p>
          <div className="auth-features">
            {[
              { icon: "🌐", text: "Aggregated from 50+ sources" },
              { icon: "🔖", text: "Save articles to read later" },
              { icon: "🔍", text: "Semantic AI-powered search" },
              { icon: "📊", text: "Track your reading activity" },
            ].map(f => (
              <div key={f.text} className="auth-feature-item">
                <span className="auth-feature-icon">{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="auth-left-footer">© 2026 NewsFlow</div>
      </div>

      {/* Right panel — form */}
      <div className="auth-right">
        <div className={`auth-card ${shake ? "shake" : ""}`}>

          {/* Header */}
          <div className="auth-card-header">
            <h1 className="auth-card-title">Welcome back</h1>
            <p className="auth-card-sub">Sign in to your NewsFlow account</p>
          </div>

          {/* Server error banner */}
          {error && (
            <div className="auth-error-banner">
              <span>⚠️</span> {error}
            </div>
          )}

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit} noValidate>

            {/* Email */}
            <div className="auth-field">
              <label className="auth-label">Email address</label>
              <div className={`auth-input-wrap ${fieldErrors.email ? "has-error" : ""}`}>
                <span className="auth-input-icon">✉️</span>
                <input
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set("email")}
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
              {fieldErrors.email && <p className="auth-field-error">{fieldErrors.email}</p>}
            </div>

            {/* Password */}
            <div className="auth-field">
              <div className="auth-label-row">
                <label className="auth-label">Password</label>
                <button type="button" className="auth-forgot">Forgot password?</button>
              </div>
              <div className={`auth-input-wrap ${fieldErrors.password ? "has-error" : ""}`}>
                <span className="auth-input-icon">🔒</span>
                <input
                  type={showPass ? "text" : "password"}
                  className="auth-input"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={set("password")}
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPass(v => !v)}
                  tabIndex={-1}
                >
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
              {fieldErrors.password && <p className="auth-field-error">{fieldErrors.password}</p>}
            </div>

            {/* Submit */}
            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading
                ? <span className="auth-btn-loading"><span className="btn-spinner" /> Signing in…</span>
                : "Sign In"}
            </button>

          </form>

          {/* Divider */}
          <div className="auth-divider"><span>or</span></div>

          {/* Social buttons */}
          <div className="auth-social">
            <button className="auth-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>
            <button className="auth-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              Continue with GitHub
            </button>
          </div>

          {/* Switch to signup */}
          <p className="auth-switch">
            Don't have an account?{" "}
            <button className="auth-switch-btn" onClick={() => onNavigate("signup")}>
              Create one free
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

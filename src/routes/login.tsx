import { createSignal, Show, createEffect } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { login, setAuthToken } from "../lib/api";
import { useAuth } from "../lib/auth";
import type { LoginRequest } from "../types";

export default function Login() {
  const [credentials, setCredentials] = createSignal<LoginRequest>({
    userName: "",
    password: "",
  });
  const [twoFAPin, setTwoFAPin] = createSignal("");
  const [showTwoFA, setShowTwoFA] = createSignal(false);
  const [error, setError] = createSignal("");
  const [isLoading, setIsLoading] = createSignal(false);
  
  const { setUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  createEffect(() => {
    if (isAuthenticated()) {
      navigate("/", { replace: true });
    }
  });

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const loginData = {
        ...credentials(),
        ...(showTwoFA() && { "2faPin": twoFAPin() }),
      };

      const response = await login(loginData);
      
      if (response["2faObligatory"] && !showTwoFA()) {
        setShowTwoFA(true);
        setIsLoading(false);
        return;
      }

      setAuthToken(response.token);
      setUser(response.user);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }

    setIsLoading(false);
  };

  return (
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 50%, var(--accent) 100%); padding: 24px;">
      <div style="width: 100%; max-width: 400px;">
        <div class="card" style="box-shadow: var(--shadow-xl); border: none;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M9 12l2 2 4-4"></path>
                <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"></path>
                <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"></path>
                <path d="M12 21c0-1-1-3-3-3s-3 2-3 3 1 3 3 3 3-2 3-3"></path>
                <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"></path>
              </svg>
            </div>
            <h1 style="font-size: 28px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
              YetiForce
            </h1>
            <p style="color: var(--gray-600); font-size: 16px;">
              Welcome to your personal cabinet
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div class="form-group">
              <label for="username">Username</label>
              <input
                type="text"
                id="username"
                value={credentials().userName}
                onInput={(e) =>
                  setCredentials(prev => ({ ...prev, userName: e.currentTarget.value }))
                }
                required
                disabled={isLoading()}
                placeholder="Enter your username"
              />
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input
                type="password"
                id="password"
                value={credentials().password}
                onInput={(e) =>
                  setCredentials(prev => ({ ...prev, password: e.currentTarget.value }))
                }
                required
                disabled={isLoading()}
                placeholder="Enter your password"
              />
            </div>

            <Show when={showTwoFA()}>
              <div class="form-group">
                <label for="twofa">2FA Authentication Code</label>
                <input
                  type="text"
                  id="twofa"
                  value={twoFAPin()}
                  onInput={(e) => setTwoFAPin(e.currentTarget.value)}
                  placeholder="Enter 6-digit code"
                  required
                  disabled={isLoading()}
                  style="text-align: center; letter-spacing: 4px; font-weight: 600;"
                />
                <div class="info-box info-box-primary" style="margin-top: 8px; font-size: 13px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 6v6l4 2"></path>
                  </svg>
                  Please enter the 6-digit code from your authenticator app
                </div>
              </div>
            </Show>

            <Show when={error()}>
              <div class="info-box info-box-warning" style="margin-bottom: 20px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {error()}
              </div>
            </Show>

            <button type="submit" class="btn btn-lg" style="width: 100%; margin-bottom: 24px;" disabled={isLoading()}>
              {isLoading() ? (
                <div style="display: flex; align-items: center; gap: 8px;">
                  <div style="width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top: 2px solid white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                  Logging in...
                </div>
              ) : showTwoFA() ? "Verify & Login" : "Sign In"}
            </button>
          </form>

          <div class="info-box info-box-success">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22,4 12,14.01 9,11.01"></polyline>
            </svg>
            <div>
              <strong style="color: #15803d;">Demo Access Available</strong><br />
              <span style="font-size: 13px; margin-top: 4px; display: block;">
                Username: <code style="background: rgba(0,0,0,0.1); padding: 2px 6px; border-radius: 4px; font-weight: 600;">demo</code> • 
                Password: <code style="background: rgba(0,0,0,0.1); padding: 2px 6px; border-radius: 4px; font-weight: 600;">demo</code>
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          code {
            font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
          }
        `}
      </style>
    </div>
  );
}
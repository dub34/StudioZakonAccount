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
    <div class="container" style="max-width: 400px; margin-top: 100px;">
      <div class="card">
        <h1 style="text-align: center; margin-bottom: 24px;">
          YetiForce User Cabinet
        </h1>
        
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
            />
          </div>

          <Show when={showTwoFA()}>
            <div class="form-group">
              <label for="twofa">2FA Code</label>
              <input
                type="text"
                id="twofa"
                value={twoFAPin()}
                onInput={(e) => setTwoFAPin(e.currentTarget.value)}
                placeholder="Enter 6-digit code"
                required
                disabled={isLoading()}
              />
              <div style="font-size: 14px; color: #666; margin-top: 4px;">
                Please enter the 6-digit code from your authenticator app
              </div>
            </div>
          </Show>

          <Show when={error()}>
            <div class="error" style="margin-bottom: 16px;">
              {error()}
            </div>
          </Show>

          <button type="submit" class="btn" style="width: 100%;" disabled={isLoading()}>
            {isLoading() ? "Logging in..." : showTwoFA() ? "Verify & Login" : "Login"}
          </button>
        </form>

        <div style="margin-top: 20px; padding: 16px; background-color: #f8f9fa; border-radius: 4px; font-size: 14px;">
          <strong>Demo credentials:</strong><br />
          Username: demo<br />
          Password: demo
        </div>
      </div>
    </div>
  );
}
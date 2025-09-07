import { useNavigate } from "@solidjs/router";
import { createEffect, type ParentProps } from "solid-js";
import { useAuth } from "../lib/auth";

export function ProtectedRoute(props: ParentProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  createEffect(() => {
    if (!isLoading() && !isAuthenticated()) {
      navigate("/login", { replace: true });
    }
  });

  return (
    <>
      {isLoading() ? (
        <div class="container">
          <div class="card">
            <p>Loading...</p>
          </div>
        </div>
      ) : isAuthenticated() ? (
        props.children
      ) : null}
    </>
  );
}
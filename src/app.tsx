import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";
import { AuthProvider } from "./lib/auth";
import "./app.css";

// Create a query client for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router
          root={(props) => (
            <Suspense fallback={<div>Loading...</div>}>
              {props.children}
            </Suspense>
          )}
        >
          <FileRoutes />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}
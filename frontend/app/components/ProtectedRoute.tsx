import { Navigate } from "react-router";

import { useAuth } from "~/hooks/useAuth";

type ProtectedRouteProps = {
  children: React.ReactNode;
  roles?: Array<"customer" | "worker">;
};

export function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { ready, user } = useAuth();

  if (!ready) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200">
        Loading your session... 
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.some((role) => user.roles.includes(role))) {
    return <Navigate to="/profile" replace />;
  }

  return children;
}
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { Card } from "~/components/common/Card";
import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import { useAuth } from "~/hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login, resetUserPassword, ready, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const nextPath = searchParams.get("next") ?? "/search";

  useEffect(() => {
    if (ready && user) {
      navigate(nextPath, { replace: true });
    }
  }, [navigate, nextPath, ready, user]);

  return (
    <section className="mx-auto grid w-full max-w-2xl gap-6">
      <Card>
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]">Welcome back</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Log in to LocalFix</h1>
        <div className="mt-6 grid gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="ama@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError(null);
            }}
          />
          <Input
            label="Password"
            type="password"
            placeholder="password123"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError(null);
            }}
          />
          {error && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}
          {resetMessage && (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
              {resetMessage}
            </p>
          )}
          <Button
            onClick={async () => {
              if (!email.trim() || !password) {
                setError("Please enter your email and password.");
                return;
              }
              setIsSubmitting(true);
              setError(null);
              try {
                await login(email.trim(), password);
                navigate(nextPath);
              } catch (err) {
                setError(err instanceof Error ? err.message : "Login failed. Please try again.");
              } finally {
                setIsSubmitting(false);
              }
            }}
            disabled={isSubmitting}
            fullWidth
          >
            {isSubmitting ? "Logging in…" : "Log in"}
          </Button>
          <button
            type="button"
            onClick={async () => {
              if (!email.trim()) {
                setError("Enter your email address first, then click Forgot password.");
                return;
              }
              try {
                await resetUserPassword(email.trim());
                setResetMessage(`Reset instructions prepared for ${email.trim()}.`);
              } catch (err) {
                setError(err instanceof Error ? err.message : "Could not send reset instructions.");
              }
            }}
            className="text-sm font-semibold text-[var(--color-primary)]"
          >
            Forgot password?
          </button>
        </div>
      </Card>

      <p className="text-center text-sm text-slate-600">
        No account yet? <Link to="/signup" className="font-semibold text-[var(--color-primary)]">Create one</Link>
      </p>
    </section>
  );
}
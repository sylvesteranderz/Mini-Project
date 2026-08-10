import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { Card } from "~/components/common/Card";
import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import { useAuth } from "~/hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login, resetUserPassword, ready, user } = useAuth();
  const [message, setMessage] = useState<string | null>(null);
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
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Log in to ServLink</h1>
        <div className="mt-6 grid gap-4">
          <Input label="Email" name="email" type="email" placeholder="ama@example.com" />
          <Input label="Password" name="password" type="password" placeholder="password123" />
          {message && <p className="text-sm text-amber-700">{message}</p>}
          <Button
            onClick={async () => {
              const email = (document.querySelector('[name="email"]') as HTMLInputElement)?.value ?? "";
              const password = (document.querySelector('[name="password"]') as HTMLInputElement)?.value ?? "";
              await login(email, password);
              navigate(nextPath);
            }}
            fullWidth
          >
            Log in
          </Button>
          <button
            type="button"
            onClick={async () => {
              const email = (document.querySelector('[name="email"]') as HTMLInputElement)?.value ?? "";
              await resetUserPassword(email);
              setMessage(`Reset instructions prepared for ${email || "your email"}.`);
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
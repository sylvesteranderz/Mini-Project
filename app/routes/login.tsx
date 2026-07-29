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
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Welcome back</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Log in to LocalFix</h1>
        <div className="mt-6 grid gap-4">
          <Input label="Email" name="email" type="email" placeholder="ama@example.com" />
          <Input label="Password" name="password" type="password" placeholder="password123" />
          {message && <p className="text-sm text-amber-200">{message}</p>}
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
            className="text-sm font-semibold text-cyan-300"
          >
            Forgot password?
          </button>
        </div>
      </Card>

      <p className="text-center text-sm text-slate-400">
        No account yet? <Link to="/signup" className="font-semibold text-cyan-300">Create one</Link>
      </p>
    </section>
  );
}
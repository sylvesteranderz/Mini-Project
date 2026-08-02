import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { useAuth } from "~/hooks/useAuth";

export default function Signup() {
  const navigate = useNavigate();
  const { signup, ready, user } = useAuth();
  const [role, setRole] = useState<"customer" | "worker">("customer");
  const [searchParams] = useSearchParams();

  const nextPath = searchParams.get("next") ?? (role === "worker" ? "/onboarding/worker" : "/search");
  const initialRole = searchParams.get("role");

  useEffect(() => {
    if (initialRole === "worker") {
      setRole("worker");
    }
  }, [initialRole]);

  useEffect(() => {
    if (ready && user) {
      navigate(nextPath, { replace: true });
    }
  }, [navigate, nextPath, ready, user]);

  return (
    <section className="mx-auto grid w-full max-w-2xl gap-6">
      <Card>
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]">Get started</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create your ServLink account</h1>
        <div className="mt-6 grid gap-4">
          <Input label="Full name" name="name" placeholder="Ama Boateng" />
          <Input label="Email" name="email" type="email" placeholder="ama@example.com" />
          <Input label="Phone" name="phone" placeholder="+233244000111" />
          <Input label="Password" name="password" type="password" placeholder="Choose a password" />

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={`rounded-2xl border p-4 text-left ${role === "customer" ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white"}`}
            >
              <p className="font-semibold text-slate-900">I need a service</p>
              <p className="mt-1 text-sm text-slate-600">Browse and book local professionals.</p>
            </button>
            <button
              type="button"
              onClick={() => setRole("worker")}
              className={`rounded-2xl border p-4 text-left ${role === "worker" ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white"}`}
            >
              <p className="font-semibold text-slate-900">I offer a service</p>
              <p className="mt-1 text-sm text-slate-600">Build a profile and receive requests.</p>
            </button>
          </div>

          <Button
            fullWidth
            onClick={async () => {
              const name = (document.querySelector('[name="name"]') as HTMLInputElement)?.value ?? "";
              const email = (document.querySelector('[name="email"]') as HTMLInputElement)?.value ?? "";
              const phone = (document.querySelector('[name="phone"]') as HTMLInputElement)?.value ?? "";
              const password = (document.querySelector('[name="password"]') as HTMLInputElement)?.value ?? "";
              await signup({ name, email, phone, password, role });
              navigate(nextPath);
            }}
          >
            Create account
          </Button>
        </div>
      </Card>

      <p className="text-center text-sm text-slate-600">
        Already have an account? <Link to="/login" className="font-semibold text-[var(--color-primary)]">Log in</Link>
      </p>
    </section>
  );
}
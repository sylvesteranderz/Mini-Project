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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create your LocalFix account</h1>
        <div className="mt-6 grid gap-4">
          <Input
            label="Full name"
            placeholder="Ama Boateng"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError(null);
            }}
          />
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
            label="Phone"
            placeholder="+233244000111"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setError(null);
            }}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Choose a password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError(null);
            }}
          />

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

          {error && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          {infoMessage && (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
              {infoMessage}
            </p>
          )}

          <Button
            fullWidth
            disabled={isSubmitting}
            onClick={async () => {
              if (!name.trim() || !email.trim() || !phone.trim() || !password) {
                setError("Please fill in all fields before creating your account.");
                return;
              }
              setIsSubmitting(true);
              setError(null);
              setInfoMessage(null);
              try {
                const result = await signup({ name: name.trim(), email: email.trim(), phone: phone.trim(), password, role });
                if (result.needsEmailConfirmation) {
                  setInfoMessage("Account created! Check your email to confirm your account, then log in.");
                } else {
                  navigate(nextPath);
                }
              } catch (err) {
                setError(err instanceof Error ? err.message : "Account creation failed. Please try again.");
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            {isSubmitting ? "Creating account…" : "Create account"}
          </Button>
        </div>
      </Card>

      <p className="text-center text-sm text-slate-600">
        Already have an account? <Link to="/login" className="font-semibold text-[var(--color-primary)]">Log in</Link>
      </p>
    </section>
  );
}
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="section-pad mx-auto max-w-md">
      <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Access your dashboard and application status.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

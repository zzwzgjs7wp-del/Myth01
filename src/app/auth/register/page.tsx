import RegisterForm from "./register-form";

export default function RegisterPage() {
  return (
    <div className="section-pad mx-auto max-w-md">
      <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Candidates default to a personal profile.
        </p>
        <div className="mt-6">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

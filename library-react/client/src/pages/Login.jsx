import { useNavigate, Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin.js";
import { useValidatedForm } from "../hooks/useValidatedForm.js";
import FieldHint from "../components/FieldHint.jsx";
import { RULES } from "../utils/validation.js";

const FIELD_RULES = { email: RULES.email, password: RULES.password };

const inputClasses =
  "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function Login() {
  const { values, errors, handleChange, handleBlur, validateAll } = useValidatedForm(
    FIELD_RULES,
    { email: "", password: "" },
  );
  const loginMutation = useLogin();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateAll()) return;

    loginMutation.mutate(
      { email: values.email.trim(), password: values.password },
      { onSuccess: () => navigate("/") }
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-xl font-semibold text-taupe-950">Log In</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={254}
              aria-invalid={Boolean(errors.email)}
              aria-describedby="email-hint"
              className={inputClasses}
            />
            <FieldHint id="email-hint" error={errors.email} />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={15}
              aria-invalid={Boolean(errors.password)}
              aria-describedby="password-hint"
              className={inputClasses}
            />
            <FieldHint id="password-hint" error={errors.password} />
          </div>
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="rounded-md bg-taupe-700 px-4 py-2 font-medium text-neutral-50 hover:bg-taupe-600 disabled:opacity-50"
          >
            {loginMutation.isPending ? "Logging in..." : "Log In"}
          </button>
        </form>

        {loginMutation.isError && (
          <p className="mt-3 text-sm text-red-600">{loginMutation.error.message}</p>
        )}

        <p className="mt-4 text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-taupe-950 font-bold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}

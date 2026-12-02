import { useNavigate, Link } from "react-router-dom";
import { useRegister } from "../hooks/useRegister.js";
import { useValidatedForm } from "../hooks/useValidatedForm.js";
import FieldHint from "../components/FieldHint.jsx";
import { RULES } from "../utils/validation.js";

const FIELD_RULES = { name: RULES.name, email: RULES.email, password: RULES.newPassword };

const inputClasses =
  "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function Register() {
  const { values, errors, handleChange, handleBlur, validateAll } = useValidatedForm(
    FIELD_RULES,
    { name: "", email: "", password: "" },
  );
  const registerMutation = useRegister();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateAll()) return;

    registerMutation.mutate(
      { email: values.email.trim(), password: values.password, name: values.name.trim() },
      { onSuccess: () => navigate("/") }
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-xl font-semibold text-taupe-950">Sign Up</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={100}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-hint"
              className={inputClasses}
            />
            <FieldHint id="name-hint" help={FIELD_RULES.name.help} error={errors.name} />
          </div>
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
            <FieldHint id="email-hint" help={FIELD_RULES.email.help} error={errors.email} />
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
            <FieldHint
              id="password-hint"
              help={FIELD_RULES.password.help}
              error={errors.password}
            />
          </div>
          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="rounded-md bg-taupe-700 px-4 py-2 font-medium text-neutral-50 hover:bg-taupe-600 disabled:opacity-50"
          >
            {registerMutation.isPending ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        {registerMutation.isError && (
          <p className="mt-3 text-sm text-red-600">{registerMutation.error.message}</p>
        )}

        <p className="mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-taupe-950 font-bold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
